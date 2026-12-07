/* ============================================================
   TREŚCI: litery i dźwięki, fałszywi przyjaciele, wymowa, dialogi,
   wskazówki do lekcji, czasowniki, czytanki
   ============================================================ */
var UA = window.UA || (window.UA = {});

/* ---------- Litery i dźwięki ----------
   [zapis, jak czytać (PL), IPA, opis dla Polaka, przykład, znaczenie, inaczej niż po polsku?] */
UA.ALPHABET = [
  ['a', 'a', 'a', 'jak polskie a; akcentowane bywa długie', 'mama', 'mama'],
  ['b', 'b', 'b', 'jak polskie b; na końcu wyrazu ubezdźwięcznia się do p – jak u nas', 'kruh in sir', 'chleb i ser'],
  ['c', 'c', 'ts', 'jak polskie c; przed i NIE mięknie: cilj = „cil”, nie „ćil”', 'cena', 'cena', 1],
  ['č', 'cz', 'tʃ', 'jedna litera zamiast polskiego dwuznaku cz', 'čaj', 'herbata', 1],
  ['d', 'd', 'd', 'jak polskie d; na końcu → t (grad [grat])', 'dan', 'dzień'],
  ['e', 'e / ə', 'e, ɛ, ə', 'trzy wartości: zamknięte e, otwarte e i nieme „ə” (polglasnik, krótkie „y”) – pes [pəs], sem [səm]', 'pes', 'pies', 1],
  ['f', 'f', 'f', 'jak polskie f (głównie w zapożyczeniach)', 'film', 'film'],
  ['g', 'g', 'g', 'zawsze g (nie h jak w czeskim czy ukraińskim); na końcu → k', 'gora', 'góra'],
  ['h', 'ch', 'x', 'jak polskie ch / h – w słoweńskim jest tylko jeden taki dźwięk', 'hvala', 'dziękuję', 1],
  ['i', 'i', 'i', 'czyste i; nie zmiękcza poprzedniej spółgłoski: sin, nič, cilj', 'riba', 'ryba', 1],
  ['j', 'j', 'j', 'jak polskie j', 'jajce', 'jajko'],
  ['k', 'k', 'k', 'jak polskie k', 'kava', 'kawa'],
  ['l', 'l / ł', 'l, u̯', 'przed samogłoską – zwykłe l; w imiesłowach i na końcu sylaby często jak polskie ł: bil [biu̯], delal [ˈdeːlau̯]', 'bil', 'był', 1],
  ['lj', 'miękkie l', 'lj / l', 'l zmiękczone, jak l w „lis” wymówione z j; dziś często po prostu l', 'ljudje', 'ludzie', 1],
  ['m', 'm', 'm', 'jak polskie m', 'morje', 'morze'],
  ['n', 'n', 'n', 'jak polskie n; przed i NIE mięknie: nič = „nicz”', 'noč', 'noc'],
  ['nj', 'ń', 'ɲ / nj', 'miękkie n, jak polskie ń', 'konj', 'koń', 1],
  ['o', 'o', 'o, ɔ', 'zamknięte lub otwarte o; nigdy nie przechodzi w „u” (brak ó)', 'okno', 'okno'],
  ['p', 'p', 'p', 'jak polskie p', 'pivo', 'piwo'],
  ['r', 'r (też sylabiczne)', 'r, ər', 'drżące r jak polskie; między spółgłoskami tworzy sylabę: trg [tərk], črn, prst, vrh', 'trg', 'rynek, plac', 1],
  ['s', 's', 's', 'jak polskie s; przed i NIE mięknie: sin = „sin”', 'sok', 'sok'],
  ['š', 'sz', 'ʃ', 'jedna litera zamiast polskiego sz', 'šola', 'szkoła', 1],
  ['t', 't', 't', 'jak polskie t', 'teden', 'tydzień'],
  ['u', 'u', 'u', 'jak polskie u (pisane zawsze u, bez ó)', 'ura', 'godzina'],
  ['v', 'w / ł', 'ʋ, u̯', 'przed samogłoską – jak w; przed spółgłoską i na końcu – jak ł: nov [nɔu̯], vsak [u̯sak]', 'voda', 'woda', 1],
  ['z', 'z', 'z', 'jak polskie z; przed i nie mięknie (zima = „zima” z twardym z)', 'zima', 'zima'],
  ['ž', 'ż', 'ʒ', 'jedna litera zamiast polskiego ż / rz', 'žena', 'żona', 1],
  ['dž', 'dż', 'dʒ', 'rzadkie, w zapożyczeniach', 'džem', 'dżem']
];

/* ---------- Fałszywi przyjaciele ----------
   [słoweński, prawdziwe znaczenie, mylące polskie skojarzenie, jak powiedzieć to polskie słowo po słoweńsku, przykład, przykład PL] */
