/* ============================================================
   WIĘCEJ SŁOWNICTWA – A1
   Lekcje czysto słownikowe, wplecione za lekcjami z gramatyką (UA._ADD(po której lekcji, id, nazwa, poziom, słowa)).
   Wiersz: słowo|rodzaj|polski|formy|podobieństwo|przykład|przykład PL|objaśnienie
   rodzaj: m f n – rzeczownik, p – tylko l. mnoga, v – czasownik, a – przymiotnik, d – przysłówek, x – zwrot, w – słowo funkcyjne
   ============================================================ */
(function () {
  var P = { m: 'ч', f: 'ж', n: 'с', p: 'мн', v: 'д', a: 'п', d: 'пр', x: 'ф', w: 'з' }, last = {};
  UA._ADD = function (after, id, name, level, text) {
    UA._T(id, name, level);
    text.trim().split('\n').forEach(function (l) {
      var c = l.trim().split('|'); if (c.length !== 8 || !P[c[1]]) throw new Error('Zły wiersz: ' + l);
      UA._W(c[0], P[c[1]], c[2], c[3], c[4], c[5], c[6], c[7]);
    });
    if (!after) return;
    var u = UA.TOPICS.pop(), i = UA.TOPICS.map(function (t) { return t.id; }).indexOf(last[after] || after);
    if (i < 0) throw new Error('Brak lekcji ' + after);
    UA.TOPICS.splice(i + 1, 0, u); last[after] = id;
  };
})();

UA._ADD('a1_zdravo', 'a1x_vljudno', 'Uprzejme zwroty', 'A1', `
gospod|m|pan|gospa – pani|p|Dober dan, {gospod} Novak!|Dzień dobry, panie Novak!|Ten sam rdzeń co „gospodarz”. Skrót: g. (gospod), ga. (gospa).
gospa|f|pani||p|Hvala, {gospa} Kovač.|Dziękuję, pani Kovač.|Żeński odpowiednik „gospod”. Mówi się tak do każdej dorosłej kobiety; „gospodična” (panna) wychodzi z użycia.
kako si|x|jak się masz?|formalnie: kako ste|p|Živjo, {kako si}?|Cześć, jak się masz?|Dosłownie „jak jesteś”. Do obcych: „Kako ste?”. Odpowiedź: „Dobro, hvala. Pa ti?”
v redu|x|w porządku, okej||p|{V redu}, hvala.|W porządku, dziękuję.|„red” = rząd, porządek. Dosłownie „w rzędzie”, czyli tak, jak powinno być.
seveda|w|oczywiście||o|{Seveda}, prosim!|Oczywiście, proszę!|Zrost „se ve, da” – „wie się, że…”. Najgrzeczniejsze „tak”.
ni za kaj|x|nie ma za co||p|Hvala! – {Ni za kaj}.|Dziękuję! – Nie ma za co.|Słowo po słowie: ni (nie ma) za kaj (za co). Zupełnie jak po polsku.
me veseli|x|miło mi||p|Jaz sem Ana. – {Me veseli}.|Jestem Ana. – Miło mi.|Dosłownie „weseli mnie (to)”. Mówisz tak, gdy ktoś się przedstawia.
ime|n|imię|dopełniacz: imena|p|Moje {ime} je Marcin.|Mam na imię Marcin.|Rodzaj nijaki jak polskie „imię”. W odmianie dochodzi -n-: imena – jak nasze „imienia”.
priimek|m|nazwisko||o|Moj {priimek} je Novak.|Moje nazwisko to Novak.|Dosłownie „przy-imię”: to, co stoi przy imieniu. Novak to najczęstsze nazwisko w Słowenii.
srečno|x|powodzenia!||f|Adijo in {srečno}!|Pa i powodzenia!|Od „sreča” (szczęście). To także tradycyjne pozdrowienie górników. Nie myl z polskim „serce”.
lep dan|x|miłego dnia||p|Hvala in {lep dan}!|Dziękuję i miłego dnia!|Dosłownie „ładny dzień”. Usłyszysz to w każdym sklepie przy pożegnaniu.
enako|d|nawzajem; tak samo||o|Lep dan! – Hvala, {enako}!|Miłego dnia! – Dziękuję, nawzajem!|Od „en” (jeden): „jednako”. Najprostsza odpowiedź na każde życzenia.
se vidimo|x|do zobaczenia, widzimy się||p|{Se vidimo} v petek!|Do zobaczenia w piątek!|„vidimo” = widzimy. Cząstka „se” (się) stoi przed czasownikiem, inaczej niż po polsku.
kako se reče|x|jak się mówi…?||p|{Kako se reče} „dom” po slovensko?|Jak się mówi „dom” po słoweńsku?|Bardzo przydatne pytanie dla uczącego się. „reče” od „reči” (powiedzieć), por. polskie „rzecze”.
`);

UA._ADD('a1_jaz', 'a1x_ljudje', 'Ludzie, kraje, języki', 'A1', `
moški|m|mężczyzna|l. mn. moški|p|Ta {moški} je iz Kranja.|Ten mężczyzna jest z Kranja.|Wygląda jak przymiotnik i tak się odmienia (moškega, moškemu). Rdzeń „mož”, jak polskie „mąż, męski”.
ženska|f|kobieta||p|Ta {ženska} je Slovenka.|Ta kobieta jest Słowenką.|Por. polskie „żeńska”. Neutralne słowo; „žena” oznacza żonę.
fant|m|chłopak||o|Ta {fant} je Tomaž.|Ten chłopak to Tomaž.|Dawna pożyczka przez niemiecki z włoskiego „fante”. Znaczy też „chłopak” w związku: moj fant.
dekle|n|dziewczyna|dopełniacz: dekleta|o|To {dekle} je Nina.|Ta dziewczyna to Nina.|Rodzaj NIJAKI (to dekle), jak polskie „dziewczę”. Odmiana też podobna: dekleta – dziewczęcia.
Slovenka|f|Słowenka||p|Moja prijateljica je {Slovenka}.|Moja przyjaciółka jest Słowenką.|Uwaga: „Slovenka” to Słowenka, a Słowaczka to „Slovakinja”.
Poljakinja|f|Polka||p|Ona je {Poljakinja}.|Ona jest Polką.|Przyrostek -inja tworzy nazwy żeńskie, jak w polskim „gospodyni”. Nazwy narodowości piszemy wielką literą.
Italija|f|Włochy||o|{Italija} je blizu.|Włochy są blisko.|Bliżej włoskiego oryginału niż polska nazwa. Liczba pojedyncza: Italija JE.
Avstrija|f|Austria||t|{Avstrija} je na severu.|Austria jest na północy.|Pisane przez v, bo „au” zwykle zapisuje się w słoweńskim jako „av”: avto, Avstrija, avgust.
Hrvaška|f|Chorwacja|na Hrvaškem|p|{Hrvaška} je na jugu.|Chorwacja jest na południu.|To dawny przymiotnik, więc odmienia się jak przymiotnik i łączy z „na”: na Hrvaškem.
Nemčija|f|Niemcy||p|On je iz {Nemčije}.|On jest z Niemiec.|Rdzeń „Nemec” jak polskie „Niemiec”. W słoweńskim to liczba pojedyncza.
Madžarska|f|Węgry|na Madžarskem|o|{Madžarska} je na vzhodu.|Węgry są na wschodzie.|Od „Madžar” (Madziar). Odmienia się jak przymiotnik: na Madžarskem.
angleščina|f|język angielski|angleško – po angielsku|p|{Angleščina} je lahka.|Angielski jest łatwy.|Nazwy języków kończą się na -ščina: slovenščina, poljščina, nemščina. Zawsze rodzaj żeński i mała litera.
poljščina|f|język polski||p|{Poljščina} je moj materni jezik.|Polski jest moim językiem ojczystym.|poljsk- + -ščina. „Materni jezik” to dosłownie „język matczyny”.
tujec|m|cudzoziemiec, obcy|tujka – cudzoziemka|o|Jaz sem {tujec}.|Jestem cudzoziemcem.|Od „tuj” (obcy, cudzy) – to samo słowo co polskie „cudzy”.
študent|m|student|študentka – studentka|t|Ali si {študent}?|Czy jesteś studentem?|št- czytamy jak „szt”. Jak po polsku tylko o uczelni; uczeń w szkole to „učenec” albo „dijak”.
`);

