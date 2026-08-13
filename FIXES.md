# FIXES.md – mifu-dev Website

Zentrale Projekt-Doku für die mifu-dev Website (`mifu-dev.github.io`).
Hier landen **alle** Projekt-Infos: Aufgaben, Architektur-Entscheidungen, Monetarisierung, Ideen, Code-Qualität und Fixes. **Keine weiteren verstreuten Doku-Dateien anlegen.**

---

## Offene Aufgaben nach Priorität

### 🔴 Pflicht
- _(noch keine erfasst)_

### 🟡 Wichtig
- Prüfen, ob die verwaiste `mifu-dev`-Kopie (früher parallel zu `mifu-dev.github.io` vorhanden, aktuell nicht mehr im Ordner) endgültig weg soll oder versehentlich gelöscht wurde.
- ~~`my-subscription-control` fehlt im README~~ → erledigt (2026-08-13).
- Rechtstexte ES/FR: fachliche/juristische Endkontrolle durch Muttersprachler bzw. Anwalt empfohlen — die Übersetzung der Datenschutz-/Impressumstexte ist maschinell erstellt.

### 🟢 Wünschenswert
- _(noch keine erfasst)_

---

## Offene Architektur-Entscheidungen (OE-…)
- **OE-1 (ERLEDIGT, 2026-08-13):** Website unterstützt jetzt **4 Sprachen** — Deutsch, Englisch, Spanisch, Französisch (`assets/locales/{de,en,es,fr}.js`). **Fallback = Englisch.** Weitere Sprache hinzufügen = neue `xx.js` (Spiegel von `en.js`) + Eintrag in `LANGUAGES` (`assets/js/i18n.js`) + `<script>`-Tag in allen 16 HTML-Seiten. Konvention: typografisches Apostroph ’ statt gerader (JS-Strings in `'…'`), DSGVO→RGPD in Kurzform `Art. 6(1)(a) RGPD`.

---

## Zukünftig
- _(Ideen, die noch nicht terminiert sind)_

---

## Monetarisierungsplan
- _(noch offen – Website ist aktuell reine Präsentation/Support der Apps)_

---

## Ideen & Features
- _(noch keine erfasst)_

---

## Architektur
- **Hosting:** GitHub Pages, Repo-Root = `mifu-dev.github.io/` (einziges `.git`-Repo im Website-Ordner).
- **Stack:** Reines HTML/CSS/Vanilla-JS – kein Framework, kein Build-Tool.
- **i18n:** 4 Sprachen (DE/EN/ES/FR). Sprachdateien in `assets/locales/` (je 402 Keys, identische Struktur, EN = Referenz-Spiegel). Logik in `assets/js/i18n.js`. Erkennung: `localStorage` → Browsersprache → **Fallback `en`**. Sprach-Schalter (`#langSelect`) wird automatisch aus `LANGUAGES` befüllt (kein Hardcoding).
- **Zentrale Bausteine:** Nav/Footer über `assets/js/components.js`. Theme (Hell/Dunkel) & Sprachwahl in `localStorage`.
- **Seiten (Root):** `index.html`, `apps.html`, `support.html`, `kontakt.html`, `impressum.html`, `datenschutz.html`.
- **App-Unterseiten** (je `index.html` + `privacy.html`):
  `my-pet-control/` (live), `my-subscription-control/` (live), `my-grow-control/` (Bald verfügbar — überall gesperrt/ausgegraut, keine Links).
- **App-Status-Konvention:** live = `app-card` bzw. `app-card active` mit Links. „Bald verfügbar" = `app-card coming-soon` + Badge, **ohne** `card-links`. Startseite sperrt via `pointer-events:none`; auf `apps.html` erzeugt das Weglassen der Links die Sperre (dort ist `pointer-events:auto`).
- **SEO:** `robots.txt`, `sitemap.xml` vorhanden.

---

## Code-Quality-Register
- _(noch keine Einträge)_

---

## Fixes / Changelog
- **2026-08-13 — App-Portfolio bereinigt.**
  - **The Real You** und **Social Sabotage** vollständig entfernt: Ordner (`the-real-you/`, `social-sabotage/`), Icons, App-Karten (Startseite + `apps.html`), Slider-Dots, Sitemap-Einträge, README sowie alle Locale-Keys (`try.*`, `ss.*`, `home.apps.try/ss.desc`) in DE/EN/ES/FR (je 402 → 352 Keys).
  - **My Grow Control** überall auf „Bald verfügbar" gesetzt und gesperrt: auf `apps.html` die `card-links` entfernt (vorher fälschlich klickbar), Startseite war bereits gesperrt → Inkonsistenz beseitigt.
- **2026-08-13 — Mehrsprachigkeit auf 4 Sprachen erweitert.**
  - Neu: `assets/locales/es.js` (Spanisch), `assets/locales/fr.js` (Französisch), je vollständiger Spiegel von `en.js`.
  - `assets/js/i18n.js`: `es`/`fr` in `LANGUAGES`; **Fallback von `de` auf `en` geändert** (`detectLang`).
  - Alle 16 HTML-Seiten laden nun zusätzlich `es.js` + `fr.js`.
  - Sprach-Liste im Website-Datenschutz (`site.privacy.s3.ul`) in allen Locales auf 4 Sprachen erweitert.
  - Sprach-Schalter zeigt automatisch DE/EN/ES/FR (Options aus `LANGUAGES`).

---

**Zuletzt aktualisiert:** 2026-08-13