UA.FRIENDS = [
  ['jutro', 'ranek', 'jutro (następny dzień)', 'jutri', 'Jutro je bilo hladno.', 'Ranek był zimny.'],
  ['miza', 'stół', 'misa, miska', 'skleda', 'Kosilo je na mizi.', 'Obiad jest na stole.'],
  ['stol', 'krzesło', 'stół', 'miza', 'Sedi na stol.', 'Usiądź na krześle.'],
  ['brati', 'czytać', 'brać', 'jemati / vzeti', 'Rad berem knjige.', 'Lubię czytać książki.'],
  ['leto', 'rok', 'lato', 'poletje', 'Srečno novo leto!', 'Szczęśliwego Nowego Roku!'],
  ['rok', 'termin (ostateczny)', 'rok (12 miesięcy)', 'leto', 'Rok za oddajo je petek.', 'Termin oddania to piątek.'],
  ['grad', 'zamek, gród', 'grad (opad)', 'toča', 'Na hribu stoji grad.', 'Na wzgórzu stoi zamek.'],
  ['družina', 'rodzina', 'drużyna', 'ekipa', 'Moja družina je velika.', 'Moja rodzina jest duża.'],
  ['čuden', 'dziwny', 'cudny, cudowny', 'čudovit', 'To je čuden človek.', 'To dziwny człowiek.'],
  ['prost', 'wolny (nie zajęty)', 'prosty', 'preprost; raven', 'Je ta stol prost?', 'Czy to krzesło jest wolne?'],
  ['hitro', 'szybko', 'chytrze', 'zvito', 'Pridi hitro!', 'Przyjdź szybko!'],
  ['počasi', 'powoli', 'po czasie', 'prepozno', 'Govorite počasi, prosim.', 'Proszę mówić powoli.'],
  ['zrak', 'powietrze', 'wzrok', 'vid', 'Zrak v gorah je čist.', 'Powietrze w górach jest czyste.'],
  ['pot', 'droga, ścieżka', 'pot (na skórze)', 'znoj', 'Pot do jezera je lepa.', 'Droga nad jezioro jest piękna.'],
  ['beseda', 'słowo', 'biesiada', 'gostija', 'Kaj pomeni ta beseda?', 'Co znaczy to słowo?'],
  ['slovo', 'pożegnanie', 'słowo', 'beseda', 'Slovo je bilo težko.', 'Pożegnanie było trudne.'],
  ['sklep', 'decyzja, uchwała', 'sklep', 'trgovina', 'Vlada je sprejela sklep.', 'Rząd podjął decyzję.'],
  ['pivnica', 'piwiarnia, pub', 'piwnica', 'klet', 'Dobimo se v pivnici.', 'Spotkajmy się w piwiarni.'],
  ['lekarna', 'apteka', 'gabinet lekarza', 'ordinacija', 'Lekarna je odprta do osmih.', 'Apteka jest otwarta do ósmej.'],
  ['kraj', 'miejsce, miejscowość', 'kraj (państwo)', 'država', 'To je lep kraj.', 'To piękne miejsce.'],
  ['pravica', 'prawo (uprawnienie); sprawiedliwość', 'prawica (prawa ręka / strona)', 'desnica', 'Imate pravico do odvetnika.', 'Ma pan prawo do adwokata.'],
  ['zgodba', 'opowieść, historia', 'zgoda', 'soglasje', 'To je lepa zgodba.', 'To piękna historia.'],
  ['poročiti se', 'pobrać się, wziąć ślub', 'poręczyć', 'jamčiti', 'Lani sta se poročila.', 'W zeszłym roku wzięli ślub.'],
  ['zdaj', 'teraz', 'zdaj (egzamin)', 'opravi izpit', 'Zdaj nimam časa.', 'Teraz nie mam czasu.'],
  ['lep', 'ładny, piękny', 'lepki; lep na muchy', 'lepljiv', 'Kako lep dan!', 'Jaki piękny dzień!'],
  ['jagoda', 'truskawka', 'jagoda (borówka)', 'borovnica', 'Jagode so zrele.', 'Truskawki są dojrzałe.'],
  ['šala', 'żart', 'szal, szala', 'šal; tehtnica', 'To je bila samo šala.', 'To był tylko żart.'],
  ['zakon', 'ustawa, prawo; małżeństwo', 'zakon (klasztorny)', 'red', 'Parlament je sprejel nov zakon.', 'Parlament uchwalił nową ustawę.'],
  ['soba', 'pokój (pomieszczenie)', 'sobą', '–', 'Imate prosto sobo?', 'Czy macie wolny pokój?'],
  ['mapa', 'teczka (na dokumenty)', 'mapa', 'zemljevid', 'Dokumenti so v mapi.', 'Dokumenty są w teczce.'],
  ['jama', 'jaskinia', 'jama (dół)', 'luknja; jarek', 'Postojnska jama je slavna.', 'Jaskinia Postojna jest słynna.'],
  ['stolica', 'krzesełko; tron', 'stolica (miasto)', 'glavno mesto', 'Otrok sedi na stolici.', 'Dziecko siedzi na krzesełku.']
];