UA._ADD('a1_rod', 'a1x_predmeti', 'Rzeczy wokół mnie', 'A1', `
svinčnik|m|ołówek||o|To je moj {svinčnik}.|To jest mój ołówek.|Od „svinec” (ołów). Pomysł ten sam co po polsku: ołów – ołówek.
papir|m|papier||t|{Papir} je tukaj.|Papier jest tutaj.|Bez zmiękczenia: pa-PIR. Kończy się spółgłoską, więc rodzaj męski.
torba|f|torba, torebka||t|Ta {torba} je moja.|Ta torba jest moja.|To samo słowo i rodzaj co po polsku.
denarnica|f|portfel||o|Kje je {denarnica}?|Gdzie jest portfel?|Od „denar” (pieniądz) + -nica (pojemnik lub miejsce).
očala|p|okulary||p|Kje so {očala}?|Gdzie są okulary?|Od „oko” (l. mn. oči). Tylko liczba mnoga, jak po polsku, dlatego „so”, nie „je”.
računalnik|m|komputer||o|Ta {računalnik} je nov.|Ten komputer jest nowy.|Od „računati” (rachować, liczyć). Słoweńcy chętnie tworzą rodzime nazwy zamiast brać obce.
slika|f|obraz; zdjęcie||o|Ta {slika} je lepa.|Ten obraz jest ładny.|Oznacza i obraz, i zdjęcie. „slikati” = malować lub fotografować.
stvar|f|rzecz|l. mn. stvari|o|Ta {stvar} je moja.|Ta rzecz jest moja.|Żeńskie mimo spółgłoski na końcu, jak polska „rzecz”. Por. „stwarzać”.
škatla|f|pudełko||o|Ta {škatla} je prazna.|To pudełko jest puste.|Por. polska „szkatuła”: wspólne źródło, tylko w słoweńskim to zwykłe pudełko.
časopis|m|gazeta, czasopismo||p|To je današnji {časopis}.|To jest dzisiejsza gazeta.|čas + pis. Uwaga: rodzaj męski, a polskie „czasopismo” jest nijakie.
zvezek|m|zeszyt||f|Moj {zvezek} je moder.|Mój zeszyt jest niebieski.|Fałszywy przyjaciel: to nie „związek”. Od wiązania kartek razem. Związek to „zveza”.
pismo|n|list||f|To {pismo} je zate.|Ten list jest dla ciebie.|Fałszywy przyjaciel: „pismo” to przede wszystkim LIST wysyłany pocztą.
darilna vrečka|x|torebka na prezent|vrečka – torebka, reklamówka|o|{Darilna vrečka}, prosim.|Torebkę na prezent proszę.|„vrečka” to mały worek (vreča). W sklepie zapytają: „Želite vrečko?” – czy chcesz reklamówkę.
fotografija|f|fotografia||t|To je stara {fotografija}.|To jest stara fotografia.|Polskie -ia odpowiada słoweńskiemu -ija: fotografija, Italija, policija.
`);

UA._ADD('a1_rod', 'a1x_dom', 'Mieszkanie i meble', 'A1', `
kuhinja|f|kuchnia||p|{Kuhinja} je majhna.|Kuchnia jest mała.|h = polskie ch: „kuchinja”. Znaczy też kuchnię narodową: slovenska kuhinja.
spalnica|f|sypialnia||p|{Spalnica} je velika.|Sypialnia jest duża.|Od „spati” (spać) + -nica (miejsce), jak kopalnica (łazienka) od „kopati se” (kąpać się).
dnevna soba|x|salon, pokój dzienny||p|{Dnevna soba} je svetla.|Salon jest jasny.|dnevni = dzienny. „soba” (pokój) jest żeńska, stąd „dnevna”.
stranišče|n|toaleta|też: WC (we-ce)|o|Kje je {stranišče}?|Gdzie jest toaleta?|Od „stran” (strona) + -išče (miejsce): „ustronne miejsce”, jak nasz dawny „ustęp”.
vrt|m|ogród||o|To je naš {vrt}.|To jest nasz ogród.|v przed r czytamy prawie jak „u”: [uərt]. Od niego „vrtec” – przedszkole, dosłownie „ogródek”.
balkon|m|balkon||t|{Balkon} je majhen.|Balkon jest mały.|Identycznie jak po polsku; akcent na końcu: bal-KON.
omara|f|szafa||o|Ta {omara} je stara.|Ta szafa jest stara.|Z łacińskiego „armarium”, tak jak dawne polskie „almaria”.
stena|f|ściana||p|{Stena} je bela.|Ściana jest biała.|Regularna różnica: polskie „ścia-” to słoweńskie „ste-”.
tla|p|podłoga||o|{Tla} so čista.|Podłoga jest czysta.|Tylko liczba mnoga! Por. polskie „tło”. „Na tleh” = na podłodze.
strop|m|sufit||p|{Strop} je visok.|Sufit jest wysoki.|W polszczyźnie „strop” też istnieje, ale w słoweńskim to codzienne słowo na sufit.
luč|f|światło, lampa||o|Ta {luč} je močna.|To światło jest mocne.|Żeńskie mimo spółgłoski na końcu. Ten sam rdzeń co „łuczywo” i łacińskie „lux”.
hladilnik|m|lodówka||p|{Hladilnik} je prazen.|Lodówka jest pusta.|Od „hladen” (chłodny): dosłownie „chłodnik”, tylko że to urządzenie, nie zupa.
stopnice|p|schody||p|Kje so {stopnice}?|Gdzie są schody?|Od „stopa”: „stopnie”. Liczba mnoga jak polskie „schody”.
dvigalo|n|winda||p|{Dvigalo} je tam.|Winda jest tam.|Od „dvigati” (podnosić, dźwigać): dosłownie „dźwigadło”. Końcówka -lo to nazwa narzędzia, jak polskie -dło.
`);

UA._ADD('a1_ne', 'a1x_male', 'Małe słowa, duży pożytek', 'A1', `
kateri|w|który|katera, katero|p|{Kateri} avto je tvoj?|Który samochód jest twój?|Zgadza się z rodzajem: kateri avto, katera soba, katero mesto.
kakšen|w|jaki|kakšna, kakšno|o|{Kakšen} je hotel?|Jaki jest hotel?|Od „kako” (jak). Pyta o cechę; „kateri” pyta o wybór z kilku.
čigav|w|czyj|čigava, čigavo|p|{Čigav} je ta telefon?|Czyj jest ten telefon?|Por. polskie „czyj”. Zgadza się z rodzajem rzeczy: čigava knjiga.
nekaj|w|coś||o|Tukaj je {nekaj}.|Tutaj coś jest.|ne- + kaj. Uwaga: przedrostek „ne-” znaczy tu „ja-kiś”, NIE przeczenie!
nekdo|w|ktoś||o|{Nekdo} je doma.|Ktoś jest w domu.|ne- + kdo = „ktoś”. „Nikt” to „nihče”.
nihče|w|nikt||o|{Nihče} ni doma.|Nikogo nie ma w domu.|Podwójne przeczenie jak po polsku: „nihče NI doma” – „nikt nie jest w domu”.
vse|w|wszystko||p|{Vse} je v redu.|Wszystko jest w porządku.|To samo prasłowiańskie „vьse” co polskie „wszystko”.
vsi|w|wszyscy||p|{Vsi} so tukaj.|Wszyscy są tutaj.|Rodzaj męski lub grupa mieszana. Same kobiety: „vse”.
vedno|d|zawsze||o|On je {vedno} doma.|On zawsze jest w domu.|Nie myl z „vidno” (widać). Przeciwieństwo: nikoli (nigdy).
včasih|d|czasami||p|{Včasih} sem utrujen.|Czasami jestem zmęczony.|v + čas + -ih: dosłownie „w czasach”.
pogosto|d|często||o|On je {pogosto} tukaj.|On często tu jest.|Od „gost” (gęsty): coś zdarza się „gęsto”.
zdaj|d|teraz||o|Kje si {zdaj}?|Gdzie teraz jesteś?|W mowie potocznej często słychać krótkie „zej” albo „zdej”.
že|d|już||p|Ali si {že} doma?|Czy jesteś już w domu?|Polskie „już” bez pierwszej głoski. Uwaga: to nie jest polskie „że” (to po słoweńsku „da”).
samo|d|tylko||f|To je {samo} voda.|To jest tylko woda.|Fałszywy przyjaciel: „samo” to TYLKO. „Tak samo” to „enako”.
morda|d|może|częściej w piśmie; w mowie też: mogoče|f|{Morda} je doma.|Może jest w domu.|Słynny fałszywy przyjaciel! Neutralne i grzeczne słowo „może”, ani trochę niekulturalne.
`);

