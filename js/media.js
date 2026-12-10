// "Read & Watch": real-world Japanese from data/feed.json (refreshed by scripts/update-feed.mjs)
// plus a static library of reading sites.
(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const DONE_KEY = 'genki.media';
  const STALE_DAYS = 3;

  const LIBRARY = [
    { title: 'NHK NEWS WEB EASY', url: 'https://news.web.nhk/news/easy/', level: 'Beginner–Intermediate',
      about: 'Daily news rewritten in easy Japanese, with furigana and audio. May ask you to sign in to NHK ONE (free).' },
    { title: '多読 Tadoku — free graded readers', url: 'https://tadoku.org/japanese/free-books/', level: 'Beginner',
      about: 'Short illustrated stories graded from level 0 upward, many with audio.' },
    { title: 'NHK WORLD — Easy Japanese', url: 'https://www3.nhk.or.jp/nhkworld/lesson/ja/', level: 'Beginner',
      about: 'Short audio/video lessons about daily-life situations in Japan.' },
    { title: 'Watanoc', url: 'https://watanoc.com/', level: 'Beginner',
      about: 'Archive of short articles in easy Japanese, tagged by JLPT level.' },
  ];

  let feed = null, loading = null, filter = 'all';
  const done = () => { try { return JSON.parse(localStorage.getItem(DONE_KEY)) || {}; } catch { return {}; } };
  function setDone(url, on) {
    const d = done();
    if (on) d[url] = Date.now(); else delete d[url];
    localStorage.setItem(DONE_KEY, JSON.stringify(d));
  }

  function ago(iso) {
    if (!iso) return '';
    const mins = Math.round((Date.now() - Date.parse(iso)) / 60000);
    if (mins < 60) return `${Math.max(1, mins)} min ago`;
    const h = Math.round(mins / 60);
    if (h < 24) return `${h} h ago`;
    const d = Math.round(h / 24);
    if (d < 45) return `${d} day${d > 1 ? 's' : ''} ago`;
    return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short' });
  }

  const titleHTML = (it) => it.ruby
    ? it.ruby.map(([t, r]) => (r ? `<ruby>${esc(t)}<rt>${esc(r)}</rt></ruby>` : esc(t))).join('')
    : esc(it.title);

  async function loadFeed() {
    if (feed) return feed;
    if (!loading) {
      loading = fetch('data/feed.json', { cache: 'no-cache' })
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then((f) => (feed = f))
        .catch(() => (feed = { updated: null, sources: [], items: [] }))
        .finally(() => (loading = null));
    }
    return loading;
  }

  function itemHTML(it, src, isDone) {
    const isVideo = src.kind === 'watch';
    const thumb = it.thumb ? `<img class="m-thumb${isVideo ? ' video' : ''}" src="${esc(it.thumb)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : '';
    const open = isVideo
      ? `<button class="m-btn primary-ish" data-watch="${esc(it.videoId)}">▶ Watch</button>`
      : `<a class="m-btn primary-ish" href="${esc(it.url)}" target="_blank" rel="noopener" data-open>Read ↗</a>
         <a class="m-btn" href="https://jisho.org/search/${encodeURIComponent(it.title)}" target="_blank" rel="noopener">Jisho</a>`;
    return `<li class="m-item${isDone ? ' done' : ''}" data-url="${esc(it.url)}">
      ${thumb}
      <div class="m-body">
        <div class="m-title" lang="ja">${titleHTML(it)}</div>
        <div class="m-meta">${esc(src.name)} · ${esc(src.level)}${it.date ? ` · ${ago(it.date)}` : ''}</div>
        <div class="m-actions">${open}
          <label class="check small-check"><input type="checkbox" data-done ${isDone ? 'checked' : ''}> Done</label>
        </div>
      </div></li>`;
  }

  function libraryHTML(l, isDone) {
    return `<li class="m-item lib${isDone ? ' done' : ''}" data-url="${esc(l.url)}">
      <div class="m-body">
        <div class="m-title">${esc(l.title)}</div>
        <div class="m-meta">${esc(l.level)} · ${esc(l.about)}</div>
        <div class="m-actions"><a class="m-btn primary-ish" href="${esc(l.url)}" target="_blank" rel="noopener">Open ↗</a></div>
      </div></li>`;
  }

  async function render() {
    $('#feedStatus').textContent = 'Loading…';
    const f = await loadFeed();
    const d = done();
    const hide = $('#hideDone').checked;
    const srcById = Object.fromEntries(f.sources.map((s) => [s.id, s]));
    const visible = (it) => {
      const s = srcById[it.src];
      return s && (filter === 'all' || s.kind === filter) && !(hide && d[it.url]);
    };
    const latest = f.items.filter((it) => srcById[it.src]?.fresh && visible(it));
    const archive = f.items.filter((it) => srcById[it.src] && !srcById[it.src].fresh && visible(it));

    $('#mediaLatest').innerHTML = latest.map((it) => itemHTML(it, srcById[it.src], !!d[it.url])).join('')
      || '<li class="hint">Nothing here yet.</li>';
    const showLib = filter !== 'watch';
    $('#libraryHead').hidden = !showLib;
    $('#mediaLibrary').hidden = !showLib;
    $('#mediaLibrary').innerHTML = showLib
      ? LIBRARY.map((l) => libraryHTML(l, !!d[l.url])).join('') + archive.map((it) => itemHTML(it, srcById[it.src], !!d[it.url])).join('')
      : '';

    if (!f.updated) {
      $('#feedStatus').textContent = 'Feed not available — run: node scripts/update-feed.mjs';
    } else {
      const days = (Date.now() - Date.parse(f.updated)) / 86400000;
      $('#feedStatus').textContent = `Updated ${ago(f.updated)}` +
        (days > STALE_DAYS ? ' — not refreshed recently; it normally updates every 6 hours' : '');
    }
  }

  // Video player
  function openVideo(id, title, url) {
    if (!/^[\w-]{11}$/.test(id)) return;
    const params = 'rel=0&cc_load_policy=1&cc_lang_pref=ja&hl=ja&playsinline=1';
    $('#videoFrame').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?${params}"
      title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    $('#videoTitle').textContent = title;
    $('#videoLink').href = url;
    $('#videoDlg').showModal();
  }
  $('#videoClose').onclick = () => $('#videoDlg').close();
  $('#videoDlg').addEventListener('close', () => { $('#videoFrame').innerHTML = ''; });

  // Events
  $('#mediaFilter').addEventListener('click', (e) => {
    const k = e.target.dataset.k;
    if (!k) return;
    filter = k;
    document.querySelectorAll('#mediaFilter button').forEach((b) => b.classList.toggle('active', b.dataset.k === k));
    render();
  });
  $('#hideDone').addEventListener('change', render);
  $('#view-media').addEventListener('click', (e) => {
    const li = e.target.closest('.m-item');
    if (!li) return;
    if (e.target.matches('[data-done]')) { setDone(li.dataset.url, e.target.checked); li.classList.toggle('done', e.target.checked); return; }
    const w = e.target.closest('[data-watch]');
    if (w) {
      openVideo(w.dataset.watch, li.querySelector('.m-title').textContent, li.dataset.url);
      setDone(li.dataset.url, true); li.classList.add('done'); li.querySelector('[data-done]').checked = true;
    } else if (e.target.closest('[data-open]')) {
      setDone(li.dataset.url, true); li.classList.add('done'); li.querySelector('[data-done]').checked = true;
    }
  });

  window.Media = { render };
})();