/* ---------- Pary minimalne (słuchanie) ---------- */
UA.PAIRS = [
  { id: 'sz', name: 's czy š? z czy ž?', items: [
    ['sok', 'sok', 'šok', 'szok'], ['kos', 'kawałek; kos (ptak)', 'koš', 'kosz'], ['pes', 'pies', 'peš', 'pieszo'],
    ['koza', 'koza', 'koža', 'skóra'], ['zelo', 'bardzo', 'želo', 'żądło'], ['sin', 'syn', 'šin', 'szyn (dop. lm.)']
  ]},
  { id: 'cc', name: 'c czy č?', items: [
    ['car', 'car', 'čar', 'czar, urok'], ['ceh', 'cech', 'Čeh', 'Czech'], ['cel', 'cały', 'čel', 'czół (dop. lm.)']
  ]}
];

/* ---------- Zasady wymowy ---------- */
UA.RULES = [
  { t: 'Prawie jak się pisze', b: 'Słoweńska pisownia jest fonetyczna – każda litera to (prawie zawsze) jeden dźwięk. č = cz, š = sz, ž = ż, h = ch, v = w (przed samogłoską). Nie ma dwuznaków typu „rz”, „ch”, „sz”.', ex: ['čaj', 'šola', 'žena', 'hvala', 'voda'] },
  { t: 'i nie zmiękcza!', b: 'Najczęstszy błąd Polaków: czytanie „si, ni, ci, zi” jak „śi, ńi, ći, źi”. W słoweńskim spółgłoska przed i zostaje twarda: sin to „sin”, nič to „nicz”, cilj to „cil”.', ex: ['sin', 'nič', 'cilj', 'zima', 'sir'] },
  { t: 'l i v jak polskie ł', b: 'Na końcu sylaby (zwłaszcza w imiesłowach na -l) l brzmi jak polskie ł [u̯]: bil, delal, videl. Tak samo v przed spółgłoską i na końcu: nov [nɔu̯], vsak, avto [ˈau̯tɔ]. To ten sam dźwięk co polskie „ł” w „był”.', ex: ['bil', 'delal', 'nov', 'avto', 'pravda'] },
  { t: 'Nieme e (polglasnik)', b: 'W wielu słowach e wymawia się jak krótkie, niewyraźne „y/ə” – tzw. polglasnik. Zwykle tam, gdzie po polsku też jest ruchome e: pes [pəs] – psa, dober – dobra, teden – tedna. Także w sem [səm].', ex: ['pes', 'sem', 'teden', 'dober', 'majhen'] },
  { t: 'r tworzy sylabę', b: 'Gdy r stoi między spółgłoskami, sam jest samogłoską (jak w czeskim „krk”). Przed nim słychać lekkie ə: trg [tərk], prst, vrh, črn, smrt. Nie wstawiaj pełnego „y” ani „e”.', ex: ['trg', 'vrh', 'črn', 'prst', 'grlo'] },
  { t: 'Brak nosówek i „rz”', b: 'Polskie ą, ę to w słoweńskim o lub e (ręka → roka, pięć → pet, mąż → mož), a polskie rz to r lub ž (rzeka → reka, morze → morje). Ta odpowiedniość pomaga zgadywać słowa!', ex: ['roka', 'pet', 'mož', 'reka', 'zob'] },
  { t: 'Ubezdźwięcznienie na końcu – jak po polsku', b: 'Dźwięczne spółgłoski na końcu wyrazu brzmią bezdźwięcznie: grad [grat], kruh, zob [zɔp], mož [mɔʃ]. Polak robi to automatycznie – i dobrze.', ex: ['grad', 'zob', 'mož', 'dež'] },
  { t: 'Akcent jest ruchomy', b: 'Inaczej niż w polskim (przedostatnia sylaba) akcent słoweński może paść na każdą sylabę i trzeba go zapamiętać ze słuchu: ˈmesto, voˈda, ˈjezero, ponedeljek. Akcentowana samogłoska bywa długa. Słuchaj nagrań i powtarzaj.', ex: ['voda', 'jezero', 'Ljubljana', 'ponedeljek'] },
  { t: 'lj i nj', b: 'lj to miękkie l, nj – miękkie n (jak ń). Na końcu wyrazu i przed spółgłoską nj czyta się często jak n + j: konj [kɔːnj]. Wiele osób wymawia dziś lj jak zwykłe l.', ex: ['ljudje', 'Ljubljana', 'konj', 'nedelja'] },
  { t: 'Głos w aplikacji', b: 'Aplikacja używa syntezy mowy urządzenia. Głosy słoweńskie (sl-SI) są w Edge i Chrome na Windows oraz na części telefonów. Jeśli go brak, użyje głosu chorwackiego jako zastępczego – brzmi podobnie, ale akcent bywa inny. Wzorem niech będą nagrania z radia RTV Slovenija.', ex: ['Dober dan!', 'Hvala lepa.'] }
];

