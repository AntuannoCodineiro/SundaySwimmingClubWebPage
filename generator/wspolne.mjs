// Adres domeny. Podmień we wszystkich plikach HTML, w sitemap.xml i robots.txt, jeśli się zmieni.
export const BASE = 'https://sundayswimmingclub.pl';
export const NAZWA = 'Sunday Swimming Club';
export const MAIL = 'sundayswimmingclubpoznan@gmail.com';
export const TEL = '501 066 121';
export const TEL_LINK = '+48501066121';
/* TODO (klient): potwierdzić harmonogram na sezon wiosna 2027 (w notatce od klienta wszystkie zajęcia poza PRO mają nazwę Middleman, bez plusa) i dopisać terminy grupy Freshman */
export const SEZON = 'wiosna 2027';
export const HARMONOGRAM = [
  { dzien: 'Poniedziałek', basen: 'POSiR Grunwald', zajecia: [['16:00–16:45', 'MiddleMan'], ['16:45–17:30', 'MiddleMan']] },
  { dzien: 'Wtorek', basen: 'POSiR Rataje', zajecia: [['18:15–19:45', 'PRO']] },
  { dzien: 'Środa', basen: 'POSiR Chwiałka', zajecia: [['16:00–17:30', 'PRO']] },
  { dzien: 'Czwartek', basen: 'POSiR Rataje', zajecia: [['18:15–19:45', 'PRO']] },
  { dzien: 'Piątek', basen: 'POSiR Grunwald', zajecia: [['16:00–16:45', 'MiddleMan'], ['16:45–17:30', 'MiddleMan']] },
  { dzien: 'Niedziela', basen: 'POSiR Rataje', zajecia: [['8:30–10:00', 'PRO'], ['10:00–10:45', 'MiddleMan'], ['10:45–11:30', 'MiddleMan']] },
];
/* TODO (klient): robocze opisy grup, klub dośle właściwe teksty */
export const GRUPY = [
  { nazwa: 'Freshman', czas: '45 min', opis: 'Dla osób na początku albo z lękiem przed wodą.', uwaga: 'Terminy wkrótce' },
  { nazwa: 'MiddleMan', czas: '45 min', opis: 'Pływasz, ale chcesz robić to lepiej i z większą świadomością.' },
  { nazwa: 'MiddleMan+', czas: '45 min', opis: 'Regularne treningi z planem i widocznym postępem.' },
  { nazwa: 'PRO', czas: '90 min', opis: 'Przygotowania sportowe i praca na wyniku.' },
];
export const BASENY = ['POSiR Grunwald', 'POSiR Winogrady', 'POSiR Rataje', 'POSiR Chwiałka'];

export const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/* ---------- obrazy ---------- */
const DIM = { 'sup-jezioro': [1179, 2091, [480, 800]], 'trenerzy-turkus': [1536, 2048, [480, 800, 1200, 1536]], 'kupon': [1200, 483, [480, 800, 1200]] };
export function foto(nazwa, alt, { sizes = '100vw', pos, lazy = true, widths, fetch, klasa } = {}) {
  const [w, h, dost] = DIM[nazwa] || [1600, 2133, [480, 800, 1200, 1600]];
  const ws = widths || dost.filter((x) => x <= 1200);
  const srcset = ws.map((x) => `img/foto/${nazwa}-${x}.webp ${x}w`).join(', ');
  const src = `img/foto/${nazwa}-${ws.includes(800) ? 800 : ws[ws.length - 1]}.webp`;
  return `<img${klasa ? ` class="${klasa}"` : ''} src="${src}" srcset="${srcset}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${lazy ? ' loading="lazy" decoding="async"' : ''}${fetch ? ` fetchpriority="${fetch}"` : ''}${pos ? ` style="object-position:${pos}"` : ''}>`;
}
const CZ = { roz: 'rozowy', turkus: 'turkusowy', biel: 'bialy', czern: 'czarny' };
export const czepek = (k, kl = '', alt = '', s = false) =>
  `<img${kl ? ` class="${kl}"` : ''} src="img/czepek-${CZ[k]}${s ? '-s' : ''}.webp" width="${s ? 120 : 420}" height="${s ? 103 : 359}" alt="${esc(alt)}" loading="lazy">`;