UA._ADD('a1_glagoli', 'a1x_dan', 'Codzienne czynności', 'A1', `
brati|v|czytać|berem … berejo; bral, brala|f|Zvečer {berem} knjigo.|Wieczorem czytam książkę.|Fałszywy przyjaciel: „brać” to „jemati”. Skojarzenie: „zbieram” litery w słowa.
pisati|v|pisać|pišem … pišejo; pisal, pisala|t|{Pišem} pismo.|Piszę list.|Wymiana s → š jak po polsku: pisać – piszę, pisati – pišem.
gledati|v|oglądać, patrzeć|gledam … gledajo; gledal|p|Zvečer {gledam} televizijo.|Wieczorem oglądam telewizję.|Ten sam rdzeń co „wy-glądać, o-glądać”. Typ -am, całkiem regularny.
kuhati|v|gotować|kuham … kuhajo; kuhal|p|Mama {kuha} kosilo.|Mama gotuje obiad.|Od tego „kuhinja” i „kuhar” (kucharz). Regularny typ -am.
spati|v|spać|spim … spijo; spal, spala|t|Otrok že {spi}.|Dziecko już śpi.|Jak po polsku, tylko z twardym „sp”: spim, nie „śpim”.
vstati|v|wstać|vstanem … vstanejo; vstal|t|Zjutraj {vstanem} ob šestih.|Rano wstaję o szóstej.|W teraźniejszym dochodzi -n-: vstanem, por. polskie „wstanę”. Tu opisuje też zwyczaj.
začeti|v|zacząć|začnem … začnejo; začel, začela|p|Kdaj {začnemo}?|Kiedy zaczynamy?|Por. „zacznę”: ten sam układ: začeti – začnem.
končati|v|skończyć|končam … končajo; končal|p|Ob treh {končam} delo.|O trzeciej kończę pracę.|Od „konec” (koniec). Bez polskiego s- na początku.
čakati|v|czekać|čakam … čakajo; čakal|t|{Čakam} avtobus.|Czekam na autobus.|Uwaga na składnię: „čakam avtobus” – z biernikiem, BEZ „na”.
igrati|v|grać|igram … igrajo; igral|p|Tomaž {igra} kitaro.|Tomaž gra na gitarze.|Instrument w bierniku bez „na”. Bawić się to „igrati se”, por. nasze „igrać”.
hoditi|v|chodzić|hodim … hodijo; hodil|p|Otrok že {hodi}.|Dziecko już chodzi.|h = ch, „hodim” = chodzę. O zwyczaju i wędrówce; jednorazowo idę = „grem”.
odpreti|v|otworzyć|odprem … odprejo; odprl, odprla|o|{Odprem} okno.|Otwieram okno.|Por. polskie „odeprzeć” i „drzwi na oścież odparte”. Na drzwiach sklepu: ODPRTO = otwarte.
zapreti|v|zamknąć|zaprem … zaprejo; zaprl, zaprla|f|{Zaprem} vrata.|Zamykam drzwi.|Fałszywy przyjaciel: nie „zaprzeć się”. Na drzwiach: ZAPRTO = zamknięte.
delati nalogo|x|robić zadanie domowe||p|Otrok {dela nalogo}.|Dziecko robi zadanie domowe.|„naloga” to zadanie: coś, co na kogoś „nałożono”.
počivati|v|odpoczywać|počivam … počivajo; počival|p|V nedeljo {počivam}.|W niedzielę odpoczywam.|Bez polskiego „od-”. Rdzeń ten sam: poczywać, spoczywać.
`);

UA._ADD('a1_glagoli', 'a1x_sola', 'Szkoła i nauka', 'A1', `
učitelj|m|nauczyciel|učiteljica – nauczycielka|p|Naš {učitelj} govori počasi.|Nasz nauczyciel mówi powoli.|Od „učiti” (uczyć) + -telj (polskie -ciel): učitelj – nauczyciel, prijatelj – przyjaciel.
učenec|m|uczeń (szkoła podstawowa)|učenka – uczennica|p|{Učenec} piše.|Uczeń pisze.|Uczeń szkoły średniej to „dijak”, a na uczelni „študent”: trzy różne słowa.
dijak|m|uczeń liceum|dijakinja – licealistka|f|Moj brat je {dijak}.|Mój brat jest licealistą.|Fałszywy przyjaciel: to nie „diak” z cerkwi. Uczeń szkoły średniej.
razred|m|klasa||o|Naš {razred} je velik.|Nasza klasa jest duża.|Od „red” (porządek, rząd). Znaczy i grupę, i salę, i rok nauki.
pouk|m|lekcje, zajęcia szkolne||p|{Pouk} se začne ob osmih.|Lekcje zaczynają się o ósmej.|Od „poučiti” (pouczyć). Liczba pojedyncza na wszystkie lekcje razem.
vaja|f|ćwiczenie||o|Ta {vaja} je težka.|To ćwiczenie jest trudne.|„Vaja dela mojstra” = ćwiczenie czyni mistrza.
vprašanje|n|pytanie||o|Imam {vprašanje}.|Mam pytanie.|Od „vprašati” (zapytać). Rzeczowniki na -anje odpowiadają polskim na -anie.
odgovor|m|odpowiedź||o|Ne poznam {odgovora}.|Nie znam odpowiedzi.|od + govor (mowa). Uwaga: rodzaj męski, a polska „odpowiedź” jest żeńska.
primer|m|przykład||p|To je dober {primer}.|To jest dobry przykład.|Skrót „npr.” (na primer) = „np.”. Por. „przymierzyć”.
stavek|m|zdanie||f|Ta {stavek} je dolg.|To zdanie jest długie.|Fałszywy przyjaciel: nie „stawek”. To coś „zestawionego” ze słów. Przecinek to „vejica” (gałązka).
črka|f|litera||p|Katera {črka} je to?|Jaka to litera?|Spokrewnione z „črta” (kreska). Alfabet to „abeceda”.
napaka|f|błąd||o|To je majhna {napaka}.|To jest mały błąd.|„Brez napake” = bezbłędnie. Od „napak” – na opak.
pomeniti|v|znaczyć|pomenim … pomenijo; pomenil|f|Kaj to {pomeni}?|Co to znaczy?|Nie „pamiętać” ani „pomnieć”! Od „pomen” = znaczenie. Pytanie na co dzień.
ponoviti|v|powtórzyć|ponovim … ponovijo; ponovil|p|Lahko {ponovite}, prosim?|Czy może pan/pani powtórzyć?|Od „nov”: zrobić „po nowu”, por. „ponowić”. Zdanie ratunkowe dla początkującego!
počasneje|d|wolniej||o|Prosim, govorite {počasneje}.|Proszę mówić wolniej.|Stopień wyższy od „počasi” (powoli). Warto znać od pierwszego dnia.
`);

UA._ADD('a1_kava', 'a1x_hrana', 'Podstawowe jedzenie', 'A1', `
hrana|f|jedzenie||o|{Hrana} je dobra.|Jedzenie jest dobre.|Od „hraniti” (karmić; chronić): por. polskie „chronić”. Jedzenie jako to, co podtrzymuje życie.
maslo|n|masło||t|Kruh in {maslo}, prosim.|Chleb i masło proszę.|Jak po polsku, tylko z „l”: słoweńskie „l” to nie nasze „ł” (na końcu słowa bywa inaczej).
sol|f|sól||t|Kje je {sol}?|Gdzie jest sól?|Żeńskie jak po polsku. Słynna sól pochodzi z salin w Piranie i Sečovljach.
poper|m|pieprz||p|Imate {poper}?|Mają państwo pieprz?|Por. łacińskie „piper”. „Sol in poper” = sól i pieprz.
olje|n|olej||p|Potrebujem oljčno {olje}.|Potrzebuję oliwy z oliwek.|Rodzaj nijaki, a polski „olej” jest męski. „oljčno olje” = oliwa.
riž|m|ryż||t|Jem {riž} z zelenjavo.|Jem ryż z warzywami.|Ta sama nazwa, tylko „i” zamiast „y”. Słoweński nie ma litery y.
testenine|p|makaron||o|Rad imam {testenine}.|Lubię makaron.|Od „testo” (ciasto): „rzeczy z ciasta”. Liczba mnoga.
klobasa|f|kiełbasa||p|Ena {klobasa}, prosim.|Jedną kiełbasę proszę.|Od razu widać pokrewieństwo: klobasa – kiełbasa. Biernik miałby -o: klobaso.
šunka|f|szynka||p|Sendvič s {šunko}, prosim.|Kanapkę z szynką proszę.|š = sz. Twarda wymowa: szun-ka.
sendvič|m|kanapka||o|{Sendvič} s sirom, prosim.|Kanapkę z serem proszę.|Angielskie „sandwich” zapisane po słoweńsku – jak się słyszy.
piščanec|m|kurczak||o|Za kosilo je {piščanec}.|Na obiad jest kurczak.|Por. polskie „pisklę”: rdzeń naśladuje piszczenie. -šč- czytamy „szcz”.
torta|f|tort||p|{Torta} je zelo sladka.|Tort jest bardzo słodki.|Rodzaj żeński: ta torta. Kremowe ciastko z Bledu to „kremna rezina” (kremšnita).
čokolada|f|czekolada||t|Vroča {čokolada}, prosim.|Gorącą czekoladę proszę.|č = cz. „Vroča čokolada” jest często gęsta jak budyń.
sladoled|m|lody||p|Otrok je {sladoled}.|Dziecko je lody.|sladek (słodki) + led (lód) = „słodki lód”. Liczba pojedyncza!
lačen|a|głodny|lačna, lačno|f|Zelo sem {lačen}.|Jestem bardzo głodny.|Por. polskie „łaknąć” i „łaknienie”. Kobieta mówi: lačna sem.
žejen|a|spragniony|žejna, žejno|o|{Žejen} sem, prosim vodo.|Chce mi się pić, poproszę wodę.|Od „žeja” (pragnienie). Kobieta: žejna sem.
`);