/* ---------- Dialogi ---------- */
UA.DIALOGS = [
  { id: 'spoznavanje', unit: 'a1_jaz', t: 'Poznajmy się', ua: 'Spoznavanje', roles: ['Maja', 'Marcin'], lines: [
    [0, 'Živjo! Jaz sem Maja. Kako ti je ime?', 'Cześć! Jestem Maja. Jak masz na imię?'],
    [1, 'Živjo! Ime mi je Marcin. Me veseli.', 'Cześć! Mam na imię Marcin. Miło mi.'],
    [0, 'Od kod si?', 'Skąd jesteś?'],
    [1, 'Iz Poljske, iz Krakova. In ti?', 'Z Polski, z Krakowa. A ty?'],
    [0, 'Jaz sem iz Ljubljane. Govoriš slovensko?', 'Jestem z Lublany. Mówisz po słoweńsku?'],
    [1, 'Malo. Učim se slovensko.', 'Trochę. Uczę się słoweńskiego.'],
    [0, 'Super! Dobrodošel v Sloveniji!', 'Super! Witaj w Słowenii!']
  ]},
  { id: 'kavarna', unit: 'a1_kava', t: 'W kawiarni', ua: 'V kavarni', roles: ['Natakar', 'Gost'], lines: [
    [0, 'Dober dan! Kaj želite?', 'Dzień dobry! Co podać?'],
    [1, 'Dober dan. Eno kavo z mlekom, prosim.', 'Dzień dobry. Jedną kawę z mlekiem, proszę.'],
    [0, 'Veliko ali malo?', 'Dużą czy małą?'],
    [1, 'Malo. In kozarec vode, prosim.', 'Małą. I szklankę wody, proszę.'],
    [0, 'Še kaj?', 'Coś jeszcze?'],
    [1, 'Ne, hvala. To je vse.', 'Nie, dziękuję. To wszystko.'],
    [1, 'Račun, prosim!', 'Rachunek, proszę!'],
    [0, 'Dva evra petdeset, prosim.', 'Dwa euro pięćdziesiąt, proszę.']
  ]},
  { id: 'trznica', unit: 'a1_stevila', t: 'Na targu', ua: 'Na tržnici', roles: ['Prodajalka', 'Kupec'], lines: [
    [0, 'Dober dan! Izvolite?', 'Dzień dobry! Słucham pana?'],
    [1, 'Dober dan. Koliko stanejo jabolka?', 'Dzień dobry. Ile kosztują jabłka?'],
    [0, 'Dva evra kilogram.', 'Dwa euro za kilogram.'],
    [1, 'Dobro. En kilogram, prosim. In pol kilograma sira.', 'Dobrze. Kilogram, proszę. I pół kilograma sera.'],
    [0, 'Izvolite. To je skupaj osem evrov.', 'Proszę. Razem osiem euro.'],
    [1, 'Lahko plačam s kartico?', 'Mogę zapłacić kartą?'],
    [0, 'Žal ne, samo z gotovino.', 'Niestety nie, tylko gotówką.'],
    [1, 'Ni problema. Izvolite deset evrov.', 'Nie ma problemu. Proszę, dziesięć euro.']
  ]},
  { id: 'vikend', unit: 'a1_preteklik', t: 'Jak minął weekend?', ua: 'Kako je bilo za vikend?', roles: ['Tina', 'Marcin'], lines: [
    [0, 'Živjo! Kako je bilo za vikend?', 'Cześć! Jak było w weekend?'],
    [1, 'Odlično! V soboto sem bil na Bledu.', 'Świetnie! W sobotę byłem na Bledzie.'],
    [0, 'Res? Si šel z vlakom?', 'Naprawdę? Pojechałeś pociągiem?'],
    [1, 'Ne, z avtobusom. Vlak je bil predrag.', 'Nie, autobusem. Pociąg był za drogi.'],
    [0, 'Si jedel kremno rezino?', 'Jadłeś kremówkę?'],
    [1, 'Seveda! Bila je zelo dobra. In ti?', 'Oczywiście! Była bardzo dobra. A ty?'],
    [0, 'Jaz sem bila doma in sem brala knjigo.', 'Ja byłam w domu i czytałam książkę.']
  ]},
  { id: 'pot', unit: 'a2_mesto', t: 'Pytanie o drogę', ua: 'Kje je …?', roles: ['Turist', 'Domačinka'], lines: [
    [0, 'Oprostite, kje je Prešernov trg?', 'Przepraszam, gdzie jest plac Prešerena?'],
    [1, 'Pojdite naravnost do mostu.', 'Proszę iść prosto do mostu.'],
    [1, 'Potem zavijte levo in pojdite čez Tromostovje.', 'Potem proszę skręcić w lewo i przejść przez Potrójny Most.'],
    [0, 'Je daleč?', 'Czy to daleko?'],
    [1, 'Ne, samo pet minut peš.', 'Nie, tylko pięć minut pieszo.'],
    [0, 'Hvala lepa!', 'Dziękuję bardzo!'],
    [1, 'Ni za kaj. Lep dan!', 'Nie ma za co. Miłego dnia!']
  ]},
  { id: 'zdravnik', unit: 'a2_zdravje', t: 'U lekarza', ua: 'Pri zdravniku', roles: ['Zdravnica', 'Pacient'], lines: [
    [0, 'Dober dan. Kaj vas boli?', 'Dzień dobry. Co pana boli?'],
    [1, 'Boli me glava in grlo.', 'Boli mnie głowa i gardło.'],
    [0, 'Imate vročino?', 'Ma pan gorączkę?'],
    [1, 'Ja, od včeraj imam vročino.', 'Tak, od wczoraj mam gorączkę.'],
    [0, 'Prehlajeni ste. Vzemite to zdravilo trikrat na dan.', 'Jest pan przeziębiony. Proszę brać ten lek trzy razy dziennie.'],
    [1, 'Kje ga lahko kupim?', 'Gdzie mogę go kupić?'],
    [0, 'V lekarni. In ostanite nekaj dni doma.', 'W aptece. I proszę zostać kilka dni w domu.']
  ]},
  { id: 'nacrti', unit: 'a2_prihodnjik', t: 'Plany na wakacje', ua: 'Načrti za počitnice', roles: ['Luka', 'Ana'], lines: [
    [0, 'Kaj boš delala poleti?', 'Co będziesz robić latem?'],
    [1, 'Julija bom šla na morje, v Piran.', 'W lipcu pojadę nad morze, do Piranu.'],
    [0, 'Lepo! Boš šla sama?', 'Fajnie! Pojedziesz sama?'],
    [1, 'Ne, s sestro. Midve imava rezervacijo za en teden.', 'Nie, z siostrą. Mamy (my dwie) rezerwację na tydzień.'],
    [0, 'Jaz bom šel v gore. Mogoče bom šel na Triglav.', 'Ja pojadę w góry. Może wejdę na Triglaw.'],
    [1, 'Upam, da bo lepo vreme!', 'Mam nadzieję, że będzie ładna pogoda!']
  ]},
  { id: 'hotel', unit: 'tr_hotel', t: 'W hotelu', ua: 'V hotelu', roles: ['Receptor', 'Gost'], lines: [
    [1, 'Dober večer. Imam rezervacijo na ime Nowak.', 'Dobry wieczór. Mam rezerwację na nazwisko Nowak.'],
    [0, 'Dober večer. Trenutek … Ja, dvoposteljna soba za dve noči.', 'Dobry wieczór. Chwileczkę… Tak, pokój dwuosobowy na dwie noce.'],
    [1, 'Je zajtrk vključen?', 'Czy śniadanie jest wliczone?'],
    [0, 'Ja, zajtrk je od sedmih do desetih.', 'Tak, śniadanie jest od siódmej do dziesiątej.'],
    [0, 'Turistična taksa je dva evra na noč.', 'Opłata turystyczna wynosi dwa euro za noc.'],
    [1, 'V redu. Kje lahko parkiram?', 'W porządku. Gdzie mogę zaparkować?'],
    [0, 'Parkirišče je za hotelom. Izvolite ključ, soba 204.', 'Parking jest za hotelem. Proszę, klucz, pokój 204.']
  ]},
  { id: 'gostilna', unit: 'tr_gostilna', t: 'W gostilnie', ua: 'V gostilni', roles: ['Natakarica', 'Gost'], lines: [
    [0, 'Dober dan! Izvolite jedilni list.', 'Dzień dobry! Proszę, oto karta.'],
    [1, 'Hvala. Kaj priporočate?', 'Dziękuję. Co pani poleca?'],
    [0, 'Danes imamo joto in kranjsko klobaso.', 'Dziś mamy jotę i kiełbasę kraińską.'],
    [1, 'Za predjed bom joto, potem klobaso s kislim zeljem.', 'Na przystawkę wezmę jotę, potem kiełbasę z kiszoną kapustą.'],
    [0, 'Kaj boste pili?', 'Co będzie pan pił?'],
    [1, 'Kozarec rdečega vina, prosim.', 'Kieliszek czerwonego wina, proszę.'],
    [0, 'Dober tek!', 'Smacznego!'],
    [1, 'Hvala. Na zdravje!', 'Dziękuję. Na zdrowie!']
  ]}
];

