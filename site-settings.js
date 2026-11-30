(() => {
  const TITLE_KEY = 'aguGamesTitle';
  const FAVICON_KEY = 'aguGamesFavicon';
  const PAGE_DEFAULT_TITLE = document.title || 'AGU Games';

  function readSettings() {
    try {
      return {
        title: localStorage.getItem(TITLE_KEY) || '',
        favicon: localStorage.getItem(FAVICON_KEY) || ''
      };
    } catch {
      return { title: '', favicon: '' };
    }
  }

  function resolveFavicon(value) {
    const raw = String(value || '').trim();
    if (!raw) return '';
    const normalized = /^https?:\/\//i.test(raw) ? raw : /^[a-z0-9.-]+\.[a-z]{2,}(?::\d+)?(?:\/.*)?$/i.test(raw) ? `https://${raw}` : '';
    if (!normalized) return '';

    try {
      const url = new URL(normalized);
      if (!['http:', 'https:'].includes(url.protocol)) return '';
      if (/\.(png|jpe?g|gif|svg|ico|webp|bmp)$/i.test(url.pathname) || /(?:favicon|icon)/i.test(url.pathname)) return url.href;
      return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(url.hostname)}&sz=128`;
    } catch {
      return '';
    }
  }

  function apply(settings = readSettings()) {
    document.title = settings.title || PAGE_DEFAULT_TITLE;
    const favicon = resolveFavicon(settings.favicon);
    let link = document.querySelector('link[data-agu-site-icon]');
    if (!favicon) {
      link?.remove();
      return;
    }
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      link.dataset.aguSiteIcon = 'true';
      document.head.appendChild(link);
    }
    link.href = favicon;
  }

  function save(title, favicon) {
    const settings = { title: String(title || '').trim() || 'AGU Games', favicon: String(favicon || '').trim() };
    try {
      localStorage.setItem(TITLE_KEY, settings.title);
      localStorage.setItem(FAVICON_KEY, settings.favicon);
    } catch {
      // Keep current page settings applied even when browser storage is unavailable.
    }
    apply(settings);
  }

  function showFileOriginNotice() {
    if (location.protocol !== 'file:' || !document.body) return;
    const notice = document.createElement('aside');
    notice.setAttribute('role', 'status');
    notice.style.cssText = 'position:sticky;top:0;z-index:1000;padding:9px 12px;background:#ff5900;color:#111;text-align:center;font:14px Arial,sans-serif';
    notice.append('You opened the file directly. For settings to save across pages, run start-local.command and use ');
    const link = document.createElement('a');
    link.href = 'http://127.0.0.1:8000/';
    link.textContent = 'the local site';
    link.style.cssText = 'color:#111;font-weight:700;text-decoration:underline';
    notice.append(link, '.');
    document.body.prepend(notice);
  }

  apply();
  showFileOriginNotice();
  window.addEventListener('storage', event => {
    if (event.key === TITLE_KEY || event.key === FAVICON_KEY || event.key === null) apply();
  });
  window.AguSiteSettings = { read: readSettings, save, apply };
})();
