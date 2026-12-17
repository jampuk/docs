/**
 * Header nav links. Served as a static file from `public/scripts/` and loaded
 * with `is:inline src` in Head.astro: Astro inlines tiny bundled scripts, and
 * the strict CSP (script-src-elem 'self', no 'unsafe-inline'/nonce/hash) blocks
 * inline scripts. Injects VitePress-style header nav links
 * ("Field Notes | Jampuk.com") as the first item of the header's right group
 * (before the social icons). Starlight hides `.right-group` below 50rem, so
 * the links are hidden on mobile for free.
 */
(function () {
  function injectNavLinks() {
    const group = document.querySelector('.header .right-group');
    if (!group || group.querySelector('.vp-nav')) return;
    const nav = document.createElement('div');
    nav.className = 'vp-nav';
    nav.innerHTML =
      '<a href="https://read.jampuk.com/">Field Notes</a>' +
      '<a href="https://www.jampuk.com/">Jampuk.com</a>';
    group.insertBefore(nav, group.firstChild);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectNavLinks);
  } else {
    injectNavLinks();
  }
})();