/* ---------- Wskazówki do lekcji ---------- */
UA.TIPS = {
  a1_zdravo: ['Słoweńcy witają się często <b>Zdravo!</b> lub <b>Živjo!</b> także na pożegnanie. W sklepie i urzędzie – <b>Dober dan</b>.', 'Na „ti” mówi się szybko między młodszymi, ale do starszych i obcych zacznij od <b>vi</b>.'],
  a1_jaz: ['Imię podajesz zwrotem <b>Ime mi je …</b> (dosł. „imię mi jest”) albo po prostu <b>Sem …</b>', '„Me veseli” = miło mi (dosł. „cieszy mnie”).'],
  a1_kava: ['W Słowenii kawa to zwykle mocne espresso. „Bela kava” = kawa z mlekiem (latte), „kava z mlekom” – espresso z odrobiną mleka.', 'Do kawy często dostaniesz szklankę wody za darmo.'],
  a1_stevila: ['W Słowenii płaci się w euro (od 2007 r. – jako pierwszy kraj byłej Jugosławii i dawnego bloku wschodniego).', 'Na targu często słyszysz <b>Izvolite!</b> – „proszę (bardzo)” przy podawaniu czegoś lub „słucham?”.'],
  a1_druzina: ['Dual nie jest „rzadkim zabytkiem” – Słoweńcy używają go codziennie: <i>Midva greva v kino. Imava dva otroka.</i>'],
  a1_kje: ['Lublana (Ljubljana) ma ok. 300 tys. mieszkańców. Centrum jest zamknięte dla aut – chodzi się pieszo lub jeździ rowerem.'],
  a1_preteklik: ['Na Bledzie spróbuj <b>kremna rezina</b> – kremówki, słynnej od lat 50.'],
  a1_cas: ['Godziny otwarcia: wiele sklepów działa w soboty krócej, a w niedzielę większość dużych sklepów jest zamknięta.'],
  a2_prihodnjik: ['Słowenia jest mała: z Lublany w Alpy jedzie się godzinę, nad morze – ok. 1,5 godziny.'],
  a2_hrana: ['Typowy rytm posiłków: lekki zajtrk, główny posiłek – kosilo (ok. 13–14), lekka večerja.'],
  a2_mesto: ['Wiele lublańskich budowli (mosty, targ, biblioteka) zaprojektował Jože Plečnik – jego dzieła są na liście UNESCO.'],
  a2_zdravje: ['Numer alarmowy: <b>112</b> (pogotowie, straż), policja: <b>113</b>. Turyści z UE potrzebują karty EKUZ.'],
  b1_slovenija: ['Słowenia: niepodległość 25.06.1991, w UE od 2004 r., w strefie euro od 2007 r.', 'Hymn to 7. zwrotka „Zdravljicy” Prešerena – toast za przyjaźń wszystkich narodów.'],
  tr_promet: ['Na autostradach obowiązuje elektroniczna winieta (<b>e-vinjeta</b>) – kup ją przed wjazdem, kary są wysokie.'],
  tr_narava: ['W górach ścieżki znaczy <b>Knafelčeva markacija</b> – białe kółko w czerwonej obwódce.', 'Pozdrowienie na szlaku: <b>Dober dan!</b> – mówi się je każdemu mijanemu turyście.']
};