/* ---------- wspólne fragmenty ---------- */
const MENU = [
  ['klub', 'Klub'], ['oferta', 'Oferta'], ['oplaty', 'Opłaty'], ['galeria', 'Galeria'],
  ['faq', 'FAQ'], ['kontakt', 'Kontakt'], ['rezerwacje', 'Rezerwacje', 'rez'],
];

function naglowek(aktywna) {
  const linki = MENU.map(([h, t, k]) =>
    `<a${k ? ` class="${k}"` : ''} href="${h}"${aktywna === h ? ' aria-current="page"' : ''}>${t}</a>`).join('\n        ');
  return `<header class="gora">
    <div class="kontener">
      <a class="logo" href="/"><img src="img/logo-czarne-200.webp" srcset="img/logo-czarne-200.webp 200w, img/logo-czarne.webp 400w" sizes="150px" width="400" height="330" alt="${NAZWA}, strona główna"></a>
      <button class="menu-przycisk" type="button" aria-expanded="false" aria-controls="menu"><span class="kreski" aria-hidden="true"></span><span class="menu-tekst">Menu</span></button>
      <nav id="menu" class="menu" aria-label="Menu główne">
        <a class="menu-logo" href="/"><img src="img/logo-czarne-200.webp" srcset="img/logo-czarne-200.webp 200w, img/logo-czarne.webp 400w" sizes="150px" width="400" height="330" alt="${NAZWA}, strona główna"></a>
        <button class="menu-zamknij" type="button"><span aria-hidden="true">×</span><span class="tylko-czytnik">Zamknij menu</span></button>
        ${linki}
        <div class="menu-dol" aria-hidden="true">
          <img class="menu-czepek menu-czepek--a" src="img/czepek-rozowy-s.webp" width="120" height="103" alt="">
          <img class="menu-czepek menu-czepek--b" src="img/czepek-bialy-s.webp" width="120" height="103" alt="">
          <img class="menu-czepek menu-czepek--c" src="img/czepek-czarny-s.webp" width="120" height="103" alt="">
          <div class="fala"></div>
        </div>
      </nav>
    </div>
  </header>`;
}

function stopka() {
  return `<footer class="stopka">
    <div class="kontener">
      <div class="stopka-kolumny">
        <div class="stopka-logo"><a href="/"><img src="img/logo-czarne-200.webp" srcset="img/logo-czarne-200.webp 200w, img/logo-czarne.webp 400w" sizes="150px" width="400" height="330" alt="${NAZWA}" loading="lazy"></a></div>
        <div><h2>Kontakt</h2><ul><li><a href="mailto:${MAIL}">${MAIL}</a></li><li><a href="tel:${TEL_LINK}">${TEL}</a></li></ul></div>
        <div><h2>Klub</h2><ul><li><a data-instagram>Instagram</a></li><li><a href="polityka-prywatnosci">Polityka prywatności</a></li><li><button type="button" class="link-przycisk" data-cookies>Ustawienia cookies</button></li></ul></div>
      </div>
      <div class="partner"><span>Partner klubu</span><img src="img/partner-plc-bialy.webp" width="240" height="205" alt="PLC Doradztwo Informatyczne" loading="lazy"></div>
      <div class="stopka-prawa"><p>© ${NAZWA}, Poznań</p><p><a href="https://aedigitalstudio.pl/" target="_blank" rel="noopener">Designed by AE Digital Studio</a></p></div>
    </div>
  </footer>`;
}

