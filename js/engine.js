/* Silnik: czysta logika bez DOM – testowana w tests/unit.test.js.
   Działa w przeglądarce (window.Engine) i w Node (module.exports). */
(function (root) {
  "use strict";
  const DAY = 86400000;
  const STORE_KEY = "trener.v1";

  /* ---------- Daty ---------- */
  function iso(d) { const x = new Date(d); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); }
  function parseISO(s) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
  function daysBetween(a, b) { return Math.round((parseISO(iso(b)) - parseISO(iso(a))) / DAY); }
  function monthsSince(start, now) { const s = parseISO(start), n = new Date(now); return (n.getFullYear() - s.getFullYear()) * 12 + (n.getMonth() - s.getMonth()) + (n.getDate() - s.getDate()) / 30.44; }

  /* ---------- Doomsday (Conway, metoda odd+11) ---------- */
  const ANCHORS = { 16: 2, 17: 0, 18: 5, 19: 3, 20: 2 }; // 0=nd ... 6=sb (kalendarz gregoriański)
  function isLeap(y) { return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0; }
  function yearDoomsday(y) {
    const c = Math.floor(y / 100);
    const anchor = ANCHORS[c] !== undefined ? ANCHORS[c] : (5 * (c % 4) + 2) % 7;
    let t = y % 100;
    if (t % 2) t += 11; t /= 2; if (t % 2) t += 11;
    const off = (7 - (t % 7)) % 7;
    return (anchor + off) % 7;
  }
  function monthDoomsday(y, m) { // m: 1..12 -> dzień miesiąca będący doomsday
    const leap = isLeap(y);
    return [leap ? 4 : 3, leap ? 29 : 28, 14, 4, 9, 6, 11, 8, 5, 10, 7, 12][m - 1];
  }
  function weekday(y, m, d) { return (((yearDoomsday(y) + d - monthDoomsday(y, m)) % 7) + 7) % 7; }
  const DAYS_PL = ["niedziela", "poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota"];
  function explainDoomsday(y, m, d) {
    const c = Math.floor(y / 100), yy = y % 100;
    const anchor = ANCHORS[c] !== undefined ? ANCHORS[c] : (5 * (c % 4) + 2) % 7;
    let t = yy, s = [];
    s.push(`Kotwica stulecia ${c}00: ${DAYS_PL[anchor]}.`);
    if (t % 2) { t += 11; s.push(`${yy} nieparzyste → +11 = ${t}.`); }
    t /= 2; s.push(`÷2 = ${t}.`);
    if (t % 2) { t += 11; s.push(`nieparzyste → +11 = ${t}.`); }
    const off = (7 - (t % 7)) % 7;
    s.push(`${t} mod 7 = ${t % 7}; 7 − ${t % 7} = ${off} (mod 7).`);
    const yd = (anchor + off) % 7;
    s.push(`Doomsday roku ${y}: ${DAYS_PL[yd]}.`);
    const md = monthDoomsday(y, m);
    s.push(`W miesiącu ${m} doomsday to ${md}. dzień; ${d} − ${md} = ${d - md}.`);
    s.push(`Wynik: ${DAYS_PL[weekday(y, m, d)]}.`);
    return s;
  }

  /* ---------- FSRS-4 (domyślne wagi) – powtórki w odstępach ---------- */
  const W = [0.4, 0.6, 2.4, 5.8, 4.93, 0.94, 0.86, 0.01, 1.49, 0.14, 0.94, 2.18, 0.05, 0.34, 1.26, 0.29, 2.61];
  const REQ_R = 0.9;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  function retrievability(elapsedDays, S) { return Math.pow(1 + elapsedDays / (9 * S), -1); }
  function initD(g) { return clamp(W[4] - (g - 3) * W[5], 1, 10); }
  function nextInterval(S) { return Math.max(1, Math.round(9 * S * (1 / REQ_R - 1))); }
  /* grade: 1=Nie pamiętam, 2=Trudne, 3=Dobrze, 4=Łatwe */
  function review(card, grade, now) {
    now = now || Date.now();
    const c = Object.assign({}, card);
    if (!c.reps) {
      c.S = W[grade - 1]; c.D = initD(grade);
    } else {
      const elapsed = Math.max(0, (now - c.last) / DAY);
      const R = retrievability(elapsed, c.S);
      const d1 = c.D - W[6] * (grade - 3);
      c.D = clamp(W[7] * initD(3) + (1 - W[7]) * d1, 1, 10);
      if (grade === 1) {
        c.S = W[11] * Math.pow(c.D, -W[12]) * (Math.pow(c.S + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R));
        c.lapses = (c.lapses || 0) + 1;
      } else {
        const hard = grade === 2 ? W[15] : 1, easy = grade === 4 ? W[16] : 1;
        c.S = c.S * (Math.exp(W[8]) * (11 - c.D) * Math.pow(c.S, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) * hard * easy + 1);
      }
    }
    c.S = Math.max(0.1, c.S);
    c.reps = (c.reps || 0) + 1; c.last = now;
    const ivl = grade === 1 ? 1 : nextInterval(c.S);
    c.due = now + ivl * DAY; c.ivl = ivl;
    return c;
  }
  function dueCards(cards, state, now, skillFilter) {
    now = now || Date.now();
    const out = [];
    cards.forEach((c, i) => {
      if (skillFilter && c[0] !== skillFilter) return;
      const st = state[i];
      if (!st || st.due <= now) out.push(i);
    });
    // najpierw zaległe powtórki, potem nowe (max 5 nowych dziennie na umiejętność)
    out.sort((a, b) => ((state[a] && state[a].due) || Infinity) - ((state[b] && state[b].due) || Infinity));
    return out;
  }

  /* ---------- Statystyka ---------- */
  function linreg(points) { // [{x,y}] -> {slope, intercept}
    const n = points.length; if (n < 2) return { slope: 0, intercept: n ? points[0].y : 0 };
    let sx = 0, sy = 0, sxy = 0, sxx = 0;
    points.forEach(p => { sx += p.x; sy += p.y; sxy += p.x * p.y; sxx += p.x * p.x; });
    const den = n * sxx - sx * sx; if (!den) return { slope: 0, intercept: sy / n };
    const slope = (n * sxy - sx * sy) / den; return { slope, intercept: (sy - slope * sx) / n };
  }
  /* Wykrycie plateau: ≥5 pomiarów w ≥21 dni, brak poprawy rekordu w ostatnich 21 dniach i trend ~0 */
  function plateau(logs, metric, now) {
    now = now || Date.now();
    const pts = logs.filter(l => l.metric === metric.id && isFinite(l.value)).sort((a, b) => a.ts - b.ts);
    if (pts.length < 5) return { status: "za-malo", n: pts.length };
    const span = (pts[pts.length - 1].ts - pts[0].ts) / DAY;
    if (span < 21) return { status: "za-malo", n: pts.length };
    const sign = metric.better === "lower" ? -1 : 1;
    const cutoff = now - 21 * DAY;
    const before = pts.filter(p => p.ts < cutoff), recent = pts.filter(p => p.ts >= cutoff);
    const best = arr => arr.reduce((m, p) => Math.max(m, sign * p.value), -Infinity);
    const r = linreg(pts.slice(-8).map(p => ({ x: (p.ts - pts[0].ts) / DAY, y: sign * p.value })));
    const scale = Math.abs(pts.reduce((a, p) => a + p.value, 0) / pts.length) || 1;
    const relSlopePerWeek = (r.slope * 7) / scale;
    if (recent.length && before.length && best(recent) <= best(before) && relSlopePerWeek < 0.01)
      return { status: "plateau", slope: relSlopePerWeek };
    return { status: relSlopePerWeek > 0 ? "postep" : "stabilnie", slope: relSlopePerWeek };
  }
  function brier(preds) { // [{p:0..1, outcome:0|1}]
    if (!preds.length) return null;
    return preds.reduce((a, x) => a + Math.pow(x.p - x.outcome, 2), 0) / preds.length;
  }

  /* ---------- Postęp i harmonogram ---------- */
  const PHASES = [[0, 3], [3, 6], [6, 12], [12, 18], [18, 24], [24, 36]];
  function expectedPhase(startISO, now) {
    const m = monthsSince(startISO, now || Date.now());
    for (let i = 0; i < PHASES.length; i++) if (m < PHASES[i][1]) return Math.max(0, i);
    return PHASES.length - 1;
  }
  function skillProgress(skill, st) {
    const total = skill.phases.reduce((a, p) => a + p.steps.length, 0);
    let done = 0, current = 0;
    skill.phases.forEach((p, pi) => {
      const d = p.steps.filter((_, si) => st.steps && st.steps[pi + ":" + si]).length;
      done += d;
      if (d > 0) current = pi;
    });
    // bieżąca faza = pierwsza nieukończona
    let cur = skill.phases.findIndex((p, pi) => p.steps.some((_, si) => !(st.steps && st.steps[pi + ":" + si])));
    if (cur < 0) cur = skill.phases.length - 1;
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0, phase: cur };
  }
  function streak(sessions, now) {
    const days = new Set(sessions.map(s => iso(s.ts)));
    let n = 0, d = new Date(now || Date.now());
    if (!days.has(iso(d))) d = new Date(d.getTime() - DAY); // dzisiaj jeszcze nie ćwiczono – licz od wczoraj
    while (days.has(iso(d))) { n++; d = new Date(d.getTime() - DAY); }
    return n;
  }
  // Tygodnie kalendarzowe w czasie urządzenia. Doba po zmianie czasu nie musi mieć 24 h.
  function shift(date, days) {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d.getTime();
  }
  function monday(ts) {
    const d = new Date(ts);
    d.setHours(0, 0, 0, 0);
    return shift(d, -((d.getDay() + 6) % 7));
  }
  function stepsOf(s) {
    return s.phases.flatMap((p, i) => p.steps.map((text, j) => ({ key: i + ":" + j, phase: i, text })));
  }
  function latestEntries(state, until = Infinity) {
    const entries = new Map();
    for (const x of state.entries || []) {
      if (x.ts >= until) continue;
      const key = x.skill + "/" + x.step;
      const prior = entries.get(key);
      if (!prior || prior.ts <= x.ts) entries.set(key, x);
    }
    return [...entries.values()];
  }
  // Zachowaj stan sprzed pierwszego wpisu. Cofnięcie wpisu odtwarza wcześniejszą decyzję.
  function updateEntry(state, entry, id) {
    const list = state.entries;
    const i = list.findIndex(e => e.id === id);
    const old = list[i];
    if (i >= 0) list.splice(i, 1);
    if (entry) list.splice(i < 0 ? list.length : i, 0, entry);
    if (old) {
      state.sessions = state.sessions.filter(x => x.entryId !== old.id);
      state.logs = state.logs.filter(x => x.entryId !== old.id);
    }
    if (entry) {
      const ref = { id:entry.id, entryId:entry.id, skill:entry.skill, ts:entry.ts, note:"Dziennik nauki" };
      if (entry.min > 0) state.sessions.push({ ...ref, min:entry.min });
      if (entry.metric && Number.isFinite(entry.value)) state.logs.push({ ...ref, metric:entry.metric, value:entry.value });
    }
    for (const x of [old, entry].filter(Boolean)) {
      const st = state.skills[x.skill] ||= { steps: {}, priority: 2 };
      st.beforeEntry ||= {};
      if (!(x.step in st.beforeEntry)) st.beforeEntry[x.step] = !!st.steps[x.step];
      const last = latestEntries(state).find(e => e.skill === x.skill && e.step === x.step);
      if (last ? last.level === "done" : st.beforeEntry[x.step]) st.steps[x.step] = true;
      else delete st.steps[x.step];
      if (!last) delete st.beforeEntry[x.step];
    }
  }
  function weekReport(skills, state, date) {
    const start = monday(date), end = shift(start, 7), prior = shift(start, -7);
    const inWeek = x => x.ts >= start && x.ts < end;
    const sessions = state.sessions.filter(inWeek), logs = state.logs.filter(inWeek);
    const previous = state.logs.filter(x => x.ts >= prior && x.ts < start);
    const entries = latestEntries(state, end).filter(inWeek);
    const activeDays = new Set([...sessions, ...logs, ...state.entries.filter(inWeek)].map(x => iso(x.ts)));
    const metrics = [];
    for (const s of skills) for (const m of s.metrics) {
      const select = a => a.filter(x => x.skill === s.id && x.metric === m.id && Number.isFinite(x.value));
      const a = select(previous), b = select(logs);
      if (!b.length) continue;
      const mean = arr => arr.length ? arr.reduce((n, x) => n + x.value, 0) / arr.length : null;
      const before = mean(a), value = mean(b);
      const enough = [a, b].every(arr => new Set(arr.map(x => iso(x.ts))).size >= 2);
      const direction = enough ? Math.sign((value - before) * (m.better === "lower" ? -1 : 1)) : null;
      const flat = plateau(state.logs.filter(x => x.skill === s.id && x.ts < end), m, end - 1).status === "plateau";
      metrics.push({ skill: s.id, metric: m.id, before, value, direction, flat, n: b.length });
    }
    return { start, end, metrics, sessions: sessions.length, measures: logs.length,
      minutes: sessions.reduce((n, x) => n + x.min, 0),
      previousMinutes: state.sessions.filter(x => x.ts >= prior && x.ts < start).reduce((n, x) => n + x.min, 0),
      days: activeDays.size,
      results: entries.map(({ skill, step, level }) => ({ skill, step, level })) };
  }
  function prepareReview(skills, state, now) {
    const current = weekReport(skills,state,now);
    const closed = weekReport(skills,state,shift(now,-7));
    // Jeśli aplikacja pozostanie zamknięta, decyzje na poniedziałek są już policzone.
    return { current, closed, next: decisions(current), decisions: decisions(closed) };
  }
  function decisions(report) {
    return report.metrics.filter(x => x.direction === -1 || x.flat)
      .map(x => ({ skill:x.skill, metric:x.metric, direction:x.direction }));
  }
  function focusPlan(skills, state, now, report = weekReport(skills, state, shift(now, -7))) {
    const active = latestEntries(state, shift(parseISO(iso(now)), 1));
    const plan = {};
    for (const s of skills) {
      const st = state.skills[s.id] || {};
      if (st.paused) continue;
      const open = stepsOf(s).filter(x => !st.steps?.[x.key]);
      if (!open.length) continue;
      const issues = active.filter(e => e.skill === s.id && e.level !== "done" && open.some(x => x.key === e.step))
        .sort((a, b) => Number(b.level === "hard") - Number(a.level === "hard") || a.ts - b.ts);
      const problem = issues[0];
      const signal = decisions(report).find(x => x.skill === s.id);
      const step = problem ? open.find(x => x.key === problem.step) : open[0];
      const metric = signal && s.metrics.find(m => m.id === signal.metric);
      if (problem || metric) {
        const count = problem ? state.entries.filter(e => e.skill === s.id && e.step === step.key && e.ts <= problem.ts)
          .sort((a,b) => a.ts - b.ts).reduce((n,x) => x.level === "done" ? 0 : n + Number(x.level === "hard"),0) : 0;
        const hard = problem?.level === "hard";
        const reason = hard ? "Zgłoszona trudność" : problem ? "Do utrwalenia" :
          (signal.direction === -1 ? "Słabsza średnia: " : "Zastój: ") + metric.name;
        const action = hard && count > 1 ? "3 × 5 min w różne dni. Wróć do najprostszej części kroku. Zmień jedną rzecz i porównaj dwie próby." :
          hard ? "2 × 10 min w różne dni. Przećwicz osobno trudny fragment, potem sprawdź cały krok bez podpowiedzi." :
          problem ? "2 × 5 min w różne dni. Powtórz bez podpowiedzi i zapisz, co udało się odtworzyć." :
          "2 × 10 min w różne dni. Powtórz w porównywalnych warunkach i ponownie zmierz: " + metric.name + ".";
        plan[s.id] = { step, reason, action, problem, issues, hard };
      }
    }
    return plan;
  }
  /* Adaptacyjny wybór sesji na dziś: przeplatanie (interleaving) + zaległości + priorytet.
     score = priorytet × (1 + dni od ostatniej sesji / 3) × (1 + 0,5 × opóźnienie fazy) × (plateau ? 1,3 : 1) */
  function recommend(skills, state, now, n, plan) {
    now = now || Date.now(); n = n || 3;
    plan ||= focusPlan(skills, state, now);
    const start = state.settings.start;
    const exp = expectedPhase(start, now);
    const scored = skills.map(s => {
      const st = state.skills[s.id] || {};
      if (st.paused) return null;
      const prio = st.priority === undefined ? 2 : st.priority; // 1..3
      const sess = (state.sessions || []).filter(x => x.skill === s.id);
      const last = sess.length ? Math.max(...sess.map(x => x.ts)) : 0;
      const gap = last ? (now - last) / DAY : 14;
      const prog = skillProgress(s, st);
      if (prog.done === prog.total) return null;
      const lag = Math.max(0, exp - prog.phase);
      const plat = s.metrics.some(m => plateau((state.logs || []).filter(l => l.skill === s.id), m, now).status === "plateau");
      const score = prio * (1 + gap / 3) * (1 + 0.5 * lag) * (plat ? 1.3 : 1);
      const reasons = [];
      if (gap >= 7) reasons.push(last ? `${Math.round(gap)} dni przerwy` : "jeszcze nie ćwiczone");
      if (lag) reasons.push(`opóźnienie o ${lag} ${lag === 1 ? "fazę" : "fazy"} vs. kalendarz`);
      if (plat) reasons.push("wykryte plateau – zmień bodziec");
      if (prio === 3) reasons.push("wysoki priorytet");
      if (plan[s.id]) reasons.unshift(plan[s.id].reason);
      return { id: s.id, score, phase: plan[s.id]?.step.phase ?? prog.phase, reasons, last };
    }).filter(Boolean);
    scored.sort((a, b) => b.score - a.score);
    // Najwyżej dwa miejsca na powtórki. Zachowaj rotację pozostałych umiejętności.
    const focus = scored.filter(r => plan[r.id] && (!r.last || iso(r.last) !== iso(now)))
      .sort((a, b) => Number(plan[b.id].hard) - Number(plan[a.id].hard)).slice(0, Math.min(2, n));
    return [...focus, ...scored.filter(r => !focus.includes(r))].slice(0, n);
  }
  function weekMinutes(sessions, now) {
    const from = (now || Date.now()) - 7 * DAY, out = {};
    sessions.filter(s => s.ts >= from).forEach(s => { out[s.skill] = (out[s.skill] || 0) + (s.min || 0); });
    return out;
  }

  /* ---------- Stan i trwałość ---------- */
  function defaultState(now) {
    const d = new Date(now || Date.now());
    return { v: 1, settings: { start: iso(d), childBirth: "", theme: "auto" }, skills: {}, sessions: [], logs: [], cards: {}, calib: [], journal: [], entries: [] };
  }
  function migrate(s) {
    const d = defaultState();
    if (!s || typeof s !== "object") return d;
    const out = Object.assign({}, d, s);
    out.settings = Object.assign({}, d.settings, s.settings || {});
    ["sessions", "logs", "calib", "journal", "entries"].forEach(k => { if (!Array.isArray(out[k])) out[k] = []; });
    out.entries = out.entries.filter(x => x && typeof x.skill === "string" && /^\d:\d$/.test(x.step) && Number.isFinite(x.ts) && ["hard","practice","done"].includes(x.level));
    if (typeof out.skills !== "object" || !out.skills) out.skills = {};
    if (typeof out.cards !== "object" || !out.cards) out.cards = {};
    return out;
  }
  function load(storage) {
    try { return migrate(JSON.parse(storage.getItem(STORE_KEY))); } catch (e) { return defaultState(); }
  }
  function save(storage, state) { storage.setItem(STORE_KEY, JSON.stringify(state)); }

  /* ---------- Siteswap ---------- */
  function siteswapValid(str) {
    const t = String(str).trim().toLowerCase();
    if (!/^[0-9a-z]+$/.test(t)) return { ok: false, err: "Tylko cyfry 0–9 i litery a–z" };
    const v = [...t].map(ch => (/[0-9]/.test(ch) ? +ch : ch.charCodeAt(0) - 87));
    const n = v.length, sum = v.reduce((a, b) => a + b, 0);
    if (sum % n) return { ok: false, err: "Średnia rzutów nie jest liczbą całkowitą" };
    const land = new Set(v.map((x, i) => (i + x) % n));
    if (land.size !== n) return { ok: false, err: "Dwie piłki lądują w tym samym takcie (kolizja)" };
    return { ok: true, balls: sum / n, throws: v };
  }

  /* ---------- Si Stebbins (talia systemowa, domena publiczna) ---------- */
  const VALS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  const SUITS = ["♣", "♥", "♠", "♦"];
  function siStebbins() { // start: A♣, każda kolejna +3 i następny kolor
    const out = [];
    for (let i = 0; i < 52; i++) out.push(VALS[(i * 3) % 13] + SUITS[i % 4]);
    return out;
  }

  /* ---------- Generator zadań do szybkiego liczenia ---------- */
  function rnd(a, b, r) { return a + Math.floor((r || Math.random)() * (b - a + 1)); }
  function mentalTask(mode, r) {
    r = r || Math.random;
    let a, b;
    switch (mode) {
      case "add3": a = rnd(100, 999, r); b = rnd(100, 999, r); return { q: `${a} + ${b}`, a: a + b };
      case "x11": a = rnd(12, 99, r); return { q: `${a} × 11`, a: a * 11 };
      case "sq5": a = rnd(1, 19, r) * 10 + 5; return { q: `${a}²`, a: a * a };
      case "sq": a = rnd(11, 99, r); return { q: `${a}²`, a: a * a };
      case "m21": a = rnd(12, 99, r); b = rnd(3, 9, r); return { q: `${a} × ${b}`, a: a * b };
      case "m22": a = rnd(12, 99, r); b = rnd(12, 99, r); return { q: `${a} × ${b}`, a: a * b };
      case "m32": a = rnd(101, 999, r); b = rnd(12, 99, r); return { q: `${a} × ${b}`, a: a * b };
      case "pct": a = [5, 10, 15, 20, 25, 30, 40, 50][rnd(0, 7, r)]; b = rnd(2, 99, r) * 20; return { q: `${a}% z ${b}`, a: (a * b) / 100 };
      default: { const ms = ["add3", "x11", "sq5", "m21", "m22", "pct"]; return mentalTask(ms[rnd(0, ms.length - 1, r)], r); }
    }
  }

  const Engine = { DAY, STORE_KEY, iso, parseISO, daysBetween, monthsSince, isLeap, yearDoomsday, monthDoomsday, weekday, explainDoomsday, DAYS_PL,
    review, retrievability, nextInterval, dueCards, linreg, plateau, brier, PHASES, expectedPhase, skillProgress, streak, recommend, weekMinutes,
    defaultState, migrate, load, save, siteswapValid, siStebbins, mentalTask,
    shift, monday, stepsOf, latestEntries, updateEntry, weekReport, prepareReview, decisions, focusPlan };
  if (typeof module !== "undefined" && module.exports) module.exports = Engine;
  else root.Engine = Engine;
})(typeof window !== "undefined" ? window : globalThis);