/* ---------- Czasowniki ----------
   [bezokolicznik, polski, jaz, ti, on, midva, mi, vi, oni, imiesłów m., imiesłów ż., typ]
   typ: a = -am, i = -im, e = -em, n = nieregularny */
UA.VERBS = [
  ['biti', 'być', 'sem', 'si', 'je', 'sva', 'smo', 'ste', 'so', 'bil', 'bila', 'n'],
  ['imeti', 'mieć', 'imam', 'imaš', 'ima', 'imava', 'imamo', 'imate', 'imajo', 'imel', 'imela', 'a'],
  ['delati', 'pracować, robić', 'delam', 'delaš', 'dela', 'delava', 'delamo', 'delate', 'delajo', 'delal', 'delala', 'a'],
  ['govoriti', 'mówić', 'govorim', 'govoriš', 'govori', 'govoriva', 'govorimo', 'govorite', 'govorijo', 'govoril', 'govorila', 'i'],
  ['piti', 'pić', 'pijem', 'piješ', 'pije', 'pijeva', 'pijemo', 'pijete', 'pijejo', 'pil', 'pila', 'e'],
  ['jesti', 'jeść', 'jem', 'ješ', 'je', 'jeva', 'jemo', 'jeste', 'jedo', 'jedel', 'jedla', 'n'],
  ['iti', 'iść', 'grem', 'greš', 'gre', 'greva', 'gremo', 'greste', 'gredo', 'šel', 'šla', 'n'],
  ['priti', 'przyjść', 'pridem', 'prideš', 'pride', 'prideva', 'pridemo', 'pridete', 'pridejo', 'prišel', 'prišla', 'e'],
  ['vedeti', 'wiedzieć', 'vem', 'veš', 've', 'veva', 'vemo', 'veste', 'vedo', 'vedel', 'vedela', 'n'],
  ['dati', 'dać', 'dam', 'daš', 'da', 'dava', 'damo', 'daste', 'dajo', 'dal', 'dala', 'n'],
  ['hoteti', 'chcieć', 'hočem', 'hočeš', 'hoče', 'hočeva', 'hočemo', 'hočete', 'hočejo', 'hotel', 'hotela', 'e'],
  ['morati', 'musieć', 'moram', 'moraš', 'mora', 'morava', 'moramo', 'morate', 'morajo', 'moral', 'morala', 'a'],
  ['smeti', 'mieć pozwolenie', 'smem', 'smeš', 'sme', 'smeva', 'smemo', 'smete', 'smejo', 'smel', 'smela', 'e'],
  ['želeti', 'życzyć sobie', 'želim', 'želiš', 'želi', 'želiva', 'želimo', 'želite', 'želijo', 'želel', 'želela', 'i'],
  ['videti', 'widzieć', 'vidim', 'vidiš', 'vidi', 'vidiva', 'vidimo', 'vidite', 'vidijo', 'videl', 'videla', 'i'],
  ['stanovati', 'mieszkać', 'stanujem', 'stanuješ', 'stanuje', 'stanujeva', 'stanujemo', 'stanujete', 'stanujejo', 'stanoval', 'stanovala', 'e'],
  ['živeti', 'żyć, mieszkać', 'živim', 'živiš', 'živi', 'živiva', 'živimo', 'živite', 'živijo', 'živel', 'živela', 'i'],
  ['kupiti', 'kupić', 'kupim', 'kupiš', 'kupi', 'kupiva', 'kupimo', 'kupite', 'kupijo', 'kupil', 'kupila', 'i'],
  ['plačati', 'zapłacić', 'plačam', 'plačaš', 'plača', 'plačava', 'plačamo', 'plačate', 'plačajo', 'plačal', 'plačala', 'a'],
  ['brati', 'czytać', 'berem', 'bereš', 'bere', 'bereva', 'beremo', 'berete', 'berejo', 'bral', 'brala', 'e'],
  ['pisati', 'pisać', 'pišem', 'pišeš', 'piše', 'piševa', 'pišemo', 'pišete', 'pišejo', 'pisal', 'pisala', 'e'],
  ['spati', 'spać', 'spim', 'spiš', 'spi', 'spiva', 'spimo', 'spite', 'spijo', 'spal', 'spala', 'i'],
  ['razumeti', 'rozumieć', 'razumem', 'razumeš', 'razume', 'razumeva', 'razumemo', 'razumete', 'razumejo', 'razumel', 'razumela', 'e'],
  ['znati', 'umieć', 'znam', 'znaš', 'zna', 'znava', 'znamo', 'znate', 'znajo', 'znal', 'znala', 'a'],
  ['poznati', 'znać (kogoś)', 'poznam', 'poznaš', 'pozna', 'poznava', 'poznamo', 'poznate', 'poznajo', 'poznal', 'poznala', 'a'],
  ['iskati', 'szukać', 'iščem', 'iščeš', 'išče', 'iščeva', 'iščemo', 'iščete', 'iščejo', 'iskal', 'iskala', 'e'],
  ['čakati', 'czekać', 'čakam', 'čakaš', 'čaka', 'čakava', 'čakamo', 'čakate', 'čakajo', 'čakal', 'čakala', 'a'],
  ['potovati', 'podróżować', 'potujem', 'potuješ', 'potuje', 'potujeva', 'potujemo', 'potujete', 'potujejo', 'potoval', 'potovala', 'e'],
  ['reči', 'powiedzieć', 'rečem', 'rečeš', 'reče', 'rečeva', 'rečemo', 'rečete', 'rečejo', 'rekel', 'rekla', 'e'],
  ['vzeti', 'wziąć', 'vzamem', 'vzameš', 'vzame', 'vzameva', 'vzamemo', 'vzamete', 'vzamejo', 'vzel', 'vzela', 'e'],
  ['začeti', 'zacząć', 'začnem', 'začneš', 'začne', 'začneva', 'začnemo', 'začnete', 'začnejo', 'začel', 'začela', 'e'],
  ['odpreti', 'otworzyć', 'odprem', 'odpreš', 'odpre', 'odpreva', 'odpremo', 'odprete', 'odprejo', 'odprl', 'odprla', 'e'],
  ['najti', 'znaleźć', 'najdem', 'najdeš', 'najde', 'najdeva', 'najdemo', 'najdete', 'najdejo', 'našel', 'našla', 'e'],
  ['poslati', 'wysłać', 'pošljem', 'pošlješ', 'pošlje', 'pošljeva', 'pošljemo', 'pošljete', 'pošljejo', 'poslal', 'poslala', 'e'],
  ['misliti', 'myśleć', 'mislim', 'misliš', 'misli', 'misliva', 'mislimo', 'mislite', 'mislijo', 'mislil', 'mislila', 'i'],
  ['učiti se', 'uczyć się', 'učim se', 'učiš se', 'uči se', 'učiva se', 'učimo se', 'učite se', 'učijo se', 'učil se', 'učila se', 'i'],
  ['igrati', 'grać, bawić się', 'igram', 'igraš', 'igra', 'igrava', 'igramo', 'igrate', 'igrajo', 'igral', 'igrala', 'a'],
  ['voziti', 'jeździć, prowadzić', 'vozim', 'voziš', 'vozi', 'voziva', 'vozimo', 'vozite', 'vozijo', 'vozil', 'vozila', 'i'],
  ['peti', 'śpiewać', 'pojem', 'poješ', 'poje', 'pojeva', 'pojemo', 'pojete', 'pojejo', 'pel', 'pela', 'e'],
  ['nesti', 'nieść', 'nesem', 'neseš', 'nese', 'neseva', 'nesemo', 'nesete', 'nesejo', 'nesel', 'nesla', 'e'],
  ['sedeti', 'siedzieć', 'sedim', 'sediš', 'sedi', 'sediva', 'sedimo', 'sedite', 'sedijo', 'sedel', 'sedela', 'i'],
  ['vprašati', 'zapytać', 'vprašam', 'vprašaš', 'vpraša', 'vprašava', 'vprašamo', 'vprašate', 'vprašajo', 'vprašal', 'vprašala', 'a']
];

