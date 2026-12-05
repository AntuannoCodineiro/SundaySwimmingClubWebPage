// Generator stron. Uruchom w katalogu repozytorium: node generator/gen.mjs
// Edytuj ten katalog, nie pliki *.html w katalogu głównym (są nadpisywane).
import { polityka } from './polityka.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASE, NAZWA, MAIL, TEL, TEL_LINK, BASENY, foto, czepek, strona, naglowekStrony, pole, pulapka, infoRodo, zapisy, HARMONOGRAM, GRUPY, SEZON } from './wspolne.mjs';

const ROOT = resolve(process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..'));
const strony = [];

let staraSitemapa = '';
try { staraSitemapa = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8'); } catch { /* pierwszy raz */ }

// Data zmiany strony: dziś, jeśli różni się od ostatniego commita, inaczej ta z poprzedniej sitemapy
// (nie polegamy na historii gita, bo w sesjach w chmurze bywa skrócona).
const lastmod = (plik) => {
  const git = (c) => execSync(`git ${c}`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  try {
    git('rev-parse --is-inside-work-tree');
  } catch { return ''; }
  let zmieniony = false;
  try { git(`diff --ignore-cr-at-eol --quiet -- ${plik}`); } catch { zmieniony = true; }
  const url = `${BASE}/${plik === 'index.html' ? '' : plik.replace(/\.html$/, '')}`;
  let data = zmieniony ? '' : (staraSitemapa.split(`<loc>${url}</loc><lastmod>`)[1] || '').slice(0, 10);
  if (!zmieniony && !data) {
    try { data = git(`log -1 --format=%cs -- ${plik}`); } catch { data = ''; }
  }
  return `<lastmod>${data || new Date().toISOString().slice(0, 10)}</lastmod>`;
};

const kafleIg = (wciecie) => ['turkus', 'roz', 'turkus', 'roz', 'turkus', 'roz']
  .map((k) => `${wciecie}<div class="kolor-${k === 'roz' ? 'roz' : 'turkus'}">${czepek(k, 'czepek-kafel', '', true)}</div>`).join('\n');

const jsonld = (o) => `<script type="application/ld+json">\n  ${JSON.stringify(o, null, 2).replace(/\n/g, '\n  ')}\n  </script>`;

const okruszki = (nazwa, sciezka) => jsonld({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Strona główna', item: `${BASE}/` },
    { '@type': 'ListItem', position: 2, name: nazwa, item: `${BASE}/${sciezka}` },
  ],
});

/* START */
strony.push({
  plik: 'index.html',
  tytul: 'Nauka pływania i treningi w Poznaniu | Sunday Swimming Club',
  opis: 'Nauka pływania i treningi w Poznaniu: zajęcia grupowe, solo i w parze, analiza wideo techniki. Pływamy na POSiR Grunwald, Winogrady, Rataje i Chwiałka.',
  aktywna: '',
  schema: `
  <!-- TODO: uzupełnić dane strukturalne, gdy klient poda adres i godziny otwarcia -->
  ${jsonld({
    '@context': 'https://schema.org',
    '@type': 'SportsClub',
    '@id': `${BASE}/#klub`,
    name: NAZWA,
    description: 'Klub pływacki w Poznaniu: treningi grupowe, zajęcia indywidualne i w parze, analiza wideo techniki pływania.',
    url: `${BASE}/`,
    logo: `${BASE}/img/logo-czarne.webp`,
    image: `${BASE}/img/og.jpg`,
    email: MAIL,
    telephone: '+48 501 066 121',
    foundingDate: '2025',
    priceRange: '75–1150 zł',
    employee: [
      { '@type': 'Person', name: 'Albert Warzocha', jobTitle: 'Trener' },
      { '@type': 'Person', name: 'Kacper Matysiak', jobTitle: 'Trener' },
    ],
    sameAs: ['https://www.instagram.com/sunday_swimming_club/'],
    areaServed: { '@type': 'City', name: 'Poznań' },
    address: { '@type': 'PostalAddress', addressLocality: 'Poznań', addressCountry: 'PL' },
    location: BASENY.map((n) => ({ '@type': 'Place', name: n, address: { '@type': 'PostalAddress', addressLocality: 'Poznań', addressCountry: 'PL' } })),
  })}
  ${jsonld({ '@context': 'https://schema.org', '@type': 'WebSite', name: NAZWA, url: `${BASE}/`, inLanguage: 'pl' })}`,
  tresc: `    <section class="hero">
      <div class="kontener hero-uklad">
        <div class="hero-tresc">
          <h1>Poniedziałek?<br>Wtorek?<br><span class="t">Sunday.</span></h1>
          <p>Klub pływacki w Poznaniu: nauka pływania i treningi w grupie, solo albo w parze. Dla tych, którzy chcą regularności, wspierających ludzi obok i planu, który zna ich poziom i nada cel.</p>
          <a class="przycisk" href="rezerwacje">Zapisz się na pierwsze zajęcia</a>
        </div>
        <figure class="hero-foto">
          <div class="hero-zdjecie">${foto('trenerzy-turkus', 'Dwóch trenerów klubu w turkusowych koszulkach na hali basenowej', { sizes: '(max-width: 899px) 90vw, 460px', lazy: false, fetch: 'high', widths: [480, 800, 1200], pos: '50% 30%' })}</div>
          <figcaption>Zapraszamy - Albert i Kacper</figcaption>
        </figure>
      </div>
      <img class="czepek czepek--a" src="img/czepek-rozowy-m.webp" srcset="img/czepek-rozowy-m.webp 240w, img/czepek-rozowy.webp 420w" sizes="(max-width: 899px) 90px, 190px" width="420" height="359" alt="">
      <img class="czepek czepek--b" src="img/czepek-bialy-m.webp" srcset="img/czepek-bialy-m.webp 240w, img/czepek-bialy.webp 420w" sizes="(max-width: 899px) 90px, 190px" width="420" height="359" alt="">
      <img class="czepek czepek--c" src="img/czepek-turkusowy-m.webp" srcset="img/czepek-turkusowy-m.webp 240w, img/czepek-turkusowy.webp 420w" sizes="(max-width: 899px) 90px, 190px" width="420" height="359" alt="">
      <div class="fala fala--turkus"></div>
      <div class="fala"></div>
    </section>

    <section class="pasek-kupon" data-do="2027-01-31">
      <div class="kontener"><p>Prezent na święta: kupon na pakiet 4 zajęć indywidualnych. <a href="oferta#kupon">Zobacz kupon</a></p></div>
    </section>

    <section class="sekcja sekcja--bez-ramki">
      <div class="kontener">
        <p class="etykieta">Twoja droga</p>
        <ol class="tory">
          <li class="tor"><span class="tor-numer">1</span><p>Pierwsze zajęcia. Poznajemy Twój poziom.</p></li>
          <li class="tor"><span class="tor-numer">2</span><p>Plan pod Ciebie: solo, para lub grupa.</p></li>
          <li class="tor"><span class="tor-numer">3</span><p>Regularność, bo ktoś na Ciebie czeka.</p></li>
          <li class="tor"><span class="tor-numer">4</span><p>Starty, triathlon. Jeśli chcesz.</p></li>
        </ol>
      </div>
    </section>

    <section class="sekcja" id="zapisy">
      <div class="kontener">
${zapisy('s', {
  naglowek: 'Pierwsze<br>zajęcia',
  prawa: `          <div class="gdzie">
            <h2>Gdzie pływamy</h2>
            <ul>${BASENY.map((n) => `<li>${n}</li>`).join('')}</ul>
            <p class="dopisek">W sezonie letnim pływamy też na otwartych basenach oraz Open Water.</p>
            <p class="konto"><a data-instagram data-instagram-konto>@konto</a></p>
          </div>`,
})}
      </div>
    </section>

    <section class="sekcja">
      <div class="kontener">
        <div class="tekst-seo">
          <p class="etykieta">Nauka pływania w Poznaniu</p>
          <h2>Pływać nauczysz się u nas, nawet od zera</h2>
          <p>Sunday Swimming Club to klub pływacki w Poznaniu. Uczymy pływać od podstaw, poprawiamy technikę i prowadzimy treningi dla tych, którzy chcą pływać bardziej sportowo. Zajęcia prowadzą trenerzy z doświadczeniem zawodniczym, a my dopasowujemy je do Twojego poziomu.</p>
          <ul class="lista-falek">
            <li>Dopiero zaczynasz albo boisz się wody? Zaczynamy od oswajania i podstaw, w Twoim tempie.</li>
            <li>Pływasz, ale chcesz lepiej? Pracujemy nad techniką, także z podwodnym nagraniem.</li>
            <li>Chcesz trenować regularnie? Plan, grupa i cel, na przykład starty albo triathlon.</li>
          </ul>
          <p>Pływamy na pływalniach POSiR Grunwald, Winogrady, Rataje i Chwiałka w Poznaniu, a latem także na otwartych basenach i w open water. Wybierz <a href="oferta">zajęcia grupowe lub indywidualne</a>, sprawdź <a href="oplaty">opłaty</a> albo od razu <a href="rezerwacje">umów pierwsze zajęcia</a>.</p>
        </div>
      </div>
    </section>

    <section class="sekcja sekcja--tint">
      <div class="kontener">
        <div class="teaser">
          <div class="zdjecie-ramka">${foto('trenerzy-basen', 'Dwóch trenerów klubu na basenie', { sizes: '(max-width: 799px) 100vw, 420px' })}</div>
          <div>
            <p class="etykieta" style="margin-bottom:12px">Klub</p>
            <h2>Coś więcej niż nauka pływania.</h2>
            <p>Społeczność, w której rozwijamy umiejętności, budujemy pewność siebie i pokazujemy, że pływanie może być pasją na całe życie.</p>
            <div class="linki"><a href="klub">Poznaj klub</a><a href="galeria">Zobacz galerię</a></div>
          </div>
        </div>
      </div>
    </section>

    <section class="sekcja" id="instagram">
      <div class="kontener">
        <div class="ig-sekcja">
          <div>
            <p class="etykieta" style="margin-bottom:12px">Instagram</p>
            <h2>Bądź na bieżąco i nie przegap wydarzeń!</h2>
            <p>Treningi, zawody i wspólne wyjazdy.</p>
            <div class="linki"><a data-instagram data-instagram-konto>@konto</a></div>
          </div>
          <div>
            <div class="instagram-feed" data-ig-feed>
              <div class="instagram instagram--6">
${kafleIg('                  ')}
              </div>
            </div>
            <p class="uwaga" data-ig-uwaga hidden></p>
          </div>
        </div>
      </div>
    </section>

    <section class="zamkniecie">
      <h2>Wpadnij na próbny trening. Resztę ustalimy na basenie.</h2>
      <div class="przyciski">
        <a class="przycisk przycisk--ciemny" href="rezerwacje?tryb=grupa">Zapisz się do grupy</a>
        <a class="przycisk przycisk--kontur" href="rezerwacje?tryb=solo">Solo / para</a>
      </div>
      <img class="czepek" src="img/czepek-bialy.webp" width="420" height="359" alt="" loading="lazy">
      <img class="czepek" src="img/czepek-czarny.webp" width="420" height="359" alt="" loading="lazy">
      <img class="czepek" src="img/czepek-turkusowy.webp" width="420" height="359" alt="" loading="lazy">
    </section>`,
});

/* KLUB */
strony.push({
  plik: 'klub.html', aktywna: 'klub',
  schema: `
  ${okruszki('Klub', 'klub')}
  ${jsonld([
    { '@context': 'https://schema.org', '@type': 'Person', name: 'Albert Warzocha', jobTitle: 'Trener', description: 'Aktywny zawodnik z wieloma medalami Mistrzostw Polski w profesjonalnym pływaniu.', image: `${BASE}/img/foto/trener-albert-1200.webp`, worksFor: { '@type': 'SportsClub', name: NAZWA, url: `${BASE}/` } },
    { '@context': 'https://schema.org', '@type': 'Person', name: 'Kacper Matysiak', jobTitle: 'Trener', description: 'Dawniej zawodnik pływacki, obecnie trener klubu.', image: `${BASE}/img/foto/trener-kacper-1200.webp`, worksFor: { '@type': 'SportsClub', name: NAZWA, url: `${BASE}/` } },
  ])}`,
  tytul: 'Klub pływacki w Poznaniu i trenerzy | Sunday Swimming Club',
  opis: 'Czym jest Sunday Swimming Club: społeczność, trenerzy z doświadczeniem zawodniczym i grupy dobierane do poziomu pływaków w Poznaniu.',
  tresc: `${naglowekStrony('Klub', 'Czym jest Sunday Swimming Club', 'To coś więcej niż nauka pływania. Społeczność, w której rozwijamy umiejętności, budujemy pewność siebie i pokazujemy, że pływanie może stać się pasją na całe życie.')}
    <section class="sekcja">
      <div class="kontener">
        <div class="podzial">
          <div class="zdjecie-ramka">${foto('woda-otwarta', 'Trener patrzy na pływaków na jeziorze', { sizes: '(max-width: 859px) 100vw, 580px', pos: '50% 60%' })}</div>
          <div>
            <h2>Dla ludzi na różnych poziomach</h2>
            <p>Od tych, którzy dopiero zaczynają przygodę z wodą, po osoby, które chcą doskonalić technikę, trenować bardziej świadomie i rozwijać się sportowo.</p>
            <p>Nie skupiamy się wyłącznie na przepływaniu kolejnych długości. Zależy nam, żeby każdy rozumiał, nad czym pracuje, widział efekty treningów i czerpał z nich satysfakcję.</p>
            <ul class="lista-falek"><li>Indywidualne podejście do każdej osoby</li><li>Przemyślany trening z konkretnym celem</li><li>Realne postępy, które widać z treningu na trening</li></ul>
          </div>
        </div>
      </div>
    </section>
    <div class="liczby"><div><b>15</b><span>lat doświadczenia zawodniczego</span></div><div><b>5</b><span>lat pracy w zawodzie trenera</span></div><div><b>4</b><div class="liczby-opis"><span>pływalnie, na których trenujemy</span><p>W sezonie letnim pływamy też openwater oraz na pływalni w Parku Kasprowicza.</p></div></div></div>
    <section class="sekcja">
      <div class="kontener">
        <p class="etykieta">Trenerzy</p>
        <div class="zespol">
          <article><div class="zdjecie-ramka">${foto('trener-albert', 'Albert Warzocha w turkusowej koszulce klubu na pływalni', { sizes: '(max-width: 859px) 100vw, 540px', pos: '50% 22%' })}</div><h2>Albert Warzocha</h2><p>Aktywny zawodnik z wieloma medalami Mistrzostw Polski w profesjonalnym pływaniu. Trening ze mną to wycisk z nastawieniem na jakość każdego ruchu. Staram się inspirować i zarażać swoją życiową pasją.</p></article>
          <article><div class="zdjecie-ramka">${foto('trener-kacper', 'Kacper Matysiak w turkusowej koszulce klubu na pływalni', { sizes: '(max-width: 859px) 100vw, 540px', pos: '50% 22%' })}</div><h2>Kacper Matysiak</h2><p>Kiedyś pływałem zawodniczo, teraz spełniam się w roli trenera. Pasjonuje mnie sport w każdej formie. Uczę świadomego pływania z niejedynkowym podejściem do całego procesu.</p></article>
        </div>
      </div>
    </section>
    <section class="sekcja sekcja--tint">
      <div class="kontener">
        <!-- TODO (klient): czarny czepek jest wariantem wygenerowanym, klub go jeszcze nie ma. Kolor czepka nie oznacza poziomu grupy. -->
        <p class="etykieta">Jak dobieramy grupy</p>
        <div class="poziomy">
          ${GRUPY.map((gr, i) => `<div>${czepek(['roz', 'biel', 'turkus', 'czern'][i])}<h2>${gr.nazwa}</h2><p>${gr.opis}</p></div>`).join('\n          ')}
        </div>
        <div class="linki"><a href="oferta">Zajęcia grupowe i indywidualne</a><a href="oplaty">Opłaty za zajęcia</a><a href="rezerwacje">Umów pierwsze zajęcia</a></div>
      </div>
    </section>`,
});

/* OFERTA */
strony.push({
  plik: 'oferta.html', aktywna: 'oferta',
  schema: `
  ${okruszki('Oferta', 'oferta')}
  ${jsonld([
    {
      '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Zajęcia grupowe z pływania',
      name: 'Zajęcia grupowe', description: 'Trening pływacki w grupie na pływalniach w Poznaniu. Grupy są dobierane do poziomu, zajęcia także w pakietach po 20 treningów.',
      provider: { '@type': 'SportsClub', name: NAZWA, url: `${BASE}/` }, areaServed: { '@type': 'City', name: 'Poznań' },
      offers: [
        { '@type': 'Offer', name: 'Pakiet 20 × 45 min (MiddleMan, MiddleMan+)', price: '1500', priceCurrency: 'PLN' },
        { '@type': 'Offer', name: 'Pakiet 20 × 90 min (PRO)', price: '2200', priceCurrency: 'PLN' },
        { '@type': 'Offer', name: 'Trening 45 min (Freshman, MiddleMan, MiddleMan+)', price: '75', priceCurrency: 'PLN' },
        { '@type': 'Offer', name: 'Trening PRO 90 min', price: '105', priceCurrency: 'PLN' },
        { '@type': 'Offer', name: 'Próbny trening grupowy', price: '100', priceCurrency: 'PLN' },
      ],
    },
    {
      '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Nauka pływania i trening indywidualny',
      name: 'Zajęcia indywidualne, solo i w parze', description: 'Indywidualny trening pływacki z trenerem, 45 minut. Solo albo w parze, z planem treningowym do pracy samodzielnej.',
      provider: { '@type': 'SportsClub', name: NAZWA, url: `${BASE}/` }, areaServed: { '@type': 'City', name: 'Poznań' },
      offers: [
        { '@type': 'Offer', name: 'Solo, 1 × 45 min', price: '160', priceCurrency: 'PLN' },
        { '@type': 'Offer', name: 'Solo, pakiet 4 × 45 min', price: '600', priceCurrency: 'PLN' },
        { '@type': 'Offer', name: 'Solo, pakiet 8 × 45 min', price: '1150', priceCurrency: 'PLN' },
        { '@type': 'Offer', name: 'W parze, 1 × 45 min', price: '200', priceCurrency: 'PLN' },
        { '@type': 'Offer', name: 'W parze, pakiet 4 × 45 min', price: '750', priceCurrency: 'PLN' },
      ],
    },
    {
      '@context': 'https://schema.org', '@type': 'Service', serviceType: 'Analiza techniki pływania',
      name: 'Analiza wideo techniki pływania', description: 'Podwodne nagranie pływania, wspólna analiza i trening, około godziny, plus materiały do pracy samodzielnej.',
      provider: { '@type': 'SportsClub', name: NAZWA, url: `${BASE}/` }, areaServed: { '@type': 'City', name: 'Poznań' },
      offers: { '@type': 'Offer', name: 'Analiza z treningiem', price: '300', priceCurrency: 'PLN' },
    },
  ])}`,
  tytul: 'Zajęcia pływackie w Poznaniu | Sunday Swimming Club',
  opis: 'Treningi pływackie w Poznaniu: zajęcia grupowe, indywidualne solo i w parze, analiza wideo techniki oraz plany treningowe.',
  tresc: `${naglowekStrony('Oferta', 'Zajęcia, plany i analiza techniki', 'Każdy trening dopasowujemy do poziomu i celów. Wybierz format, który pasuje do Twojego tempa.')}
    <section class="sekcja">
      <div class="kontener">
        <div class="podzial">
          <div><span class="znacznik">Grupowe</span><h2>Trening w grupie</h2><p>Ludzie na podobnym poziomie, wspólna motywacja i konsekwencja. Dla początkujących, amatorów i triathlonistów.</p><ul class="lista-falek"><li>Próbny trening za 100 zł, żeby sprawdzić czy to dla Ciebie</li><li>Grupa dobrana do umiejętności</li><li>Zajęcia na czterech pływalniach w Poznaniu</li></ul><a class="przycisk" href="rezerwacje?tryb=grupa">Zapisz się do grupy</a></div>
          <div class="zdjecie-ramka">${foto('zajecia-grupowe', 'Trener tłumaczy coś grupie w basenie', { sizes: '(max-width: 859px) 100vw, 580px' })}</div>
        </div>
      </div>
    </section>
    <section class="sekcja sekcja--tint">
      <div class="kontener">
        <div class="podzial podzial--odwrocony">
          <div><span class="znacznik">Solo i para</span><h2>Zajęcia indywidualne</h2><p>Dla osób, które szukają indywidualnego podejścia i dostosowanego harmonogramu. W parze, jeśli trenujesz z bliskimi lub znajomymi na podobnym poziomie.</p><ul class="lista-falek"><li>45 minut z trenerem tylko dla Ciebie lub dla Was</li><li>Plan treningowy do pracy samodzielnej</li><li>Termin ustalamy razem z trenerem</li><li>Także dla dzieci, indywidualnie</li></ul><a class="przycisk" href="rezerwacje?tryb=solo">Umów pierwsze zajęcia</a></div>
          <div class="zdjecie-ramka">${foto('basen-letni', 'Trener na słupku startowym podaje rękę pływakowi w czepku klubowym przy krawędzi odkrytego basenu', { sizes: '(max-width: 859px) 100vw, 580px', pos: '50% 70%' })}</div>
        </div>
      </div>
    </section>
    <section class="sekcja">
      <div class="kontener">
        <div class="podzial">
          <div><span class="znacznik">Analiza wideo</span><h2>Zobacz swoją technikę</h2><p>Podwodne nagrania Twojego pływania. Wspólna analiza, trening i materiały do pracy samodzielnej. Całość trwa około godziny.</p><ul class="lista-falek"><li>Nagranie pod wodą i omówienie na basenie</li><li>Konkretne ćwiczenia do poprawy</li><li>Opcjonalnie plan treningowy</li></ul><a class="przycisk przycisk--kontur" href="kontakt">Napisz, żeby umówić analizę</a></div>
          <div class="zdjecie-ramka">${foto('slupek-start', 'Trener na słupku startowym', { sizes: '(max-width: 859px) 100vw, 580px', pos: '50% 36%' })}</div>
        </div>
      </div>
    </section>
    <section class="sekcja sekcja--tint" id="kupon">
      <div class="kontener">
        <div class="podzial">
          <div><span class="znacznik">Prezent</span><h2>Kupon na pakiet 4 zajęć</h2><p>Pakiet 4 zajęć indywidualnych, solo lub w parze, w formie kuponu prezentowego. Dla kogoś, kto chce nauczyć się pływać albo pływać lepiej.</p><ul class="lista-falek"><li>Cena ustalana indywidualnie</li><li>Ważny do 31.12.2027</li><li>Zamówienie przez e-mail lub telefon</li></ul><div class="kupon-akcje"><a class="przycisk" href="tel:${TEL_LINK}">Zadzwoń: ${TEL}</a><a class="przycisk przycisk--kontur" href="kontakt#formularz">Napisz maila</a></div></div>
          <div class="kupon-ramka">${foto('kupon', 'Kupon prezentowy na pakiet 4 zajęć indywidualnych, ważny do 31.12.2027', { sizes: '(max-width: 859px) 100vw, 580px' })}</div>
        </div>
      </div>
    </section>
    <section class="sekcja sekcja--roz">
      <div class="kontener">
        <p class="etykieta">Plany treningowe</p>
        <div class="karty">
          <div class="karta">${czepek('roz')}<h2>Plan solo</h2><p>Plan przygotowany pod Twój poziom i cel, do pływania samodzielnie.</p><span class="cena">200 zł</span></div>
          <div class="karta">${czepek('turkus')}<h2>Plan z pakietem</h2><p>Przy pakietach 4 i 8 zajęć indywidualnych plan dokładasz za 150 zł.</p><span class="cena">+150 zł</span></div>
          <div class="karta">${czepek('czern')}<h2>Plan po analizie</h2><p>Po analizie techniki możesz dostać plan dopasowany do jej wyników.</p><span class="cena">+200 zł</span></div>
        </div>
        <div class="linki"><a href="oplaty">Opłaty za zajęcia</a><a href="rezerwacje?tryb=grupa">Harmonogram zajęć grupowych</a><a href="rezerwacje?tryb=solo">Umów pierwsze zajęcia</a></div>
      </div>
    </section>`,
});

/* OPŁATY */
const wiersz = (a, b, m = '', k = '') => `<tr><th scope="row">${a}${m ? `<small>${m}</small>` : ''}</th><td${k ? ` class="${k}"` : ''}>${b}</td></tr>`;
strony.push({
  plik: 'oplaty.html', aktywna: 'oplaty',
  schema: `
  ${okruszki('Opłaty', 'oplaty')}`,
  tytul: 'Opłaty za zajęcia pływackie w Poznaniu | Sunday Swimming Club',
  opis: 'Ile kosztuje nauka pływania w Poznaniu: grupa od 75 zł, solo od 160 zł, para od 200 zł, pakiety zajęć, analiza wideo, próbny trening w grupie 100 zł.',
  tresc: `${naglowekStrony('Opłaty', 'Ile to kosztuje', 'Jesteśmy stowarzyszeniem, dzięki Waszym wpłatom możemy rozwijać naszą społeczność i gościć Was na większej ilości obiektów w Poznaniu. Wspólnie wpłyńmy na poznańskie pływalnie.')}
    <section class="sekcja sekcja--bez-ramki">
      <div class="kontener">
        <div class="oplaty">
          <div class="pudelko pudelko--turkus"><p class="etykieta">Solo</p><h2>Indywidualnie</h2><p>Dla osób, które szukają indywidualnego podejścia i dostosowanego harmonogramu.</p>
            <table><tbody>${wiersz('1 × 45 min', '160 zł')}${wiersz('4 × 45 min', '600 zł', 'plan treningowy +150 zł')}${wiersz('8 × 45 min', '1150 zł', 'plan treningowy +150 zł')}${wiersz('Sam plan solo', '200 zł')}</tbody></table></div>
          <div class="pudelko pudelko--roz"><p class="etykieta">Para</p><h2>Indywidualnie w parze</h2><p>Idealne dla bliskich i znajomych na podobnym poziomie.</p>
            <table><tbody>${wiersz('1 × 45 min', '200 zł')}${wiersz('4 × 45 min', '750 zł')}</tbody></table></div>
          <div class="pudelko"><p class="etykieta">Analiza wideo</p><h2>Analiza techniki</h2><p>Nagranie podwodne stylu z 3 kątów, wspólna analiza i trening z materiałami do pracy (ok. 60 minut).</p>
            <table><tbody>${wiersz('Analiza + trening', '300 zł')}${wiersz('Dodatkowo plan', '+200 zł')}</tbody></table></div>
          <div class="pudelko"><p class="etykieta">Grupowe</p><h2>Trening w grupie</h2><p>Przyjdź na zajęcia grupowe i sprawdź, czy to odpowiedni format dla Ciebie.</p>
            <table><tbody>${wiersz('MiddleMan, MiddleMan+', '1500 zł', 'pakiet 20 × 45 min, cena za osobę')}${wiersz('PRO', '2200 zł', 'pakiet 20 × 90 min, cena za osobę')}${wiersz('Freshman, MiddleMan, MiddleMan+', '75 zł', 'trening 45 min')}${wiersz('PRO', '105 zł', 'trening 90 min')}${wiersz('Próbny trening w grupie', '100 zł')}</tbody></table></div>
        </div>
        <div class="przyciski"><a class="przycisk" href="rezerwacje?tryb=grupa">Zapisz się do grupy</a><a class="przycisk przycisk--kontur" href="rezerwacje?tryb=solo">Umów solo / parę</a></div>
      </div>
    </section>`,
});

/* GALERIA */
const ZDJECIA_GALERII = [
  ['trenerzy-turkus', 'Dwóch trenerów klubu w turkusowych koszulkach na pływalni'],
  ['trenerzy-basen', 'Dwóch trenerów klubu na basenie'],
  ['jezioro-naklejki', 'Trener z naklejkami klubu nad jeziorem'],
  ['zajecia-grupowe', 'Zajęcia grupowe na basenie'],
  ['basen-letni', 'Trener na słupku startowym podaje rękę pływakowi w czepku klubowym przy krawędzi odkrytego basenu'],
  ['slupek-start', 'Trener na słupku startowym'],
  ['woda-otwarta', 'Pływacy na jeziorze widziani zza pleców trenera'],
  ['trenerzy-czepek', 'Trenerzy z różowym czepkiem'],
  ['trener-naklejka', 'Uśmiechnięty trener z naklejką klubu'],
  ['sup-jezioro', 'Trener na desce SUP, za nim pływacy'],
  ['technika-01', 'Trener stoi przy słupkach startowych na pływalni'],
  ['technika-02', 'Trener pokazuje ruch ramienia na brzegu basenu'],
  ['technika-03', 'Trener pokazuje pochylenie tułowia i ułożenie ramion przy słupku'],
  ['technika-04', 'Trener pokazuje ruch ramion w pochyleniu'],
  ['technika-05', 'Trener pokazuje ułożenie ramion przed startem'],
  ['technika-06', 'Trener pokazuje wyciągnięcie ramienia nad głowę'],
  ['technika-07', 'Trener pokazuje obrót tułowia przy ruchu ramienia'],
  ['technika-08', 'Trener pokazuje pozycję startową przy słupku'],
];
const fig = (n, alt) =>
  `<figure>${foto(n, alt, { sizes: '(max-width: 899px) 50vw, 380px' })}</figure>`;
strony.push({
  plik: 'galeria.html', aktywna: 'galeria',
  schema: `
  ${okruszki('Galeria', 'galeria')}
  ${jsonld({
    '@context': 'https://schema.org', '@type': 'ImageGallery', name: 'Galeria Sunday Swimming Club', url: `${BASE}/galeria`,
    image: ZDJECIA_GALERII.map(([n, a]) => ({ '@type': 'ImageObject', contentUrl: `${BASE}/img/foto/${n}-800.webp`, description: a })),
  })}`,
  tytul: 'Galeria: treningi pływackie w Poznaniu | Sunday Swimming Club',
  opis: 'Zdjęcia z treningów na basenie, zajęć grupowych i wyjazdów nad jezioro. Zobacz, jak wygląda Sunday Swimming Club.',
  tresc: `${naglowekStrony('Galeria', 'Z basenu i znad jeziora', 'Zdjęcia z treningów i wspólnych integracji.')}
    <section class="sekcja">
      <div class="kontener">
        <!-- TODO (klient): zgody osób widocznych na zdjęciach -->
        <div class="galeria">
          ${ZDJECIA_GALERII.map(([n, a]) => fig(n, a)).join('\n          ')}
        </div>
      </div>
    </section>
    <section class="sekcja sekcja--bez-ramki">
      <div class="kontener">
        <p class="etykieta">Najnowsze na Instagramie</p>
        <div class="instagram-feed instagram-feed--szeroki" data-ig-feed>
          <div class="instagram instagram--6">
${kafleIg('              ')}
          </div>
        </div>
        <p class="uwaga" data-ig-uwaga hidden></p>
        <div class="linki"><a data-instagram>Instagram klubu</a></div>
      </div>
    </section>`,
});

/* FAQ */
const FAQ = [
  ['Czy mogę zapisać się na zajęcia, jeśli nie umiem pływać?', 'Oczywiście! Pracujemy również z osobami, które dopiero zaczynają swoją przygodę z pływaniem. Wspólnie oswajamy się z wodą, uczymy podstaw i stopniowo budujemy pewność siebie. Dopasowujemy trening do Twoich umiejętności i tempa nauki.'],
  ['Jak wyglądają zajęcia i ile trwają?', 'Każdy trening dopasowujemy do poziomu i celów uczestnika. Skupiamy się na praktyce, technice pływania i stopniowym rozwoju umiejętności. Zależy nam, żeby każde zajęcia miały konkretny cel, a Ty widział postępy z treningu na trening. Szczegóły dotyczące czasu trwania zależą od wybranej formy zajęć.'],
  ['Na jakim poziomie muszę umieć pływać, żeby dołączyć do grupy?', 'Prowadzimy zajęcia dla osób na różnych poziomach zaawansowania. Nie musisz być zawodowym pływakiem, żeby z nami trenować! Pomożemy dobrać odpowiednią grupę do Twoich umiejętności, od nauki podstaw po doskonalenie techniki i trening bardziej sportowy.'],
  ['Czy na zajęciach mogę poprawić jeszcze technikę, jak już umiem pływać?', 'Jak najbardziej! Nie uczymy tylko podstaw. Pomagamy również osobom, które już pływają i chcą robić to lepiej. Pracujemy nad techniką, efektywnością ruchu i świadomym treningiem. Możemy pomóc przygotować się do samodzielnych treningów, poprawić wyniki lub rozpocząć przygotowania do pływania i triathlonu.'],
  ['Czy prowadzicie treningi indywidualne i grupowe?', 'Tak! Oferujemy zarówno zajęcia indywidualne, jak i treningi grupowe. Możesz wybrać formę, która najbardziej Ci odpowiada, niezależnie od tego, czy zależy Ci na nauce od podstaw, poprawie techniki, czy bardziej sportowym podejściu do pływania.'],
  ['Czy prowadzicie zajęcia dla dzieci?', 'Tak, ale tylko indywidualne. Napisz albo zadzwoń, dopasujemy zajęcia do wieku i poziomu.'],
  ['Co zabrać na pierwszy trening?', 'Okularki do pływania, czepek, strój, nawodnienie.'],
];
strony.push({
  plik: 'faq.html', aktywna: 'faq',
  tytul: 'FAQ: nauka pływania w Poznaniu | Sunday Swimming Club',
  opis: 'Odpowiedzi na najczęstsze pytania: nauka pływania od zera, poziom grup, praca nad techniką, zajęcia indywidualne i grupowe.',
  schema: `
  ${okruszki('FAQ', 'faq')}
  ${jsonld({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  })}`,
  tresc: `${naglowekStrony('FAQ', 'Najczęstsze pytania', 'Jeśli czegoś tu nie ma, napisz albo zadzwoń.')}
    <section class="sekcja sekcja--bez-ramki">
      <div class="kontener">
        <div class="faq">
          ${FAQ.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('\n          ')}
        </div>
        <div class="linki"><a href="kontakt">Nie znalazłeś odpowiedzi? Napisz</a></div>
      </div>
    </section>`,
});

/* KONTAKT */
strony.push({
  plik: 'kontakt.html', aktywna: 'kontakt',
  schema: `
  ${okruszki('Kontakt', 'kontakt')}`,
  tytul: 'Kontakt | Sunday Swimming Club Poznań',
  opis: 'Napisz lub zadzwoń: sundayswimmingclubpoznan@gmail.com, 501 066 121. Pływamy na POSiR Grunwald, Winogrady, Rataje i Chwiałka w Poznaniu.',
  tresc: `${naglowekStrony('Kontakt', 'Napisz albo zadzwoń', 'Odpowiadamy z jednej wspólnej skrzynki klubu.')}
    <section class="sekcja sekcja--bez-ramki">
      <div class="kontener">
        <div class="kontakt">
          <dl class="dane">
            <div><dt>E-mail</dt><dd><a href="mailto:${MAIL}">${MAIL}</a></dd></div>
            <div><dt>Telefon</dt><dd><a href="tel:${TEL_LINK}">${TEL}</a></dd></div>
            <div><dt>Social media</dt><dd><a data-instagram>Instagram klubu</a></dd></div>
            <div><dt>Gdzie pływamy</dt><dd>
              <table class="plywalnie"><tbody>${BASENY.map((n) => `<tr><td>${n}</td></tr>`).join('')}</tbody></table></dd></div>
          </dl>
          <div>
            <h2 id="formularz">Wyślij wiadomość</h2>
            <div>
              <form class="formularz" data-formularz data-typ="kontakt" data-nazwa="Wiadomość z formularza kontaktowego" data-temat="Wiadomość ze strony" novalidate>
                <div class="dwa">${pole('k-imie', 'Imię', 'imie', { ac: 'given-name', blad: 'Podaj imię.' })}${pole('k-email', 'E-mail', 'email', { type: 'email', ac: 'email', blad: 'Podaj poprawny adres e-mail.' })}</div>
                ${pole('k-msg', 'Wiadomość', 'wiadomosc', { el: 'textarea', blad: 'Napisz kilka słów.' })}
                ${pulapka}
                ${infoRodo}
                <div class="komunikat" role="alert"></div>
                <button class="przycisk" type="submit" style="width:fit-content">Wyślij</button>
              </form>
              <div class="sukces" tabindex="-1" role="status"><img src="img/czepek-turkusowy.webp" width="90" height="77" alt=""><h3>Dziękujemy za wiadomość</h3><p>Odpiszemy z jednej wspólnej skrzynki klubu.</p></div>
            </div>
          </div>
        </div>
      </div>
    </section>`,
});

/* REZERWACJE */
const dzienHarmonogramu = (d) => `<li class="dzien">
                <div class="dzien-gora"><h3>${d.dzien}</h3><p>${d.basen}</p><p class="dzien-okres">${d.okres}</p></div>
                <ul>${d.zajecia.map(([g, n]) => `<li><time>${g}</time><span>${n}</span></li>`).join('')}</ul>
              </li>`;
strony.push({
  plik: 'rezerwacje.html', aktywna: 'rezerwacje',
  schema: `
  ${okruszki('Rezerwacje', 'rezerwacje')}`,
  tytul: 'Zapisy na zajęcia pływackie w Poznaniu | Sunday Swimming Club',
  opis: 'Harmonogram zajęć grupowych na pływalniach Grunwald, Chwiałka i Rataje w Poznaniu. Zapisy przez formularz albo kontakt, trener potwierdza zgłoszenie.',
  tresc: `${naglowekStrony('Rezerwacje', 'Umów pierwsze zajęcia', 'Wybierz formę zajęć i uzupełnij formularz albo skontaktuj się z nami bezpośrednio. Trener potwierdza każde zgłoszenie ręcznie.')}
    <section class="sekcja sekcja--bez-ramki">
      <div class="kontener">
${zapisy('r', {
  urlTryb: true,
  prawa: `          <div data-dla="grupowe">
            <p class="etykieta" style="margin-bottom:10px">Grupy</p>
            <ul class="grupy-opisy">
              ${GRUPY.map((gr) => `<li><b>${gr.nazwa}</b><span>${gr.czas}</span><p>${gr.opis}${gr.uwaga ? ` ${gr.uwaga}.` : ''}</p></li>`).join('\n              ')}
            </ul>
            <p class="etykieta" style="margin:28px 0 10px">Harmonogram zajęć grupowych, sezon ${SEZON}</p>
            <ul class="harmonogram">
              ${HARMONOGRAM.map(dzienHarmonogramu).join('\n              ')}
            </ul>
            <p class="zapisy-info">Zapisujesz się formularzem obok albo kontaktujesz się z nami bezpośrednio: <a href="tel:${TEL_LINK}">${TEL}</a>, <a href="mailto:${MAIL}">${MAIL}</a>. W grupie jest 8 miejsc i 2 miejsca rezerwowe.</p>
          </div>`,
})}
      </div>
    </section>`,
});

/* PRAWNE (szkice) */
const todo = (t) => `<p class="todo">TODO: ${t}</p>`;
strony.push(polityka);
strony.push({
  plik: '404.html', aktywna: '', noindex: true,
  tytul: '404: nie ma takiej strony | Sunday Swimming Club',
  opis: 'Nie ma takiej strony. Wróć na start albo sprawdź harmonogram zajęć.',
  tresc: `    <section class="sekcja sekcja--tint sekcja--bez-ramki strona-404">
      <div class="kontener">
        <p class="etykieta">Błąd 404</p>
        <h1><span class="cyfra">4</span><img src="img/czepek-rozowy.webp" width="420" height="359" alt="0"><span class="cyfra">4</span></h1>
        <h2>Tu nic nie pływa.</h2>
        <p>Adres jest nieaktualny albo wpisany z literówką. Wróć na start albo zajrzyj do harmonogramu zajęć.</p>
        <div class="przyciski">
          <a class="przycisk" href="/">Strona główna</a>
          <a class="przycisk przycisk--kontur" href="rezerwacje?tryb=grupa">Harmonogram zajęć</a>
        </div>
      </div>
    </section>`,
});

for (const s of strony) writeFileSync(join(ROOT, s.plik), strona(s));

const w = strony.filter((s) => !s.noindex);
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<!-- Po uzupełnieniu dodaj polityka-prywatnosci.html -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${w.map((s) => `  <url><loc>${BASE}/${s.plik === 'index.html' ? '' : s.plik.replace(/\.html$/, '')}</loc>${lastmod(s.plik)}</url>`).join('\n')}
</urlset>
`);
writeFileSync(join(ROOT, 'cennik.html'), `<!doctype html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Opłaty | ${NAZWA}</title>
  <link rel="canonical" href="${BASE}/oplaty">
  <meta http-equiv="refresh" content="0; url=/oplaty">
  <script>location.replace('/oplaty')</script>
</head>
<body>
  <p>Ta strona się przeniosła. Przejdź do <a href="/oplaty">opłat</a>.</p>
</body>
</html>
`);
writeFileSync(join(ROOT, 'robots.txt'), `# Domena: sundayswimmingclub.pl
User-agent: *
Allow: /
Disallow: /maile/
Disallow: /generator/

Sitemap: ${BASE}/sitemap.xml
`);
console.log(strony.map((s) => s.plik).join(' '));
