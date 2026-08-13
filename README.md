# mifu-dev

Website für mifu-dev – gebaut mit HTML, CSS und vanilla JavaScript, gehostet auf GitHub Pages.

## Seiten

- **Startseite** – Übersicht & App-Slider
- **Apps** – Alle Apps auf einen Blick
- **Support** – App-Support per E-Mail
- **Impressum** – Rechtliche Pflichtangaben
- **Datenschutz** – Datenschutzerklärung der Website

## App-Seiten

Jede App hat eine eigene Unterseite mit Beschreibung und Datenschutzerklärung:

- `my-pet-control/`
- `my-subscription-control/`
- `my-grow-control/` (Bald verfügbar)

## Technik

- Kein Framework, kein Build-Tool
- i18n: Deutsch, Englisch, Spanisch & Französisch via `assets/locales/` (Fallback: Englisch)
- Zentrales Nav/Footer: `assets/js/components.js`
- Theme (Hell/Dunkel) & Sprachauswahl in `localStorage`