/* ---------- Czytanki ---------- */
UA.TEXTS = [
  { id: 't_a1', level: 'A1', t: 'Moja rodzina', ua: 'Moja družina',
    text: 'Ime mi je Ana. Sem iz Maribora, ampak zdaj živim v Ljubljani. Imam brata in dve sestri. Brat je star dvajset let in študira. Moji starši živijo v Mariboru. Oče dela v banki, mama je učiteljica. Ob nedeljah smo vsi skupaj doma in jemo kosilo.',
    pl: 'Mam na imię Ana. Jestem z Mariboru, ale teraz mieszkam w Lublanie. Mam brata i dwie siostry. Brat ma dwadzieścia lat i studiuje. Moi rodzice mieszkają w Mariborze. Ojciec pracuje w banku, mama jest nauczycielką. W niedziele wszyscy jesteśmy razem w domu i jemy obiad.',
    qs: [['Gdzie teraz mieszka Ana?', ['w Mariborze', 'w Lublanie', 'w Krakowie', 'w Piranie'], 1], ['Ile Ana ma sióstr?', ['jedną', 'dwie', 'trzy', 'żadnej'], 1], ['Gdzie pracuje ojciec?', ['w szkole', 'w banku', 'w sklepie', 'na poczcie'], 1]] },
  { id: 't_a2', level: 'A2', t: 'Wycieczka na Bled', ua: 'Izlet na Bled',
    text: 'Lani poleti sva s prijateljem šla na Bled. Iz Ljubljane sva se peljala z avtobusom, vožnja traja približno eno uro. Najprej sva šla okoli jezera, potem sva se s čolnom peljala na otok. Na otoku je majhna cerkev. Popoldne sva jedla kremno rezino. Zvečer je začelo deževati, zato sva šla domov z zadnjim avtobusom.',
    pl: 'Zeszłego lata pojechaliśmy z kolegą na Bled. Z Lublany jechaliśmy autobusem, jazda trwa około godziny. Najpierw obeszliśmy jezioro, potem popłynęliśmy łódką na wyspę. Na wyspie jest mały kościół. Po południu zjedliśmy kremówkę. Wieczorem zaczęło padać, więc wróciliśmy ostatnim autobusem.',
    qs: [['Czym pojechali na Bled?', ['pociągiem', 'samochodem', 'autobusem', 'rowerem'], 2], ['Co jest na wyspie?', ['zamek', 'mały kościół', 'hotel', 'restauracja'], 1], ['Dlaczego wrócili ostatnim autobusem?', ['byli zmęczeni', 'zaczęło padać', 'skończyły się pieniądze', 'zamknięto jezioro'], 1]] },
  { id: 't_b1', level: 'B1', t: 'Krótka historia Słowenii', ua: 'Kratka zgodovina Slovenije',
    text: 'Slovenci so stoletja živeli v habsburški monarhiji. Prva slovenska knjiga je izšla leta 1550, napisal jo je Primož Trubar. Po prvi svetovni vojni je Slovenija postala del Kraljevine Jugoslavije, po drugi svetovni vojni pa del socialistične Jugoslavije. Leta 1991 je Slovenija razglasila samostojnost. Leta 2004 je vstopila v Evropsko unijo, leta 2007 pa je uvedla evro.',
    pl: 'Słoweńcy przez stulecia żyli w monarchii habsburskiej. Pierwsza słoweńska książka ukazała się w 1550 roku, napisał ją Primož Trubar. Po pierwszej wojnie światowej Słowenia stała się częścią Królestwa Jugosławii, a po drugiej wojnie światowej – socjalistycznej Jugosławii. W 1991 roku Słowenia ogłosiła niepodległość. W 2004 roku weszła do Unii Europejskiej, a w 2007 roku wprowadziła euro.',
    qs: [['Kto napisał pierwszą słoweńską książkę?', ['France Prešeren', 'Primož Trubar', 'Jože Plečnik', 'Ivan Cankar'], 1], ['Kiedy Słowenia ogłosiła niepodległość?', ['1918', '1945', '1991', '2004'], 2], ['Co stało się w 2007 roku?', ['wejście do UE', 'wprowadzenie euro', 'wojna', 'pierwsza książka'], 1]] },
  { id: 't_tr', level: 'TR', t: 'W górach', ua: 'V gorah',
    text: 'Triglav je najvišja gora v Sloveniji. Visok je 2864 metrov. Na vrhu stoji majhen kovinski stolp, ki se imenuje Aljažev stolp. Pot na vrh je dolga in zahtevna, zato planinci običajno prenočijo v koči. Poleti so popoldne pogoste nevihte, zato je bolje iti na pot zgodaj zjutraj.',
    pl: 'Triglaw to najwyższa góra w Słowenii. Ma 2864 metry wysokości. Na szczycie stoi mała metalowa wieżyczka, która nazywa się wieżyczką Aljaža. Droga na szczyt jest długa i wymagająca, dlatego turyści zwykle nocują w schronisku. Latem po południu częste są burze, więc lepiej wyruszyć wcześnie rano.',
    qs: [['Ile metrów ma Triglaw?', ['2864', '1864', '3864', '2468'], 0], ['Gdzie nocują turyści?', ['w hotelu', 'w schronisku', 'w namiocie', 'w jaskini'], 1], ['Dlaczego lepiej wyjść rano?', ['jest chłodniej', 'po południu są burze', 'schronisko zamyka się wcześnie', 'autobusy jeżdżą rano'], 1]] }
];
