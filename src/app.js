/* ============================================================
   INTERFEJS: router i ekrany
   ============================================================ */
(function () {
  'use strict';
  var U = UA.U, G = UA.G, S = G.S, SRS = UA.SRS, SP = UA.SP;
  var esc = U.esc, st = U.st, strip = U.strip, norm = U.norm, shuffle = U.shuffle;
  var main = document.getElementById('main');
  function $(s, r) { return (r || main).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || main).querySelectorAll(s)); }

  /* ---------- Ikony (obrys 24×24, w stylu Lucide) ---------- */
  var IC = {
    home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
    cards: '<rect x="2" y="6" width="14" height="16" rx="2"/><path d="M8 2h12a2 2 0 0 1 2 2v14"/>',
    ear: '<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>',
    chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    abc: '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
    alert: '<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    pen: '<path d="M12 20h9"/><path d="M16.4 3.6a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    gear: '<path d="M12.2 2h-.4a2 2 0 0 0-2 2v.2a2 2 0 0 1-1 1.7l-.4.3a2 2 0 0 1-2 0l-.2-.1a2 2 0 0 0-2.7.7l-.2.4a2 2 0 0 0 .7 2.7l.2.1a2 2 0 0 1 1 1.7v.5a2 2 0 0 1-1 1.7l-.2.1a2 2 0 0 0-.7 2.7l.2.4a2 2 0 0 0 2.7.7l.2-.1a2 2 0 0 1 2 0l.4.3a2 2 0 0 1 1 1.7v.2a2 2 0 0 0 2 2h.4a2 2 0 0 0 2-2v-.2a2 2 0 0 1 1-1.7l.4-.3a2 2 0 0 1 2 0l.2.1a2 2 0 0 0 2.7-.7l.2-.4a2 2 0 0 0-.7-2.7l-.2-.1a2 2 0 0 1-1-1.7v-.5a2 2 0 0 1 1-1.7l.2-.1a2 2 0 0 0 .7-2.7l-.2-.4a2 2 0 0 0-2.7-.7l-.2.1a2 2 0 0 1-2 0l-.4-.3a2 2 0 0 1-1-1.7V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    vol: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
    slow: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><path d="M12 18v4"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    play: '<path d="m6 3 14 9-14 9z"/>',
    swap: '<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>',
    flag: '<path d="M4 22V4"/><path d="M4 4h14l-2 4 2 4H4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.4.3 1.5 1.5 2.9 2.5 2.9"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
    trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.7V17c0 .6-.5 1-1 1.2-1.2.5-2 2-2 3.8"/><path d="M14 14.7V17c0 .6.5 1 1 1.2 1.2.5 2 2 2 3.8"/><path d="M18 2H6v7a6 6 0 0 0 12 0z"/>',
    eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    back: '<path d="m15 18-6-6 6-6"/>',
    next: '<path d="m9 18 6-6-6-6"/>',
    kb: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M7 16h10"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    user: '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    tag: '<path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.42 0l8.58-8.58a1 1 0 0 0 0-1.42z"/><circle cx="7" cy="7" r="1.5"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    table: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
  };
  function ic(n, c) { return '<svg class="ic ' + (c || '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[n] || '') + '</svg>'; }
  UA.ic = ic;

  var POS = { 'ч': 'rzecz. r. męski', 'ж': 'rzecz. r. żeński', 'с': 'rzecz. r. nijaki', 'мн': 'rzecz. tylko l. mnoga', 'д': 'czasownik', 'п': 'przymiotnik', 'пр': 'przysłówek', 'ф': 'zwrot', 'з': 'słowo funkcyjne' };
  var SIM = { t: ['przezroczyste', 'sim-t'], p: ['podobne z różnicą', 'sim-p'], f: ['fałszywy przyjaciel', 'sim-f'], o: ['zupełnie obce', 'sim-o'] };
  function topicName(id) { for (var i = 0; i < UA.TOPICS.length; i++) if (UA.TOPICS[i].id === id) return UA.TOPICS[i].name; return ''; }
  function say(text, cls) { return '<button type="button" class="say ' + (cls || '') + '" data-say="' + esc(text) + '" aria-label="Odsłuchaj">' + ic('vol') + '</button>'; }
  function sayBoth(text) { return say(text) + '<button type="button" class="say slow" data-say="' + esc(text) + '" data-rate="0.7" aria-label="Odsłuchaj wolno">' + ic('slow') + '<small>0,7</small></button>'; }
  function uaw(text, cls) { return '<span class="ua ' + (cls || '') + '" lang="sl">' + st(text) + '</span>'; }
  // rodzaj rzeczownika z części mowy: m / f / n
  function gen(w) { return { 'ч': 'm', 'ж': 'f', 'с': 'n' }[w.pos] || null; }
  var GN = { m: ['męski', 'ta stol je nov', 'g-der', 'męskiego'], f: ['żeński', 'ta miza je nova', 'g-die', 'żeńskiego'], n: ['nijaki', 'to okno je novo', 'g-das', 'nijakiego'] };
  function gcl(w) { var g = gen(w); return g && S.settings.gender !== false ? GN[g][2] : ''; }
  function whyBox(w) { return w.why ? '<div class="why">' + ic('book') + '<p>' + esc(w.why) + '</p></div>' : ''; }
  function days(n) { return n <= 0 ? 'dziś' : n < 30 ? n + ' d' : n < 365 ? (Math.round(n / 3) / 10).toString().replace('.', ',') + ' mies.' : Math.round(n / 365) + ' l.'; }
  function head(title, sub, back) {
    return '<header class="phead">' + (back ? '<a class="backl" href="' + back + '">' + ic('back') + '<span>Wróć</span></a>' : '') + '<h1>' + title + '</h1>' + (sub ? '<p class="lead">' + sub + '</p>' : '') + '</header>';
  }
  function bar(v, max, cls) { return '<div class="bar ' + (cls || '') + '"><i style="width:' + Math.round(100 * Math.min(1, max ? v / max : 0)) + '%"></i></div>'; }

  /* ---------- Nawigacja ---------- */
  var NAV = [
    ['start', 'Start', 'home', 1], ['sciezka', 'Ścieżka', 'route', 1], ['gramatyka', 'Gramatyka', 'book', 1], ['sluchanie', 'Słuchanie', 'headphones', 1],
    ['wymowa', 'Wymowa', 'ear'], ['rodzaj', 'On · ona · ono', 'tag'], ['czasowniki', 'Odmiana czasowników', 'table'], ['dialogi', 'Dialogi', 'chat'], ['alfabet', 'Litery i dźwięki', 'abc'], ['przyjaciele', 'Fałszywi przyjaciele', 'alert'],
    ['dyktando', 'Dyktando', 'pen'], ['slownik', 'Słownik', 'search'], ['ustawienia', 'Ustawienia', 'gear']
  ];
  function renderNav(cur) {
    document.getElementById('nav').innerHTML = NAV.map(function (n) {
      return '<a href="#/' + n[0] + '" class="' + (cur === n[0] ? 'on' : '') + '">' + ic(n[2]) + '<span>' + n[1] + '</span></a>';
    }).join('');
    var more = NAV.filter(function (n) { return !n[3]; }).some(function (n) { return n[0] === cur; }) || cur === 'wiecej';
    document.getElementById('bnav').innerHTML = NAV.filter(function (n) { return n[3]; }).map(function (n) {
      return '<a href="#/' + n[0] + '" class="' + (cur === n[0] ? 'on' : '') + '">' + ic(n[2]) + '<span>' + n[1] + '</span></a>';
    }).join('') + '<a href="#/wiecej" class="' + (more ? 'on' : '') + '">' + ic('grid') + '<span>Więcej</span></a>';
  }
  function renderStatus() {
    var L = G.level(), x = G.xpToday(), goal = S.settings.goal;
    document.getElementById('status').innerHTML =
      '<a href="#/start" class="lv" title="' + esc(L.pl) + '"><span class="lvn" lang="sl">' + esc(strip(L.name)) + '</span>' + bar(G.S.xp - L.from, L.to - L.from, 'thin') + '</a>' +
      '<span class="pill ' + (G.streak() ? 'hot' : '') + '" title="Seria dni nauki">' + ic('flame') + G.streak() + '</span>' +
      '<span class="pill goal ' + (x >= goal ? 'done' : '') + '" title="Cel dzienny">' + ic('target') + Math.min(x, goal) + '/' + goal + '</span>';
  }
  G.onChange(renderStatus);

  /* ---------- Globalne kliknięcia: odsłuch ---------- */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-say]');
    if (b) { e.preventDefault(); b.classList.add('speaking'); SP.speak(b.getAttribute('data-say'), { rate: b.getAttribute('data-rate') ? +b.getAttribute('data-rate') : null, onend: function () { b.classList.remove('speaking'); } }); }
  });

  /* ---------- Router ---------- */
  var V = {};
  var cleanup = null;
  var NAVMAP = { nauka: 'sciezka', trening: 'sciezka', etap: 'sciezka', test: 'sciezka', slowka: 'sciezka', dialog: 'dialogi', lekcja: 'gramatyka', czytanka: 'sluchanie' };
  function route() {
    if (cleanup) { try { cleanup(); } catch (e) { } cleanup = null; }
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    var h = (location.hash || '#/start').slice(2).split('/');
    var name = h[0] || 'start';
    if (!V[name]) name = 'start';
    renderNav(NAVMAP[name] || name);
    renderStatus();
    main.innerHTML = '';
    V[name].apply(null, h.slice(1));
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  /* ============================================================
     POZIOMY I ŚCIEŻKA A1 → C2
     ============================================================ */
  var LEVELS = ['A1', 'A2', 'B1', 'TR'];
  var THEME = { TR: ['Podróż', 'Podróż po Słowenii – nocleg, transport, kuchnia, góry'] };
  function lvLabel(lv) { return THEME[lv] ? THEME[lv][0] : lv; }
  var LEVEL_NAME = { A1: 'początkujący', A2: 'podstawowy', B1: 'średni', B2: 'średnio zaawansowany', C1: 'zaawansowany', C2: 'biegły' };
  S.unlocked = S.unlocked || {};
  S.stats.listen = S.stats.listen || 0;
  S.stats.texts = S.stats.texts || {};
  function unitWords(id) { return UA.WORDS.filter(function (w) { return w.topic === id; }); }
  function seen(w) { var c = SRS.card(w, 'r'); return !!(c && c.n >= 1); }
  function unitProg(u) { var ws = unitWords(u.id); return ws.length ? ws.filter(seen).length / ws.length : 0; }
  function unitById(id) { return UA.TOPICS.filter(function (t) { return t.id === id; })[0]; }
  function gramOf(u) { return UA.GRAMMAR.filter(function (g) { return g.unit === u.id; })[0]; }
  function gramOk(u) { var g = gramOf(u); return !g || (S.grammar[g.id] || 0) >= 0.75; }
  function unitDone(u) { return unitProg(u) >= 0.7 && gramOk(u); }
  // lekcja otwiera się, gdy w poprzedniej zaliczysz gramatykę (75%) i poznasz 70% słów
  function unlocked(u) {
    var i = UA.TOPICS.indexOf(u);
    if (i <= 0 || THEME[u.level] || S.unlocked[u.id] || unitProg(u) > 0) return true;
    var prev = UA.TOPICS[i - 1];
    return unlocked(prev) && unitDone(prev);
  }
  function currentUnit() {
    for (var i = 0; i < UA.TOPICS.length; i++) { var u = UA.TOPICS[i]; if (!THEME[u.level] && unlocked(u) && (unitProg(u) < 1 || !gramOk(u))) return u; }
    for (i = 0; i < UA.TOPICS.length; i++) { if (unitProg(UA.TOPICS[i]) < 1) return UA.TOPICS[i]; }
    return UA.TOPICS[UA.TOPICS.length - 1];
  }
  function levelUnlocked(lv) { return UA.TOPICS.some(function (t) { return t.level === lv && unlocked(t); }); }
  function levelWords(lv) { return UA.WORDS.filter(function (w) { var t = unitById(w.topic); return t && t.level === lv; }); }
  function ring(p, label) {
    var r = 21, c = 2 * Math.PI * r;
    return '<span class="ring"><svg viewBox="0 0 50 50" aria-hidden="true"><circle cx="25" cy="25" r="' + r + '" class="rbg"/><circle cx="25" cy="25" r="' + r + '" class="rfg" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - p)) + '"/></svg><b>' + label + '</b></span>';
  }
  G.BADGES.push(['verb', 'Glagoli', '50 poprawnych form czasowników', function () { return (S.stats.verbs || 0) >= 50; }]);
  G.BADGES.push(['ucho', 'Poslušalec', '30 trafnych odpowiedzi w ćwiczeniach ze słuchu', function () { return S.stats.listen >= 30; }]);
  G.BADGES.push(['lvA2', 'Raven A2', 'Odblokowany poziom A2', function () { return levelUnlocked('A2'); }]);
  G.BADGES.push(['lvB1', 'Raven B1', 'Odblokowany poziom B1', function () { return levelUnlocked('B1'); }]);

  /* ============================================================
     START
     ============================================================ */
  V.start = function () {
    var hr = new Date().getHours(), hello = hr < 10 ? 'Dobro jutro!' : hr < 18 ? 'Dober dan!' : 'Dober večer!';
    var L = G.level(), vs = SP.voiceStatus(), cu = currentUnit(), q = buildQueue('all'), cg = gramOf(cu);
    var dueN = q.filter(function (e) { return !e.isNew; }).length, newN = q.length - dueN;
    var r = SRS.mastery('r'), p = SRS.mastery('p');
    var h = '<section class="hero"><div><p class="kicker">Słoweński · poziom ' + lvLabel(cu.level) + '</p><h1 lang="sl">' + st(hello) + '</h1><p class="lead">' +
      (q.length ? 'Na dziś: <b>' + dueN + '</b> powtórek i <b>' + newN + '</b> nowych słów. Aplikacja sama sprawdzi, co już umiesz.' : 'Wszystko na dziś zrobione. Odlično! Przerób gramatykę, posłuchaj czytanki albo przećwicz dialog.') + '</p>' +
      '<div class="row"><a class="btn primary" href="#/trening/all">' + ic('play') + (q.length ? 'Ucz się (' + q.length + ')' : 'Trening') + '</a>' + (cg && !gramOk(cu) ? '<a class="btn" href="#/lekcja/' + cg.id + '">' + ic('book') + 'Gramatyka lekcji</a>' : '<a class="btn" href="#/sluchanie">' + ic('headphones') + 'Słuchanie</a>') + '</div></div>' +
      '<div class="lvcard"><span class="lvbadge">' + ic('star') + '</span><div><b lang="sl">' + st(L.name) + '</b><small>' + esc(L.pl) + ' · ' + S.xp + ' XP</small>' + bar(S.xp - L.from, L.to - L.from) + '<small>' + (L.next ? 'do awansu: ' + (L.to - S.xp) + ' XP' : 'najwyższy stopień') + '</small></div></div></section>';
    if (!vs.ok || vs.fb) h += voiceHelp(vs);
    if (!S.seenIntro2) h += '<section class="card intro"><h2>Jak to działa</h2><p><b>Od zera do rozmowy.</b> Ścieżka A1 → B1 ma ' + UA.TOPICS.filter(function (t) { return !THEME[t.level]; }).length + ' lekcji. Każda to <b>dwa kroki</b>: krótka lekcja gramatyki (z wyjaśnieniem, skąd co się bierze) z ćwiczeniami oraz ok. 14 nowych słów. Między nimi są lekcje samego słownictwa, które korzystają z poznanej już gramatyki. Następna lekcja otwiera się, gdy zaliczysz gramatykę (min. 75%) <b>i</b> poznasz 70% słów – dzięki temu gramatyka i słownictwo rosną równo.</p><p><b>Aplikacja Cię sprawdza – nie Ty siebie.</b> Najpierw poznajesz słowo razem z objaśnieniem „dlaczego tak”, potem odpowiadasz: tłumaczenie ABCD w obie strony, zdanie z luką, rozpoznawanie ze słuchu, wpisywanie, rodzaj. Wynik sam ustawia kolejne powtórki.</p><p><b>Kolory rodzaju:</b> <span class="g-der">męski</span>, <span class="g-die">żeński</span>, <span class="g-das">nijaki</span>. Litery č, š, ž masz na pasku pod polem odpowiedzi.</p><div class="row"><a class="btn primary" href="#/etap/' + UA.TOPICS[0].id + '">Zacznij pierwszą lekcję</a><button class="btn ghost" id="hideIntro">Rozumiem</button></div></section>';
    h += '<a class="card nextunit" href="#/etap/' + cu.id + '">' + ring(unitProg(cu), Math.round(unitProg(cu) * 100) + '%') + '<div><p class="kicker">Twoja lekcja · ' + lvLabel(cu.level) + '</p><b>' + esc(cu.name) + '</b><small>' + unitWords(cu.id).filter(seen).length + ' z ' + unitWords(cu.id).length + ' słów poznanych' + (cg ? ' · gramatyka: ' + (gramOk(cu) ? 'zaliczona ✓' : 'do zrobienia') : '') + '</small></div>' + ic('next') + '</a>';
    h += '<section class="kpis"><div class="kpi"><b>' + r.learning + '</b><small>słów rozpoznajesz</small></div><div class="kpi"><b>' + p.learning + '</b><small>słów potrafisz napisać</small></div><div class="kpi"><b>' + UA.GRAMMAR.filter(function (g) { return (S.grammar[g.id] || 0) >= .75; }).length + '/' + UA.GRAMMAR.length + '</b><small>lekcji gramatyki zaliczonych</small></div><div class="kpi"><b>' + S.stats.listen + '</b><small>trafień ze słuchu</small></div></section>';
    h += '<h2 class="sec">Ćwiczenia</h2><section class="tiles">' + [
      ['sciezka', 'route', 'Ścieżka A1–B1', UA.TOPICS.filter(function (t) { return !THEME[t.level]; }).length + ' lekcji: gramatyka + słówka'], ['gramatyka', 'book', 'Gramatyka', UA.GRAMMAR.length + ' lekcji z ćwiczeniami'], ['czasowniki', 'table', 'Odmiana czasowników', UA.VERBS.length + ' czasowników + zadania'],
      ['rodzaj', 'tag', 'On · ona · ono', 'rodzaj i przymiotniki'], ['etap/tr_hotel', 'globe', 'Podróż po Słowenii', 'nocleg, transport, gostilna, góry'], ['sluchanie', 'headphones', 'Słuchanie', 'słowa, zdania, czytanki'],
      ['wymowa', 'ear', 'Wymowa', 'č/c, š/s, ž/z, nieme e, ł'], ['dialogi', 'chat', 'Dialogi', Object.keys(S.dialogs).length + '/' + UA.DIALOGS.length + ' przećwiczone'],
      ['przyjaciele', 'alert', 'Fałszywi przyjaciele', S.stats.ff + ' trafień'], ['alfabet', 'abc', 'Litery i dźwięki', 'č, š, ž, lj, nj, sylabiczne r'], ['dyktando', 'pen', 'Dyktando', 'słuchaj i pisz']
    ].map(function (t) { return '<a class="tile" href="#/' + t[0] + '">' + ic(t[1]) + '<b>' + t[2] + '</b><small>' + t[3] + '</small></a>'; }).join('') + '</section>';
    h += '<h2 class="sec">Odznaki</h2><section class="badges">' + G.BADGES.map(function (b) {
      return '<div class="bdg ' + (S.badges[b[0]] ? 'got' : '') + '" title="' + esc(b[2]) + '">' + ic('trophy') + '<b lang="sl">' + st(b[1]) + '</b><small>' + esc(b[2]) + '</small></div>';
    }).join('') + '</section>';
    main.innerHTML = h;
    var hi = $('#hideIntro'); if (hi) hi.onclick = function () { S.seenIntro = true; S.seenIntro2 = true; G.save(); route(); };
  };
  function voiceHelp(vs) {
    if (vs.ok && vs.fb) return '<section class="card note"><h2>' + ic('vol') + ' Głos zastępczy</h2><p>Na tym urządzeniu nie ma głosu słoweńskiego, więc aplikacja czyta głosem <b>' + esc(vs.name) + '</b> (chorwackim). Brzmi podobnie, ale akcent i niektóre samogłoski są inne. Naturalne głosy słoweńskie (Petra, Rok) ma przeglądarka <b>Microsoft Edge</b>.</p></section>';
    return '<section class="card warn"><h2>' + ic('vol') + ' Głos słoweński</h2><p>' + esc(vs.msg) + ' Bez niego aplikacja działa, ale nie usłyszysz wymowy (ćwiczenia ze słuchu będą niedostępne).</p><ul>' +
      '<li><b>Windows:</b> najlepiej otwórz aplikację w przeglądarce <b>Edge</b> – ma naturalne głosy słoweńskie (Petra, Rok). Inaczej: Ustawienia Windows → Czas i język → Mowa → Dodaj głosy.</li>' +
      '<li><b>Android:</b> Ustawienia → System → Zamiana tekstu na mowę → Usługi Google → Zainstaluj dane głosowe → <i>słoweński</i> albo <i>chorwacki</i> (głos zastępczy). Możesz też użyć przeglądarki Edge.</li>' +
      '<li><b>iPhone:</b> Ustawienia → Dostępność → Treść mówiona → Głosy → chorwacki (głos zastępczy).</li></ul></section>';
  }

  /* ============================================================
     ŚCIEŻKA
     ============================================================ */
  V.slowka = function () { location.replace('#/sciezka'); };
  V.nauka = function () { location.replace('#/trening/all'); };
  V.sciezka = function () {
    var cu = currentUnit();
    var h = head('Ścieżka', 'Lekcje z gramatyką mają dwa kroki: <b>gramatyka</b> (wyjaśnienie + ćwiczenia) i <b>słówka</b>. Między nimi są lekcje samego słownictwa. Następna lekcja otwiera się, gdy zaliczysz gramatykę (min. 75%) i poznasz 70% słów. Ścieżka „Podróż po Słowenii” jest otwarta od razu.');
    h += '<div class="row"><a class="btn primary" href="#/trening/all">' + ic('play') + 'Codzienny trening</a><a class="btn" href="#/gramatyka">' + ic('book') + 'Wszystkie lekcje gramatyki</a><a class="btn" href="#/test">' + ic('check') + 'Test wejściowy</a></div>';
    LEVELS.forEach(function (lv) {
      var units = UA.TOPICS.filter(function (t) { return t.level === lv; }), ws = levelWords(lv), kn = ws.filter(seen).length, text = (UA.TEXTS || []).filter(function (t) { return t.level === lv; })[0];
      if (lv === 'A1') h += '<h2 class="sec">Ścieżka A1 → B1</h2>'; if (lv === 'TR') h += '<h2 class="sec">Ścieżka tematyczna – otwarta od razu</h2>';
      h += '<section class="lvl ' + (levelUnlocked(lv) ? '' : 'locked') + '"><div class="lvlh"><span class="lvtag lv-' + lv + '">' + lvLabel(lv) + '</span><div><b>' + (THEME[lv] ? THEME[lv][1] : 'Poziom ' + lv + ' – ' + LEVEL_NAME[lv]) + '</b><small>' + kn + ' / ' + ws.length + ' słów · ' + units.length + ' lekcji</small></div></div>' + bar(kn, ws.length) +
        '<div class="units">' + units.map(function (u) {
          var ok = unlocked(u), p = unitProg(u), g = gramOf(u), done = p >= 1 && gramOk(u);
          return '<a class="unode ' + (ok ? '' : 'lock') + (u === cu ? ' cur' : '') + (done ? ' done' : '') + '" href="#/etap/' + u.id + '">' + (ok ? ring(p, done ? '✓' : Math.round(p * 100) + '%') : '<span class="ring lockic">' + ic('lock') + '</span>') + '<span class="uname">' + esc(u.name) + '</span><small>' + unitWords(u.id).length + ' słów' + (g ? ' · gramatyka ' + (gramOk(u) ? '✓' : '–') : '') + '</small></a>';
        }).join('') + (text ? '<a class="unode text ' + (levelUnlocked(lv) ? '' : 'lock') + '" href="#/czytanka/' + text.id + '"><span class="ring lockic">' + ic('headphones') + '</span><span class="uname">Czytanka: ' + esc(text.t) + '</span><small>słuchanie + pytania</small></a>' : '') + '</div></section>';
    });
    main.innerHTML = h;
    var c = $('.unode.cur'); if (c && c.scrollIntoView && location.hash === '#/sciezka') setTimeout(function () { c.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 60);
  };
  V.etap = function (id) {
    var u = unitById(id); if (!u) return location.replace('#/sciezka');
    var ws = unitWords(id), ok = unlocked(u), p = unitProg(u), idx = UA.TOPICS.indexOf(u), nxt = UA.TOPICS[idx + 1], g = gramOf(u), gs = g ? S.grammar[g.id] : null, gok = gramOk(u);
    var fresh = ws.filter(function (w) { return !SRS.card(w, 'r'); }).length, due = ws.filter(function (w) { return ['r', 'p'].some(function (d) { var c = SRS.card(w, d); return c && c.d <= U.today(); }); }).length;
    var h = head('<span class="lvtag lv-' + u.level + '">' + lvLabel(u.level) + '</span> ' + esc(u.name), ws.length + ' słów · poznane: ' + Math.round(p * 100) + '%' + (g ? ' · gramatyka: ' + (gok ? 'zaliczona' : 'do zrobienia') : ''), '#/sciezka');
    if (!ok) h += '<section class="card warn"><h2>' + ic('lock') + ' Lekcja zablokowana</h2><p>Otworzy się, gdy w poprzedniej lekcji zaliczysz gramatykę (min. 75%) i poznasz 70% słów. Jeśli znasz już ten materiał – zdaj test słówek tej lekcji (min. 80%), a odblokujesz ją od razu.</p></section>';
    h += '<section class="steps">' +
      (g ? '<a class="card step' + (gok ? ' done' : '') + '" href="#/lekcja/' + g.id + '"><span class="stepn">' + (gok ? ic('check') : '1') + '</span><div><p class="kicker">Krok 1 · gramatyka</p><b>' + esc(g.t) + '</b><small>' + (gs != null ? 'Twój wynik: ' + Math.round(gs * 100) + '%' + (gok ? ' – zaliczona' : ' – potrzeba 75%') : 'przeczytaj wyjaśnienie i zrób ' + g.quiz.length + ' ćwiczeń') + '</small></div>' + ic('next') + '</a>' : '') +
      '<div class="card step unithead">' + ring(p, Math.round(p * 100) + '%') + '<div><p class="kicker">Krok ' + (g ? '2' : '1') + ' · słówka</p><div class="row">' +
      (ok ? '<a class="btn primary" href="#/trening/' + id + '">' + ic('play') + (fresh ? 'Ucz się (' + fresh + ' nowych)' : 'Trening lekcji') + '</a>' : '') +
      '<button class="btn" id="utest">' + ic('target') + 'Test słówek (10 pytań)</button>' + (due ? '<span class="muted small">' + due + ' słów czeka na powtórkę</span>' : '') + '</div></div></div></section>';
    if (nxt && !THEME[u.level] && ok) {
      var miss = []; if (!gok) miss.push('zalicz gramatykę'); if (p < 0.7) miss.push('poznaj jeszcze ' + Math.max(1, Math.ceil(0.7 * ws.length) - ws.filter(seen).length) + ' słów');
      h += '<p class="muted small">' + (miss.length ? 'Żeby otworzyć lekcję „' + esc(nxt.name) + '”: ' + miss.join(' i ') + '.' : 'Następna lekcja „' + esc(nxt.name) + '” jest otwarta. ' + '<a href="#/etap/' + nxt.id + '">Przejdź dalej →</a>') + '</p>';
    }
    var tips = (UA.TIPS || {})[id], dls = UA.DIALOGS.filter(function (d) { return d.unit === id; });
    if (dls.length) h += '<div class="row">' + dls.map(function (d) { return '<a class="btn" href="#/dialog/' + d.id + '">' + ic('chat') + 'Dialog: ' + esc(d.t) + '</a>'; }).join('') + '</div>';
    if (tips) h += '<section class="card tipcard"><h2>' + ic('alert') + ' Dobrze wiedzieć</h2><ul>' + tips.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul></section>';
    h += '<h2 class="sec">Słowa tej lekcji</h2><section class="wlist">' + ws.map(function (w) {
      var r = SRS.card(w, 'r'), pc = SRS.card(w, 'p');
      return '<div class="wrow">' + say(w.ua) + '<div class="wmain"><div>' + uaw(w.ua, gcl(w)) + ' <span class="muted small">' + esc(POS[w.pos] || '') + '</span></div><div class="pl">' + esc(w.pl) + '</div>' + (w.forms ? '<div class="forms" lang="sl">' + st(w.forms) + '</div>' : '') + (w.ex ? '<div class="forms" lang="sl">' + st(w.ex) + '</div>' : '') + (w.why ? '<details class="whyd"><summary>Dlaczego tak?</summary><p>' + esc(w.why) + '</p></details>' : '') + '</div><div class="wside"><span class="tag ' + SIM[w.sim][1] + '">' + SIM[w.sim][0] + '</span><span class="dots" title="rozpoznawanie / produkcja"><i class="' + (r && r.n ? (r.i >= 21 ? 'k' : 'l') : '') + '"></i><i class="' + (pc && pc.n ? (pc.i >= 21 ? 'k' : 'l') : '') + '"></i></span></div></div>';
    }).join('') + '</section>';
    main.innerHTML = h;
    $('#utest').onclick = function () {
      var items = shuffle(ws).slice(0, 10).map(function (w, i) { return [exUa2pl, exPl2ua, exCloze, exListen][i % 4](w) || exPl2ua(w); });
      runMC({ title: 'Test słówek: ' + u.name, back: '#/etap/' + id, items: items, canSkipListen: true, onEnd: function (good, n) {
        if (good / n >= 0.8) {
          var t = U.today();
          ws.forEach(function (w) { var k = SRS.wid(w) + ':r'; if (!S.srs[k] || !S.srs[k].n) S.srs[k] = { e: 2.5, i: 7, n: 2, d: t + 7, l: 0 }; });
          S.unlocked[id] = true; if (nxt) S.unlocked[nxt.id] = true; G.save(); G.confetti(); G.checkBadges();
          return '<div class="fb ok"><b>Test zaliczony!</b><p>Słowa trafiły do powtórek' + (nxt ? ', a lekcja „' + esc(nxt.name) + '” jest odblokowana.' : '.') + (g && !gok ? ' Nie zapomnij o gramatyce tej lekcji!' : '') + '</p></div>';
        }
        return '<div class="fb bad"><b>Zabrakło do 80%.</b><p>Przećwicz słowa w treningu lekcji i spróbuj ponownie.</p></div>';
      } });
    };
  };

  /* ============================================================
     GENERATORY ĆWICZEŃ (aplikacja sama sprawdza znajomość słowa)
     ============================================================ */
  function lvOf(w) { var t = unitById(w.topic); return t ? t.level : 'A1'; }
  function pickOthers(w, keyFn, n, filter) {
    var own = keyFn(w), lv = lvOf(w), seenKeys = {}; seenKeys[own] = 1;
    var cand = shuffle(UA.WORDS.filter(function (x) { return x !== w && (!filter || filter(x)); }));
    cand.sort(function (a, b) { return score(b) - score(a); });
    function score(x) { return (x.pos === w.pos ? 2 : 0) + (lvOf(x) === lv ? 1 : 0) + (x.topic === w.topic ? 0.5 : 0); }
    var out = [];
    for (var i = 0; i < cand.length && out.length < n; i++) { var k = keyFn(cand[i]); if (!seenKeys[k] && k) { seenKeys[k] = 1; out.push(cand[i]); } }
    return out;
  }
  function mc(correct, others, keyFn) { var all = shuffle([correct].concat(others)); return { opts: all.map(keyFn), a: all.indexOf(correct) }; }
  function wordReveal(w) {
    return '<div class="reveal"><div class="big sm">' + uaw(w.ua, gcl(w)) + '</div><div class="sayrow">' + sayBoth(w.ua) + '</div><div class="pl">' + esc(w.pl) + '</div>' + (w.forms ? '<div class="forms" lang="sl">' + st(w.forms) + '</div>' : '') + (w.ex ? '<div class="ex"><p lang="sl">' + st(w.ex) + ' ' + say(w.ex) + '</p><p class="muted">' + esc(w.exPl) + '</p></div>' : '') + whyBox(w) + '</div>';
  }
  function exUa2pl(w) {
    var o = mc(w, pickOthers(w, function (x) { return x.pl; }, 3), function (x) { return esc(x.pl); });
    return { kind: 'ua2pl', dir: 'r', w: w, title: 'Co to znaczy?', prompt: '<div class="big">' + uaw(w.ua) + '</div><div class="sayrow">' + sayBoth(w.ua) + '</div>', say: w.ua, opts: o.opts, a: o.a, reveal: wordReveal(w) };
  }
  function exListen(w) {
    var o = mc(w, pickOthers(w, function (x) { return x.pl; }, 3), function (x) { return esc(x.pl); });
    return { kind: 'listen', dir: 'r', w: w, title: 'Posłuchaj – co to znaczy?', prompt: listenBtn(w.ua), say: w.ua, listen: true, opts: o.opts, a: o.a, reveal: wordReveal(w) };
  }
  function exSpell(w) {
    var len = strip(w.ua).length;
    var o = mc(w, pickOthers(w, function (x) { return strip(x.ua); }, 3, function (x) { return Math.abs(strip(x.ua).length - len) <= 3; }), function (x) { return '<span lang="sl" class="ua">' + esc(strip(x.ua)) + '</span>'; });
    return { kind: 'spell', dir: 'r', w: w, title: 'Które słowo słyszysz?', prompt: listenBtn(w.ua), say: w.ua, listen: true, opts: o.opts, a: o.a, reveal: wordReveal(w) };
  }
  function exPl2ua(w) {
    var o = mc(w, pickOthers(w, function (x) { return strip(x.ua); }, 3), function (x) { return '<span lang="sl" class="ua">' + st(x.ua) + '</span>'; });
    return { kind: 'pl2ua', dir: 'p', w: w, title: 'Jak to powiedzieć po słoweńsku?', prompt: '<div class="big pl">' + esc(w.pl) + '</div><div class="meta">' + esc(POS[w.pos] || '') + '</div>', opts: o.opts, a: o.a, sayAfter: w.ua, reveal: wordReveal(w) };
  }
  function exCloze(w) {
    var cz = w._cz; if (!cz) return null;
    var others = pickOthers(w, function (x) { return x._cz ? strip(x._cz.t).toLowerCase() : ''; }, 3, function (x) { return !!x._cz; });
    if (others.length < 3) return null;
    var all = shuffle([w].concat(others));
    return { kind: 'cloze', dir: 'p', w: w, title: 'Uzupełnij zdanie', prompt: '<p class="cloze" lang="sl">' + st(cz.pre) + '<span class="gap">…</span>' + st(cz.post) + '</p><p class="muted">' + esc(w.exPl) + '</p>', opts: all.map(function (x) { return '<span lang="sl" class="ua">' + st(x._cz.t) + '</span>'; }), a: all.indexOf(w), sayAfter: w.ex, reveal: wordReveal(w) };
  }
  function exType(w) { return { kind: 'type', dir: 'p', w: w, title: 'Napisz po słoweńsku', reveal: wordReveal(w) }; }
  // reguła rodzaju z końcówki + informacja o wyjątku
  function genRule(w) {
    var g = gen(w), last = strip(w.ua).toLowerCase().slice(-1), exp = last === 'a' ? 'f' : /[oe]/.test(last) ? 'n' : 'm';
    return '<div class="why">' + ic('tag') + '<p>Końcówka <b>-' + esc(last) + '</b> → zwykle rodzaj ' + GN[exp][3] + '. ' + (exp === g ? 'Tu reguła działa: <i>' + esc(g === 'n' ? 'to' : 'ta') + ' ' + esc(w.ua) + '</i>.' : '<b>To wyjątek</b> – „' + esc(w.ua) + '” jest rodzaju ' + GN[g][3] + ', trzeba to zapamiętać.') + '</p></div>';
  }
  function exGender(w) {
    var g = gen(w); if (!g || w.ua.indexOf(' ') >= 0) return null;
    var keys = ['m', 'f', 'n'];
    return { kind: 'gen', dir: 'p', w: w, title: 'Jaki to rodzaj?', prompt: '<div class="big"><span lang="sl" class="ua">' + esc(w.ua) + '</span></div><div class="meta">' + esc(w.pl) + '</div>', opts: keys.map(function (k) { return '<span class="' + GN[k][2] + '">' + GN[k][0] + '</span>'; }), a: keys.indexOf(g), sayAfter: w.ua, reveal: wordReveal(w) + genRule(w) };
  }
  function listenBtn(text) { return '<div class="listenbox"><button type="button" class="bigplay" data-say="' + esc(text) + '" aria-label="Odtwórz">' + ic('vol') + '</button><button type="button" class="say slow" data-say="' + esc(text) + '" data-rate="0.65" aria-label="Wolniej">' + ic('slow') + '<small>wolniej</small></button></div>'; }
  function chooseEx(e) {
    var w = e.w, c = SRS.card(w, e.dir), n = c ? c.n : 0, x;
    if (e.dir === 'r') {
      if (e.isNew || n === 0) return exUa2pl(w);
      if (n === 1) return exListen(w);
      return U.pick([exUa2pl, exListen, exSpell])(w);
    }
    if (e.followUp) return exCloze(w) || exPl2ua(w);
    if (n === 0) return exPl2ua(w);
    if (n === 1) return (exGender(w) && Math.random() < .35 ? exGender(w) : exCloze(w)) || exPl2ua(w);
    var pool = w._cz ? [exCloze, exType, exPl2ua, exCloze] : [exType, exPl2ua]; if (exGender(w)) pool.push(exGender);
    x = U.pick(pool)(w);
    return x || exPl2ua(w);
  }

  /* ---------- Kolejka treningu ---------- */
  var MAXREV = 50;
  function buildQueue(scope) {
    var t = U.today(), inScope = scope === 'all' ? function () { return true; } : function (w) { return w.topic === scope; };
    var due = [], fresh = [];
    UA.WORDS.forEach(function (w) {
      if (!inScope(w)) return;
      ['r', 'p'].forEach(function (d) { var c = SRS.card(w, d); if (c && c.d <= t) due.push({ w: w, dir: d }); });
    });
    due = shuffle(due).slice(0, MAXREV); // maks. 50 powtórek na raz (razem z pierwszymi próbami pisania)
    var limR = scope === 'all' ? SRS.newLeft('r') : 12, limP = scope === 'all' ? SRS.newLeft('p') : 12;
    var order = scope === 'all' ? UA.TOPICS.filter(unlocked) : [unitById(scope)];
    order.forEach(function (u) { unitWords(u.id).forEach(function (w) { if (!SRS.card(w, 'r') && fresh.length < limR) fresh.push({ w: w, dir: 'r', isNew: true }); }); });
    var freshP = UA.WORDS.filter(function (w) { return inScope(w) && seen(w) && !SRS.card(w, 'p'); }).slice(0, Math.min(limP, MAXREV - due.length)).map(function (w) { return { w: w, dir: 'p', firstP: true }; });
    var q = [], i = 0, j = 0, k = 0;
    while (i < due.length || j < fresh.length || k < freshP.length) {
      if (i < due.length) q.push(due[i++]); if (i < due.length) q.push(due[i++]);
      if (j < fresh.length) q.push(fresh[j++]);
      if (k < freshP.length) q.push(freshP[k++]);
    }
    return q;
  }

  /* ============================================================
     WSPÓLNY WIDOK PYTANIA (ABCD) + combo
     ============================================================ */
  // onSkip (opcjonalnie): zadanie ze słuchu można zamienić na pisemne, gdy nie da się teraz słuchać
  function askMC(stage, q, done, onSkip) {
    stage.innerHTML = '<div class="card fc qcard"><p class="qtitle">' + esc(q.title) + '</p>' + q.prompt + '</div><div class="opts' + (q.opts.length === 2 ? ' two' : '') + '">' + q.opts.map(function (o, i) { return '<button class="btn opt" data-i="' + i + '"><kbd>' + (i + 1) + '</kbd><span>' + o + '</span></button>'; }).join('') + '</div>' + (q.listen && onSkip ? '<button type="button" class="btn ghost block nolisten" id="skipL">Nie mogę teraz słuchać</button>' : '') + '<div id="fb"></div>';
    var sk = $('#skipL', stage); if (sk) sk.onclick = function () { if (!answered) { answered = true; try { speechSynthesis.cancel(); } catch (e) {} onSkip(); } };
    if (q.say && (q.listen || S.settings.autoplay)) setTimeout(function () { if (!answered && !q.quiet) SP.speak(q.say); }, 250);
    var answered = false;
    function pick(i, b) {
      if (answered) return; answered = true;
      if (sk) sk.remove();
      var ok = i === q.a;
      $$('.opt', stage).forEach(function (x) { x.disabled = true; if (+x.getAttribute('data-i') === q.a) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong'); else b.classList.add('pop');
      G.sfx(ok ? 'ok' : 'bad');
      if (q.sayAfter && !q.quiet) SP.speak(q.sayAfter);
      $('#fb', stage).innerHTML = '<div class="verdict ' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? G.praise() : 'Niezupełnie.') + '</b></div>' + (q.reveal || '') + (q.extra || '') + '<button class="btn primary block" id="nx">Dalej <kbd>Enter</kbd></button>';
      $('#nx', stage).onclick = function () { done(ok, b); };
      $('#nx', stage).focus({ preventScroll: true });
      if (q.onAnswer) q.onAnswer(ok, b);
    }
    $$('.opt', stage).forEach(function (b) { b.onclick = function () { pick(+b.getAttribute('data-i'), b); }; });
    return function key(e) { var n = +e.key; if (n >= 1 && n <= q.opts.length) { var b = $$('.opt', stage)[n - 1]; if (b && !b.disabled) b.click(); } if (e.key === 'Enter') { var nx = $('#nx', stage); if (nx) { e.preventDefault(); nx.click(); } } };
  }
  function askType(stage, q, done) {
    var w = q.w;
    stage.innerHTML = '<div class="card fc qcard"><p class="qtitle">' + esc(q.title) + '</p><div class="big pl">' + esc(w.pl) + '</div><div class="meta">' + esc(POS[w.pos] || '') + '</div>' +
      '<div class="ansrow"><input id="ans" class="answer" placeholder="po słoweńsku…"><button class="btn primary" id="chk">Sprawdź</button></div><div id="kbh"></div></div><div id="fb"></div>';
    var inp = $('#ans', stage), finished = false;
    $('#kbh', stage).appendChild(UA.KB(inp, check));
    if (!('ontouchstart' in window) || S.settings.sysKb) inp.focus();
    $('#chk', stage).onclick = check;
    function check() {
      if (finished) { var nx = $('#nx', stage); if (nx) nx.click(); return; }
      var a = norm(inp.value); if (!a) return;
      var exp = norm(w.ua), ok = a === exp;
      var dia = !ok && U.plain(a) === U.plain(exp);
      var near = !ok && !dia && U.lev(a, exp) <= 1 && exp.length > 4;
      finished = true; inp.disabled = true; $('#kbh', stage).innerHTML = '';
      G.sfx(ok || near || dia ? 'ok' : 'bad'); if (!q.quiet) SP.speak(w.ua);
      var msg = ok ? '<b>' + G.praise() + '</b>' : dia ? '<b>Prawie – brakuje haczyka (č, š, ž).</b> Zaliczam, ale zapamiętaj zapis: <b lang="sl">' + esc(w.ua) + '</b>. Haczyk zmienia znaczenie (koza – koža)!' : near ? '<b>Prawie – literówka.</b> Zaliczam, ale popraw zapis.' : '<b>Niezupełnie.</b> Wpisałeś: <span lang="sl">' + esc(inp.value) + '</span>';
      $('#fb', stage).innerHTML = '<div class="verdict ' + (ok ? 'ok' : near || dia ? 'typo' : 'bad') + '">' + msg + '</div>' + q.reveal + '<button class="btn primary block" id="nx">Dalej <kbd>Enter</kbd></button>';
      $('#nx', stage).onclick = function () { done(ok || near || dia, $('#chk', stage)); };
    }
    return function key(e) { if (e.key === 'Enter' && finished) { var nx = $('#nx', stage); if (nx) { e.preventDefault(); nx.click(); } } };
  }

  /* ============================================================
     TRENING – nauka słów z automatycznym sprawdzaniem
     ============================================================ */
  V.trening = function (scope) {
    scope = scope || 'all';
    var u = scope === 'all' ? null : unitById(scope);
    var queue = buildQueue(scope), pos = 0, done = 0, okc = 0, combo = 0, best = 0, retries = {}, keyH = null, noListen = false;
    var back = u ? '#/etap/' + scope : '#/sciezka', title = u ? 'Trening: ' + u.name : 'Codzienny trening';
    if (!queue.length) {
      main.innerHTML = head(title, '', back) + '<section class="card empty"><h2>Na dziś wszystko!</h2><p>Brak powtórek i nowych słów w tym zakresie. Wróć jutro, zwiększ limit nowych słów w ustawieniach albo poćwicz słuchanie.</p><div class="row center"><a class="btn primary" href="#/sluchanie">Słuchanie</a><a class="btn" href="#/sciezka">Ścieżka</a></div></section>';
      return;
    }
    main.innerHTML = head(title, '', back) + '<div class="sessbar"></div><div id="stage"></div>';
    function onKey(e) { if (e.target.tagName === 'INPUT' && e.key !== 'Enter') return; if (keyH) keyH(e); }
    document.addEventListener('keydown', onKey);
    cleanup = function () { document.removeEventListener('keydown', onKey); };
    function bar2() { $('.sessbar').innerHTML = bar(pos, queue.length) + '<span>' + Math.min(pos + 1, queue.length) + '/' + queue.length + '</span>' + (combo >= 3 ? '<span class="combo">' + ic('flame') + combo + '</span>' : '') + (noListen ? '<button type="button" class="chip nolchip" id="lisOn" title="Kliknij, aby znów dostawać zadania ze słuchu">bez słuchania ✕</button>' : ''); var lo = $('#lisOn'); if (lo) lo.onclick = function () { noListen = false; bar2(); }; }
    function next() {
      if (pos >= queue.length) return finish();
      bar2();
      var e = queue[pos];
      if (e.isNew && !e.shown) return intro(e);
      var q = chooseEx(e);
      if (noListen) { if (q.listen) q = exUa2pl(e.w); q.quiet = true; } // to samo słowo, ale na piśmie – powtórka się liczy
      keyH = (q.kind === 'type' ? askType : askMC)($('#stage'), q, function (ok, b) { result(e, ok, b); }, function () { noListen = true; next(); });
    }
    function intro(e) {
      e.shown = true; var w = e.w;
      $('#stage').innerHTML = '<div class="card fc introcard"><span class="newtag">nowe słowo</span><div class="meta">' + esc(POS[w.pos] || '') + ' · ' + lvLabel(lvOf(w)) + '</div><div class="big">' + uaw(w.ua, gcl(w)) + '</div><div class="sayrow">' + sayBoth(w.ua) + '</div><div class="pl bigpl">' + esc(w.pl) + '</div>' +
        (w.forms ? '<div class="forms" lang="sl">' + st(w.forms) + '</div>' : '') + '<div class="tags"><span class="tag ' + SIM[w.sim][1] + '">' + SIM[w.sim][0] + '</span></div>' +
        (w.ex ? '<div class="ex"><p lang="sl">' + st(w.ex) + ' ' + say(w.ex) + '</p><p class="muted">' + esc(w.exPl) + '</p></div>' : '') + whyBox(w) + '</div><div class="actions"><button class="btn primary block" id="gotit">Zapamiętane – sprawdź mnie <kbd>Enter</kbd></button></div>';
      if (S.settings.autoplay && !noListen) SP.speak(w.ua);
      $('#gotit').onclick = next;
      keyH = function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); next(); } };
    }
    function result(e, ok, b) {
      var isNewCard = !SRS.card(e.w, e.dir);
      if (isNewCard) SRS.countNew(e.dir);
      SRS.grade(e.w, e.dir, ok ? 4 : 1);
      done++;
      if (ok) {
        okc++; combo++; best = Math.max(best, combo);
        var mult = 1 + Math.min(2, Math.floor(combo / 4)), r = b ? b.getBoundingClientRect() : null;
        G.addXP(1);
        if (r) floatXP('+1', r.left + r.width / 2, r.top);
        if (e.dir === 'p') { S.stats.prodOk++; G.save(); }
        // nowe słowo: drugie sprawdzenie w tej samej sesji, ale w innej formie (zdanie z luką / PL → UA)
        if (e.isNew && !SRS.card(e.w, 'p')) queue.splice(Math.min(queue.length, pos + 4), 0, { w: e.w, dir: 'p', followUp: true });
      } else {
        combo = 0;
        var k = SRS.wid(e.w) + e.dir; retries[k] = (retries[k] || 0) + 1;
        if (retries[k] <= 2) queue.splice(Math.min(queue.length, pos + 3), 0, { w: e.w, dir: e.dir });
      }
      pos++; next();
    }
    function finish() {
      keyH = null; document.removeEventListener('keydown', onKey);
      var pct = done ? Math.round(100 * okc / done) : 0;
      $('.sessbar').innerHTML = '';
      $('#stage').innerHTML = '<section class="card empty"><h2 lang="sl">' + st(pct >= 80 ? 'Odlično!' : 'Dobro opravljeno!') + '</h2><p>' + done + ' odpowiedzi, ' + pct + '% poprawnych · najdłuższa seria: ' + best + '.</p><p class="muted">Kolejne powtórki aplikacja zaplanowała sama – na podstawie tego, jak Ci poszło.</p><div class="row center"><a class="btn primary" href="#/sciezka">Ścieżka</a><a class="btn" href="#/sluchanie">Słuchanie</a></div></section>';
      if (pct >= 80 && done >= 6) G.confetti();
      G.checkBadges();
    }
    next();
  };
  function floatXP(text, x, y) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var el = document.createElement('div'); el.className = 'xpfloat'; el.textContent = text; el.style.left = x + 'px'; el.style.top = y + 'px';
    document.body.appendChild(el); setTimeout(function () { el.remove(); }, 1100);
  }

  /* ============================================================
     RUNDA PYTAŃ (testy lekcji, słuchanie)
     ============================================================ */
  function runMC(o) {
    var items = o.items.filter(Boolean), k = 0, good = 0, combo = 0, keyH = null, noListen = false;
    main.innerHTML = head(esc(o.title), o.sub || '', o.back) + '<div class="sessbar"></div><div id="stage"></div>';
    function onKey(e) { if (e.target.tagName === 'INPUT') return; if (keyH) keyH(e); }
    document.addEventListener('keydown', onKey);
    cleanup = function () { document.removeEventListener('keydown', onKey); };
    function show() {
      if (k >= items.length) return end();
      $('.sessbar').innerHTML = bar(k, items.length) + '<span>' + (k + 1) + '/' + items.length + '</span>' + (combo >= 3 ? '<span class="combo">' + ic('flame') + combo + '</span>' : '');
      var q = items[k];
      if (noListen) { if (q.listen && q.w) q = exUa2pl(q.w); q.quiet = true; }
      keyH = askMC($('#stage'), q, function (ok, b) {
        if (ok) { good++; combo++; var r = b.getBoundingClientRect(); G.addXP(1, r.left, r.top); floatXP('+1', r.left + r.width / 2, r.top); if (o.counter) { S.stats[o.counter] = (S.stats[o.counter] || 0) + 1; G.save(); } }
        else combo = 0;
        k++; show();
      }, o.canSkipListen ? function () { noListen = true; show(); } : null);
    }
    function end() {
      keyH = null; document.removeEventListener('keydown', onKey);
      $('.sessbar').innerHTML = '';
      var extra = o.onEnd ? o.onEnd(good, items.length) || '' : '';
      $('#stage').innerHTML = '<section class="card empty"><h2>' + good + '/' + items.length + '</h2>' + extra + '<div class="row center"><a class="btn primary" href="' + o.back + '">Wróć</a>' + (o.again ? '<button class="btn" id="again">Jeszcze raz</button>' : '') + '</div></section>';
      if (good === items.length && items.length >= 8) G.confetti();
      if (o.again) $('#again').onclick = o.again;
      G.checkBadges();
    }
    show();
  }

  /* ============================================================
     SŁUCHANIE
     ============================================================ */
  function listenPool(lv) {
    if (lv === 'moje') { var m = UA.WORDS.filter(seen); return m.length >= 12 ? m : levelWords('A1'); }
    return levelWords(lv);
  }
  function defaultLv() { var lv = 'A1'; LEVELS.forEach(function (l) { if (THEME[l]) return; if (levelUnlocked(l) && levelWords(l).some(seen)) lv = l; }); return lv; }
  V.sluchanie = function (mode, lv) {
    lv = lv || defaultLv();
    if (mode) return listenRun(mode, lv);
    var vs = SP.voiceStatus();
    var h = head('Słuchanie', 'Aplikacja czyta na głos słowa, zdania i teksty – Ty sprawdzasz, czy zrozumiałeś. Przycisk „wolniej” odtwarza nagranie w tempie 0,65×.');
    if (!vs.ok) h += voiceHelp(vs);
    h += '<div class="chips" role="group" aria-label="Poziom">' + LEVELS.concat(['moje']).map(function (l) { return '<a class="chip ' + (l === lv ? 'on' : '') + '" href="#/sluchanie//' + l + '">' + (l === 'moje' ? 'Moje słowa' : lvLabel(l)) + '</a>'; }).join('') + '</div>';
    h += '<section class="tiles">' + [
      ['slowa', 'headphones', 'Usłysz i zrozum', 'słowo → tłumaczenie'], ['pisownia', 'pen', 'Pisownia ze słuchu', 'które słowo słyszysz?'],
      ['zdania', 'chat', 'Zdania', 'co znaczy usłyszane zdanie?'], ['prawda', 'check', 'Prawda czy fałsz?', 'czy tłumaczenie pasuje?']
    ].map(function (t) { return '<a class="tile" href="#/sluchanie/' + t[0] + '/' + lv + '">' + ic(t[1]) + '<b>' + t[2] + '</b><small>' + t[3] + ' · ' + (lv === 'moje' ? 'moje słowa' : lvLabel(lv)) + '</small></a>'; }).join('') + '</section>';
    h += '<h2 class="sec">Czytanki ze słuchu</h2><section class="dlist">' + (UA.TEXTS || []).map(function (t) {
      var okL = levelUnlocked(t.level), sc = S.stats.texts[t.id];
      return '<a class="card dl" href="#/czytanka/' + t.id + '"><span class="lvtag lv-' + t.level + '\">' + lvLabel(t.level) + '</span><div><b>' + esc(t.t) + '</b><small lang="sl">' + st(t.ua) + (okL ? '' : ' · poziom jeszcze zablokowany – możesz spróbować') + '</small></div>' + (sc != null ? '<span class="tag sim-t">' + sc + '/3</span>' : '') + '</a>';
    }).join('') + '</section>';
    h += '<h2 class="sec">Więcej ze słuchu</h2><section class="row"><a class="btn" href="#/dyktando">' + ic('pen') + 'Dyktando</a><a class="btn" href="#/wymowa/pary/sz">' + ic('ear') + 's/š i z/ž ze słuchu</a><a class="btn" href="#/dialogi">' + ic('chat') + 'Dialogi</a></section>';
    main.innerHTML = h;
  };
  function listenRun(mode, lv) {
    var pool = listenPool(lv), items = [], back = '#/sluchanie//' + lv;
    var withEx = pool.filter(function (w) { return w.ex; });
    if (mode === 'slowa') items = shuffle(pool).slice(0, 10).map(exListen);
    if (mode === 'pisownia') items = shuffle(pool).slice(0, 10).map(exSpell);
    if (mode === 'zdania') items = shuffle(withEx).slice(0, 8).map(function (w) {
      var others = pickOthers(w, function (x) { return x.exPl; }, 3, function (x) { return !!x.ex; }), all = shuffle([w].concat(others));
      return { title: 'Co znaczy usłyszane zdanie?', prompt: listenBtn(w.ex), say: w.ex, listen: true, opts: all.map(function (x) { return esc(x.exPl); }), a: all.indexOf(w), reveal: '<div class="ex"><p lang="sl">' + st(w.ex) + ' ' + say(w.ex) + '</p><p class="muted">' + esc(w.exPl) + '</p></div>' };
    });
    if (mode === 'prawda') items = shuffle(withEx).slice(0, 10).map(function (w) {
      var truth = Math.random() < 0.5, shown = truth ? w : pickOthers(w, function (x) { return x.exPl; }, 1, function (x) { return !!x.ex; })[0];
      if (!shown) { shown = w; truth = true; }
      return { title: 'Czy tłumaczenie pasuje do nagrania?', prompt: listenBtn(w.ex) + '<p class="trq">„' + esc(shown.exPl) + '”</p>', say: w.ex, listen: true, opts: ['Tak, pasuje', 'Nie, nie pasuje'], a: truth ? 0 : 1, reveal: '<div class="ex"><p lang="sl">' + st(w.ex) + ' ' + say(w.ex) + '</p><p class="muted">' + esc(w.exPl) + '</p></div>' };
    });
    var names = { slowa: 'Usłysz i zrozum', pisownia: 'Pisownia ze słuchu', zdania: 'Zdania ze słuchu', prawda: 'Prawda czy fałsz?' };
    runMC({ title: names[mode] + ' · ' + (lv === 'moje' ? 'moje słowa' : lvLabel(lv)), back: back, items: items, counter: 'listen', again: function () { listenRun(mode, lv); } });
  }
  V.czytanka = function (id) {
    var t = (UA.TEXTS || []).filter(function (x) { return x.id === id; })[0]; if (!t) return location.replace('#/sluchanie');
    var showT = false, showP = false, rate = S.settings.rate;
    var h = head('<span class="lvtag lv-' + t.level + '\">' + lvLabel(t.level) + '</span> ' + esc(t.t), '<span lang="sl">' + st(t.ua) + '</span> · najpierw posłuchaj, potem odpowiedz na pytania. Tekst możesz odsłonić.', '#/sluchanie');
    h += '<section class="card"><div class="row"><button class="btn primary" id="play">' + ic('play') + 'Odtwórz tekst</button><button class="btn" id="slow">' + ic('slow') + 'Wolniej</button><button class="btn" id="tt">' + ic('eye') + 'Pokaż tekst</button><button class="btn ghost" id="tp">Tłumaczenie</button></div><div id="txt"></div></section>';
    h += '<h2 class="sec">Pytania</h2>' + t.qs.map(function (q, i) { return '<div class="card qz" data-q="' + i + '"><p><b>' + (i + 1) + '.</b> ' + esc(q[0]) + '</p><div class="opts">' + q[1].map(function (o, k) { return '<button class="btn opt" data-k="' + k + '"><span>' + esc(o) + '</span></button>'; }).join('') + '</div></div>'; }).join('') + '<div id="sum"></div>';
    main.innerHTML = h;
    function drawTxt() { $('#txt').innerHTML = (showT ? '<p class="readtext" lang="sl">' + st(t.text) + '</p>' : '') + (showP ? '<p class="muted">' + esc(t.pl) + '</p>' : ''); }
    $('#play').onclick = function () { SP.speak(t.text, { rate: rate }); };
    $('#slow').onclick = function () { SP.speak(t.text, { rate: 0.7 }); };
    $('#tt').onclick = function () { showT = !showT; drawTxt(); this.innerHTML = ic('eye') + (showT ? 'Ukryj tekst' : 'Pokaż tekst'); };
    $('#tp').onclick = function () { showP = !showP; drawTxt(); };
    var answered = 0, good = 0;
    $$('.qz').forEach(function (box) {
      var q = t.qs[+box.getAttribute('data-q')];
      $$('.opt', box).forEach(function (b) {
        b.onclick = function () {
          var k = +b.getAttribute('data-k');
          $$('.opt', box).forEach(function (x) { x.disabled = true; if (+x.getAttribute('data-k') === q[2]) x.classList.add('right'); });
          if (k === q[2]) { good++; S.stats.listen++; G.addXP(1); G.sfx('ok'); } else { b.classList.add('wrong'); G.sfx('bad'); }
          answered++;
          if (answered === t.qs.length) {
            S.stats.texts[t.id] = Math.max(S.stats.texts[t.id] || 0, good); G.save(); G.checkBadges();
            if (good === t.qs.length) G.confetti();
            $('#sum').innerHTML = '<section class="card empty"><h2>' + good + '/' + t.qs.length + '</h2><p>' + (good === t.qs.length ? 'Wszystko zrozumiane!' : 'Odsłoń tekst i tłumaczenie, posłuchaj jeszcze raz.') + '</p></section>';
          }
        };
      });
    });
  };

  /* ============================================================
     TEST WEJŚCIOWY – zaliczanie słów przezroczystych hurtem
     ============================================================ */
  V.test = function (topic) {
    topic = topic || UA.TOPICS[0].id;
    var ws = UA.WORDS.filter(function (w) { return w.topic === topic && (w.sim === 't' || w.sim === 'p') && !SRS.card(w, 'r'); });
    var h = head('Test wejściowy', 'Słowa przezroczyste i podobne nie muszą być wbijane pojedynczo. Dotknij słowa, które od razu rozumiesz – zobaczysz tłumaczenie, żeby się sprawdzić. Zaznaczone trafią do powtórek z długim odstępem (rozpoznawanie). Produkcję nadal przećwiczysz.', '#/sciezka');
    h += '<div class="chips">' + UA.TOPICS.map(function (t) { return '<a class="chip ' + (t.id === topic ? 'on' : '') + '" href="#/test/' + t.id + '">' + t.level + ' · ' + esc(t.name) + '</a>'; }).join('') + '</div>';
    if (!ws.length) h += '<section class="card empty"><p>W tym temacie nie ma już słów do zaliczenia testem.</p></section>';
    else h += '<section class="tgrid">' + ws.map(function (w, i) { return '<button class="tw" data-i="' + i + '"><span class="ua" lang="sl">' + st(w.ua) + '</span><small>' + esc(w.pl) + '</small></button>'; }).join('') + '</section>' +
      '<div class="actions sticky"><button class="btn primary block" id="pass" disabled>Zalicz zaznaczone (0)</button></div>';
    main.innerHTML = h;
    var sel = {};
    $$('.tw').forEach(function (b) {
      b.onclick = function () {
        var i = b.getAttribute('data-i'); sel[i] = !sel[i]; b.classList.toggle('on', !!sel[i]);
        var n = Object.keys(sel).filter(function (k) { return sel[k]; }).length;
        var p = $('#pass'); p.disabled = !n; p.textContent = 'Zalicz zaznaczone (' + n + ')';
      };
    });
    var p = $('#pass');
    if (p) p.onclick = function () {
      var t = U.today(), n = 0;
      Object.keys(sel).forEach(function (k) { if (!sel[k]) return; var w = ws[k]; S.srs[SRS.wid(w) + ':r'] = { e: 2.6, i: 21, n: 3, d: t + 21, l: 0 }; n++; });
      G.save(); G.addXP(n); G.toast('Zaliczono ' + n + ' słów', 'Wrócą w powtórkach za 3 tygodnie'); route();
    };
  };

  /* ============================================================
     SŁOWNIK
     ============================================================ */
  V.slownik = function (topic) {
    var h = head('Słownik', UA.WORDS.length + ' słów: A1–B1 i „Podróż po Słowenii”. Szukaj po słoweńsku (č, š, ž możesz wpisać jako c, s, z) lub po polsku.');
    h += '<div class="filters"><input id="q" type="search" placeholder="Szukaj…" aria-label="Szukaj"><select id="ft" aria-label="Temat"><option value="">Wszystkie tematy</option>' + UA.TOPICS.map(function (t) { return '<option value="' + t.id + '"' + (t.id === topic ? ' selected' : '') + '>' + lvLabel(t.level) + ' · ' + esc(t.name) + '</option>'; }).join('') + '</select>' +
      '<select id="fs" aria-label="Podobieństwo"><option value="">Każde podobieństwo</option>' + Object.keys(SIM).map(function (k) { return '<option value="' + k + '">' + SIM[k][0] + '</option>'; }).join('') + '</select></div><div id="list" class="wlist"></div>';
    main.innerHTML = h;
    function draw() {
      var q = U.plain($('#q').value), ft = $('#ft').value, fs = $('#fs').value;
      var ws = UA.WORDS.filter(function (w) { return (!ft || w.topic === ft) && (!fs || w.sim === fs) && (!q || U.plain(w.ua).indexOf(q) >= 0 || w.pl.toLowerCase().indexOf(q) >= 0); });
      $('#list').innerHTML = ws.slice(0, 400).map(function (w) {
        var r = SRS.card(w, 'r'), p = SRS.card(w, 'p');
        return '<div class="wrow">' + say(w.ua) + '<div class="wmain"><div>' + uaw(w.ua, gcl(w)) + '</div><div class="pl">' + esc(w.pl) + '</div>' + (w.forms ? '<div class="forms" lang="sl">' + st(w.forms) + '</div>' : '') + '</div>' +
          '<div class="wside"><span class="tag ' + SIM[w.sim][1] + '">' + SIM[w.sim][0] + '</span><span class="dots" title="rozpoznawanie / produkcja"><i class="' + (r && r.n ? (r.i >= 21 ? 'k' : 'l') : '') + '"></i><i class="' + (p && p.n ? (p.i >= 21 ? 'k' : 'l') : '') + '"></i></span></div></div>';
      }).join('') || '<p class="muted">Brak wyników.</p>';
    }
    $('#q').oninput = draw; $('#ft').onchange = draw; $('#fs').onchange = draw; draw();
  };

  /* ============================================================
     FAŁSZYWI PRZYJACIELE
     ============================================================ */
  V.przyjaciele = function (mode) {
    if (mode === 'quiz') return friendsQuiz();
    var h = head('Fałszywi przyjaciele', 'Słowa, które wyglądają znajomo, a znaczą coś innego. Słoweński jest blisko spokrewniony z polskim – dlatego pułapek jest sporo: „przecież wiadomo, co to znaczy”.');
    h += '<div class="row"><a class="btn primary" href="#/przyjaciele/quiz">' + ic('target') + ' Quiz (10 pytań)</a><span class="muted">Trafienia: ' + S.stats.ff + '</span></div>';
    h += '<section class="ff">' + UA.FRIENDS.map(function (f) {
      return '<div class="card ffc"><div class="ffh">' + say(f[0]) + uaw(f[0], 'bigish') + '</div><p class="eq"><b>= ' + esc(f[1]) + '</b></p><p class="neq">≠ ' + esc(f[2]) + (f[3] && f[3] !== '–' ? ' <span class="muted">→ po słoweń.</span> <span lang="sl">' + st(f[3]) + '</span>' : '') + '</p>' +
        '<p class="ex" lang="sl">' + st(f[4]) + ' ' + say(f[4]) + '</p><p class="muted small">' + esc(f[5]) + '</p></div>';
    }).join('') + '</section>';
    main.innerHTML = h;
  };
  function friendsQuiz() {
    var qs = U.shuffle(UA.FRIENDS).slice(0, 10), k = 0, good = 0;
    main.innerHTML = head('Quiz: fałszywi przyjaciele', 'Co naprawdę znaczy to słowo?', '#/przyjaciele') + '<div class="sessbar"></div><div id="stage"></div>';
    function q() {
      if (k >= qs.length) {
        $('#stage').innerHTML = '<section class="card empty"><h2>' + good + '/' + qs.length + '</h2><p>' + (good >= 8 ? 'Nie dasz się nabrać!' : 'Te pułapki wracają – warto powtórzyć.') + '</p><div class="row"><a class="btn primary" href="#/przyjaciele/quiz" id="again">Jeszcze raz</a><a class="btn" href="#/przyjaciele">Lista</a></div></section>';
        $('#again').onclick = function (e) { e.preventDefault(); friendsQuiz(); };
        return;
      }
      var f = qs[k];
      var other = U.pick(UA.FRIENDS.filter(function (x) { return x !== f; }));
      var opts = U.shuffle([[f[1], 1], [f[2], 0], [other[1], 0]]);
      $('.sessbar').innerHTML = bar(k, qs.length) + '<span>' + (k + 1) + '/' + qs.length + '</span>';
      $('#stage').innerHTML = '<div class="card fc"><div class="big">' + uaw(f[0]) + '</div><div class="sayrow">' + say(f[0]) + '</div></div><div class="opts">' +
        opts.map(function (o, i) { return '<button class="btn opt" data-i="' + i + '">' + esc(o[0]) + '</button>'; }).join('') + '</div><div id="fb"></div>';
      SP.speak(f[0]);
      $$('.opt').forEach(function (b) {
        b.onclick = function () {
          var o = opts[+b.getAttribute('data-i')];
          $$('.opt').forEach(function (x) { x.disabled = true; if (opts[+x.getAttribute('data-i')][1]) x.classList.add('right'); });
          if (o[1]) { good++; S.stats.ff++; G.save(); G.addXP(1); G.sfx('ok'); } else { b.classList.add('wrong'); G.sfx('bad'); }
          $('#fb').innerHTML = '<div class="card note"><p><b lang="sl">' + st(f[0]) + '</b> = ' + esc(f[1]) + '. ' + (f[3] && f[3] !== '–' ? 'Polskie „' + esc(f[2]) + '” to po słoweńsku <b lang="sl">' + st(f[3]) + '</b>.' : '') + '</p><p lang="sl">' + st(f[4]) + '</p><p class="muted small">' + esc(f[5]) + '</p><button class="btn primary block" id="nx">Dalej</button></div>';
          $('#nx').onclick = function () { k++; q(); };
        };
      });
    }
    q();
  }

  /* ============================================================
     WYMOWA
     ============================================================ */
  V.wymowa = function (sub, id) {
    if (sub === 'zasady') return rules();
    if (sub === 'pary') return pairsQuiz(id);
    var h = head('Wymowa', 'Typowe problemy Polaków: zmiękczanie „si, ni, ci” (w słoweńskim są twarde), ł w miejscu l i v, nieme e, sylabiczne r i ruchomy akcent.');
    h += '<section class="tiles">' + [
      ['#/wymowa/zasady', 'book', 'Zasady wymowy', UA.RULES.length + ' kart z przykładami'],
      ['#/wymowa/pary/sz', 'ear', 's czy š? z czy ž?', 'sok – šok, koza – koža · ' + S.stats.pairs + ' trafień'],
      ['#/wymowa/pary/cc', 'ear', 'c czy č?', 'car – čar, ceh – Čeh'],
      ['#/alfabet', 'abc', 'Litery i dźwięki', 'każda litera z przykładem'],
      ['#/dialogi', 'mic', 'Shadowing', 'w dialogach: nagraj się i porównaj']
    ].map(function (t) { return '<a class="tile" href="' + t[0] + '">' + ic(t[1]) + '<b>' + t[2] + '</b><small>' + t[3] + '</small></a>'; }).join('') + '</section>';
    var vs = SP.voiceStatus(); if (!vs.ok || vs.fb) h += voiceHelp(vs);
    h += '<p class="muted small">Ćwiczenia słuchowe korzystają z syntezy mowy urządzenia. Wzorem niech będą też nagrania native speakerów (np. radio i podcasty RTV Slovenija).</p>';
    main.innerHTML = h;
  };
  function rules() {
    main.innerHTML = head('Zasady wymowy', 'Dotknij przykładu, żeby go usłyszeć.', '#/wymowa') + '<section class="rules">' + UA.RULES.map(function (r) {
      return '<div class="card rule"><h2>' + esc(r.t) + '</h2><p>' + esc(r.b) + '</p><div class="exs">' + r.ex.map(function (x) { return '<button class="chip say-chip" data-say="' + esc(x) + '">' + ic('vol') + '<span lang="sl">' + st(x) + '</span></button>'; }).join('') + '</div></div>';
    }).join('') + '</section>';
  }
  function pairsQuiz(id) {
    var set = UA.PAIRS.filter(function (p) { return p.id === id; })[0] || UA.PAIRS[0];
    var k = 0, good = 0, N = 10, cur;
    main.innerHTML = head(esc(set.name), 'Posłuchaj i wybierz słowo, które słyszysz.', '#/wymowa') + '<div class="sessbar"></div><div id="stage"></div>';
    function q() {
      if (k >= N) { $('#stage').innerHTML = '<section class="card empty"><h2>' + good + '/' + N + '</h2><div class="row"><button class="btn primary" id="again">Jeszcze raz</button><a class="btn" href="#/wymowa">Wymowa</a></div></section>'; $('#again').onclick = function () { pairsQuiz(id); }; return; }
      var it = U.pick(set.items), side = Math.random() < .5 ? 0 : 2; cur = { it: it, side: side };
      $('.sessbar').innerHTML = bar(k, N) + '<span>' + (k + 1) + '/' + N + '</span>';
      $('#stage').innerHTML = '<div class="card fc"><button class="btn big-say" id="rep">' + ic('vol') + ' Odsłuchaj</button><button class="btn ghost" id="slow">' + ic('slow') + ' wolniej</button></div><div class="opts two">' +
        [0, 2].map(function (s) { return '<button class="btn opt" data-s="' + s + '"><span class="ua bigish" lang="sl">' + st(it[s]) + '</span><small>' + esc(it[s + 1]) + '</small></button>'; }).join('') + '</div><div id="fb"></div>';
      var w = it[side];
      $('#rep').onclick = function () { SP.speak(w); }; $('#slow').onclick = function () { SP.speak(w, { rate: .65 }); };
      setTimeout(function () { SP.speak(w); }, 250);
      $$('.opt').forEach(function (b) {
        b.onclick = function () {
          var s = +b.getAttribute('data-s');
          $$('.opt').forEach(function (x) { x.disabled = true; if (+x.getAttribute('data-s') === side) x.classList.add('right'); });
          if (s === side) { good++; S.stats.pairs++; G.save(); G.addXP(1); G.sfx('ok'); } else { b.classList.add('wrong'); G.sfx('bad'); }
          $('#fb').innerHTML = '<div class="row center">' + say(it[0]) + '<span lang="sl">' + st(it[0]) + '</span><span class="muted">vs</span><span lang="sl">' + st(it[2]) + '</span>' + say(it[2]) + '</div><button class="btn primary block" id="nx">Dalej</button>';
          $('#nx').onclick = function () { k++; q(); };
        };
      });
    }
    q();
  }
  /* ============================================================
     ON · ONA · ONO – rodzaj rzeczownika i zgoda przymiotnika
     ============================================================ */
  function nounPool() {
    var ok = function (w) { return gen(w) && w.ua.indexOf(' ') < 0; };
    var open = UA.WORDS.filter(function (w) { var t = unitById(w.topic); return ok(w) && t && unlocked(t); });
    var known = open.filter(seen);
    if (known.length >= 15) return known;
    if (open.length >= 15) return open;
    return UA.WORDS.filter(function (w) { var t = unitById(w.topic); return ok(w) && t && t.level === 'A1'; });
  }
  function adjForms(w) {
    if (w.pos !== 'п') return null;
    var p = (w.forms || '').split(';')[0].split(',').map(function (x) { return x.trim(); });
    if (p.length < 2 || /\s/.test(p[0]) || /\s/.test(p[1]) || w.ua.indexOf(' ') >= 0) return null;
    return { m: w.ua, f: p[0], n: p[1] };
  }
  V.rodzaj = function (mode) {
    if (mode === 'quiz') return genQuiz();
    if (mode === 'przym') return adjQuiz();
    var h = head('On · ona · ono', 'Rodzaj słoweńskiego rzeczownika prawie zawsze widać po końcówce – ale kilka ważnych słów ma inny rodzaj niż po polsku. Kolory: <span class="g-der">męski</span>, <span class="g-die">żeński</span>, <span class="g-das">nijaki</span>.');
    h += '<section class="tiles">' +
      '<a class="tile" href="#/rodzaj/quiz">' + ic('tag') + '<b>Jaki to rodzaj?</b><small>15 rzeczowników · ' + S.stats.art + ' trafień</small></a>' +
      '<a class="tile" href="#/rodzaj/przym">' + ic('target') + '<b>Przymiotnik do rzeczownika</b><small>nov, nova czy novo? · ' + S.stats.plur + ' trafień</small></a>' +
      '<a class="tile" href="#/lekcja/g_rod">' + ic('book') + '<b>Lekcja</b><small>rodzaj po końcówce</small></a><a class="tile" href="#/lekcja/g_pridevniki">' + ic('book') + '<b>Lekcja</b><small>zgoda przymiotnika</small></a></section>';
    h += '<section class="card note"><h2>Reguła w jednej tabeli</h2><table class="tbl"><tr><td><span class="g-der">męski</span></td><td>spółgłoska na końcu: stol, čaj, trg · wyjątki: avto, oče</td><td>ta … nov</td></tr><tr><td><span class="g-die">żeński</span></td><td>-a: miza, soba, kava · też część na spółgłoskę: noč, pomoč, cerkev, pot, smer</td><td>ta … nova</td></tr><tr><td><span class="g-das">nijaki</span></td><td>-o, -e: okno, mesto, morje, jajce</td><td>to … novo</td></tr></table><p class="muted small">Inaczej niż po polsku: miza (stół) i soba (pokój) są żeńskie, čaj (herbata) i muzej – męskie.</p></section>';
    main.innerHTML = h;
  };
  function genQuiz() {
    var pool = U.shuffle(nounPool()).slice(0, 15), k = 0, good = 0, keys = ['m', 'f', 'n'];
    main.innerHTML = head('Jaki to rodzaj?', 'Klawisze 1–3 też działają.', '#/rodzaj') + '<div class="sessbar"></div><div id="stage"></div>';
    function keyh(e) { var n = +e.key; if (n >= 1 && n <= 3) { var b = $$('.opt')[n - 1]; if (b && !b.disabled) b.click(); } if (e.key === 'Enter') { var nx = $('#nx'); if (nx) { e.preventDefault(); nx.click(); } } }
    document.addEventListener('keydown', keyh); cleanup = function () { document.removeEventListener('keydown', keyh); };
    function q() {
      if (k >= pool.length) { $('#stage').innerHTML = '<section class="card empty"><h2>' + good + '/' + pool.length + '</h2><p>' + (good >= pool.length - 2 ? 'Odlično! Rodzaj masz w małym palcu.' : 'Wyjątki wymagają czasu – wracaj tu regularnie.') + '</p><div class="row center"><button class="btn primary" id="again">Jeszcze raz</button><a class="btn" href="#/rodzaj">Wróć</a></div></section>'; $('#again').onclick = genQuiz; return; }
      var w = pool[k], g = gen(w);
      $('.sessbar').innerHTML = bar(k, pool.length) + '<span>' + (k + 1) + '/' + pool.length + '</span>';
      $('#stage').innerHTML = '<div class="card fc qcard"><div class="big"><span lang="sl" class="ua">' + esc(w.ua) + '</span></div><p class="muted">' + esc(w.pl) + '</p></div><div class="opts three">' +
        keys.map(function (a, i) { return '<button class="btn opt artbtn" data-a="' + a + '"><kbd>' + (i + 1) + '</kbd><span class="' + GN[a][2] + ' artopt">' + GN[a][0] + '</span></button>'; }).join('') + '</div><div id="fb"></div>';
      $$('.opt').forEach(function (b) {
        b.onclick = function () {
          var a = b.getAttribute('data-a'), ok = a === g;
          $$('.opt').forEach(function (x) { x.disabled = true; if (x.getAttribute('data-a') === g) x.classList.add('right'); });
          if (ok) { good++; S.stats.art++; G.save(); G.addXP(1); G.sfx('ok'); b.classList.add('pop'); } else { b.classList.add('wrong'); G.sfx('bad'); }
          SP.speak(w.ua);
          $('#fb').innerHTML = '<div class="verdict ' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? G.praise() : 'Niezupełnie.') + '</b></div>' + genRule(w) + '<button class="btn primary block" id="nx">Dalej <kbd>Enter</kbd></button>';
          $('#nx').onclick = function () { k++; q(); };
        };
      });
    }
    q();
  }
  function adjQuiz() {
    var adjs = UA.WORDS.filter(adjForms), nouns = U.shuffle(nounPool()).slice(0, 12), k = 0, good = 0;
    main.innerHTML = head('Przymiotnik do rzeczownika', 'Wybierz formę przymiotnika, która pasuje do rodzaju rzeczownika: męski bez końcówki, żeński -a, nijaki -o / -e.', '#/rodzaj') + '<div class="sessbar"></div><div id="stage"></div>';
    function q() {
      if (k >= nouns.length) { $('#stage').innerHTML = '<section class="card empty"><h2>' + good + '/' + nouns.length + '</h2><div class="row center"><button class="btn primary" id="again">Jeszcze raz</button><a class="btn" href="#/rodzaj">Wróć</a></div></section>'; $('#again').onclick = adjQuiz; return; }
      var w = nouns[k], g = gen(w), a = U.pick(adjs), F = adjForms(a), right = F[g], opts = U.shuffle([F.m, F.f, F.n]);
      $('.sessbar').innerHTML = bar(k, nouns.length) + '<span>' + (k + 1) + '/' + nouns.length + '</span>';
      $('#stage').innerHTML = '<div class="card fc qcard"><p class="qtitle">' + esc(a.ua) + ' – ' + esc(a.pl) + '</p><div class="big"><span class="gap">___</span> <span lang="sl" class="ua">' + esc(w.ua) + '</span></div><p class="muted">' + esc(w.pl) + '</p></div><div class="opts three">' +
        opts.map(function (o) { return '<button class="btn opt" data-o="' + esc(o) + '"><span lang="sl" class="ua">' + esc(o) + '</span></button>'; }).join('') + '</div><div id="fb"></div>';
      $$('.opt').forEach(function (b) {
        b.onclick = function () {
          var ok = b.getAttribute('data-o') === right;
          $$('.opt').forEach(function (x) { x.disabled = true; if (x.getAttribute('data-o') === right) x.classList.add('right'); });
          if (ok) { good++; S.stats.plur++; G.save(); G.addXP(1); G.sfx('ok'); } else { b.classList.add('wrong'); G.sfx('bad'); }
          SP.speak(right + ' ' + w.ua);
          $('#fb').innerHTML = '<div class="verdict ' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? G.praise() : 'Niezupełnie.') + '</b> <span lang="sl">' + esc(right + ' ' + w.ua) + '</span></div><div class="why">' + ic('tag') + '<p>„' + esc(w.ua) + '” jest rodzaju <span class="' + GN[g][2] + '">' + GN[g][3] + '</span>, więc przymiotnik ' + (g === 'm' ? 'ma formę podstawową, bez końcówki' : g === 'f' ? 'kończy się na -a' : 'kończy się na -o (po miękkiej spółgłosce -e)') + '.</p></div><button class="btn primary block" id="nx">Dalej</button>';
          $('#nx').onclick = function () { k++; q(); };
        };
      });
    }
    q();
  }

  /* ============================================================
     ODMIANA CZASOWNIKÓW – tabela i zadania
     [bezokolicznik, polski, jaz, ti, on, midva, mi, vi, oni, im. m., im. ż., typ]
     ============================================================ */
  var PERS = [['jaz', 2, 'ja'], ['ti', 3, 'ty'], ['on / ona', 4, 'on / ona'], ['midva', 5, 'my dwoje'], ['mi', 6, 'my'], ['vi', 7, 'wy / Pan(i)'], ['oni', 8, 'oni']];
  var VTYP = { a: 'typ -am', i: 'typ -im', e: 'typ -em', n: 'nieregularny' };
  function vStat(v, ok) { S.vstat = S.vstat || {}; var x = S.vstat[v[0]] || { ok: 0, bad: 0 }; if (ok) { x.ok++; S.stats.verbs = (S.stats.verbs || 0) + 1; } else x.bad++; S.vstat[v[0]] = x; G.save(); }
  function vHard(v) { var x = (S.vstat || {})[v[0]]; return !!(x && x.bad > x.ok); }
  function vPick(n, filter) {
    var base = UA.VERBS.filter(filter || function () { return true; });
    var hard = U.shuffle(base.filter(vHard)).slice(0, Math.ceil(n / 2)), out = hard.slice();
    U.shuffle(base).forEach(function (v) { if (out.length < n && out.indexOf(v) < 0) out.push(v); });
    return U.shuffle(out);
  }
  function vRefl(v) { return / se$/.test(v[0]); }
  function vPl(v) { var f = v[10].replace(/ se$/, ''); return f.slice(0, -1) + 'i'; } // imiesłów lm. m.: šla → šli, delala → delali
  function vSay(v) { return v[2] + ', ' + v[3] + ', ' + v[4] + '. ' + v[9] + ', ' + v[10]; }
  function vRow(v) {
    var x = (S.vstat || {})[v[0]], dot = x ? (x.ok >= 3 && x.ok > x.bad ? 'k' : 'l') : '';
    return '<tr><td>' + say(vSay(v)) + '</td><td data-l="bezokolicznik"><b lang="sl">' + esc(v[0]) + '</b><small>' + esc(v[1]) + ' · ' + VTYP[v[11]] + '</small></td>' +
      '<td data-l="jaz / ti / on"><span lang="sl" class="' + (v[11] === 'n' ? 'vchg' : '') + '">' + esc(v[2]) + ', ' + esc(v[3]) + ', ' + esc(v[4]) + '</span></td>' +
      '<td data-l="mi / vi / oni"><span lang="sl">' + esc(v[6]) + ', ' + esc(v[7]) + ', ' + esc(v[8]) + '</span></td>' +
      '<td data-l="czas przeszły"><span lang="sl">' + esc(v[9]) + ' / ' + esc(v[10]) + '</span></td>' +
      '<td><span class="dots" title="opanowanie"><i class="' + dot + '"></i></span></td></tr>';
  }
  function vCard(v) {
    return '<div class="reveal"><div class="big sm" lang="sl">' + esc(v[0]) + '</div><div class="pl">' + esc(v[1]) + ' · ' + VTYP[v[11]] + '</div><table class="tbl vmini">' + PERS.map(function (p) { return '<tr><td>' + p[0] + '</td><td lang="sl">' + esc(v[p[1]]) + '</td></tr>'; }).join('') + '<tr><td>przeszły</td><td lang="sl">' + esc(v[9]) + ' / ' + esc(v[10]) + '</td></tr></table>' + say(vSay(v)) + '</div>';
  }
  V.czasowniki = function (mode) {
    S.vstat = S.vstat || {};
    if (mode === 'forma') return verbType();
    if (mode === 'przeszly') return verbPast();
    if (mode === 'abc') return verbAbc();
    var h = head('Odmiana czasowników', UA.VERBS.length + ' najważniejszych czasowników: czas teraźniejszy (wszystkie osoby, z liczbą podwójną) i imiesłów na -l do czasu przeszłego, przyszłego i warunkowego. Końcówki są zawsze te same: -m, -š, –, -va, -mo, -te, -jo.');
    h += '<section class="tiles">' + [
      ['forma', 'pen', 'Wpisz formę', 'np. mi + govoriti → govorimo'], ['przeszly', 'pen', 'Czas przeszły', 'np. ona + pisati → je pisala'],
      ['abc', 'target', 'Wybierz formę', 'ABCD'], ['../lekcja/g_glagoli', 'book', 'Lekcja', 'trzy typy odmiany']
    ].map(function (t) { return '<a class="tile" href="#/' + (t[0].indexOf('../') === 0 ? t[0].slice(3) : 'czasowniki/' + t[0]) + '">' + ic(t[1]) + '<b>' + t[2] + '</b><small>' + t[3] + '</small></a>'; }).join('') + '</section>';
    h += '<div class="filters"><input id="vq" type="search" placeholder="Szukaj po słoweńsku lub po polsku…" aria-label="Szukaj"></div><div class="chips" id="vf">' +
      [['all', 'Wszystkie'], ['a', 'Typ -am'], ['i', 'Typ -im'], ['e', 'Typ -em'], ['n', 'Nieregularne'], ['hard', 'Moje trudne']].map(function (c, i) { return '<button class="chip' + (i ? '' : ' on') + '" data-f="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div>';
    h += '<div class="vwrap"><table class="vtab"><thead><tr><th></th><th>bezokolicznik</th><th>jaz / ti / on</th><th>mi / vi / oni</th><th>przeszły (m. / ż.)</th><th></th></tr></thead><tbody id="vbody"></tbody></table></div>';
    h += '<p class="muted small">Legenda: <span class="vchg">wyróżnienie</span> – czasownik nieregularny (biti, jesti, iti, vedeti, dati). Liczba podwójna (midva) to forma „jaz” z -va zamiast -m: delam → delava, grem → greva (wyjątek: sem → sva).</p>';
    main.innerHTML = h;
    var f = 'all';
    function draw() {
      var q = U.plain($('#vq').value);
      var vs = UA.VERBS.filter(function (v) {
        if (f === 'hard' && !vHard(v)) return false; if (f !== 'all' && f !== 'hard' && v[11] !== f) return false;
        return !q || v.some(function (x, i) { return i < 11 && U.plain(x).indexOf(q) >= 0; });
      });
      $('#vbody').innerHTML = vs.map(vRow).join('') || '<tr><td colspan="6" class="muted">' + (f === 'hard' ? 'Brak – zrób kilka zadań, a tu pojawią się czasowniki, w których się mylisz.' : 'Brak wyników.') + '</td></tr>';
    }
    $('#vq').oninput = draw;
    $$('#vf .chip').forEach(function (b) { b.onclick = function () { f = b.getAttribute('data-f'); $$('#vf .chip').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); }; });
    draw();
  };
  // wspólny widok zadania z wpisywaniem
  function verbTypeRun(title, sub, makeItem, again) {
    var items = [], k = 0, good = 0, finished = false;
    for (var i = 0; i < 12; i++) items.push(makeItem(i));
    main.innerHTML = head(title, sub, '#/czasowniki') + '<div class="sessbar"></div><div id="stage"></div>';
    function keyh(e) { if (e.key === 'Enter' && finished) { var nx = $('#nx'); if (nx) { e.preventDefault(); nx.click(); } } }
    document.addEventListener('keydown', keyh); cleanup = function () { document.removeEventListener('keydown', keyh); };
    function q() {
      if (k >= items.length) {
        G.checkBadges(); if (good >= items.length - 1) G.confetti();
        $('.sessbar').innerHTML = '';
        $('#stage').innerHTML = '<section class="card empty"><h2>' + good + '/' + items.length + '</h2><p>' + (good >= items.length - 2 ? 'Odlično!' : 'Czasowniki z błędami trafią do filtra „Moje trudne” i będą wracać częściej.') + '</p><div class="row center"><button class="btn primary" id="again">Jeszcze raz</button><a class="btn" href="#/czasowniki">Tabela</a></div></section>';
        $('#again').onclick = again; return;
      }
      var it = items[k]; finished = false;
      $('.sessbar').innerHTML = bar(k, items.length) + '<span>' + (k + 1) + '/' + items.length + '</span>';
      $('#stage').innerHTML = '<div class="card fc qcard"><p class="qtitle">' + it.label + '</p><div class="big" lang="sl">' + esc(it.v[0]) + '</div><div class="meta">' + esc(it.v[1]) + '</div>' +
        '<div class="ansrow"><input id="ans" class="answer" placeholder="' + esc(it.ph) + '"><button class="btn primary" id="chk">Sprawdź</button></div><div id="kbh"></div></div><div id="fb"></div>';
      var inp = $('#ans'); $('#kbh').appendChild(UA.KB(inp, check)); $('#chk').onclick = check;
      if (!('ontouchstart' in window) || S.settings.sysKb) inp.focus();
      function check() {
        if (finished) return;
        var a = norm(inp.value).replace(/^(jaz|ti|on|ona|ono|midva|medve|mi|vi|oni|one) /, ''); if (!a) return;
        var ok = it.exp.some(function (x) { return a === norm(x); }), dia = !ok && it.exp.some(function (x) { return U.plain(a) === U.plain(x); });
        finished = true; inp.disabled = true; $('#kbh').innerHTML = '';
        if (ok) { good++; G.addXP(1); } vStat(it.v, ok); G.sfx(ok ? 'ok' : 'bad'); SP.speak(it.exp[0]);
        $('#fb').innerHTML = '<div class="verdict ' + (ok ? 'ok' : dia ? 'typo' : 'bad') + '"><b>' + (ok ? G.praise() : dia ? 'Prawie – sprawdź haczyki (č, š, ž).' : 'Niezupełnie.') + '</b> ' + (ok ? '' : 'Poprawnie: <b lang="sl">' + esc(it.exp[0]) + '</b>') + '</div>' + (it.note ? '<div class="why">' + ic('book') + '<p>' + it.note + '</p></div>' : '') + vCard(it.v) + '<button class="btn primary block" id="nx">Dalej <kbd>Enter</kbd></button>';
        $('#nx').onclick = function () { k++; q(); };
      }
    }
    q();
  }
  function verbType() {
    var vs = vPick(12);
    verbTypeRun('Wpisz formę', 'Wpisz odmieniony czasownik (bez zaimka). Litery č, š, ž masz na pasku pod polem.', function (i) {
      var v = vs[i], p = U.pick(PERS);
      return { v: v, label: p[0] + ' (' + p[2] + ') …', ph: 'forma…', exp: [v[p[1]]], note: v[11] === 'n' ? 'To czasownik nieregularny – jego formy trzeba zapamiętać.' : 'Typ ' + VTYP[v[11]].slice(4) + ': temat + końcówka ' + ['-m', '-š', '–', '-va', '-mo', '-te', '-jo'][PERS.indexOf(p)] + '.' };
    }, verbType);
  }
  function verbPast() {
    var vs = vPick(12, function (v) { return !vRefl(v); });
    var P = [['jaz (mężczyzna)', 'sem', 9], ['jaz (kobieta)', 'sem', 10], ['ti (mężczyzna)', 'si', 9], ['ti (kobieta)', 'si', 10], ['on', 'je', 9], ['ona', 'je', 10], ['mi', 'smo', 'pl'], ['oni', 'so', 'pl']];
    verbTypeRun('Czas przeszły', 'Wpisz formę „biti” i imiesłów na -l, np. „sem delal”, „je pisala”.', function (i) {
      var v = vs[i], p = U.pick(P), part = p[2] === 'pl' ? vPl(v) : v[p[2]];
      return { v: v, label: p[0] + ' – czas przeszły', ph: 'np. sem delal', exp: [p[1] + ' ' + part, part + ' ' + p[1]], note: 'Czas przeszły = ' + p[1] + ' (forma „biti”) + imiesłów ' + (p[2] === 10 ? 'żeński na -la' : p[2] === 'pl' ? 'w liczbie mnogiej na -li' : 'męski na -l') + '. Jak staropolskie „był jeśm” → „byłem”.' };
    }, verbPast);
  }
  function verbAbc() {
    var items = vPick(10).map(function (v) {
      var p = U.pick(PERS), right = v[p[1]], opts = [right];
      U.shuffle(PERS).forEach(function (o) { var x = v[o[1]]; if (opts.length < 4 && opts.indexOf(x) < 0) opts.push(x); });
      opts = U.shuffle(opts);
      return { title: p[0] + ' (' + p[2] + ') …', prompt: '<div class="big" lang="sl">' + esc(v[0]) + '</div><div class="meta">' + esc(v[1]) + '</div>', opts: opts.map(function (o) { return '<span lang="sl">' + esc(o) + '</span>'; }), a: opts.indexOf(right), sayAfter: p[0].split(' ')[0] + ' ' + right, reveal: vCard(v), onAnswer: function (ok) { vStat(v, ok); } };
    });
    runMC({ title: 'Wybierz formę', back: '#/czasowniki', items: items, again: verbAbc, onEnd: function () { G.checkBadges(); return '<div class="fb ok"><b>Pamiętaj:</b><p>jaz -m · ti -š · on – · midva -va · mi -mo · vi -te · oni -jo.</p></div>'; } });
  }

  /* ============================================================
     DIALOGI
     ============================================================ */
  V.dialogi = function () {
    var h = head('Dialogi', 'Krótkie scenki z życia: odsłuch, tekst do odkrycia, odgrywanie ról, shadowing z nagrywaniem i dyktando.');
    h += '<section class="dlist">' + UA.DIALOGS.map(function (d) {
      return '<a class="card dl" href="#/dialog/' + d.id + '">' + ic('chat') + '<div><b>' + esc(d.t) + '</b><small lang="sl">' + st(d.ua) + ' · ' + d.lines.length + ' kwestii</small></div>' + (S.dialogs[d.id] ? '<span class="tag sim-t">' + ic('check') + 'przećwiczony</span>' : '') + '</a>';
    }).join('') + '</section>';
    h += '<section class="card note"><h2>' + ic('mic') + ' Shadowing</h2><p>Posłuchaj kwestii, nagraj własną wersję i odtwórz obie po kolei – usłyszysz różnicę w akcencie i melodii. Nagrania zostają tylko w przeglądarce, nic nie jest wysyłane.</p></section>';
    main.innerHTML = h;
  };
  V.dialog = function (id) {
    var d = UA.DIALOGS.filter(function (x) { return x.id === id; })[0]; if (!d) { location.hash = '#/dialogi'; return; }
    var showText = true, showPl = false, rate = S.settings.rate, mine = {}, recIdx = -1, stopFlag = false, running = false;
    function render() {
      var h = head(esc(d.t), '<span lang="sl">' + st(d.ua) + '</span>', '#/dialogi');
      h += '<div class="dctl"><button class="btn primary" id="all">' + ic('play') + ' Cały dialog</button>' +
        '<button class="btn" id="rate">' + ic('slow') + ' Tempo ' + (rate < 1 ? '0,75×' : '1×') + '</button>' +
        '<button class="btn" id="tt">' + ic('eye') + (showText ? ' Ukryj tekst' : ' Pokaż tekst') + '</button>' +
        '<button class="btn" id="tp">' + (showPl ? 'Ukryj tłumaczenie' : 'Tłumaczenie') + '</button></div>' +
        '<div class="dctl"><span class="muted">Odegraj rolę:</span>' + d.roles.map(function (r, i) { return '<button class="btn role" data-r="' + i + '">' + ic('user') + '<span lang="sl">' + st(r) + '</span></button>'; }).join('') +
        '<a class="btn ghost" href="#/dyktando/' + d.id + '">' + ic('pen') + ' Dyktando</a></div>';
      h += '<div class="chatlog">' + d.lines.map(function (l, i) {
        return '<div class="bub r' + l[0] + '" data-i="' + i + '"><div class="who" lang="sl">' + st(d.roles[l[0]]) + '</div>' +
          '<div class="utt" lang="sl">' + (showText ? st(l[1]) : '<button class="reveal" data-i="' + i + '">• • • pokaż</button>') + '</div>' +
          (showPl ? '<div class="plt">' + esc(l[2]) + '</div>' : '') +
          '<div class="tools">' + '<button class="tb1" data-a="say" data-i="' + i + '" aria-label="Odsłuchaj">' + ic('vol') + '</button>' +
          (SP.canRecord() ? '<button class="tb1 ' + (recIdx === i ? 'rec' : '') + '" data-a="rec" data-i="' + i + '" aria-label="Nagraj się">' + ic(recIdx === i ? 'stop' : 'mic') + '</button>' : '') +
          (mine[i] ? '<button class="tb1" data-a="mine" data-i="' + i + '" aria-label="Moje nagranie">' + ic('play') + '<small>ja</small></button><button class="tb1" data-a="cmp" data-i="' + i + '" aria-label="Wzór, potem ja">' + ic('swap') + '<small>porównaj</small></button>' : '') +
          (SP.canRecognize() ? '<button class="tb1" data-a="sr" data-i="' + i + '" aria-label="Rozpoznawanie mowy">' + ic('target') + '<small>rozpoznaj</small></button>' : '') +
          '</div><div class="srres" id="sr' + i + '"></div></div>';
      }).join('') + '</div><div id="rp"></div>';
      if (SP.canRecognize()) h += '<p class="muted small">„Rozpoznaj” sprawdza tylko, czy system rozpoznał słowa – nie ocenia poprawności wymowy (zaliczy np. šok wymówione jak sok). Traktuj to jako zabawę.</p>';
      main.innerHTML = h;
      bind();
    }
    function bind() {
      $('#all').onclick = function () { if (running) { stop(); return; } playSeq(0, -1); };
      $('#rate').onclick = function () { rate = rate < 1 ? 1 : 0.75; render(); };
      $('#tt').onclick = function () { showText = !showText; render(); };
      $('#tp').onclick = function () { showPl = !showPl; render(); };
      $$('.reveal').forEach(function (b) { b.onclick = function () { var i = +b.getAttribute('data-i'); b.parentNode.innerHTML = st(d.lines[i][1]); }; });
      $$('.role').forEach(function (b) { b.onclick = function () { roleplay(+b.getAttribute('data-r')); }; });
      $$('.tb1').forEach(function (b) {
        b.onclick = function () {
          var i = +b.getAttribute('data-i'), a = b.getAttribute('data-a'), line = d.lines[i][1];
          if (a === 'say') { hl(i); SP.speak(line, { rate: rate, onend: function () { hl(-1); } }); }
          if (a === 'rec') {
            if (recIdx === i) { SP.stopRec().then(function (url) { mine[i] = url; recIdx = -1; render(); }); }
            else { SP.startRec().then(function () { recIdx = i; render(); }).catch(function () { G.toast('Brak dostępu do mikrofonu', 'Zezwól przeglądarce na mikrofon'); }); }
          }
          if (a === 'mine') SP.playUrl(mine[i]);
          if (a === 'cmp') { hl(i); SP.speak(line, { rate: rate, onend: function () { setTimeout(function () { SP.playUrl(mine[i], function () { hl(-1); }); }, 300); } }); markDone(); }
          if (a === 'sr') {
            var box = $('#sr' + i); box.innerHTML = '<span class="muted">Słucham… powiedz kwestię.</span>';
            try {
              SP.recognize(function (err, alts) {
                if (err) { box.innerHTML = '<span class="badc">Nie udało się (' + esc(err) + ').</span>'; return; }
                var exp = norm(line).split(' '), best = 0, bestAlt = alts[0];
                alts.forEach(function (al) { var got = norm(al).split(' '), hit = exp.filter(function (w) { return got.indexOf(w) >= 0; }).length / exp.length; if (hit > best) { best = hit; bestAlt = al; } });
                box.innerHTML = 'Rozpoznano: <span lang="sl">„' + esc(bestAlt) + '”</span> – ' + (best >= 1 ? '<b class="okc">wszystkie słowa</b>' : '<b class="mid">' + Math.round(best * 100) + '% słów</b>');
                if (best >= .8) G.addXP(1);
              });
            } catch (e) { box.innerHTML = '<span class="badc">Rozpoznawanie niedostępne.</span>'; }
          }
        };
      });
    }
    function hl(i) { $$('.bub').forEach(function (b) { b.classList.toggle('now', +b.getAttribute('data-i') === i); }); var el = $('.bub.now'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    function stop() { stopFlag = true; running = false; if ('speechSynthesis' in window) speechSynthesis.cancel(); hl(-1); $('#all').innerHTML = ic('play') + ' Cały dialog'; $('#rp').innerHTML = ''; }
    function playSeq(i, userRole) {
      stopFlag = false; running = true; $('#all').innerHTML = ic('stop') + ' Zatrzymaj';
      (function step(i) {
        if (stopFlag) return;
        if (i >= d.lines.length) { running = false; hl(-1); $('#all').innerHTML = ic('play') + ' Cały dialog'; $('#rp').innerHTML = userRole >= 0 ? '<div class="card note"><b>Koniec scenki.</b> Spróbuj teraz drugiej roli albo ukryj tekst.</div>' : ''; markDone(); return; }
        var l = d.lines[i]; hl(i);
        if (l[0] === userRole) {
          $('#rp').innerHTML = '<div class="card yourturn"><b>Twoja kwestia</b><p>' + esc(l[2]) + '</p><p class="muted small">Powiedz ją na głos po słoweńsku.</p><div class="row"><button class="btn" id="hint">Pokaż tekst</button><button class="btn primary" id="go">Dalej</button></div><div id="hintx"></div></div>';
          $('#hint').onclick = function () { $('#hintx').innerHTML = '<p lang="sl" class="ua">' + st(l[1]) + '</p>' + say(l[1]); };
          $('#go').onclick = function () { $('#rp').innerHTML = ''; step(i + 1); };
          $('#rp').scrollIntoView && $('#rp').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        } else SP.speak(l[1], { rate: rate, onend: function () { setTimeout(function () { step(i + 1); }, 450); } });
      })(i);
    }
    function roleplay(r) { showText = false; render(); playSeq(0, r); }
    function markDone() { if (!S.dialogs[d.id]) { S.dialogs[d.id] = U.today(); G.save(); G.addXP(1); G.checkBadges(); } }
    cleanup = function () { stopFlag = true; if (recIdx >= 0) SP.stopRec(); };
    render();
  };

  /* ============================================================
     DYKTANDO
     ============================================================ */
  V.dyktando = function (dlg) {
    var pool = [];
    UA.DIALOGS.forEach(function (d) { if (!dlg || d.id === dlg) d.lines.forEach(function (l) { pool.push([l[1], l[2]]); }); });
    if (!dlg) UA.WORDS.forEach(function (w) { if (w.ex) pool.push([w.ex, w.exPl]); });
    var item, tries = 0;
    var h = head('Dyktando', 'Posłuchaj zdania i wpisz, co słyszysz. Interpunkcja i wielkość liter nie są oceniane; brak haczyka (c zamiast č) liczy się jako błąd tylko w podglądzie – słowo zostaje zaliczone.' + (dlg ? ' Zdania z jednego dialogu.' : ''), dlg ? '#/dialog/' + dlg : null);
    h += '<div class="card fc"><div class="row center"><button class="btn primary big-say" id="p1">' + ic('vol') + ' Odsłuchaj</button><button class="btn" id="p2">' + ic('slow') + ' wolno</button><button class="btn ghost" id="hintb">Podpowiedź (PL)</button></div><p id="hint" class="muted center"></p>' +
      '<div class="ansrow"><input id="ans" class="answer" placeholder="wpisz po słoweńsku…"><button class="btn primary" id="chk">Sprawdź</button></div><div id="kbh"></div><div id="res"></div></div>' +
      '<p class="muted small">Zrobione dyktanda (≥ 90%): ' + S.stats.dict + '</p>';
    main.innerHTML = h;
    var inp = $('#ans');
    $('#kbh').appendChild(UA.KB(inp, check));
    function newItem() { item = U.pick(pool); tries = 0; inp.value = ''; inp.disabled = false; $('#res').innerHTML = ''; $('#hint').textContent = ''; $('#chk').textContent = 'Sprawdź'; $('#chk').onclick = check; $('#kbh').style.display = ''; setTimeout(function () { SP.speak(item[0]); }, 300); }
    $('#p1').onclick = function () { SP.speak(item[0]); };
    $('#p2').onclick = function () { SP.speak(item[0], { rate: .65 }); };
    $('#hintb').onclick = function () { $('#hint').textContent = item[1]; };
    function check() {
      var exp = U.plain(item[0]).split(' '), got = U.plain(inp.value).split(' ').filter(Boolean);
      if (!got.length) return;
      // najdłuższy wspólny podciąg słów
      var m = exp.length, n = got.length, L = [], i, j;
      for (i = 0; i <= m; i++) { L[i] = []; for (j = 0; j <= n; j++) L[i][j] = 0; }
      for (i = m - 1; i >= 0; i--) for (j = n - 1; j >= 0; j--) L[i][j] = exp[i] === got[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
      var hit = {}; i = 0; j = 0; while (i < m && j < n) { if (exp[i] === got[j]) { hit[i] = 1; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
      var score = Object.keys(hit).length / exp.length;
      var words = strip(item[0]).split(/\s+/), sw = item[0].split(/\s+/);
      $('#res').innerHTML = '<div class="verdict ' + (score >= .9 ? 'ok' : score >= .6 ? 'typo' : 'bad') + '"><b>' + Math.round(score * 100) + '%</b> ' + (score >= .9 ? G.praise() : 'Porównaj z wzorem:') + '</div>' +
        '<p class="dict" lang="sl">' + sw.map(function (w, k) { return '<span class="' + (hit[k] ? 'okw' : 'badw') + '">' + st(w) + '</span>'; }).join(' ') + ' ' + say(item[0]) + '</p><p class="muted">' + esc(item[1]) + '</p>';
      inp.disabled = true; $('#kbh').style.display = 'none';
      G.addXP(score >= .9 ? 1 : 0); G.sfx(score >= .9 ? 'ok' : 'bad');
      if (score >= .9) { S.stats.dict++; G.save(); G.checkBadges(); }
      $('#chk').textContent = 'Następne'; $('#chk').onclick = newItem;
      void words;
    }
    newItem();
  };

  /* ============================================================
     GRAMATYKA KONTRASTOWA
     ============================================================ */
  V.gramatyka = function () {
    var h = head('Gramatyka', 'Jedna krótka lekcja do każdej lekcji ścieżki: wyjaśnienie (z tym, skąd się to wzięło i jak to się ma do polskiego) i ćwiczenia sprawdzane automatycznie – wybór i wpisywanie. Zaliczenie od 75%.');
    var lastLv = '';
    UA.GRAMMAR.forEach(function (g, i) {
      var u = g.unit ? unitById(g.unit) : null, lv = u ? u.level : '', sc = S.grammar[g.id];
      if (lv !== lastLv) { h += (lastLv ? '</section>' : '') + '<h2 class="sec">' + (lv ? 'Poziom ' + lv + ' – ' + LEVEL_NAME[lv] : 'Inne') + '</h2><section class="dlist">'; lastLv = lv; }
      h += '<a class="card dl" href="#/lekcja/' + g.id + '"><span class="num">' + (i + 1) + '</span><div><b>' + esc(g.t) + '</b><small>' + (u ? 'do lekcji „' + esc(u.name) + '” · ' : '') + g.quiz.length + ' ćwiczeń' + (u && !unlocked(u) ? ' · lekcja jeszcze zamknięta – możesz czytać' : '') + '</small></div>' + (sc != null ? '<span class="tag ' + (sc >= .75 ? 'sim-t' : 'sim-p') + '">' + Math.round(sc * 100) + '%</span>' : '') + '</a>';
    });
    main.innerHTML = h + '</section>';
  };
  V.lekcja = function (id) {
    var g = UA.GRAMMAR.filter(function (x) { return x.id === id; })[0]; if (!g) { location.hash = '#/gramatyka'; return; }
    var idx = UA.GRAMMAR.indexOf(g), nxt = UA.GRAMMAR[idx + 1], u = g.unit ? unitById(g.unit) : null;
    var h = head(esc(g.t), u ? 'Gramatyka do lekcji „' + esc(u.name) + '”' : '', u ? '#/etap/' + u.id : '#/gramatyka') + '<section class="card lesson" lang="pl">' + g.b + '</section>';
    h += '<h2 class="sec">Sprawdź się</h2><p class="muted small">Aplikacja sprawdza odpowiedzi sama. Zaliczenie: min. 75%. W polach do wpisania litery č, š, ž są na pasku pod polem.</p>' + g.quiz.map(function (q, i) {
      var head2 = '<p><b>' + (i + 1) + '.</b> ' + esc(q[0]) + '</p>';
      if (!q[1]) return '<div class="card qz" data-q="' + i + '">' + head2 + '<div class="ansrow"><input class="answer" placeholder="' + esc(q[4] ? 'podpowiedź: ' + q[4] : 'wpisz…') + '"><button class="btn primary chk">Sprawdź</button></div><div class="kbh"></div><div class="qfb"></div></div>';
      return '<div class="card qz" data-q="' + i + '">' + head2 + '<div class="opts">' + q[1].map(function (o, k) { return '<button class="btn opt" data-k="' + k + '"><span>' + esc(o) + '</span></button>'; }).join('') + '</div><div class="qfb"></div></div>';
    }).join('') + '<div id="sum"></div>';
    main.innerHTML = h;
    var answered = 0, good = 0;
    function mark(box, q, ok, given) {
      var exp = q[1] ? q[1][q[2]] : q[2].split('|')[0];
      $('.qfb', box).innerHTML = '<div class="verdict ' + (ok ? 'ok' : 'bad') + '"><b>' + (ok ? G.praise() : 'Niezupełnie.') + '</b>' + (ok ? '' : ' Poprawnie: <b lang="sl">' + esc(exp) + '</b>' + (given ? ' <span class="muted">(wpisałeś: ' + esc(given) + ')</span>' : '')) + '</div>' + (q[3] ? '<div class="why">' + ic('book') + '<p>' + esc(q[3]) + '</p></div>' : '');
      if (ok) { good++; G.addXP(1); G.sfx('ok'); } else G.sfx('bad');
      answered++;
      if (answered === g.quiz.length) finish();
    }
    function finish() {
      var sc = good / g.quiz.length; S.grammar[g.id] = Math.max(S.grammar[g.id] || 0, sc); G.save(); G.checkBadges();
      if (sc >= .75) G.confetti();
      var opened = u && sc >= .75 && unitProg(u) >= 0.7 ? UA.TOPICS[UA.TOPICS.indexOf(u) + 1] : null;
      $('#sum').innerHTML = '<section class="card empty"><h2>' + good + '/' + g.quiz.length + '</h2><p>' + (sc >= .75 ? 'Lekcja gramatyki zaliczona.' + (opened ? ' Otworzyła się lekcja „' + esc(opened.name) + '”.' : u && unitProg(u) < 0.7 ? ' Teraz słówka – poznaj min. 70% słów lekcji, żeby iść dalej.' : '') : 'Potrzeba min. 75%. Przeczytaj jeszcze raz wyjaśnienie i spróbuj ponownie.') + '</p><div class="row">' +
        (u ? '<a class="btn primary" href="#/' + (sc >= .75 && unitProg(u) < 1 ? 'trening/' + u.id : 'etap/' + u.id) + '">' + (sc >= .75 && unitProg(u) < 1 ? 'Słówka tej lekcji' : 'Wróć do lekcji') + '</a>' : '') +
        (nxt && sc >= .75 ? '<a class="btn" href="#/lekcja/' + nxt.id + '">Następna gramatyka</a>' : '') + '<button class="btn" id="redo">Powtórz</button></div></section>';
      $('#redo').onclick = route;
    }
    $$('.qz').forEach(function (box) {
      var q = g.quiz[+box.getAttribute('data-q')];
      if (!q[1]) {
        var inp = $('.answer', box), btn = $('.chk', box), done = false;
        var check = function () {
          if (done) return; var a = norm(inp.value); if (!a) return;
          done = true; inp.disabled = true; btn.disabled = true; $('.kbh', box).innerHTML = '';
          var ok = q[2].split('|').some(function (x) { return norm(x) === a; });
          mark(box, q, ok, ok ? '' : inp.value);
        };
        $('.kbh', box).appendChild(UA.KB(inp, check)); btn.onclick = check;
        return;
      }
      $$('.opt', box).forEach(function (b) {
        b.onclick = function () {
          var k = +b.getAttribute('data-k');
          $$('.opt', box).forEach(function (x) { x.disabled = true; if (+x.getAttribute('data-k') === q[2]) x.classList.add('right'); });
          if (k !== q[2]) b.classList.add('wrong');
          mark(box, q, k === q[2]);
        };
      });
    });
  };

  /* ============================================================
     ALFABET
     ============================================================ */
  V.alfabet = function (mode) {
    if (mode === 'quiz') return abcQuiz();
    var h = head('Litery i dźwięki', 'Słoweński alfabet ma 25 liter (bez q, w, x, y) i czyta się go prawie tak, jak się pisze. Kropka oznacza, że dźwięk lub zapis różni się od polskiego.');
    h += '<div class="row"><a class="btn primary" href="#/alfabet/quiz">' + ic('target') + ' Ćwiczenie: usłysz i wybierz zapis</a><span class="muted">Obejrzane: ' + Object.keys(S.stats.abc).length + '/' + UA.ALPHABET.length + '</span></div>';
    h += '<div id="det"></div><section class="abc de">' + UA.ALPHABET.map(function (a, i) {
      return '<button class="lt-tile ' + (S.stats.abc[i] ? 'seen' : '') + '" data-i="' + i + '">' + (a[6] ? '<i class="dot" title="inaczej niż po polsku"></i>' : '') + '<b lang="sl">' + esc(a[0].replace(/ \(.*\)$/, '')) + '</b><small>' + esc(a[1]) + '</small></button>';
    }).join('') + '</section>';
    main.innerHTML = h;
    $$('.lt-tile').forEach(function (b) {
      b.onclick = function () {
        var i = +b.getAttribute('data-i'), a = UA.ALPHABET[i];
        if (!S.stats.abc[i]) { S.stats.abc[i] = 1; G.save(); G.addXP(1); }
        b.classList.add('seen');
        $$('.lt-tile').forEach(function (x) { x.classList.toggle('on', x === b); });
        $('#det').innerHTML = '<div class="card letter"><div class="lbig" lang="sl">' + esc(a[0].replace(/ \(.*\)$/, '')) + '</div><div><p><b>' + esc(a[0]) + '</b> → <b>' + esc(a[1]) + '</b> <span class="ipa">[' + esc(a[2]) + ']</span></p><p>' + esc(a[3]) + '</p>' +
          '<p class="exw">' + say(a[4]) + uaw(a[4], 'bigish') + ' <span class="muted">– ' + esc(a[5]) + '</span></p></div></div>';
        SP.speak(a[4]);
        $('#det').scrollIntoView && $('#det').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
    });
  };
  function abcQuiz() {
    function bare(w) { return w.ua; }
    var pool = UA.WORDS.filter(function (w) { var s = bare(w); return s.indexOf(' ') < 0 && s.length >= 3 && s.length <= 11 && w.pos !== 'ф'; });
    var k = 0, good = 0, N = 10;
    main.innerHTML = head('Usłysz i wybierz zapis', 'Posłuchaj słowa i wybierz, jak się je pisze. Ćwiczy č/c, š/s, ž/z, h, lj, nj i nieme e.', '#/alfabet') + '<div class="sessbar"></div><div id="stage"></div>';
    function q() {
      if (k >= N) { $('#stage').innerHTML = '<section class="card empty"><h2>' + good + '/' + N + '</h2><div class="row"><button class="btn primary" id="again">Jeszcze raz</button><a class="btn" href="#/alfabet">Litery i dźwięki</a></div></section>'; $('#again').onclick = abcQuiz; return; }
      var w = U.pick(pool), right = bare(w);
      var others = U.shuffle(pool.filter(function (x) { return x !== w && Math.abs(bare(x).length - right.length) <= 2 && bare(x)[0].toLowerCase() === right[0].toLowerCase(); }).concat(U.shuffle(pool).slice(0, 6))).map(bare).filter(function (t, i, a) { return t !== right && a.indexOf(t) === i; }).slice(0, 3);
      var opts = U.shuffle([right].concat(others));
      $('.sessbar').innerHTML = bar(k, N) + '<span>' + (k + 1) + '/' + N + '</span>';
      $('#stage').innerHTML = '<div class="card fc qcard">' + listenBtn(right) + '</div><div class="opts">' + opts.map(function (o) { return '<button class="btn opt" data-o="' + esc(o) + '"><span lang="sl" class="ua">' + esc(o) + '</span></button>'; }).join('') + '</div><div id="fb"></div>';
      setTimeout(function () { SP.speak(right); }, 250);
      $$('.opt').forEach(function (b) {
        b.onclick = function () {
          $$('.opt').forEach(function (x) { x.disabled = true; if (x.getAttribute('data-o') === right) x.classList.add('right'); });
          if (b.getAttribute('data-o') === right) { good++; G.addXP(1); G.sfx('ok'); } else { b.classList.add('wrong'); G.sfx('bad'); }
          SP.speak(right);
          $('#fb').innerHTML = '<p class="center">' + uaw(w.ua) + ' – ' + esc(w.pl) + '</p><button class="btn primary block" id="nx">Dalej</button>'; $('#nx').onclick = function () { k++; q(); };
        };
      });
    }
    q();
  }

  /* ============================================================
     WIĘCEJ (menu na telefonie) i USTAWIENIA
     ============================================================ */
  V.wiecej = function () {
    main.innerHTML = head('Więcej') + '<section class="dlist">' + NAV.filter(function (n) { return !n[3]; }).map(function (n) {
      return '<a class="card dl" href="#/' + n[0] + '">' + ic(n[2]) + '<div><b>' + n[1] + '</b></div>' + ic('next') + '</a>';
    }).join('') + '</section>';
  };
  V.ustawienia = function () {
    var s = S.settings, vs = SP.voiceStatus();
    var h = head('Ustawienia');
    h += '<section class="card form">' +
      '<label>Nowe słowa dziennie <input type="number" id="npd" min="0" max="50" value="' + s.newPerDay + '"></label>' +
      '<label>Cel dzienny (XP) <input type="number" id="goal" min="10" max="500" step="10" value="' + s.goal + '"></label>' +
      '<label class="sw"><input type="checkbox" id="gen"' + (s.gender !== false ? ' checked' : '') + '> Kolory rodzaju (męski / żeński / nijaki)</label>' +
      '<label class="sw"><input type="checkbox" id="ap"' + (s.autoplay ? ' checked' : '') + '> Automatycznie czytaj słowo na karcie</label>' +
      '<label class="sw"><input type="checkbox" id="kb"' + (s.sysKb ? ' checked' : '') + '> Używaj klawiatury systemowej (pasek č š ž zostaje)</label>' +
      '<label class="sw"><input type="checkbox" id="snd"' + (s.sound ? ' checked' : '') + '> Dźwięki</label>' +
      '<label>Tempo mowy <select id="rate"><option value="0.75"' + (s.rate < 1 ? ' selected' : '') + '>0,75×</option><option value="1"' + (s.rate >= 1 ? ' selected' : '') + '>1×</option></select></label>' +
      '<label>Motyw <select id="th"><option value="">ciemny alpejski</option><option value="light"' + (s.theme === 'light' ? ' selected' : '') + '>jasny alpejski</option></select></label></section>';
    h += '<section class="card"><h2>' + ic('vol') + ' Głos</h2><p>' + (vs.ok ? 'Używany głos: <b>' + esc(vs.name) + '</b>' : esc(vs.msg)) + '</p><button class="btn" data-say="Pozdravljeni! To je slovenski jezik.">' + ic('play') + ' Test głosu</button></section>';
    if (!vs.ok) h += voiceHelp(vs);
    h += '<section class="card"><h2>Postęp</h2><p class="muted">Postęp jest zapisany tylko w tej przeglądarce. Zrób kopię, żeby przenieść go na inne urządzenie.</p><div class="row"><button class="btn" id="exp">Eksportuj (plik)</button><label class="btn">Importuj<input type="file" id="imp" accept=".json,application/json" hidden></label><button class="btn danger" id="rst">Wyzeruj wszystko</button></div></section>';
    h += '<section class="card note"><h2>O treściach</h2><p>' + UA.WORDS.length + ' słów w ' + UA.TOPICS.length + ' lekcjach (A1–B1 + „Podróż po Słowenii”), ' + UA.GRAMMAR.length + ' lekcji gramatyki z ćwiczeniami, ' + UA.VERBS.length + ' czasowników w tabeli odmiany, ' + (UA.TEXTS || []).length + ' czytanki, ' + UA.FRIENDS.length + ' fałszywych przyjaciół, ' + UA.DIALOGS.length + ' dialogów. Słoweński standardowy (knjižni jezik); w mowie potocznej i dialektach usłyszysz sporo uproszczeń.</p><p><b>Ważne:</b> treść przygotowano bez udziału native speakera. Przykłady i objaśnienia warto skonsultować ze slawistą lub lektorem – tego nie zastąpi ani model językowy, ani synteza mowy.</p></section>';
    main.innerHTML = h;
    function upd(k, v) { s[k] = v; G.save(); }
    $('#npd').onchange = function () { upd('newPerDay', Math.max(0, Math.min(50, +this.value || 0))); };
    $('#goal').onchange = function () { upd('goal', Math.max(10, +this.value || 30)); renderStatus(); };
    $('#gen').onchange = function () { upd('gender', this.checked); };
    $('#ap').onchange = function () { upd('autoplay', this.checked); };
    $('#kb').onchange = function () { upd('sysKb', this.checked); };
    $('#snd').onchange = function () { upd('sound', this.checked); };
    $('#rate').onchange = function () { upd('rate', +this.value); };
    $('#th').onchange = function () { upd('theme', this.value); applyTheme(); };
    $('#exp').onclick = function () {
      var blob = new Blob([JSON.stringify(S)], { type: 'application/json' }), a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'slowenski-postep-' + new Date().toISOString().slice(0, 10) + '.json'; a.click();
    };
    $('#imp').onchange = function () {
      var f = this.files[0]; if (!f) return;
      f.text().then(function (t) { var o = JSON.parse(t); if (!o.srs) throw 0; localStorage.setItem(G.KEY, JSON.stringify(o)); location.reload(); }).catch(function () { G.toast('Nieprawidłowy plik', 'To nie jest kopia postępu z tej aplikacji'); });
    };
    $('#rst').onclick = function () { if (confirm('Na pewno usunąć cały postęp? Tego nie da się cofnąć.')) { localStorage.removeItem(G.KEY); location.reload(); } };
  };

  function applyTheme() { document.documentElement.setAttribute('data-theme', S.settings.theme === 'light' ? 'light' : 'dark'); var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', S.settings.theme === 'light' ? '#f3f8f5' : '#07131a'); }
  applyTheme();
  route();
})();
