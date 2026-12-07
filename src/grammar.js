/* ============================================================
   GRAMATYKA – jedna mini-lekcja na każdą lekcję ścieżki (unit).
   quiz: [pytanie, [opcje], indeks poprawnej, wyjaśnienie]          – wybór
         [pytanie, null, 'odpowiedź|wariant', wyjaśnienie, podpowiedź] – wpisywanie
   Lekcja zaliczona od 75%. Następna lekcja ścieżki otwiera się, gdy
   zaliczysz gramatykę I poznasz 70% słów.
   ============================================================ */
var UA = window.UA || (window.UA = {});
UA.GRAMMAR = [
  { id: 'g_czytanie', unit: 'a1_zdravo', t: 'Jak czytać po słoweńsku',
    b: '<p>Dobra wiadomość: słoweński używa alfabetu łacińskiego i <b>czyta się prawie tak, jak się pisze</b>. Ma 25 liter – nie ma w nim q, w, x, y ani polskich ą, ę, ł, ó, ś, ź, ć, ń. Trzy litery z daszkiem (tzw. strešica) zastępują nasze dwuznaki:</p>' +
      '<table class="tbl"><tr><th>słoweński</th><th>polski</th><th>przykład</th></tr><tr><td><b>č</b></td><td>cz</td><td>večer – wieczór</td></tr><tr><td><b>š</b></td><td>sz</td><td>šola – szkoła</td></tr><tr><td><b>ž</b></td><td>ż</td><td>žena – żona</td></tr><tr><td><b>c</b></td><td>c</td><td>cena – cena</td></tr><tr><td><b>h</b></td><td>ch</td><td>hvala – dziękuję</td></tr><tr><td><b>v</b></td><td>w</td><td>voda – woda</td></tr><tr><td><b>lj, nj</b></td><td>miękkie l, ń</td><td>ljubezen, konj</td></tr></table>' +
      '<p><b>Dlaczego tak?</b> W XIX w. Słoweńcy przyjęli pisownię chorwackiego reformatora Ljudevita Gaja (tzw. gajica), wzorowaną na czeskiej. Daszek nad literą to czeski pomysł – stąd č, š, ž zamiast polskich cz, sz, ż.</p>' +
      '<p><b>Trzy pułapki dla Polaka:</b></p><ul><li><b>i nie zmiękcza</b>: <i>sin</i> czytaj „sin”, nie „siń”; <i>nič</i> – „nicz”, nie „ńicz”.</li><li><b>l i v przed spółgłoską lub na końcu</b> często brzmią jak polskie <b>ł</b> (u̯): <i>bil</i> [biu̯], <i>delal</i> [ˈdeːlau̯], <i>nov</i> [nɔu̯].</li><li><b>e bywa nieme</b> – tzw. polglasnik, krótkie „y/ə”: <i>pes</i> [pəs], <i>sem</i> [səm]; a <b>r</b> może tworzyć sylabę: <i>trg</i> [tərk], <i>črn</i> [tʃərn].</li></ul>' +
      '<p>Pozdrowienia zależą od pory dnia: <b>dobro jutro</b> (rano), <b>dober dan</b> (w dzień), <b>dober večer</b> (wieczorem). Zauważ: <i>dobrO</i> jutro (jutro jest nijakie), <i>dobER</i> dan (dan jest męski).</p>',
    quiz: [
      ['Jak przeczytasz „hvala”?', ['chwala', 'hwala', 'wala'], 0, 'h = polskie ch, v przed samogłoską = w.'],
      ['Jak zapiszesz po słoweńsku polskie „cz”?', null, 'č', '„cz” to jedna litera: č (večer, čaj).', 'jedna litera z daszkiem'],
      ['„jutro” po słoweńsku znaczy…', ['jutro (następny dzień)', 'ranek', 'wieczór'], 1, 'Dobro jutro = dzień dobry rano. Jutro (dzień) = jutri.'],
      ['Jak czytać „sin” (syn)?', ['siń', 'sin – twarde s, czyste i', 'szyn'], 1, 'W słoweńskim s, n, c przed i NIE miękną.'],
      ['Wieczorem witasz się słowami…', ['Dober dan', 'Dobro jutro', 'Dober večer'], 2, 'večer = wieczór.'],
      ['Napisz „dobranoc” po słoweńsku.', null, 'lahko noč|lahko noc', 'Lahko noč – dosłownie „lekka noc”.', 'dwa słowa: lekka + noc']
    ] },

  { id: 'g_biti', unit: 'a1_jaz', t: 'biti – być, i zaimki osobowe',
    b: '<p>Czasownik <b>biti</b> (być) w czasie teraźniejszym. Porównaj z polskim:</p>' +
      '<table class="tbl"><tr><th></th><th>liczba poj.</th><th>podwójna</th><th>mnoga</th></tr><tr><td>1.</td><td>jaz <b>sem</b> – jestem</td><td>midva <b>sva</b></td><td>mi <b>smo</b> – jesteśmy</td></tr><tr><td>2.</td><td>ti <b>si</b> – jesteś</td><td>vidva <b>sta</b></td><td>vi <b>ste</b> – jesteście</td></tr><tr><td>3.</td><td>on/ona/ono <b>je</b> – jest</td><td>onadva <b>sta</b></td><td>oni <b>so</b> – są</td></tr></table>' +
      '<p><b>Dlaczego to brzmi znajomo?</b> Staropolskie „jeśm, jeś, jest, jesmy, jeście, są” to te same słowa! Po polsku przetrwały jako końcówki: był<b>em</b>, był<b>eś</b>, byli<b>śmy</b>. Słoweński zachował je jako osobne słówka (i użyje ich w czasie przeszłym – lekcja 11).</p>' +
      '<p><b>Zaimki zwykle pomijamy</b> – osobę pokazuje czasownik: <i>Sem Marcin. Sem iz Poljske.</i> „Jaz, ti…” dodajemy dla podkreślenia: <i>Jaz sem Poljak, on je Slovenec.</i></p>' +
      '<p><b>Szyk:</b> krótkie formy (sem, si, je…) nie lubią początku zdania. Pytanie bez zaimka zaczyna się od „Ali”: <i>Ali si utrujen?</i> albo zaimek idzie na koniec: <i>Od kod si ti?</i></p>' +
      '<p><b>Grzeczność:</b> do obcych mówimy na <b>vi</b> (jak francuskie vous): <i>Od kod ste?</i> = Skąd pan(i) jest? Nie ma odpowiednika „pan/pani + 3. osoba”.</p>' +
      '<p>Po „biti” stoi <b>mianownik</b>, nie narzędnik: <i>Sem Poljak</i> (Jestem Polakiem), <i>Ona je učiteljica</i> (Ona jest nauczycielką).</p>',
    quiz: [
      ['Ti ___ iz Ljubljane.', ['sem', 'si', 'je'], 1, 'ti → si (ty jesteś).'],
      ['Mi ___ Poljaki.', null, 'smo', 'mi → smo (my jesteśmy).', 'my jesteśmy'],
      ['Oni ___ v službi.', ['so', 'ste', 'sta'], 0, 'oni → so (oni są).'],
      ['Jak grzecznie zapytasz obcą osobę „Skąd pan jest?”', ['Od kod si?', 'Od kod ste?', 'Od kod je gospod?'], 1, 'Do obcych – forma „vi”: ste.'],
      ['Jestem Polakiem. → Sem …', ['Poljakom', 'Poljak', 'Poljaka'], 1, 'Po „biti” mianownik: Sem Poljak.'],
      ['Ona ___ iz Maribora.', null, 'je', 'on/ona/ono → je.', '3. osoba']
    ] },

  { id: 'g_rod', unit: 'a1_rod', t: 'Rodzaj rzeczownika: po końcówce',
    b: '<p>Jak po polsku są trzy rodzaje – i prawie zawsze <b>rozpoznasz je po końcówce</b>:</p>' +
      '<table class="tbl"><tr><th>rodzaj</th><th>końcówka</th><th>przykłady</th><th>„ten”</th></tr><tr><td><span class="g-der">męski</span></td><td>spółgłoska</td><td>stol, avto*, čaj</td><td><b>ta</b> stol</td></tr><tr><td><span class="g-die">żeński</span></td><td>-a</td><td>miza, hiša, soba</td><td><b>ta</b> miza</td></tr><tr><td><span class="g-das">nijaki</span></td><td>-o, -e</td><td>okno, mesto, morje</td><td><b>to</b> okno</td></tr></table>' +
      '<p><b>Uwaga 1:</b> „ten” i „ta” brzmią w słoweńskim tak samo: <b>ta</b> stol, <b>ta</b> miza – ale <b>to</b> okno. Rodzaj zdradza więc przymiotnik: <i>ta stol je nov, ta miza je nova, to okno je novo</i>.</p>' +
      '<p><b>Uwaga 2 – wyjątki:</b> żeńskie na spółgłoskę – jak po polsku: <i>noč</i> (noc), <i>stvar</i> (rzecz), <i>sol</i> (sól), <i>pomoč</i>, <i>jesen</i>. Męskie na -o lub -e: <i>avto</i>, <i>oče</i> (ojciec) – tu decyduje znaczenie lub pochodzenie.</p>' +
      '<p><b>Uwaga 3 – rodzaj inny niż po polsku:</b> <i>miza</i> (stół) jest żeńska, <i>soba</i> (pokój) – żeńska, <i>banka</i> (bank) – żeńska, <i>čaj</i> (herbata) – męski, <i>muzej</i> (muzeum) – męski. Dlatego aplikacja koloruje rodzaj: <span class="g-der">męski</span>, <span class="g-die">żeński</span>, <span class="g-das">nijaki</span>.</p>' +
      '<p>Słowa <b>tylko w liczbie mnogiej</b> – jak polskie „drzwi”: <i>vrata</i> (drzwi), <i>starši</i> (rodzice), <i>počitnice</i> (wakacje).</p>',
    quiz: [
      ['Jaki rodzaj ma „mesto” (miasto)?', ['męski', 'żeński', 'nijaki'], 2, '-o → nijaki: to mesto.'],
      ['Jaki rodzaj ma „miza” (stół)?', ['męski', 'żeński', 'nijaki'], 1, '-a → żeński, choć polski „stół” jest męski.'],
      ['Uzupełnij: ___ okno je odprto.', null, 'to', 'Nijaki: to okno.', 'ta czy to?'],
      ['Które słowo jest żeńskie, choć kończy się spółgłoską?', ['stol', 'noč', 'telefon'], 1, 'noč – jak polska noc.'],
      ['„avto” jest…', ['nijaki, bo -o', 'męski – wyjątek', 'żeński'], 1, 'avto – męski: moj nov avto.'],
      ['Ta soba je ___ (nowy).', ['nov', 'nova', 'novo'], 1, 'soba – żeńska → nova.']
    ] },

  { id: 'g_ne', unit: 'a1_ne', t: 'Pytania i przeczenie',
    b: '<p><b>Pytanie tak/nie</b> zaczyna się od <b>ali</b> – to dokładne „czy”: <i>Ali govoriš slovensko?</i> W mowie potocznej „ali” często znika i zostaje sama intonacja: <i>Govoriš slovensko?</i></p>' +
      '<p><b>Słowa pytające:</b> kdo (kto), kaj (co), kje (gdzie), kam (dokąd), od kod (skąd), kdaj (kiedy), zakaj (dlaczego), kako (jak), koliko (ile).</p>' +
      '<p><b>Przeczenie</b> to <b>ne</b> przed czasownikiem – jak po polsku: <i>Ne razumem.</i> Ale trzy najczęstsze czasowniki <b>zrastają się</b> z „ne”:</p>' +
      '<table class="tbl"><tr><td>sem → <b>nisem</b></td><td>nie jestem</td></tr><tr><td>je → <b>ni</b></td><td>nie jest / nie ma</td></tr><tr><td>imam → <b>nimam</b></td><td>nie mam</td></tr><tr><td>hočem → <b>nočem</b></td><td>nie chcę</td></tr></table>' +
      '<p>Pełna odmiana: <i>nisem, nisi, ni, nisva, nista, nismo, niste, niso</i>. Nigdy nie mów „ne sem”!</p>' +
      '<p><b>Dlaczego?</b> To stare zrosty – ne + jesm → nisem. W polskim podobnie zrosło się „nie ma” (gwarowe „ni ma”).</p>' +
      '<p><b>Podwójne przeczenie</b> działa jak po polsku: <i><b>Nič ne</b> vem. <b>Nikoli ne</b> pijem kave.</i> A po przeczeniu – <b>dopełniacz</b>: <i>Imam čas → Nimam časa. Ni kruha.</i></p>',
    quiz: [
      ['Zaprzecz: „Sem utrujen.” → ___ utrujen.', null, 'nisem', 'ne + sem = nisem.', 'jedno słowo'],
      ['„Nie mam czasu.”', ['Ne imam čas.', 'Nimam časa.', 'Nimam čas.'], 1, 'nimam + dopełniacz (časa).'],
      ['Jak zapytasz „Dokąd idziesz?”', ['Kje greš?', 'Kam greš?', 'Od kod greš?'], 1, 'Dokąd = kam; gdzie = kje.'],
      ['„Nic nie rozumiem.”', ['Nič razumem.', 'Nič ne razumem.', 'Ne nič razumem.'], 1, 'Podwójne przeczenie jak po polsku.'],
      ['„Danes ga ___ doma.” (Dziś nie ma go w domu.)', null, 'ni', 'je → ni.', 'przeczenie od „je”'],
      ['Czym zaczniesz pytanie „Czy mówisz po słoweńsku?”', ['Ali', 'Kaj', 'Da'], 0, 'ali = czy.']
    ] },

  { id: 'g_glagoli', unit: 'a1_glagoli', t: 'Czas teraźniejszy: trzy typy, jedne końcówki',
    b: '<p>Słoweńska odmiana jest <b>prostsza niż polska</b>: wszystkie czasowniki mają <b>te same końcówki</b>, różni się tylko samogłoska przed nimi (a, i, e).</p>' +
      '<table class="tbl"><tr><th>osoba</th><th>końcówka</th><th>-AM: delati</th><th>-IM: govoriti</th><th>-EM: piti</th></tr>' +
      '<tr><td>jaz</td><td>-m</td><td>dela<b>m</b></td><td>govori<b>m</b></td><td>pije<b>m</b></td></tr><tr><td>ti</td><td>-š</td><td>dela<b>š</b></td><td>govori<b>š</b></td><td>pije<b>š</b></td></tr><tr><td>on/ona</td><td>–</td><td>dela</td><td>govori</td><td>pije</td></tr><tr><td>midva</td><td>-va</td><td>dela<b>va</b></td><td>govori<b>va</b></td><td>pije<b>va</b></td></tr><tr><td>mi</td><td>-mo</td><td>dela<b>mo</b></td><td>govori<b>mo</b></td><td>pije<b>mo</b></td></tr><tr><td>vi</td><td>-te</td><td>dela<b>te</b></td><td>govori<b>te</b></td><td>pije<b>te</b></td></tr><tr><td>oni</td><td>-jo</td><td>dela<b>jo</b></td><td>govori<b>jo</b></td><td>pije<b>jo</b></td></tr></table>' +
      '<p><b>Skąd wiedzieć, który typ?</b> Słowniki podają formę „jaz” – i tak warto się uczyć (aplikacja pokazuje ją w formach). Typowe wzory: <i>-ati → -am</i> (delati, imeti→imam), <i>-iti → -im</i> (govoriti, živeti→živim), <i>-ovati → -ujem</i> (stanovati → stanujem, jak polskie kupować → kupuję).</p>' +
      '<p><b>Porównaj z polskim:</b> „robię, robisz, robi, robimy, robicie, robią” – po słoweńsku 1. osoba zawsze kończy się na <b>-m</b> (jak nasze „mam, wiem, jem”), a 3. os. lm. na <b>-jo</b>.</p>' +
      '<p><b>Języki</b> mówimy przysłówkiem bez „po”: <i>govorim slovensko, poljsko, angleško</i>. <b>se</b> (= się) stoi na drugim miejscu: <i>Slovensko <b>se</b> učim.</i></p>',
    quiz: [
      ['Mi ___ (delati) v Krakovu.', null, 'delamo', 'delati → mi delamo.', 'końcówka -mo'],
      ['Oni ___ slovensko. (govoriti)', ['govorijo', 'govorimo', 'govorite'], 0, 'oni → -jo: govorijo.'],
      ['Kje ___ (ty, stanovati)?', null, 'stanuješ', '-ovati → -ujem: stanuješ.', '-ovati → -uj-'],
      ['Ti ___ kavo? (piti)', ['piješ', 'pijem', 'pije'], 0, 'ti → -š.'],
      ['Jak powiesz „mówię po polsku”?', ['Govorim po poljsko.', 'Govorim poljsko.', 'Govorim poljščina.'], 1, 'Języki – przysłówek bez „po”.'],
      ['Vi ___ angleško? (razumeti)', null, 'razumete', 'vi → -te: razumete.', 'końcówka -te']
    ] },

  { id: 'g_tozilnik', unit: 'a1_kava', t: 'Biernik: kavo, prosim!',
    b: '<p>Biernik (kogo? co?) to przypadek zamawiania, kupowania i lubienia. Dobra wiadomość: zmienia się głównie <b>rodzaj żeński</b>.</p>' +
      '<table class="tbl"><tr><th>rodzaj</th><th>mianownik</th><th>biernik</th><th>reguła</th></tr><tr><td>żeński</td><td>kava, voda</td><td>kav<b>o</b>, vod<b>o</b></td><td>-a → -o</td></tr><tr><td>męski (rzecz)</td><td>čaj, sok</td><td>čaj, sok</td><td>bez zmian</td></tr><tr><td>męski (osoba, zwierzę)</td><td>brat, pes</td><td>brat<b>a</b>, ps<b>a</b></td><td>+ -a</td></tr><tr><td>nijaki</td><td>pivo, vino</td><td>pivo, vino</td><td>bez zmian</td></tr></table>' +
      '<p><b>Dlaczego -o?</b> Polskie „kawę” kończyło się nosówką ę. W słoweńskim nosówki zniknęły i zamieniły się w <b>o</b> lub <b>e</b> (ręka → roka, pięć → pet). Stąd: kawę → kavo. Wystarczy zapamiętać: <b>polskie -ę = słoweńskie -o</b>.</p>' +
      '<p>Przymiotnik i liczebnik też biorą -o: <i><b>eno</b> veliko kavo</i>, <i>črno kavo</i>.</p>' +
      '<p><b>Jak zamawiać:</b></p><ul><li><i>Eno kavo, prosim.</i> – Jedną kawę, proszę.</li><li><i>Rad bi čaj.</i> – Chciałbym herbatę (kobieta: <i>rada bi</i>).</li><li><i>Še en kozarec vode.</i> – Jeszcze szklankę wody (po „kozarec” – dopełniacz: vode).</li><li><i>Račun, prosim!</i> – Rachunek, proszę!</li></ul>',
    quiz: [
      ['Eno ___, prosim. (kava)', null, 'kavo', 'Żeński -a → -o.', 'biernik żeński'],
      ['Rad bi ___ (čaj).', ['čaja', 'čaj', 'čajo'], 1, 'Męski nieżywotny – bez zmian.'],
      ['Kobieta powie „chciałabym”:', ['rad bi', 'rada bi', 'radi bi'], 1, 'rad (m.), rada (ż.).'],
      ['Imam ___ (brat) in sestro.', ['brat', 'brata', 'brato'], 1, 'Męski żywotny – biernik = -a.'],
      ['___ pivo, prosim. (jedno)', null, 'eno', 'pivo nijakie → eno.', 'en / ena / eno'],
      ['Polskie „-ę” w bierniku to po słoweńsku zwykle…', ['-e', '-o', '-a'], 1, 'Nosówka ę zamieniła się w o.']
    ] },

  { id: 'g_stevila', unit: 'a1_stevila', t: 'Liczby: 1 evro, 2 evra, 3 evri, 5 evrov',
    b: '<p>Liczebniki 1–10: <i>ena, dva, tri, štiri, pet, šest, sedem, osem, devet, deset</i>. 11–19: <i>enajst, dvanajst, trinajst…</i> (-najst ← „na deset”, jak polskie „-naście”). Dziesiątki: <i>dvajset, trideset, štirideset, petdeset…</i>; 100 sto, 1000 tisoč.</p>' +
      '<p><b>Liczby złożone mówimy „od tyłu”</b>, jak Niemcy: <i>enaindvajset</i> = jeden-i-dwadzieścia (21), <i>petinštirideset</i> = 45. Piszemy w jednym słowie.</p>' +
      '<p><b>Co stoi po liczebniku?</b> Prawie jak po polsku, tylko z dodatkowym przypadkiem dla 2:</p>' +
      '<table class="tbl"><tr><th>ile</th><th>forma</th><th>męski</th><th>żeński</th></tr><tr><td>1</td><td>mianownik lp.</td><td>en evr<b>o</b></td><td>ena kav<b>a</b></td></tr><tr><td>2</td><td><b>liczba podwójna</b></td><td>dva evr<b>a</b></td><td>dve kav<b>i</b></td></tr><tr><td>3–4</td><td>mianownik lm.</td><td>trije evr<b>i</b></td><td>tri kav<b>e</b></td></tr><tr><td>5+</td><td>dopełniacz lm.</td><td>pet evr<b>ov</b></td><td>pet kav</td></tr></table>' +
      '<p><b>Dlaczego?</b> Prasłowiański miał liczbę podwójną dla par. Polski ją stracił (zostały ślady: „dwa”, „oczy”, „ręce”), słoweński – zachował. Reguła „5+ = dopełniacz” jest wspólna: pięć euro – <i>pet evrov</i>, pięć kaw – <i>pet kav</i>.</p>' +
      '<p><b>Ceny:</b> <i>Koliko stane?</i> – Ile kosztuje? <i>To stane pet evrov.</i> Jeśli rzeczy jest kilka: <i>Koliko stanejo?</i></p><p class="muted small">Uwaga: „trzy” przy męskich osobach i rzeczach w mianowniku to <i>trije</i> (trije evri), przy żeńskich i nijakich – <i>tri</i>.</p>',
    quiz: [
      ['To stane dva ___ (evro).', ['evri', 'evra', 'evrov'], 1, '2 → liczba podwójna: dva evra.'],
      ['To stane pet ___ (evro).', null, 'evrov', '5+ → dopełniacz lm.', '5 i więcej'],
      ['Jak powiesz 21?', ['dvajset ena', 'enaindvajset', 'dvajsetinena'], 1, 'Najpierw jedności: ena-in-dvajset.'],
      ['Dve ___ (kava), prosim.', null, 'kavi', 'Liczba podwójna żeńska: -i.', 'liczba podwójna'],
      ['Ile kosztuje? →', ['Koliko je?', 'Koliko stane?', 'Kaj stane?'], 1, 'stane – od „stati” (kosztować).'],
      ['„petnajst” to…', ['50', '15', '5'], 1, '-najst = -naście.']
    ] },

  { id: 'g_dvojina', unit: 'a1_druzina', t: 'Liczba podwójna (dvojina)',
    b: '<p>To najbardziej znana cecha słoweńskiego: <b>osobna forma dla dwóch</b>. Używa się jej zawsze, gdy chodzi o dokładnie dwie osoby lub rzeczy – i trzeba jej używać, bo liczba mnoga o dwóch brzmi dla Słoweńca dziwnie.</p>' +
      '<table class="tbl"><tr><th></th><th>zaimek</th><th>biti</th><th>delati</th></tr><tr><td>my dwoje</td><td><b>midva</b> (ż. medve)</td><td>sva</td><td>dela<b>va</b></td></tr><tr><td>wy dwoje</td><td><b>vidva</b> (ż. vidve)</td><td>sta</td><td>dela<b>ta</b></td></tr><tr><td>oni dwoje</td><td><b>onadva</b> (ż. onidve)</td><td>sta</td><td>dela<b>ta</b></td></tr></table>' +
      '<p><b>Rzeczowniki w dualu</b> (mianownik): męskie <b>-a</b> (dva brata, dva evra), żeńskie <b>-i</b> (dve sestri, dve kavi), nijakie <b>-i</b> (dve okni, dve pivi).</p>' +
      '<p><b>Dlaczego słoweński to zachował?</b> Liczba podwójna była w prasłowiańskim. Polszczyzna porzuciła ją w XVI w. – zostały po niej skamieliny: <i>oczy, uszy, ręce</i> (dawne formy podwójne!), „dwa” zamiast „dwoje”, przysłowie „Szli dwa koty, pospołu jako bracia”… Słoweński (i łużycki) zachowały dual w pełni.</p>' +
      '<p><b>Kiedy używać?</b> Gdy mówisz o sobie i jednej osobie (z żoną, z kolegą): <i>Midva greva v kino.</i> Przy liczebniku 2 i słowie <i>oba/obe</i>: <i>Obe roki me bolita.</i> (Bolą mnie obie ręce.)</p>' +
      '<p>Zaimek dzierżawczy „nasz (dwojga)”: <i>najin</i> – <i>najin sin</i> (nasz syn).</p>',
    quiz: [
      ['Midva ___ poročena. (biti)', ['smo', 'sva', 'sta'], 1, 'midva → sva.'],
      ['Onadva ___ v Ljubljani. (živeti)', null, 'živita', 'onadva → -ta: živita.', 'końcówka -ta'],
      ['Imam dva ___ (brat).', ['brate', 'brata', 'bratov'], 1, 'Dual męski: -a.'],
      ['Imam dve ___ (sestra).', null, 'sestri', 'Dual żeński: -i.', 'dual żeński'],
      ['Jak powiesz „my dwoje idziemy”?', ['mi gremo', 'midva greva', 'midva gremo'], 1, 'Zaimek i czasownik w dualu: midva greva.'],
      ['Które polskie słowo jest śladem dawnej liczby podwójnej?', ['nogi', 'oczy', 'palce'], 1, 'oczy, uszy, ręce – dawne formy podwójne.']
    ] },

  { id: 'g_pridevniki', unit: 'a1_pridevniki', t: 'Przymiotnik zgadza się z rzeczownikiem',
    b: '<p>Przymiotnik ma trzy końcówki rodzaju – jak po polsku, tylko <b>męski jest krótki</b> (bez -y):</p>' +
      '<table class="tbl"><tr><th>męski</th><th>żeński</th><th>nijaki</th><th>lm. (m.)</th></tr><tr><td>nov avto</td><td>nov<b>a</b> hiša</td><td>nov<b>o</b> mesto</td><td>nov<b>i</b> avti</td></tr><tr><td>lep dan</td><td>lep<b>a</b> soba</td><td>lep<b>o</b> jutro</td><td>lep<b>i</b> dnevi</td></tr></table>' +
      '<p><b>Dlaczego krótki?</b> W prasłowiańskim były dwie formy: krótka (nov) i długa (novъjь). Polski uogólnił długą (nowy), a słoweński używa krótkiej. Stare krótkie formy mamy w polskim jeszcze w „rad, wesół, gotów, zdrów”.</p>' +
      '<p><b>Ruchome e:</b> gdy męski kończy się dwiema spółgłoskami, wchodzi między nie „e”: <i>dober</i> (ale dobra, dobro), <i>majhen</i> – majhna, <i>težek</i> – težka. To jak polskie „pies – psa” w odwrotną stronę.</p>' +
      '<p><b>Forma określona na -i</b> (tylko męski): gdy mówimy o konkretnym, znanym egzemplarzu lub w nazwach: <i>zeleni čaj</i> (zielona herbata jako rodzaj), <i>Ljubljanski grad</i>, <i>ta veliki</i> (ten duży). Na początek wystarczy wiedzieć, że istnieje.</p>' +
      '<p>Po „biti” przymiotnik też się zgadza: <i>Miza je nov<b>a</b>. Okno je odprt<b>o</b>. Vrata so zaprt<b>a</b>.</i></p>',
    quiz: [
      ['To je ___ hiša. (lep)', ['lep', 'lepa', 'lepo'], 1, 'hiša – żeńska → lepa.'],
      ['Morje je ___. (moder)', null, 'modro', 'morje – nijakie → modro (e znika).', 'nijaki, ruchome e'],
      ['Imam ___ avto. (nov)', ['nov', 'nova', 'novo'], 0, 'avto – męski → nov.'],
      ['Żeńska forma „majhen” to…', ['majhena', 'majhna', 'majhno'], 1, 'Ruchome e znika: majhna.'],
      ['Ta soba je ___ (velik).', null, 'velika', 'soba – żeńska.', 'żeński'],
      ['Dlaczego „dober”, a nie „dobr”?', ['to błąd druku', 'ruchome e rozdziela dwie spółgłoski na końcu', 'to forma żeńska'], 1, 'b + r na końcu → dober.']
    ] },

  { id: 'g_mestnik', unit: 'a1_kje', t: 'Gdzie? Miejscownik po v i na',
    b: '<p>Na pytanie <b>kje?</b> (gdzie?) odpowiadamy <b>v</b> lub <b>na</b> + miejscownik. Końcówki są proste:</p>' +
      '<table class="tbl"><tr><th>rodzaj</th><th>mianownik</th><th>miejscownik</th></tr><tr><td>męski</td><td>trg, center</td><td>na trg<b>u</b>, v centr<b>u</b></td></tr><tr><td>żeński</td><td>šola, pošta</td><td>v šol<b>i</b>, na pošt<b>i</b></td></tr><tr><td>nijaki</td><td>mesto, morje</td><td>v mest<b>u</b>, na morj<b>u</b></td></tr></table>' +
      '<p><b>Porównaj z polskim:</b> „w szkole, na poczcie, w mieście” – po słoweńsku zawsze <b>-i</b> dla żeńskich i <b>-u</b> dla męskich i nijakich. Żadnych wymian typu „szkoła → szkole, Kraków → Krakowie”!</p>' +
      '<p><b>v czy na?</b> Zwykle jak po polsku, ale z kilkoma różnicami: <i><b>na</b> pošti, <b>na</b> postaji, <b>na</b> recepciji, <b>na</b> Bledu, <b>na</b> Poljskem</i> (w Polsce!), <i><b>na</b> deželi</i> (na wsi). Wyspy, góry, place, stacje → na.</p>' +
      '<p><b>Gdzie vs dokąd:</b> te same przyimki z <b>biernikiem</b> oznaczają kierunek: <i>Sem v šoli</i> (jestem w szkole) – <i>Grem v šolo</i> (idę do szkoły). Pytamy wtedy <b>kam?</b></p>' +
      '<p><b>Wskazówki:</b> levo / desno (w lewo / w prawo), na levi / na desni (po lewej / po prawej), naravnost (prosto), tukaj / tam.</p>',
    quiz: [
      ['Sem v ___ (trgovina).', null, 'trgovini', 'Żeński: -a → -i.', 'żeński -i'],
      ['Hotel je v ___ (center).', ['centeru', 'centru', 'centri'], 1, 'Męski -u, ruchome e znika.'],
      ['„W Polsce” po słoweńsku to…', ['v Poljski', 'na Poljskem', 'v Poljsko'], 1, 'Poljska to przymiotnik – stąd „na Poljskem”.'],
      ['Grem v ___ (šola). – dokąd?', ['šoli', 'šolo', 'šola'], 1, 'Kierunek → biernik: v šolo.'],
      ['Čakam na ___ (postaja).', null, 'postaji', 'na + miejscownik żeński.', 'gdzie? -i'],
      ['„Prosto” (kierunek) to…', ['prosto', 'naravnost', 'desno'], 1, 'naravnost = prosto; prosto = swobodnie!']
    ] },

  { id: 'g_preteklik', unit: 'a1_preteklik', t: 'Czas przeszły: imiesłów na -l + sem',
    b: '<p>Czas przeszły buduje się z dwóch części: <b>krótkiej formy biti</b> (sem, si, je…) i <b>imiesłowu na -l</b>, który odmienia się przez rodzaj i liczbę.</p>' +
      '<table class="tbl"><tr><th></th><th>mężczyzna</th><th>kobieta</th></tr><tr><td>jaz</td><td>sem delal</td><td>sem delala</td></tr><tr><td>ti</td><td>si delal</td><td>si delala</td></tr><tr><td>on / ona</td><td>je delal</td><td>je delala</td></tr><tr><td>mi</td><td>smo delali</td><td>smo delale</td></tr><tr><td>oni / one</td><td>so delali</td><td>so delale</td></tr></table>' +
      '<p><b>To jest staropolski!</b> W XV w. mówiło się „robił jeśm, robił jeś” – potem „jeśm” zrosło się z imiesłowem w „robiłem”. Słoweński zatrzymał się na etapie „robił jeśm”. Dlatego: <b>delal sem = robiłem</b> (dosłownie „robił jestem”).</p>' +
      '<p><b>Wymowa:</b> końcowe -l w męskim brzmi jak polskie ł: <i>delal</i> [ˈdeːlau̯], <i>bil</i> [biu̯]. Ten sam dźwięk co w „robił”!</p>' +
      '<p><b>Szyk:</b> „sem, si, je…” stoi na <b>drugim miejscu</b> w zdaniu: <i>Včeraj <b>sem</b> bil doma.</i> Jeśli zdanie zaczyna się od imiesłowu: <i>Bil <b>sem</b> doma.</i> Bez zaimka nie zaczynamy od „sem”!</p>' +
      '<p><b>Przeczenie:</b> <i>nisem bil, ni prišla</i> (ne + sem = nisem). <b>Nieregularne imiesłowy:</b> iti → šel/šla, priti → prišel/prišla, jesti → jedel, reči → rekel/rekla, videti → videl.</p>',
    quiz: [
      ['Wczoraj byłem w domu. → Včeraj ___ bil doma.', null, 'sem', 'sem na drugim miejscu.', 'jaz → ?'],
      ['Ana ___ (kupiti) kruh.', ['je kupil', 'je kupila', 'sem kupila'], 1, 'Ona → je + forma żeńska.'],
      ['Imiesłów od „iti” (on):', null, 'šel', 'Nieregularny: šel / šla – jak „szedł”.', 'jak polskie „szedł”'],
      ['„Nie byłam tam.” (kobieta)', ['Nisem bila tam.', 'Ne sem bila tam.', 'Nisem bil tam.'], 0, 'nisem + forma żeńska.'],
      ['Mi ___ delali. (biti)', ['smo', 'sem', 'so'], 0, 'mi → smo.'],
      ['Które zdanie ma poprawny szyk?', ['Sem bil včeraj doma.', 'Včeraj sem bil doma.', 'Včeraj bil sem doma.'], 1, 'sem na drugim miejscu, po „včeraj”.']
    ] },

  { id: 'g_cas', unit: 'a1_cas', t: 'Kiedy? Dni, godziny, pory dnia',
    b: '<p><b>Dni tygodnia</b> piszemy małą literą. „W poniedziałek” = <b>v</b> + biernik: <i>v ponedeljek, v torek, v četrtek, v petek</i> (męskie – bez zmian), <i>v sredo, v soboto, v nedeljo</i> (żeńskie: -a → -o, jak „w środę”).</p>' +
      '<p><b>Która godzina?</b> <i>Koliko je ura?</i> – <i>Ura je osem.</i> (Jest ósma.) Liczebnik główny, nie porządkowy.</p>' +
      '<p><b>O której?</b> <i>ob</i> + miejscownik: <i>ob enih, ob dveh, ob treh, ob štirih, ob petih, ob osmih</i>. Brzmi skomplikowanie, ale to ta sama końcówka <b>-ih</b> prawie wszędzie (od 5 w górę: petih, šestih, sedmih, osmih, devetih, desetih).</p>' +
      '<p><b>Pułapka „pol”:</b> <i>pol osmih</i> = <b>7:30</b>, nie 8:30! Dokładnie jak polskie „wpół do ósmej” – liczymy do następnej godziny. <i>Četrt na osem</i> = 7:15 (kwadrans „na” ósmą), <i>tri četrt na osem</i> = 7:45.</p>' +
      '<p><b>Pory dnia</b> to przysłówki: <i>zjutraj</i> (rano – od „jutro” = ranek!), <i>dopoldne</i> (przed południem), <i>opoldne</i> (w południe), <i>popoldne</i>, <i>zvečer</i>, <i>ponoči</i> (w nocy).</p>' +
      '<p><b>Okresy bez przyimka</b> (biernik czasu): <i>ta teden</i> (w tym tygodniu), <i>naslednji teden</i>, <i>vsak dan</i> (codziennie).</p>',
    quiz: [
      ['„W środę” to…', ['v sreda', 'v sredo', 'v sredi'], 1, 'Żeński w bierniku: -o.'],
      ['Ura je pol osmih. To znaczy…', ['8:30', '7:30', '8:00'], 1, 'Jak „wpół do ósmej”.'],
      ['Pridem ___ osmih. (o ósmej)', null, 'ob', 'ob + miejscownik.', 'przyimek godziny'],
      ['„Rano” po słoweńsku:', ['jutri', 'zjutraj', 'zvečer'], 1, 'Od „jutro” = ranek.'],
      ['V ___ (sobota) gremo na izlet.', null, 'soboto', 'v + biernik: soboto.', 'biernik żeński'],
      ['Jak zapytać „Która godzina?”', ['Kaj je ura?', 'Koliko je ura?', 'Kdaj je ura?'], 1, 'Dosłownie „ile jest godzina”.']
    ] },

  { id: 'g_prihodnjik', unit: 'a2_prihodnjik', t: 'Czas przyszły: bom + imiesłów na -l',
    b: '<p>Czas przyszły to <b>bom</b> (czas przyszły od biti) + <b>imiesłów na -l</b> – dokładnie jak polskie „będę robił”:</p>' +
      '<table class="tbl"><tr><th>osoba</th><th>biti (przyszły)</th><th>przykład</th></tr><tr><td>jaz</td><td>bom</td><td>bom delal(a) – będę robił(a)</td></tr><tr><td>ti</td><td>boš</td><td>boš prišel – przyjdziesz</td></tr><tr><td>on / ona</td><td>bo</td><td>bo deževalo – będzie padać</td></tr><tr><td>midva</td><td>bova</td><td>bova šla – pójdziemy (we dwoje)</td></tr><tr><td>mi</td><td>bomo</td><td>bomo videli – zobaczymy</td></tr><tr><td>vi</td><td>boste</td><td>boste jedli – będziecie jeść</td></tr><tr><td>oni</td><td>bodo</td><td>bodo kupili – kupią</td></tr></table>' +
      '<p><b>Najważniejsza różnica z polskim:</b> u nas czasowniki dokonane mają czas przyszły prosty („kupię, zrobię, przyjdę”). W słoweńskim <b>wszystkie</b> czasowniki tworzą przyszły z „bom”: <i>Jutri <b>bom kupil</b> kruh.</i> (Jutro kupię chleb.) Forma „kupim” istnieje, ale używa się jej głównie w zdaniach z „če”, „ko” i w pytaniach typu „Kaj kupim?”.</p>' +
      '<p>Samo „bom” znaczy „będę”: <i>Jutri bom doma.</i> Przeczenie: <i>ne bom, ne boš…</i> (bez zrostu!): <i>Ne bom prišel.</i></p>' +
      '<p><b>Czas w przyszłości:</b> <i>čez</i> + biernik = za (čez eno uro – za godzinę), <i>naslednji teden</i>, <i>jutri</i>, <i>poleti</i>.</p>',
    quiz: [
      ['Jutri ___ doma. (ja)', null, 'bom', 'Przyszły od biti: bom.', 'będę'],
      ['„Kupię chleb.” (mężczyzna)', ['Kupim kruh.', 'Bom kupil kruh.', 'Bom kupim kruh.'], 1, 'Przyszły z „bom” + imiesłów.'],
      ['Oni ___ prišli. (przyjdą)', ['bomo', 'bodo', 'boste'], 1, 'oni → bodo.'],
      ['„Nie przyjdę.” (kobieta)', null, 'ne bom prišla', 'ne bom + imiesłów żeński.', 'ne + bom + -la'],
      ['„Za godzinę” to…', ['čez eno uro', 'za eno uro', 'po eni uri'], 0, 'čez + biernik.'],
      ['Midva ___ šla na morje.', ['bomo', 'bova', 'bosta'], 1, 'midva → bova.']
    ] },

  { id: 'g_rodilnik', unit: 'a2_hrana', t: 'Dopełniacz: ni kruha, kilogram jabolk',
    b: '<p>Dopełniacz (kogo? czego?) używamy w tych samych miejscach co po polsku:</p><ul><li>po <b>przeczeniu</b>: <i>Ni kruha. Ne jem mesa. Nimam časa.</i></li><li>po <b>miarach i ilościach</b>: <i>kilogram krompirja, kozarec vode, malo časa, veliko ljudi</i></li><li>po <b>przyimkach</b>: <i>brez</i> (bez), <i>iz</i> (z), <i>od</i>, <i>do</i>, <i>blizu</i>: <i>brez mleka, iz Poljske, do centra</i></li><li>po liczebnikach <b>od 5</b>: <i>pet evrov</i></li></ul>' +
      '<table class="tbl"><tr><th>rodzaj</th><th>mianownik</th><th>dopełniacz lp.</th><th>dopełniacz lm.</th></tr><tr><td>męski</td><td>kruh, sir</td><td>kruh<b>a</b>, sir<b>a</b></td><td>kruh<b>ov</b></td></tr><tr><td>żeński</td><td>riba, voda</td><td>rib<b>e</b>, vod<b>e</b></td><td>rib</td></tr><tr><td>nijaki</td><td>meso, jabolko</td><td>mes<b>a</b></td><td>jabolk</td></tr></table>' +
      '<p><b>Porównaj:</b> męski i nijaki -a (jak polskie „chleba, mięsa”), żeński <b>-e</b> (polskie „wody, ryby” – po słoweńsku vode, ribe). W liczbie mnogiej: męskie <b>-ov</b> (jak „-ów”: evrov, kruhov), żeńskie i nijakie <b>bez końcówki</b> (jak polskie „ryb, jabłek”).</p>' +
      '<p><b>Uwaga na różnicę:</b> po słoweńsku biernik zostaje tam, gdzie polski czasem daje dopełniacz: <i>Iščem ključ</i> (Szukam klucza), <i>Poslušam radio</i> (Słucham radia), <i>Pozabil sem geslo</i> (Zapomniałem hasła).</p>',
    quiz: [
      ['Ni več ___ (kruh).', null, 'kruha', 'Po przeczeniu – dopełniacz: -a.', 'męski -a'],
      ['Kozarec ___ (voda), prosim.', ['voda', 'vode', 'vodo'], 1, 'Żeński dopełniacz: -e.'],
      ['Kavo brez ___ (mleko).', null, 'mleka', 'brez + dopełniacz, nijaki -a.', 'nijaki -a'],
      ['Kilogram ___ (jabolko, lm.).', ['jabolka', 'jabolk', 'jabolkov'], 1, 'Nijaki dopełniacz lm. – bez końcówki.'],
      ['„Szukam klucza.” po słoweńsku:', ['Iščem ključa.', 'Iščem ključ.', 'Iščem ključu.'], 1, 'iskati + biernik!'],
      ['To stane deset ___ (evro).', null, 'evrov', 'Od 5 – dopełniacz lm. -ov.', '-ov']
    ] },

  { id: 'g_dajalnik', unit: 'a2_vsec', t: 'Celownik i „všeč mi je”',
    b: '<p>Celownik (komu? czemu?) służy do dawania, pomagania, dziękowania – i do mówienia, co się komu podoba.</p>' +
      '<table class="tbl"><tr><th>zaimek</th><th>długi (akcent)</th><th>krótki</th></tr><tr><td>jaz</td><td>meni</td><td><b>mi</b></td></tr><tr><td>ti</td><td>tebi</td><td><b>ti</b></td></tr><tr><td>on</td><td>njemu</td><td><b>mu</b></td></tr><tr><td>ona</td><td>njej</td><td><b>ji</b></td></tr><tr><td>mi</td><td>nam</td><td><b>nam</b></td></tr><tr><td>vi</td><td>vam</td><td><b>vam</b></td></tr><tr><td>oni</td><td>njim</td><td><b>jim</b></td></tr></table>' +
      '<p><b>Lubię – trzy sposoby:</b></p><ol><li><b>X mi je všeč</b> = X mi się podoba (rzecz jest podmiotem): <i>Bled mi je všeč. Gore so mi všeč.</i></li><li><b>rad imam</b> + biernik = lubię coś/kogoś: <i>Rad imam čokolado.</i> (kobieta: rada imam)</li><li><b>rad</b> + czasownik = lubię coś robić: <i>Rad berem. Rada plavam.</i> To bardzo słoweńskie – „chętnie czytam”.</li></ol>' +
      '<p><b>Rzeczowniki w celowniku:</b> męskie i nijakie <b>-u</b> (bratu, mestu), żeńskie <b>-i</b> (mami, sestri) – te same końcówki co w miejscowniku.</p>' +
      '<p><b>Krótka czy długa forma?</b> Krótka – normalnie, na drugim miejscu: <i>Pomagam <b>ji</b>. Všeč <b>mi</b> je.</i> Długa – dla kontrastu i po przyimku: <i><b>Meni</b> je všeč, <b>tebi</b> pa ne. k <b>njej</b></i>.</p>',
    quiz: [
      ['„Podoba mi się Lublana.”', ['Ljubljana mi je všeč.', 'Ljubljano mi je všeč.', 'Ljubljana me je všeč.'], 0, 'Rzecz w mianowniku, osoba w celowniku.'],
      ['Pomagam ___ (mama).', null, 'mami', 'Celownik żeński: -i.', 'komu? -i'],
      ['„Lubię czytać.” (mężczyzna)', ['Rad berem.', 'Rad brati.', 'Všeč berem.'], 0, 'rad + odmieniony czasownik.'],
      ['Všeč ___ je. (jej)', null, 'ji', 'Krótki celownik od „ona”: ji.', 'krótko'],
      ['Gore ___ mi všeč.', ['je', 'so', 'sta'], 1, 'gore – lm. → so.'],
      ['„Rad imam” + …', ['dopełniacz', 'biernik', 'celownik'], 1, 'Rad imam glasbo (biernik).']
    ] },

  { id: 'g_orodnik', unit: 'a2_s', t: 'Narzędnik: z mamo, s kolesom',
    b: '<p>Narzędnik w słoweńskim występuje <b>zawsze z przyimkiem</b> – najczęściej <b>z / s</b> (z kim? z czym? czym?):</p>' +
      '<table class="tbl"><tr><th>rodzaj</th><th>mianownik</th><th>narzędnik</th></tr><tr><td>męski</td><td>avtobus, brat</td><td>z avtobus<b>om</b>, z brat<b>om</b></td></tr><tr><td>męski (po c, j, č, š, ž)</td><td>konj, stric</td><td>s konj<b>em</b>, s stric<b>em</b></td></tr><tr><td>żeński</td><td>mama, sestra</td><td>z mam<b>o</b>, s sestr<b>o</b></td></tr><tr><td>nijaki</td><td>letalo, kolo</td><td>z letal<b>om</b>, s koles<b>om</b></td></tr></table>' +
      '<p><b>Dlaczego bez przyimka nie można?</b> Polski mówi „jadę autobusem” (sam narzędnik). Słoweński zgubił samodzielny narzędnik – mówi „<b>z</b> avtobusom” (jak w gwarach: „jadę z autobusem”). Tak samo „pisać długopisem” = <i>pisati s svinčnikom</i>.</p>' +
      '<p><b>z czy s?</b> Piszemy tak, jak słychać: <b>s</b> przed bezdźwięcznymi (p, t, k, f, s, š, c, č, h): <i>s psom, s sestro, s kolesom</i>; <b>z</b> w pozostałych przypadkach: <i>z mamo, z avtom, z vlakom</i>.</p>' +
      '<p><b>Żeński -o</b> wygląda jak biernik (mamo, kavo) – pomaga kontekst i przyimek: <i>Vidim mamo</i> (biernik) – <i>Grem z mamo</i> (narzędnik).</p><p>Inne przyimki z narzędnikiem: <i>pred</i> (przed), <i>za</i> (za – gdzie?), <i>nad, pod, med</i> (między): <i>pred hišo, pod mizo</i>.</p>',
    quiz: [
      ['Grem v trgovino ___ mamo.', ['s', 'z', 'ze'], 1, 'm jest dźwięczne → z.'],
      ['Grem na sprehod ___ psom.', ['s', 'z', 'ze'], 0, 'p bezdźwięczne → s.'],
      ['Potujem z ___ (vlak).', null, 'vlakom', 'Męski narzędnik: -om.', 'męski -om'],
      ['„Jadę autobusem.”', ['Grem avtobusom.', 'Grem z avtobusom.', 'Grem z avtobus.'], 1, 'Narzędnik zawsze z przyimkiem.'],
      ['Kava z ___ (mleko).', null, 'mlekom', 'Nijaki narzędnik: -om.', 'nijaki -om'],
      ['Grem v kino s ___ (sestra).', ['sestra', 'sestro', 'sestri'], 1, 'Żeński narzędnik: -o.']
    ] },

  { id: 'g_modalni', unit: 'a2_moram', t: 'Muszę, mogę, wolno mi, chcę',
    b: '<table class="tbl"><tr><th>znaczenie</th><th>twierdzenie</th><th>przeczenie</th></tr><tr><td>muszę</td><td><b>moram</b> iti</td><td>ne moram (nie muszę)</td></tr><tr><td>mogę (jest możliwe)</td><td><b>lahko</b> grem</td><td><b>ne morem</b> iti</td></tr><tr><td>wolno mi</td><td><b>smem</b> iti</td><td>ne smem (nie wolno mi)</td></tr><tr><td>chcę</td><td><b>hočem</b> iti</td><td><b>nočem</b> iti</td></tr><tr><td>chciałbym (grzecznie)</td><td><b>rad bi</b> šel / <b>želim</b></td><td>ne bi rad</td></tr><tr><td>umiem</td><td><b>znam</b> plavati</td><td>ne znam</td></tr><tr><td>trzeba</td><td><b>treba je</b> iti</td><td>ni treba</td></tr></table>' +
      '<p><b>Najważniejsze: „lahko”.</b> Zamiast czasownika „móc” Słoweńcy mówią <b>lahko</b> (dosłownie „łatwo”) + <b>odmieniony</b> czasownik: <i>Lahko <b>plačam</b> s kartico?</i> (Mogę zapłacić kartą?) <i>Lahko mi <b>pomagaš</b>?</i> (Możesz mi pomóc?). Uwaga: po „lahko” NIE ma bezokolicznika!</p>' +
      '<p>Przeczenie „nie mogę” tworzy się jednak z czasownika „moči”: <b>ne morem, ne moreš, ne more…</b> + bezokolicznik: <i>Ne morem priti.</i></p>' +
      '<p><b>Pułapka moram/morem:</b> <i>moram</i> = muszę, <i>ne morem</i> = nie mogę. Różnica jednej litery!</p>' +
      '<p>Po pozostałych czasownikach modalnych – bezokolicznik, jak po polsku: <i>moram delati, smem vstopiti, hočem jesti</i>.</p>',
    quiz: [
      ['„Czy mogę zapłacić kartą?”', ['Lahko plačati s kartico?', 'Lahko plačam s kartico?', 'Morem plačam s kartico?'], 1, 'lahko + odmieniony czasownik.'],
      ['„Nie mogę przyjść.” → Ne ___ priti.', null, 'morem', 'Przeczenie: ne morem.', 'od „moči”'],
      ['„Nie chcę.” jednym słowem:', null, 'nočem', 'ne + hočem = nočem.', 'zrost'],
      ['Jutri ___ delati. (muszę)', ['moram', 'morem', 'lahko'], 0, 'moram = muszę.'],
      ['„Tu nie wolno palić.”', ['Tukaj se ne sme kaditi.', 'Tukaj ne lahko kaditi.', 'Tukaj nočem kaditi.'], 0, 'smeti = wolno.'],
      ['„Trzeba poczekać.” → ___ je počakati.', null, 'treba', 'treba je + bezokolicznik.', 'trzeba']
    ] },

  { id: 'g_velelnik', unit: 'a2_mesto', t: 'Tryb rozkazujący: pojdi, počakaj, povejte',
    b: '<p>Rozkaźnik tworzymy od tematu czasu teraźniejszego:</p>' +
      '<table class="tbl"><tr><th>typ</th><th>jaz …</th><th>ti!</th><th>vi! (i grzecznie)</th><th>mi! (chodźmy)</th></tr><tr><td>-am</td><td>čakam</td><td>čak<b>aj</b></td><td>čak<b>ajte</b></td><td>čak<b>ajmo</b></td></tr><tr><td>-im</td><td>govorim</td><td>govor<b>i</b></td><td>govor<b>ite</b></td><td>govor<b>imo</b></td></tr><tr><td>-em</td><td>pišem</td><td>piš<b>i</b></td><td>piš<b>ite</b></td><td>piš<b>imo</b></td></tr><tr><td>-jem</td><td>pijem</td><td>pi<b>j</b></td><td>pi<b>jte</b></td><td>pi<b>jmo</b></td></tr></table>' +
      '<p><b>Logika:</b> po samogłosce a / j → <b>-j</b> (delaj, pij), po spółgłosce → <b>-i</b> (govori, piši). Polski działa tak samo: „czekaj, pij” – „mów, pisz” (tylko bez i).</p>' +
      '<p><b>Nieregularne – warto wkuć:</b> iti → <b>pojdi</b>, pojdite, pojdimo; jesti → <b>jej</b>, jejte; vedeti → <b>vedi</b>; dati → <b>daj</b>, dajte; povedati → <b>povej</b>, povejte; vzeti → <b>vzemi</b>, vzemite; biti → <b>bodi</b>, bodite.</p>' +
      '<p><b>Grzecznie do obcego</b> – forma na -ite / -jte: <i>Pojdite naravnost, potem zavijte levo.</i> Dodaj „prosim”: <i>Povejte mi, prosim, kje je postaja.</i></p>' +
      '<p><b>Zakaz:</b> ne + rozkaźnik, zwykle od czasownika niedokonanego: <i>Ne kadi! Ne pozabi dežnika!</i></p>',
    quiz: [
      ['Rozkaźnik „ty” od „čakati” (poczekaj!):', null, 'čakaj', '-am → -aj.', '-aj'],
      ['Grzecznie: „Proszę iść prosto.”', ['Pojdi naravnost.', 'Pojdite naravnost.', 'Gremo naravnost.'], 1, 'Forma na „vi”: pojdite.'],
      ['„Chodźmy!”', ['Pojdimo!', 'Gremo!', 'Obie formy są poprawne'], 2, 'Pojdimo! i potoczne Gremo!'],
      ['Rozkaźnik od „govoriti” (ty):', null, 'govori', '-im → -i.', '-i'],
      ['„Powiedz mi!”', ['Povej mi!', 'Povedi mi!', 'Povejte me!'], 0, 'povedati → povej.'],
      ['„Weź parasol!” → ___ dežnik!', null, 'vzemi', 'vzeti → vzemi.', 'nieregularny']
    ] },

  { id: 'g_boli', unit: 'a2_zdravje', t: 'Boli me: biernik zaimków',
    b: '<p>„Boli mnie głowa” po słoweńsku ma taką samą budowę: <b>Boli me glava.</b> Rzecz, która boli, jest w mianowniku; osoba – w <b>bierniku</b>.</p>' +
      '<table class="tbl"><tr><th>zaimek</th><th>biernik krótki</th><th>długi</th><th>przykład</th></tr><tr><td>jaz</td><td><b>me</b></td><td>mene</td><td>Boli me glava.</td></tr><tr><td>ti</td><td><b>te</b></td><td>tebe</td><td>Kaj te boli?</td></tr><tr><td>on</td><td><b>ga</b></td><td>njega</td><td>Boli ga zob.</td></tr><tr><td>ona</td><td><b>jo</b></td><td>njo</td><td>Boli jo trebuh.</td></tr><tr><td>mi</td><td><b>nas</b></td><td>nas</td><td>Bolijo nas noge.</td></tr><tr><td>vi</td><td><b>vas</b></td><td>vas</td><td>Kaj vas boli? (do pacjenta)</td></tr><tr><td>oni</td><td><b>jih</b></td><td>njih</td><td>Boli jih glava.</td></tr></table>' +
      '<p><b>Liczba mnoga i podwójna:</b> gdy boli więcej rzeczy, zmienia się czasownik: <i>Bolijo me noge</i> (bolą mnie nogi), <i>Bolita me roki</i> (bolą mnie obie ręce – dual!).</p>' +
      '<p><b>Inne zdrowotne zwroty:</b> <i>Slabo mi je</i> (niedobrze mi – celownik!), <i>Imam vročino</i> (mam gorączkę), <i>Prehlajen sem</i> (jestem przeziębiony), <i>Rabim zdravnika</i> (potrzebuję lekarza – biernik żywotny = -a).</p>' +
      '<p>Te same krótkie formy biernika działają wszędzie: <i>Poznaš <b>ga</b>? Ljubim <b>te</b>. Počakaj <b>me</b>!</i></p>',
    quiz: [
      ['„Boli mnie głowa.”', ['Boli mi glava.', 'Boli me glava.', 'Boli me glavo.'], 1, 'osoba w bierniku: me; głowa w mianowniku.'],
      ['Kaj ___ boli? (do pacjenta, grzecznie)', null, 'vas', 'Biernik od vi: vas.', 'vi → ?'],
      ['„Bolą mnie nogi.”', ['Boli me noge.', 'Bolijo me noge.', 'Bolijo mi noge.'], 1, 'noge – lm. → bolijo.'],
      ['Boli ___ zob. (jego)', null, 'ga', 'Krótki biernik od on: ga.', 'krótko'],
      ['„Niedobrze mi.”', ['Slabo me je.', 'Slabo mi je.', 'Slab sem.'], 1, 'Tu celownik: mi.'],
      ['„Apteka” to…', ['lekarna', 'zdravnik', 'bolnica'], 0, 'lekarna = apteka; zdravnik = lekarz.']
    ] },

  { id: 'g_naslonke', unit: 'a2_zaimki', t: 'Szyk zdania: krótkie słowa na drugim miejscu',
    b: '<p>Słoweński ma grupę krótkich, nieakcentowanych słówek (tzw. <b>naslonke</b> – „opierające się”). Muszą stać <b>razem, na drugim miejscu</b> w zdaniu – po pierwszym słowie lub frazie. Polak łatwo to wyczuje, bo mówimy podobnie („Dałem <b>mu go</b> wczoraj”), tylko słoweński jest dużo bardziej rygorystyczny.</p>' +
      '<p><b>Stała kolejność w grupie:</b></p><table class="tbl"><tr><td>1. biti</td><td>2. se / si</td><td>3. celownik</td><td>4. biernik</td><td>5. je</td></tr><tr><td>sem, si, smo, ste, so, bom…</td><td>se, si</td><td>mi, ti, mu, ji…</td><td>me, te, ga, jo…</td><td>je</td></tr></table>' +
      '<p>Przykłady:</p><ul><li><i>Včeraj <b>sem mu ga</b> dal.</i> – Wczoraj mu go dałem.</li><li><i>Knjigo <b>mi je</b> dala.</i> – Dała mi książkę (uwaga: <b>je</b> stoi na końcu grupy!).</li><li><i>Ali <b>se ga</b> spomniš?</i> – Pamiętasz go?</li><li><i>Mislim, da <b>ti je</b> všeč.</i> – Myślę, że ci się podoba.</li></ul>' +
      '<p><b>Dlaczego „je” na końcu?</b> To wyjątek historyczny: „je” wypadło z szeregu form „biti” i przesunęło się na koniec. Porównaj: <i>Dal <b>sem mu</b> ga</i> – ale <i>Dal <b>mu ga je</b></i>.</p>' +
      '<p><b>Na początku zdania</b> naslonka stać nie może: nie „Sem ga videl”, tylko <i>Videl sem ga.</i> Po spójniku (da, ker, ko, ki) – zaraz za nim: <i>…ker <b>sem</b> bolan.</i></p>',
    quiz: [
      ['Które zdanie jest poprawne?', ['Sem ga videl.', 'Videl sem ga.', 'Videl ga sem.'], 1, 'Naslonki nie mogą zacząć zdania; sem przed ga.'],
      ['Knjigo ___ dala. (mi + je)', ['je mi', 'mi je', 'mi sem'], 1, '„je” zawsze na końcu grupy.'],
      ['Včeraj ___ ga dal. (jaz + mu)', null, 'sem mu', 'Kolejność: biti → celownik → biernik.', 'biti, potem komu'],
      ['„Nie wiem, gdzie jest.”', ['Ne vem, kje je.', 'Ne vem, je kje.', 'Vem ne, kje je.'], 0, 'Zwykły szyk.'],
      ['Ne grem, ker ___ bolan.', null, 'sem', 'Po spójniku naslonka zaraz za nim.', 'jestem'],
      ['„Czy go znasz?”', ['Ga poznaš?', 'Ali ga poznaš?', 'Ali poznaš ga?'], 1, 'Ali + ga (drugie miejsce).']
    ] },

  { id: 'g_primerjava', unit: 'b1_primerjava', t: 'Stopniowanie: lepši, najlepši, bolj',
    b: '<p>Trzy sposoby, jak w polskim:</p><table class="tbl"><tr><th>sposób</th><th>stopień wyższy</th><th>najwyższy</th></tr><tr><td><b>-ši</b> (krótkie)</td><td>lep → lep<b>ši</b>, mlad → mlaj<b>ši</b></td><td><b>naj</b>lepši</td></tr><tr><td><b>-ejši</b></td><td>nov → nov<b>ejši</b>, hiter → hitr<b>ejši</b></td><td><b>naj</b>novejši</td></tr><tr><td><b>bolj</b> + przymiotnik</td><td>bolj zanimiv</td><td><b>najbolj</b> zanimiv</td></tr></table>' +
      '<p><b>Nieregularne</b> (jak polskie dobry → lepszy):</p><table class="tbl"><tr><td>dober → <b>boljši</b> → najboljši</td><td>dobry → lepszy</td></tr><tr><td>slab → <b>slabši</b></td><td>zły → gorszy</td></tr><tr><td>velik → <b>večji</b></td><td>duży → większy</td></tr><tr><td>majhen → <b>manjši</b></td><td>mały → mniejszy</td></tr><tr><td>visok → <b>višji</b></td><td>wysoki → wyższy</td></tr><tr><td>dolg → <b>daljši</b></td><td>długi → dłuższy</td></tr></table>' +
      '<p><b>Uwaga na pułapkę:</b> <i>lepši</i> = ładniejszy (od lep – ładny), a „lepszy” = <i>boljši</i>!</p>' +
      '<p><b>„Niż”:</b> <i>kot</i> + mianownik albo <i>od</i> + dopełniacz – jak po polsku: <i>Ljubljana je večja <b>kot</b> Maribor = večja <b>od</b> Maribora.</i></p>' +
      '<p>Przysłówki: bolj (bardziej), manj (mniej), več (więcej), najbolj, najmanj. <i>Čim prej</i> = jak najszybciej.</p>',
    quiz: [
      ['„Lepszy” to po słoweńsku…', ['lepši', 'boljši', 'dobrejši'], 1, 'dober → boljši; lepši = ładniejszy.'],
      ['Vlak je ___ od avtobusa. (hiter)', null, 'hitrejši', 'hiter → hitrejši.', '-ejši'],
      ['Ljubljana je večja ___ Maribor.', ['kot', 'od', 'niž'], 0, 'kot + mianownik (od + dopełniacz: od Maribora).'],
      ['Stopień najwyższy od „lep”:', null, 'najlepši', 'naj- + lepši.', 'naj-'],
      ['„Bardziej interesujący”:', ['bolj zanimiv', 'več zanimiv', 'zanimivši'], 0, 'bolj + przymiotnik.'],
      ['velik → ?', ['velikši', 'večji', 'boljši'], 1, 'Nieregularne: večji.']
    ] },

  { id: 'g_pogojnik', unit: 'b1_pogojnik', t: 'Tryb warunkowy: bi + imiesłów',
    b: '<p>Tryb warunkowy to <b>bi</b> + imiesłów na -l. <b>„bi” nie odmienia się przez osoby!</b></p>' +
      '<table class="tbl"><tr><th>polski</th><th>słoweński</th></tr><tr><td>poszedłbym</td><td>(jaz) bi šel</td></tr><tr><td>poszłabyś</td><td>(ti) bi šla</td></tr><tr><td>poszlibyśmy</td><td>(mi) bi šli</td></tr><tr><td>czy mógłbyś…?</td><td>ali bi lahko…?</td></tr></table>' +
      '<p><b>Dlaczego?</b> W prasłowiańskim „by” odmieniało się (bimь, bi, bi…). Polski skleił je z końcówkami osobowymi (-bym, -byś), a słoweński uprościł do jednego „bi” dla wszystkich osób. Dlatego wystarczy zapamiętać jedną formę.</p>' +
      '<p><b>Dwa rodzaje warunku:</b></p><ul><li><b>realny</b> – <i>če</i> + czas teraźniejszy/przyszły: <i>Če <b>bo</b> lepo vreme, <b>gremo</b> na izlet.</i> (Jeśli będzie ładnie, jedziemy.)</li><li><b>nierealny</b> – <i>če bi</i> … <i>bi</i>: <i>Če <b>bi imel</b> denar, <b>bi potoval</b>.</i> (Gdybym miał pieniądze, podróżowałbym.)</li></ul>' +
      '<p><b>Uprzejmość:</b> <i>Rad bi …</i> (chciałbym), <i>Ali bi lahko …?</i> (czy mógłby pan…?), <i>Bi mi pomagali?</i></p>' +
      '<p><b>naj</b> = niech / mam: <i>Naj pride.</i> (Niech przyjdzie.) <i>Kaj naj naredim?</i> (Co mam zrobić?)</p>',
    quiz: [
      ['„Poszlibyśmy” → mi ___ šli.', null, 'bi', '„bi” jest nieodmienne.', 'jedna forma'],
      ['„Gdybym miał czas, poszedłbym.”', ['Če bom imel čas, bi šel.', 'Če bi imel čas, bi šel.', 'Če imel bi čas, šel bi.'], 1, 'Nierealny: če bi … bi.'],
      ['„Czy mógłby mi pan pomóc?”', ['Ali bi mi lahko pomagali?', 'Ali lahko bi mi pomagati?', 'Bi lahko pomagate?'], 0, 'bi + lahko + imiesłów (forma vi: pomagali).'],
      ['Ti bi ___ (iti) z nami? (kobieta)', null, 'šla', 'Imiesłów żeński od iti: šla.', 'szła'],
      ['„Co mam zrobić?”', ['Kaj naj naredim?', 'Kaj bi naredim?', 'Kaj moram narediti bi?'], 0, 'naj = mam / niech.'],
      ['Warunek realny: Če ___ lepo vreme, gremo ven.', ['bi', 'bo', 'bi bilo'], 1, 'Realny – czas przyszły: bo.']
    ] },

  { id: 'g_odvisniki', unit: 'b1_odvisniki', t: 'Zdania złożone: da, ker, ko, ki',
    b: '<table class="tbl"><tr><th>spójnik</th><th>znaczenie</th><th>przykład</th></tr><tr><td><b>da</b></td><td>że; żeby</td><td>Mislim, da imaš prav.</td></tr><tr><td><b>ker</b></td><td>bo, ponieważ</td><td>Ne grem, ker sem bolan.</td></tr><tr><td><b>ko</b></td><td>kiedy, gdy</td><td>Ko pridem domov, bom poklical.</td></tr><tr><td><b>če</b></td><td>jeśli</td><td>Če hočeš, pridi.</td></tr><tr><td><b>čeprav</b></td><td>chociaż</td><td>Čeprav je mraz, gremo ven.</td></tr><tr><td><b>ki</b></td><td>który</td><td>Človek, ki ga poznam…</td></tr><tr><td>ampak, toda, vendar</td><td>ale, jednak</td><td>Rad bi, ampak ne morem.</td></tr><tr><td>zato</td><td>dlatego</td><td>Bolan sem, zato ostanem doma.</td></tr></table>' +
      '<p><b>Pułapka „da”:</b> po słoweńsku to „że”, nie „tak”. <i>Pravi, da pride.</i> = Mówi, że przyjdzie. „Żeby” to też <i>da</i>: <i>Želim, da prideš.</i></p>' +
      '<p><b>„ki” – nieodmienne „który”.</b> Zamiast odmieniać „który, którego, któremu”, słoweński używa stałego <i>ki</i> i dokłada krótki zaimek pokazujący przypadek:</p><ul><li><i>knjiga, <b>ki</b> je na mizi</i> – która (mianownik – nic nie trzeba)</li><li><i>človek, <b>ki ga</b> poznam</i> – którego znam (biernik: ga)</li><li><i>prijateljica, <b>ki ji</b> pomagam</i> – której pomagam (celownik: ji)</li></ul>' +
      '<p><b>Szyk:</b> naslonki stoją od razu za spójnikiem: <i>…ker <b>se mi</b> mudi</i> (bo mi się spieszy). Gdy zdanie podrzędne stoi pierwsze, zdanie główne zaczyna się od naslonki: <i>Ko sem bil mlad, <b>sem</b> živel v Celju.</i></p>',
    quiz: [
      ['„Myślę, że masz rację.” → Mislim, ___ imaš prav.', null, 'da', 'da = że.', 'że'],
      ['„Nie idę, bo jestem chory.”', ['Ne grem, da sem bolan.', 'Ne grem, ker sem bolan.', 'Ne grem, ko sem bolan.'], 1, 'ker = bo, ponieważ.'],
      ['„Człowiek, którego znam”', ['človek, ki poznam', 'človek, ki ga poznam', 'človek, kateri poznam ga'], 1, 'ki + ga (biernik).'],
      ['„Kiedy byłem młody…” → ___ sem bil mlad…', null, 'ko', 'ko = kiedy (spójnik).', 'nie kdaj'],
      ['„Chociaż jest zimno…”', ['Čeprav je mraz…', 'Ker je mraz…', 'Zato je mraz…'], 0, 'čeprav = chociaż.'],
      ['„da” po słoweńsku to przede wszystkim…', ['tak', 'że / żeby', 'daj'], 1, 'Tak = ja.']
    ] },

  { id: 'g_svoj', unit: 'b1_slovenija', t: 'Zaimki dzierżawcze i „svoj”',
    b: '<table class="tbl"><tr><th>osoba</th><th>m.</th><th>ż.</th><th>n.</th></tr><tr><td>mój</td><td>moj</td><td>moja</td><td>moje</td></tr><tr><td>twój</td><td>tvoj</td><td>tvoja</td><td>tvoje</td></tr><tr><td>jego</td><td>njegov</td><td>njegova</td><td>njegovo</td></tr><tr><td>jej</td><td>njen</td><td>njena</td><td>njeno</td></tr><tr><td>nasz</td><td>naš</td><td>naša</td><td>naše</td></tr><tr><td>wasz / Pana</td><td>vaš</td><td>vaša</td><td>vaše</td></tr><tr><td>ich</td><td>njihov</td><td>njihova</td><td>njihovo</td></tr><tr><td>nasz (dwojga)</td><td>najin</td><td>najina</td><td>najino</td></tr></table>' +
      '<p><b>Różnica z polskim:</b> „jego, jej, ich” po słoweńsku <b>odmieniają się jak przymiotniki</b> i zgadzają się z rzeczą posiadaną: <i>njegov<b>a</b> hiša</i> (jego dom – żeński), <i>njen<b>o</b> mesto</i>. Po polsku „jego” się nie zmienia.</p>' +
      '<p><b>svoj = swój</b> – działa dokładnie jak po polsku i odnosi się do podmiotu zdania:</p><ul><li><i>Peter ima <b>svoj</b> avto.</i> – Piotr ma swój samochód.</li><li><i>Peter vozi <b>njegov</b> avto.</i> – Piotr prowadzi jego samochód (innego mężczyzny!).</li></ul>' +
      '<p>To jedna z rzeczy, w których Polak ma przewagę nad Anglikiem czy Niemcem – nasza intuicja „swój vs jego” jest identyczna.</p>' +
      '<p><b>Nazwy państw</b> często są żeńskie na -ija: <i>Slovenija, Italija, Avstrija, Hrvaška, Madžarska</i>. Narzędnik: <i>z Italijo</i>, miejscownik: <i>v Avstriji, na Hrvaškem</i> (przymiotnikowe nazwy jak Poljska → na Poljskem).</p>',
    quiz: [
      ['To je ___ hiša. (jego)', ['njegov', 'njegova', 'njegovo'], 1, 'hiša – żeńska → njegova.'],
      ['Ana išče ___ telefon. (swój)', null, 'svoj', 'Odnosi się do podmiotu: svoj.', 'swój'],
      ['„Nasz dom” (o domu dwojga):', ['naš dom', 'najin dom', 'oba dom'], 1, 'najin – dla dwojga.'],
      ['To je ___ mesto. (jej)', null, 'njeno', 'mesto – nijakie → njeno.', 'nijaki'],
      ['„Peter vozi njegov avto” znaczy, że…', ['prowadzi swój samochód', 'prowadzi samochód innego mężczyzny', 'nie ma samochodu'], 1, 'njegov ≠ svoj.'],
      ['„W Austrii” po słoweńsku:', ['v Avstriji', 'na Avstrijskem', 'v Avstrijo'], 0, 'Avstrija – miejscownik -i.']
    ] }
];
