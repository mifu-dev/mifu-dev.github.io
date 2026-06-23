// =========================
// COMPONENTS
// =========================

(function () {
  const cfg = window.PAGE_CONFIG || {};
  const base = cfg.base || '';
  const privacyUrl = cfg.privacyUrl !== undefined
    ? cfg.privacyUrl
    : base + 'datenschutz.html';

  const navEl = document.getElementById('site-nav');
  if (navEl) {
    navEl.outerHTML = `
<a class="skip-link" href="#main-content" data-i18n="nav.skip">Zum Inhalt springen</a>
<header class="site-header">
  <nav class="navbar">
    <a href="${base}index.html" class="logo">mifu-dev</a>
    <div class="nav-actions">
      <div class="nav-links" id="navLinks">
        <a href="${base}index.html" data-i18n="nav.home">Startseite</a>
        <a href="${base}apps.html" data-i18n="nav.apps">Apps</a>
        <a href="${base}support.html" data-i18n="nav.support">Support</a>
        <a href="${privacyUrl}" data-i18n="nav.privacy">Datenschutz</a>
      </div>
      <button class="theme-btn" id="themeBtn" data-i18n-attr="aria-label:nav.theme.label" aria-label="Dark Mode umschalten">🌙</button>
      <select class="lang-select" id="langSelect"></select>
      <button class="menu-btn" id="menuBtn" data-i18n-attr="aria-label:nav.menu.label" aria-label="Menü öffnen">☰</button>
    </div>
  </nav>
</header>`;
  }

  const footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.outerHTML = `
<footer class="site-footer">
  © <span class="currentYear"></span> mifu-dev ·
  <a href="${base}impressum.html" data-i18n="footer.impressum">Impressum</a> ·
  <a href="${base}datenschutz.html" data-i18n="footer.privacy">Datenschutz</a> ·
  <a href="${base}kontakt.html" data-i18n="footer.contact">Kontakt</a>
</footer>`;
  }
})();
