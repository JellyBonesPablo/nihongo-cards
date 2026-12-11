(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const { answer, dayKey, endOfDay, formatIvl, newCard, MIN } = window.SRS;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const bookName = (b) => (b === 1 ? 'みんなの日本語 I' : 'みんなの日本語 II');
  const groupName = (sec, b) => (sec === 'k' ? (b === 1 ? 'Basic kanji · Part 1' : 'Basic kanji · Part 2') : bookName(b));

  // ---------- Sections & decks ----------
  const SECTIONS = {
    v: { name: 'Vocabulary', short: 'Vocab', desc: 'Minna no Nihongo Shokyū I & II vocabulary by lesson (1–50).',
         dirs: { r: 'Japanese → English', p: 'English → Japanese' } },
    g: { name: 'Grammar', short: 'Grammar', desc: 'Grammar points of each Minna no Nihongo lesson, with example sentences.',
         dirs: { r: 'Pattern → meaning', p: 'English sentence → Japanese' } },
    k: { name: 'Kanji', short: 'Kanji', desc: '317 basic kanji (about JLPT N5–N4) in 21 sets, with readings, an example word and stroke order.',
         dirs: { r: 'Kanji → meaning & reading', p: 'Meaning → write the kanji' } },
    p: { name: 'Phrases', short: 'Phrases', desc: 'Practical phrases for everyday life in Japan.',
         dirs: { r: 'Japanese → English', p: 'English → Japanese' } },
  };
  const SEC_KEYS = Object.keys(SECTIONS);

  const DECKS = [];            // { key, sec, book, num, title, label, items }
  const ITEM_BY_ID = new Map();
  const lines = (txt) => txt.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => l.split('|').map((x) => x.trim()));

  function addDeck(deck) { DECKS.push(deck); deck.items.forEach((it) => ITEM_BY_ID.set(it.id, it)); }

  (function loadData() {
    // Vocabulary (Minna no Nihongo). A word repeated in a later lesson is kept only the first time.
    const seen = new Set();
    for (const L of window.VOCAB_DATA || []) {
      const items = [];
      for (const [kana, kanji = '', en = ''] of lines(L.words)) {
        const k = kana + '|' + kanji;
        if (seen.has(k)) continue;
        seen.add(k);
        items.push({ id: `mv:${L.lesson}:${kana}:${kanji}`, sec: 'v', kana, kanji, en });
      }
      addDeck({ key: `v:${L.lesson}`, sec: 'v', book: L.book, num: L.lesson, title: L.title, label: `L${L.lesson}`, items });
    }
    for (const L of window.GRAMMAR_DATA || []) {
      const items = lines(L.items).map(([pattern, meaning = '', exJp = '', exEn = '']) =>
        ({ id: `mg:${L.lesson}:${pattern}`, sec: 'g', pattern, meaning, exJp, exEn }));
      addDeck({ key: `g:${L.lesson}`, sec: 'g', book: L.book, num: L.lesson, title: L.title, label: `L${L.lesson}`, items });
    }
    for (const L of window.KANJI_DATA || []) {
      const items = lines(L.items).map(([ch, meaning = '', on = '', kun = '', exWord = '', exRead = '', exEn = '']) =>
        ({ id: `k:${ch}`, sec: 'k', ch, meaning, on, kun, exWord, exRead, exEn }));
      addDeck({ key: `k:${L.lesson}`, sec: 'k', book: L.book, num: L.lesson, title: L.title, label: `Set ${L.lesson}`, items });
    }
    for (const G of window.PHRASE_DATA || []) {
      const items = lines(G.items).map(([kana, written = '', en = '']) =>
        ({ id: `p:${written || kana}`, sec: 'p', kana, kanji: written === kana ? '' : written, en }));
      addDeck({ key: `p:${G.group}`, sec: 'p', book: 0, num: G.group, title: G.title, label: `${G.group}`, items });
    }
    DECKS.forEach((d) => d.items.forEach((it) => (it.deck = d)));
  })();
  const decksOf = (sec) => DECKS.filter((d) => d.sec === sec);

  // ---------- Storage ----------
  const K = { cards: 'genki.cards', settings: 'genki.settings', daily: 'genki.daily' };
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  const DEFAULT_SETTINGS = {
    newPerDay: 15, revPerDay: 200, script: 'both', autoSpeak: false, section: 'v', padMode: 'order',
    dirs: { v: { r: true, p: true }, g: { r: true, p: true }, k: { r: true, p: false }, p: { r: true, p: true } },
    selected: { v: ['v:1'], g: ['g:1'], k: ['k:1'], p: ['p:1'] },
    curriculum: 'mnn',
  };

  function migrateSettings(s) {
    const out = { ...DEFAULT_SETTINGS, ...s };
    out.dirs = { ...DEFAULT_SETTINGS.dirs, ...(s.dirs || {}) };
    out.selected = { ...DEFAULT_SETTINGS.selected, ...(s.selected || {}) };
    // v1 format: dirs = {r, p}, lessons = [1, 2, ...]
    if (s.dirs && typeof s.dirs.r === 'boolean') { out.dirs.v = { r: s.dirs.r, p: s.dirs.p }; delete out.dirs.r; delete out.dirs.p; }
    if (Array.isArray(s.lessons)) { out.selected.v = s.lessons.map((n) => `v:${n}`); delete out.lessons; }
    if (!SECTIONS[out.section]) out.section = 'v';
    // Switched from Genki to Minna no Nihongo: Genki lesson picks don't carry over; kanji sets were renumbered (L3→Set 1).
    if (s.curriculum !== 'mnn') {
      out.selected.v = [...DEFAULT_SETTINGS.selected.v];
      out.selected.g = [...DEFAULT_SETTINGS.selected.g];
      out.selected.k = (s.selected?.k || []).map((key) => `k:${Number(key.split(':')[1]) - 2}`);
      out.curriculum = 'mnn';
    }
    const valid = new Set(DECKS.map((d) => d.key));
    for (const sec of SEC_KEYS) out.selected[sec] = (out.selected[sec] || []).filter((key) => valid.has(key));
    return out;
  }

  let settings = migrateSettings(load(K.settings, {}));
  let cards = load(K.cards, {});
  let daily = load(K.daily, {});

  function today() {
    const d = dayKey();
    if (daily.day !== d || !daily.new) {
      const carry = daily.day === d && daily.newDone !== undefined; // v1 same-day migration
      daily = {
        day: d,
        new: Object.fromEntries(SEC_KEYS.map((s) => [s, carry && s === 'v' ? daily.newDone : 0])),
        rev: Object.fromEntries(SEC_KEYS.map((s) => [s, carry && s === 'v' ? daily.revDone : 0])),
        touched: carry ? daily.touched || [] : [],
      };
      save(K.daily, daily);
    }
    return daily;
  }
  const saveAll = () => { save(K.cards, cards); save(K.daily, daily); };
  const saveSettings = () => save(K.settings, settings);

  // ---------- Queue ----------
  const dirsOf = (sec) => ['r', 'p'].filter((d) => settings.dirs[sec][d]);
  const cid = (it, d) => `${it.id}|${d}`;
  const itemOf = (id) => ITEM_BY_ID.get(id.slice(0, id.lastIndexOf('|')));

  function collect(sec, deckKeys, now = Date.now()) {
    const eod = endOfDay(now);
    const touched = new Set(today().touched);
    const res = { newList: [], learn: [], review: [] };
    const keys = new Set(deckKeys);
    for (const deck of decksOf(sec)) {
      if (!keys.has(deck.key)) continue;
      for (const it of deck.items) {
        let newTaken = false, revTaken = false;
        for (const d of dirsOf(sec)) {
          const id = cid(it, d);
          const st = cards[id];
          if (!st || st.s === 'new') {
            // Bury siblings: only one direction of an item is introduced per day.
            if (!newTaken && !touched.has(it.id)) { res.newList.push(id); newTaken = true; }
          } else if (st.s === 'learn' || st.s === 'relearn') {
            res.learn.push(id);
          } else if (st.due < eod && !revTaken && !touched.has(it.id)) {
            res.review.push(id); revTaken = true;
          }
        }
      }
    }
    return res;
  }

  function queueState(sec, now = Date.now()) {
    const t = today();
    const q = collect(sec, settings.selected[sec], now);
    q.review.sort((a, b) => cards[a].due - cards[b].due);
    q.learn.sort((a, b) => cards[a].due - cards[b].due);
    return {
      ...q,
      newCount: Math.min(q.newList.length, Math.max(0, settings.newPerDay - t.new[sec])),
      revCount: Math.min(q.review.length, Math.max(0, settings.revPerDay - t.rev[sec])),
    };
  }

  function nextCard(sec, now = Date.now()) {
    const q = queueState(sec, now);
    const dueLearn = q.learn.filter((id) => cards[id].due <= now);
    if (dueLearn.length) return { id: dueLearn[0], q };
    const t = today();
    const pickNew = q.newCount > 0 && (q.revCount === 0 || (t.new[sec] + t.rev[sec]) % 4 === 3);
    if (pickNew) return { id: q.newList[0], q };
    if (q.revCount > 0) {
      const pool = q.review.slice(0, Math.min(5, q.revCount));
      return { id: pool[Math.floor(Math.random() * pool.length)], q };
    }
    const ahead = q.learn.filter((id) => cards[id].due <= now + 20 * MIN);
    if (ahead.length) return { id: ahead[0], q };
    return { id: null, q };
  }

  // ---------- Card rendering ----------
  function jpHTML(w, mode = settings.script) {
    if (!w.kanji || mode === 'kana') return `<span class="jp">${esc(w.kana)}</span>`;
    if (mode === 'kanji') return `<span class="jp">${esc(w.kanji)}</span>`;
    return `<span class="jp"><ruby>${esc(w.kanji)}<rt>${esc(w.kana)}</rt></ruby></span>`;
  }
  const ruby = (word, reading) => (word === reading || !reading ? esc(word) : `<ruby>${esc(word)}<rt>${esc(reading)}</rt></ruby>`);
  const kanjiReadings = (it) => `
    <dl class="readings">
      ${it.on ? `<dt>On</dt><dd>${esc(it.on)}</dd>` : ''}
      ${it.kun ? `<dt>Kun</dt><dd>${esc(it.kun)}</dd>` : ''}
      ${window.STROKE_DATA && STROKE_DATA[it.ch] ? `<dt>Strokes</dt><dd>${STROKE_DATA[it.ch].s.length}</dd>` : ''}
    </dl>`;
  const kanjiExample = (it, showKanji = true) => it.exWord ? `
    <div class="example"><span class="ex-jp">${showKanji ? ruby(it.exWord, it.exRead) : esc(it.exRead)}</span>
    <span class="ex-en">${esc(it.exEn)}</span></div>` : '';
  const phraseJP = (it) => `<div class="phrase-jp">${esc(it.kanji || it.kana)}</div>` +
    (it.kanji && settings.script !== 'kanji' ? `<div class="reading small">${esc(it.kana)}</div>` : '');

  const RENDER = {
    v: {
      front: (it, d) => d === 'r' ? jpHTML(it) : `<div class="en big-en">${esc(it.en)}</div>`,
      back: (it, d) => {
        if (d === 'p') return jpHTML(it, 'both');
        let extra = '';
        if (settings.script === 'kanji' && it.kanji) extra = `<div class="reading">${esc(it.kana)}</div>`;
        if (settings.script === 'kana' && it.kanji) extra = `<div class="reading">${esc(it.kanji)}</div>`;
        return `${extra}<div class="en">${esc(it.en)}</div>`;
      },
      speak: (it) => it.kana,
    },
    g: {
      front: (it, d) => d === 'r'
        ? `<div class="pattern">${esc(it.pattern)}</div>`
        : `<div class="en big-en">${esc(it.exEn)}</div><div class="hint-line">Use: <span class="jp-inline">${esc(it.pattern)}</span></div>`,
      back: (it, d) => d === 'r'
        ? `<div class="en">${esc(it.meaning)}</div><div class="example"><span class="ex-jp">${esc(it.exJp)}</span><span class="ex-en">${esc(it.exEn)}</span></div>`
        : `<div class="example"><span class="ex-jp big">${esc(it.exJp)}</span></div><div class="en small-en"><b class="jp-inline">${esc(it.pattern)}</b> — ${esc(it.meaning)}</div>`,
      speak: (it) => it.exJp,
    },
    k: {
      front: (it, d) => d === 'r'
        ? `<div class="kanji-big">${esc(it.ch)}</div>`
        : `<div class="en big-en">${esc(it.meaning)}</div>${it.exRead ? `<div class="hint-line">as in <span class="jp-inline">${esc(it.exRead)}</span> (${esc(it.exEn)})</div>` : ''}`,
      back: (it, d) => (d === 'p' ? `<div class="kanji-big">${esc(it.ch)}</div>` : `<div class="en">${esc(it.meaning)}</div>`) +
        kanjiReadings(it) + kanjiExample(it),
      speak: (it) => it.exRead || it.kun || it.on,
    },
    p: {
      front: (it, d) => d === 'r' ? phraseJP(it) : `<div class="en big-en">${esc(it.en)}</div>`,
      back: (it, d) => d === 'r'
        ? (settings.script === 'kanji' && it.kanji ? `<div class="reading small">${esc(it.kana)}</div>` : '') + `<div class="en">${esc(it.en)}</div>`
        : `<div class="phrase-jp">${esc(it.kanji || it.kana)}</div>${it.kanji ? `<div class="reading small">${esc(it.kana)}</div>` : ''}`,
      speak: (it) => it.kanji || it.kana,
    },
  };

  let jaVoice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    const vs = speechSynthesis.getVoices().filter((x) => x.lang && x.lang.toLowerCase().startsWith('ja'));
    jaVoice = vs.find((v) => /natural|online|google/i.test(v.name)) || vs[0] || null;
  }
  function speak(it) {
    if (!('speechSynthesis' in window) || !it) return;
    const text = RENDER[it.sec].speak(it).replace(/[～〜（）()]/g, ' ').replace(/[／・]/g, '、').replace(/[X-ZN₁₂]/g, '');
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP';
    if (!jaVoice) pickVoice();
    if (jaVoice) u.voice = jaVoice;
    u.rate = 0.9;
    speechSynthesis.speak(u);
  }

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.hidden = false;
    clearTimeout(toast.t);
    toast.t = setTimeout(() => (el.hidden = true), 2200);
  }

  // ---------- Views ----------
  let currentView = 'home';
  function show(view) {
    currentView = view;
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${view}`));
    $$('#tabs button').forEach((b) => b.classList.toggle('active', b.dataset.view === view));
    const studying = view === 'study';
    $('#tabs').hidden = studying;
    $('#backBtn').hidden = !studying;
    $('#title').textContent = studying ? SECTIONS[settings.section].name : 'Nihongo Cards';
    if (view === 'home') renderHome();
    if (view === 'browse') { $('#browseSection').value = settings.section; renderBrowse(); }
    if (view === 'settings') renderSettings();
    if (view === 'media') window.Media.render();
    if (view === 'study') nextOrDone();
  }

  // ----- Home -----
  function renderSections() {
    $('#sections').innerHTML = SEC_KEYS.map((s) => {
      const q = queueState(s);
      const n = q.revCount + q.learn.length;
      return `<button role="tab" data-sec="${s}" class="${s === settings.section ? 'active' : ''}">
        ${SECTIONS[s].short}${n ? `<span class="badge">${n}</span>` : ''}</button>`;
    }).join('');
  }

  function renderHome() {
    const sec = settings.section;
    renderSections();
    $('#sectionDesc').textContent = SECTIONS[sec].desc;
    const q = queueState(sec);
    $('#statNew').textContent = q.newCount;
    $('#statLearn').textContent = q.learn.length;
    $('#statDue').textContent = q.revCount;
    const total = q.newCount + q.learn.length + q.revCount;
    const sel = new Set(settings.selected[sec]);
    $('#studyBtn').textContent = `Study ${SECTIONS[sec].name.toLowerCase()}`;
    $('#studyBtn').disabled = sel.size === 0;
    $('#studyHint').textContent = sel.size === 0
      ? 'Select at least one lesson below.'
      : total === 0 ? 'Nothing due right now — come back later or add more lessons.' : '';

    const groups = sec === 'p' ? [{ title: 'Life in Japan', decks: decksOf('p') }]
      : [1, 2].map((b) => ({ title: groupName(sec, b), decks: decksOf(sec).filter((d) => d.book === b), book: b }));
    const dirs = dirsOf(sec);
    $('#deckList').innerHTML = groups.map((g) => {
      const allOn = g.decks.every((d) => sel.has(d.key));
      return `<div class="book card-panel">
        <div class="book-head"><h2>${g.title}</h2>
          <button class="link" data-group="${esc(g.decks.map((d) => d.key).join(','))}">${allOn ? 'Clear' : 'Select all'}</button></div>
        ${g.decks.map((d) => {
          const c = collect(sec, [d.key]);
          const totalCards = d.items.length * dirs.length || 1;
          const studied = d.items.reduce((n, it) => n + dirs.filter((x) => cards[cid(it, x)] && cards[cid(it, x)].s !== 'new').length, 0);
          const pct = Math.round((studied / totalCards) * 100);
          return `<label class="lesson-row">
            <input type="checkbox" ${sel.has(d.key) ? 'checked' : ''} data-deck="${d.key}">
            <div class="lesson-info">
              <div class="lesson-title"><b>${sec === 'p' ? '' : d.label}</b> ${esc(d.title)} <small>· ${d.items.length}</small></div>
              <div class="bar"><i style="width:${pct}%"></i></div>
            </div>
            <div class="lesson-counts">
              <span class="c new" title="unseen">${totalCards - studied}</span>
              <span class="c learn" title="learning">${c.learn.length}</span>
              <span class="c due" title="due">${c.review.length}</span>
            </div></label>`;
        }).join('')}
      </div>`;
    }).join('');
  }

  function setSelected(keys) {
    settings.selected[settings.section] = keys;
    saveSettings(); renderHome();
  }
  $('#sections').addEventListener('click', (e) => {
    const b = e.target.closest('[data-sec]');
    if (!b) return;
    settings.section = b.dataset.sec; saveSettings(); renderHome();
  });
  $('#deckList').addEventListener('change', (e) => {
    const key = e.target.dataset.deck;
    if (!key) return;
    const s = new Set(settings.selected[settings.section]);
    e.target.checked ? s.add(key) : s.delete(key);
    setSelected([...s]);
  });
  $('#deckList').addEventListener('click', (e) => {
    const g = e.target.dataset.group;
    if (!g) return;
    const keys = g.split(',');
    const s = new Set(settings.selected[settings.section]);
    const allOn = keys.every((k) => s.has(k));
    keys.forEach((k) => (allOn ? s.delete(k) : s.add(k)));
    setSelected([...s]);
  });
  $('#selAll').onclick = () => setSelected(decksOf(settings.section).map((d) => d.key));
  $('#selNone').onclick = () => setSelected([]);
  $('#studyBtn').onclick = () => show('study');

  // ----- Study -----
  let current = null;   // { id, item, dir, state }
  let revealed = false;
  let pad = null;       // writing pad on "write the kanji" cards
  const padSize = () => Math.max(200, Math.min(300, window.innerWidth - 90, window.innerHeight * 0.38));
  let waitTimer = null;

  function nextOrDone() {
    clearTimeout(waitTimer);
    const sec = settings.section;
    const { id, q } = nextCard(sec);
    $('#qNew').textContent = q.newCount;
    $('#qLearn').textContent = q.learn.length;
    $('#qDue').textContent = q.revCount;
    const done = !id;
    $('#flashcard').hidden = done;
    $('.answer-bar').hidden = done;
    $('#doneMsg').hidden = !done;
    if (done) {
      current = null;
      const later = q.learn.length ? Math.min(...q.learn.map((x) => cards[x].due)) : 0;
      if (later) {
        const mins = Math.max(1, Math.ceil((later - Date.now()) / MIN));
        $('#doneText').textContent = `More learning cards in about ${mins} minute${mins > 1 ? 's' : ''}. This screen will continue automatically.`;
        waitTimer = setTimeout(() => currentView === 'study' && nextOrDone(), Math.max(1000, later - Date.now() - 20 * MIN));
      } else {
        $('#doneText').textContent = `You've finished today's ${SECTIONS[sec].name.toLowerCase()} cards. 🎉`;
      }
      return;
    }
    const dir = id.slice(id.lastIndexOf('|') + 1);
    current = { id, item: itemOf(id), dir, state: cards[id] || newCard() };
    revealed = false;
    renderCard();
  }

  function renderCard() {
    const { item: it, dir, state } = current;
    const deck = it.deck;
    const tag = state.s === 'new' ? 'new' : state.s === 'review' ? 'review' : 'learning';
    const where = deck.sec === 'p' ? esc(deck.title) : deck.sec === 'k' ? `Kanji · ${deck.label}` : `${bookName(deck.book)} · ${deck.label}`;
    $('#cardMeta').innerHTML = `${where} · ${SECTIONS[it.sec].dirs[dir]} <span class="tag ${tag}">${tag}</span>`;
    $('#flashcard').dataset.sec = it.sec;
    $('#cardFront').innerHTML = RENDER[it.sec].front(it, dir);
    $('#cardBack').innerHTML = RENDER[it.sec].back(it, dir);
    $('#cardBack').hidden = true;
    pad = null;
    if (it.sec === 'k' && dir === 'p') {
      pad = window.KanjiPad.createPad({ size: padSize() });
      $('#cardFront').appendChild(pad.el);
    }
    const jpFront = dir === 'r';
    $('#speakBtn').hidden = !jpFront;
    $('#showBtn').hidden = false;
    $('#grades').hidden = true;
    if (jpFront && settings.autoSpeak && it.sec !== 'g') speak(it);
  }

  function reveal() {
    if (!current || revealed) return;
    revealed = true;
    $('#cardBack').hidden = false;
    $('#speakBtn').hidden = false;
    $('#showBtn').hidden = true;
    $('#grades').hidden = false;
    if (pad) pad.setGuide(current.item.ch, 'answer');
    else if (current.item.sec === 'k') {
      // Optional tracing on "kanji → meaning" cards; grading straight away skips it.
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'trace-btn'; b.id = 'traceBtn';
      b.innerHTML = '✍ Practice tracing <kbd>T</kbd>';
      b.onclick = (e) => { e.stopPropagation(); startTrace(); };
      $('#cardBack').appendChild(b);
    }
    const now = Date.now();
    for (let g = 1; g <= 4; g++) $(`#iv${g}`).textContent = formatIvl(answer(current.state, g, now, true), now);
    if (settings.autoSpeak && (current.dir === 'p' || current.item.sec === 'g')) speak(current.item);
  }

  function startTrace() {
    if (!current || !revealed || pad || current.item.sec !== 'k') return;
    $('#traceBtn')?.remove();
    pad = window.KanjiPad.createPad({ size: padSize() });
    $('#cardBack').appendChild(pad.el);
    pad.setGuide(current.item.ch, 'trace');
    pad.el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function grade(g) {
    if (!current || !revealed) return;
    const t = today();
    const sec = current.item.sec;
    const prev = current.state;
    if (prev.s === 'new') t.new[sec]++;
    else if (prev.s === 'review') t.rev[sec]++;
    if (!t.touched.includes(current.item.id)) t.touched.push(current.item.id);
    cards[current.id] = answer(prev, g);
    saveAll();
    nextOrDone();
  }

  $('#showBtn').onclick = reveal;
  $('#flashcard').onclick = (e) => { if (e.target.id !== 'speakBtn') reveal(); };
  $('#grades').onclick = (e) => { const b = e.target.closest('[data-g]'); if (b) grade(Number(b.dataset.g)); };
  $('#speakBtn').onclick = () => current && speak(current.item);
  $('#backBtn').onclick = () => show('home');
  $('#doneHome').onclick = () => show('home');

  document.addEventListener('keydown', (e) => {
    if (currentView !== 'study' || e.target.matches('input, select, textarea')) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); revealed ? grade(3) : reveal(); }
    else if (['1', '2', '3', '4'].includes(e.key)) grade(Number(e.key));
    else if (e.key.toLowerCase() === 'p') current && speak(current.item);
    else if (e.key.toLowerCase() === 't' && revealed) startTrace();
    else if (e.key.toLowerCase() === 'z' && pad) pad.undo();
    else if (e.key.toLowerCase() === 'r' && pad && revealed) pad.replay();
    else if (e.key === 'Escape') show('home');
  });

  // ----- Browse -----
  $('#browseSection').innerHTML = SEC_KEYS.map((s) => `<option value="${s}">${SECTIONS[s].name}</option>`).join('');
  function statusOf(it) {
    return dirsOf(it.sec).map((d) => {
      const st = cards[cid(it, d)];
      if (!st || st.s === 'new') return '';
      const label = SECTIONS[it.sec].dirs[d].split(' → ')[0];
      return `${label}: ${st.s === 'review' ? formatIvl(st) : 'learning'}`;
    }).filter(Boolean).join(' · ');
  }
  const searchText = (it) => [it.kana, it.kanji, it.en, it.pattern, it.meaning, it.exJp, it.exEn, it.ch, it.on, it.kun, it.exWord, it.exRead]
    .filter(Boolean).join(' ').toLowerCase();
  function browseRow(it) {
    const d = it.deck;
    const where = d.sec === 'p' ? esc(d.title) : d.sec === 'k' ? d.label : `${d.book === 1 ? 'I' : 'II'}·${d.label}`;
    const status = statusOf(it) || 'not studied';
    let jp, en;
    if (it.sec === 'v') { jp = jpHTML(it, 'both'); en = esc(it.en); }
    else if (it.sec === 'g') { jp = `<span class="jp-inline">${esc(it.pattern)}</span>`; en = `${esc(it.meaning)}<span class="ex-small">${esc(it.exJp)}</span>`; }
    else if (it.sec === 'k') { jp = `<span class="jp kanji-cell">${esc(it.ch)}</span>`; en = `${esc(it.meaning)}<span class="ex-small">${esc([it.on, it.kun].filter(Boolean).join(' / '))}</span>`; }
    else { jp = `<span class="jp-inline">${esc(it.kanji || it.kana)}</span>`; en = esc(it.en); }
    return `<li data-id="${esc(it.id)}" class="sec-${it.sec}"><div class="w-jp">${jp}</div>
      <div class="w-en">${en}<small>${where} · ${status}</small></div></li>`;
  }
  function renderBrowse() {
    const sec = $('#browseSection').value;
    const q = $('#search').value.trim().toLowerCase();
    const matches = decksOf(sec).flatMap((d) => d.items).filter((it) => !q || searchText(it).includes(q));
    $('#browseCount').textContent = `${matches.length} item${matches.length === 1 ? '' : 's'}`;
    $('#browseTip').hidden = sec !== 'k';
    const shown = matches.slice(0, 400);
    $('#wordList').innerHTML = shown.map(browseRow).join('') +
      (matches.length > shown.length ? '<li class="hint">Refine your search to see more…</li>' : '');
  }
  $('#search').addEventListener('input', renderBrowse);
  $('#browseSection').addEventListener('change', renderBrowse);
  $('#wordList').addEventListener('click', (e) => {
    const li = e.target.closest('li[data-id]');
    if (!li) return;
    const it = ITEM_BY_ID.get(li.dataset.id);
    if (it.sec === 'k') {
      const ids = $$('#wordList li[data-id]').map((x) => x.dataset.id);
      openPractice(ids, ids.indexOf(it.id));
    } else speak(it);
  });

  // ----- Kanji writing practice (from Browse) -----
  let prac = { ids: [], i: 0, pad: null };
  function renderPractice() {
    const it = ITEM_BY_ID.get(prac.ids[prac.i]);
    $('#pracInfo').innerHTML = `<div class="en">${esc(it.meaning)}</div>${kanjiReadings(it)}${kanjiExample(it)}`;
    prac.pad.clear();
    const mode = settings.padMode || 'order';
    prac.pad.setGuide(it.ch, mode);
    $$('#pracModes button').forEach((b) => b.classList.toggle('active', b.dataset.m === mode));
    $('#pracHint').textContent = { order: 'Watch, then write over it', trace: 'Trace the strokes', blank: 'Write it from memory' }[mode];
    $('#pracPrev').disabled = prac.i === 0;
    $('#pracNext').disabled = prac.i === prac.ids.length - 1;
  }
  function openPractice(ids, i) {
    if (!prac.pad) {
      prac.pad = window.KanjiPad.createPad({ size: padSize() });
      $('#pracPad').appendChild(prac.pad.el);
    } else prac.pad.setSize(padSize());
    prac.ids = ids; prac.i = Math.max(0, i);
    $('#practice').showModal();
    renderPractice();
  }
  $('#pracModes').onclick = (e) => {
    const m = e.target.dataset.m;
    if (!m) return;
    settings.padMode = m; saveSettings();
    renderPractice();
  };
  $('#pracPrev').onclick = () => { if (prac.i > 0) { prac.i--; renderPractice(); } };
  $('#pracNext').onclick = () => { if (prac.i < prac.ids.length - 1) { prac.i++; renderPractice(); } };
  $('#pracSpeak').onclick = () => speak(ITEM_BY_ID.get(prac.ids[prac.i]));
  $('#pracClose').onclick = () => $('#practice').close();
  $('#practice').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') $('#pracPrev').click();
    else if (e.key === 'ArrowRight') $('#pracNext').click();
    else if (e.key.toLowerCase() === 'z') prac.pad.undo();
    else if (e.key.toLowerCase() === 'r') prac.pad.replay();
  });

  // ----- Settings -----
  $('#dirSettings').innerHTML = SEC_KEYS.map((s) => `
    <fieldset><legend>${SECTIONS[s].name} cards</legend>
      ${['r', 'p'].map((d) => `<label class="check"><input type="checkbox" data-dir="${s}:${d}"> ${SECTIONS[s].dirs[d]}</label>`).join('')}
    </fieldset>`).join('');
  function renderSettings() {
    $('#setNew').value = settings.newPerDay;
    $('#setRev').value = settings.revPerDay;
    $$('[data-dir]').forEach((el) => { const [s, d] = el.dataset.dir.split(':'); el.checked = settings.dirs[s][d]; });
    $('#setScript').value = settings.script;
    $('#setAutoSpeak').checked = settings.autoSpeak;
  }
  $('#view-settings').addEventListener('change', (e) => {
    settings.newPerDay = Math.max(0, parseInt($('#setNew').value, 10) || 0);
    settings.revPerDay = Math.max(0, parseInt($('#setRev').value, 10) || 0);
    $$('[data-dir]').forEach((el) => { const [s, d] = el.dataset.dir.split(':'); settings.dirs[s][d] = el.checked; });
    for (const s of SEC_KEYS) {
      if (!settings.dirs[s].r && !settings.dirs[s].p) {
        settings.dirs[s].r = true;
        $(`[data-dir="${s}:r"]`).checked = true;
        toast('Each section needs at least one card direction');
      }
    }
    settings.script = $('#setScript').value;
    settings.autoSpeak = $('#setAutoSpeak').checked;
    saveSettings();
  });
  $('#exportBtn').onclick = () => {
    const blob = new Blob([JSON.stringify({ version: 2, exported: new Date().toISOString(), settings, cards, daily }, null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `nihongo-cards-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $('#importFile').onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!data.cards || typeof data.cards !== 'object') throw new Error('bad file');
      cards = data.cards;
      if (data.settings) settings = migrateSettings(data.settings);
      daily = data.daily || {};
      today();
      saveAll(); saveSettings(); renderSettings();
      toast('Backup imported');
    } catch { toast('Could not read that backup file'); }
    e.target.value = '';
  };
  $('#resetBtn').onclick = () => {
    if (!confirm('Erase all review progress (every section) on this device? This cannot be undone.')) return;
    cards = {}; daily = {}; today(); saveAll(); toast('Progress reset');
  };

  $$('#tabs button').forEach((b) => (b.onclick = () => show(b.dataset.view)));
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && currentView === 'home') renderHome();
  });

  saveSettings(); // persist migrated settings
  show('home');

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