UA._ADD('a1_kava', 'a1x_sadje', 'Owoce i warzywa', 'A1', `
hruška|f|gruszka||p|{Hruška} je sladka.|Gruszka jest słodka.|Regularna odpowiedniość h – g: hruška – gruszka. Po słoweńsku zwykle jednak g = g (gora, noga).
banana|f|banan||p|Ena {banana}, prosim.|Jednego banana proszę.|Rodzaj żeński, a nie męski: ta banana.
pomaranča|f|pomarańcza||t|Sok iz {pomaranč}, prosim.|Sok z pomarańczy proszę.|Ta sama nazwa, tylko „nč” bez zmiękczenia.
limona|f|cytryna||o|Čaj z {limono}, prosim.|Herbatę z cytryną proszę.|Nie limonka! Limonka to „limeta”. „z limono” – narzędnik, końcówka -o jak nasze -ą.
jagoda|f|truskawka||f|{Jagoda} je rdeča.|Truskawka jest czerwona.|Fałszywy przyjaciel: „jagoda” to TRUSKAWKA. Czarna jagoda to „borovnica”.
borovnica|f|borówka, czarna jagoda||p|{Borovnica} raste v gozdu.|Borówka rośnie w lesie.|Od „bor” (las sosnowy), jak polska „borówka”.
češnja|f|czereśnia||p|Ta {češnja} je sladka.|Ta czereśnia jest słodka.|Region Goriška brda słynie z czereśni. Wiśnia to „višnja”.
grozdje|n|winogrona||p|{Grozdje} je poceni.|Winogrona są tanie.|Rzeczownik zbiorowy nijaki, por. polskie „grona”. Zawsze liczba pojedyncza: grozdje JE.
sliva|f|śliwka||p|Modra {sliva} je zrela.|Niebieska śliwka jest dojrzała.|Twarde s- zamiast ś-. Śliwowica to „slivovka”.
breskev|f|brzoskwinia|dopełniacz: breskve|p|Ta {breskev} je mehka.|Ta brzoskwinia jest miękka.|Żeńskie na -ev, jak cerkev (kościół). Końcowe v brzmi jak „u”.
paradižnik|m|pomidor||o|{Paradižnik} je rdeč.|Pomidor jest czerwony.|Od „paradiž” (raj): „rajski owoc”.
kumara|f|ogórek||o|Zelena {kumara}.|Zielony ogórek.|Inny źródłosłów niż „ogórek”; por. niemieckie dialektalne „Kukumer”.
korenje|n|marchew||p|{Korenje} je zdravo.|Marchew jest zdrowa.|Od „koren” (korzeń): zbiorowe „korzenie”. Jedna marchewka to „korenček”.
čebula|f|cebula||p|Juha s {čebulo}.|Zupa z cebulą.|č na początku (cz), choć po polsku c. „s čebulo”, bo przed bezdźwięczną spółgłoską jest „s”.
česen|m|czosnek||o|{Česen} je močen.|Czosnek jest mocny.|Ten sam rdzeń co „czosnek”, od „česati” (czesać): od podziału na ząbki.
solata|f|sałata; sałatka||p|Zelena {solata}, prosim.|Zieloną sałatę proszę.|Jedno słowo na roślinę i na sałatkę. Podaje się ją z olejem dyniowym (bučno olje).
gobe|p|grzyby|l. poj. goba|o|V gozdu so {gobe}.|W lesie są grzyby.|Por. polska „gąbka”: słoweńskie o odpowiada polskiemu ą. Słoweńcy to też naród grzybiarzy.
`);

UA._ADD('a1_stevila', 'a1x_stevila2', 'Liczby dalej i ilości', 'A1', `
ena|w|jeden, jedna (przy liczeniu)|en, ena, eno|p|{Ena}, dva, tri!|Raz, dwa, trzy!|Licząc, mówimy „ena”. Przy rzeczowniku zgadza się rodzaj: en čaj, ena kava, eno pivo.
nič celih|x|zero przecinek…|nič = zero|o|{Nič celih} pet litra.|Zero przecinek pięć litra.|Dosłownie „nic całych”. W mowie zero to „nič” albo „nula”.
dvanajst|w|dwanaście||p|Ura je {dvanajst}.|Jest dwunasta.|dva + na + (de)set. Schemat -najst odpowiada polskiemu -naście.
petnajst|w|piętnaście||p|To stane {petnajst} evrov.|To kosztuje piętnaście euro.|pet + najst. Od pięciu w górę rzeczownik stoi w dopełniaczu mnogim: evrov.
trideset|w|trzydzieści||p|Star sem {trideset} let.|Mam trzydzieści lat.|tri + deset. Wiek z „biti”: „jestem stary 30 lat”.
petindvajset|w|dwadzieścia pięć||o|Imam {petindvajset} evrov.|Mam dwadzieścia pięć euro.|Uwaga na kolejność: „pięć-i-dwadzieścia”, jak po niemiecku. Pisze się łącznie.
petdeset|w|pięćdziesiąt||p|{Petdeset} centov.|Pięćdziesiąt centów.|pet + deset. Nie myl z petnajst (15).
tisoč|w|tysiąc||p|{Tisoč} evrov je veliko.|Tysiąc euro to dużo.|Nie odmienia się. Rok: „dva tisoč šestindvajset” = 2026.
prvi|a|pierwszy|prva, prvo|p|To je moj {prvi} dan.|To jest mój pierwszy dzień.|v przed samogłoską wymawiane, r tworzy sylabę: [pər-vi].
drugi|a|drugi; inny|druga, drugo|t|{Drugi} avtobus je moj.|Drugi autobus jest mój.|Znaczy też „inny”. Porządkowe zapisuje się z kropką: 2. = drugi.
tretji|a|trzeci|tretja, tretje|p|Stanujem v {tretjem} nadstropju.|Mieszkam na trzecim piętrze.|„nadstropje” (piętro) = to, co „nad stropem”.
veliko|d|dużo||p|Imam {veliko} dela.|Mam dużo pracy.|Od „velik” (duży). Po nim dopełniacz: veliko dela, jak „dużo pracy”.
nekoliko|d|trochę, nieco||p|To je {nekoliko} drago.|To jest nieco drogie.|ne- + koliko (ile) = „ileś”. W mowie częściej „malo”.
polovica|f|połowa||p|{Polovica} je moja.|Połowa jest moja.|Od „pol” (pół). „Pol kilograma” = pół kilograma.
par|m|para; kilka||p|Imam {par} vprašanj.|Mam kilka pytań.|„Par” to para, ale w mowie także „parę”, jak po polsku.
številka|f|numer; cyfra||o|Moja telefonska {številka} je nova.|Mój numer telefonu jest nowy.|Od „število” (liczba), por. „šteti” (liczyć). Także rozmiar butów i ubrań.
`);

UA._ADD('a1_stevila', 'a1x_nakupi', 'Zakupy', 'A1', `
nakup|m|zakup|nakupi – zakupy|p|To je dober {nakup}.|To jest dobry zakup.|na- zamiast polskiego za-. „Iti po nakupih” = iść na zakupy.
cena|f|cena||t|{Cena} je visoka.|Cena jest wysoka.|Identycznie. „Znižana cena” = cena obniżona.
blagajna|f|kasa||o|Kje je {blagajna}?|Gdzie jest kasa?|Stary wyraz od „blago” (towar, dobra). Kasjerka to „blagajničarka”.
gotovina|f|gotówka||p|Plačam z {gotovino}.|Płacę gotówką.|Od „gotov” (gotowy), jak polska „gotówka”.
kartica|f|karta (płatnicza)||p|Lahko plačam s {kartico}?|Czy mogę zapłacić kartą?|-ica to zdrobnienie: „kartka”. „karta” to też bilet lub karta do gry.
plačati|v|zapłacić|plačam … plačajo; plačal|p|Kje {plačam}?|Gdzie mam zapłacić?|č zamiast polskiego c: plačam – płacę. Regularny typ -am.
stati|v|kosztować|stane; stal, stala|p|Koliko {stane} sir?|Ile kosztuje ser?|Jak dawne polskie „ile stoi?”. Drugi czasownik „stati” (stojim) = stać.
prodajalec|m|sprzedawca|prodajalka – sprzedawczyni|p|{Prodajalec} je prijazen.|Sprzedawca jest miły.|Od „prodajati” (sprzedawać). „prodajalna” = sklep, bardziej urzędowo.
trafika|f|kiosk||f|{Trafika} je na vogalu.|Kiosk jest na rogu.|Jak w dawnej Galicji: „trafika” sprzedawała tytoń. Tu kupisz bilety, gazety i doładowanie.
pekarna|f|piekarnia||p|{Pekarna} je odprta.|Piekarnia jest otwarta.|Od „peči” (piec). Kup w niej „burek” – ciasto z mięsem lub serem.
popust|m|zniżka, rabat||o|Imate {popust} za študente?|Mają państwo zniżkę dla studentów?|Od „popustiti” (popuścić): cena „popuszcza”.
velikost|f|rozmiar; wielkość||p|Katera {velikost} je to?|Jaki to rozmiar?|Rzeczowniki na -ost są żeńskie, jak polskie -ość: velikost – wielkość.
vrečka|f|torebka, reklamówka||p|Potrebujete {vrečko}?|Potrzebuje pan torebki?|Zdrobnienie od „vreča” (worek).
potrebovati|v|potrzebować|potrebujem … potrebujejo; potreboval|t|{Potrebujem} pomoč.|Potrzebuję pomocy.|-ovati → -ujem. Uwaga: łączy się z BIERNIKIEM (pomoč), nie z dopełniaczem.
steklenica|f|butelka||o|Ena {steklenica} vode.|Jedna butelka wody.|Od „steklo” (szkło) + -nica: „szklanica”.
kos|m|kawałek, sztuka||p|En {kos} kruha, prosim.|Jeden kawałek chleba proszę.|Por. polski „kęs”: słoweńskie o odpowiada nosówce ę/ą.
`);

