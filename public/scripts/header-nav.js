/**
 * Header nav links. Served as a static file from `public/scripts/` and loaded
 * with `is:inline src` in Head.astro: Astro inlines tiny bundled scripts, and
 * the strict CSP (script-src-elem 'self', no 'unsafe-inline'/nonce/hash) blocks
 * inline scripts. Injects VitePress-style nav links ("Field Notes |
 * Jampuk.com") into two places:
 *   - the desktop header's right group (before the social icons); Starlight
 *     hides `.right-group` below 50rem
 *   - the mobile menu drawer footer (`.mobile-preferences`, above the social
 *     icons and theme select), since the header right group is not rendered
 *     on mobile
 */
(function () {
  function injectNavLinks() {
    const targets = [
      document.querySelector('.header .right-group'),
      document.querySelector('.mobile-preferences'),
    ];
    for (const target of targets) {
      if (!target || target.querySelector('.vp-nav')) continue;
      const nav = document.createElement('div');
      nav.className = 'vp-nav';
      nav.innerHTML =
        '<a href="https://read.jampuk.com/">Field Notes</a>' +
        '<a href="https://www.jampuk.com/">Jampuk.com</a>';
      target.insertBefore(nav, target.firstChild);
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectNavLinks);
  } else {
    injectNavLinks();
  }
})();
