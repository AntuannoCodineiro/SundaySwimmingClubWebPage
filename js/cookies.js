(function () {
  'use strict';

  var CONF = window.SSC_CONFIG || {};
  var KLUCZ = 'ssc-zgody';
  var WERSJA = 2;
  var WAZNOSC = 365 * 24 * 3600 * 1000;
  var GA_ID = (CONF.analityka && CONF.analityka.gaId) || '';
  var GA_POPRAWNE = /^G-[A-Z0-9]{4,}$/.test(GA_ID);

  var PIXEL_ID = (CONF.analityka && CONF.analityka.metaPixelId) || '';
  var PIXEL_POPRAWNY = /^\d{10,20}$/.test(PIXEL_ID);

  var zapisane = null;
  try {
    var z = JSON.parse(localStorage.getItem(KLUCZ));
    if (z && z.wersja === WERSJA && Date.now() - z.czas < WAZNOSC) zapisane = z;
  } catch (e) {}

  var stan = zapisane || { analityczne: false, zewnetrzne: false, marketingowe: false };

  /* ---------- Google Analytics, ładowany dopiero po zgodzie ---------- */
  var gaZaladowane = false;

  function usunCookiesGA() {
    var nazwy = document.cookie.split(';').map(function (c) { return c.split('=')[0].trim(); })
      .filter(function (n) { return n === '_ga' || n.indexOf('_ga_') === 0 || n === '_gid' || n.indexOf('_gat') === 0; });
    var host = location.hostname.split('.');
    var domeny = ['', location.hostname];
    for (var i = 1; i < host.length - 1; i++) domeny.push('.' + host.slice(i).join('.'));
    nazwy.forEach(function (n) {
      domeny.forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  function ga() {
    if (!GA_POPRAWNE) return;
    if (stan.analityczne) {
      window['ga-disable-' + GA_ID] = false;
      if (gaZaladowane) return;
      gaZaladowane = true;
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', GA_ID, { anonymize_ip: true });
    } else {
      window['ga-disable-' + GA_ID] = true;
      usunCookiesGA();
    }
  }

  function usunCookies(nazwy) {
    var host = location.hostname.split('.');
    var domeny = ['', location.hostname];
    for (var i = 1; i < host.length - 1; i++) domeny.push('.' + host.slice(i).join('.'));
    nazwy.forEach(function (n) {
      domeny.forEach(function (d) {
        document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  /* ---------- piksel Meta, ładowany dopiero po zgodzie ---------- */
  var pixelZaladowany = false;

  function pixel() {
    if (!PIXEL_POPRAWNY) return;
    if (!stan.marketingowe) {
      if (pixelZaladowany) window.fbq('consent', 'revoke');
      usunCookies(['_fbp', '_fbc']);
      return;
    }
    if (pixelZaladowany) { window.fbq('consent', 'grant'); return; }
    pixelZaladowany = true;
    var f = window.fbq = function () {
      if (f.callMethod) f.callMethod.apply(f, arguments);
      else f.queue.push(arguments);
    };
    window._fbq = window._fbq || f;
    f.push = f;
    f.loaded = true;
    f.version = '2.0';
    f.queue = [];
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
    /* bez automatycznych zdarzeń: wysyłamy tylko PageView, Lead i SubmitApplication */
    f('set', 'autoConfig', false, PIXEL_ID);
    f('init', PIXEL_ID);
    f('track', 'PageView');
  }

  /* ---------- zapis i powiadomienie reszty strony ---------- */
  function ustaw(analityczne, zewnetrzne, marketingowe) {
    stan = { wersja: WERSJA, czas: Date.now(), analityczne: !!analityczne, zewnetrzne: !!zewnetrzne, marketingowe: !!marketingowe };
    try { localStorage.setItem(KLUCZ, JSON.stringify(stan)); } catch (e) {}
    ga();
    pixel();
    document.dispatchEvent(new CustomEvent('ssc:zgody'));
  }

  window.SSC_ZGODY = {
    stan: function () { return { analityczne: stan.analityczne, zewnetrzne: stan.zewnetrzne, marketingowe: stan.marketingowe }; },
    zezwolZewnetrzne: function () { ustaw(stan.analityczne, true, stan.marketingowe); if (baner && !baner.hidden) ukryj(); },
    otworz: function () { pokaz(true); }
  };

  /* ---------- baner ---------- */
  var baner = null;

  function zbuduj() {
    var el = document.createElement('div');
    el.className = 'cookies';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-labelledby', 'cookies-tytul');
    el.setAttribute('aria-describedby', 'cookies-opis');
    el.tabIndex = -1;
    el.innerHTML =
      '<h2 id="cookies-tytul">Pliki cookies</h2>' +
      '<p id="cookies-opis">Strona używa plików cookies. Niezbędne działają zawsze, a pozostałe włączamy tylko za Twoją zgodą. ' +
      '<a href="polityka-prywatnosci#cookies">Szczegóły w polityce prywatności</a></p>' +
      '<div class="cookies-ustawienia" hidden>' +
        '<label class="cookies-opcja"><input type="checkbox" checked disabled><span><b>Niezbędne</b>Potrzebne do działania strony.</span></label>' +
        '<label class="cookies-opcja"><input type="checkbox" name="analityczne"><span><b>Statystyki</b>Pomagają nam zrozumieć, jak korzystasz ze strony.</span></label>' +
        '<label class="cookies-opcja"><input type="checkbox" name="zewnetrzne"><span><b>Treści zewnętrzne</b>Np. zdjęcia z Instagrama.</span></label>' +
        '<label class="cookies-opcja"><input type="checkbox" name="marketingowe"><span><b>Marketing</b>Piksel Meta: mierzy skuteczność naszych reklam na Facebooku i Instagramie.</span></label>' +
      '</div>' +
      '<div class="cookies-przyciski">' +
        '<button type="button" class="przycisk przycisk--kontur" data-c="odrzuc">Tylko niezbędne</button>' +
        '<button type="button" class="przycisk przycisk--kontur" data-c="ustawienia" aria-expanded="false">Ustawienia</button>' +
        '<button type="button" class="przycisk" data-c="akceptuj">Akceptuję wszystkie</button>' +
      '</div>';
    document.body.appendChild(el);

    var panel = el.querySelector('.cookies-ustawienia');
    var wybor = el.querySelector('[data-c="ustawienia"]');
    var analityczne = el.querySelector('[name="analityczne"]');
    var zewnetrzne = el.querySelector('[name="zewnetrzne"]');
    var marketingowe = el.querySelector('[name="marketingowe"]');

    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-c]');
      if (!b) return;
      var akcja = b.dataset.c;
      if (akcja === 'odrzuc') { ustaw(false, false, false); ukryj(); }
      else if (akcja === 'akceptuj') { ustaw(true, true, true); ukryj(); }
      else if (panel.hidden) {
        panel.hidden = false;
        wybor.textContent = 'Zapisz wybór';
        wybor.setAttribute('aria-expanded', 'true');
        analityczne.checked = stan.analityczne;
        zewnetrzne.checked = stan.zewnetrzne;
        marketingowe.checked = stan.marketingowe;
      } else {
        ustaw(analityczne.checked, zewnetrzne.checked, marketingowe.checked);
        ukryj();
      }
    });

    el.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && zapisane) ukryj();
    });
    return el;
  }

  var poprzedniFocus = null;

  function pokaz(przezUzytkownika) {
    if (!baner) baner = zbuduj();
    var panel = baner.querySelector('.cookies-ustawienia');
    var wybor = baner.querySelector('[data-c="ustawienia"]');
    panel.hidden = true;
    wybor.textContent = 'Ustawienia';
    wybor.setAttribute('aria-expanded', 'false');
    baner.hidden = false;
    if (przezUzytkownika) {
      poprzedniFocus = document.activeElement;
      baner.focus();
    }
  }

  function ukryj() {
    if (baner) baner.hidden = true;
    zapisane = stan;
    if (poprzedniFocus && poprzedniFocus.focus) poprzedniFocus.focus();
    poprzedniFocus = null;
  }

  document.addEventListener('click', function (e) {
    var l = e.target.closest('[data-cookies]');
    if (l) { e.preventDefault(); pokaz(true); }
  });

  ga();
  pixel();
  if (!zapisane) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { pokaz(false); });
    else pokaz(false);
  }
})();
