// SM-2 style scheduler with learning steps (similar to Anki's).
// Card state: { s: 'new'|'learn'|'review'|'relearn', due, ivl (days), ease, step, reps, lapses }
(function () {
  const MIN = 60 * 1000;
  const DAY = 24 * 60 * MIN;

  const CFG = {
    learnSteps: [1, 10],      // minutes
    relearnSteps: [10],       // minutes
    graduatingIvl: 1,         // days
    easyIvl: 4,               // days
    startEase: 2.5,
    minEase: 1.3,
    hardMult: 1.2,
    easyBonus: 1.3,
    lapseMult: 0.5,
    maxIvl: 36500,
    dayRolloverHour: 4,       // new day starts at 4am
  };

  function newCard() {
    return { s: 'new', due: 0, ivl: 0, ease: CFG.startEase, step: 0, reps: 0, lapses: 0 };
  }

  // Local "study day" key, rolling over at 4am.
  function dayKey(now = Date.now()) {
    const d = new Date(now - CFG.dayRolloverHour * 3600 * 1000);
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  // Timestamp of the next day rollover.
  function endOfDay(now = Date.now()) {
    const d = new Date(now);
    d.setHours(CFG.dayRolloverHour, 0, 0, 0);
    if (d.getTime() <= now) d.setDate(d.getDate() + 1);
    return d.getTime();
  }

  // Review due timestamp for an interval in days: the rollover time on that day.
  function dueInDays(days, now) {
    const d = new Date(endOfDay(now));
    d.setDate(d.getDate() + Math.max(0, Math.round(days) - 1));
    return d.getTime();
  }

  function fuzz(ivl) {
    if (ivl < 3) return ivl;
    const range = Math.max(1, Math.round(ivl * 0.05));
    return ivl + Math.round((Math.random() * 2 - 1) * range);
  }

  function clampIvl(x) { return Math.min(CFG.maxIvl, Math.max(1, Math.round(x))); }

  // Returns the new card state after answering with grade 1..4.
  // If preview=true, no randomness is applied (used for button labels).
  function answer(card, grade, now = Date.now(), preview = false) {
    const c = { ...card };
    const fz = preview ? (x) => x : fuzz;
    c.reps = (c.reps || 0) + 1;

    if (c.s === 'new') { c.s = 'learn'; c.step = 0; }

    if (c.s === 'learn' || c.s === 'relearn') {
      const steps = c.s === 'learn' ? CFG.learnSteps : CFG.relearnSteps;
      const graduate = (ivl) => {
        c.s = 'review';
        c.ivl = ivl;
        c.step = 0;
        c.due = dueInDays(ivl, now);
      };
      if (grade === 1) {
        c.step = 0;
        c.due = now + steps[0] * MIN;
      } else if (grade === 2) {
        const cur = steps[c.step] || steps[steps.length - 1];
        const nxt = steps[c.step + 1];
        const mins = c.step === 0 && nxt ? (cur + nxt) / 2 : cur * 1.5;
        c.due = now + mins * MIN;
      } else if (grade === 3) {
        if (c.step + 1 < steps.length) {
          c.step += 1;
          c.due = now + steps[c.step] * MIN;
        } else {
          graduate(c.s === 'learn' ? CFG.graduatingIvl : Math.max(1, c.ivl));
        }
      } else {
        graduate(c.s === 'learn' ? CFG.easyIvl : Math.max(1, c.ivl) + 1);
      }
      return c;
    }

    // Review card
    const daysLate = Math.max(0, (now - c.due) / DAY);
    if (grade === 1) {
      c.lapses = (c.lapses || 0) + 1;
      c.ease = Math.max(CFG.minEase, c.ease - 0.2);
      c.ivl = clampIvl(c.ivl * CFG.lapseMult);
      c.s = 'relearn';
      c.step = 0;
      c.due = now + CFG.relearnSteps[0] * MIN;
    } else if (grade === 2) {
      c.ease = Math.max(CFG.minEase, c.ease - 0.15);
      c.ivl = clampIvl(fz(Math.max(c.ivl + 1, c.ivl * CFG.hardMult)));
      c.due = dueInDays(c.ivl, now);
    } else if (grade === 3) {
      c.ivl = clampIvl(fz(Math.max(c.ivl + 1, (c.ivl + daysLate / 2) * c.ease)));
      c.due = dueInDays(c.ivl, now);
    } else {
      c.ease = c.ease + 0.15;
      c.ivl = clampIvl(fz(Math.max(c.ivl + 2, (c.ivl + daysLate) * c.ease * CFG.easyBonus)));
      c.due = dueInDays(c.ivl, now);
    }
    return c;
  }

  function formatIvl(card, now = Date.now()) {
    const ms = card.due - now;
    if (card.s === 'review') {
      const d = card.ivl;
      if (d < 30) return `${d}d`;
      if (d < 365) return `${(d / 30).toFixed(1).replace(/\.0$/, '')}mo`;
      return `${(d / 365).toFixed(1).replace(/\.0$/, '')}y`;
    }
    const m = Math.round(ms / MIN);
    if (m < 60) return `${Math.max(1, m)}m`;
    return `${(m / 60).toFixed(1).replace(/\.0$/, '')}h`;
  }

  window.SRS = { CFG, newCard, answer, dayKey, endOfDay, formatIvl, MIN, DAY };
})();