UA._ADD('a1_druzina', 'a1x_druzina2', 'Dalsza rodzina i bliscy', 'A1', `
babica|f|babcia||p|Moja {babica} je stara osemdeset let.|Moja babcia ma osiemdziesiąt lat.|Zdrobnienie od „baba”. Znaczy też „położna”.
dedek|m|dziadek||p|{Dedek} pije kavo.|Dziadek pije kawę.|Polskie „dzia-” to słoweńskie „de-”: ded – dziad. „Dedek Mraz” = Dziadek Mróz.
stari starši|x|dziadkowie||o|Moji {stari starši} živijo na vasi.|Moi dziadkowie mieszkają na wsi.|Dosłownie „starzy rodzice”. „starši” (rodzice) to „starsi”.
vnuk|m|wnuk|vnukinja – wnuczka|t|Babica ima enega {vnuka}.|Babcia ma jednego wnuka.|v przed n brzmi jak „u”: [unuk]. W bierniku męskie osoby mają -a: vnuka.
teta|f|ciotka, ciocia||o|{Teta} živi v Celju.|Ciocia mieszka w Celju.|Por. kaszubskie i czeskie „teta”. Obejmuje siostrę matki i ojca.
stric|m|wujek, stryj||p|{Stric} ima kmetijo.|Wujek ma gospodarstwo.|Ten sam rdzeń co „stryj”, ale dziś to wujek z obu stron.
bratranec|m|kuzyn|sestrična – kuzynka|p|Moj {bratranec} je študent.|Mój kuzyn jest studentem.|Od „brat”. Kuzynka analogicznie od siostry: „sestrična”.
dojenček|m|niemowlę||o|{Dojenček} spi.|Niemowlę śpi.|Od „dojiti” (karmić piersią), por. „doić”.
prijateljica|f|przyjaciółka||p|Ana je moja {prijateljica}.|Ana jest moją przyjaciółką.|prijatelj + -ica. Cząstka -ica tworzy wiele nazw żeńskich: učiteljica, igralica.
punca|f|dziewczyna (też: partnerka)||o|Moja {punca} je iz Ptuja.|Moja dziewczyna jest z Ptuja.|Potoczne i bardzo częste. „Moj fant / moja punca” = mój chłopak / moja dziewczyna.
otroci|p|dzieci|l. poj. otrok|p|{Otroci} so v šoli.|Dzieci są w szkole.|Liczba mnoga od „otrok” z wymianą k → c. Polski „otrok” to dawny chłopiec; tu każde dziecko.
dvojčka|p|bliźnięta (dwoje)||o|Miha in Žan sta {dvojčka}.|Miha i Žan są bliźniakami.|Od „dvoj-” (dwój). Forma liczby podwójnej, bo to zawsze dwoje, i stąd czasownik „sta”.
samski|a|stanu wolnego, singiel|samska – o kobiecie|p|Ali si {samski}?|Czy jesteś singlem?|Od „sam”. Przeciwieństwo: poročen (żonaty) / poročena (zamężna).
ločen|a|rozwiedziony; oddzielny|ločena, ločeno|o|Moj stric je {ločen}.|Mój wujek jest rozwiedziony.|Od „ločiti” (rozłączyć). „Ločeni odpadki” = segregowane odpady.
skupina|f|grupa||p|Naša {skupina} je majhna.|Nasza grupa jest mała.|Od „skup” (razem), por. „skupić się”. „Skupaj” = razem.
`);

UA._ADD('a1_druzina', 'a1x_poklici', 'Zawody i praca', 'A1', `
poklic|m|zawód||o|Kaj si po {poklicu}?|Kim jesteś z zawodu?|Od „poklicati” (zawołać): dosłownie „powołanie”.
delo|n|praca||f|Moje {delo} je zanimivo.|Moja praca jest ciekawa.|Fałszywy przyjaciel: nie „dzieło”, choć rdzeń ten sam. Dzieło sztuki: „umetniško delo”.
delavec|m|pracownik, robotnik|delavka|o|{Delavec} dela v tovarni.|Robotnik pracuje w fabryce.|Od „delati” (robić, pracować). 1 maja to „praznik dela”.
tovarna|f|fabryka||f|{Tovarna} je zunaj mesta.|Fabryka jest poza miastem.|Fałszywy przyjaciel: to nie magazyn towarów. Por. czeskie „továrna”.
pisarna|f|biuro||p|Moja {pisarna} je v centru.|Moje biuro jest w centrum.|Od „pisati” + -arna (miejsce), jak pekarna, tovarna, knjigarna.
direktor|m|dyrektor|direktorica|t|{Direktor} ima sestanek.|Dyrektor ma spotkanie.|„di” czytamy twardo: d-i, nie „dźi”.
medicinska sestra|x|pielęgniarka||p|Ana je {medicinska sestra}.|Ana jest pielęgniarką.|Dosłownie „siostra medyczna”, jak nasze „siostro!” w szpitalu.
policist|m|policjant|policistka|p|{Policist} pomaga.|Policjant pomaga.|Końcówka -ist jak w turist, pianist. Policja to „policija”, numer 113.
kuhar|m|kucharz|kuharica – kucharka|p|{Kuhar} je iz Italije.|Kucharz jest z Włoch.|Od „kuhati” (gotować). „kuharica” to także książka kucharska.
voznik|m|kierowca|voznica|p|{Voznik} avtobusa je prijazen.|Kierowca autobusu jest miły.|Od „voziti” (wozić, prowadzić), por. „woźnica”.
kmet|m|rolnik||f|{Kmet} ima krave.|Rolnik ma krowy.|To nie „kmieć” z historii feudalizmu, lecz zwykły, współczesny rolnik.
odvetnik|m|adwokat|odvetnica|o|{Odvetnik} je drag.|Adwokat jest drogi.|Od dawnego „odvet” (odpowiedź, obrona), por. „odwet”.
novinar|m|dziennikarz|novinarka|p|{Novinar} piše članek.|Dziennikarz pisze artykuł.|Od „novina” (nowina, wiadomość).
igralec|m|aktor; gracz|igralka|p|{Igralec} je znan.|Aktor jest znany.|Od „igrati” (grać), znaczy i aktora, i zawodnika: nogometni igralec.
upokojenec|m|emeryt|upokojenka|o|Moj dedek je {upokojenec}.|Mój dziadek jest emerytem.|Od „pokoj” (spokój): ktoś, kto ma już spokój.
podjetje|n|firma, przedsiębiorstwo||o|To je veliko {podjetje}.|To jest duża firma.|Dosłownie „przed-się-wzięcie”: pod + jeti (wziąć).
`);

UA._ADD('a1_pridevniki', 'a1x_nasprotja', 'Przeciwieństwa', 'A1', `
vroč|a|gorący|vroča, vroče|o|Čaj je {vroč}.|Herbata jest gorąca.|Por. polskie „wrzeć, wrzątek”. Po miękkim č nijaki ma -e: vroče.
mrzel|a|bardzo zimny|mrzla, mrzlo|p|Voda je {mrzla}.|Woda jest zimna.|Por. „zmarznięty, marznąć”. Końcowe l w „mrzel” brzmi jak „u”.
hladen|a|chłodny, zimny|hladna, hladno|p|{Hladno} pivo, prosim.|Zimne piwo proszę.|Ruchome „e”: hladen, ale hladna – jak polskie „pies – psa”.
topel|a|ciepły|topla, toplo|p|Danes je {topel} dan.|Dziś jest ciepły dzień.|Por. „topić, roztopić” i czeskie „teplý”.
odprt|a|otwarty|odprta, odprto|o|Muzej je {odprt}.|Muzeum jest otwarte.|Od „odpreti”. „muzej” jest męski, dlatego „odprt”. Na drzwiach: ODPRTO.
zaprt|a|zamknięty|zaprta, zaprto|p|V nedeljo je trgovina {zaprta}.|W niedzielę sklep jest zamknięty.|Od „zapreti”. W Słowenii większość sklepów w niedzielę naprawdę jest zamknięta!
poln|a|pełny|polna, polno|p|Kozarec je {poln}.|Szklanka jest pełna.|Polskie „eł” to tu „ol”: poln – pełny, volk – wilk. Wymowa: [poun].
prazen|a|pusty|prazna, prazno|f|Avtobus je {prazen}.|Autobus jest pusty.|Nie „prażony”! To nasze „próżny”: prazen – próżny (-ra- wobec -ró-).
čist|a|czysty|čista, čisto|t|Hotel je {čist}.|Hotel jest czysty.|č = cz. „čisto” znaczy też „całkiem”: čisto nov = całkiem nowy.
umazan|a|brudny|umazana, umazano|p|Avto je {umazan}.|Samochód jest brudny.|Czyli „umazany”. Tu to zwykłe słowo na „brudny”.
glasen|a|głośny|glasna, glasno|p|Glasba je {glasna}.|Muzyka jest głośna.|Od „glas” (głos). Polskie „głoś-” to tu „glas-”: bez zmiany a → o.
tih|a|cichy|tiha, tiho|p|Naša ulica je {tiha}.|Nasza ulica jest cicha.|Polskie ci- to słoweńskie ti-: tih – cichy. „Tiho!” = cicho!
kratek|a|krótki|kratka, kratko|p|Film je {kratek}.|Film jest krótki.|Polskie „-ró-” wobec słoweńskiego „-ra-”: krótki – kratek, głowa – glava.
širok|a|szeroki|široka, široko|p|Reka je {široka}.|Rzeka jest szeroka.|š = sz. Przeciwieństwo: ozek (wąski).
ozek|a|wąski|ozka, ozko|p|Ulica je {ozka}.|Ulica jest wąska.|o zamiast polskiego „wą-”: ozek – wąski. Ten sam prasłowiański rdzeń z nosówką.
močen|a|mocny, silny|močna, močno|p|Kava je {močna}.|Kawa jest mocna.|Od „moč” (moc). Polskie c to tu č: moc – moč, noc – noč.
šibek|a|słaby (siłowo)|šibka, šibko|f|Signal je {šibek}.|Sygnał jest słaby.|Nie „szybki”! Od „šiba” (rózga): giętki jak gałązka. Szybki to „hiter”.
`);

