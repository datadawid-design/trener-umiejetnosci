// Testy jednostkowe: node --test tests/
const test = require("node:test"), assert = require("node:assert/strict");
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const E = require(path.join(ROOT, "js/engine.js"));
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of ["sources", "data", "media"]) vm.runInContext(fs.readFileSync(path.join(ROOT, `js/${f}.js`), "utf8"), ctx);
const W = ctx.window, DAY = 86400000;

test("doomsday zgodny z kalendarzem JS dla 5000 losowych dat 1600–2099", () => {
  let seed = 42; const r = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < 5000; i++) {
    const y = 1600 + Math.floor(r() * 500), m = 1 + Math.floor(r() * 12), dim = new Date(y, m, 0).getDate(), d = 1 + Math.floor(r() * dim);
    const dt = new Date(0); dt.setFullYear(y, m - 1, d);
    assert.equal(E.weekday(y, m, d), dt.getDay(), `${y}-${m}-${d}`);
  }
});
test("lata przestępne", () => { assert.ok(E.isLeap(2000)); assert.ok(!E.isLeap(1900)); assert.ok(E.isLeap(2024)); assert.ok(!E.isLeap(2027)); });
test("explainDoomsday zwraca tekst wyjaśnienia", () => { const x = E.explainDoomsday(2026, 12, 30); assert.ok(JSON.stringify(x).length > 20); });
test("siteswap: poprawne i błędne wzorce", () => {
  for (const s of ["3", "441", "531", "51", "423", "4", "55500", "b"]) assert.ok(E.siteswapValid(s).ok, s);
  for (const s of ["43", "321", "54", "3a"]) assert.ok(!E.siteswapValid(s).ok, s);
  assert.equal(E.siteswapValid("531").balls, 3);
});
test("Si Stebbins: 52 unikalne karty, krok +3 i kolejność CHSD", () => {
  const d = E.siStebbins(); assert.equal(d.length, 52); assert.equal(new Set(d).size, 52);
  assert.deepEqual(d.slice(0, 4), ["A♣", "4♥", "7♠", "10♦"]);
});
test("FSRS: kolejne poprawne odpowiedzi wydłużają interwał, błąd go skraca", () => {
  let c = {}, t = Date.UTC(2027, 0, 1), prev = 0;
  for (let i = 0; i < 6; i++) { c = E.review(c, 3, t); assert.ok(c.ivl >= prev, `ivl ${c.ivl} >= ${prev}`); prev = c.ivl; t = c.due; }
  assert.ok(prev > 30, "po 6 powtórkach interwał > 30 dni");
  const lapse = E.review(c, 1, t); assert.equal(lapse.ivl, 1); assert.equal(lapse.lapses, 1);
  const easy = E.review({}, 4, t), hard = E.review({}, 2, t); assert.ok(easy.ivl > hard.ivl);
});
test("dueCards: nowe karty i zaległe są do powtórki, przyszłe nie", () => {
  const cards = [["a", "q", "x"], ["a", "q", "x"], ["b", "q", "x"]], now = 1e12;
  const due = E.dueCards(cards, { 0: { due: now - 1 }, 1: { due: now + DAY } }, now);
  assert.deepEqual(due.sort(), [0, 2]); assert.deepEqual(E.dueCards(cards, {}, now, "b"), [2]);
});
test("linreg i Brier", () => {
  const r = E.linreg([{ x: 0, y: 1 }, { x: 1, y: 3 }, { x: 2, y: 5 }]); assert.ok(Math.abs(r.slope - 2) < 1e-9); assert.ok(Math.abs(r.intercept - 1) < 1e-9);
  assert.equal(E.brier([{ p: 1, outcome: 1 }, { p: 0, outcome: 0 }]), 0); assert.equal(E.brier([{ p: .5, outcome: 1 }]), .25); assert.equal(E.brier([]), null);
});
test("plateau: płaskie wyniki → plateau, rosnące → postęp, mało danych → za-malo", () => {
  const now = Date.UTC(2027, 5, 1), met = { id: "m", better: "higher" };
  const flat = Array.from({ length: 8 }, (_, i) => ({ metric: "m", value: 50 + (i % 2), ts: now - (60 - i * 8) * DAY }));
  assert.equal(E.plateau(flat, met, now).status, "plateau");
  const up = Array.from({ length: 8 }, (_, i) => ({ metric: "m", value: 10 + i * 5, ts: now - (60 - i * 8) * DAY }));
  assert.equal(E.plateau(up, met, now).status, "postep");
  assert.equal(E.plateau(up.slice(0, 3), met, now).status, "za-malo");
  const down = up.map(p => ({ ...p, value: 100 - p.value })); assert.equal(E.plateau(down, { id: "m", better: "lower" }, now).status, "postep");
});
test("expectedPhase według kalendarza 3 lat", () => {
  assert.equal(E.expectedPhase("2027-01-01", Date.UTC(2027, 0, 15)), 0);
  assert.equal(E.expectedPhase("2027-01-01", Date.UTC(2027, 7, 15)), 2);
  assert.equal(E.expectedPhase("2027-01-01", Date.UTC(2031, 0, 1)), 5);
});
test("recommend: pomija pauzę, preferuje zaniedbane i priorytet", () => {
  const st = E.defaultState(Date.UTC(2027, 0, 1)); const now = Date.UTC(2027, 0, 10);
  st.skills.pies = { paused: true }; st.skills.ai = { priority: 3 };
  st.sessions = W.SKILLS.filter(s => s.id !== "gry").map(s => ({ skill: s.id, min: 20, ts: now - DAY }));
  const rec = E.recommend(W.SKILLS, st, now, 12).map(r => r.id);
  assert.ok(!rec.includes("pies")); assert.equal(rec[0], "gry"); assert.equal(rec[1], "ai");
});
test("stan: migrate naprawia uszkodzone dane, load odporny na śmieci", () => {
  const m = E.migrate({ sessions: "x", settings: { theme: "dark" } }); assert.ok(Array.isArray(m.sessions)); assert.equal(m.settings.theme, "dark"); assert.ok(m.settings.start);
  const bad = { getItem: () => "{nie json" }; assert.ok(E.load(bad).settings);
});
test("mentalTask: wynik zgodny z treścią zadania", () => {
  for (const mode of ["add3", "x11", "sq5", "sq", "m21", "m22", "m32", "pct", "mix"]) for (let i = 0; i < 50; i++) {
    const t = E.mentalTask(mode); const expr = t.q.replace("×", "*").replace(/(\d+)²/, "$1*$1").replace(/(\d+)% z (\d+)/, "$1*$2/100");
    assert.equal(Function(`return ${expr}`)(), t.a, t.q);
  }
});
test("dane: 12 umiejętności, po 6 faz z krokami, ćwiczeniem i kamieniem milowym", () => {
  assert.equal(W.SKILLS.length, 12); const ids = new Set(W.SKILLS.map(s => s.id)); assert.equal(ids.size, 12);
  for (const s of W.SKILLS) {
    assert.equal(s.phases.length, 6, s.id);
    for (const p of s.phases) { assert.ok(p.t && p.goal && p.drill && p.ms, s.id); assert.ok(p.steps.length >= 2, s.id); }
    assert.ok(s.metrics.length >= 1 && s.fast.length >= 2 && s.tips.length >= 3, s.id);
    for (const f of s.fast) assert.ok(["W", "S", "N"].includes(f.conf), s.id + " conf");
  }
});
test("dane: każde odwołanie do źródła istnieje i ma URL", () => {
  const keys = new Set(Object.keys(W.SOURCES));
  for (const s of W.SKILLS) for (const k of [...s.sources, ...s.fast.flatMap(f => f.src), ...s.tips.flatMap(t => t.src || [])]) assert.ok(keys.has(k), `${s.id}: brak źródła ${k}`);
  for (const [k, v] of Object.entries(W.SOURCES)) assert.match(v.u, /^https:\/\//, k);
});
test("media: każda faza ma ≥1 film, każda umiejętność ma zdjęcie z licencją i plikiem", () => {
  for (const s of W.SKILLS) {
    for (let p = 0; p < 6; p++) { const v = W.MEDIA.videos[`${s.id}:${p}`] || []; assert.ok(v.length >= 1, `${s.id}:${p}`); for (const x of v) assert.match(x.id, /^[\w-]{11}$/); }
    const im = W.MEDIA.images[s.id] || []; assert.ok(im.length >= 1, s.id);
    for (const i of im) { assert.ok(i.lic && i.page && i.artist); assert.ok(fs.existsSync(path.join(ROOT, i.file)), i.file); }
  }
  const bl = fs.readFileSync(path.join(ROOT, "scripts/blocklist.txt"), "utf8").split(/\s+/).filter(Boolean);
  const all = Object.values(W.MEDIA.videos).flat().map(v => v.id); for (const b of bl) assert.ok(!all.includes(b), "zablokowany film " + b);
});
test("fiszki: poprawne id umiejętności i niepuste treści", () => {
  const ids = new Set(W.SKILLS.map(s => s.id)); assert.ok(W.CARDS.length >= 40);
  for (const c of W.CARDS) { assert.ok(ids.has(c[0]), c[0]); assert.ok(c[1] && c[2]); }
});
test("trenażery: każdy zadeklarowany trenażer istnieje", () => {
  const src = fs.readFileSync(path.join(ROOT, "js/trainers.js"), "utf8");
  for (const s of W.SKILLS) assert.match(src, new RegExp(`T\\.${s.trainer}\\s*=|T\\[["']${s.trainer}["']\\]`), s.trainer);
});
test("CSS: dokładnie 4 kolory bazowe palety", () => {
  const css = fs.readFileSync(path.join(ROOT, "css/style.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const hex = new Set((css.match(/#[0-9a-fA-F]{3,8}\b/g) || []).map(h => h.toUpperCase()));
  assert.deepEqual([...hex].sort(), ["#1D2B3A", "#1E7A6E", "#E8A33D", "#F6F1E7"]);
  const rgba = new Set((css.match(/rgba\((\d+),\s*(\d+),\s*(\d+)/g) || []).map(x => x.replace(/\s/g, "")));
  for (const c of rgba) assert.ok(["rgba(29,43,58", "rgba(246,241,231", "rgba(30,122,110", "rgba(232,163,61", "rgba(255,255,255", "rgba(0,0,0"].includes(c), c);
});
test("kontrast WCAG: tekst i akcje ≥ 4.5:1 w obu motywach", () => {
  const L = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const cr = (a, b) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  assert.ok(cr("#1D2B3A", "#F6F1E7") >= 7); assert.ok(cr("#1E7A6E", "#F6F1E7") >= 4.5, "teal na papierze"); assert.ok(cr("#E8A33D", "#1D2B3A") >= 4.5, "bursztyn na granacie");
  assert.ok(cr("#F6F1E7", "#1E7A6E") >= 4.5, "biały tekst na przycisku");
});
test("PWA: service worker cache'uje wszystkie istniejące pliki", () => {
  const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8"); const list = JSON.parse(sw.match(/FILES = (\[.*?\]);/s)[1]);
  for (const f of list) if (f !== "./") assert.ok(fs.existsSync(path.join(ROOT, f)), f);
  for (const f of fs.readdirSync(path.join(ROOT, "img"))) assert.ok(list.includes("img/" + f), "brak w cache: " + f);
});
