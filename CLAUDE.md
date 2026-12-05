# Sunday Swimming Club: strona internetowa

Prawdziwa, responsywna strona klubu pływackiego z Poznania. Powstaje na bazie klikalnego prototypu wybranego przez klienta: **Immersja (jasna)**.

## Punkt wyjścia

- `reference/immersja-jasna/index.html`: prototyp (jeden plik, układ stały 1200 px skalowany do okna). To wzór wyglądu, treści i zachowania. Do przepisania na układ responsywny, nie do kopiowania 1:1.
- `reference/koncept-immersja.pdf`: oryginalny koncept od klienta (czarny hero „Poniedziałek? Wtorek? Sunday.”).
- `reference/brief.pdf`, `reference/notatki-ze-spotkania.docx`: brief i ustalenia.
- `assets/`: logo (`logo-black.png`, `logo-white.png`), czepki wycięte z tła (`czepki/ssc-*.png`), zdjęcia w pełnej rozdzielczości (`zdjecia/`), czepki partnera (`partnerzy/plc-*.png`).

## Decyzje

- **Technologia:** czysty HTML, CSS i JS, bez frameworka. Pliki HTML w katalogu głównym są gotowe (strona działa po otwarciu z dysku i na hostingu statycznym), ale powstają z generatora w `generator/` (sam Node, bez zależności), który trzyma wspólne elementy w jednym wzorcu. Patrz „Praca nad stroną”.
- **Podstrony (osobne pliki):** `index.html` (start), `klub.html`, `oferta.html`, `oplaty.html`, `galeria.html`, `faq.html`, `kontakt.html`, `rezerwacje.html`, plus `polityka-prywatnosci.html`. Regulamin zajęć nie jest publikowany na stronie (dostępny na zajęciach).
- **Język:** tylko polski.
- **Formularze:** wysyłka przez Web3Forms lub Formspree na `sundayswimmingclubpoznan@gmail.com`. Klucz/endpoint są w jednym miejscu w konfiguracji (`js/config.js`). Klucz Web3Forms jest publiczny z założenia (strona statyczna), więc jest wpisany w repozytorium. Nie wpisuj tam żadnych tajnych kluczy.
- **Rezerwacje:** na razie bez kalendarza Cal.com (odłożone na później). Strona pokazuje harmonogram zajęć grupowych, a zapisy idą przez formularz albo kontakt bezpośredni. Ręczna akceptacja przez trenerów, limit 8 osób w grupie plus 2 miejsca rezerwowe, lista rezerwowa prowadzona ręcznie.
- **Instagram zamiast bloga:** autorski widżet `<ig-feed>` (`js/ig-feed.js`), dane z Cloudflare Workera (`instagram.feedUrl` w `js/config.js`). Posty ładują się dopiero po zgodzie na treści zewnętrzne. Widżet jest na stronie głównej i w galerii.
- **Hero:** zdjęcie, nie wideo.
- **SEO:** podstawy (tytuły, opisy, nagłówki, alt, Open Graph, `sitemap.xml`, `robots.txt`, dane strukturalne `SportsClub`/`LocalBusiness`).

## Marka

- Turkus `#2EC5B6`, róż `#FF5EA2`, czerń `#0B0B0B`, biel `#FFFFFF`. Czepki mają własne barwy marki (`#46A2A6`, `#CE6389`), zostają jak są.
- Nagłówki: Unbounded. Tekst: Hanken Grotesk. Etykiety: DM Mono. Czcionki są hostowane lokalnie w `fonts/`, strona nie łączy się z Google Fonts.
- Motywy: czepki wynurzające się zza falującej linii wody, czepek jako miernik miejsc w grupie. Kolor czepka nie oznacza poziomu grupy (decyzja klienta).
- Ton: na luzie, bez typowych haseł reklamowych. Teksty z prototypu są roboczymi propozycjami, FAQ, kadra i opis klubu pochodzą od klienta i mają zostać.

## Treści i dane (z materiałów klienta)