UA._ADD('a1_pridevniki', 'a1x_barve', 'Kolory i wygląd', 'A1', `
barva|f|kolor||p|Katera {barva} je to?|Jaki to kolor?|Por. polska „barwa”. Tu to codzienne słowo; także farba do ścian i włosów.
rumen|a|żółty|rumena, rumeno|f|Banana je {rumena}.|Banan jest żółty.|Fałszywy przyjaciel: „rumiany” kojarzy się z czerwienią, a to ŻÓŁTY.
rjav|a|brązowy|rjava, rjavo|f|Medved je {rjav}.|Niedźwiedź jest brązowy.|Od „rja” (rdza): kolor rdzawy, czyli brązowy.
siv|a|szary; siwy|siva, sivo|f|Nebo je {sivo}.|Niebo jest szare.|To samo słowo co „siwy”, ale obejmuje też szarość.
oranžen|a|pomarańczowy|oranžna, oranžno|p|{Oranžna} torba je moja.|Pomarańczowa torba jest moja.|Z francuskiego „orange”, ž jak w „żart”.
vijoličen|a|fioletowy|vijolična, vijolično|p|Cvet je {vijoličen}.|Kwiat jest fioletowy.|Od „vijolica” (fiołek), jak polskie „fioletowy” od łacińskiej „viola”.
roza|w|różowy|nieodmienny|p|To je {roza} majica.|To jest różowa koszulka.|Nie odmienia się: roza majica, roza avto. Podobnie „bež” (beżowy).
temen|a|ciemny|temna, temno|p|Soba je {temna}.|Pokój jest ciemny.|Polskie „ciem-” to tu „tem-”: ta sama prawidłowość co tih – cichy.
svetel|a|jasny|svetla, svetlo|p|Stanovanje je {svetlo}.|Mieszkanie jest jasne.|Od „svetloba” (światło). „Svetlo modra” = jasnoniebieska.
suh|a|chudy; suchy|suha, suho|f|Moj brat je {suh}.|Mój brat jest chudy.|Dwa znaczenia: suchy i chudy. O człowieku to „chudy”.
debel|a|gruby|debela, debelo|f|Ta knjiga je {debela}.|Ta książka jest gruba.|Nie ma nic wspólnego z „debilem”. O ludziach brzmi tak samo niegrzecznie jak „gruby”.
okrogel|a|okrągły|okrogla, okroglo|p|Miza je {okrogla}.|Stół jest okrągły.|Polskie „ą” to słoweńskie „o”: okrogel – okrągły.
las|m|włos|lasje – włosy|f|Imam rjave {lase}.|Mam brązowe włosy.|Fałszywy przyjaciel: „las” to WŁOS. Drzewny las to „gozd”.
brada|f|broda; podbródek||p|Dedek ima belo {brado}.|Dziadek ma białą brodę.|-ra- wobec polskiego -ro-: brada – broda, vrata – wrota.
enak|a|taki sam, jednakowy|enaka, enako|o|Najina avtomobila sta {enaka}.|Nasze (dwa) auta są takie same.|Od „en” (jeden). „najin” = nasz, gdy właścicieli jest dwoje.
različen|a|różny|različna, različno|p|Mnenja so {različna}.|Opinie są różne.|raz- + lik, por. „rozliczny”. Przeciwieństwo: enak.
`);

UA._ADD('a1_pridevniki', 'a1x_obleka', 'Ubrania', 'A1', `
obleka|f|sukienka; ubranie||p|Ta {obleka} je lepa.|Ta sukienka jest ładna.|Od „obleči” (ubrać), por. „oblec, obleczenie”. Zwykle sukienka; o mężczyźnie: garnitur.
srajca|f|koszula||f|{Srajca} je bela.|Koszula jest biała.|Najsłynniejsze słoweńskie słowo, które bawi Polaków. Zupełnie neutralne! Wymowa: sraj-ca.
majica|f|koszulka, T-shirt||p|Modra {majica} je moja.|Niebieska koszulka jest moja.|Zdrobnienie od „maja” (podkoszulek). „majica s kratkimi rokavi” = z krótkim rękawem.
hlače|p|spodnie||o|{Hlače} so predolge.|Spodnie są za długie.|Tylko liczba mnoga, jak po polsku. „Kratke hlače” = szorty; pre- = za, zbyt.
krilo|n|spódnica; skrzydło||f|{Krilo} je kratko.|Spódnica jest krótka.|Dwa znaczenia: skrzydło (por. „skrzydło, kryło”) i spódnica.
plašč|m|płaszcz||t|Ta {plašč} je topel.|Ten płaszcz jest ciepły.|šč = szcz: wymowa niemal polska.
jakna|f|kurtka||o|Kje je moja {jakna}?|Gdzie jest moja kurtka?|Ta sama rodzina co angielskie „jacket”.
pulover|m|sweter||p|{Pulover} je siv.|Sweter jest szary.|Por. polski „pulower”. Zapinany to „jopa” albo „jopica”.
čevelj|m|but|čevlji – buty|o|Ta {čevelj} je premajhen.|Ten but jest za mały.|Por. dawne polskie „trzewik”. Ruchome „e”: čevelj, ale čevlji.
nogavice|p|skarpetki; pończochy||p|{Nogavice} so črne.|Skarpetki są czarne.|Od „noga”: por. „nogawice”. W Słowenii to nie część spodni, lecz skarpety.
kapa|f|czapka||p|Pozimi nosim {kapo}.|Zimą noszę czapkę.|Por. polska „kapa, czapka, kapelusz”. „kapo” – biernik.
klobuk|m|kapelusz||p|Dedkov {klobuk} je star.|Kapelusz dziadka jest stary.|Por. polski „kłobuk”: dawne wysokie nakrycie głowy.
šal|m|szalik||p|{Šal} je dolg.|Szalik jest długi.|š = sz, por. „szal”.
rokavice|p|rękawiczki||p|{Rokavice} so tople.|Rękawiczki są ciepłe.|Od „rokav” (rękaw), a ten od „roka” (ręka). Słoweńskie o = polskie ę.
nositi|v|nosić|nosim … nosijo; nosil|t|Rad {nosim} črno.|Lubię nosić czarne.|Jak po polsku, także o ubraniach. Akcent: no-SI-ti.
obleči|v|ubrać, założyć|oblečem … oblečejo; oblekel, oblekla|p|{Oblečem} plašč.|Zakładam płaszcz.|Bezokoliczniki na -či (obleči, reči, peči) odpowiadają polskim na -c (oblec, rzec, piec).
`);

UA._ADD('a1_kje', 'a1x_kraji', 'Miejsca w mieście i w kraju', 'A1', `
vas|f|wieś||p|Moja {vas} je majhna.|Moja wieś jest mała.|Żeńskie jak „wieś”. Uwaga: „vas” to także „was” (biernik od vi).
restavracija|f|restauracja||t|Smo v {restavraciji}.|Jesteśmy w restauracji.|au → av jak w „avto”. Tradycyjna karczma to „gostilna”.
hotel|m|hotel||t|Sem v {hotelu}.|Jestem w hotelu.|Miejscownik męski ma -u: v hotelu, v muzeju, na trgu.
bolnišnica|f|szpital||p|Ana dela v {bolnišnici}.|Ana pracuje w szpitalu.|Od „bolan” (chory) + -nica (miejsce). W mowie też „bolnica”.
knjižnica|f|biblioteka||o|Knjiga je v {knjižnici}.|Książka jest w bibliotece.|Od „knjiga”, g → ž. Księgarnia to „knjigarna”: łatwo pomylić!
gledališče|n|teatr||p|Smo v {gledališču}.|Jesteśmy w teatrze.|gledati (patrzeć) + -išče (miejsce): „patrzalnia”.
kino|n|kino||t|Danes sem v {kinu}.|Dziś jestem w kinie.|Inaczej niż w dawnej polszczyźnie, odmienia się regularnie: v kinu.
park|m|park||t|Otroci so v {parku}.|Dzieci są w parku.|Miejscownik -u: v parku. W Lublanie najbardziej znany to park Tivoli.
univerza|f|uniwersytet||p|{Univerza} je v Ljubljani.|Uniwersytet jest w Lublanie.|Rodzaj żeński. Wydział to „fakulteta”.
vrtec|m|przedszkole||o|Sin je v {vrtcu}.|Syn jest w przedszkolu.|„Ogródek” od „vrt” – kalka niemieckiego Kindergarten. Ruchome e: vrtec – vrtca.
občina|f|gmina; urząd gminy||p|{Občina} je na trgu.|Urząd gminy jest na rynku.|Od „obči” (wspólny, ogólny), por. „obcować”. Słowenia ma ponad 200 gmin.
policija|f|policja||t|Kje je {policija}?|Gdzie jest policja?|-ija = polskie -ja. Numer alarmowy policji: 113, ogólny: 112.
tržnica na prostem|x|targ na świeżym powietrzu||o|To je {tržnica na prostem}.|To jest targ na świeżym powietrzu.|„na prostem” = na wolnym powietrzu, od „prost” (wolny).
kmetija|f|gospodarstwo rolne||p|Živijo na {kmetiji}.|Mieszkają w gospodarstwie.|Od „kmet” (rolnik). „Turistična kmetija” to agroturystyka: świetne jedzenie!
nadstropje|n|piętro||o|Soba je v prvem {nadstropju}.|Pokój jest na pierwszym piętrze.|„Nad stropem”. Uwaga: „v” nadstropju, a nie „na”. Parter to „pritličje”.
`);