export function strona({ plik, tytul, opis, aktywna, tresc, schema = '', noindex = false, og = 'img/og.jpg' }) {
  const url = `${BASE}/${plik === 'index.html' ? '' : plik.replace(/\.html$/, '')}`;
  const b404 = plik === '404.html';
  return `<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(tytul)}</title>
  <meta name="description" content="${esc(opis)}">${noindex ? '\n  <!-- TODO: usuń noindex po uzupełnieniu treści tej strony i dodaj ją do sitemap.xml -->\n  <meta name="robots" content="noindex">' : '\n  <meta name="robots" content="index, follow, max-image-preview:large">'}
${b404 ? '  <base href="/">\n' : `  <link rel="canonical" href="${url}">\n`}  <meta property="og:type" content="website">
  <meta property="og:locale" content="pl_PL">
  <meta property="og:site_name" content="${NAZWA}">
  <meta property="og:title" content="${esc(tytul)}">
  <meta property="og:description" content="${esc(opis)}">
${b404 ? '' : `  <meta property="og:url" content="${url}">\n`}  <meta property="og:image" content="${BASE}/${og}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Sunday Swimming Club: logo klubu i dwóch trenerów w turkusowych koszulkach">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(tytul)}">
  <meta name="twitter:description" content="${esc(opis)}">
  <meta name="twitter:image" content="${BASE}/${og}">
  <meta name="theme-color" content="#2ec5b6">
  <link rel="icon" href="favicon.ico" sizes="48x48">
  <link rel="icon" type="image/png" sizes="32x32" href="img/favicon-32.png">
  <link rel="apple-touch-icon" href="img/apple-touch-icon.png">
  <link rel="stylesheet" href="css/styl.css">
  <script>document.documentElement.classList.add('js')</script>${schema}
</head>
<body>
${b404 ? '' : '  <a class="pomin" href="#tresc">Przejdź do treści</a>\n'}  ${naglowek(aktywna)}

  <main id="tresc">
${tresc}
  </main>

  ${stopka()}
  <script src="js/config.js"></script>
  <script src="js/cookies.js"></script>
  <script src="js/site.js"></script>
</body>
</html>
`;
}

export const naglowekStrony = (etykieta, h1, p) => `    <section class="strona-gora">
      <div class="kontener">
        <p class="etykieta">${etykieta}</p>
        <h1>${h1}</h1>
        <p>${p}</p>
      </div>
    </section>`;

/* ---------- formularze ---------- */
export const pole = (id, etykieta, name, { type = 'text', ac = '', blad, el = 'input', rows } = {}) => {
  const atr = `id="${id}" name="${name}" required${ac ? ` autocomplete="${ac}"` : ''} data-blad="${esc(blad)}"`;
  const wnetrze = el === 'textarea' ? `<textarea ${atr} rows="${rows || 5}"></textarea>`
    : `<input ${atr} type="${type}"${type === 'tel' ? ' inputmode="tel"' : ''}${type === 'email' ? ' inputmode="email"' : ''}>`;
  return `<div class="pole"><label for="${id}"><small>${etykieta}</small>${wnetrze}</label><p class="pole-blad" id="${id}-blad"></p></div>`;
};
export const basen = (id) => `<div class="pole"><label for="${id}"><small>Preferowany basen</small><select id="${id}" name="basen" required data-blad="Wybierz basen."><option value="">Wybierz basen</option>${BASENY.map((b) => `<option>${b}</option>`).join('')}</select></label><p class="pole-blad" id="${id}-blad"></p></div>`;
const opisGrupy = (n) => {
  const gr = GRUPY.find((x) => x.nazwa === n);
  return gr ? `${gr.nazwa}, ${gr.czas}: ${gr.opis}` : '';
};
export const zajeciaGrupowe = (id) => {
  const grupy = HARMONOGRAM.map((d) => `<optgroup label="${d.dzien}, ${d.basen}">${d.zajecia.map(([g, n]) =>
    `<option value="${esc(`${d.dzien} ${g}, ${n}, ${d.basen}`)}" data-basen="${esc(d.basen)}" data-opis="${esc(opisGrupy(n))}">${g} · ${n}</option>`).join('')}</optgroup>`).join('');
  const fresh = GRUPY[0];
  return `<div class="pole"><label for="${id}"><small>Wybierz zajęcia, sezon ${SEZON}</small><select id="${id}" name="zajecia" required data-blad="Wybierz grupę i termin." data-wybor-zajec><option value="">Wybierz grupę i termin</option>${grupy}<optgroup label="Inne"><option value="Freshman (od 2027), terminy do ustalenia" data-opis="${esc(`${fresh.nazwa}, ${fresh.czas}: ${fresh.opis} Terminy podamy wkrótce.`)}">Freshman, od 2027, terminy wkrótce</option><option value="Do ustalenia, proszę o dobór grupy" data-opis="Pomożemy dobrać odpowiednią grupę do Twoich umiejętności.">Nie wiem, proszę o dobór grupy</option></optgroup></select></label><p class="pole-podpowiedz" data-opis-grupy hidden></p><p class="pole-blad" id="${id}-blad"></p></div><input type="hidden" name="basen" value="">`;
};
export const pulapka = '<div class="pole-puste" aria-hidden="true"><label>Nie wypełniaj tego pola <input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></label></div>';
export const infoRodo = '<p class="formularz-info">Wysyłając formularz, zgadzasz się, że odezwiemy się w sprawie zajęć. Szczegóły w <a href="polityka-prywatnosci">polityce prywatności</a>.</p>';

