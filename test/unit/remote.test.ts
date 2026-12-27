import * as assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { promises as fs } from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { backupFolderScript, domainRewrites, dumpScript, parseItemized, sq, validateRemoteProfile, RemoteProfile } from '../../src/core/remote';

const profile = (p: Partial<RemoteProfile>): RemoteProfile => ({ schema: 1, host: 'user@example.org', path: 'httpdocs', php: 'php', domainMap: {}, exclude: [], afterDeploy: [], ...p });

describe('remote', () => {
    it('parses rsync itemized output of rsync 3 and openrsync', () => {
        const out = [
            '<f+++++++ assets/new.css',
            '<fcsT.... README.md',
            '<f..T.... only-time.txt',
            '>f+++++++++ from-server.txt',
            '<fcsT...... src/Changed.php',
            'cd+++++++ newdir/',
            '*deleting old.php',
            '*deleting olddir/',
        ].join('\n');
        assert.deepEqual(parseItemized(out), [
            { path: 'assets/new.css', change: 'new' },
            { path: 'README.md', change: 'changed' },
            { path: 'from-server.txt', change: 'new' },
            { path: 'src/Changed.php', change: 'changed' },
            { path: 'old.php', change: 'only-remote' },
        ]);
    });

    it('quotes for POSIX shells', () => {
        assert.equal(sq("it's"), `'it'\\''s'`);
        assert.equal(sq('a b;rm'), `'a b;rm'`);
    });

    it('rejects SSH options and shell syntax in the profile', () => {
        assert.deepEqual(validateRemoteProfile(profile({})), []);
        assert.equal(validateRemoteProfile(profile({ host: '-oProxyCommand=x' })).length, 1);
        assert.equal(validateRemoteProfile(profile({ host: 'a;b' })).length, 1);
        assert.equal(validateRemoteProfile(profile({ port: 70000 })).length, 1);
        assert.equal(validateRemoteProfile(profile({ domainMap: { 'www.example.org': 'x.localhost;' } })).length, 1);
    });
});

describe('domain rewrites', () => {
    it('rewrites existing columns only and quotes values', () => {
        const sql = domainRewrites({ 'www.example.org': 'shop.localhost' }, new Set(['rex_yrewrite_domain.domain', 'rex_config.value']));
        assert.deepEqual(sql, [
            "UPDATE `rex_yrewrite_domain` SET domain = REPLACE(domain, 'www.example.org', 'shop.localhost') WHERE domain LIKE '%www.example.org%';",
            "UPDATE `rex_config` SET value = REPLACE(value, 'www.example.org', 'shop.localhost') WHERE value LIKE '%www.example.org%';",
        ]);
        assert.deepEqual(domainRewrites({ "x'; DROP TABLE a; --": 'y' }, new Set(['rex_config.value'])), []);
    });

    it('rewrites the consent_manager domain', () => {
        assert.deepEqual(domainRewrites({ 'www.example.org': 'shop.localhost' }, new Set(['rex_consent_manager_domain.uid'])), [
            "UPDATE `rex_consent_manager_domain` SET uid = REPLACE(uid, 'www.example.org', 'shop.localhost') WHERE uid LIKE '%www.example.org%';",
        ]);
    });
});

// runs the generated scripts in a real shell, with a PATH that only has the listed tools (like an SSH chroot)
(process.platform === 'win32' ? describe.skip : describe)('server scripts', () => {
    let dir: string;
    let bin: string;
    const tool = (name: string, body: string) => fs.writeFile(path.join(bin, name), `#!/bin/sh\n${body}\n`, { mode: 0o755 });
    const sh = (script: string, cwd = dir, env: Record<string, string> = {}) => spawnSync('/bin/sh', ['-c', script], { cwd, env: { PATH: bin, ...env } });

    beforeEach(async () => {
        dir = await fs.realpath(await fs.mkdtemp(path.join(os.tmpdir(), 'rmi-remote-')));
        bin = path.join(dir, 'bin');
        await fs.mkdir(bin);
        for (const name of ['gzip', 'mkdir', 'rmdir']) {
            await fs.symlink(execFileSync('/bin/sh', ['-c', `command -v ${name}`], { encoding: 'utf8' }).trim(), path.join(bin, name));
        }
        await tool('mysqldump', 'for a in "$@"; do printf "[%s]\\n" "$a"; done');
    });
    afterEach(() => fs.rm(dir, { recursive: true, force: true }));

    it('dumps without tr and passes quoted credentials unchanged', async () => {
        await tool('php', `cat <<'X'\n--host='localhost'\n--user='u'\n--password='a b\\c$d'\\''e'\n'my db'\nX`);
        await fs.symlink('/bin/cat', path.join(bin, 'cat'));
        const res = sh(dumpScript(profile({}), 'bin/console'));
        assert.equal(res.stderr.toString(), '');
        assert.equal(res.status, 0);
        const args = gunzipSync(res.stdout).toString().trim().split('\n');
        assert.deepEqual(args.slice(-4), ['[--host=localhost]', '[--user=u]', "[--password=a b\\c$d'e]", '[my db]']);
    });

    it('fails when the console fails', async () => {
        await tool('php', 'echo broken >&2; exit 1');
        const res = sh(dumpScript(profile({}), 'bin/console'));
        assert.equal(res.status, 4);
        assert.equal(res.stdout.length, 0);
    });

    it('creates the backup in the home folder or in backupDir, but not inside the project', async () => {
        const project = path.join(dir, 'project');
        await fs.mkdir(project);
        const home = sh(backupFolderScript(profile({}), 'b1'), project, { HOME: dir });
        assert.equal(home.stdout.toString(), path.join(dir, 'b1'));
        const own = sh(backupFolderScript(profile({ backupDir: path.join(dir, 'backups') }), 'b2'), project, { HOME: '/nonexistent' });
        assert.equal(own.stdout.toString(), path.join(dir, 'backups', 'b2'));
        await fs.access(path.join(dir, 'backups', 'b2', 'files'));

        const inside = sh(backupFolderScript(profile({ backupDir: path.join(project, 'x') }), 'b3'), project);
        assert.equal(inside.status, 6);
        await fs.writeFile(path.join(dir, 'file'), '');
        const missing = sh(backupFolderScript(profile({}), 'b4'), project, { HOME: path.join(dir, 'file') });
        assert.equal(missing.status, 5);
        assert.match(missing.stderr.toString(), /set "backupDir"/);
    });

    it('accepts only an absolute backup folder', () => {
        assert.deepEqual(validateRemoteProfile(profile({ backupDir: '/files/backups' })), []);
        assert.equal(validateRemoteProfile(profile({ backupDir: 'backups' })).length, 1);
        assert.equal(validateRemoteProfile(profile({ backupDir: '/a/../b' })).length, 1);
        assert.equal(validateRemoteProfile(profile({ backupDir: '/a b;c' })).length, 1);
    });
});