UA._ADD('a1_kje', 'a1x_polozaj', 'Położenie i kierunki', 'A1', `
pri|w|przy; u||t|Sem {pri} zdravniku.|Jestem u lekarza.|Znaczy i „przy”, i „u kogoś”: pri Ani = u Any. Z miejscownikiem.
pred|w|przed||t|Avto je {pred} hišo.|Samochód jest przed domem.|Z narzędnikiem, jak po polsku: pred hišo – przed domem.
za|w|za; dla||p|Vrt je {za} hišo.|Ogród jest za domem.|Dwa znaczenia: „za” (gdzie?) i „dla” (za koga?): darilo ZA Ano = prezent DLA Any.
pod|w|pod||t|Mačka je {pod} mizo.|Kot jest pod stołem.|Jak po polsku, z narzędnikiem: pod mizo.
nad|w|nad||t|Slika je {nad} posteljo.|Obraz jest nad łóżkiem.|Jak po polsku, z narzędnikiem.
med|w|między; podczas||f|Banka je {med} pošto in šolo.|Bank jest między pocztą a szkołą.|Nie miód? Też: „med” to również miód! O czasie: med tednom = w tygodniu.
zraven|d|obok||o|Sedi {zraven}!|Siadaj obok!|Od „raven” (równy): „z równej strony”. Potocznie też „poleg”.
notri|d|w środku||p|Mama je {notri}.|Mama jest w środku.|Por. polskie „wnętrze”. „noter” = do środka.
zunaj|d|na zewnątrz||p|Otroci so {zunaj}.|Dzieci są na dworze.|Por. „z zewnątrz”. „ven” = na zewnątrz (dokąd?).
zgoraj|d|na górze||p|Spalnica je {zgoraj}.|Sypialnia jest na górze.|z + gora. „gor” = do góry, w mowie potocznej.
spodaj|d|na dole||p|Kuhinja je {spodaj}.|Kuchnia jest na dole.|Od „spod”, por. „spód”. Przeciwieństwo: zgoraj.
sever|m|północ (kierunek)||o|Avstrija je na {severu}.|Austria jest na północy.|Prasłowiańska nazwa zimnego wiatru, jak rosyjskie „siewier”. Północ (godzina) to „polnoč”.
jug|m|południe (kierunek)||o|Hrvaška je na {jugu}.|Chorwacja jest na południu.|Stąd „Jugosławia” – kraj południowych Słowian. Południe (godzina) to „poldne”.
vzhod|m|wschód||p|Ptuj je na {vzhodu}.|Ptuj jest na wschodzie.|vz + hod: „wzejście” słońca, jak polski „wschód”.
zahod|m|zachód||p|Morje je na {zahodu}.|Morze jest na zachodzie.|za + hod, zupełnie jak „zachód”.
vogal|m|róg (ulicy), kąt||o|Kavarna je na {vogalu}.|Kawiarnia jest na rogu.|Por. polski „węgieł”: róg budynku.
stran|f|strona||p|Banka je na desni {strani}.|Bank jest po prawej stronie.|Żeńskie bez -a. Znaczy też stronę w książce i internetową: spletna stran.
`);

UA._ADD('a1_preteklik', 'a1x_glagoli2', 'Czasowniki na każdy dzień', 'A1', `
početi|v|robić (o czynnościach)|počnem … počnejo; počel, počela|f|Kaj si {počel} včeraj?|Co robiłeś wczoraj?|Nie „począć” dziecko! „Kaj počneš?” = co porabiasz?
jemati|v|brać|jemljem … jemljejo; jemal|p|Včeraj sem {jemal} zdravila.|Wczoraj brałem leki.|Por. dawne polskie „jąć, imać”. Dokonane: vzeti (wziąć).
nesti|v|nieść|nesem … nesejo; nesel, nesla|t|Ana je {nesla} torbo.|Ana niosła torbę.|Jak po polsku, ale męski imiesłów to „nesel” [nesəu] z wstawnym e.
dobiti|v|dostać, otrzymać|dobim … dobijo; dobil|f|{Dobil} sem darilo.|Dostałem prezent.|Fałszywy przyjaciel: nie „dobić”! Zupełnie codzienne słowo: dostać.
izgubiti|v|zgubić|izgubim … izgubijo; izgubil|p|{Izgubila} sem telefon.|Zgubiłam telefon.|iz- odpowiada polskiemu z-: izgubiti – zgubić. „Izgubil sem se” = zgubiłem się.
odpotovati|v|wyjechać (w podróż)|odpotujem … odpotujejo; odpotoval|o|Včeraj so {odpotovali}.|Wczoraj wyjechali.|od + potovati (podróżować). -ovati → -ujem.
prihajati|v|przychodzić; pochodzić|prihajam … prihajajo; prihajal|p|{Prihajam} iz Krakova.|Pochodzę z Krakowa.|Niedokonane od „priti”. Tak grzecznie mówisz, skąd jesteś.
ostati|v|zostać|ostanem … ostanejo; ostal|p|Včeraj smo {ostali} doma.|Wczoraj zostaliśmy w domu.|Bez „z”: ostati – zostać. Por. „ostatni, ostoja”.
sedeti|v|siedzieć|sedim … sedijo; sedel, sedela|p|Dolgo smo {sedeli} v kavarni.|Długo siedzieliśmy w kawiarni.|de zamiast „dzie”: sedeti – siedzieć. Usiąść to „sesti”.
stopiti|v|wejść, stanąć (zrobić krok)|stopim … stopijo; stopil|f|{Stopil} sem v sobo.|Wszedłem do pokoju.|Nie „stopić”! Od „stopa”: zrobić krok. (Stopić masło też istnieje: ten sam zapis.)
srečati|v|spotkać|srečam … srečajo; srečal|o|{Srečal} sem starega prijatelja.|Spotkałem starego przyjaciela.|Od tego „sreča” (szczęście): to, co człowieka „spotyka”.
telefonirati|v|telefonować|telefoniram … telefonirajo; telefoniral|p|Včeraj sem {telefoniral} mami.|Wczoraj dzwoniłem do mamy.|Celownik: komu? mami. Częściej „poklicati” z biernikiem: poklical sem mamo.
poklicati|v|zawołać; zadzwonić|pokličem … pokličejo; poklical|o|{Pokliči} me jutri!|Zadzwoń do mnie jutro!|Wymiana c → č: poklicati – pokličem. Zapamiętaj razem z „poklic” (zawód, powołanie).
pokazati|v|pokazać|pokažem … pokažejo; pokazal|t|Ana mi je {pokazala} mesto.|Ana pokazała mi miasto.|z → ž jak po polsku: pokazać – pokażę.
slišati|v|słyszeć|slišim … slišijo; slišal|p|Nisem {slišal}.|Nie usłyszałem.|Sam odbiór dźwięku; słuchać uważnie to „poslušati”.
umiti se|v|umyć się|umijem se; umil se|p|Zjutraj sem se {umil}.|Rano się umyłem.|i zamiast polskiego y. „Umiti si zobe” = umyć (sobie) zęby.
`);

