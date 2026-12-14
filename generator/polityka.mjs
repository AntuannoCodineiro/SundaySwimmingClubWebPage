import { NAZWA, MAIL, TEL, naglowekStrony } from './wspolne.mjs';

const todo = (t) => `<!-- TODO: ${t} -->`;

export const polityka = {
  plik: 'polityka-prywatnosci.html', aktywna: '', noindex: true,
  tytul: 'Polityka prywatności i cookies | Sunday Swimming Club',
  opis: 'Polityka prywatności serwisu Sunday Swimming Club: jakie dane zbieramy, po co, komu je przekazujemy, jakie masz prawa i jak działają pliki cookies.',
  tresc: `${naglowekStrony('Dokument', 'Polityka prywatności', 'Jak postępujemy z danymi, które zostawiasz w formularzach, oraz z plikami cookies.')}
    <section class="sekcja sekcja--bez-ramki">
      <div class="kontener tekst-prawny">
        <!-- TODO: przejrzeć politykę z prawnikiem, uzupełnić pozostałe pola oznaczone TODO i usunąć noindex w head -->
        <p>Data ostatniej aktualizacji: 14 grudnia 2026.</p>

        <h2>1. Administrator danych</h2>
        <p>Administratorem Twoich danych osobowych jest Kacper Matysiak, osoba reprezentująca ${NAZWA} (stowarzyszenie zwykłe) z siedzibą w Poznaniu przy ul. Janiny Omańkowskiej 91B lok. 9, 60-465 Poznań, REGON 543600998. W sprawach dotyczących danych osobowych pisz na <a href="mailto:${MAIL}">${MAIL}</a> albo dzwoń pod numer ${TEL}.</p>

        <h2>2. Jakie dane przetwarzamy i po co</h2>
        <ul>
          <li><b>Formularze zapisów na zajęcia</b> (imię, nazwisko, e-mail, telefon, preferowany basen, informacja o zajęciach solo lub w parze). Używamy ich, żeby odpowiedzieć na zgłoszenie, ustalić termin i zorganizować zajęcia. Podstawa: podjęcie działań na Twoją prośbę przed zawarciem umowy (art. 6 ust. 1 lit. b RODO).</li>
          <li><b>Formularz kontaktowy</b> (imię, e-mail, treść wiadomości). Używamy ich, żeby odpowiedzieć na wiadomość. Podstawa: nasz uzasadniony interes polegający na obsłudze korespondencji (art. 6 ust. 1 lit. f RODO).</li>
          <li><b>Statystyki Google Analytics</b> (np. odwiedzone podstrony, czas wizyty, przybliżona lokalizacja, rodzaj urządzenia i przeglądarki, identyfikatory w plikach cookies). Używamy ich do zbiorczej analizy, które treści są potrzebne odwiedzającym. Podstawa: Twoja zgoda (art. 6 ust. 1 lit. a RODO). Statystyki włączają się tylko po zgodzie, a zgodę możesz w każdej chwili cofnąć.</li>
          <li><b>Piksel Meta</b> (odwiedzone podstrony, informacja o wysłaniu formularza kontaktowego lub zapisu na zajęcia, adres IP, dane o przeglądarce i urządzeniu, identyfikatory w plikach cookies). Używamy go, żeby mierzyć skuteczność reklam na Facebooku i Instagramie i lepiej dobierać ich odbiorców. Nie przekazujemy w ten sposób treści wpisanych w formularzach. Za zbieranie tych danych i przekazanie ich do Meta odpowiadamy wspólnie z Meta Platforms Ireland Limited, na zasadach opisanych w <a href="https://www.facebook.com/legal/controller_addendum" target="_blank" rel="noopener">uzgodnieniach dotyczących współadministrowania</a>. Podstawa: Twoja zgoda (art. 6 ust. 1 lit. a RODO). Piksel włącza się tylko po zgodzie na marketing, a zgodę możesz w każdej chwili cofnąć.</li>
          <li><b>Dochodzenie roszczeń i obrona przed nimi.</b> Podstawa: nasz uzasadniony interes (art. 6 ust. 1 lit. f RODO).</li>
        </ul>
        ${todo('potwierdzić z klubem, że lista celów jest kompletna (np. faktury, newsletter, nagrania zajęć)')}

        <h2>3. Czy musisz podać dane</h2>
        <p>Podanie danych w formularzach jest dobrowolne, ale bez imienia, nazwiska, e-maila i telefonu nie obsłużymy zgłoszenia. Zgoda na pliki cookies, które nie są niezbędne, też jest dobrowolna. Strona działa bez niej.</p>

        <h2>4. Komu przekazujemy dane</h2>
        <p>Dane mogą trafiać do dostawców, z których usług korzysta strona:</p>
        <ul>
          <li>Web3Forms lub Formspree: przekazanie treści formularza na skrzynkę klubu,</li>
          <li>EmailJS: wysłanie na podany w formularzu zapisu adres e-mail wiadomości z potwierdzeniem zgłoszenia (imię, adres e-mail, rodzaj zajęć i basen),</li>
          <li>Google: poczta Gmail, w której odbieramy wiadomości, oraz Google Analytics (po zgodzie),</li>
          <li>Cloudflare (serwer pośredniczący pobierający posty z profilu klubu) i Meta Platforms (zdjęcia z serwerów Instagrama): posty na stronie głównej, po zgodzie na treści zewnętrzne. Twoja przeglądarka łączy się wtedy z tymi podmiotami i przekazuje im adres IP,</li>
          <li>Meta Platforms Ireland Limited: piksel Meta, po zgodzie na marketing,</li>
          <li>dostawca hostingu strony.</li>
        </ul>
        <p>Dane mogą też trafić do podmiotów uprawnionych na podstawie przepisów prawa.</p>
        ${todo('wpisać wybranego dostawcę formularzy (Web3Forms lub Formspree) i dostawcę hostingu, usunąć usługi, z których klub nie korzysta (EmailJS zostaje po uruchomieniu maila zwrotnego)')}

        <h2>5. Przekazywanie danych poza Europejski Obszar Gospodarczy</h2>
        <p>Część dostawców (np. Google, Meta) może przetwarzać dane poza EOG, w tym w Stanach Zjednoczonych. Dostawcy opierają to na decyzji Komisji Europejskiej o odpowiednim stopniu ochrony (EU-US Data Privacy Framework) albo na standardowych klauzulach umownych.</p>
        ${todo('zweryfikować podstawę przekazania danych dla każdego wybranego dostawcy')}

        <h2>6. Jak długo przechowujemy dane</h2>
        <ul>
          <li>Dane ze zgłoszeń i wiadomości: do czasu załatwienia sprawy, a jeśli dojdzie do zawarcia umowy, przez czas jej trwania i do upływu terminu przedawnienia roszczeń.</li>
          <li>Dane statystyczne w Google Analytics: zgodnie z ustawieniami przechowywania danych w naszym koncie (domyślnie do 14 miesięcy).</li>
          <li>Dane zebrane przez piksel Meta: pliki cookies do 90 dni, a po stronie Meta zgodnie z jej zasadami przechowywania danych.</li>
          <li>Wybór dotyczący cookies: 12 miesięcy, potem zapytamy ponownie.</li>
        </ul>
        ${todo('potwierdzić okresy przechowywania danych ze zgłoszeń z klubem')}

        <h2>7. Twoje prawa</h2>
        <p>Masz prawo do dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania i przenoszenia. Możesz też wnieść sprzeciw wobec przetwarzania opartego na naszym uzasadnionym interesie. Zgodę na cookies i statystyki możesz cofnąć w dowolnym momencie, a cofnięcie nie wpływa na zgodność z prawem wcześniejszego przetwarzania. Jeśli uważasz, że przetwarzamy dane niezgodnie z prawem, możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych. Żeby skorzystać z praw, napisz na <a href="mailto:${MAIL}">${MAIL}</a>.</p>

        <h2 id="cookies">8. Pliki cookies i podobne technologie</h2>
        <p>Niezbędne elementy działają zawsze, a pozostałe włączamy dopiero po Twojej zgodzie w banerze, który pojawia się przy pierwszej wizycie. Wybór zmienisz w każdej chwili przyciskiem <button type="button" class="link-przycisk" data-cookies style="text-decoration:underline;color:var(--turkus-ciemny)">Ustawienia cookies</button> w stopce strony.</p>
        <table class="tabela-cookies">
          <thead><tr><th>Nazwa</th><th>Kategoria i dostawca</th><th>Cel</th><th>Czas</th></tr></thead>
          <tbody>
            <tr><td>ssc-zgody</td><td>niezbędne, ta strona (pamięć przeglądarki)</td><td>zapamiętanie wyboru dotyczącego cookies</td><td>12 miesięcy</td></tr>
            <tr><td>_ga</td><td>statystyki, Google</td><td>rozróżnianie odwiedzających</td><td>do 2 lat</td></tr>
            <tr><td>_ga_&lt;identyfikator&gt;</td><td>statystyki, Google</td><td>utrzymanie stanu sesji</td><td>do 2 lat</td></tr>
            <tr><td>_fbp</td><td>marketing, Meta</td><td>rozróżnianie przeglądarek na potrzeby pomiaru reklam</td><td>do 90 dni</td></tr>
            <tr><td>_fbc</td><td>marketing, Meta</td><td>zapamiętanie kliknięcia w reklamę</td><td>do 90 dni</td></tr>
            <tr><td>cookies Instagrama</td><td>treści zewnętrzne, Meta</td><td>wyświetlanie postów z Instagrama</td><td>wg polityki dostawców</td></tr>
          </tbody>
        </table>
        <p>Cookies możesz też usunąć lub zablokować w ustawieniach przeglądarki.</p>
        ${todo('po wdrożeniu sprawdzić listę cookies w przeglądarce i uzupełnić tabelę o rzeczywiste nazwy i czasy')}

        ${todo('sekcji o zdjęciach i wizerunku nie ma w polityce, do rozważenia po zebraniu zgód osób widocznych na zdjęciach (galeria, strona) wraz z informacją o ich wycofaniu')}

        <h2>9. Zmiany polityki</h2>
        <p>Jeśli zmienimy sposób przetwarzania danych, zaktualizujemy tę stronę i datę na jej początku.</p>
      </div>
    </section>`,
};
