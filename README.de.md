<div align="center">

<img src="docs/icon.png" width="96" height="96" alt="CodeCrafter" />

# CodeCrafter

**Ein Programmierkurs, der sich wie ein Rollenspiel spielt. Sechs Kapitel, 18 Aufgaben, sechs Bosse — gelöst in einem Editor, der deinen Code ausführt.**

[![License: MIT](https://img.shields.io/github/license/muhammertasci11/codecrafter?style=flat-square&label=license)](LICENSE)
![Next.js 16](https://img.shields.io/badge/Next.js-16.2.6-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Chapters](https://img.shields.io/badge/chapters-6%20%C2%B7%2018%20challenges-22d3ee?style=flat-square)
![Languages](https://img.shields.io/badge/languages-24-8b5cf6?style=flat-square)

[Website](https://muhammertasci11.github.io/codecrafter/) &nbsp;·&nbsp; [Demo spielen](https://codecrafter-chi.vercel.app/game) &nbsp;·&nbsp; [Releases](https://github.com/muhammertasci11/codecrafter/releases) &nbsp;·&nbsp; [Issues](https://github.com/muhammertasci11/codecrafter/issues)

[English](README.md) &nbsp;·&nbsp; [Türkçe](README.tr.md) &nbsp;·&nbsp; **Deutsch** &nbsp;·&nbsp; [Français](README.fr.md) &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; [日本語](README.ja.md)

</div>

<p align="center">
  <img src="docs/shots/codecrafter-demo.gif" width="900" alt="Animierte Demo: der CodeCrafter-Begrüßungsbildschirm, die Sprachauswahl, eine Intro-Szene, eine Quiz-Aufgabe, eine im Monaco-Editor getippte Code-Aufgabe und das grüne Erfolgsbanner." />
</p>

<p align="center"><sub>Aufgenommen aus dem lokalen Build: Sprache wählen, Intro-Szene lesen, ein Quiz beantworten, eine Zeile JavaScript in Monaco schreiben und zusehen, wie die Tests grün werden.</sub></p>

CodeCrafter bringt die Grundlagen des Programmierens als Rollenspiel bei. Sechs Kapitel — Grundlagen, Schleifen, Funktionen, Arrays, Objekte und modernes ES6+-JavaScript — enthalten je drei Aufgaben und enden mit einem dreistufigen Boss. Aufgaben werden in **Monaco** gelöst, dem Editor aus VS Code, und die Schaltfläche „Ausführen“ schickt deinen Code an den Server, wo er gegen das Testskript der Aufgabe ausgeführt wird; die erste fehlschlagende Prüfung erscheint im Ausgabefeld. Ein Kapitel bleibt gesperrt, bis sein Boss fällt.

Die Spieloberfläche ist Türkisch. Der Begrüßungsbildschirm ist in 17 Oberflächensprachen übersetzt, und Aufgabeninhalte — Aufgabenstellung, Startcode, Testskript und Hinweis — gibt es für **24 Programmiersprachen**. JavaScript, Python und Java sind die drei, die tatsächlich laufen; die anderen 21 tragen Inhalte auf Konzeptebene.

> **Offizielle Links**
>
> - Website: [muhammertasci11.github.io/codecrafter](https://muhammertasci11.github.io/codecrafter/)
> - Code: [github.com/muhammertasci11/codecrafter](https://github.com/muhammertasci11/codecrafter)
> - Gehostete Demo: [codecrafter-chi.vercel.app](https://codecrafter-chi.vercel.app/game) — ein älterer Build; dieses Repository enthält die Fassung mit Monaco. Es gibt kein APK und keinen anderen offiziellen Download.

## Warum CodeCrafter

- **Echter Code, wirklich ausgeführt.** Jede Aufgabe bringt eine Startdatei, ein Testskript und einen Hinweis mit. Deine Abgabe läuft auf dem Server (`/api/run`, `/api/run/python`, `/api/run/java`), und der Fehler, den du siehst, stammt von deinem eigenen Code.
- **Ein Kurs mit Rückgrat.** Sechs Kapitel werden nacheinander freigeschaltet. Jedes endet mit einem Boss, der drei Probleme hintereinander hinter einer Lebensleiste stellt; drei geschaffte Stufen öffnen das nächste Kapitel und bringen einen Fertigkeitspunkt.
- **Spielsysteme, die Buch führen.** 18 Aufgaben (14 Code, 2 Quiz, 2 Drag-and-Drop), +50 XP und +2 Münzen pro Lösung, fünf Energie, die sich alle 10 Minuten um eins erneuert, tägliche Serien, acht Profil-Abzeichen, ein Münzladen, Kosmetik und ein Codex aus Klappkarten für das Konzept jedes Kapitels.
- **24 Sprachen in einer Codebasis.** Eine einzige Datei pro Sprache unter `src/lib/challenges/` enthält Startcode, Tests und Hinweis für alle 18 Aufgaben; eine neue Sprache ist damit eine Datendatei und keine Neufassung.
- **Läuft ohne Konto, synchronisiert auf Wunsch.** Der Fortschritt liegt in `localStorage`. Eine Registrierung (Benutzername und Passwort, mit bcrypt gehasht) synchronisiert ihn auf den Server und trägt dich in die Bestenliste ein; Google-Anmeldung über Firebase ist optional.
- **Heute Web, ein Android-Gerüst im Baum.** Die App ist Next.js 16 (App Router) mit React 19 und Tailwind CSS 4; unter `android/` liegt ein Capacitor-Projekt.

## Schnellstart

1. **Sprache wählen** — der Begrüßungsbildschirm bietet 24, von JavaScript und Python bis Haskell und Julia. Deine Wahl bestimmt Startcode, Testskript und Hinweis jeder folgenden Aufgabe.
2. **Drei Aufgaben schaffen** — Code schreiben, ein Quiz beantworten oder Aussagen in die richtige Reihenfolge ziehen. Eine falsche Antwort kostet eine von fünf Energien; die nächste kommt 10 Minuten nach der letzten Ausgabe.
3. **Den Boss besiegen** — drei Probleme hintereinander hinter einer Lebensleiste. Alle drei Stufen zu schaffen öffnet das nächste Kapitel, bringt einen Fertigkeitspunkt und zeigt die nächste Story-Szene.
4. **Aufsteigen** — jede bestandene Aufgabe zahlt +50 XP und +2 Münzen. Münzen und XP stehen im Profil neben Serie, Abzeichen und Fertigkeiten; der Laden verkauft Energiepakete, Münzpakete und Werbefreiheit, und der Codex („Yetenekler“-Reiter) hält eine Konzeptkarte je Kapitel bereit.
5. **Synchronisieren (optional)** — registriere ein Konto, um den Fortschritt auf dem Server zu speichern und in der Bestenliste zu erscheinen.

## Spielen

| Wo | Link | Was du bekommst |
|---|---|---|
| **Website** | [muhammertasci11.github.io/codecrafter](https://muhammertasci11.github.io/codecrafter/) | Startseite auf Englisch und Türkisch: Demo-GIF, Screenshots, Kapitelliste, Funktionsweise und FAQ |
| **Gehostete Demo** | [codecrafter-chi.vercel.app/game](https://codecrafter-chi.vercel.app/game) | Ein gehosteter **älterer Build** von vor der Monaco-Umstellung; der Start kann 15–20 Sekunden dauern |
| **Lokaler Build** | `npm run dev` → `http://localhost:3000` | Dieser Quellcode: Monaco-Editor, die drei Ausführungsrouten, alles aus den Screenshots |

> **Die gehostete Demo ist nicht dieser Quellcode.** Die Vercel-Bereitstellung stammt aus der Zeit vor dem Monaco-Editor und dem heutigen Kapitelablauf. Starte das Repository lokal, um zu sehen, was GIF und Screenshots zeigen. Die Ausführungsrouten sind Next.js-Route-Handler und brauchen einen Node-Server; statisches Hosting reicht nicht. Die Python- und Java-Routen benötigen zusätzlich `python` sowie `javac`/`java` im `PATH` der Maschine.

**Android.** `android/` enthält ein Capacitor-Gerüst (`com.codecrafter.app`), das eine gehostete URL lädt, und `.github/workflows/build-apk.yml` ist für den Bau eines APK geschrieben. Der Workflow ist derzeit deaktiviert, es wurde nie ein APK veröffentlicht, und die Capacitor-Konfiguration zeigt noch auf einen älteren Netlify-Host — behandle den Android-Build als unfertig.

## So funktioniert es

```mermaid
flowchart LR
    P["Spieler<br/>Browser"] --> W["Begrüßungsbildschirm<br/>24 Sprachen"]
    W --> C["Kapitel<br/>3 Aufgaben"]
    C -->|"Ausführen"| R["POST /api/run<br/>Server führt Code gegen Tests aus"]
    R -->|"bestanden"| X["+50 XP · +2 Münzen"]
    R -->|"fehlgeschlagen"| E["−1 Energie"]
    C -->|"3 Aufgaben geschafft"| B["Boss<br/>3 Stufen · 3 LP"]
    B -->|"3 Stufen geschafft"| N["Nächstes Kapitel offen<br/>+1 Fertigkeitspunkt"]
    N --> C
```

- **Begrüßungsbildschirm** — wähle eine von 24 Sprachen und eine von 17 Oberflächensprachen. Die Wahl wird in `localStorage` gespeichert (`codecrafter_language`, `codecrafter_ui_language`) und bestimmt, welcher Aufgabeninhalt geladen wird.
- **Aufgaben** — drei Arten teilen sich einen Rahmen: Code-Aufgaben (Monaco mit Ausführen-Schaltfläche), Quiz-Aufgaben (Multiple Choice) und Drag-and-Drop-Aufgaben (Aussagen sortieren). Auf drei Aufgaben folgt der Boss des Kapitels.
- **Ausführung** — die Schaltfläche „Ausführen“ sendet `{ code, tests }` per POST an `/api/run` (JavaScript), `/api/run/python` oder `/api/run/java`. Die Route packt beide Zeichenketten in ein Programm, führt es mit Zeitlimit aus und meldet `{ passed, error }`. Eine bestandene Stufe zeigt das Erfolgsbanner und zahlt die Belohnung aus.
- **Energie und Serien** — standardmäßig fünf Energie. Eine falsche Antwort kostet eine; bis fünf regeneriert alle 10 Minuten eine. Ein neuer Spieltag verlängert die Serie im Profil.
- **Bosse** — drei Stufen pro Boss, eine Lebensleiste. Ein fehlgeschlagener Versuch kostet ein Herz; drei geschaffte Stufen beenden den Boss, fügen einen Fertigkeitspunkt hinzu und erhöhen `currentSection`.
- **Speicherung** — `codecrafter_progress` in `localStorage` für lokales Spielen. Mit Konto speichert `POST /api/progress/sync` dasselbe Objekt in Turso (libSQL) oder in einer lokalen SQLite-Datei, wenn Turso nicht konfiguriert ist.

## Funktionen

| Funktion | Was sie tut |
|---|---|
| **Monaco-Editor** | Der VS-Code-Editor mit Zeilennummern, Syntaxhervorhebung für JavaScript, Python und Java, eigenem dunklem Thema und einer Startdatei pro Aufgabe |
| **Tests, die wirklich laufen** | Jede Aufgabe hat ein echtes Testskript; der Server führt Code und Tests zusammen aus und liefert die erste Fehlermeldung zurück |
| **Drei Aufgabentypen** | Code (14), Quiz (2) und Drag-and-Drop (2) über sechs Kapitel |
| **Sechs dreistufige Bosse** | Syntax-Teufel, Endlosschleifen-Monster, Code-König, Array-Meister, JSON-Monster und ES6-Titan, jeweils mit Hinweisen und Lebensleiste |
| **XP, Münzen, Energie, Serien** | +50 XP und +2 Münzen pro bestandener Aufgabe, fünf sich erneuernde Energie, ein täglicher Serienzähler |
| **Acht Abzeichen** | Profil-Erfolge von der ersten Aufgabe bis zu allen 18 Aufgaben und allen sechs Bossen |
| **Codex** | Sechs Klappkarten — Konzept auf der einen Seite, Beispielcode auf der anderen — mit Fortschritt pro Kapitel |
| **Münzladen und Kosmetik** | Energiepakete, Münzpakete, Werbefreiheit, VIP (Preise in `PurchaseService.ts`), Kosmetik und Werbe-Schalter |
| **24 Sprachen** | JavaScript, Python und Java mit Runnern; 21 weitere Sprachen mit Startcode, Tests und Hinweisen |
| **17 Oberflächensprachen** | Der Begrüßungsbildschirm wählt seine Sprache unabhängig von der Aufgabensprache |
| **Konten und Synchronisierung** | Registrierung mit bcrypt-gehashtem Passwort, optionale Firebase-Google-Anmeldung, Fortschrittssynchronisierung, Bestenliste der ersten 50 |
| **Werbung und Zahlungen** | AdSense-Plätze im Web, wenn konfiguriert, Hilfen für Rewarded Video und Interstitial, Gumroad-Checkout-Links und Lizenzprüfung |
| **Web und Android** | Next.js-Produktionsbuild; Capacitor-Gerüst unter `android/` (kein APK veröffentlicht) |

## Screenshots

| Kapitelkarte | Aufgaben-Editor |
|:--:|:--:|
| ![Kapitelkarte](docs/shots/map.jpg) | ![Aufgaben-Editor](docs/shots/editor.jpg) |

| Bosskampf | Aufgabe bestanden |
|:--:|:--:|
| ![Bosskampf](docs/shots/boss.jpg) | ![Aufgabe bestanden](docs/shots/challenge.jpg) |

| Codex | Sprache wählen |
|:--:|:--:|
| ![Codex](docs/shots/codex.jpg) | ![Sprachauswahl](docs/shots/language-select.jpg) |

| Münzladen | Profil |
|:--:|:--:|
| ![Münzladen](docs/shots/shop.jpg) | ![Profil](docs/shots/profile.jpg) |

<sub>Alle Screenshots sind 1440×900-Ausschnitte aus dem laufenden lokalen Build (Spieloberfläche auf Türkisch).</sub>

## Architektur

| Komponente | Aufgabe |
|---|---|
| `src/app/page.tsx` | Die eigene türkische Startseite der Web-App |
| `src/app/game/page.tsx`, `src/app/game/client.tsx` | Spielgerüst: Ansichtswechsel, Navigation, Anmeldedialog, Synchronisierungsauslöser |
| `src/lib/gameState.tsx` | React-Context: Fortschrittsmodell, XP-/Münz-/Energie-/Serienlogik, Sprachliste, `localStorage`-Speicherung |
| `src/lib/gameData.ts` | Sechs Abschnitte, 18 Aufgaben, sechs Bosse, Story-Szenen, Fertigkeitskatalog |
| `src/lib/challenges/*.ts` | Eine Datei pro Sprache (24 Dateien): Startcode, Tests und Hinweis für jede Aufgabe |
| `src/lib/codexData.ts`, `src/lib/cosmeticsData.ts` | Codex-Konzeptkarten und Kosmetikgegenstände |
| `src/lib/i18n.ts` | 17 Oberflächenübersetzungen für den Begrüßungsbildschirm und die Namen der 24 Sprachen |
| `src/components/ChallengeScreen.tsx` | Aufgabenrahmen und die Aufgabentypen Code, Quiz und Drag-and-Drop |
| `src/components/BossFight.tsx` | Dreistufiger Bosskampf mit Lebensleiste |
| `src/components/SkillTree.tsx` | Der Codex: sechs Konzept-Klappkarten |
| `src/components/Profile.tsx`, `HesabimModal.tsx`, `shop/ShopScreen.tsx` | Profil, Abzeichen, Laden, Werbe-Schalter und Käufe |
| `src/components/Leaderboard.tsx` | Bestenliste der ersten 50 |
| `src/app/api/run/route.ts`, `run/python/route.ts`, `run/java/route.ts` | Routen zur Codeausführung |
| `src/app/api/auth/*`, `progress/sync`, `leaderboard` | Konten, Fortschrittssynchronisierung und Bestenliste |
| `src/app/api/payment/*`, `ads/*` | Gumroad-Checkout und -Prüfung, Endpunkte für Werbeeinnahmen |
| `src/lib/db/index.ts` | Turso-/lokale SQLite-Verbindung und Schema |
| `src/components/ads/*`, `src/lib/ads/*` | AdSense-Plätze, Werbedienste für Mobil und Web, Rewarded Video |
| `android/` | Capacitor-Android-Gerüst |

**API-Routen**

| Route | Methode | Zweck |
|---|---|---|
| `/api/auth/register`, `/api/auth/login` | POST | Konto anlegen oder anmelden; liefert ein Bearer-Token |
| `/api/progress/sync` | GET, POST | Gespeicherten Fortschritt des angemeldeten Spielers lesen oder ersetzen |
| `/api/leaderboard` | GET, POST | Die ersten 50 nach Punktzahl oder eine neue Punktzahl übermitteln |
| `/api/run`, `/api/run/python`, `/api/run/java` | POST | `{ code, tests }` ausführen und `{ passed, error }` zurückgeben |
| `/api/payment`, `/api/payment/verify` | POST | Gumroad-Produktlink, Gumroad-Lizenzprüfung |
| `/api/ads/earn`, `/api/ads/withdraw` | POST | Werbeeinnahmen auf dem angemeldeten Konto gutschreiben oder auszahlen |

## Eingereichten Code ausführen

Die drei Ausführungsrouten führen alles aus, was der Browser sendet. Das ist der Sinn des Spiels — und seine wichtigste Einschränkung.

| Route | Sprache | Ausführung einer Abgabe | Zeitlimit |
|---|---|---|---|
| `POST /api/run` | JavaScript | Node-`vm`-Kontext | 2 s |
| `POST /api/run/python` | Python | Temporäre `.py`-Datei, `python`-Kindprozess | 5 s |
| `POST /api/run/java` | Java | Temporäres Verzeichnis mit `Main.java`, `javac -d`, dann `java -cp` | 10 s Kompilieren, 5 s Ausführen |

- **Anfrage** `{ "code": "...", "tests": "..." }`; **Antwort** `{ "passed": true }` oder `{ "passed": false, "error": "..." }`. Ein kurzer Rahmen kombiniert Code und Tests und gibt `ALL_TESTS_PASSED` nur aus, wenn alle Tests durchlaufen.
- **Ein Node-`vm`-Kontext ist keine Sicherheitsgrenze**, ein Kindprozess ebenso wenig. In diesem Zustand kann eine Abgabe Dateien lesen und schreiben, die der Serverprozess erreicht, auf das Netz zugreifen und bis zum Zeitlimit CPU verbrauchen. Betreibe diesen Build für dich, eine Klasse oder eine vertrauenswürdige Gruppe — nicht als offene öffentliche Sandbox.
- **Was eine öffentliche Bereitstellung braucht** — eines davon: einen Wegwerf-Container pro Lauf (nsjail, gVisor, Firecracker) oder einen Ausführungsdienst eines Drittanbieters; ausgehenden Netzverkehr und Dateischreiben verbieten; ein strenges Zeit- und Speicherlimit; Ratenbegrenzung vor den Routen.
- **Auch die Konten sind Demo-Niveau.** Das Bearer-Token ist die Base64-Kodierung von `id:benutzername`, kein signiertes Token — es lässt sich fälschen. Bestenlistenpunktzahl (`10 × Aufgaben + 50 × Bosse`) und Werbeeinnahmen werden im Client berechnet. Verwende hier kein Passwort, das dir wichtig ist. Siehe [SECURITY.md](SECURITY.md).

## Aus dem Quellcode bauen

Erfordert Node.js 20 oder neuer. Python 3 und ein JDK werden nur für `/api/run/python` und `/api/run/java` gebraucht.

```bash
git clone https://github.com/muhammertasci11/codecrafter.git
cd codecrafter
npm install
cp .env.example .env.local   # optional: Turso, Gumroad, AdSense
npm run dev                  # http://localhost:3000
```

Für einen Produktionsbuild: `npm run build`, dann `npm run start`. Ohne `TURSO_DATABASE_URL` entstehen die Tabellen in `data/codecrafter.db` (änderbar über `DB_PATH`).

| Variable | Wirkung, wenn gesetzt |
|---|---|
| `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` | Konten, Fortschritt und Bestenliste liegen in Turso (libSQL) statt in der lokalen SQLite-Datei |
| `GUMROAD_TOKEN`, `GUMROAD_PRODUCT_ID` | `/api/payment` löst die Gumroad-Kurz-URL des Produkts auf; ohne sie antwortet die Route im Demo-Modus mit einem Link auf das gehostete Spiel |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID`, `NEXT_PUBLIC_ADSENSE_AUTO_ADS`, `NEXT_PUBLIC_ADSENSE_BANNER_SLOT`, `NEXT_PUBLIC_ADSENSE_INTERSTITIAL_SLOT`, `NEXT_PUBLIC_ADSENSE_NATIVE_SLOT` | AdSense-Plätze; leer bedeutet, es werden keine Anzeigen eingeblendet |
| `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`, `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID` | Aktiviert die Google-Anmeldeschaltfläche; leer blendet sie aus |

Committiere `.env.local` niemals. Die Konfigurationen für Vercel und Netlify (`vercel.json`, `netlify.toml`) liegen im Repository.

## FAQ

**Ist die gehostete Demo derselbe Code?** Nein. `codecrafter-chi.vercel.app` ist eine ältere Bereitstellung von vor der Monaco-Umstellung. Alles in den Screenshots und im GIF stammt aus dem Repository in seinem jetzigen Stand.

**Was ist kostenlos, was ist monetarisiert?** Der Quellcode steht unter MIT-Lizenz, und das Spiel läuft lokal vollständig ohne Schlüssel. Der gehostete Build trägt optionale AdSense-Plätze, Münz- und Energiepakete, Werbefreiheit für 4,99 $ und eine Schaltfläche für das volle Spiel zu 9,99 $; alle diese Oberflächen bleiben ausgeblendet oder wirkungslos, wenn ihre Umgebungsvariablen und das Gumroad-Produkt nicht konfiguriert sind.

**Kann ich ohne Konto spielen?** Ja. Der Fortschritt liegt im Browser. Eine Registrierung synchronisiert ihn auf den Server, und genau das bringt dich in die Bestenliste.

**Welche Sprachen lassen sich tatsächlich ausführen?** JavaScript, Python und Java über die drei Ausführungsrouten. Die anderen 21 Sprachen (TypeScript, C#, C++, C, Go, Rust, Kotlin, Swift, PHP, Ruby, Scala, Dart, R, Haskell, Lua, Perl, Julia, SQL, Bash, HTML, CSS) haben Startcode, Tests und Hinweise für alle 18 Aufgaben, aber „Ausführen“ ruft eine Route auf, die es noch nicht gibt.

**Ist die Oberfläche übersetzt?** Der Begrüßungsbildschirm spricht 17 Oberflächensprachen. Der Rest der Spieloberfläche und die Aufgabenstellungen sind Türkisch; die Aufgabeninhalte selbst gibt es in 24 Sprachen.

**Gibt es eine Android-App?** Nicht als Download. `android/` enthält ein Capacitor-Gerüst und es gibt einen APK-Workflow, aber der Workflow ist deaktiviert und es wurde kein APK veröffentlicht. Die Datei `public/version.json` nennt noch die APK-URL einer Version, die nie erschienen ist.

**Warum endet ein Bosskampf nach drei falschen Antworten?** Ein Boss hat drei Lebenspunkte und drei Stufen. Jede falsche Antwort kostet ein Herz und eine Energie; verlierst du alle drei Herzen (oder deine letzte Energie), ist der Versuch beendet. „Erneut versuchen“ startet den Boss mit voller Lebensleiste wieder bei Stufe eins; eine geschaffte Stufe füllt die Leiste für die nächste.

**Wie füge ich eine Sprache oder eine Aufgabe hinzu?** Lege eine Datei unter `src/lib/challenges/` an oder ändere eine (eine pro Sprache, nach Aufgaben-ID geschlüsselt) und trage die ID in `src/lib/gameData.ts` und `src/lib/gameState.tsx` ein. Lies zuerst [CONTRIBUTING.md](CONTRIBUTING.md); kleine, fokussierte Pull Requests sind am leichtesten zu prüfen.

**Baut das Projekt gerade?** Ja — `npm run build` läuft mit Next.js 16.2.6 mit 15 Seiten und 11 API-Routen durch.

## Roadmap

Einen festen Veröffentlichungsrhythmus gibt es nicht. Was bekanntermaßen unfertig ist, grob nach Wichtigkeit:

- **Die Ausführungsrouten sandboxen** (Container oder Ausführungsdienst, kein ausgehender Verkehr, Ratenlimits), bevor eine Bereitstellung öffentlich wird.
- **Signierte Sitzungen** statt des Base64-Bearer-Tokens und serverseitige Punktberechnung für die Bestenliste.
- **Runner für weitere Sprachen** — die Inhalte für 21 weitere sind bereits geschrieben.
- **Ein APK, das sich installieren lässt und auf einen Live-Server zeigt** — Workflow aktivieren, `capacitor.config.json` und `public/version.json` aktualisieren.
- **Ein Fertigkeitsbildschirm** — Fertigkeitspunkte werden vergeben und im Profil gezählt, in `gameData.ts` sind sechs Fertigkeiten definiert, aber es gibt noch keinen Bildschirm, um Punkte auszugeben.

Ideen und Fehlerberichte werden in den [Issues](https://github.com/muhammertasci11/codecrafter/issues) verfolgt.

## Mitwirken

Pull Requests und Fehlerberichte sind willkommen. Öffne für größere Änderungen zuerst ein Issue, halte jeden Pull Request fokussiert und beschreibe, wie du getestet hast. Führe vor einem PR `npm run build` und `npm run lint` aus; bei visuellen Änderungen füge einen Screenshot bei. Änderungen an Aufgabeninhalten sollten die bestehende Form aus Startcode, Tests und Hinweis erhalten, damit die anderen 23 Sprachdateien im Takt bleiben. Die vollständige Checkliste steht in [CONTRIBUTING.md](CONTRIBUTING.md).

## Sprachen

Diese Dokumentation erscheint in sechs Sprachen.

[English](README.md) &nbsp;·&nbsp; [Türkçe](README.tr.md) &nbsp;·&nbsp; **Deutsch** &nbsp;·&nbsp; [Français](README.fr.md) &nbsp;·&nbsp; [Español](README.es.md) &nbsp;·&nbsp; [日本語](README.ja.md)

## Autor

**[Muhammer Taşçı](https://muhammertasci11.github.io/)** — Mechatronik-Student, Software- und Automatisierungsentwickler.

## Lizenz

MIT — siehe [LICENSE](LICENSE).
