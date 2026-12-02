(function () {
  'use strict';

  const key = 'flyout_landing_campaign';
  const lifetime = 30 * 24 * 60 * 60 * 1000;
  const fields = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'utm_source_platform'];
  const aliases = { utm_source: 's', utm_medium: 'm', utm_campaign: 'c' };
  const path = location.pathname.replace(/\/index\.html$/i, '/').replace(/\/+$/, '') || '/';

  function tags(query) {
    const result = new URLSearchParams();
    for (const name of fields) {
      const raw = query.get(name) || (aliases[name] && query.get(aliases[name]));
      const value = (raw || '').replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 160);
      if (value) result.set(name, value);
    }
    return result;
  }

  function resolve(query, defaults, generalEntry = false) {
    const current = tags(query);
    const fresh = Boolean(current.toString()) || ['fbclid', 'gclid', 'gbraid', 'wbraid', 'tracker'].some(name => query.has(name));
    if (!fresh) {
      try {
        const saved = JSON.parse(localStorage.getItem(key));
        if (saved && Number.isFinite(saved.expires) && saved.expires > Date.now()) {
          if (generalEntry || saved.path === path) {
            const previous = tags(new URLSearchParams(saved.tags));
            if (previous.has('utm_source') && previous.has('utm_campaign')) return previous;
          }
        } else if (saved) {
          localStorage.removeItem(key);
        }
      } catch { /* The outbound link also works with browser storage disabled. */ }
      if (generalEntry) return current;
    }
    for (const [name, value] of tags(new URLSearchParams(defaults))) {
      if (!current.has(name)) current.set(name, value);
    }
    try {
      if (current.has('utm_source') && current.has('utm_campaign')) {
        localStorage.setItem(key, JSON.stringify({ path, tags: current.toString(), expires: Date.now() + lifetime }));
      } else if (fresh) {
        localStorage.removeItem(key);
      }
    } catch { /* Keep the campaign on this navigation when storage is unavailable. */ }
    return current;
  }

  window.FlyoutCampaign = { resolve };
})();