- Kontakt: sundayswimmingclubpoznan@gmail.com, 501 066 121.
- Pływalnie: POSiR Grunwald, Winogrady, Rataje, Chwiałka.
- Kadra: Albert Warzocha (medale Mistrzostw Polski), Kacper Matysiak (dawniej zawodnik, trener).
- Doświadczenie: 15 lat zawodniczo, 5 lat w zawodzie trenera.
- Opłaty (45 min): solo 1× 160 zł, 4× 600 zł + plan 150 zł, 8× 1150 zł + plan 150 zł, sam plan solo 200 zł. Para: 1× 200 zł, 4× 750 zł. Analiza wideo 300 zł (+200 zł plan). Próbny trening grupowy 100 zł. Zajęcia grupowe (sezon wiosna 2027): Freshman, MiddleMan, MiddleMan+ 75 zł za trening 45 min, PRO 105 zł za trening 90 min. Pakiety grupowe (cena za osobę, 20 treningów): MiddleMan i MiddleMan+ 20 × 45 min 1500 zł, PRO 20 × 90 min 2200 zł. Na stronie zapisów (rezerwacje) cen nie pokazujemy, są tylko w „Opłatach”.
- Harmonogram grupowy (sezon wiosna 2027) jest w jednej liście `HARMONOGRAM` w `generator/wspolne.mjs`, z niej powstają tabela w rezerwacjach i lista zajęć w formularzu grupowym. Opisy grup (`GRUPY`) są roboczymi propozycjami do czasu tekstów od klienta i powtarzają się w rezerwacjach, formularzu i na stronie Klub.
- Pola formularzy: imię, nazwisko, e-mail, telefon, preferowany basen. Formularz indywidualny dodatkowo: solo lub para. Formularz grupowy zamiast basenu ma listę zajęć (dzień, godzina, grupa, basen). Dwa osobne formularze: grupowy i indywidualny.

## Praca nad stroną (komputer i sesje w chmurze, np. z telefonu)

- Na początku `git pull`, żeby nie pracować na starej wersji.
- Teksty, układ stron, menu, stopkę, SEO i politykę prywatności zmieniaj w `generator/` (`gen.mjs` strony, `wspolne.mjs` wspólne elementy i dane, `polityka.mjs`), nie w plikach `*.html` w katalogu głównym, bo zostaną nadpisane. Potem uruchom `node generator/gen.mjs` (generuje HTML, `sitemap.xml`, `robots.txt`) i sprawdź `git diff`, czy zmieniło się tylko to, co miało.
- `css/styl.css`, `js/`, `img/`, `fonts/` i `maile/` edytuje się bezpośrednio.
- Podgląd jak na GitHub Pages: `node generator/serwer.mjs` (domyślnie port 8765).
- Po wykonanym i sprawdzonym zadaniu zrób commit i push na `main` bez pytania (GitHub Pages publikuje z `main`). Jeśli sesja może pracować tylko na osobnej gałęzi, powiedz o tym i zaproponuj scalenie.
- Repozytorium jest publiczne. Nie commituj list zadań i notatek (`ZADANIA*.md`, `ROZMOWA-Z-KACPREM.md`), materiałów klienta (`assets/`, `reference/`) ani tajnych kluczy.
- Zmiany szablonów maili w `maile/` trzeba jeszcze wkleić ręcznie w panelu EmailJS.

## Do uzupełnienia przez klienta (nie zgaduj, oznacz w kodzie jako TODO)

- Potwierdzenie harmonogramu zajęć grupowych (podany przez klienta, wpisany na stronie rezerwacji).
- Adres domeny i hostingu.
- Polityka prywatności (wersja robocza do przeglądu).
- Opisy wszystkich grup (z grupą początkującą Freshman od 2027), zdjęcia do hero (poziome i pionowe) i do galerii, zgody uczestników na wizerunek.

## Wymagania jakości

- Responsywność od 360 px: menu zwijane na telefonie, siatki przechodzą w jedną kolumnę, formularze i kalendarz czytelne w pionie.
- Dostępność: kontrast, widoczny fokus, etykiety pól, `alt` na zdjęciach, szanuj `prefers-reduced-motion` (kołysanie czepków w hero).
- Wydajność: zdjęcia w kilku rozmiarach (WebP/JPG), `loading="lazy"`, fonty z `display=swap`.
- Brak komentarzy z oczywistościami, nazwy plików i klas po polsku lub angielsku konsekwentnie jedno z nich.
- Nie dodawaj nic, o co klient nie prosił (sklep, logowanie, panel CMS są poza zakresem).
