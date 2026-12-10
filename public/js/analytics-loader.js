/* The one analytics entry point: the first lines of analytics standard r2.1 § 4.1 (decision 7).
 * With Global Privacy Control or Do Not Track set, Umami does not load, so nothing is read or sent.
 * The opt-out button needs no check here: the tracker reads localStorage['umami.disabled'] before each send.
 * Config on the tag: data-website-id, data-domains. */
(function () {
  const me = document.currentScript;
  if (!me) return;
  const c = me.dataset;
  if (!c.websiteId || !c.domains) return;

  // Neither signal is in TypeScript's DOM types.
  const nav = /** @type {Navigator & { globalPrivacyControl?: boolean }} */ (navigator);
  const win = /** @type {Window & { doNotTrack?: string }} */ (window);
  if (nav.globalPrivacyControl === true) return;
  if (nav.doNotTrack === '1' || win.doNotTrack === '1') return;

  const s = document.createElement('script');
  s.src = 'https://umami.lav.ren/script.js';
  s.setAttribute('data-website-id', c.websiteId);
  s.setAttribute('data-domains', c.domains);
  s.setAttribute('data-performance', 'true');
  document.head.appendChild(s);
})();
