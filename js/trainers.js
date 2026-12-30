/* Trenażery interaktywne – po jednym na umiejętność. */
(function () {
  "use strict";
  const E = window.Engine;
  const $ = (q, el) => el.querySelector(q), $$ = (q, el) => [...el.querySelectorAll(q)];
  const A = () => window.App;
  let timers = [], raf = null, keyH = null;
  function stopAll() { timers.forEach(clearInterval); timers.forEach(clearTimeout); timers = []; if (raf) cancelAnimationFrame(raf); raf = null; if (keyH) { document.removeEventListener("keydown", keyH); keyH = null; } }
  const esc = s => A().esc(s);
  const fmt = s => (Math.round(s * 100) / 100).toFixed(2);
  function themeColors() { const cs = getComputedStyle(document.documentElement); return { fg: cs.getPropertyValue("--fg").trim(), acc: cs.getPropertyValue("--accent").trim(), hi: cs.getPropertyValue("--hi").trim() }; }

  const T = {};

  /* ---------- Żonglowanie: animator siteswap ---------- */
  T.siteswap = (el, s) => {
    el.innerHTML = `<h3>Animator siteswap</h3><p class="small muted">Wpisz wzór (np. 3, 441, 531, 423, 4, 5, 744, 50505) i zobacz rytm rzutów. Aplikacja sprawdza poprawność wzoru.</p>
      <div class="row"><input type="text" id="ss" value="3" style="max-width:160px" aria-label="Wzór siteswap"><button class="btn" id="go">Animuj</button>
      ${["3", "441", "531", "423", "4", "5", "744", "50505"].map(p => `<button class="btn ghost sm" data-p="${p}">${p}</button>`).join("")}</div>
      <p id="ssmsg" class="small" role="status"></p><canvas id="ssCanvas" width="420" height="300" aria-label="Animacja żonglowania"></canvas>
      <div class="row" style="margin-top:10px"><label for="spd" style="margin:0">Tempo</label><input type="range" id="spd" min="1" max="6" value="3" style="max-width:200px"></div>`;
    const cv = $("#ssCanvas", el), g = cv.getContext("2d");
    function run(pat) {
      if (raf) cancelAnimationFrame(raf);
      const v = E.siteswapValid(pat); const msg = $("#ssmsg", el);
      if (!v.ok) { msg.innerHTML = `<span class="bad">Niepoprawny wzór: ${esc(v.err)}</span>`; return; }
      msg.innerHTML = `<span class="ok">Poprawny wzór – ${v.balls} ${v.balls === 1 ? "piłka" : v.balls < 5 ? "piłki" : "piłek"}.</span>`;
      const th = v.throws, n = th.length, B = v.balls;
      // symulacja: przypisz piłki do rzutów (stan początkowy: piłki lądują w taktach 0..B-1)
      const N = 400, events = []; const landAt = {}; let free = []; for (let b = 0; b < B; b++) free.push(b);
      // wstępne: piłka b dostępna w takcie b (gdy pattern pozwala) – symuluj od -n*4
      const ballAt = {}; let nextBall = 0;
      for (let t = 0; t < N; t++) {
        const x = th[t % n]; if (x === 0) continue;
        let ball = ballAt[t]; if (ball === undefined) { ball = nextBall++; if (ball >= B) ball = undefined; }
        if (ball === undefined) continue;
        events.push({ t, x, ball }); ballAt[t + x] = ball;
      }
      const spd = () => +$("#spd", el).value;
      const t0 = performance.now(); const col = themeColors();
      function frame(now) {
        const beat = (now - t0) / 1000 * (spd() * 0.9 + 0.8) + 8;
        const W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
        const hx = [W * 0.32, W * 0.68], base = H - 40;
        g.fillStyle = col.fg; g.globalAlpha = .5; hx.forEach(x => g.fillRect(x - 18, base + 8, 36, 6)); g.globalAlpha = 1;
        events.forEach(e => {
          if (beat < e.t || beat > e.t + e.x) return;
          const from = e.t % 2, to = (e.t + e.x) % 2; const p = (beat - e.t) / (e.x || 1);
          const x = hx[from] + (hx[to] - hx[from]) * p + (from === to ? Math.sin(p * Math.PI) * (from ? 18 : -18) : 0);
          const hmax = e.x <= 2 ? 10 : (e.x - 1) * (e.x - 1) * 9;
          const y = base - 4 * hmax * p * (1 - p);
          g.fillStyle = [col.acc, col.hi, col.fg][e.ball % 3]; g.beginPath(); g.arc(x, Math.max(10, y), 9, 0, 7); g.fill();
        });
        g.fillStyle = col.fg; g.font = "14px system-ui"; g.fillText(`Wzór ${pat}`, 10, 20);
        if (beat < N - 20) raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
    }
    $("#go", el).onclick = () => run($("#ss", el).value.trim());
    $$("[data-p]", el).forEach(b => b.onclick = () => { $("#ss", el).value = b.dataset.p; run(b.dataset.p); });
    $("#ss", el).onkeydown = e => { if (e.key === "Enter") run(e.target.value.trim()); };
    run("3");
    el.insertAdjacentHTML("beforeend", `<div class="row" style="margin-top:12px"><label for="jc" style="margin:0">Rekord złapań dziś</label><input id="jc" type="number" min="0" style="max-width:120px"><button class="btn sm" id="jsave">Zapisz w dzienniku</button></div>`);
    $("#jsave", el).onclick = () => { const v = +$("#jc", el).value; if (v > 0) { A().logMetric(s.id, "catches", v, "Z trenażera"); A().toast("Zapisano rekord"); } };
  };

  /* ---------- Negocjacje: arkusz przygotowania + roleplay z AI ---------- */
  T.negoprep = (el, s) => {
    const st = A().sst(s.id); const p = st.prep || {};
    const F = [["goal", "Mój cel (konkretna liczba/warunek)"], ["walk", "Mój punkt odejścia (reservation price)"], ["batna", "Moja BATNA"], ["theirBatna", "Ich BATNA (szacunek)"], ["interests", "Ich prawdopodobne interesy"], ["dims", "Wymiary do wymiany (cena, termin, zakres…)"], ["meso", "3 równoważne oferty (MESO)"], ["questions", "3 pytania kalibrowane"]];
    el.innerHTML = `<h3>Arkusz przygotowania (1 strona)</h3><div class="grid g2">${F.map(([k, l]) => `<div class="field"><label for="np-${k}">${l}</label><textarea id="np-${k}" data-k="${k}">${esc(p[k] || "")}</textarea></div>`).join("")}</div>
      <div class="row" style="margin-top:10px"><button class="btn" id="npsave">Zapisz arkusz</button><button class="btn ghost" id="npclear">Nowy arkusz</button><span id="npcheck" class="small"></span></div>
      <h3 style="margin-top:18px">Odgrywanie ról z AI</h3><p class="small muted">Wybierz scenariusz – skopiuj prompt do Claude lub ChatGPT. Po rozmowie zapisz debrief w dzienniku.</p>
      <div class="row"><select id="sc" style="max-width:360px">${["Negocjacja stawki B2B z działem zakupów", "Przedłużenie kontraktu z pośrednikiem (zakaz konkurencji, stawka)", "Zakup samochodu u dealera", "Twardy klient żąda rabatu 20% w trakcie projektu", "Wielostronna: 3 działy dzielą budżet projektu"].map(x => `<option>${x}</option>`).join("")}</select>
      <select id="lvl" style="max-width:200px"><option value="kooperacyjny">Przeciwnik kooperacyjny</option><option value="twardy">Przeciwnik twardy</option></select><button class="btn" id="rp">Kopiuj prompt</button></div>`;
    const read = () => { const o = {}; $$("[data-k]", el).forEach(t => o[t.dataset.k] = t.value.trim()); return o; };
    const check = () => { const o = read(); const miss = F.filter(([k]) => !o[k]).map(([, l]) => l.split(" (")[0]); $("#npcheck", el).innerHTML = miss.length ? `<span class="bad">Brakuje: ${esc(miss.join(", "))}</span>` : `<span class="ok">Arkusz kompletny – jesteś przygotowany.</span>`; };
    $$("[data-k]", el).forEach(t => t.oninput = check); check();
    $("#npsave", el).onclick = () => { st.prep = read(); A().save(); A().toast("Zapisano arkusz"); };
    $("#npclear", el).onclick = () => { $$("[data-k]", el).forEach(t => t.value = ""); st.prep = {}; A().save(); check(); };
    $("#rp", el).onclick = async () => {
      const o = read();
      const txt = `Zagraj rolę mojego kontrahenta w negocjacji: „${$("#sc", el).value}”. Styl: ${$("#lvl", el).value}. Wymyśl swoje ukryte interesy, punkt odejścia i BATNA – nie ujawniaj ich. Prowadź rozmowę po polsku, jedną wypowiedź na raz, stosuj realistyczne taktyki (kotwica, presja czasu, „nibble”). Moje przygotowanie: cel ${o.goal || "?"}, punkt odejścia ${o.walk || "?"}, BATNA ${o.batna || "?"}. Gdy napiszę STOP: oceń mnie 1–10, wskaż 3 momenty, w których straciłem lub zyskałem wartość, ujawnij swoje ukryte parametry i daj 1 ćwiczenie na następny raz.`;
      try { await navigator.clipboard.writeText(txt); A().toast("Prompt skopiowany"); } catch (e) { prompt("Skopiuj prompt:", txt); }
    };
  };

  /* ---------- Schematy: Doomsday + timer kostki ---------- */
  T.doomsday = (el, s) => {
    el.innerHTML = `<div class="tabs" role="group" aria-label="Wybór trenażera"><button aria-pressed="true" data-m="dd">Doomsday</button><button aria-pressed="false" data-m="cube">Timer kostki</button></div><div id="tbody" style="margin-top:12px"></div>`;
    const body = $("#tbody", el);
    const dd = () => {
      let rng = "1900-2099", cur = null, t0 = 0, times = [], ok = 0, n = 0;
      body.innerHTML = `<div class="row"><label for="rng" style="margin:0">Zakres lat</label><select id="rng" style="max-width:180px"><option>2026-2027</option><option selected>1900-2099</option><option>1600-2099</option></select><button class="btn ghost sm" id="sv">Zapisz średni czas serii</button></div>
        <div class="flash" id="date" aria-live="polite"></div>
        <div class="row" style="justify-content:center">${E.DAYS_PL.map((d, i) => ({ d, i })).slice(1).concat([{ d: "niedziela", i: 0 }]).map(x => `<button class="btn ghost" data-d="${x.i}">${x.d}</button>`).join("")}</div>
        <p class="center small num" id="stat"></p><div id="expl" class="small"></div>`;
      const next = () => {
        const [a, b] = rng.split("-").map(Number); const y = a + Math.floor(Math.random() * (b - a + 1)), m = 1 + Math.floor(Math.random() * 12);
        const dim = new Date(y, m, 0).getDate(); const d = 1 + Math.floor(Math.random() * dim); cur = { y, m, d };
        $("#date", body).textContent = new Date(y, m - 1, d).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" }); t0 = performance.now();
      };
      $("#rng", body).onchange = e => { rng = e.target.value; next(); };
      $$("[data-d]", body).forEach(b => b.onclick = () => {
        const dt = (performance.now() - t0) / 1000, ans = E.weekday(cur.y, cur.m, cur.d), good = +b.dataset.d === ans; n++;
        if (good) { ok++; times.push(dt); $("#expl", body).innerHTML = `<span class="ok">Dobrze – ${fmt(dt)} s.</span>`; }
        else $("#expl", body).innerHTML = `<p class="bad">To ${E.DAYS_PL[ans]}.</p><ol>${E.explainDoomsday(cur.y, cur.m, cur.d).map(x => `<li>${esc(x)}</li>`).join("")}</ol>`;
        const avg = times.length ? times.reduce((a, b) => a + b, 0) / times.length : 0;
        $("#stat", body).textContent = `Trafność ${ok}/${n} · średni czas poprawnych ${fmt(avg)} s`; next();
      });
      $("#sv", body).onclick = () => { if (times.length < 5) return A().toast("Zrób co najmniej 5 poprawnych"); const avg = times.reduce((a, b) => a + b, 0) / times.length; A().logMetric(s.id, "dd", +fmt(avg), `Seria ${ok}/${n}, zakres ${rng}`); A().addSession(s.id, Math.max(1, Math.round(times.reduce((a, b) => a + b, 0) / 60)), "Doomsday"); A().toast("Zapisano wynik"); };
      next();
    };
    const cube = () => {
      const st = A().sst(s.id); st.solves = st.solves || [];
      let running = false, t0 = 0, iv = null;
      const scr = () => { const f = ["U", "D", "L", "R", "F", "B"], m = ["", "'", "2"]; let out = [], last = ""; while (out.length < 20) { const x = f[Math.floor(Math.random() * 6)]; if (x === last) continue; last = x; out.push(x + m[Math.floor(Math.random() * 3)]); } return out.join(" "); };
      const ao = k => { const a = st.solves.slice(-k).map(x => x.t); if (a.length < k) return null; const sorted = [...a].sort((x, y) => x - y); const mid = sorted.slice(1, -1); return mid.reduce((p, c) => p + c, 0) / mid.length; };
      body.innerHTML = `<p class="small muted">Spacja lub przycisk: start/stop. Pomieszaj kostkę wg sekwencji.</p><p class="num" id="scr" style="font-weight:600"></p>
        <div class="flash" id="clock">0.00</div><div class="row" style="justify-content:center"><button class="btn" id="ss">Start / stop</button><button class="btn ghost sm" id="del">Usuń ostatnie</button><button class="btn ghost sm" id="sv">Zapisz ao5 w dzienniku</button></div>
        <p class="center num" id="aos"></p>`;
      const upd = () => { const a5 = ao(5), a12 = ao(12); $("#aos", body).textContent = `Ułożeń: ${st.solves.length} · ao5: ${a5 ? fmt(a5) : "–"} · ao12: ${a12 ? fmt(a12) : "–"} · ostatnie: ${st.solves.slice(-5).map(x => fmt(x.t)).join(", ")}`; $("#scr", body).textContent = scr(); };
      const toggle = () => {
        if (!running) { running = true; t0 = performance.now(); iv = setInterval(() => $("#clock", body).textContent = fmt((performance.now() - t0) / 1000), 37); timers.push(iv); }
        else { running = false; clearInterval(iv); const t = (performance.now() - t0) / 1000; $("#clock", body).textContent = fmt(t); st.solves.push({ t: +t.toFixed(2), ts: Date.now() }); if (st.solves.length > 500) st.solves.shift(); A().save(); upd(); }
      };
      $("#ss", body).onclick = toggle;
      $("#del", body).onclick = () => { st.solves.pop(); A().save(); upd(); };
      $("#sv", body).onclick = () => { const a = ao(5); if (!a) return A().toast("Potrzeba 5 ułożeń"); A().logMetric(s.id, "ao5", +fmt(a), "Timer"); A().toast("Zapisano ao5"); };
      if (keyH) document.removeEventListener("keydown", keyH);
      keyH = e => { if (e.code === "Space" && !/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName)) { e.preventDefault(); toggle(); } };
      document.addEventListener("keydown", keyH);
      upd();
    };
    $$("[data-m]", el).forEach(b => b.onclick = () => { stopAll(); $$("[data-m]", el).forEach(x => x.setAttribute("aria-pressed", x === b)); (b.dataset.m === "dd" ? dd : cube)(); });
    dd();
  };

  /* ---------- Iluzja: talia Si Stebbins ---------- */
  T.stack = (el, s) => {
    const deck = E.siStebbins(); let q = null, t0 = 0, ok = 0, n = 0, mode = "pos";
    const face = c => `<span class="cardface ${/[♥♦]/.test(c) ? "redsuit" : ""}">${c}</span>`;
    el.innerHTML = `<h3>Zapamiętana talia: Si Stebbins</h3><p class="small muted">Talia systemowa z domeny publicznej: każda karta to poprzednia +3 i kolejny kolor ♣ ♥ ♠ ♦. Ćwicz oba kierunki, zanim przejdziesz do talii w pełni zapamiętanej (np. Mnemonica).</p>
      <div class="tabs"><button aria-pressed="true" data-m="pos">Pozycja → karta</button><button aria-pressed="false" data-m="card">Karta → pozycja</button><button aria-pressed="false" data-m="next">Następna karta</button></div>
      <div class="center" style="margin:16px 0" id="q" aria-live="polite"></div><div class="row" style="justify-content:center"><input type="text" id="a" style="max-width:160px" aria-label="Odpowiedź" placeholder="np. 7♠ lub 7s"><button class="btn" id="chk">Sprawdź</button></div>
      <p class="center small" id="res"></p><details class="small"><summary>Pokaż całą talię</summary><p class="num">${deck.map((c, i) => `${i + 1}. ${c}`).join(" · ")}</p></details>`;
    const norm = x => x.toUpperCase().replace(/\s/g, "").replace("S", "♠").replace("H", "♥").replace("D", "♦").replace("C", "♣").replace("T", "♣").replace("P", "♥").replace("K♦", "K♦");
    const ask = () => {
      const i = Math.floor(Math.random() * 52); t0 = performance.now();
      if (mode === "pos") { q = { a: deck[i] }; $("#q", el).innerHTML = `<div class="big">Pozycja ${i + 1}</div><div class="small muted">Wpisz kartę (kolor: s/h/d/c lub symbol)</div>`; }
      else if (mode === "card") { q = { a: String(i + 1) }; $("#q", el).innerHTML = `${face(deck[i])}<div class="small muted">Podaj pozycję 1–52</div>`; }
      else { q = { a: deck[(i + 1) % 52] }; $("#q", el).innerHTML = `${face(deck[i])}<div class="small muted">Jaka karta jest następna?</div>`; }
      $("#a", el).value = ""; $("#a", el).focus();
    };
    const check = () => {
      const v = $("#a", el).value.trim(); if (!v) return; n++;
      const good = mode === "card" ? v === q.a : norm(v) === q.a.replace("10", "10"); const dt = (performance.now() - t0) / 1000;
      if (good) ok++;
      $("#res", el).innerHTML = `${good ? `<span class="ok">Dobrze (${fmt(dt)} s)</span>` : `<span class="bad">Poprawnie: ${esc(q.a)}</span>`} · wynik ${ok}/${n}`; ask();
    };
    $("#chk", el).onclick = check; $("#a", el).onkeydown = e => { if (e.key === "Enter") check(); };
    $$("[data-m]", el).forEach(b => b.onclick = () => { mode = b.dataset.m; $$("[data-m]", el).forEach(x => x.setAttribute("aria-pressed", x === b)); ask(); });
    ask();
  };

  /* ---------- Storytelling: timer + szkielet + Homework for Life ---------- */
  T.story = (el, s) => {
    const prompts = ["Moment, w którym zmieniłeś zdanie o kimś bliskim", "Pierwszy dzień w nowej pracy", "Chwila, gdy dziecko Cię czegoś nauczyło", "Spacer z psem, który poszedł inaczej niż planowałeś", "Najgorsza prezentacja w Twoim życiu", "Moment, gdy projekt prawie upadł", "Podróż, która zmieniła Twój plan", "Chwila, gdy ktoś obcy Ci pomógł", "Decyzja, której żałujesz – i co z niej wynikło", "Gra planszowa, w której przegrałeś na własne życzenie"];
    el.innerHTML = `<div class="grid g2"><div><h3>Timer opowieści</h3><p class="small muted">Wylosuj temat, napisz zdanie-kompas i opowiedz na głos w limicie.</p>
      <div class="tipbox" id="pr"></div><div class="row" style="margin:10px 0"><button class="btn ghost sm" id="rnd">Losuj temat</button>
      <select id="lim" style="max-width:140px" aria-label="Limit czasu"><option value="60">60 s</option><option value="90" selected>90 s</option><option value="180">3 min</option><option value="300">5 min</option></select></div>
      <div class="field"><label for="comp">Zdanie-kompas: kiedyś myślałem…, teraz wiem…</label><input type="text" id="comp"></div>
      <div class="flash" id="cl">1:30</div><div class="row" style="justify-content:center"><button class="btn" id="go">Start</button><button class="btn ghost" id="stop">Stop i zapisz</button></div><p class="center small" id="res"></p></div>
      <div><h3>Story Spine</h3>${["Pewnego razu…", "Każdego dnia…", "Aż pewnego dnia…", "Dlatego…", "Dlatego…", "Aż w końcu…", "I od tego czasu…"].map((x, i) => `<div class="field"><label for="sp${i}">${x}</label><input type="text" id="sp${i}"></div>`).join("")}
      <h3 style="margin-top:14px">Homework for Life – dzisiejszy moment</h3><div class="row"><input type="text" id="hfl" placeholder="Jedno zdanie: co dziś mogłoby być historią?"><button class="btn sm" id="hsave">Zapisz</button></div>
      <ul class="list small" id="hlist" style="margin-top:8px"></ul></div></div>`;
    let left = 90, iv = null, started = 0;
    const show = () => { const m = Math.floor(Math.abs(left) / 60), sec = Math.abs(left) % 60; $("#cl", el).textContent = `${left < 0 ? "+" : ""}${m}:${String(sec).padStart(2, "0")}`; $("#cl", el).className = "flash " + (left < 0 ? "bad" : left <= 10 ? "bad" : ""); };
    const lim = () => +$("#lim", el).value;
    $("#rnd", el).onclick = () => $("#pr", el).textContent = prompts[Math.floor(Math.random() * prompts.length)];
    $("#rnd", el).click();
    $("#lim", el).onchange = () => { left = lim(); show(); };
    $("#go", el).onclick = () => { clearInterval(iv); left = lim(); started = Date.now(); show(); iv = setInterval(() => { left--; show(); }, 1000); timers.push(iv); };
    $("#stop", el).onclick = () => {
      if (!started) return; clearInterval(iv); const used = Math.round((Date.now() - started) / 1000), pct = Math.round(used / lim() * 100);
      $("#res", el).innerHTML = pct <= 100 ? `<span class="ok">${used} s – ${pct}% limitu. W punkt.</span>` : `<span class="bad">${used} s – ${pct}% limitu. Wytnij wszystko, co nie prowadzi do momentu przemiany.</span>`;
      A().logMetric(s.id, "len", pct, $("#comp", el).value || $("#pr", el).textContent); A().addSession(s.id, Math.max(1, Math.round(used / 60)), "Opowieść: " + $("#pr", el).textContent); started = 0;
    };
    const S = A().state;
    const list = () => { $("#hlist", el).innerHTML = S.journal.filter(j => j.skill === s.id).slice(-5).reverse().map(j => `<li><span class="muted num">${new Date(j.ts).toLocaleDateString("pl-PL")}</span> ${esc(j.text)}</li>`).join("") || `<li class="muted">Brak wpisów – zacznij dziś.</li>`; };
    $("#hsave", el).onclick = () => { const v = $("#hfl", el).value.trim(); if (!v) return; S.journal.push({ skill: s.id, text: v, ts: Date.now() }); A().save(); $("#hfl", el).value = ""; list(); A().toast(`Wpisów: ${S.journal.filter(j => j.skill === s.id).length}`); };
    show(); list();
  };

  /* ---------- Kłamstwa: kalibracja ---------- */
  T.calibration = (el, s) => {
    const S = A().state;
    el.innerHTML = `<h3>Trenażer kalibracji</h3><p class="small muted">Zapisz ocenę (np. w grze „dwie prawdy i kłamstwo” albo Mafii), podaj pewność, a gdy poznasz prawdę – oznacz wynik. Wynik Briera: 0 = idealnie, 0,25 = poziom zgadywania 50/50.</p>
      <div class="form"><div class="field" style="grid-column:1/-1"><label for="cd">Sytuacja</label><input type="text" id="cd" placeholder="np. Ania: „byłam w Japonii”"></div>
      <div class="field"><label for="cg">Moja ocena</label><select id="cg"><option value="lie">Kłamstwo</option><option value="truth">Prawda</option></select></div>
      <div class="field"><label for="cp">Pewność: <b id="cpv">70</b>%</label><input type="range" id="cp" min="50" max="100" value="70"></div>
      <div><button class="btn" id="cadd">Dodaj ocenę</button></div></div>
      <div id="cstat" class="row" style="margin:12px 0"></div><div id="ctab"></div>`;
    $("#cp", el).oninput = e => $("#cpv", el).textContent = e.target.value;
    const render = () => {
      const done = S.calib.filter(c => c.outcome != null), preds = done.map(c => ({ p: c.p, outcome: c.outcome }));
      const b = E.brier(preds), acc = done.length ? Math.round(done.filter(c => c.outcome === 1).length / done.length * 100) : null;
      const avgConf = done.length ? Math.round(done.reduce((a, c) => a + c.p, 0) / done.length * 100) : null;
      $("#cstat", el).innerHTML = `<span class="pill">Ocen: ${S.calib.length}</span><span class="pill">Rozstrzygnięte: ${done.length}</span><span class="pill">Trafność: ${acc == null ? "–" : acc + "%"}</span><span class="pill">Śr. pewność: ${avgConf == null ? "–" : avgConf + "%"}</span><span class="pill">Brier: ${b == null ? "–" : b.toFixed(3)}</span>
        ${done.length >= 10 && avgConf - acc > 10 ? `<span class="bad small">Nadmierna pewność – obniż oceny o ok. ${avgConf - acc} pkt.</span>` : ""}`;
      $("#ctab", el).innerHTML = S.calib.length ? `<table class="t"><thead><tr><th>Sytuacja</th><th>Ocena</th><th>Pewność</th><th>Wynik</th></tr></thead><tbody>${S.calib.slice(-15).reverse().map(c => `<tr><td>${esc(c.d)}</td><td>${c.g === "lie" ? "Kłamstwo" : "Prawda"}</td><td class="num">${Math.round(c.p * 100)}%</td><td>${c.outcome == null ? `<button class="btn sm" data-o="1" data-id="${c.id}">Trafiłem</button> <button class="btn ghost sm" data-o="0" data-id="${c.id}">Pomyliłem się</button>` : c.outcome ? '<span class="ok">trafiona</span>' : '<span class="bad">błędna</span>'}</td></tr>`).join("")}</tbody></table>` : "";
      $$("[data-o]", el).forEach(x => x.onclick = () => {
        const c = S.calib.find(k => String(k.id) === x.dataset.id); c.outcome = +x.dataset.o; A().save();
        const d2 = S.calib.filter(k => k.outcome != null); if (d2.length % 10 === 0) { A().logMetric(s.id, "acc", Math.round(d2.filter(k => k.outcome).length / d2.length * 100), "Kalibracja"); A().logMetric(s.id, "brier", +E.brier(d2.map(k => ({ p: k.p, outcome: k.outcome }))).toFixed(3), "Kalibracja"); }
        render();
      });
    };
    $("#cadd", el).onclick = () => { const d = $("#cd", el).value.trim() || "Bez opisu"; S.calib.push({ id: Date.now(), d, g: $("#cg", el).value, p: +$("#cp", el).value / 100, outcome: null, ts: Date.now() }); A().save(); $("#cd", el).value = ""; render(); };
    render();
  };

  /* ---------- Gry: linki + kalkulator pot odds ---------- */
  T.boardlinks = (el) => {
    el.innerHTML = `<div class="grid g2"><div><h3>Zasoby treningowe</h3><ul class="small">
      <li><a href="https://lichess.org/training/themes" target="_blank" rel="noopener">Lichess – zadania wg motywów (darmowe)</a></li>
      <li><a href="https://lichess.org/practice" target="_blank" rel="noopener">Lichess Practice – końcówki i taktyka</a></li>
      <li><a href="https://www.chess.com/stats/overview" target="_blank" rel="noopener">Chess.com – Twoje statystyki</a></li>
      <li><a href="https://boardgamearena.com/gamepanel?game=terraformingmars" target="_blank" rel="noopener">BGA – Terraformacja Marsa</a> · <a href="https://boardgamearena.com/gamepanel?game=arknova" target="_blank" rel="noopener">Ark Nova</a></li>
      <li><a href="https://www.pzszach.pl/" target="_blank" rel="noopener">Polski Związek Szachowy – turnieje</a></li></ul>
      <h3>Blunder-check przed każdym ruchem</h3><ol class="small"><li>Co zagroził ostatni ruch rywala?</li><li>Moje szachy, bicia, groźby (CCT).</li><li>Czy po moim ruchu coś wisi?</li></ol></div>
      <div><h3>Kalkulator pot odds (poker)</h3><div class="form"><div class="field"><label for="pot">Pula przed zakładem</label><input type="number" id="pot" value="100"></div><div class="field"><label for="bet">Zakład rywala</label><input type="number" id="bet" value="50"></div><div class="field"><label for="eq">Moje equity (%)</label><input type="number" id="eq" value="30"></div></div>
      <p id="po" class="tipbox" style="margin-top:10px"></p><p class="small muted">Outy → equity (reguła 2 i 4): flop→river ≈ outy × 4%, turn→river ≈ outy × 2%. Pewność wysoka dla małej liczby outów, przybliżenie.</p></div></div>`;
    const calc = () => { const p = +$("#pot", el).value, b = +$("#bet", el).value, eq = +$("#eq", el).value; const need = b / (p + 2 * b) * 100; $("#po", el).innerHTML = `Do sprawdzenia: ${b}. Potrzebne equity: <b>${need.toFixed(1)}%</b>. ${eq >= need ? '<span class="ok">Sprawdzenie opłacalne (EV &gt; 0)</span>' : '<span class="bad">Pas, chyba że masz dodatkowe przesłanki (implied odds)</span>'}`; };
    $$("input", el).forEach(i => i.oninput = calc); calc();
  };

  /* ---------- Szybkie liczenie: sprint ---------- */
  T.mental = (el, s) => {
    const modes = { mix: "Mieszane", add3: "Dodawanie 3-cyfrowe", x11: "×11", sq5: "Kwadraty …5", m21: "2×1 cyfra", m22: "2×2 cyfry", sq: "Kwadraty 11–99", pct: "Procenty", m32: "3×2 cyfry" };
    el.innerHTML = `<h3>Sprint 60 s</h3><p class="small muted">Punktacja jak w Pucharze Świata: poprawne − błędne. Enter zatwierdza.</p>
      <div class="row"><select id="mm" style="max-width:220px" aria-label="Tryb">${Object.entries(modes).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select><select id="md" style="max-width:120px" aria-label="Czas"><option value="60">60 s</option><option value="120">120 s</option><option value="0">Bez limitu</option></select><button class="btn" id="go">Start</button></div>
      <div class="flash" id="q" aria-live="polite">—</div><div class="row" style="justify-content:center"><input type="number" id="a" step="any" inputmode="decimal" style="max-width:180px" aria-label="Wynik" disabled></div>
      <p class="center num" id="sc"></p>`;
    let task, ok = 0, bad = 0, left = 0, iv, on = false, times = [], t0;
    const next = () => { task = E.mentalTask($("#mm", el).value); $("#q", el).textContent = task.q + " = ?"; $("#a", el).value = ""; t0 = performance.now(); };
    const sc = () => $("#sc", el).textContent = `Poprawne ${ok} · błędne ${bad} · wynik netto ${ok - bad}${left > 0 ? ` · zostało ${left} s` : ""}${times.length ? ` · śr. czas ${fmt(times.reduce((a, b) => a + b, 0) / times.length)} s` : ""}`;
    const end = () => {
      on = false; clearInterval(iv); $("#a", el).disabled = true; $("#q", el).textContent = `Koniec: ${ok - bad} pkt`;
      const mode = $("#mm", el).value;
      if (+$("#md", el).value === 60) A().logMetric(s.id, "sprint", ok - bad, `Sprint 60 s, tryb ${modes[mode]}`);
      if (mode === "m22" && times.length >= 3) A().logMetric(s.id, "t22", +fmt(times.reduce((a, b) => a + b, 0) / times.length), "Śr. czas 2×2");
      A().addSession(s.id, Math.max(1, Math.round((+$("#md", el).value || 60) / 60)), "Sprint " + modes[mode]); A().toast("Zapisano wynik");
    };
    $("#go", el).onclick = () => { clearInterval(iv); ok = bad = 0; times = []; on = true; left = +$("#md", el).value; $("#a", el).disabled = false; $("#a", el).focus(); next(); sc(); if (left) { iv = setInterval(() => { left--; sc(); if (left <= 0) end(); }, 1000); timers.push(iv); } };
    $("#a", el).onkeydown = e => {
      if (e.key !== "Enter" || !on) return; const v = parseFloat(String(e.target.value).replace(",", ".")); if (isNaN(v)) return;
      if (Math.abs(v - task.a) < 1e-6) { ok++; times.push((performance.now() - t0) / 1000); } else { bad++; A().toast(`${task.q} = ${task.a}`); }
      sc(); next();
    };
  };

  /* ---------- Wychowanie: czas specjalny ---------- */
  T.special = (el, s) => {
    const S = A().state;
    el.innerHTML = `<div class="grid g2"><div><h3>Czas specjalny – 10 minut</h3><p class="small muted">Dziecko prowadzi zabawę. Ty stosujesz PRIDE i unikasz pytań, poleceń i krytyki.</p>
      <div class="flash" id="cl">10:00</div><div class="row" style="justify-content:center"><button class="btn" id="go">Start</button><button class="btn ghost" id="done">Zrobione dziś</button></div>
      <p class="center small num" id="wk"></p></div>
      <div><h3>PRIDE – odhacz po sesji</h3><ul class="steps">${[["P", "Chwaliłem konkretnie („Fajnie, że dzielisz się klockami”)"], ["R", "Powtarzałem słowa dziecka"], ["I", "Naśladowałem zabawę"], ["D", "Opisywałem, co dziecko robi"], ["E", "Okazywałem radość"], ["X", "Unikałem pytań i poleceń"]].map(([k, t]) => `<li><label><input type="checkbox" data-pr="${k}"><span><b>${k === "X" ? "✗" : k}</b> – ${t}</span></label></li>`).join("")}</ul>
      <div class="field"><label for="sn">Obserwacja (sygnały dziecka, co je cieszyło)</label><textarea id="sn"></textarea></div></div></div>`;
    let left = 600, iv;
    const show = () => $("#cl", el).textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
    const wk = () => { const days = new Set(S.sessions.filter(x => x.skill === s.id && x.ts > Date.now() - 7 * E.DAY && /Czas specjalny/.test(x.note)).map(x => E.iso(x.ts))); $("#wk", el).textContent = `W ostatnich 7 dniach: ${days.size}/7 dni z czasem specjalnym`; return days.size; };
    $("#go", el).onclick = () => { clearInterval(iv); left = 600; iv = setInterval(() => { left--; show(); if (left <= 0) { clearInterval(iv); A().toast("10 minut minęło – świetnie!"); } }, 1000); timers.push(iv); };
    $("#done", el).onclick = () => { const pr = $$("[data-pr]:checked", el).map(x => x.dataset.pr).join(""); A().addSession(s.id, 10, `Czas specjalny. PRIDE: ${pr || "-"}. ${$("#sn", el).value.trim()}`); const n = wk(); A().logMetric(s.id, "special", n, "Automatycznie z trenażera"); A().toast("Zapisano"); $$("[data-pr]", el).forEach(x => x.checked = false); $("#sn", el).value = ""; };
    show(); wk();
  };

  /* ---------- Pies: licznik sesji ---------- */
  T.dogcounter = (el, s) => {
    el.innerHTML = `<h3>Licznik sesji luźnej smyczy</h3><p class="small muted">Klikaj „Nagroda” za każdy moment luźnej smyczy przy nodze i „Napięcie” za każde napięcie smyczy. Na starcie celuj w 10+ nagród na minutę.</p>
      <div class="flash" id="cl">0:00</div><div class="row" style="justify-content:center"><button class="btn" id="go">Start</button><button class="btn amber" id="rw" style="min-width:140px;min-height:56px">Nagroda</button><button class="btn ghost" id="pl" style="min-width:140px;min-height:56px">Napięcie</button><button class="btn ghost" id="end">Zakończ i zapisz</button></div>
      <p class="center num" id="st"></p>`;
    let t0 = 0, iv, rw = 0, pl = 0;
    const sec = () => t0 ? (Date.now() - t0) / 1000 : 0;
    const upd = () => { const m = sec() / 60; $("#cl", el).textContent = `${Math.floor(sec() / 60)}:${String(Math.floor(sec()) % 60).padStart(2, "0")}`; $("#st", el).textContent = `Nagrody: ${rw} (${m ? (rw / m).toFixed(1) : 0}/min) · Napięcia: ${pl} (${m ? (pl / m * 10).toFixed(1) : 0} na 10 min)`; };
    $("#go", el).onclick = () => { t0 = Date.now(); rw = pl = 0; clearInterval(iv); iv = setInterval(upd, 500); timers.push(iv); upd(); };
    $("#rw", el).onclick = () => { if (!t0) $("#go", el).click(); rw++; upd(); };
    $("#pl", el).onclick = () => { if (!t0) $("#go", el).click(); pl++; upd(); };
    $("#end", el).onclick = () => { if (!t0 || sec() < 30) return A().toast("Sesja za krótka (min. 30 s)"); const m = sec() / 60; A().logMetric(s.id, "pulls", +(pl / m * 10).toFixed(1), `Nagrody ${(rw / m).toFixed(1)}/min`); A().addSession(s.id, Math.max(1, Math.round(m)), `Luźna smycz: ${rw} nagród, ${pl} napięć`); clearInterval(iv); t0 = 0; A().toast("Zapisano sesję"); };
    upd();
  };

  /* ---------- AI: ścieżka zasobów + generator ewaluacji ---------- */
  T.coach = (el) => {
    el.innerHTML = `<div class="grid g2"><div><h3>Darmowe kursy (sprawdzone źródła)</h3><ul class="small">
      <li><a href="https://karpathy.ai/zero-to-hero.html" target="_blank" rel="noopener">Karpathy – Neural Networks: Zero to Hero</a></li>
      <li><a href="https://www.3blue1brown.com/topics/neural-networks" target="_blank" rel="noopener">3Blue1Brown – sieci neuronowe</a></li>
      <li><a href="https://course.fast.ai/" target="_blank" rel="noopener">fast.ai – Practical Deep Learning</a></li>
      <li><a href="https://huggingface.co/learn" target="_blank" rel="noopener">Hugging Face Learn – LLM, agenci</a></li>
      <li><a href="https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview" target="_blank" rel="noopener">Anthropic – inżynieria promptów</a></li>
      <li><a href="https://artificialintelligenceact.eu/" target="_blank" rel="noopener">EU AI Act – tekst i omówienia</a></li></ul></div>
      <div><h3>Generator zestawu ewaluacyjnego</h3><p class="small muted">Opisz zadanie promptu – dostaniesz prompt, który stworzy 20 przypadków testowych z kryteriami oceny.</p>
      <textarea id="task" placeholder="np. Asystent, który z notatek z daily tworzy listę blokerów"></textarea><button class="btn" id="ev" style="margin-top:8px">Kopiuj prompt</button></div></div>`;
    $("#ev", el).onclick = async () => { const t = `Zadanie systemu AI: ${$("#task", el).value || "(opisz)"}.\nStwórz zestaw ewaluacyjny: 20 przypadków testowych w tabeli (wejście, oczekiwane cechy odpowiedzi, kryterium zaliczenia 0/1), w tym 5 przypadków brzegowych i 3 próby ataku (prompt injection). Dodaj rubrykę oceny 1–5 dla jakości. Nie zgaduj szczegółów domeny – zadaj pytania, jeśli czegoś brakuje.`; try { await navigator.clipboard.writeText(t); A().toast("Skopiowano"); } catch (e) { prompt("Skopiuj:", t); } };
  };

  /* ---------- Psychologia: pacer oddechu ---------- */
  T.breath = (el, s) => {
    const modes = { res: ["Rezonansowy 6/min", [["Wdech", 5], ["Wydech", 5]]], box: ["Pudełkowy 4-4-4-4", [["Wdech", 4], ["Zatrzymaj", 4], ["Wydech", 4], ["Zatrzymaj", 4]]], ext: ["Wydłużony wydech 4-6", [["Wdech", 4], ["Wydech", 6]]] };
    el.innerHTML = `<h3>Pacer oddechu i medytacja</h3><div class="row"><select id="bm" style="max-width:240px" aria-label="Tryb">${Object.entries(modes).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join("")}</select><select id="bt" style="max-width:120px" aria-label="Czas"><option value="180">3 min</option><option value="300" selected>5 min</option><option value="600">10 min</option></select><button class="btn" id="go">Start</button><button class="btn ghost" id="st">Stop</button></div>
      <div class="breath" id="ball" aria-live="polite">Gotowy</div><p class="center num small" id="rem"></p><p class="small muted">Jeśli poczujesz zawroty głowy – wróć do naturalnego oddechu.</p>`;
    let iv, total, started;
    const stop = (log) => { clearInterval(iv); timers.forEach(clearTimeout); const ball = $("#ball", el); ball.style.transform = "scale(1)"; ball.textContent = "Gotowy"; if (log && started) { const m = Math.round((Date.now() - started) / 60000); if (m >= 1) { A().addSession(s.id, m, "Oddech: " + modes[$("#bm", el).value][0]); A().toast(`Zapisano ${m} min praktyki`); } } started = 0; };
    $("#go", el).onclick = () => {
      stop(); const seq = modes[$("#bm", el).value][1]; total = +$("#bt", el).value; started = Date.now(); let i = 0;
      const step = () => {
        const el2 = Date.now() - started; if (el2 / 1000 >= total) { stop(true); return; }
        const [name, sec] = seq[i % seq.length]; const ball = $("#ball", el); ball.style.transitionDuration = sec + "s";
        ball.style.transform = name === "Wdech" ? "scale(1.35)" : name === "Wydech" ? "scale(0.8)" : ball.style.transform; ball.textContent = `${name} ${sec}`;
        $("#rem", el).textContent = `Zostało ${Math.max(0, Math.round(total - el2 / 1000))} s`; i++; const t = setTimeout(step, sec * 1000); timers.push(t);
      };
      step();
    };
    $("#st", el).onclick = () => stop(true);
  };

  window.Trainers = { mount(id, el, s) { stopAll(); (T[id] || (() => el.innerHTML = "<p>Brak trenażera.</p>"))(el, s); }, stopAll, _T: T };
})();