export function zapisy(p, { naglowek: h2 = '', prawa, urlTryb = false }) {
  const imieNazw = (k, ostatnie) => `<div class="dwa">${pole(`${p}-${k}-imie`, 'Imię', 'imie', { ac: 'given-name', blad: 'Podaj imię.' })}${pole(`${p}-${k}-nazwisko`, 'Nazwisko', 'nazwisko', { ac: 'family-name', blad: 'Podaj nazwisko.' })}</div>
              <div class="dwa">${pole(`${p}-${k}-email`, 'E-mail', 'email', { type: 'email', ac: 'email', blad: 'Podaj poprawny adres e-mail.' })}${pole(`${p}-${k}-tel`, 'Telefon', 'telefon', { type: 'tel', ac: 'tel', blad: 'Podaj numer telefonu (min. 9 cyfr).' })}</div>
              ${ostatnie || basen(`${p}-${k}-basen`)}`;
  return `      <div class="zapisy" data-zapisy${urlTryb ? ' data-url-tryb' : ''}>
        <div>
          ${h2 ? `<h2>${h2}</h2>` : ''}
          <div class="przelacznik przelacznik--tryb" role="group" aria-label="Rodzaj zajęć">
            <button type="button" data-tryb="indywidualne" aria-pressed="true">Indywidualne: solo / para</button>
            <button type="button" data-tryb="grupowe" aria-pressed="false">Grupowe</button>
          </div>

          <div data-panel="indywidualne">
            <form class="formularz" data-formularz data-typ="indywidualne" data-nazwa="Zapis na zajęcia indywidualne" data-temat="Zapis: zajęcia indywidualne" novalidate>
              <div class="segment" role="radiogroup" aria-label="Solo czy w parze">
                <label><input type="radio" name="forma" value="solo" checked><span>Solo</span></label>
                <label><input type="radio" name="forma" value="para"><span>W parze</span></label>
              </div>
              ${imieNazw('i')}
              ${pulapka}
              ${infoRodo}
              <div class="komunikat" role="alert"></div>
              <button class="przycisk" type="submit">Wyślij zgłoszenie</button>
            </form>
            <div class="sukces" tabindex="-1" role="status"><img src="img/czepek-turkusowy.webp" width="90" height="77" alt=""><h3>Zgłoszenie przyjęte</h3><p data-opis>Trener potwierdzi zgłoszenie mailowo lub telefonicznie.</p></div>
          </div>

          <div data-panel="grupowe" hidden>
            <form class="formularz" data-formularz data-typ="grupowe" data-nazwa="Zapis na zajęcia grupowe" data-temat="Zapis: zajęcia grupowe" novalidate>
              ${imieNazw('g', zajeciaGrupowe(`${p}-g-zajecia`))}
              ${pulapka}
              ${infoRodo}
              <div class="komunikat" role="alert"></div>
              <button class="przycisk" type="submit">Wyślij zgłoszenie</button>
            </form>
            <div class="sukces" tabindex="-1" role="status"><img src="img/czepek-turkusowy.webp" width="90" height="77" alt=""><h3>Zgłoszenie przyjęte</h3><p data-opis>Odezwiemy się w sprawie próbnego treningu i wolnych miejsc na torze.</p></div>
          </div>
        </div>
        <div>
${prawa}
        </div>
      </div>`;
}

