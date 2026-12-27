# Changelog

## Version 2.6.1 (2026-12-28)

### 🐛 Fehlerbehebungen
- **Live-Stand holen:** Der Datenbank-Dump braucht auf dem Server kein `tr` mehr (z. B. SSH in einer KeyHelp-Chroot), Fehler der
  REDAXO-Konsole werden erkannt, und PHP-Startwarnungen verfälschen die Verbindungsdaten nicht mehr (#41).
- **Live-Stand holen:** Hostnamen werden auch im consent_manager umgeschrieben (`rex_consent_manager_domain.uid`).
- **Auf Live deployen:** neue Angabe `"backupDir"` in `redaxo-remote.json` für Server ohne beschreibbares Home-Verzeichnis.
- **Live-Server einrichten:** ein in `redaxo-remote.json` eingetragener SSH-Port geht beim erneuten Einrichten nicht mehr verloren.
- **Instanz importieren:** Dateien behalten ihre Änderungszeiten – das developer-AddOn hält sie sonst für neuer als die Datenbank.

### 🔧 Geändert
- Abhängigkeiten aktualisiert (u. a. Sicherheitskorrekturen in `cross-spawn` und `hono`).

## Version 2.6.0 (2026-11-22)

### ✨ Neu
- **AddOn-Updates** (Werkzeuge → „AddOn-Updates…“): REDAXO 5 über den Installer von redaxo.org (`install:list --updates-only`,
  `install:update` mit Version), REDAXO 6 über `composer outdated --direct` / `composer update … -W` mit anschließendem `migrate`.
  Hauptversionen und Vorabversionen sind markiert und nicht vorausgewählt, feste Versionen in der `composer.json` werden
  angezeigt und ein unverändertes Paket als solches gemeldet. Auf Wunsch vorher ein Sicherungspunkt.
- **AddOn-Updates aller Instanzen:** Bericht über alle laufenden Instanzen (Markdown-Vorschau).
- MCP/LM-Tool `list_updates`.

### 🐛 Fehlerbehebungen
- Composer in REDAXO-6-Core-Instanzen: `COMPOSER_ROOT_VERSION` aus dem `branch-alias`, weil Git im Container die Version des
  Checkouts oft nicht ermitteln kann („redaxo/core 1.0.0+no-version-set“).

## Version 2.5.0 (2026-11-20)

### ✨ Neu
- **Instanzen umbenennen** (Rechtsklick → „Umbenennen…“): Ordner, Container, Adresse (`<name>.localhost`, auch Subdomains
  unter Domains), Zertifikate und KI-Dateien folgen dem neuen Namen; Dateien und Datenbank bleiben unverändert – das
  Datenbank-Volume wird weiterverwendet, nicht kopiert, und beim späteren Löschen mit entfernt. Claude-Sitzungen ziehen mit.
- **Lokale Server umbenennen.**

### 🔧 Geändert
- **Rechtsklick-Menü einer Instanz aufgeräumt:** oben Starten/Stoppen, Backend, Frontend, Zugangsdaten; der Rest in den
  Untermenüs „Werkzeuge“, „Live-Server“, „Sichern & Übertragen“ und „Einstellungen“; am Ende Umbenennen und Löschen.

## Version 2.4.0 (2026-11-20)

### ✨ Neu
- **Sites bei lokalen Servern:** Projekte mit mehreren Websites (`config/sites/<key>.php`, SQLite je Website – z. B. ein
  Flat-File-CMS) zeigen „Sites“ mit Adressen. Hostnamen per Klick in den HTTPS-Proxy übernehmen, SQLite-Datenbank einer
  Website konsistent sichern (`sqlite3 .backup`). Aus den Site-Dateien werden nur `label` und `hosts` gelesen.
- **Claude-Sitzungen übernehmen:** nach dem Umzug eines Projektordners die Sitzungen des alten Pfads übernehmen – kopiert mit
  umgeschriebenen Pfaden (zeilenweise, auch bei sehr großen Verläufen; nur ganze Pfade), Gedächtnis zusammengeführt, alte
  Kopie auf Wunsch in den Papierkorb.
- Lokale Server in einem Unterordner eines Projekts mit `CLAUDE.md`/`AGENTS.md` zeigen auch dessen Claude-Sitzungen.

## Version 2.3.0 (2026-11-20)

### ✨ Neu
- **Live-Server:** pro Instanz ein Server-Profil (`redaxo-remote.json`, SSH mit eigenen Schlüsseln, keine Passwörter;
  DB-Zugang liest die Extension auf dem Server aus REDAXO). Neu im Rechtsklick-Menü und als Eintrag „Live“:
  - **Mit Live abgleichen:** neue, geänderte und nur auf dem Server vorhandene Dateien, mit Diff je Datei.
  - **Live-Stand holen…:** Datenbank (lokale vorher in `backups/`, Hostnamen per `domainMap` umgeschrieben – YRewrite,
    URL-AddOn, consent_kit, rex_config) und/oder neue und geänderte Medien. Auf dem Server wird nur gelesen.
  - **Auf Live deployen…:** Probelauf, Dateiauswahl, Bestätigung; nur Dateien, nichts wird gelöscht, überschriebene Dateien
    landen in `~/backup-deploy-<Zeit>/files`; danach `cache:clear` (REDAXO 6 auch `migrate`).
  - Ausgenommen: Daten, Caches, Medien, `.env.local`, `vendor/`, Dateien aus `.gitignore`, `.deployignore`.

## Version 2.2.0 (2026-11-20)

### ✨ Neu
- **Lokale Server ohne Docker:** neuer Bereich „Lokale Server“ für Projekte, die kein Docker/MariaDB brauchen – statische
  Dateien (eigener Server mit Live-Reload), PHP mit dem eingebauten Server (`php -S` mit Router, installiertes PHP) oder
  ein eigener Befehl (`npm run dev`, Vite, Hugo …). Der Ordner bleibt, wo er ist; die Art wird beim Anlegen erkannt.
  Adresse `http://<name>.localhost:<port>`, mit laufendem Proxy auch `https://<name>.localhost`. Die Server laufen im
  Hintergrund weiter (PID- und Logdatei), auch mit Claude-Eintrag; MCP-Tools `list_local_servers`, `start_local_server`,
  `stop_local_server`.
- **Claude-Sitzungen an der Instanz:** Ist Claude Code installiert, zeigt jede Instanz den Eintrag „Claude“ mit den Sitzungen,
  die in ihrem Ordner (oder in `project/`) gestartet wurden – mit Titel und Datum. „Neue Sitzung“ startet eine. Auch sehr große Verläufe werden nur am Anfang
  und Ende gelesen.
- **Im Claude-Chat öffnen:** Ist Claude Code für VS Code installiert, öffnet ein Klick die Sitzung im Chat. Ist ihr Ordner
  in diesem Fenster nicht offen, öffnet die Extension ihn in einem neuen Fenster und dort den Chat. Das Terminal-Symbol
  setzt die Sitzung stattdessen mit `claude --resume` im Terminal fort.
- **Sitzungen umbenennen:** Stift-Symbol bzw. Rechtsklick → „Sitzung umbenennen…“ – gespeichert wie mit `/rename` in Claude
  Code, also auch bei `claude --resume` sichtbar. Leer lassen stellt den erzeugten Titel wieder her.

### 🐛 Fehlerbehebungen
- **Proxy-Konfiguration:** Das Caddyfile wird atomar geschrieben und das Neuladen bei Bedarf wiederholt – über die
  Docker-Dateifreigabe konnte der Proxy sonst eine halb geschriebene Datei lesen („syntax error“).
- **Datenbank anderer Instanzen erwischt:** Die Datenbank hing im gemeinsamen Netz `redaxo-mi` – dort vergibt Docker Compose
  ihren Dienstnamen `db` als Alias. Laufen mehrere Instanzen, verteilt Docker `db` reihum auf deren Datenbanken: REDAXO
  meldete zufällig „Could not connect to database“ bzw. „Access denied“ (Fehler 500), je nach Anfrage. Die Datenbank liegt
  jetzt nur noch im Netz ihrer Instanz; für Adminer wird sie beim Öffnen ohne Alias – nur unter ihrem Container-Namen – an das
  gemeinsame Netz angeschlossen. Bestehende Instanzen werden beim nächsten Start umgestellt (der Datenbank-Container wird dabei
  neu erzeugt, die Daten bleiben im Volume).

## Version 2.1.0 (2026-11-04)

### ✨ Neu
- **Sicherungspunkte:** Datenbank und Dateien einer Instanz sichern und wiederherstellen („Sicherungspunkt anlegen…“, „Sicherungspunkte…“) – auch als Tool für Copilot/Claude (anlegen und auflisten).
- **Debugging mit einem Klick:** „Debugging starten (Xdebug)“ schaltet Xdebug ein, installiert bei Bedarf „PHP Debug“, startet den Debugger mit Pfad-Mapping und legt `.vscode/launch.json` an.
- **Fehler im Problems-Panel:** PHP- und REDAXO-Fehler laufender Instanzen erscheinen mit Datei und Zeile unter „Probleme“.
- **Git:** neue Instanz aus einem Git-Repository (REDAXO 5, REDAXO 6 oder PHP-Projekt wird erkannt) und „Git einrichten…“ mit REDAXO-`.gitignore`, Remote und erstem Commit. `create_instance` kann für KI-Tools ein Repository klonen.
- **Duplizieren** einer Instanz samt Datenbank.
- **Dev Container:** Instanz direkt im Web-Container öffnen (Intelephense mit der PHP-Version der Instanz).
- **Ressourcen** (CPU, RAM, Speicher) im Tooltip einer Instanz.
- **Übersichtsseite für unbekannte Domains** statt eines Fehlers, mit Links zu allen Instanzen; „Warum brauchen die Adressen einen Port?“ zeigt, wer 80/443 belegt (Programme, Firewall-Umleitungen wie yerd) und wie man es behebt.

### 🔧 Technik
- Image: `www-data` hat ein beschreibbares Home (für Dev Container) – die Images werden beim nächsten Start einmal neu gebaut.
- `npm run sync-tools` übernimmt die KI-Tool-Definitionen ins Manifest.

### 🐛 Fehlerbehebungen
- **Image-Updates erreichen jetzt auch bestehende Instanzen:** Die Build-Dateien in `docker/` werden aktualisiert, solange sie nicht von Hand geändert wurden (Prüfsummen in `docker/.generated.json`); geänderte Dateien bleiben erhalten.
- **Dev Container:** „Im Dev Container öffnen“ startet die Instanz vorher mit dem aktuellen Image – vorher schlug das Einrichten mit „Permission denied“ auf `/var/www/.vscode-server` fehl.
- **Dev Container:** Das Terminal startet mit `bash` (vorher: „/usr/sbin/nologin konnte nicht gestartet werden“).

## Version 2.0.1 (2026-11-04)

### 🐛 Fehlerbehebungen
- **Linux:** 1.x-Instanzen ließen sich nicht modernisieren und nicht löschen, weil ihre Dateien den Container-Benutzern (`www-data`, `mysql`) gehören. Beim Modernisieren wird der Webroot jetzt dem eigenen Benutzer übergeben, beim Löschen hilft bei Bedarf ein kurzlebiger Container.
- **Proxy-Ports:** Die Port-Prüfung erkennt jetzt auch Umleitungen per Firewall-Regel (z. B. yerd) und wertet `EACCES` auf macOS nicht mehr als „belegt“. Sind 80/443 wieder frei, wechselt der Proxy automatisch zurück.
- **Docker Desktop ohne privilegierten Helfer:** Ports unter 1024 werden dann automatisch auf allen Schnittstellen gebunden.
- **Mehrere Prozesse:** Extension, MCP-Server und weitere Fenster lesen geänderte Proxy-Ports sofort neu ein.
- **Icon:** Das „R“ in der Aktivitätsleiste sitzt jetzt oben links und wird nicht mehr vom Badge mit den laufenden Instanzen verdeckt.
- README-Screenshots zeigen die Standard-Adressen ohne Port.

### 📦 Update
`redaxo-multi-instances-manager-2.0.1.vsix` herunterladen → VS Code → Erweiterungen → **…** → **Aus VSIX installieren…** → **Developer: Reload Window**.

## Version 2.0.0 (2026-11-04)

Kompletter Neuaufbau nach den aktuellen VS-Code-Vorgaben – **bestehende 1.x-Instanzen funktionieren weiter.**

### 📦 Installation / Update von 1.x
1. `redaxo-multi-instances-manager-2.0.0.vsix` unten bei diesem Release herunterladen.
2. VS Code → Erweiterungen → **…** → **Aus VSIX installieren…** – einfach über die alte Version, nichts deinstallieren.
3. **Developer: Reload Window**. Alle Instanzen erscheinen wieder und laufen unverändert (gleiche Container, Ports, Zugangsdaten).
4. Einmalig **„REDAXO: HTTPS-Zertifikaten vertrauen (mkcert)“** ausführen.
5. Optional pro Instanz **„Instanz modernisieren…“** – mit automatischem Backup – für `https://<name>.localhost`, PHP-Wechsel, Xdebug und Mailpit.

Hinweise: Belegt ein anderer lokaler Server Port 80/443 (Atelier, yerd, Herd, Valet, MAMP …), weicht der Proxy automatisch auf z. B. `:8443` aus. Die von 1.x angelegten `<name>.local`-Einträge in `/etc/hosts` werden für modernisierte Instanzen nicht mehr gebraucht. Ausführlich: [Update von Version 1.x](https://github.com/FriendsOfREDAXO/redaxo-multi-instances-vscode#update-von-version-1x).

### ✨ Neu
- **Ein Image für alle Instanzen:** Apache + mod_php für PHP 8.1–8.6 (8.6 als RC) – die gewählte PHP-Version gilt jetzt auch für REDAXO-Instanzen. Enthalten: ImageMagick, libvips (PHP FFI), Poppler, Ghostscript, ffmpeg, Composer, Xdebug.
- **HTTPS auf `*.localhost`** über einen gemeinsamen Proxy: `https://<name>.localhost`, Wildcard-Subdomains und beliebige Zusatzdomains (Multidomain/YRewrite) – ohne Hosts-Datei, mit mkcert-Zertifikaten. Ports werden automatisch gewählt.
- **REDAXO 6:** Composer-Projekt (`redaxo/project:6.x-dev`) oder Klon von `redaxo/core` 6.x zum Mitentwickeln, vollautomatisches Setup.
- **Mailpit** fängt alle Mails ab, **Adminer 6.3** als gemeinsamer Dienst.
- **MariaDB 12.3 LTS** (Standard) und 13.0, sichere Upgrades (keine Downgrades).
- **Copilot:** 10 Language-Model-Tools für den Agent-Modus, `@redaxo` mit Tool-Calling und `/help`.
- **Claude:** MCP-Server für Claude Code / Claude Desktop (`REDAXO: Claude verbinden (MCP)`), `AGENTS.md`, `CLAUDE.md` und `.mcp.json` pro Instanz.
- **1.x-Instanzen modernisieren** (Backup vorab, Daten/Ports/Container bleiben), Import von 1.x-Exporten.
- Xdebug umschaltbar, weitere Datenbanken, REDAXO-Konsole, Live-Status über Docker-Events.
- **Mitgelieferte Hilfe** (Deutsch/Englisch): `REDAXO: Hilfe`.

### 🎨 Oberfläche
- Nur noch native VS-Code-Oberfläche: Instanz-Liste mit Details, Dienste-Ansicht, Assistent in zwei Schritten, Walkthrough, Statusleiste.
- Deutsch und Englisch (folgt der Sprache von VS Code).

### 🧹 Vereinfacht
- Ports, Versionen, Sprache und Zeitzone werden automatisch ermittelt. Verbleibende Einstellungen: `instancesPath`, `dockerPath`.
- Entfernt: PHP 7.4, MariaDB 10.6 (EOL), `.local`-Domains, Webviews, Hosts-Datei-Verwaltung.

### 🔧 Technik
- esbuild, TypeScript 6, ESLint 10, `vscode.l10n`, `LogOutputChannel`.
- Unit-, Integrations- (VS Code) und End-to-End-Tests mit Docker; 0 npm-audit-Findings.

## Version 1.21.0 (2026-04-30)

### ✨ New Features
- **Instance Transfer**: Export/Import kompletter Instanzen als `.tar.gz`-Bundle mit Manifest, Konfiguration und optionalem DB-Dump.
- **Maintenance Menü**: Port-Reorganisation, Restart laufender Instanzen und Prune verwaister Docker-Ressourcen.
- **MariaDB Version Switch**: Versionswechsel pro Instanz inklusive Anpassung von `.env` und `docker-compose.yml`.

### 🔧 Improvements
- **TreeView Hierarchie**: Running/Stopped als echte, aufklappbare Kategorien statt flacher Liste.
- **PHP Defaults**: `8.5` als Default-Version in den Settings ergänzt.
- **Dependency Refresh**: Non-breaking Updates der Dev-Dependencies für aktuellen Build-Stand.

### 📝 Notes
- Verbleibende `npm audit`-Findings liegen primär in der Test-Toolchain und werden separat über Major-Upgrades adressiert.

## Version 1.11.4 (2026-03-23)

### 🐛 Bug Fixes
- **Login Info Anzeige**: REDAXO Backend-Zugangsdaten (Username/Passwort) wurden im Login Info Dashboard nicht angezeigt (veralteter Build)
- **Build-Prozess**: Extension korrekt neu kompiliert und paketiert – `dist/extension.js` war veraltet

### 🔧 Technical
- Neu kompiliert mit webpack 5.105.0
- VSIX-Package aktualisiert auf aktuellen Stand des Quellcodes

---

## Version 1.11.3 (2026-02-09)

### ✨ New Features
- **💾 Create Additional Databases**: Neue Funktion zum Erstellen zusätzlicher Datenbanken in einer Instanz
  - Verfügbar über Kontext-Menü bei laufenden Instanzen
  - Automatische GRANT ALL PRIVILEGES für den Standard-User
  - Sofortige Sichtbarkeit in Adminer nach Neu-Login
  - Validierung von Datenbanknamen (nur alphanumerische Zeichen und Unterstriche)
  - Standard: utf8mb4_unicode_ci Collation

### 🐛 Bug Fixes
- **MariaDB Client Detection**: Automatische Erkennung von `mariadb` vs `mysql` Client in DB-Containern
- **SQL Escaping**: Verbesserte Shell-Escaping für Datenbanknamen und Credentials
- **Separate Commands**: Verwendet 3 separate SQL-Befehle für höhere Zuverlässigkeit
  - CREATE DATABASE (kritisch)
  - GRANT PRIVILEGES (graceful fallback)
  - FLUSH PRIVILEGES (graceful fallback)

### 🔧 Technical Improvements
- DatabaseQueryService erweitert um `createDatabase()` und `listDatabases()` Methoden
- Robuste Command-Ausführung mit fehlertoleranten non-critical Operationen
- Bessere Integration mit Adminer für Multi-Database-Support

### 📝 Documentation
- README erweitert um Multi-Database Support Sektion
- Detaillierte Verwendungsanleitung und Anwendungsfälle
- Release Notes mit allen Bugfixes dokumentiert

---

## Version 1.11.2 (2026-02-09)

### 🐛 Bug Fixes
- SQL Escaping Fix: Verbesserte Shell-Escaping für Datenbanknamen in CREATE DATABASE Queries
- Password Handling: Passwort wird in Quotes übergeben für bessere Kompatibilität

---

## Version 1.11.1 (2026-02-09)

### 🐛 Bug Fixes
- MariaDB Client Detection Fix: Automatische Erkennung von `mariadb` vs `mysql` Client
- Fix für "mysql: not found" Fehler bei MariaDB 11.x Containern

---

## Version 1.11.0 (2026-02-09)

### ✨ New Features
- **Create Additional Databases**: Neue Funktion zum Erstellen zusätzlicher Datenbanken
- Zeigt existierende Datenbanken an
- Validierung von Datenbanknamen
- Direkter Adminer-Link nach Erstellung

### 🔧 Improvements
- DatabaseQueryService um Database-Management erweitert
- QuickPick-Menü um Database-Creation erweitert

---

## Version 1.10.1 (2026-02-08)

### 📦 Dependency Updates
- Updated all development dependencies to latest versions
- @types/node: 22.x → 25.2.2
- @types/vscode: 1.103.0 → 1.109.0
- @typescript-eslint/eslint-plugin: 8.39.0 → 8.54.0
- @typescript-eslint/parser: 8.39.0 → 8.54.0
- eslint: 9.32.0 → 9.39.2
- ts-loader: 9.5.2 → 9.5.4
- typescript: 5.9.2 → 5.9.3
- webpack: 5.101.0 → 5.105.0
- mocha: added at 11.7.5

### 🔧 Maintenance
- Improved build configuration
- Enhanced compatibility with latest VS Code versions



## [1.10.0] - 2025-11-22

### Changed
- 🧹 **DB import/export removed from extension**: Direct export/import methods were removed from the extension codebase and UI. Use the global Adminer UI (Open in Adminer / Start Adminer) or external tools for database dump workflows.
- 🔒 **Safer default**: Avoid running dumps/imports from the extension to reduce accidental destructive imports; Adminer provides a safer interactive experience with pre-filled credentials.
- 🧪 **Tests updated**: Unit tests referencing export/import adjusted or removed where relevant.

### Notes
- This release simplifies maintenance and improves reliability by delegating DB dump responsibilities to Adminer which already ships with upload/size limits and a container lifecycle.

## [1.9.0] - 2025-11-21

### Added
- 🎯 **Custom Instance Full Support**: Vollständige Unterstützung für Custom REDAXO Instanzen mit individuellen Verzeichnisstrukturen
- 🔍 **Smart Path Detection**: Automatische Erkennung von REDAXO Verzeichnisstrukturen (Standard, Custom mit public/, Root-Level)
- 🚀 **Dynamic Console Path Resolution**: Intelligente Erkennung des REDAXO Console-Pfads (`/var/www/html/bin/console` oder `/var/www/html/redaxo/bin/console`)
- 📁 **Flexible FileSystem Service**: Unterstützt alle REDAXO-Pfadstrukturen (redaxo/, public/redaxo/, root-level)
- ⚡ **Performance Caching**: Path-Detection wird gecacht für schnellere wiederholte Zugriffe
- 🔧 **Enhanced Chat Participant**: Alle @redaxo Commands funktionieren jetzt mit Custom Instances

### Fixed
- ✅ `/addons` Command funktioniert jetzt mit Custom Instances (z.B. welling)
- ✅ `/console` Command erkennt korrekte Console-Pfade automatisch
- ✅ `/config` und `/logs` Commands unterstützen verschiedene Verzeichnisstrukturen
- ✅ Container-Namens-Auflösung für Custom Instances (wellingweb, coredb statt redaxo-welling)

### Technical
- `RedaxoConsoleService.getConsolePath()`: Prüft `/var/www/html/bin/console` vor Standard-Pfad
- `FileSystemService.detectRedaxoBasePath()`: Erkennt 3 Strukturen (root-level mit /data/core/ Check, redaxo/, public/redaxo/)
- Cache-Maps für Console-Pfade und Base-Pfade zur Performance-Optimierung
- Robustere Fehlerbehandlung mit try-catch pro Pfad-Check
- Alle convenience methods (readConfig, listAddons, readLog, etc.) verwenden dynamische Pfaderkennung

### Improved
- 📊 Bessere Fehlerbehandlung wenn Container nicht gefunden werden
- 🎨 Konsistente Error-Returns mit korrekten Typen (FileReadResult, FileListResult, FileInfo[], boolean)
- 🔄 Helper-Methoden für Container-Namen-Auflösung in allen Services
- 📝 Service-Initialisierung mit DockerService für zentrale Container-Verwaltung

---

## [1.8.2] - 2025-11-21

### Added
- 🗄️ **Adminer Database Management**: Globaler Adminer-Container für Datenbankverwaltung aller Instanzen
- 🔗 **One-Click Database Access**: Rechtsklick auf laufende Instanz → "Open in Adminer" öffnet Browser mit vorausgefüllten Credentials
- 📋 **Clipboard Integration**: Passwort wird automatisch in Zwischenablage kopiert für schnellen Login
- 🐳 **Docker Network Integration**: Automatische Verbindung der DB-Container zum Adminer-Netzwerk
- 📊 **Large File Support**: PHP konfiguriert für 512MB Uploads (Dump-Import/Export)
- 🔧 **Context Menu Commands**: "Show REDAXO Logs" und "Install CLI Tools" direkt im Kontextmenü
- 🌐 **Port 9200**: Adminer läuft auf dediziertem Port 9200
- 🎯 **Custom Instance Support**: Intelligente Container-Namens-Auflösung für Custom und Standard REDAXO Instanzen

### Technical
- Neue `AdminerService`: Lifecycle-Management für globalen Adminer-Container
- `adminer:latest` Image mit custom PHP-Konfiguration (upload_max_filesize, post_max_size, memory_limit: 512M)
- Automatische Netzwerk-Erstellung (`redaxo-adminer-network`) für Container-zu-Container Kommunikation
- DNS-konforme Hostname-Auflösung für Custom-Instanzen (entfernt Unterstriche)
- Adminer URL-Parameter: `?username=X&db=Y&server=Z` für Pre-Fill
- Context Menu: `showRedaxoLogs`, `installCLITools`, `openInAdminer` Commands
- FileSystemService Integration für REDAXO Log-Dateien (redaxo.log, system.log)

---

## [1.8.1] - 2025-11-21

### Improved
- 🔍 **MariaDB/MySQL Tool-Erkennung**: `/install-tools` erkennt jetzt automatisch MariaDB vs MySQL Container
- 🛠️ **Native Database Tools**: Verwendet `mariadb`/`mariadb-dump` für MariaDB-Images und `mysql`/`mysqldump` für MySQL-Images
- 📦 **Intelligente Installation**: Prüft auf vorhandene Tools vor Installation und vermeidet redundante Operationen
- 📊 **Präzise Reporting**: Zeigt tatsächlich installierte/gefundene Tool-Namen an statt generischer Bezeichnungen

### Technical
- `DatabaseQueryService.ensureMysqlClient()`: Erkennt MariaDB und MySQL native Clients
- `redaxoChatParticipant.installDbContainerTools()`: Unterstützt beide Datenbanksysteme mit korrekter Tool-Erkennung
- Verbesserte Fallback-Logik für verschiedene Package Manager (apt-get, apk, yum)

---

## [1.8.0] - 2025-01-21

### Added
- 🤖 **GitHub Copilot Chat Integration**: Neuer Chat Participant `@redaxo` für direkte Instanz-Verwaltung aus Copilot Chat
- ⚡ **10 Slash Commands**: `/create`, `/start`, `/stop`, `/console`, `/query`, `/articles`, `/addons`, `/config`, `/logs`, `/install-tools`
- 🛠️ **CLI Tools Installation**: `/install-tools` Command installiert automatisch vim, nano, curl, wget, unzip, git, mysql, mysqldump
- 🔧 **REDAXO Console Service**: Direkte Ausführung von REDAXO Console Commands via Docker exec
- 🗄️ **Database Query Service**: MySQL-Queries direkt auf REDAXO-Datenbank ausführen mit automatischer MySQL Client Installation
- 📁 **FileSystem Service**: Dateien in REDAXO-Containern lesen/schreiben
- 🔍 **Dynamische Container-Erkennung**: Unterstützung für Standard (`redaxo-name`) und Custom (`nameweb`) Container-Namen
- 📖 **Erweiterte Dokumentation**: README und Hilfe-Webview um Copilot Chat Features erweitert

### Technical
- Neue Services: `RedaxoConsoleService`, `DatabaseQueryService`, `FileSystemService`
- Chat Participant Handler mit 9 Command-Handlern
- Follow-up Provider für Chat-Vorschläge
- Package.json: ChatParticipants Contribution Point
- Dokumentation: `COMMUNICATION_SERVICES.md` für Service-APIs

---

## [1.7.1] - 2025-08-30

### Fixed
- **Admin Password Authentication**: REDAXO admin password now shows actual password from .env file instead of hardcoded 'admin'
- **Login Info UI**: Fixed copy and visibility toggle buttons for admin password functionality
- **Password Display**: Corrected password extraction from MYSQL_PASSWORD environment variable
- **JavaScript Interactions**: Fixed selectors for password field visibility toggles and clipboard operations

### Improved
- Enhanced password field handling in login info webview
- Better error handling for password extraction from Docker environments

---

## [1.7.0] - 2025-08-29

### Changed
- Removed Modern Login Info preview from context menu
- Maintained clickable URLs functionality in login info
- Streamlined context menu by removing demo/preview entries

### Fixed
- Improved user interface consistency
- Cleaned up unnecessary context menu entries

---

## [1.6.5] - 2025-08-29

### 🎯 Smart User Interface
- **Context-Aware Display**: REDAXO Backend Login only shown for standard REDAXO instances
- **Custom Instance Clarity**: Password hints clearly indicate "Password = Instance Name" for custom instances
- **Intelligent UI**: Interface adapts based on instance type (custom vs standard REDAXO)

### 🗄️ MariaDB Version Updates
- **Updated Options**: MariaDB 11.6 (LTS), 11.5, 11.4, 11.3, 11.2, 10.11 available
- **Modern Database**: Latest MariaDB versions for improved performance and security
- **Multiple Choices**: Users can select appropriate MariaDB version for their needs

### 🔧 DNS-Compliant Containers
- **Container Names**: All new custom instances use DNS-compliant names without underscores
- **Improved Compatibility**: Better network connectivity and hostname resolution
- **Automatic Generation**: Helper functions ensure consistent naming for all new instances

### 🏆 Enhanced Custom Instance Management
- **Smart Detection**: Improved recognition of custom vs standard REDAXO instances
- **Backward Compatibility**: Supports both old (instance_web) and new (instanceweb) naming conventions
- **Clear Communication**: Users understand password conventions for custom instances

## [1.6.4] - 2025-08-29

### 🔧 Bug Fixes
- **Database Port Mapping**: Fixed external port display to show correct mapped ports from docker-compose.yml
- **Root Credentials**: Added root database credentials to External Access tab
- **Variable Consistency**: Fixed template variable mapping between dockerService and webview rendering

### 🏆 Technical Improvements
- **Correct Property Names**: Fixed `dbExternalPort`/`dbExternalHost` vs `dbPortExternal`/`dbHostExternal` mismatch
- **Port Extraction**: MySQL ports correctly extracted from docker-compose.yml port mappings
- **Database Info Display**: Proper differentiation between internal (3306) and external (mapped) ports

## [1.6.3] - 2025-08-29

### 🔧 Critical Bug Fixes
- **Database Port Mapping**: External DB ports correctly extracted from docker-compose.yml  
- **Root Credentials Display**: Root credentials available in both Container-Internal and External Access tabs
- **Variable Name Consistency**: Fixed variable mapping between dockerService and extension

## [1.6.2] - 2025-08-28

### 🔧 Critical Fixes
- **Hosts File Management**: Behebung von Duplikaten in /etc/hosts durch exakte Pattern-Matching
- **SSL_ERROR_RX_RECORD_TOO_LONG Fix**: Vollständige HTTP-zu-HTTPS Redirect-Implementierung verhindert Mixed-Protocol Fehler
- **Improved Host Detection**: Präzise `grep` Pattern vermeiden False-Positives bei ähnlichen Hostnamen (z.B. 'hhhh.local' vs 'hhhhhhh.local')

### ✨ New Features  
- **Hosts File Manager**: Neue `Manage Hosts File` Funktion mit drei Optionen:
  - **Show Hosts File**: Zeigt alle .local Einträge in der hosts-Datei
  - **Clean Duplicates**: Entfernt automatisch doppelte Einträge
  - **Reset Local Entries**: Komplettes Reset aller .local Einträge
- **Enhanced SSL Configuration**: Verbesserte Apache SSL-Konfiguration mit automatischen HTTP-Redirects
- **Duplicate Cleanup**: Automatische Bereinigung bei Host-Einträgen vor dem Hinzufügen neuer

### 🛡️ Security & Reliability
- **Exact Host Matching**: `^127\.0\.0\.1[[:space:]]+instancename\.local[[:space:]]*$` Pattern verhindert False-Positives
- **SSL Protocol Optimization**: Separate HTTP (Port 80) und HTTPS (Port 443) VirtualHosts mit korrekten Redirects  
- **Apache Module Management**: Korrekte SSL-Modul Aktivierung/Deaktivierung basierend auf SSL-Einstellungen
- **Backup Integration**: Automatische hosts-Datei Backups vor Änderungen

### 🔧 Technical Improvements
- **cleanupHostsFile()**: Neue Funktion entfernt duplicate Einträge vor dem Hinzufügen
- **Enhanced SSL Setup**: HTTP VirtualHost mit Redirect zu HTTPS verhindert Mixed-Content Fehler
- **Improved Error Handling**: Bessere Fehlerbehandlung bei hosts-Datei Operationen
- **Bundle Size**: 234 KiB mit allen neuen Host-Management Features

## [1.6.1] - 2025-08-28

### 🔑 Enhanced Database Access
- **MySQL Root User Support**: Vollständiger MySQL Root-User Zugang für beide Instanztypen (REDAXO und Custom)
- **Expanded Credentials Display**: Separate Bereiche für Standard User und Root User in beiden Verbindungstypen
- **Enhanced Copy Functionality**: 16+ Copy-Buttons für alle Database-Credentials inklusive Root-User
- **Unified Database Management**: Einheitliche Root-User Funktionalität für Standard REDAXO und Custom Instances
### ✨ UI Improvements
- **Clear User Separation**: Deutliche Trennung zwischen Standard User (redaxo/instanceName) und Root User
- **Complete Credential Coverage**: Sowohl interne (Container-zu-Container) als auch externe (localhost:port) Root-User Credentials
- **Enhanced Security**: Vollständiger Zugang zu MySQL Root-Funktionalität für erweiterte Database-Administration
- **Copy-Button Enhancement**: Ein-Klick-Kopieren für alle User-Typen und Verbindungsarten

### 🔧 Technical
- **DockerService Enhancement**: Erweiterte `getLoginInfo()` mit `dbRootPassword` für beide Instanztypen
- **Root Password Detection**: Automatische Erkennung von `DB_ROOT_PASSWORD`/`MYSQL_ROOT_PASSWORD` (REDAXO) und `'root'` (Custom)
- **JavaScript Functions**: Neue Copy-Funktionen für Root-User Credentials (intern/extern)
- **Bundle Optimization**: Effiziente Integration ohne signifikante Größenzunahme (218 KiB)

## [1.6.0] - 2025-08-28

### 🚀 Major Improvements
- **Simplified REDAXO Setup**: Komplett vereinfachte Installation durch Nutzung der nativen Docker Image Auto-Setup Funktionalität
- **Eliminated Installation Conflicts**: Behebt "User admin already exists" Fehler durch Wegfall komplexer Database-Cleanup Routinen
- **Native Docker Integration**: Voll auf FriendsOfREDAXO/docker-redaxo Image Auto-Installation optimiert
- **Reduced Bundle Size**: Code-Optimierung reduziert Bundle-Größe von 215 KiB auf 212 KiB

### ✨ Enhanced
- **Streamlined Setup Process**: Setup-Script fokussiert sich auf Login-Informationen statt komplexe Database-Management
- **Preserved SSL/HTTPS**: Alle SSL-Zertifikat und HTTPS-Funktionen bleiben vollständig erhalten
- **Environment Variable Setup**: Optimierte REDAXO_* Environment Variables für nahtlose Auto-Installation
- **Maintainable Codebase**: Deutlich einfachere und wartbarere Code-Struktur

### 🔧 Technical
- **Docker Image Compatibility**: 100% kompatibel mit friendsofredaxo/docker-redaxo Auto-Setup Features
- **SSL Configuration**: Beibehaltung aller mkcert-basierten SSL-Konfigurationen und Apache-Einstellungen
- **Database Persistence**: MySQL Volume-Persistenz funktioniert jetzt konfliktfrei mit Auto-Installation

## [1.5.2] - 2025-08-27

### 🔧 Fixed
- **MySQL External Access**: Verbesserte MySQL Port-Mapping für externe Datenbankverbindungen
- **Login Information**: Vollständige Anzeige von internen und externen Datenbankzugangsdaten
- **Custom Instances**: MySQL Ports werden jetzt korrekt für Custom Instances zugewiesen
- **Port Management**: Automatische Zuweisung freier MySQL Ports für alle Instanztypen

### ✨ Enhanced
- **Database Credentials**: Separate Bereiche für interne (Container-zu-Container) und externe (localhost:port) Verbindungen
- **Copy Functionality**: 10+ Copy-Buttons für alle Datenbankverbindungsparameter
- **Instance Detection**: Verbesserte Erkennung von Custom vs. REDAXO Instanzen für korrekte Credential-Anzeige

## [1.5.1] - 2025-08-26

### 🎨 Changed
- **Activity Bar Icon**: Neues großes, fettes "R" Icon für bessere Sichtbarkeit
- **Visual Branding**: Optimierte REDAXO Erkennbarkeit in VS Code Activity Bar
- **Icon Format**: Monochrome SVG mit automatischer Theme-Anpassung

## [1.5.0] - 2025-08-26

All notable changes to the "redaxo-multi-instances-manager" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [1.4.0] - 2025-08-26

### Added
- **Help & Documentation System**: Comprehensive help page with quick start guide
- **Intuitive Instance Interaction**: Single-click on instances now opens action menu
- **Built-in Help Button**: Question mark icon in toolbar for easy access to documentation
- **Instance Type Comparison**: Clear explanation of Custom Instance vs. Create Instance difference

### Changed
- **Instance Click Behavior**: Single-click now shows action menu instead of opening browser
- Right-click context menu still available for power users

## [1.3.0] - 2025-08-26

### Added
- Visual Instance Type Distinction in TreeView with different icons and labels
- Copy buttons for login information (URLs, credentials, etc.)
- Enhanced hosts file management with duplicate detection
- Unified PHP configuration templates across all instance types
- Dynamic release script with automatic version detection from package.json

### Fixed
- SSL certificate mounting path corrected to `/etc/apache2/ssl`
- REDAXO console parameter fixed (`--servername` instead of `--server-name`)
- Apache container startup issues resolved
- PHP limits inconsistencies between standard and custom instances
- Duplicate hosts file entries prevention

### Changed
- Custom instances now show "Custom" label and package icon in TreeView
- Standard REDAXO instances show "REDAXO" label and server-environment icon
- Improved tooltips with instance type information
- Enhanced hosts file dialog with better user experience

## [1.1.0] - Previous Release

### Added
- Custom Instance support (renamed from Empty Instance)
- Improved path detection for workspace/finder operations

### Removed
- Database Information command and context menu

### Changed
- PHP version selection limited to 7.4 and 8.1-8.5
- MariaDB consolidated to version 11.3
- Updated branding and versioning

## [Unreleased]

- Initial release