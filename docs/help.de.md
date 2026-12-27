# REDAXO Multi-Instances – Hilfe

Diese Hilfe öffnest du jederzeit mit **REDAXO: Hilfe** (Befehlspalette `⇧⌘P` / `Strg+Umschalt+P`) oder über das **?** in der Instanz-Liste.

- [Schnellstart](#schnellstart)
- [Die Instanz-Liste](#die-instanz-liste)
- [Domains und HTTPS](#domains-und-https)
- [AddOn-Updates](#addon-updates)
- [Live-Server: Stand holen, abgleichen, deployen](#live-server-stand-holen-abgleichen-deployen)
- [Lokale Server (ohne Docker)](#lokale-server-ohne-docker)
- [Arbeiten mit einer Instanz](#arbeiten-mit-einer-instanz)
- [REDAXO 6](#redaxo-6)
- [KI: Copilot und Claude (MCP)](#ki-copilot-und-claude-mcp)
- [Xdebug](#xdebug)
- [Fehler im Problems-Panel](#fehler-im-problems-panel)
- [Sicherungspunkte](#sicherungspunkte)
- [Git](#git)
- [Weitere Werkzeuge](#weitere-werkzeuge)
- [Export, Import und Instanzen aus 1.x](#export-import-und-instanzen-aus-1x)
- [Installation und Updates](#installation-und-updates)
- [Problemlösung](#problemlösung)

---

## Schnellstart

1. **Docker** starten (Docker Desktop, OrbStack, Colima oder Docker Engine mit Compose v2).
2. In der Aktivitätsleiste **REDAXO** öffnen → **+** (Neue Instanz).
3. Namen eingeben, z. B. `kunde-shop` → **REDAXO** wählen.
4. Nach etwa einer Minute erscheint eine Meldung mit **Backend öffnen** und **Passwort kopieren**.

Der Name ist gleichzeitig die Adresse: **https://kunde-shop.localhost**.
Beim ersten Start einer PHP-Version wird das Docker-Image gebaut – das dauert einige Minuten, danach geht es in Sekunden.

**Empfohlen:** einmalig **REDAXO: HTTPS-Zertifikaten vertrauen (mkcert)** ausführen. Dann zeigt der Browser keine Zertifikatswarnungen mehr.
mkcert installieren: macOS `brew install mkcert nss` · Windows `winget install FiloSottile.mkcert` · Linux `sudo apt install mkcert libnss3-tools`.

## Die Instanz-Liste

| Symbol | Bedeutung |
|---|---|
| grüner Haken | Instanz läuft |
| leerer Kreis | Instanz ist gestoppt |
| Warnsymbol | nur ein Teil der Container läuft – „Container neu aufbauen“ hilft |

**▶ / ■** rechts neben dem Namen startet bzw. stoppt die Instanz, das **Haus-Symbol** öffnet das Backend.
Aufgeklappt zeigt jede Instanz:

| Eintrag | Klick |
|---|---|
| Frontend / Backend | öffnet die Seite im Browser |
| Domains | zusätzliche Hostnamen verwalten |
| Login | kopiert das Admin-Passwort |
| Datenbank | zeigt alle Zugangsdaten zum Kopieren |
| Ordner | öffnet die Instanz in VS Code |
| Claude | nur mit installiertem Claude Code: die Sitzungen aus dem Instanz-Ordner (Titel, Datum) – Klick öffnet sie im Claude-Chat (bei Bedarf in einem neuen Fenster mit ihrem Ordner), das Terminal-Symbol setzt sie mit `claude --resume` im Terminal fort, „Neue Sitzung“ startet eine; das Stift-Symbol benennt eine Sitzung um (wie `/rename`) |

Alle weiteren Aktionen findest du per **Rechtsklick** auf die Instanz: oben das Häufige, darunter die Untermenüs **Werkzeuge** (Cache, Konsole, Shell, SQL, Adminer, Debugging, Logs), **Live-Server**, **Sichern & Übertragen** und **Einstellungen**, ganz unten **Umbenennen…** (Ordner, Container und Adresse folgen dem neuen Namen, Dateien und Datenbank bleiben) und **Löschen…**. Der Bereich **Dienste** zeigt den HTTPS-Proxy, Mailpit und Adminer.
Die Statusleiste unten links zeigt, wie viele Instanzen laufen.

## Domains und HTTPS

Ein gemeinsamer Proxy liefert alle Instanzen per HTTPS aus:

- `https://<name>.localhost` und jede Subdomain `https://*.<name>.localhost` funktionieren automatisch.
- Weitere Domains wie `shop.localhost` oder `kunde-b.localhost` per **Domains…** hinzufügen. So lassen sich
  YRewrite-Multidomain-Setups lokal testen: In YRewrite einfach dieselben Domains eintragen.
- `*.localhost` zeigt immer auf deinen Rechner – die Hosts-Datei wird nicht gebraucht.
- Sind die Ports 80/443 belegt (z. B. durch einen anderen lokalen Webserver), wählt der Proxy automatisch freie Ports –
  die Adressen lauten dann z. B. `https://kunde.localhost:8443`. Die Instanz-Liste zeigt immer die richtige Adresse.

Direkt ohne Proxy ist jede Instanz zusätzlich unter `http://localhost:<port>` erreichbar (siehe **Zugangsdaten…**).

## AddOn-Updates

Rechtsklick auf eine laufende Instanz → **Werkzeuge → AddOn-Updates…** zeigt, was es Neues gibt: bei REDAXO 5 die AddOns aus
dem Installer von redaxo.org, bei REDAXO 6 die direkten Composer-Pakete. Hauptversionen (z. B. 7.x → 8.0) und Vorabversionen
(beta, RC) sind markiert und nicht vorausgewählt – vorher den Changelog lesen. Bei REDAXO 6 zeigt die Liste auch, wenn die
`composer.json` eine Version festschreibt; ein Update ändert dann nichts und wird so gemeldet. Vor dem Einspielen kann ein
**Sicherungspunkt** entstehen (rückgängig über „Sicherungspunkte…“). REDAXO 5: `install:update`, REDAXO 6: `composer update … -W`,
danach `migrate` und `cache:clear`.

**AddOn-Updates aller Instanzen** (Menü „…“ über der Liste) erstellt einen Bericht über alle laufenden Instanzen. Claude kann
die Updates einer Instanz über das MCP-Tool `list_updates` abfragen.

## Live-Server: Stand holen, abgleichen, deployen

Rechtsklick auf eine Instanz → **Live-Server einrichten…**: SSH-Ziel (`benutzer@host` oder Host aus `~/.ssh/config`), der
Ordner auf dem Server, der dem lokalen Webroot entspricht, und das PHP-CLI dort. Die Extension prüft die Verbindung und findet
Konsole und Medienordner. Gespeichert wird in `redaxo-remote.json` im Instanz-Ordner – **ohne Passwörter**: SSH nutzt deine
Schlüssel, die Datenbank-Zugangsdaten liest die Extension bei jedem Dump auf dem Server aus REDAXO (`db:connection-options`).

| Aktion | Was passiert |
|---|---|
| **Mit Live abgleichen** | Liste der Dateien, die lokal neu, geändert oder nur auf dem Server sind – Auswahl zeigt den Unterschied (Diff). Liest nur. |
| **Live-Stand holen…** | Datenbank (die lokale wird vorher in `backups/` gesichert, Hostnamen werden umgeschrieben) und/oder neue und geänderte Medien. Auf dem Server wird nur gelesen. |
| **Auf Live deployen…** | Probelauf → Dateiliste zum Abwählen → Bestätigung. Überträgt nur Dateien (keine Datenbank, keine Medien, keine `.env.local`/`var/`/`redaxo/data/`), löscht auf dem Server nichts und legt überschriebene Dateien in `~/backup-deploy-<Zeit>/files` ab. Danach laufen die Befehle aus `afterDeploy` (Standard: `cache:clear`, bei REDAXO 6 auch `migrate`). |

Ausgenommen sind außerdem Dateien aus `.gitignore` (abschaltbar mit `"respectGitignore": false`) und Muster aus einer
`.deployignore` im Webroot bzw. `"exclude"` in `redaxo-remote.json`. Hostnamen für das Holen: `"domainMap"`, z. B.
`{"www.example.org": "shop.localhost"}` – umgeschrieben werden YRewrite, URL-AddOn, consent_kit,
consent_manager und `rex_config`. Gibt es das Home-Verzeichnis auf dem Server nicht oder ist es nicht beschreibbar (z. B. SSH in
einer Chroot), legt `"backupDir"` (absoluter Pfad außerhalb des Projektordners) fest, wohin die Sicherungen beim Deploy kommen.

## Lokale Server (ohne Docker)

Nicht jedes Projekt braucht Docker und MariaDB. Reines HTML, ein Flat-File-CMS mit SQLite oder ein Vite-/Hugo-Projekt
laufen schneller als **lokaler Server**: **Lokale Server → +**, Ordner wählen – die Extension schlägt die Art vor.

| Art | Startet | Gedacht für |
|---|---|---|
| Statische Dateien | eingebauter Server der Extension, mit Live-Reload | HTML, Prototypen, Design-Übergaben |
| PHP (eingebauter Server) | `php -S` mit Document Root und Router-Skript (installiertes PHP, z. B. Homebrew) | Flat-File-CMS, kleine PHP-Tools |
| Eigener Befehl | z. B. `npm run dev -- --port $PORT --host 127.0.0.1`, `hugo server` | jeder andere Dev-Server |

- Der Ordner bleibt, wo er ist; die Extension merkt sich nur Art, Pfade und Port.
- Adresse: `http://<name>.localhost:<port>` (auch Subdomains). Läuft der HTTPS-Proxy, zusätzlich `https://<name>.localhost`.
- Server laufen im Hintergrund weiter, auch wenn VS Code geschlossen ist; Log per Klick. ▶/■, „Ändern…“, „Entfernen…“
  (der Ordner bleibt) im Rechtsklick-Menü. Claude kann sie über MCP auflisten, starten und stoppen.
- **Mehrere Websites in einem Projekt** (z. B. ein Flat-File-CMS mit `config/sites/<key>.php` und SQLite je Website):
  Unter dem Server erscheint „Sites“ mit allen Websites und ihren Adressen. Das Schloss-Symbol übernimmt deren Hostnamen in
  den HTTPS-Proxy (`https://shop.localhost` ohne Port); das Speicher-Symbol sichert die SQLite-Datenbank einer Website
  konsistent (`sqlite3 .backup`) nach `.redaxo-mi/local/backups/`. Aus den Site-Dateien werden nur `label` und `hosts`
  gelesen – sie werden nicht ausgeführt.
- Liegt der Server in einem Unterordner eines Projekts mit `CLAUDE.md`/`AGENTS.md`, zeigt „Claude“ auch dessen Sitzungen.
- Eigene Befehle müssen auf `127.0.0.1` lauschen, damit der HTTPS-Proxy sie erreicht (viele Dev-Server lauschen sonst
  nur auf `::1`) – für Vite, Astro, Next.js & Co. trägt die Extension das selbst ein.

## Arbeiten mit einer Instanz

| Aufgabe | So geht's |
|---|---|
| Cache löschen | Rechtsklick → **Cache löschen** |
| REDAXO-Konsole | Rechtsklick → **REDAXO-Konsole…**, z. B. `package:install yform` |
| Shell im Container | Rechtsklick → **Shell öffnen** (Composer, git, ImageMagick, vips … sind installiert) |
| SQL | Rechtsklick → **SQL-Konsole öffnen** oder **Datenbank in Adminer öffnen** (Passwort liegt dann in der Zwischenablage) |
| E-Mails ansehen | Dienste → **Mailpit** – alle Mails der Instanzen landen dort |
| Weitere Datenbank | Rechtsklick → **Weitere Datenbank anlegen…** |
| PHP wechseln | Rechtsklick → **PHP-Version wechseln…** (Daten bleiben erhalten) |
| MariaDB aktualisieren | Rechtsklick → **MariaDB aktualisieren…** (nur nach oben, vorher ggf. exportieren) |
| Logs | Rechtsklick → **Container-Logs anzeigen** bzw. **REDAXO-Systemlog anzeigen** |

**Eigene Anpassungen:** Die Datei `docker/custom-setup.sh` im Instanz-Ordner läuft bei jedem Start im Container
(z. B. zusätzliche Pakete, eigene PHP-Einstellungen). Eigene Compose-Ergänzungen gehören in
`docker-compose.override.yml` – die `docker-compose.yml` wird von der Extension erzeugt.

## REDAXO 6

Im Assistenten gibt es unter **REDAXO 6** zwei Varianten der Entwicklungsversion (PHP 8.5 oder neuer):

- **REDAXO 6** – Composer-Projekt (`redaxo/project:6.x-dev`) zum Ausprobieren und Bauen von Seiten.
- **REDAXO 6 Core** – Klon von `redaxo/core` (Branch `6.x`) zum Mitentwickeln. Die Dev-Instanz liegt in `project/`,
  im Webroot liegt die `AGENTS.md` des Core-Repos mit den Coding-Standards.

Datenbank, Mailer und Basis-URL werden über Umgebungsvariablen gesetzt (`DATABASE_URL`, `MAILER_DSN`, `REX_BASE_URL`).
Bei jedem Start läuft automatisch `console migrate`. AddOns werden in REDAXO 6 per `composer require` hinzugefügt.

## KI: Copilot und Claude (MCP)

### Copilot

- Im Chat **`@redaxo`** ansprechen: `/list`, `/info kunde`, `/start kunde`, `/console kunde cache:clear`,
  `/query kunde SELECT name FROM rex_article`, `/logs kunde`, `/help` – oder einfach frei fragen.
- Im **Agent-Modus** stehen die Tools `#redaxo-…` zur Verfügung. Ändernde Aktionen fragen vorher nach.

### Claude Code und Claude Desktop

Die Extension bringt einen **MCP-Server** mit. Damit kann Claude deine Instanzen genauso bedienen wie du:

1. Befehl **REDAXO: Claude verbinden (MCP)** ausführen.
2. **Claude Code** (gilt für alle Projekte und für die Claude-Code-Erweiterung in VS Code) oder **Claude Desktop** wählen.
3. Claude fragen, z. B. „Zeige meine REDAXO-Instanzen“.

Was Claude damit kann:

| Tool | Beispiel |
|---|---|
| `list_instances` | „Welche Instanzen laufen gerade?“ |
| `get_instance` | „Wie verbinde ich mich mit der Datenbank von kunde?“ |
| `list_versions` | „Welche PHP-Versionen gibt es?“ |
| `create_instance` | „Lege eine REDAXO-6-Instanz test6 an.“ |
| `start_instance` / `stop_instance` | „Starte kunde, stoppe alle anderen.“ |
| `redaxo_console` | „Installiere YForm in kunde.“ |
| `query_database` | „Wie viele Artikel sind offline?“ (nur lesend, außer du erlaubst Schreiben ausdrücklich) |
| `get_logs` | „Gibt es PHP-Fehler in kunde?“ |
| `set_domains` | „Füge shop.localhost zu kunde hinzu.“ |

Passwörter gibt der Server nur heraus, wenn ausdrücklich danach gefragt wird.

Jede Instanz enthält außerdem eine **`AGENTS.md`** (plus `CLAUDE.md` und `.mcp.json`) mit allen Fakten zur Umgebung:
Container-Namen, Pfade, Konsole, Datenbank-Host. Copilot und Claude Code lesen sie automatisch, sobald der
Instanz-Ordner geöffnet ist. Aktualisieren: Rechtsklick → **KI-Anweisungen aktualisieren (AGENTS.md)**.

### Sitzungen umziehen

Ist ein Projektordner umgezogen (oder eine Instanz umbenannt), hängen seine Claude-Sitzungen noch am alten Pfad. Rechtsklick
auf „Claude“ → **Claude-Sitzungen übernehmen…** listet zuerst die Sitzungen, deren Ordner es nicht mehr gibt. Sie werden mit
umgeschriebenen Pfaden kopiert (nur ganze Pfade), das Gedächtnis wird zusammengeführt (`MEMORY.md` ergänzt, nichts
überschrieben); die alte Kopie wandert danach auf Wunsch in den Papierkorb.

## Xdebug

Rechtsklick → **Debugging starten (Xdebug)**. Das erledigt alles in einem Schritt:

- schaltet Xdebug in der Instanz ein (sie startet dafür kurz neu),
- bietet bei Bedarf die Installation der Erweiterung „PHP Debug“ an,
- startet den Debugger mit dem richtigen Pfad-Mapping und legt `.vscode/launch.json` im Instanz-Ordner an.

Danach einen Breakpoint setzen und die Seite mit `?XDEBUG_TRIGGER=1` aufrufen (oder die Browser-Erweiterung
„Xdebug helper“ nutzen). **Xdebug ein-/ausschalten** schaltet nur um, ohne den Debugger zu starten.

## Fehler im Problems-Panel

PHP- und REDAXO-Fehler laufender Instanzen erscheinen automatisch im Bereich **Probleme** von VS Code – mit Datei und
Zeile, ein Klick springt an die Stelle. Gelesen werden REDAXOs `system.log` und die PHP-Fehlerausgabe des Containers;
angezeigt werden nur Fehler, die nach dem Start von VS Code auftreten. Leeren: **REDAXO-Probleme leeren**.

## Sicherungspunkte

Rechtsklick → **Sicherungspunkt anlegen…** sichert Datenbank und Dateien der Instanz (ohne Cache) – ideal vor einem
AddOn-Update, einer Migration oder einem Experiment. Unter **Sicherungspunkte…** lassen sie sich wiederherstellen
oder löschen. Beim Wiederherstellen werden Datenbank und Dateien exakt auf den gesicherten Stand zurückgesetzt; ein
eventuelles Git-Repository (`.git`) bleibt unberührt. Die Sicherungen liegen im Instanz-Ordner unter `.snapshots/`.

## Git

- **Neue Instanz aus Git-Repository…** (auch im Assistenten unter „Aus Git-Repository…“): klont ein Projekt mit deinen
  Git-Zugangsdaten, erkennt REDAXO 5, REDAXO 6 oder ein PHP-Projekt samt Document Root und richtet alles ein.
  REDAXO 6 bekommt `composer install` und das Setup, REDAXO 5 eine frische Installation mit leerer Datenbank.
- **Git einrichten…** (Rechtsklick): stellt den Projektordner (`project/`) unter Git – mit passender `.gitignore` für
  REDAXO (Cache, `config.yml`, Logs, Medien), optionalem Remote und erstem Commit. Danach in der Quellcodeverwaltung
  von VS Code nutzbar.

## Weitere Werkzeuge

- **Duplizieren…** kopiert eine Instanz samt Datenbank unter neuem Namen – z. B. um ein Update gefahrlos zu testen.
- **Im Dev Container öffnen** öffnet VS Code direkt im Web-Container (Erweiterung „Dev Containers“). PHP-Werkzeuge wie
  Intelephense arbeiten dann mit genau der PHP-Version der Instanz.
- **Ressourcen:** Fährst du mit der Maus über eine Instanz, zeigt der Tooltip CPU, RAM und Speicherbedarf.

## Export, Import und Instanzen aus 1.x

- **Exportieren…** erzeugt ein `.tar.gz` mit allen Dateien und einem Datenbank-Dump.
- **Instanz importieren…** legt daraus eine neue Instanz an – auch mit Exporten aus Version 1.x. Die Datenbank wird
  beim ersten Start automatisch eingespielt, die REDAXO-Server-URL angepasst.
- **Instanzen aus Version 1.x** werden weiter erkannt und funktionieren wie gewohnt. **Instanz modernisieren…**
  stellt sie auf das neue Format um: Vorher entsteht ein vollständiges Backup (`.redaxo-mi/backups/`), Dateien,
  Datenbank, Ports, Zugangsdaten und Container-Namen bleiben erhalten, die alte Konfiguration landet in `.legacy/`.

## Installation und Updates

Die Extension wird über die [GitHub-Releases](https://github.com/FriendsOfREDAXO/redaxo-multi-instances-vscode/releases)
verteilt. Neue Version installieren: `.vsix` herunterladen → Erweiterungen-Ansicht → **…** → **Aus VSIX installieren…**
→ **Developer: Reload Window**. VS Code aktualisiert solche Erweiterungen nicht automatisch; Einstellungen und
Instanzen bleiben bei einem Update erhalten.

**Von Version 1.x:** einfach über die alte Version installieren. Alle Instanzen funktionieren unverändert weiter;
modernisieren kannst du sie einzeln, wann du willst (siehe oben). Die von 1.x angelegten Einträge `<name>.local` in
`/etc/hosts` werden nur noch für nicht modernisierte Instanzen mit HTTPS gebraucht.

## Problemlösung

| Problem | Lösung |
|---|---|
| „Docker läuft nicht“ | Docker Desktop starten – die Ansicht aktualisiert sich automatisch. |
| Browser warnt vor dem Zertifikat | mkcert installieren und **HTTPS-Zertifikaten vertrauen** ausführen. Firefox ggf. neu starten. |
| Seite zeigt „… is not running“ | Die Instanz ist gestoppt – in der Liste auf ▶ klicken. |
| Frontend zeigt nach der Installation einen Fehler | Normal bei einer leeren REDAXO-Installation: im Backend einen Startartikel anlegen. |
| Erster Start dauert lange | Das Image für die PHP-Version wird einmalig gebaut. Fortschritt: **Log anzeigen**. |
| Instanz startet nicht / Warnsymbol | Rechtsklick → **Container neu aufbauen**. Dateien und Datenbank bleiben erhalten. |
| Port-Konflikte | **Wartung… → Port-Konflikte beheben** |
| Speicherplatz | **Wartung… → Docker aufräumen** entfernt Container und Images gelöschter Instanzen. |
| Unbekannte Domain zeigt eine Liste der Instanzen | Die Domain gehört zu keiner Instanz – bei der gewünschten Instanz unter **Domains…** eintragen. |
| Adressen brauchen einen Port (`:8443`) | Ein anderer lokaler Server belegt 80/443 (z. B. Atelier, yerd, Herd, Valet, MAMP). Beenden – beim nächsten Start einer Instanz wechselt der Proxy automatisch zurück. Bei yerd zusätzlich `sudo pfctl -a dev.yerd -F nat`. **Wartung… → Warum brauchen die Adressen einen Port?** zeigt, wer die Ports belegt. |
| Instanzen liegen woanders | **Wartung… → Instanzen-Ordner ändern…** oder Einstellung `redaxo-instances.instancesPath` |

Ausführliche Protokolle aller Aktionen: **REDAXO: Log anzeigen**.
Fragen und Fehler: [GitHub Issues](https://github.com/FriendsOfREDAXO/redaxo-multi-instances-vscode/issues) · [REDAXO Slack](https://redaxo.org/slack/)
