/* ============================================================
   SŁOWNICTWO A1 (słoweński)
   W(słoweński, część mowy, polski, formy, podobieństwo, przykład, przykład PL, objaśnienie)
   Część mowy: ч – rodzaj męski, ж – żeński, с – nijaki, мн – tylko l. mnoga,
   д – czasownik (formy: jaz, ti, on … oni; imiesłów na -l), п – przymiotnik (formy: ż., n.),
   пр – przysłówek, ф – zwrot, з – słowo funkcyjne.
   Podobieństwo do polskiego: t – przezroczyste, p – podobne, f – fałszywy przyjaciel, o – obce.
   W przykładzie słowo docelowe w {…} (ćwiczenia z luką).
   Objaśnienie (why): skąd się słowo wzięło, dlaczego tak się pisze / odmienia.
   ============================================================ */
var UA = window.UA || (window.UA = {});
UA.TOPICS = [];
UA.WORDS = [];
(function () {
  var cur, lvl;
  function T(id, name, level) { cur = id; lvl = level || 'A1'; UA.TOPICS.push({ id: id, name: name, level: lvl }); }
  function W(ua, pos, pl, forms, sim, ex, exPl, why) {
    UA.WORDS.push({ ua: ua, pos: pos, pl: pl, forms: forms || '', sim: sim, ex: ex || '', exPl: exPl || '', why: why || '', topic: cur });
  }
  UA._T = T; UA._W = W;

  /* ---------- 1. Pierwsze słowa ---------- */
  T('a1_zdravo', 'Pierwsze słowa i powitania');
  W('zdravo', 'ф', 'cześć (na powitanie i pożegnanie)', '', 'p', '{Zdravo}, Ana!', 'Cześć, Ano!', 'Od „zdrav” (zdrowy) – dosłownie „bądź zdrów”, jak nasze „zdrówko”. Neutralne „cześć” – można je powiedzieć także starszej osobie.');
  W('živjo', 'ф', 'cześć (między znajomymi)', '', 'p', '{Živjo}, kako si?', 'Cześć, jak się masz?', 'Od „živeti” (żyć) – „niech żyje!”. Najczęstsze „cześć” wśród znajomych, na powitanie i na pożegnanie. ž = polskie ż.');
  W('dober dan', 'ф', 'dzień dobry', '', 'p', '{Dober dan}, gospa Novak!', 'Dzień dobry, pani Novak!', 'Dosłownie „dobry dzień”. Słoweński zachował krótkie formy przymiotników: „dober” (por. staropolskie „dobr”, dzisiejsze „rad”, „wesół”). „dan” jest rodzaju męskiego, więc „dober”, nie „dobra”.');
  W('dobro jutro', 'ф', 'dzień dobry (rano)', '', 'f', '{Dobro jutro}! Si dobro spal?', 'Dzień dobry! Dobrze spałeś?', 'Pierwszy fałszywy przyjaciel: „jutro” po słoweńsku to RANEK. „Dobro jutro” = „dobry ranek”. Nasze „jutro” (następny dzień) to „jutri”. „jutro” jest nijakie, stąd „dobro”, nie „dober”.');
  W('dober večer', 'ф', 'dobry wieczór', '', 'p', '{Dober večer}, dobrodošli!', 'Dobry wieczór, witamy!', 'č = polskie cz. „večer” to to samo prasłowiańskie słowo co nasz „wieczór” – w słoweńskim bez „ie” i „ó”.');
  W('lahko noč', 'ф', 'dobranoc', '', 'p', '{Lahko noč} in lepe sanje!', 'Dobranoc i kolorowych snów!', 'Dosłownie „lekka noc” (lahek = lekki, por. pol. „lekki” z dawnego *lьgъkъ). „noč” jest rodzaju żeńskiego, choć kończy się spółgłoską – jak polska „noc”. h czytamy jak polskie ch.');
  W('nasvidenje', 'ф', 'do widzenia', '', 'p', '{Nasvidenje} in hvala!', 'Do widzenia i dziękuję!', 'Zrost „na svidenje” – „do zobaczenia” (svideti se = zobaczyć się). Pisze się razem, jedno słowo.');
  W('adijo', 'ф', 'pa, na razie', '', 'p', '{Adijo}, se vidimo jutri!', 'Pa, do zobaczenia jutro!', 'Z romańskiego „a Dio” (z Bogiem), jak polskie „adieu”. Bardzo popularne pożegnanie, zwłaszcza na zachodzie kraju, blisko Włoch.');
  W('hvala', 'з', 'dziękuję', 'hvala lepa – dziękuję bardzo', 'p', '{Hvala} za pomoč!', 'Dziękuję za pomoc!', 'Ten sam rdzeń co polska „chwała” – dawniej „chwalę (cię)”. h = polskie ch, v przed samogłoską = polskie w: [ˈxʋaːla]. „Hvala lepa” = dosłownie „piękne dzięki”.');
  W('prosim', 'з', 'proszę; słucham?; nie ma za co', '', 't', 'Kavo, {prosim}.', 'Kawę, proszę.', 'To po prostu 1. osoba od „prositi” – „proszę”. Służy też jako „nie ma za co” (Hvala! – Prosim.) i „słucham?”, gdy czegoś nie dosłyszałeś albo odbierasz telefon.');
  W('ja', 'з', 'tak', 'formalnie też: da', 'f', '{Ja}, to je res.', 'Tak, to prawda.', 'Z niemieckiego „ja”. Uwaga: to NIE jest zaimek „ja” – ten po słoweńsku brzmi „jaz”. Formalniej mówi się czasem „da”.');
  W('ne', 'з', 'nie', '', 'p', '{Ne}, hvala.', 'Nie, dziękuję.', 'Jak polskie „nie”, tylko krócej. Uwaga: „nie jest / nie ma” to osobne słowo „ni” (lekcja 4).');
  W('oprostite', 'ф', 'przepraszam (formalnie)', 'do kolegi: oprosti', 'o', '{Oprostite}, kje je postaja?', 'Przepraszam, gdzie jest przystanek?', 'Od „oprostiti” – wybaczyć (por. staropolskie „prościć”, „odpuścić”). Końcówka -ite to forma na „vi” (do obcej osoby lub do kilku osób); do kolegi mówisz „oprosti”.');
  W('dobrodošli', 'ф', 'witamy!', 'do jednej osoby: dobrodošel / dobrodošla', 'p', '{Dobrodošli} v Ljubljani!', 'Witamy w Lublanie!', 'dobro + došli (przybyli) – „dobrze, że przyszliście”. Na każdej granicy zobaczysz: Dobrodošli v Sloveniji!');

  /* ---------- 2. biti ---------- */
  T('a1_jaz', 'Ja, ty, on: czasownik biti');
  W('jaz', 'з', 'ja', '', 'p', '{Jaz} sem Marcin, ti si Ana.', 'Ja jestem Marcin, ty jesteś Ana.', 'Zaimek „ja”. Jak po polsku zwykle go pomijamy, bo osobę pokazuje czasownik: „Sem Marcin” = „Jestem Marcin”. „Jaz” dodajemy dla podkreślenia albo kontrastu.');
  W('ti', 'з', 'ty', '', 't', 'Kdo si {ti}?', 'Kim ty jesteś?', 'Jak po polsku. Na „ti” mówią do siebie znajomi, rodzina, młodzi ludzie.');
  W('on', 'з', 'on', 'ona – ona, ono – ono', 't', '{On} je moj brat.', 'On jest moim bratem.', 'Identycznie jak po polsku: on, ona, ono. Zauważ: po słoweńsku „On je moj brat” – w mianowniku, nie w narzędniku jak po polsku („bratem”).');
  W('ona', 'з', 'ona', '', 't', '{Ona} je iz Maribora.', 'Ona jest z Mariboru.', 'Jak po polsku. „iz Maribora” – po „iz” dopełniacz, dokładnie jak nasze „z Mariboru”.');
  W('mi', 'з', 'my', 'uwaga: „mi” to też celownik „mi” (= mnie)', 't', '{Mi} smo iz Poljske.', 'My jesteśmy z Polski.', 'Uwaga na dwuznaczność: „mi” = my, ale też „mi” = mi (komuś), jak po polsku: „Daj mi”. Kontekst zawsze rozstrzyga.');
  W('vi', 'з', 'wy; Pan / Pani (grzecznie)', '', 'p', 'Od kod ste {vi}?', 'Skąd pan(i) jest?', 'Do obcych Słoweńcy mówią na „vi” – jak Francuzi „vous”, a nie przez „pan/pani” w 3. osobie jak my. „Ste vi gospod Novak?” = „Czy pan jest panem Novakiem?”.');
  W('oni', 'з', 'oni', 'one – one (same kobiety)', 't', '{Oni} so v službi.', 'Oni są w pracy.', 'Jak po polsku: oni (grupa mieszana lub mężczyźni), one (same kobiety). „v službi” – w pracy (służba = posada).');
  W('biti', 'д', 'być', 'sem, si, je, sva, smo, ste, so; bil, bila', 't', 'Jaz {sem} iz Poljske.', 'Jestem z Polski.', 'Formy „sem, si” to te same stare słowa, które w polszczyźnie przetrwały w końcówkach czasu przeszłego: był-em, był-eś (dawniej: był jeśm, był jeś). Słoweński zachował je jako osobne słówka.');
  W('Poljak', 'ч', 'Polak', 'Polka: Poljakinja; poljski – polski', 'p', 'Jaz sem {Poljak}.', 'Jestem Polakiem.', 'lj czytamy jak miękkie l (dawne polskie „l” przed „a” też było miękkie). Zauważ mianownik: „sem Poljak”, nie „Poljakom”.');
  W('Slovenec', 'ч', 'Słoweniec', 'Słowenka: Slovenka', 'p', 'Tomaž je {Slovenec}.', 'Tomasz jest Słoweńcem.', '-ec to typowa końcówka mieszkańca (Slovenec, Kranjec, Korošec). W odmianie „e” znika: Slovenca, Slovencu – tzw. ruchome e, jak w polskim „pies → psa”.');
  W('Slovenija', 'ж', 'Słowenia', 'v Sloveniji – w Słowenii', 't', 'Živim v {Sloveniji}.', 'Mieszkam w Słowenii.', 'Kraj: Slovenija, język: slovenščina, mieszkaniec: Slovenec, przymiotnik: slovenski. Ciekawostka: Słoweńcy nazywają swój język tak, jak Słowacy swój (slovenčina) – łatwo pomylić!');
  W('Poljska', 'ж', 'Polska', 'na Poljskem – w Polsce; iz Poljske – z Polski', 't', 'Prihajam iz {Poljske}.', 'Pochodzę z Polski.', 'To przymiotnik w roli nazwy (dawniej: Poljska dežela – polska kraina). Stąd dziwne „w Polsce” = „na Poljskem” (miejscownik przymiotnika). „Z Polski” = „iz Poljske”.');
  W('iz', 'з', 'z (skąd?)', '+ dopełniacz', 'p', 'Sem {iz} Krakova.', 'Jestem z Krakowa.', 'Odpowiada polskiemu „z” w znaczeniu „skąd”: iz Poljske, iz Krakova. Po „iz” – dopełniacz, jak po polsku. (Polskie „z” = „razem z” to po słoweńsku „z / s” – inne słowo, lekcja 16).');
  W('od kod', 'ф', 'skąd?', '', 'o', '{Od kod} si?', 'Skąd jesteś?', 'Dosłownie „od gdzie”: „kod” to dawne słowo „gdzie” (por. pol. „skąd”, „dokąd”, „kędy”). Odpowiedź: Sem iz …');
  W('kako', 'з', 'jak?', '', 'p', '{Kako} si?', 'Jak się masz?', 'Por. polskie „jako” i rosyjskie „kak”. „Kako si?” – dosłownie „jak jesteś?” – to zwykłe „jak się masz?”. Grzecznie: Kako ste?');
  W('dobro', 'пр', 'dobrze', '', 't', '{Dobro}, hvala. In ti?', 'Dobrze, dzięki. A ty?', 'Przysłówek na -o od „dober”. Typowa odpowiedź na „Kako si?”. „In ti?” = „A ty?” (in = i).');
  W('in', 'з', 'i, a', '', 'o', 'Ana {in} Marko sta brata.', 'Ana i Marko są rodzeństwem.', '„in” = i (spójnik). W pytaniu zwrotnym „In ti?” = „A ty?”. Uwaga: „sta” to liczba podwójna („oni dwoje są”) – o niej w lekcji 8.');

  /* ---------- 3. rodzaj ---------- */
  T('a1_rod', 'Rodzaj: ta, ta, to');
  W('hiša', 'ж', 'dom (budynek)', '', 'o', 'To je moja {hiša}.', 'To jest mój dom.', 'Stare zapożyczenie z germańskiego (por. niem. Haus). Kończy się na -a → rodzaj żeński: ta hiša, moja hiša. „Dom” w sensie „ognisko domowe” to „dom”, a „do domu” = domov.');
  W('stanovanje', 'с', 'mieszkanie', '', 'p', 'Naše {stanovanje} je majhno.', 'Nasze mieszkanie jest małe.', 'Końcówka -nje → rodzaj nijaki, dokładnie jak polskie -nie (mieszkanie, pytanie). Od „stanovati” – mieszkać.');
  W('soba', 'ж', 'pokój (pomieszczenie)', '', 'f', 'Ta {soba} je velika.', 'Ten pokój jest duży.', 'To nie „sobą”! soba = pokój. Polskie „pokój” jest męskie, słoweńskie „soba” – żeńskie (końcówka -a), stąd „ta soba je velikA”.');
  W('miza', 'ж', 'stół', '', 'f', 'Knjiga je na {mizi}.', 'Książka jest na stole.', 'Fałszywy przyjaciel: to nie „misa”! Z łacińskiego „mensa” (stół). Słoweńskie „stol” to… krzesło. „na mizi” – miejscownik (lekcja 10).');
  W('stol', 'ч', 'krzesło', '', 'f', 'Ta {stol} je prost.', 'To krzesło jest wolne.', 'Pułapka: stol = krzesło, a stół = miza. Kończy się spółgłoską → rodzaj męski. „prost” = wolny (nie: prosty!).');
  W('okno', 'с', 'okno', '', 't', 'Odpri {okno}, prosim.', 'Otwórz okno, proszę.', 'Identyczne jak po polsku, także rodzaj: -o → nijaki. „Odpri” – otwórz (tryb rozkazujący, lekcja 18).');
  W('vrata', 'мн', 'drzwi', '', 'p', '{Vrata} so zaprta.', 'Drzwi są zamknięte.', 'Tylko liczba mnoga – jak nasze „drzwi” i „wrota” (to samo słowo!). Dlatego czasownik w l. mnogiej: vrata SO, i przymiotnik zaprtA (nijaki lm.).');
  W('knjiga', 'ж', 'książka', '', 'p', 'To je dobra {knjiga}.', 'To dobra książka.', 'Por. polskie „księga” – oba od prasłowiańskiego *kъniga. -a → rodzaj żeński, więc „dobrA knjiga”.');
  W('avto', 'ч', 'samochód', 'v avtu – w samochodzie', 't', 'To je moj nov {avto}.', 'To jest mój nowy samochód.', 'Wyjątek! Kończy się na -o, ale jest rodzaju MĘSKIEGO (zapożyczenie – liczy się znaczenie „wóz”). Dlatego: moj avto, nov avto, ta avto.');
  W('telefon', 'ч', 'telefon', '', 't', 'Kje je moj {telefon}?', 'Gdzie jest mój telefon?', 'Słowo międzynarodowe. Spółgłoska na końcu → rodzaj męski, jak po polsku.');
  W('mesto', 'с', 'miasto', 'glavno mesto – stolica', 'p', 'Ljubljana je lepo {mesto}.', 'Lublana to piękne miasto.', 'Polskie „ia” odpowiada tu słoweńskiemu „e” (dawne jać: miasto – mesto, wiara – vera, biały – bel). -o → nijaki: lepO mesto. Uwaga: „mesto” to też „miejsce”.');
  W('noč', 'ж', 'noc', '', 't', '{Noč} je tiha.', 'Noc jest cicha.', 'Wyjątek z grupy żeńskich na spółgłoskę – tak jak po polsku: noč (noc), stvar (rzecz), sol (sól), pomlad (wiosna), jesen (jesień), pomoč (pomoc).');
  W('ta', 'з', 'ten / ta (wskazujący)', 'm. ta, ż. ta, n. to; lm. ti, te, ta', 'p', '{Ta} miza je nova.', 'Ten stół jest nowy.', 'Zapamiętaj: męski i żeński brzmią tak samo – „ta stol”, „ta miza” – a nijaki „to okno”. Rodzaj rozpoznasz więc po przymiotniku: ta stol je nov, ta miza je nova, to okno je novo.');
  W('to je', 'ф', 'to jest', 'to so – to są', 't', '{To je} moj prijatelj.', 'To jest mój przyjaciel.', 'Jak po polsku. Przy przedstawianiu „to” się nie odmienia: To je Ana. To so moji starši (to są moi rodzice).');
  W('kaj', 'з', 'co?', '', 'f', '{Kaj} je to?', 'Co to jest?', 'kaj = co. Uwaga dla Ślązaków: po śląsku „kaj” = gdzie! Po słoweńsku „gdzie” to „kje”.');
  W('kdo', 'з', 'kto?', '', 'p', '{Kdo} je to?', 'Kto to jest?', 'Jak czeskie „kdo” i polskie „kto” – to samo słowo z przestawionym d/t.');

  /* ---------- 4. pytania i przeczenie ---------- */
  T('a1_ne', 'Pytania i przeczenie');
  W('ali', 'з', 'czy (w pytaniu)', '', 'o', '{Ali} govoriš slovensko?', 'Czy mówisz po słoweńsku?', 'Pytanie „tak/nie” zaczynamy od „ali” – dokładnie jak polskie „czy”. W mowie często się je opuszcza i zostaje sama intonacja: Govoriš slovensko?');
  W('kje', 'з', 'gdzie?', '', 'p', '{Kje} je postaja?', 'Gdzie jest przystanek?', 'kje ≈ polskie „gdzie” (oba od *kъde). Odpowiadamy miejscownikiem: v Ljubljani, na pošti.');
  W('kam', 'з', 'dokąd?', '', 'p', '{Kam} greš?', 'Dokąd idziesz?', 'Słoweński odróżnia „gdzie” (kje) i „dokąd” (kam) – tak jak my. Po „kam” stoi biernik: v Ljubljano, na pošto.');
  W('zakaj', 'з', 'dlaczego?', 'odpowiedź: ker … (bo …)', 'o', '{Zakaj} si žalosten?', 'Dlaczego jesteś smutny?', 'za + kaj = „za co” → dlaczego. Odpowiedź zaczyna się od „ker” (bo, ponieważ).');
  W('kdaj', 'з', 'kiedy?', '', 'p', '{Kdaj} je koncert?', 'Kiedy jest koncert?', 'Pytanie o czas. Uwaga: w zdaniu złożonym „kiedy” to „ko” (Ko pridem … – Kiedy przyjdę …), a „kdaj” tylko w pytaniu.');
  W('koliko', 'з', 'ile?', '', 'p', '{Koliko} je ura?', 'Która godzina?', '„Koliko je ura?” – dosłownie „ile jest godzina?” – tak pytamy o czas. Por. polskie „ile” i „kilka”.');
  W('ni', 'з', 'nie jest; nie ma', 'przeczenie od „je”', 'p', 'Danes ga {ni} doma.', 'Dziś nie ma go w domu.', '„je” (jest) w przeczeniu zmienia się w „ni”: To ni res. (To nieprawda.) Służy też jako „nie ma”: Ni časa. (Nie ma czasu – z dopełniaczem, jak po polsku.)');
  W('nisem', 'ф', 'nie jestem', 'nisem, nisi, ni, nisva, nismo, niste, niso', 'o', '{Nisem} utrujen.', 'Nie jestem zmęczony.', 'ne + sem zlewa się w jedno słowo: nisem, nisi, ni, nismo, niste, niso. Nigdy nie mów „ne sem”! To samo dzieje się z imam → nimam (nie mam) i hočem → nočem (nie chcę).');
  W('nič', 'з', 'nic', '', 't', '{Nič} ne razumem.', 'Nic nie rozumiem.', 'Jak po polsku: podwójne przeczenie jest poprawne i konieczne – nič NE razumem, nikoli NE pijem.');
  W('nikoli', 'пр', 'nigdy', '', 'p', '{Nikoli} ne pije kave.', 'Nigdy nie pije kawy.', 'ni + koli („kiedykolwiek”). Też z podwójnym przeczeniem. „kave” – dopełniacz po przeczeniu (jak polskie „kawy”).');
  W('tudi', 'з', 'też, także', 'tudi ne – też nie', 'o', '{Tudi} jaz sem iz Krakova.', 'Ja też jestem z Krakowa.', 'Stoi przed słowem, do którego się odnosi: Tudi jaz. (Ja też.) Przeczące „też nie” = tudi ne: Tudi jaz ne vem.');
  W('res', 'пр', 'naprawdę; prawda', 'Res? – Naprawdę?', 'o', 'Ali je to {res}?', 'Czy to prawda?', '„To je res” = to prawda; „Ni res!” = nieprawda!; samo „Res?” = naprawdę? Wygodne słówko do podtrzymania rozmowy.');
  W('utrujen', 'п', 'zmęczony', 'utrujena, utrujeno', 'p', 'Danes sem zelo {utrujen}.', 'Dziś jestem bardzo zmęczony.', 'Imiesłów od „utruditi” – por. polskie „utrudzony”. Kobieta powie: utrujenA sem.');
  W('zelo', 'пр', 'bardzo', '', 'o', 'To je {zelo} dobro.', 'To jest bardzo dobre.', 'Nie ma nic wspólnego z „zielem”! Stare słowiańskie „zělo” = bardzo (zachowało się też w języku cerkiewnym). Najczęstsze wzmocnienie: zelo lepo, zelo dobro.');
  W('doma', 'пр', 'w domu', 'domov – do domu', 'p', 'Danes sem {doma}.', 'Dziś jestem w domu.', 'Jak gwarowe polskie „doma” = w domu. Kierunek: domov (do domu): Grem domov.');

  /* ---------- 5. koniugacja ---------- */
  T('a1_glagoli', 'Czasowniki: -am, -im, -em');
  W('delati', 'д', 'pracować; robić', 'delam, delaš, dela … delajo; delal', 'p', 'Kje {delaš}?', 'Gdzie pracujesz?', 'Typ -AM (jak polskie „czytam, czytasz”). Por. „działać”. „Kaj delaš?” = Co robisz? Końcówki: -m, -š, -∅, -mo, -te, -jo.');
  W('govoriti', 'д', 'mówić', 'govorim, govoriš, govori … govorijo; govoril', 'p', 'Ali {govorite} angleško?', 'Czy mówi pan po angielsku?', 'Typ -IM (jak polskie „mówię, mówisz” – tylko z i). Por. „gwarzyć”, ros. „govorit’”. Języki to przysłówki bez „po”: govorim slovensko, angleško, nemško.');
  W('piti', 'д', 'pić', 'pijem, piješ, pije … pijejo; pil', 't', 'Kaj {piješ}?', 'Co pijesz?', 'Typ -EM. Wstawne j jak po polsku: pi-j-em (pi-j-ę).');
  W('stanovati', 'д', 'mieszkać', 'stanujem, stanuješ … stanujejo; stanoval', 'o', 'Kje {stanuješ}?', 'Gdzie mieszkasz?', 'Czasowniki na -ovati mają w czasie teraźniejszym -ujem: stanovati → stanujem, potovati → potujem (jak polskie „kupować → kupuję”).');
  W('živeti', 'д', 'żyć; mieszkać', 'živim, živiš … živijo; živel', 'p', '{Živim} v Krakovu.', 'Mieszkam w Krakowie.', 'Typ -IM. „Mieszkać w mieście” to najczęściej živeti v + miejscownik. Imiesłów: živel (żył), živela (żyła).');
  W('razumeti', 'д', 'rozumieć', 'razumem, razumeš … razumejo; razumel', 't', 'Oprostite, ne {razumem}.', 'Przepraszam, nie rozumiem.', 'Typ -EM. „Ne razumem” – jedno z najważniejszych zdań na start! Polskie „rozumiem” i słoweńskie „razumem” to to samo słowo (*orzum-).');
  W('znati', 'д', 'umieć', 'znam, znaš, zna … znajo; znal', 'p', '{Znaš} plavati?', 'Umiesz pływać?', 'Typ -AM. „znati” = umieć (znam plavati – umiem pływać). Znać kogoś lub coś = poznati.');
  W('učiti se', 'д', 'uczyć się', 'učim se, učiš se … učijo se; učil se', 'p', 'Slovensko se {učim}.', 'Uczę się słoweńskiego.', 'Typ -IM + „se” (= się). „se” lubi drugie miejsce w zdaniu: Slovensko SE učim. Język po „učiti se” to przysłówek: učim se slovensko.');
  W('imeti', 'д', 'mieć', 'imam, imaš, ima … imajo; imel', 'p', '{Imam} vprašanje.', 'Mam pytanie.', 'Typ -AM: imam, imaš, ima – prawie jak polskie „mam, masz, ma” (z dawnego *jьmamь). Przeczenie zrośnięte: nimam.');
  W('nimam', 'ф', 'nie mam', 'nimam, nimaš, nima … nimajo', 'o', '{Nimam} časa.', 'Nie mam czasu.', 'ne + imam → nimam (jak ne + sem → nisem). Po przeczeniu – dopełniacz, jak po polsku: nimam časa (nie mam czasu), nimam avta.');
  W('slovensko', 'пр', 'po słoweńsku', '', 'p', 'Govorim malo {slovensko}.', 'Mówię trochę po słoweńsku.', 'Przysłówek bez przyimka „po”: govorim slovensko, poljsko, angleško, nemško. Nazwa języka jako rzeczownik to „slovenščina”.');
  W('poljsko', 'пр', 'po polsku', '', 'p', 'Ali govoriš {poljsko}?', 'Czy mówisz po polsku?', 'Tak samo jak „slovensko”. Kto zna polski, łatwo zrozumie sporo słoweńskiego tekstu – ale mowa jest trudniejsza (akcent, skróty).');
  W('malo', 'пр', 'trochę; mało', '', 't', 'Imam {malo} časa.', 'Mam mało czasu.', 'To samo słowo co polskie „mało”, ale częściej znaczy „trochę”: malo slovensko (trochę po słoweńsku), malo počakaj (poczekaj chwilkę).');
  W('slovenščina', 'ж', 'język słoweński', '', 'p', '{Slovenščina} ima dvojino.', 'Słoweński ma liczbę podwójną.', '-ščina – końcówka nazw języków: slovenščina, poljščina, angleščina, nemščina. Por. nasze „polszczyzna”, „angielszczyzna” – ten sam przyrostek!');

  /* ---------- 6. kawiarnia + biernik ---------- */
  T('a1_kava', 'W kawiarni: biernik');
  W('kava', 'ж', 'kawa', 'biernik: kavo', 't', 'Eno {kavo}, prosim.', 'Jedną kawę, proszę.', 'W bierniku (kogo? co?) żeńskie -a zmienia się w -o: kava → kavo. To odpowiednik naszego -ę (kawę) – w słoweńskim nosówka zanikła i zostało „o”.');
  W('čaj', 'ч', 'herbata', '', 'p', 'Ali imate zeleni {čaj}?', 'Czy macie zieloną herbatę?', 'Rodzaj MĘSKI (ten čaj) – inaczej niż polska herbata. W bierniku bez zmian: en čaj, prosim. „zeleni čaj” – forma określona przymiotnika (konkretny rodzaj herbaty).');
  W('voda', 'ж', 'woda', '', 't', 'Kozarec {vode}, prosim.', 'Szklankę wody, proszę.', '„kozarec vode” – szklanka czego? wody: dopełniacz, dokładnie jak po polsku. Woda z kranu: voda iz pipe – w Słowenii jest zwykle dobra.');
  W('mleko', 'с', 'mleko', '', 't', '{Mleko} je v hladilniku.', 'Mleko jest w lodówce.', 'Polskie „mleko” i słoweńskie „mleko” – identyczne. Kawa z mlekiem: kava z mlekom (narzędnik, lekcja 16).');
  W('pivo', 'с', 'piwo', 'veliko / malo pivo – 0,5 / 0,3 l', 't', 'Eno {pivo}, prosim.', 'Jedno piwo, proszę.', 'Nijakie jak u nas: eno pivo (biernik nijakiego = mianownik). Popularne marki: Laško i Union.');
  W('vino', 'с', 'wino', 'belo / rdeče vino', 't', 'Rdeče {vino}, prosim.', 'Czerwone wino, proszę.', 'Słowenia ma świetne wina (Brda, Vipava, Štajerska). Przymiotnik nijaki: rdečE vino, belO vino.');
  W('sok', 'ч', 'sok', '', 't', 'Pomarančni {sok}, prosim.', 'Sok pomarańczowy, proszę.', 'Męski, w bierniku bez zmian. „pomarančni” – od „pomaranča” (pomarańcza).');
  W('kozarec', 'ч', 'szklanka; kieliszek', 'kozarca, kozarcu …', 'o', 'En {kozarec} vode, prosim.', 'Jedną szklankę wody, proszę.', 'Ruchome e: kozarec → kozarca (e znika w odmianie, jak polskie „pies → psa”). Szklanka i kieliszek to jedno słowo.');
  W('skodelica', 'ж', 'filiżanka', 'biernik: skodelico', 'o', 'Še eno {skodelico} čaja, prosim.', 'Jeszcze jedną filiżankę herbaty, proszę.', 'Zdrobnienie od „skodela” (miska). Biernik żeński -o: eno skodelico. „čaja” – dopełniacz (filiżanka czego?).');
  W('račun', 'ч', 'rachunek', '', 'p', '{Račun}, prosim!', 'Rachunek, proszę!', 'č = cz. Tak wołamy kelnera po rachunek. Napiwek (napitnina) w Słowenii jest mile widziany, ok. 5–10%.');
  W('natakar', 'ч', 'kelner', 'kelnerka: natakarica', 'o', '{Natakar}, prosim!', 'Proszę pana! (do kelnera)', 'Od „natakati” – nalewać (por. polskie „natoczyć”). Do kelnera zwykle mówi się po prostu „Prosim!”.');
  W('rad bi', 'ф', 'chciał(a)bym', 'kobieta: rada bi', 'p', '{Rad bi} kavo z mlekom.', 'Chciałbym kawę z mlekiem.', 'Dosłownie „rad bym” – grzeczna prośba. „bi” to cząstka trybu warunkowego, NIE odmienia się (lekcja 22). Kobieta mówi „rada bi”. Po nim: biernik (kavo) albo bezokolicznik (Rad bi plačal).');
  W('še', 'пр', 'jeszcze', '', 'p', '{Še} en kozarec, prosim.', 'Jeszcze jedną szklankę, proszę.', 'še = jeszcze (oba od *ješče). „Še eno!” = jeszcze jedno! „Še ne” = jeszcze nie.');
  W('sladkor', 'ч', 'cukier', 'brez sladkorja – bez cukru', 'p', 'Kavo brez {sladkorja}, prosim.', 'Kawę bez cukru, proszę.', 'Od „sladek” (słodki). Po „brez” – dopełniacz, jak po polsku: brez sladkorja, brez mleka.');
  W('en', 'з', 'jeden (r. męski)', 'ż. ena, n. eno; biernik ż.: eno', 'o', '{En} čaj in eno kavo, prosim.', 'Jedną herbatę i jedną kawę, proszę.', 'Liczebnik 1 zgadza się z rodzajem i przypadkiem: en čaj, ena kava → eno kavo (biernik!), eno pivo. Polskie „jeden” straciło w słoweńskim początkowe „je”.');

  /* ---------- 7. liczby ---------- */
  T('a1_stevila', 'Liczby i ceny');
  W('dva', 'з', 'dwa', 'ż. i n.: dve', 't', 'To stane {dva} evra.', 'To kosztuje dwa euro.', 'Dwie formy jak po polsku: dva (męski), dve (żeński i nijaki). Po nich rzeczownik w liczbie PODWÓJNEJ: dva evra, dve kavi – nie mnogiej!');
  W('tri', 'з', 'trzy', '', 't', '{Tri} kave, prosim.', 'Trzy kawy, proszę.', 'Od 3 do 4 – liczba mnoga w mianowniku: tri kave, štiri evri. Jak po polsku: trzy kawy.');
  W('štiri', 'з', 'cztery', '', 'p', 'Imamo {štiri} otroke.', 'Mamy czworo dzieci.', 'š = sz. Polskie „cz” w „cztery” odpowiada tu słoweńskiemu „š”. Liczebnika zbiorowego „czworo” słoweński nie ma – mówi po prostu „štiri otroke”.');
  W('pet', 'з', 'pięć', '', 'p', 'To stane {pet} evrov.', 'To kosztuje pięć euro.', 'Słoweński nie ma nosówek: pięć → pet, ręka → roka, mąż → mož. Od 5 w górę – dopełniacz liczby mnogiej, jak po polsku: pet evrov (pięć euro), pet ljudi.');
  W('šest', 'з', 'sześć', '', 'p', 'Ura je {šest}.', 'Jest szósta.', '„Ura je šest” – dosłownie „godzina jest sześć”. Godzinę podajemy liczebnikiem głównym, nie porządkowym.');
  W('sedem', 'з', 'siedem', '', 't', 'Teden ima {sedem} dni.', 'Tydzień ma siedem dni.', 'Prawie jak po polsku. „dni” – dopełniacz liczby mnogiej od „dan”.');
  W('osem', 'з', 'osiem', '', 't', '{Osem} evrov, prosim.', 'Osiem euro, proszę.', 'Prawie jak po polsku: osiem → osem.');
  W('devet', 'з', 'dziewięć', '', 'p', 'Hči je stara {devet} let.', 'Córka ma dziewięć lat.', 'Wiek: „star sem … let” – dosłownie „stary jestem … lat”. Kobieta: stara sem. Pytanie: Koliko si star(a)?');
  W('deset', 'з', 'dziesięć', '', 'p', 'Avtobus pride čez {deset} minut.', 'Autobus przyjedzie za dziesięć minut.', '„čez” + czas = za (ile czasu). „minut” – dopełniacz lm. po liczebniku 5+.');
  W('enajst', 'з', 'jedenaście', '12 dvanajst, 13 trinajst, 14 štirinajst …', 'p', 'Ura je {enajst}.', 'Jest jedenasta.', '-najst ← „na deset” (jeden-na-dziesięć) – dokładnie jak polskie „jede-naście”. 12 dvanajst, 15 petnajst, 19 devetnajst.');
  W('dvajset', 'з', 'dwadzieścia', '21 enaindvajset, 30 trideset, 40 štirideset', 'p', 'To stane {dvajset} evrov.', 'To kosztuje dwadzieścia euro.', 'Uwaga na liczby złożone: mówimy je „od tyłu”, jak po niemiecku: enaindvajset = jeden-i-dwadzieścia (21), petintrideset = 35. Piszemy razem!');
  W('sto', 'з', 'sto', '200 dvesto, 1000 tisoč', 't', '{Sto} evrov je preveč.', 'Sto euro to za dużo.', 'Jak po polsku. 1000 = tisoč (tysiąc). „preveč” = za dużo (pre- = prze-, „za bardzo”).');
  W('evro', 'ч', 'euro', '1 evro, 2 evra, 3–4 evri, 5+ evrov', 't', 'To stane samo en {evro}.', 'To kosztuje tylko jedno euro.', 'Rodzaj męski mimo -o. Najlepszy przykład reguły: 1 evro, 2 evra (liczba podwójna!), 3–4 evri (mnoga), 5+ evrov (dopełniacz lm.). Prawie jak polskie „1 euro… 2 złote, 5 złotych” – tylko z dodatkowym przypadkiem dla 2.');
  W('koliko stane', 'ф', 'ile kosztuje?', 'lm.: Koliko stanejo?', 'o', '{Koliko stane} ta knjiga?', 'Ile kosztuje ta książka?', '„stane” – od „stati” (kosztować; dosłownie „stanąć”, por. „to mnie stanie drogo”). Jeśli pytasz o kilka rzeczy: Koliko stanejo?');
  W('drag', 'п', 'drogi (o cenie)', 'draga, drago', 'p', 'Ta hotel je zelo {drag}.', 'Ten hotel jest bardzo drogi.', 'drag = drogi (cena). Uwaga: „droga” (ulica, szlak) to cesta lub pot. W listach „Dragi Tomaž!” = Drogi (kochany) Tomaszu!');
  W('poceni', 'пр', 'tanio; tani', 'nieodmienne', 'o', 'Tukaj je hrana {poceni}.', 'Tutaj jedzenie jest tanie.', 'Nieodmienne słowo z „po ceni” (po cenie). Działa jak przymiotnik: Avto je poceni. (Samochód jest tani.) Stopień wyższy: cenejši (tańszy).');

  /* ---------- 8. rodzina + liczba podwójna ---------- */
  T('a1_druzina', 'Rodzina i liczba podwójna');
  W('družina', 'ж', 'rodzina', '', 'f', 'Moja {družina} je velika.', 'Moja rodzina jest duża.', 'Pułapka: družina = rodzina, a polska „drużyna” to ekipa. Rdzeń „drug” (towarzysz) – ten sam co w „drużba”. Rodzina to ludzie, którzy trzymają się razem.');
  W('mama', 'ж', 'mama', '', 't', 'Moja {mama} je učiteljica.', 'Moja mama jest nauczycielką.', 'Jak po polsku. Zauważ: „je učiteljica” – mianownik, nie narzędnik („nauczycielką”). Słoweński po „biti” używa mianownika.');
  W('oče', 'ч', 'ojciec', 'očeta, očetu … (ata – tata)', 'p', 'Moj {oče} dela v banki.', 'Mój ojciec pracuje w banku.', 'Rodzaj męski mimo -e na końcu; w odmianie pojawia się -t-: oče → očeta. Potocznie: ata (tata).');
  W('starši', 'мн', 'rodzice', 'tylko lm.: moji starši', 'p', 'Moji {starši} živijo v Celju.', 'Moi rodzice mieszkają w Celje.', 'Dosłownie „starsi” – por. polskie „starszyzna”. Tylko liczba mnoga, więc „moji starši”, „živijo”.');
  W('brat', 'ч', 'brat', 'dual: dva brata; lm. bratje', 't', 'Imam dva {brata}.', 'Mam dwóch braci.', 'Liczba podwójna: dva brata (nie „braci”!). To dawna forma, którą polszczyzna straciła w XV–XVI w. – zostały po niej ślady jak „dwa” (zamiast „dwoje”) i „oczy, uszy, ręce”.');
  W('sestra', 'ж', 'siostra', 'dual: dve sestri', 't', 'Imam dve {sestri}.', 'Mam dwie siostry.', 'Żeńskie -a w liczbie podwójnej → -i: dve sestri, dve kavi. W liczbie mnogiej → -e: tri sestre.');
  W('sin', 'ч', 'syn', '', 'p', 'Najin {sin} je star pet let.', 'Nasz syn (nas dwojga) ma pięć lat.', 'Czyste „i” – czytaj „sin”, NIE „siń”! W słoweńskim s, n, c przed i się nie zmiękczają. „najin” = nasz (należący do nas dwojga) – zaimek liczby podwójnej.');
  W('hči', 'ж', 'córka', 'hčere, hčeri … (dual: dve hčeri)', 'o', 'Moja {hči} študira v Ljubljani.', 'Moja córka studiuje w Lublanie.', 'Zostało tylko „hči” z dawnego *dъči (por. ros. doč’). Polskie „córka” ma inny rdzeń. Odmiana nieregularna: hčere, hčeri.');
  W('otrok', 'ч', 'dziecko', 'lm. otroci', 'f', 'Imata enega {otroka}.', 'Mają (oboje) jedno dziecko.', 'Rodzaj MĘSKI: ta otrok, en otrok. Staropolskie „otrok” znaczyło chłopca/sługę. „Imata” – liczba podwójna od „imeti” (oni dwoje mają).');
  W('mož', 'ч', 'mąż; mężczyzna', '', 'p', 'To je moj {mož}, Peter.', 'To mój mąż, Piotr.', 'Brak nosówek: mąż → mož. Jak w polskim dawnym „mąż” = mężczyzna (mąż stanu).');
  W('žena', 'ж', 'żona; kobieta', 'kobieta (ogólnie): ženska', 'p', 'Njegova {žena} je iz Pirana.', 'Jego żona jest z Piranu.', 'žena = żona, ale też kobieta (por. polskie „żeński”). W znaczeniu „kobieta” częściej mówi się „ženska”.');
  W('midva', 'з', 'my dwaj / my dwoje', 'ż.: medve (my dwie)', 'o', '{Midva} sva poročena.', 'My (dwoje) jesteśmy małżeństwem.', 'Zaimek liczby podwójnej: mi + dva. Czasownik dostaje końcówkę -va: midva sva, midva greva, midva delava. Gdy mówisz o sobie i drugiej osobie – używaj go zawsze!');
  W('onadva', 'з', 'oni dwaj / oni dwoje', 'ż.: onidve; vidva – wy dwaj', 'o', '{Onadva} sta brata.', 'Oni dwaj są braćmi.', 'Liczba podwójna 3. osoby: ona + dva. Czasownik ma -ta: onadva sta, delata, živita. Tak samo „vidva” (wy dwaj): vidva sta, delata.');
  W('poročen', 'п', 'żonaty / zamężna', 'poročena, poročeno', 'f', 'Ali si {poročen}?', 'Czy jesteś żonaty?', 'Od „poročiti se” – pobrać się. Fałszywy przyjaciel polskiego „poręczyć”! Kobieta: poročena sem.');

  /* ---------- 9. przymiotniki ---------- */
  T('a1_pridevniki', 'Przymiotniki: dober, dobra, dobro');
  W('velik', 'п', 'duży, wielki', 'velika, veliko', 'p', 'To je {velika} hiša.', 'To duży dom.', 'Męski bez końcówki (velik), żeński -a, nijaki -o. Polskie „wielki” → słoweńskie „velik” (bez „ie” i bez -i).');
  W('majhen', 'п', 'mały', 'majhna, majhno', 'o', 'Imamo {majhno} stanovanje.', 'Mamy małe mieszkanie.', 'Ruchome e: majhen → majhna, majhno (e pojawia się tylko w męskim, żeby rozdzielić spółgłoski hn – jak polskie „pies → psa” odwrotnie).');
  W('nov', 'п', 'nowy', 'nova, novo', 't', 'Imam {nov} telefon.', 'Mam nowy telefon.', 'Męski krótki: nov (por. pol. „nowy”, staropolskie „now”). Nijaki: novo, żeński: nova.');
  W('star', 'п', 'stary', 'stara, staro', 't', 'Koliko si {star}?', 'Ile masz lat?', 'Wiek: „Koliko si star?” – dosłownie „jak stary jesteś?”. Do kobiety: Koliko si stara?');
  W('lep', 'п', 'ładny, piękny', 'lepa, lepo', 'f', 'Kako {lep} dan!', 'Jaki piękny dzień!', 'lep = ładny, piękny – ten sam rdzeń co polskie „lepszy”! (Nie „lepki”.) „Lepo!” = Pięknie! Super!');
  W('dober', 'п', 'dobry', 'dobra, dobro', 't', 'To je {dobra} ideja.', 'To dobry pomysł.', 'Ruchome e w męskim: dober (r. m.) – dobra, dobro. „ideja” jest żeńska, więc „dobra ideja”.');
  W('slab', 'п', 'słaby; kiepski, zły', 'slaba, slabo', 'p', 'Danes je {slabo} vreme.', 'Dziś jest brzydka pogoda.', 'slab = słaby, ale też „kiepski, zły”: slabo vreme (brzydka pogoda). „Slabo mi je” = niedobrze mi. „vreme” (pogoda) jest nijakie → slabO.');
  W('mlad', 'п', 'młody', 'mlada, mlado', 't', 'Moj brat je še {mlad}.', 'Mój brat jest jeszcze młody.', 'Jak po polsku, bez „ł”: polskie ł to w słoweńskim zawsze l (młody → mlad).');
  W('lahek', 'п', 'lekki; łatwy', 'lahka, lahko', 'p', 'Slovenščina ni {lahka}.', 'Słoweński nie jest łatwy.', 'Ruchome e: lahek → lahka. Przysłówek „lahko” znaczy też „można, mogę” (Lahko vprašam? = Mogę zapytać?) – lekcja 17.');
  W('težek', 'п', 'ciężki; trudny', 'težka, težko', 'p', 'Ta kovček je {težek}.', 'Ta walizka jest ciężka.', 'Ruchome e: težek → težka. „Težko” = trudno: Težko je. (To trudne.) „kovček” (walizka) jest męski.');
  W('bel', 'п', 'biały', 'bela, belo', 'p', 'Imam {bel} avto.', 'Mam biały samochód.', 'Polskie „ia” / „ie” to często słoweńskie „e” (dawna jać): biały → bel, mleko, vera (wiara), mesto (miasto).');
  W('črn', 'п', 'czarny', 'črna, črno', 'p', '{Črna} kava, prosim.', 'Czarna kawa, proszę.', 'Samogłoskowe r: w „črn” nie ma samogłoski – r tworzy sylabę, jak w czeskim „krk”. Czytaj [tʃərn] z lekkim „y” przed r.');
  W('rdeč', 'п', 'czerwony', 'rdeča, rdeče', 'o', 'Ana ima {rdeč} plašč.', 'Ana ma czerwony płaszcz.', 'Por. polskie „rdza, rudy”. Tu znów sylabotwórcze r: [ərˈdeːtʃ]. Flaga Słowenii: bela, modra, rdeča.');
  W('zelen', 'п', 'zielony', 'zelena, zeleno', 'p', 'Slovenija je {zelena} dežela.', 'Słowenia to zielony kraj.', 'Ponad połowę kraju pokrywają lasy – „zelena dežela” to często używane określenie Słowenii.');
  W('moder', 'п', 'niebieski; mądry', 'modra, modro', 'p', 'Morje je {modro}.', 'Morze jest niebieskie.', 'moder = niebieski (por. pol. „modry”). Ten sam zapis ma drugie słowo: moder = mądry (inny akcent). „morje” jest nijakie → modrO.');

  /* ---------- 10. miejscownik ---------- */
  T('a1_kje', 'Gdzie? Miejscownik z v / na');
  W('trgovina', 'ж', 'sklep', 'v trgovini', 'o', 'Sem v {trgovini}.', 'Jestem w sklepie.', 'Od „trg” (targ, rynek) – miejsce handlu. Miejscownik żeński: -a → -i (v trgovini). Uwaga: słoweński „sklep” znaczy… decyzję!');
  W('pošta', 'ж', 'poczta', 'na pošti', 'p', 'Mama je na {pošti}.', 'Mama jest na poczcie.', 'Z „pošto” używa się „na” (na pošti), jak u nas „na poczcie”. Miejscownik żeński: -i.');
  W('banka', 'ж', 'bank', 'v banki', 'p', 'Delam v {banki}.', 'Pracuję w banku.', 'Rodzaj ŻEŃSKI (ta banka) – inaczej niż polski „bank”. Miejscownik: v banki. Polska „bańka” to mehurček.');
  W('šola', 'ж', 'szkoła', 'v šoli', 'p', 'Otroci so v {šoli}.', 'Dzieci są w szkole.', 'Z łac. schola przez niem. Schule (stąd š = sz). Miejscownik: v šoli.');
  W('služba', 'ж', 'praca (posada)', 'v službi', 'p', 'Oče je še v {službi}.', 'Ojciec jest jeszcze w pracy.', 'Por. polskie „służba”. Biti v službi = być w pracy. Sama praca jako czynność to „delo”.');
  W('postaja', 'ж', 'przystanek; stacja', 'na postaji', 'p', 'Čakam na {postaji}.', 'Czekam na przystanku.', 'Od „postati” (przystanąć). Avtobusna postaja – przystanek / dworzec autobusowy, železniška postaja – stacja kolejowa. Zawsze „na”.');
  W('trg', 'ч', 'rynek, plac', 'na trgu', 'p', 'Dobimo se na {trgu}.', 'Spotkajmy się na rynku.', 'Sylabotwórcze r: trg [tərk]. Miejscownik męski: -u (na trgu). Prešernov trg – główny plac Lublany.');
  W('ulica', 'ж', 'ulica', 'na ulici', 't', 'Otroci se igrajo na {ulici}.', 'Dzieci bawią się na ulicy.', 'Identyczne jak po polsku. Główna droga przelotowa to „cesta” (Celovška cesta).');
  W('center', 'ч', 'centrum', 'v centru', 't', 'Hotel je v {centru}.', 'Hotel jest w centrum.', 'Ruchome e: center → v centru (e znika, gdy dochodzi końcówka). Miejscownik męski: -u.');
  W('v', 'з', 'w (gdzie?); do (dokąd?)', '+ miejscownik / + biernik', 't', 'Živim {v} Ljubljani.', 'Mieszkam w Lublanie.', 'Z miejscownikiem = gdzie (v mestu – w mieście), z biernikiem = dokąd (v mesto – do miasta). Przed spółgłoską wymawia się często jak „u” albo „ł”.');
  W('na', 'з', 'na (gdzie? / dokąd?)', '+ miejscownik / + biernik', 't', 'Knjiga je {na} mizi.', 'Książka jest na stole.', 'Jak „v”: na + miejscownik = gdzie, na + biernik = dokąd. Z niektórymi miejscami „na”, gdzie po polsku jest „w”: na Poljskem (w Polsce), na Bledu, na postaji.');
  W('tukaj', 'пр', 'tutaj', 'krócej: tu', 'p', '{Tukaj} je moja hiša.', 'Tutaj jest mój dom.', 'tukaj = tu-taj. Krócej: tu. Przeciwieństwo: tam.');
  W('tam', 'пр', 'tam', '', 't', 'Postaja je {tam}.', 'Przystanek jest tam.', 'Identyczne jak po polsku. „Tja” = tam (dokąd?): Grem tja.');
  W('levo', 'пр', 'w lewo; po lewej', 'na levi – po lewej', 'p', 'Pojdite {levo}.', 'Proszę iść w lewo.', 'levo = w lewo (kierunek), na levi = po lewej (miejsce). „Pojdite” – idźcie / proszę iść (tryb rozkazujący, lekcja 18).');
  W('desno', 'пр', 'w prawo; po prawej', 'na desni – po prawej', 'o', 'Banka je na {desni}.', 'Bank jest po prawej.', 'Por. staropolskie „desny” = prawy (prawica = „desnica”). Słoweński nie używa „prawo” dla strony – „pravo” to prawo (law) lub „właściwie”.');
  W('naravnost', 'пр', 'prosto (przed siebie)', '', 'o', 'Pojdite {naravnost}.', 'Proszę iść prosto.', 'Od „raven” (równy). Uwaga: słoweńskie „prosto” znaczy „swobodnie / wolne” (prost = wolny)! Kierunek „prosto” to zawsze „naravnost”.');

  /* ---------- 11. czas przeszły ---------- */
  T('a1_preteklik', 'Czas przeszły: bil sem');
  W('včeraj', 'пр', 'wczoraj', '', 'p', '{Včeraj} sem bil doma.', 'Wczoraj byłem w domu.', 'Por. polskie „wczoraj” – bez „cz/r” zostało „če-raj”. Zwróć uwagę na szyk: „sem” na drugim miejscu, imiesłów dalej.');
  W('danes', 'пр', 'dzisiaj', '', 'p', '{Danes} je lep dan.', 'Dziś jest piękny dzień.', 'Od „dan + es” („ten dzień”) – jak polskie „dziś” (*dьnьsь). „lep dan” – dzień jest męski.');
  W('jutri', 'пр', 'jutro (następnego dnia)', '', 'f', '{Jutri} grem v Piran.', 'Jutro jadę do Piranu.', 'Uwaga: jutri = jutro (dzień), a jutro = ranek! „Jutri zjutraj” = jutro rano.');
  W('lani', 'пр', 'w zeszłym roku', 'letos – w tym roku', 'o', '{Lani} sem bil na Bledu.', 'W zeszłym roku byłem na Bledzie.', 'Jedno słowo zamiast trzech (por. czeskie „loni”). Dalej w przeszłość: predlani (dwa lata temu).');
  W('letos', 'пр', 'w tym roku', '', 'o', '{Letos} grem na morje.', 'W tym roku jadę nad morze.', 'Od „leto” (rok – nie lato!) + „-s” (ten): „tego roku”. Jak „danes” = ten dzień.');
  W('prej', 'пр', 'wcześniej, przedtem', '', 'o', 'Zakaj nisi prišel {prej}?', 'Dlaczego nie przyszedłeś wcześniej?', 'Por. polskie „wprzód”, „przedtem”. Przeciwieństwo: pozneje (później), potem (potem).');
  W('potem', 'пр', 'potem', '', 't', 'Najprej kava, {potem} delo.', 'Najpierw kawa, potem praca.', 'Identyczne jak po polsku. „najprej” = najpierw.');
  W('bil sem', 'ф', 'byłem', 'bila sem – byłam; bili smo – byliśmy', 'p', 'Lani {sem bil} v Pragi.', 'W zeszłym roku byłem w Pradze.', 'Czas przeszły = imiesłów na -l + krótka forma „biti” (sem, si, je…). Dokładnie tak mówiło się po staropolsku: „był jeśm” → dziś „byłem”. Polszczyzna to skleiła, słoweński – nie.');
  W('delal sem', 'ф', 'pracowałem; robiłem', 'delala sem – pracowałam', 'p', 'Včeraj {sem delal} do osmih.', 'Wczoraj pracowałem do ósmej.', 'delati → delal (on), delala (ona), delalo (ono), delali (oni). Końcowe -l w męskim brzmi jak polskie ł: [ˈdeːlau̯] – to ten sam dźwięk co w „robił”!');
  W('videti', 'д', 'widzieć', 'vidim … vidijo; videl, videla', 'p', 'Ali si {videl} Ano?', 'Czy widziałeś Anę?', 'Typ -IM, ale imiesłów z e: videl (jak polskie „widział” – też z e w rdzeniu „widzi-e-ć”).');
  W('iti', 'д', 'iść; jechać', 'grem, greš, gre … gredo; šel, šla', 'o', 'Včeraj sem {šel} v kino.', 'Wczoraj poszedłem do kina.', 'Zupełnie nieregularny: teraźniejszy „grem” pochodzi z innego rdzenia, a przeszły „šel / šla” jak polskie „szedł / szła”. Uwaga: „iti” znaczy też „jechać” – słoweński nie odróżnia tak mocno jak my.');
  W('priti', 'д', 'przyjść; przyjechać', 'pridem, prideš … pridejo; prišel, prišla', 'p', 'Kdaj si {prišel}?', 'Kiedy przyszedłeś?', 'pri + iti → priti (przy-jść). Imiesłów prišel / prišla – jak polskie „przyszedł / przyszła”.');
  W('kupiti', 'д', 'kupić', 'kupim … kupijo; kupil', 't', 'Kaj si {kupila}?', 'Co kupiłaś?', 'Typ -IM. Forma żeńska imiesłowu: kupila (por. polskie „kupiła”).');
  W('reči', 'д', 'powiedzieć', 'rečem, rečeš … rečejo; rekel, rekla', 'p', 'Kaj je {rekla}?', 'Co powiedziała?', 'Por. polskie „rzec, rzekł, rzekła”. Bez „rz” – słoweński nie ma tego dźwięku: rzeka → reka, rzecz → reč.');

  /* ---------- 12. dni i godziny ---------- */
  T('a1_cas', 'Dni tygodnia i godziny');
  W('ponedeljek', 'ч', 'poniedziałek', 'v ponedeljek – w poniedziałek', 'p', 'V {ponedeljek} delam do petih.', 'W poniedziałek pracuję do piątej.', '„po nedelji” – dzień po niedzieli, jak u nas. Dni męskie w bierniku się nie zmieniają: v ponedeljek, v torek.');
  W('torek', 'ч', 'wtorek', 'v torek', 'p', 'V {torek} grem k zdravniku.', 'We wtorek idę do lekarza.', 'Polski wtorek zgubił w słoweńskim „w”: torek (drugi dzień – „wtóry”).');
  W('sreda', 'ж', 'środa', 'v sredo – w środę', 'p', 'V {sredo} imam slovenščino.', 'W środę mam słoweński.', 'Dni żeńskie w bierniku: -a → -o: v sredo, v soboto, v nedeljo (jak polskie „w środę”).');
  W('četrtek', 'ч', 'czwartek', 'v četrtek', 'p', 'V {četrtek} gremo v kino.', 'W czwartek idziemy do kina.', 'Od „četrti” (czwarty). Sylabotwórcze r: [tʃəˈtərtək].');
  W('petek', 'ч', 'piątek', 'v petek', 'p', 'V {petek} zvečer sem prost.', 'W piątek wieczorem jestem wolny.', 'Bez nosówki: piątek → petek. „prost” = wolny (nie prosty!).');
  W('sobota', 'ж', 'sobota', 'v soboto', 't', 'V {soboto} gremo na izlet.', 'W sobotę jedziemy na wycieczkę.', 'Identyczna jak po polsku – z hebrajskiego „szabat”. Biernik: v soboto.');
  W('nedelja', 'ж', 'niedziela', 'v nedeljo', 'p', 'V {nedeljo} je trgovina zaprta.', 'W niedzielę sklep jest zamknięty.', '„ne delati” – dzień, w którym się nie pracuje. Uwaga: w Słowenii w niedzielę większość dużych sklepów jest zamknięta!');
  W('teden', 'ч', 'tydzień', 'ta teden, naslednji teden', 'p', 'Ta {teden} sem zelo zaposlen.', 'W tym tygodniu jestem bardzo zajęty.', 'Ruchome e: teden → tedna. „ta teden” – w tym tygodniu (biernik czasu bez przyimka).');
  W('ura', 'ж', 'godzina; zegar(ek)', 'Koliko je ura? – Która godzina?', 'o', 'Koncert traja eno {uro}.', 'Koncert trwa godzinę.', 'Z łac. hora przez niem. Uhr. Jedno słowo na godzinę i zegarek. Biernik: eno uro (jedną godzinę).');
  W('ob', 'з', 'o (godzinie)', '+ miejscownik: ob osmih', 'o', 'Pridem {ob} osmih.', 'Przyjdę o ósmej.', '„ob” + miejscownik liczebnika: ob dveh, ob treh, ob petih, ob osmih (o 2, 3, 5, 8). Wyjątek: ob enih (o pierwszej).');
  W('pol', 'з', 'pół; wpół do', 'pol devetih – 8:30', 'o', 'Ura je {pol} osmih.', 'Jest wpół do ósmej (7:30).', 'Pułapka: „pol osmih” = 7:30, nie 8:30! Dokładnie jak polskie „wpół do ósmej” – liczymy do NASTĘPNEJ godziny. „Ob pol osmih” = o wpół do ósmej.');
  W('zjutraj', 'пр', 'rano', '', 'o', '{Zjutraj} pijem kavo.', 'Rano piję kawę.', 'Od „jutro” = ranek: z-jutr-aj („z rana”). Jutri zjutraj = jutro rano.');
  W('zvečer', 'пр', 'wieczorem', '', 'p', '{Zvečer} gledam televizijo.', 'Wieczorem oglądam telewizję.', 'z + večer (wieczór). Tak samo zjutraj, a „ponoči” = w nocy.');
  W('popoldne', 'пр', 'po południu', 'dopoldne – przed południem', 'p', '{Popoldne} grem na sprehod.', 'Po południu idę na spacer.', 'po + poldne (południe). Przed południem: dopoldne. W południe: opoldne.');
  W('minuta', 'ж', 'minuta', '', 't', 'Počakaj eno {minuto}.', 'Poczekaj minutę.', 'Biernik żeński: eno minuto. Przed liczebnikami 5+: pet minut (dopełniacz lm.).');
})();
