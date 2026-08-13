// =========================
// I18N
// =========================

const LANGUAGES = {
  de: 'Deutsch',
  en: 'English',
  es: 'Español',
  fr: 'Français',
};

function detectLang() {
  // 1. Expliziter ?lang-Parameter (z. B. aus der App verlinkt) hat Vorrang.
  try {
    const param = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase();
    if (LANGUAGES[param]) {
      localStorage.setItem('lang', param);
      return param;
    }
  } catch (e) {}
  // 2. Zuvor manuell gewählte Sprache.
  const stored = localStorage.getItem('lang');
  if (stored && LANGUAGES[stored]) return stored;
  // 3. Browsersprache, sonst Englisch als Fallback.
  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return LANGUAGES[browser] ? browser : 'en';
}

function applyTranslations(locale) {
  document.documentElement.lang = locale.__lang__;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (locale[key] !== undefined) el.textContent = locale[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.dataset.i18nHtml;
    if (locale[key] !== undefined) el.innerHTML = locale[key];
  });

  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    el.dataset.i18nAttr.split(',').forEach(pair => {
      const [attr, key] = pair.trim().split(':');
      if (locale[key] !== undefined) el.setAttribute(attr, locale[key]);
    });
  });
}

function buildLangSelect(currentLang) {
  const select = document.getElementById('langSelect');
  if (!select) return;
  Object.keys(LANGUAGES).forEach(code => {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = code.toUpperCase();
    if (code === currentLang) opt.selected = true;
    select.appendChild(opt);
  });
  select.addEventListener('change', () => {
    localStorage.setItem('lang', select.value);
    location.reload();
  });
}

const lang = detectLang();
// Fällt auf Englisch zurück, falls die gewählte Locale (noch) nicht geladen ist –
// so bleibt die Seite nie halb leer.
const localeData = window['LOCALES_' + lang.toUpperCase()] || window.LOCALES_EN;

if (localeData) {
  applyTranslations(localeData);
}

buildLangSelect(lang);
