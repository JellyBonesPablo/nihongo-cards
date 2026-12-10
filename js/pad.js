// Handwriting pad: draw with finger/mouse/pen over an optional KanjiVG stroke guide.
// Guide modes: 'order' (numbered, animated stroke order), 'trace' (faint strokes),
// 'blank' (nothing), 'answer' (like order; used after revealing a study card).
(function () {
  const SVGNS = 'http://www.w3.org/2000/svg';
  const FONT = '"UD Digi Kyokasho NK-R", "UD デジタル 教科書体 NK-R", "YuKyokasho", "Klee One", "Hiragino Sans", "Yu Gothic UI", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif';
  const STROKE_MS = 550, GAP_MS = 150;

  const svgEl = (tag, attrs = {}) => {
    const el = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  };
  const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  function createPad({ size = 280 } = {}) {
    const el = document.createElement('div');
    el.className = 'pad';
    el.innerHTML = `
      <div class="pad-stage"><canvas aria-label="Writing pad"></canvas></div>
      <div class="pad-tools">
        <button type="button" data-a="undo" title="Undo stroke (Z)">↶ Undo</button>
        <button type="button" data-a="clear" title="Clear">Clear</button>
        <button type="button" data-a="replay" title="Replay stroke order (R)" hidden>▶ Replay</button>
        <span class="pad-count"></span>
      </div>`;
    const stage = el.querySelector('.pad-stage');
    const canvas = el.querySelector('canvas');
    const ctx = canvas.getContext('2d');

    // Guide layer (SVG under the canvas)
    const guide = svgEl('svg', { viewBox: '0 0 109 109', class: 'pad-guide', 'aria-hidden': 'true' });
    guide.appendChild(svgEl('path', { d: 'M54.5 0V109M0 54.5H109', class: 'grid' }));
    const guideLayer = svgEl('g');
    guide.appendChild(guideLayer);
    stage.insertBefore(guide, canvas);

    const strokes = [];
    let current = null;
    let ch = '', mode = 'blank';
    let px = size;
    let timers = [];

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      px = size;
      stage.style.width = stage.style.height = `${size}px`;
      canvas.width = canvas.height = Math.round(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      redraw();
    }

    function drawStroke(s) {
      if (!s.length) return;
      ctx.beginPath();
      ctx.moveTo(s[0][0] * px, s[0][1] * px);
      if (s.length === 1) ctx.lineTo(s[0][0] * px + 0.1, s[0][1] * px);
      for (let i = 1; i < s.length - 1; i++) {
        const mx = (s[i][0] + s[i + 1][0]) / 2, my = (s[i][1] + s[i + 1][1]) / 2;
        ctx.quadraticCurveTo(s[i][0] * px, s[i][1] * px, mx * px, my * px);
      }
      const last = s[s.length - 1];
      ctx.lineTo(last[0] * px, last[1] * px);
      ctx.stroke();
    }

    function redraw() {
      ctx.clearRect(0, 0, px, px);
      ctx.strokeStyle = cssVar('--text') || '#222';
      ctx.lineWidth = Math.max(4, px * 0.035);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      strokes.forEach(drawStroke);
      if (current) drawStroke(current);
      const data = window.STROKE_DATA && window.STROKE_DATA[ch];
      const n = strokes.length;
      el.querySelector('.pad-count').textContent = n
        ? `${n}${data && mode !== 'blank' ? ` / ${data.s.length}` : ''} stroke${n > 1 ? 's' : ''}` : '';
    }

    function clearTimers() { timers.forEach(clearTimeout); timers = []; }

    function renderGuide() {
      clearTimers();
      guideLayer.replaceChildren();
      const data = window.STROKE_DATA && window.STROKE_DATA[ch];
      const animated = mode === 'order' || mode === 'answer';
      el.querySelector('[data-a="replay"]').hidden = !(animated && data);
      if (!ch || mode === 'blank') return redraw();
      if (!data) { // No stroke data: fall back to a faint font character.
        const t = svgEl('text', { x: 54.5, y: 58, class: 'ghost-text', 'font-family': FONT });
        t.textContent = ch;
        guideLayer.appendChild(t);
        return redraw();
      }
      const faint = svgEl('g', { class: 'faint' });
      data.s.forEach((d) => faint.appendChild(svgEl('path', { d })));
      guideLayer.appendChild(faint);
      if (animated) {
        const anim = svgEl('g', { class: 'anim' });
        const nums = svgEl('g', { class: 'nums' });
        data.s.forEach((d, i) => {
          const p = svgEl('path', { d, pathLength: 1 });
          p.style.animationDelay = `${i * (STROKE_MS + GAP_MS)}ms`;
          p.style.animationDuration = `${STROKE_MS}ms`;
          anim.appendChild(p);
          const pos = data.n[i];
          if (pos) {
            const t = svgEl('text', { x: pos[0], y: pos[1] });
            t.textContent = i + 1;
            t.style.animationDelay = `${i * (STROKE_MS + GAP_MS)}ms`;
            nums.appendChild(t);
          }
        });
        guideLayer.appendChild(anim);
        guideLayer.appendChild(nums);
      }
      redraw();
    }

    const pos = (e) => {
      const r = canvas.getBoundingClientRect();
      return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))];
    };
    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      current = [pos(e)];
      redraw();
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!current) return;
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of evs) current.push(pos(ev));
      redraw();
    });
    const end = () => { if (current) { strokes.push(current); current = null; redraw(); } };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointercancel', end);
    // Keep taps on the pad from flipping the flash card.
    el.addEventListener('click', (e) => e.stopPropagation());
    el.querySelector('.pad-tools').addEventListener('click', (e) => {
      const a = e.target.dataset.a;
      if (a === 'undo') api.undo();
      if (a === 'clear') api.clear();
      if (a === 'replay') api.replay();
    });

    const api = {
      el,
      undo() { strokes.pop(); redraw(); },
      clear() { strokes.length = 0; redraw(); },
      setGuide(kanji, m = 'blank') { ch = kanji || ''; mode = m; renderGuide(); },
      replay() { renderGuide(); },
      setSize(s) { size = s; resize(); },
      hasStrokeData: (k) => !!(window.STROKE_DATA && window.STROKE_DATA[k]),
    };
    resize();
    return api;
  }

  window.KanjiPad = { createPad, FONT };
})();
