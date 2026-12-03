/* Manisha Baroliya — shared brand layer.
   Usage in a game's index.html:
   <script src="../../brand/brand.js" data-game="Alpine Peak" data-pos="bl" defer></script> */
(function () {
  var me = document.currentScript;
  var base = me.src.replace(/brand\.js.*$/, '');
  var game = me.dataset.game || document.title;
  var pos = me.dataset.pos || 'bl';
  var embedded = window.self !== window.top;

  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = base + 'brand.css';
  document.head.appendChild(css);

  document.title = game + ' — Manisha Baroliya';
  [].forEach.call(document.querySelectorAll('link[rel~="icon"]'), function (l) { l.remove(); });
  var ico = document.createElement('link');
  ico.rel = 'icon'; ico.type = 'image/png'; ico.href = base + 'logo.png';
  document.head.appendChild(ico);

  function mount() {
    var logo = '<img src="' + base + 'logo.png" srcset="' + base + 'logo.png 1x, ' + base + 'logo@2x.png 2x" alt="Manisha Baroliya">';

    var splash = document.createElement('div');
    splash.className = 'mb-splash';
    splash.setAttribute('aria-hidden', 'true');
    splash.innerHTML = '<div class="mb-splash-in">' + logo +
      '<small>Manisha Baroliya presents</small><strong>' + game.replace(/</g, '&lt;') + '</strong>' +
      '<em>Designed &amp; customised by Manisha Baroliya</em></div>';
    document.body.appendChild(splash);
    setTimeout(function () { splash.classList.add('out'); }, embedded ? 1300 : 1900);
    setTimeout(function () { splash.remove(); }, 3000);
    splash.addEventListener('pointerdown', function () { splash.classList.add('out'); });

    var a = document.createElement('a');
    a.className = 'mb-badge';
    a.dataset.pos = pos;
    a.href = base + '../index.html';
    a.target = embedded ? '_top' : '_self';
    a.title = 'A Manisha Baroliya project — back to the library';
    a.innerHTML = logo + '<span>A Manisha Baroliya project · Library ↗</span>';
    document.body.appendChild(a);
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
