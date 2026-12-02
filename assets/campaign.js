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

  function paidMedium(value) {
    return /^(?:paid(?:[_-]?(?:social|search|video|display))?|cpc|ppc|cpm|cpv|display|banner)$/i.test(value || '');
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
            const previousAd = saved.paid === true || paidMedium(previous.get('utm_medium')) || previous.get('utm_source') === 'exoclick';
            if (previousAd && previous.has('utm_source') && previous.has('utm_campaign')) return previous;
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
    const outgoing = tags(current);
    const isAd = paidMedium(outgoing.get('utm_medium')) || outgoing.get('utm_source') === 'exoclick'
      || ['gclid', 'gbraid', 'wbraid'].some(name => query.has(name));
    try {
      if (isAd && outgoing.has('utm_source') && outgoing.has('utm_campaign')) {
        localStorage.setItem(key, JSON.stringify({ path, tags: outgoing.toString(), paid: true, expires: Date.now() + lifetime }));
      } else if (fresh || Object.keys(defaults).length) {
        localStorage.removeItem(key);
      }
    } catch { /* Keep the campaign on this navigation when storage is unavailable. */ }
    return outgoing;
  }

  window.FlyoutCampaign = { resolve, paidMedium };
})();