UA._ADD('a1_preteklik', 'a1x_zivali', 'Zwierzęta', 'A1', `
žival|f|zwierzę|živali – zwierzęta|o|Krava je {žival}.|Krowa jest zwierzęciem.|Od „živ” (żywy): „żywina”. Rodzaj żeński mimo spółgłoski.
mačka|f|kot; kotka||o|{Mačka} je spala na kavču.|Kot spał na kanapie.|Podstawowa nazwa jest żeńska. Kocur to „maček”, i tak się też mówi na kaca!
konj|m|koń||t|{Konj} je bel.|Koń jest biały.|nj = ń. Lipicany, słynne białe konie, pochodzą ze słoweńskiej Lipicy.
krava|f|krowa||p|{Krava} daje mleko.|Krowa daje mleko.|-ra- wobec polskiego -ro-: krava – krowa.
svinja|f|świnia||t|Kmet je imel deset {svinj}.|Rolnik miał dziesięć świń.|Bez zmiękczenia na początku: s-vi-nja. Wieprzowina to „svinjina”.
ovca|f|owca||t|{Ovca} je na travniku.|Owca jest na łące.|v przed c brzmi jak „u”: [ou-ca].
koza|f|koza||t|{Koza} je pojedla solato.|Koza zjadła sałatę.|Uwaga na haczyk: koza (koza) – koža (skóra).
kokoš|f|kura||p|{Kokoš} je na dvorišču.|Kura jest na podwórku.|Por. polska „kokosz”. Żeńskie bez -a.
ptica|f|ptak||p|{Ptica} poje.|Ptak śpiewa.|Rodzaj żeński, por. „ptica” w dawnej poezji. „poje” od „peti” (śpiewać).
medved|m|niedźwiedź||p|V gozdu smo videli {medveda}.|W lesie widzieliśmy niedźwiedzia.|Pierwotnie „miodojad”: med + jeść. Polacy przekręcili m- na n-. W Słowenii żyje ich kilkaset i więcej.
volk|m|wilk||p|{Volk} živi v gozdu.|Wilk żyje w lesie.|ol = polskie „il/eł”: volk – wilk, poln – pełny. Wymowa [vouk].
lisica|f|lis||p|{Lisica} je pametna.|Lis jest mądry.|Zwykła nazwa gatunku jest żeńska. Por. polska „lisica”.
zajec|m|zając||p|{Zajec} je hiter.|Zając jest szybki.|ą zanikło: zajec – zając. Ruchome e: zajec – zajca. „zajček” = zajączek.
miš|f|mysz||p|Mačka je ujela {miš}.|Kot złapał mysz.|Żeńskie jak „mysz”. Miš to też myszka komputerowa (miška).
čebela|f|pszczoła||p|{Čebela} dela med.|Pszczoła robi miód.|Ten sam prasłowiański wyraz co „pszczoła”. Światowy Dzień Pszczół (20 maja) to pomysł Słowenii.
kača|f|wąż||o|Na poti je bila {kača}.|Na ścieżce był wąż.|Skojarzenie: wąż „kąsa”. Żmija to „gad” albo „modras”.
drevo|n|drzewo|l. mn. drevesa|p|{Drevo} je staro.|Drzewo jest stare.|Liczba mnoga z -es-: drevesa, por. polskie „niebiosa” od „niebo”.
roža|f|kwiat||f|Ta {roža} je lepa.|Ten kwiat jest ładny.|Fałszywy przyjaciel: „roža” to DOWOLNY kwiat. Róża to „vrtnica”.
`);

UA._ADD('a1_cas', 'a1x_meseci', 'Miesiące i pory roku', 'A1', `
januar|m|styczeń|januarja; v januarju|o|V {januarju} je mraz.|W styczniu jest mróz.|Dziś używa się nazw łacińskich. Dawne „prosinec” zobaczysz w ludowych kalendarzach.
februar|m|luty|v februarju|o|{Februar} je kratek.|Luty jest krótki.|Miejscownik -ju: v februarju. 8 lutego to święto kultury, Prešernov dan.
marec|m|marzec|v marcu|p|{Marec} je hladen.|Marzec jest chłodny.|Ruchome e: marec – v marcu, jak marzec – w marcu.
april|m|kwiecień|v aprilu|o|{April} je muhast.|Kwiecień jest kapryśny.|1 kwietnia: „prvi april”, także okrzyk przy żartach.
maj|m|maj|v maju|t|Prvi {maj} je praznik.|Pierwszy maja jest świętem.|Jak po polsku. 1 i 2 maja to w Słowenii dni wolne.
junij|m|czerwiec|v juniju|o|Šola se konča v {juniju}.|Szkoła kończy się w czerwcu.|Odróżniaj: juNij (czerwiec) i juLij (lipiec).
julij|m|lipiec|v juliju|o|V {juliju} gremo na morje.|W lipcu jedziemy nad morze.|„gremo na morje” – ruch, więc biernik: na morje.
avgust|m|sierpień|v avgustu|o|{Avgust} je vroč.|Sierpień jest gorący.|au → av: avgust, avto, Avstrija.
september|m|wrzesień|v septembru|o|Šola se začne {septembra}.|Szkoła zaczyna się we wrześniu.|„septembra” (dopełniacz) = we wrześniu; można też „v septembru”.
oktober|m|październik|v oktobru|o|{Oktober} je lep mesec.|Październik jest ładnym miesiącem.|Ruchome e: oktober – oktobra.
november|m|listopad|v novembru|o|{November} je siv.|Listopad jest szary.|11 listopada to „martinovanje”: święto młodego wina.
december|m|grudzień|v decembru|o|Božič je {decembra}.|Boże Narodzenie jest w grudniu.|W grudniu dzieci odwiedzają aż trzej: Miklavž, Božiček i Dedek Mraz.
mesec|m|miesiąc; księżyc||p|Ta {mesec} je dolg.|Ten miesiąc jest długi.|Dwa znaczenia: miesiąc i księżyc, tak jak w dawnej polszczyźnie.
leto|n|rok||f|To {leto} je bilo dobro.|Ten rok był dobry.|Fałszywy przyjaciel: „leto” to ROK. Lato to „poletje”. Por. „pięć lat”.
pomlad|f|wiosna|spomladi – wiosną|o|{Pomlad} je lepa.|Wiosna jest ładna.|po + mlad: „od-młodzenie” przyrody. Żeńskie bez -a.
poletje|n|lato|poleti – latem|p|{Poletje} je vroče.|Lato jest gorące.|po + leto. „Leto” samo znaczy rok.
jesen|f|jesień|jeseni – jesienią|t|{Jesen} je zlata.|Jesień jest złota.|Żeńskie jak po polsku. Twarde s i n.
zima|f|zima|pozimi – zimą|t|{Zima} je bila dolga.|Zima była długa.|Identycznie jak po polsku.
`);

UA._ADD('a1_cas', 'a1x_vreme', 'Pogoda i pory dnia', 'A1', `
sneg|m|śnieg||p|Pada {sneg}.|Pada śnieg.|Polskie „ie” to „e”, a ś jest twarde: sneg. „Pada sneg” dokładnie jak po polsku.
dežuje|x|pada deszcz|od: deževati|o|Danes {dežuje}.|Dziś pada deszcz.|Od „dež” (deszcz). Jedno słowo zamiast dwóch, jak angielskie „it rains”.
veter|m|wiatr|dopełniacz: vetra|p|Danes je močan {veter}.|Dziś jest silny wiatr.|Najsłynniejszy słoweński wiatr to „burja”: lodowata bora na Primorskiej.
oblak|m|chmura||p|Na nebu je {oblak}.|Na niebie jest chmura.|Por. „obłok”. Oblačno = pochmurno.
sončno|d|słonecznie||p|Jutri bo {sončno}.|Jutro będzie słonecznie.|Od „sonce”. W prognozie zobaczysz też: oblačno, deževno, megla.
megla|f|mgła||p|Zjutraj je v Ljubljani {megla}.|Rano w Lublanie jest mgła.|Lublana leży w kotlinie i jesienią słynie z mgieł.
toplo|d|ciepło||p|Zunaj je {toplo}.|Na dworze jest ciepło.|„Toplo mi je” = ciepło mi: celownik + je.
mraz|m|mróz||p|Ponoči je bil {mraz}.|W nocy był mróz.|-ra- wobec -ró-: mraz – mróz. „Zebe me” = marznę.
stopinja|f|stopień (temperatury)||p|Zunaj je pet {stopinj}.|Na dworze jest pięć stopni.|Rodzaj żeński. Minus pięć: „minus pet stopinj”.
dan|m|dzień|dnevi – dni|p|To je lep {dan}.|To jest piękny dzień.|Odmiana: dan, dneva, dva dneva / dni. Wracają tu znajome „dni”.
jutro|n|ranek||f|{Jutro} je hladno.|Ranek jest chłodny.|To NIE nasze „jutro” (jutri). Jutro = poranek.
večer|m|wieczór||p|{Večer} je tih.|Wieczór jest cichy.|„zvečer” = wieczorem, „nocoj” = dziś wieczorem / tej nocy.
dopoldne|d|przed południem||o|{Dopoldne} sem v službi.|Przed południem jestem w pracy.|do + poldne (południe): „do południa”.
ponoči|d|w nocy||p|{Ponoči} dežuje.|W nocy pada deszcz.|po + noč. Podobnie „podnevi” = w dzień.
zgodaj|d|wcześnie||o|Danes sem vstal {zgodaj}.|Dziś wstałem wcześnie.|Przeciwieństwo: „pozno” (późno).
pozno|d|późno||p|Je že {pozno}.|Jest już późno.|Bez zmiękczenia: poz-no. „Bolje pozno kot nikoli” = lepiej późno niż wcale.
vsak dan|x|codziennie||p|{Vsak dan} pijem kavo.|Codziennie piję kawę.|„vsak” = każdy: vsak dan, vsaka ura, vsako leto.
konec tedna|x|weekend||p|{Konec tedna} sem doma.|W weekend jestem w domu.|„Koniec tygodnia”. Potocznie „vikend”, ale vikend to też domek letniskowy!
`);
