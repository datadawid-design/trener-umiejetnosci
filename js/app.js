/* Interfejs: router, widoki, dziennik, fiszki, coach AI. Dane tylko w localStorage tej przeglądarki. */
(function () {
  "use strict";
  const E = window.Engine, SK = window.SKILLS, SRC = window.SOURCES, CARDS = window.CARDS, MEDIA = window.MEDIA || { videos: {}, images: {} };
  const PM = window.PHASE_MONTHS, J = window.Notebook;
  let S = E.load(localStorage);
  const $ = (q, el) => (el || document).querySelector(q);
  const $$ = (q, el) => [...(el || document).querySelectorAll(q)];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const skill = id => SK.find(s => s.id === id);
  const sst = id => (S.skills[id] = S.skills[id] || { steps: {}, priority: 2 });
  function prepareWeeks() {
    S.weekly = E.prepareReview(SK,S,Date.now());
  }
  let previousRaw = localStorage.getItem(E.STORE_KEY);
  function saveNow() {
    prepareWeeks();
    if (localStorage.getItem(E.STORE_KEY) !== previousRaw) {
      toast("Dane zmieniły się w innej karcie. Odśwież stronę przed zapisem.");
      throw new Error("Zmiana danych w innej karcie");
    }
    E.save(localStorage,S);
    previousRaw = localStorage.getItem(E.STORE_KEY);
    window.WeeklySync?.stage(S.weekly.current);
  }
  function save() { saveNow(); }
  function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
  const CONF_TXT = { W: "Pewność wysoka – metaanaliza, duże badanie lub dokument źródłowy", S: "Pewność średnia – pojedyncze badania lub spójna praktyka ekspertów", N: "Pewność niska – anegdota, opinia praktyka lub ekstrapolacja" };
  const confPill = c => `<span class="pill conf ${c}" title="${CONF_TXT[c]}" aria-label="${CONF_TXT[c]}">Pewność: ${c === "W" ? "wysoka" : c === "S" ? "średnia" : "niska"}</span>`;
  const srcLinks = keys => (keys || []).filter(k => SRC[k]).map(k => `<a href="${SRC[k].u}" target="_blank" rel="noopener">${esc(SRC[k].t)}</a>`).join("; ");
  const fmtDate = d => new Date(d).toLocaleDateString("pl-PL", { day: "numeric", month: "short", year: "numeric" });
  function buildICS(time) {
    const pad = n => String(n).padStart(2, "0"), d8 = d => d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
    const stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z", hm = time.replace(":", "") + "00";
    const tx = x => String(x).replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
    const fold = l => { const o = []; while (l.length > 60) { o.push(l.slice(0, 60)); l = " " + l.slice(60); } o.push(l); return o.join("\r\n"); };
    const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//trener-umiejetnosci//PL", "CALSCALE:GREGORIAN", "X-WR-CALNAME:Trener umiejętności"];
    const st = E.parseISO(S.settings.start), url = location.href.split("#")[0];
    L.push("BEGIN:VEVENT", "UID:daily-" + d8(st) + "@trener", "DTSTAMP:" + stamp, "DTSTART:" + d8(st) + "T" + hm, "DURATION:PT30M", "RRULE:FREQ=DAILY;COUNT=1096",
      "SUMMARY:" + tx("Trening umiejętności (20–30 min)"), "DESCRIPTION:" + tx("Otwórz ekran Dziś i zrób proponowaną sesję: " + url + "#/dzis"),
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Trening", "TRIGGER:PT0M", "END:VALARM", "END:VEVENT");
    SK.forEach(s => s.phases.forEach((p, pi) => { const [, b] = phaseDates(pi), e = new Date(b); e.setDate(e.getDate() + 1);
      L.push("BEGIN:VEVENT", `UID:ms-${s.id}-${pi}-${d8(st)}@trener`, "DTSTAMP:" + stamp, "DTSTART;VALUE=DATE:" + d8(b), "DTEND;VALUE=DATE:" + d8(e),
        "SUMMARY:" + tx(`Kamień milowy – ${s.name}, faza ${pi + 1}`), "DESCRIPTION:" + tx(`${p.ms}\n${url}#/s/${s.id}`), "END:VEVENT"); }));
    L.push("END:VCALENDAR"); return L.map(fold).join("\r\n") + "\r\n";
  }
  function phaseDates(pi) { const s = E.parseISO(S.settings.start); const a = new Date(s), b = new Date(s); a.setMonth(a.getMonth() + PM[pi][0]); b.setMonth(b.getMonth() + PM[pi][1]); b.setDate(b.getDate() - 1); return [a, b]; }
  window.App = { buildICS: t => buildICS(t), get state() { return S; }, set state(v) { S = v; }, save, saveNow, toast, esc, skill, sst, logMetric, addSession, render, confPill };

  /* ---------- Motyw ---------- */
  function applyTheme() {
    const t = S.settings.theme === "auto" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : S.settings.theme;
    document.documentElement.dataset.theme = t;
  }

  /* ---------- Nawigacja ---------- */
  function nav() {
    const cur = location.hash.startsWith("#/dziennik/") ? "#/dziennik" : location.hash || "#/dzis";
    const items = [["#/dzis", "Dziś"], ["#/dziennik", "Dziennik"], ...SK.map(s => ["#/s/" + s.id, s.name]), ["#/metodyka", "Metodyka i dowody"], ["#/ustawienia", "Ustawienia i kopia"]];
    $("#side").innerHTML = items.map(([h, n], i) => {
      const s = h.startsWith("#/s/") ? skill(h.slice(4)) : null;
      const p = s ? E.skillProgress(s, sst(s.id)).pct : null;
      const sec = i === 2 ? `<div class="sec">Umiejętności</div>` : i === items.length - 2 ? `<div class="sec">Więcej</div>` : "";
      return `${sec}<a href="${h}" ${cur === h ? 'aria-current="page"' : ""}><span class="navlbl">${esc(n)}</span>${s ? `<span class="bar" title="${p}% kroków"><i style="width:${p}%"></i></span>` : ""}</a>`;
    }).join("");
    $("#mobnav").innerHTML = items.map(([h, n]) => `<a href="${h}" ${cur === h ? 'aria-current="page"' : ""}>${esc(n)}</a>`).join("");
    const a = $('#mobnav a[aria-current="page"]'); if (a) a.scrollIntoView({ inline: "center", block: "nearest" });
  }

  function render() {
    window.onTrainerWeek = null;
    if (S.weekly?.current.start !== E.monday(Date.now())) saveNow();
    applyTheme(); nav();
    const h = location.hash || "#/dzis";
    const m = $("#main");
    window.Trainers && window.Trainers.stopAll && window.Trainers.stopAll();
    if (h.startsWith("#/s/") && skill(h.slice(4))) viewSkill(m, skill(h.slice(4)));
    else if (h === "#/dziennik" || h.startsWith("#/dziennik/")) J.mount(m, h);
    else if (h === "#/metodyka") viewMethod(m);
    else if (h === "#/ustawienia") viewSettings(m);
    else viewToday(m);
    m.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  /* ---------- Dziennik ---------- */
  function addSession(skillId, min, note, ts) {
    S.sessions.push({ id: Date.now() + Math.random(), skill: skillId, min: +min || 0, note: note || "", ts: ts || Date.now() }); save();
  }
  function logMetric(skillId, metricId, value, note, ts) {
    S.logs.push({ id: Date.now() + Math.random(), skill: skillId, metric: metricId, value: +value, note: note || "", ts: ts || Date.now() }); save();
  }

  /* ---------- Wykres ---------- */
  function drawChart(cv, pts, metric) {
    const dpr = window.devicePixelRatio || 1, w = cv.clientWidth || 600, h = cv.clientHeight || 200;
    cv.width = w * dpr; cv.height = h * dpr; const g = cv.getContext("2d"); g.scale(dpr, dpr);
    const cs = getComputedStyle(document.documentElement);
    const fg = cs.getPropertyValue("--fg").trim() || "#1D2B3A", acc = cs.getPropertyValue("--accent").trim() || "#1E7A6E", hi = cs.getPropertyValue("--hi").trim() || "#E8A33D";
    g.clearRect(0, 0, w, h); g.font = "12px system-ui"; g.fillStyle = fg; g.globalAlpha = .7;
    if (pts.length < 1) { g.fillText("Brak pomiarów – dodaj pierwszy wpis w dzienniku.", 12, h / 2); return; }
    const xs = pts.map(p => p.ts), ys = pts.map(p => p.value);
    let x0 = Math.min(...xs), x1 = Math.max(...xs); if (x0 === x1) { x0 -= E.DAY; x1 += E.DAY; }
    let y0 = Math.min(...ys), y1 = Math.max(...ys); if (y0 === y1) { y0 -= 1; y1 += 1; }
    const pad = { l: 44, r: 12, t: 12, b: 24 }, X = t => pad.l + (t - x0) / (x1 - x0) * (w - pad.l - pad.r), Y = v => h - pad.b - (v - y0) / (y1 - y0) * (h - pad.t - pad.b);
    g.globalAlpha = .18; g.strokeStyle = fg;
    for (let i = 0; i <= 4; i++) { const yy = pad.t + i * (h - pad.t - pad.b) / 4; g.beginPath(); g.moveTo(pad.l, yy); g.lineTo(w - pad.r, yy); g.stroke(); }
    g.globalAlpha = .75; g.fillStyle = fg;
    for (let i = 0; i <= 4; i++) { const v = y1 - i * (y1 - y0) / 4; g.fillText((Math.round(v * 10) / 10).toString(), 4, pad.t + i * (h - pad.t - pad.b) / 4 + 4); }
    g.fillText(fmtDate(x0), pad.l, h - 6); const lbl = fmtDate(x1); g.fillText(lbl, w - pad.r - g.measureText(lbl).width, h - 6);
    g.globalAlpha = 1; g.strokeStyle = acc; g.lineWidth = 2.5; g.beginPath();
    pts.forEach((p, i) => { const fn = i ? "lineTo" : "moveTo"; g[fn](X(p.ts), Y(p.value)); }); g.stroke();
    const bestV = metric.better === "lower" ? Math.min(...ys) : Math.max(...ys);
    pts.forEach(p => { g.fillStyle = p.value === bestV ? hi : acc; g.beginPath(); g.arc(X(p.ts), Y(p.value), p.value === bestV ? 6 : 4, 0, 7); g.fill(); });
  }

  /* ---------- Fiszki ---------- */
  function flashcards(el, filter) {
    const now = Date.now();
    const due = E.dueCards(CARDS, S.cards, now, filter);
    // limit nowych: 5 na umiejętność dziennie
    const seenNewToday = {};
    const queue = due.filter(i => { if (S.cards[i]) return true; const k = CARDS[i][0]; seenNewToday[k] = (seenNewToday[k] || 0) + 1; return seenNewToday[k] <= 5; });
    if (!queue.length) { el.innerHTML = `<p class="muted">Brak fiszek do powtórki. Wróć jutro – algorytm FSRS sam zaplanuje kolejne powtórki.</p>`; return; }
    const i = queue[0], c = CARDS[i], st = S.cards[i];
    el.innerHTML = `<div class="row" style="justify-content:space-between"><span class="pill">${esc(skill(c[0]).name)}</span><span class="small muted num">Do powtórki: ${queue.length}</span></div>
      <p style="font-size:18px;font-weight:600;margin:12px 0">${esc(c[1])}</p>
      <div id="ans" hidden><p class="tipbox">${esc(c[2])}</p><div class="row" role="group" aria-label="Oceń, jak dobrze pamiętałeś">
      <button class="btn ghost sm" data-g="1">Nie pamiętam</button><button class="btn ghost sm" data-g="2">Trudne</button><button class="btn sm" data-g="3">Dobrze</button><button class="btn amber sm" data-g="4">Łatwe</button></div>
      <p class="small muted">${st ? `Stabilność pamięci: ${st.S.toFixed(1)} dnia, powtórka nr ${st.reps + 1}` : "Nowa fiszka"}</p></div>
      <button class="btn" id="show">Pokaż odpowiedź</button>`;
    $("#show", el).onclick = () => { $("#ans", el).hidden = false; $("#show", el).remove(); $('[data-g="3"]', el).focus(); };
    $$("[data-g]", el).forEach(b => b.onclick = () => { S.cards[i] = E.review(S.cards[i] || {}, +b.dataset.g, Date.now()); save(); toast(`Następna powtórka za ${S.cards[i].ivl} d.`); flashcards(el, filter); });
  }

  /* ---------- Coach AI (prompt dla dowolnego LLM) ---------- */
  function coachPrompt(focusId) {
    const now = Date.now(), day = E.daysBetween(S.settings.start, now) + 1;
    const lines = SK.filter(s => !focusId || s.id === focusId).map(s => {
      const st = sst(s.id), pr = E.skillProgress(s, st);
      const ph = s.phases[pr.phase];
      const open = ph.steps.filter((_, si) => !st.steps[pr.phase + ":" + si]).slice(0, 3);
      const mins = S.sessions.filter(x => x.skill === s.id && x.ts > now - 14 * E.DAY).reduce((a, x) => a + x.min, 0);
      const met = s.metrics.map(m => { const l = S.logs.filter(x => x.skill === s.id && x.metric === m.id).sort((a, b) => a.ts - b.ts).slice(-4).map(x => x.value); const pl = E.plateau(S.logs.filter(x => x.skill === s.id), m, now).status; return `${m.name}: ${l.length ? l.join(" → ") + " " + m.unit : "brak"} (${pl})`; }).join("; ");
      const notes = S.sessions.filter(x => x.skill === s.id && x.note).slice(-2).map(x => x.note).join(" | ");
      return `- ${s.name}: faza ${pr.phase + 1}/6 „${ph.t}” (${pr.pct}% kroków), ${mins} min w 14 dni. Otwarte kroki: ${open.join("; ")}. Metryki: ${met}.${notes ? " Notatki: " + notes : ""}`;
    });
    return `Jesteś moim trenerem umiejętności. Realizuję 3-letni plan (dzień ${day} z 1096). Stan:\n${lines.join("\n")}\n\nZadanie:\n1. Zaproponuj plan na najbliższy tydzień (dzień po dniu, max 60 min dziennie łącznie, przeplataj umiejętności).\n2. Dla każdej umiejętności z plateau lub przerwą >7 dni: diagnoza i 1 konkretna zmiana bodźca.\n3. Daj 3 wskazówki (tips & tricks) dopasowane do moich otwartych kroków.\nZasady: nie zgaduj – gdy brakuje danych, zapytaj. Przy każdej tezie podaj pewność (wysoka/średnia/niska) i źródło, jeśli istnieje. Odpowiadaj po polsku, zwięźle.`;
  }
  function coachBlock(focusId) {
    return `<div class="card ac"><h3>Coach AI – analiza Twoich danych</h3>
      <p class="small">Aplikacja składa podsumowanie Twoich postępów w prompt dla dowolnego modelu (Claude, ChatGPT, Copilot). Nie wysyła niczego sama – kopiujesz i wklejasz tam, gdzie chcesz.</p>
      <div class="row"><button class="btn" data-coach="${focusId || ""}">Skopiuj prompt dla coacha</button>
      <a class="btn ghost" href="https://claude.ai/new" target="_blank" rel="noopener">Otwórz Claude</a><a class="btn ghost" href="https://chatgpt.com/" target="_blank" rel="noopener">Otwórz ChatGPT</a></div>
      <details class="small" style="margin-top:8px"><summary>Podgląd promptu</summary><pre style="white-space:pre-wrap" data-preview></pre></details></div>`;
  }
  function wireCoach(el) {
    $$("[data-coach]", el).forEach(b => {
      const pre = b.closest(".card").querySelector("[data-preview]"); const txt = coachPrompt(b.dataset.coach || null); pre.textContent = txt;
      b.onclick = async () => { try { await navigator.clipboard.writeText(coachPrompt(b.dataset.coach || null)); toast("Prompt skopiowany do schowka"); } catch (e) { const r = document.createRange(); r.selectNodeContents(pre); getSelection().removeAllRanges(); getSelection().addRange(r); toast("Zaznaczono tekst – skopiuj Ctrl+C"); } };
    });
  }

  /* ---------- Widok: Dziś ---------- */
  function viewToday(m) {
    const now = Date.now(), day = E.daysBetween(S.settings.start, now) + 1, exp = E.expectedPhase(S.settings.start, now);
    const plan = E.focusPlan(SK,S,now,S.weekly.closed);
    const rec = E.recommend(SK, S, now, 3, plan), wk = E.weekMinutes(S.sessions, now), totalWk = Object.values(wk).reduce((a, b) => a + b, 0);
    const due = E.dueCards(CARDS, S.cards, now).length, str = E.streak(S.sessions, now);
    const tips = rec.map(r => { const s = skill(r.id); const ts = s.tips.filter(t => t.p === r.phase || t.p === "all"); return ts.length ? { s, t: ts[(day + r.phase) % ts.length].t } : null; }).filter(Boolean);
    const maxWk = Math.max(30, ...Object.values(wk));
    m.innerHTML = `
      <h1>Dzień ${Math.max(1, day)} z 1096</h1>
      <p class="lead">Kalendarzowo jesteś w fazie ${exp + 1} z 6 (${PM[exp][0]}–${PM[exp][1]} mies.). Start planu: ${fmtDate(E.parseISO(S.settings.start))} – zmienisz go w ustawieniach.</p>
      <div class="grid g4">
        <div class="card"><div class="small muted">Seria dni z treningiem</div><div class="big">${str}</div></div>
        <div class="card"><div class="small muted">Minuty w ostatnich 7 dniach</div><div class="big">${totalWk}</div></div>
        <div class="card"><div class="small muted">Fiszki do powtórki</div><div class="big">${due}</div></div>
        <div class="card"><div class="small muted">Ukończone kroki</div><div class="big">${SK.reduce((a, s) => a + E.skillProgress(s, sst(s.id)).done, 0)}<span class="small muted"> / ${SK.reduce((a, s) => a + E.skillProgress(s, sst(s.id)).total, 0)}</span></div></div>
      </div>
      ${J.overview(S)}
      <h2>Proponowane sesje na dziś</h2>
      <p class="small muted">Wybór adaptacyjny: przerwa od ostatniej sesji, opóźnienie względem kalendarza, wykryte plateau i Twój priorytet. Przeplatanie różnych umiejętności poprawia zapamiętywanie (${srcLinks(["classroom2026"])}).</p>
      <div class="grid g3">${rec.map(r => { const s = skill(r.id), ph = s.phases[r.phase]; return `<div class="card">
        <div class="row" style="justify-content:space-between"><h3>${esc(s.name)}</h3><span class="pill">Faza ${r.phase + 1}</span></div>
        ${plan[s.id] ? J.focus(s.id,plan[s.id],true) : `<p class="small"><b>${esc(ph.t)}</b> – ${esc(ph.drill)}</p>
          <p class="small">Następny krok: ${esc(ph.steps.find((_,i) => !sst(s.id).steps[r.phase + ":" + i]))}</p>`}
        ${r.reasons.length ? `<p class="small muted">Dlaczego: ${esc(r.reasons.join(", "))}</p>` : ""}
        <div class="row"><a class="btn sm" href="#/s/${s.id}">Otwórz plan</a><button class="btn ghost sm" data-quick="${s.id}">Zapisz 20 min</button>
          <a href="${J.link(s.id)}" class="small">Dodaj wpis</a></div></div>`; }).join("") || "<p>Nie ma aktywnych kroków do wykonania.</p>"}</div>
      ${tips.length ? `<h2>Tips &amp; tricks na dziś</h2><div class="grid g3">${tips.map(x => `<div class="tipbox"><b>${esc(x.s.name)}:</b> ${esc(x.t)}</div>`).join("")}</div>` : ""}
      <h2>Fiszki – powtórki w odstępach</h2>
      <div class="grid g2"><div class="card" id="fc"></div>${coachBlock()}</div>
      <h2>Wszystkie umiejętności</h2>
      <div class="grid g3">${SK.map(s => { const p = E.skillProgress(s, sst(s.id)); const mins = wk[s.id] || 0; return `<a class="card" href="#/s/${s.id}" style="text-decoration:none;color:inherit;display:flex;gap:14px;align-items:center">
        <div class="ring sm" style="--p:${p.pct}"><span class="num">${p.pct}%</span></div>
        <div style="min-width:0"><h3>${esc(s.name)}</h3><div class="small muted">Faza ${p.phase + 1}: ${esc(s.phases[p.phase].t)}</div>
        <div class="small num" style="margin-top:6px">${mins} min / 7 dni</div><div class="bar" style="width:100%;margin-top:4px"><i style="width:${Math.min(100, mins / maxWk * 100)}%"></i></div></div></a>`; }).join("")}</div>
      <footer class="foot">Dane zapisują się tylko w tej przeglądarce. Zrób kopię w Ustawieniach, żeby przenieść postępy na inne urządzenie.</footer>`;
    flashcards($("#fc", m));
    wireCoach(m);
    $$("[data-quick]", m).forEach(b => b.onclick = () => { addSession(b.dataset.quick, 20, "Szybki wpis z ekranu Dziś"); toast("Zapisano 20 min"); render(); });
  }

  /* ---------- Widok: Umiejętność ---------- */
  function videoCard(v) {
    return `<div class="vid"><button class="thumb" data-yt="${esc(v.id)}" aria-label="Odtwórz: ${esc(v.title)}"><img loading="lazy" alt="" src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg"></button>
      <div class="meta"><b>${esc(v.title)}</b><span class="muted">${esc(v.ch || "")}${v.len ? " · " + esc(v.len) : ""}</span> · <a href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">YouTube</a></div></div>`;
  }
  function viewSkill(m, s) {
    const st = sst(s.id), pr = E.skillProgress(s, st), imgs = (MEDIA.images || {})[s.id] || [];
    const item = E.focusPlan([s],S,Date.now(),S.weekly.closed)[s.id];
    const learned = S.entries.filter(x => x.skill === s.id && x.learn).reverse().sort((a,b) => b.ts - a.ts)[0];
    const img = imgs[0];
    m.innerHTML = `
      <div class="hero">
        <div class="card fromto">
          <h1>${esc(s.name)}</h1>
          <div><div class="lbl">${learned ? "Ostatnio w dzienniku" : "Na starcie"}</div><div class="blocknote">${esc(learned?.learn || s.now)}</div></div>
          <div><div class="lbl">Cel na 36 miesięcy</div><div><b>${esc(s.goal)}</b></div></div>
          <div class="row"><div class="ring" style="--p:${pr.pct}"><span class="num">${pr.pct}%</span></div>
            <div><div class="small muted">Bieżąca faza</div><b>${pr.phase + 1}. ${esc(s.phases[pr.phase].t)}</b><div class="small muted num">${pr.done} z ${pr.total} kroków</div></div></div>
        </div>
        <figure>${img ? `<img src="${esc(img.file)}" alt="Zdjęcie poglądowe: ${esc(s.name)}"><figcaption>Fot. ${esc(img.artist)} · ${esc(img.lic)} · <a href="${esc(img.page)}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption>` : `<div style="padding:20px" class="muted">Zdjęcie poglądowe niedostępne.</div>`}</figure>
      </div>
      <div class="tabs" role="toolbar" aria-label="Sekcje" style="margin:14px 0">${["Jak uczyli się najszybsi", "Mapa 3 lat", "Trenażer", "Dziennik postępów", "Fiszki", "Źródła"].map((t, i) => `<button aria-pressed="false" data-jump="sec${i}">${t}</button>`).join("")}</div>

      <div id="skillfocus">${J.focus(s.id,item)}</div>
      <a class="btn" href="${J.link(s.id)}">Dodaj wpis do dziennika</a>
      <h2 id="sec0">Jak uczyli się najszybsi</h2>
      <div class="grid g3">${s.fast.map(f => `<div class="card"><div class="row" style="justify-content:space-between;align-items:flex-start"><h3 style="flex:1">${esc(f.who)}</h3>${confPill(f.conf)}</div>
        <p class="small">${esc(f.how)}</p><p class="small"><b>Wniosek dla Ciebie:</b> ${esc(f.lesson)}</p>${f.src.length ? `<p class="small muted">Źródło: ${srcLinks(f.src)}</p>` : `<p class="small muted">Źródło: praktyka środowiska – brak badań kontrolowanych.</p>`}</div>`).join("")}</div>
      <div class="card" style="margin-top:14px"><h3>Zasady treningu</h3><ul>${s.principles.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
        <p class="small muted"><b>Pułapki:</b> ${esc(s.pitfalls.join(" · "))}</p></div>

      <h2 id="sec1">Mapa 3 lat</h2>
      <div class="phases">${s.phases.map((p, pi) => {
        const [a, b] = phaseDates(pi), done = p.steps.every((_, si) => st.steps[pi + ":" + si]);
        const vids = (MEDIA.videos || {})[s.id + ":" + pi] || [];
        const tips = s.tips.filter(t => t.p === pi);
        return `<details class="phase ${pi === pr.phase ? "cur" : ""} ${done ? "done" : ""}" ${pi === pr.phase ? "open" : ""}>
          <summary><span class="idx">${done ? "✓" : pi + 1}</span><span><b>${esc(p.t)}</b><br><span class="small muted">Mies. ${PM[pi][0]}–${PM[pi][1]} · ${fmtDate(a)} – ${fmtDate(b)}</span></span>
          <span class="small num muted">${p.steps.filter((_, si) => st.steps[pi + ":" + si]).length}/${p.steps.length}</span></summary>
          <div class="body">
            <dl class="kv"><dt>Cel fazy</dt><dd>${esc(p.goal)}</dd><dt>Trening</dt><dd>${esc(p.drill)}</dd><dt>Kamień milowy</dt><dd><b>${esc(p.ms)}</b></dd></dl>
            <ul class="steps">${p.steps.map((x, si) => `<li class="steprow ${item?.step.key === pi + ":" + si ? "prioritystep" : ""}"><label><input type="checkbox" data-step="${pi}:${si}" ${st.steps[pi + ":" + si] ? "checked" : ""}><span>${esc(x)}</span></label><a class="small" href="${J.link(s.id,pi + ":" + si)}">Oceń krok</a></li>`).join("")}</ul>
            ${tips.map(t => `<div class="tipbox small"><b>Tip:</b> ${esc(t.t)}</div>`).join("")}
            ${vids.length ? `<div><h3>Krótkie filmy do tej fazy</h3><div class="vids">${vids.map(videoCard).join("")}</div><p class="small muted">Filmy dobrane automatycznie i zweryfikowane (YouTube oEmbed, ${esc(MEDIA.generated || "")}). Odtwarzane w trybie bez plików cookie.</p></div>` : ""}
          </div></details>`;
      }).join("")}</div>
      <div class="tipbox" style="margin-top:12px"><b>Zawsze:</b> ${esc((s.tips.find(t => t.p === "all") || {}).t || "")}</div>

      <h2 id="sec2">Trenażer</h2>
      <div class="card" id="trainer"></div>

      <h2 id="sec3">Dziennik postępów</h2>
      <p><a href="${J.link(s.id)}">Oceń konkretny krok i dostosuj plan</a>. Tutaj zapiszesz czas i wyniki do przeglądu tygodnia.</p>
      <div class="grid g2">
        <div class="card"><h3>Nowy wpis</h3>
          <form class="form" id="logf">
            <div class="field"><label for="ld">Data</label><input type="date" id="ld" value="${E.iso(Date.now())}" max="${E.iso(Date.now())}" required></div>
            <div class="field"><label for="lm">Minuty treningu</label><input type="number" id="lm" min="0" max="600" value="20"></div>
            <div class="field"><label for="lk">Metryka</label><select id="lk"><option value="">— bez pomiaru —</option>${s.metrics.map(x => `<option value="${x.id}">${esc(x.name)} (${esc(x.unit)})</option>`).join("")}</select></div>
            <div class="field"><label for="lv">Wartość</label><input type="number" id="lv" step="any"></div>
            <div class="field" style="grid-column:1/-1"><label for="ln">Notatka (co działało, co zmienić)</label><textarea id="ln"></textarea></div>
            <div><button class="btn" type="submit">Zapisz wpis</button></div>
          </form></div>
        <div class="card"><div class="row" style="justify-content:space-between"><h3>Trend</h3><select id="chm" aria-label="Wybierz metrykę" style="width:auto">${s.metrics.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join("")}</select></div>
          <canvas class="chart" id="chart" role="img" aria-label="Wykres postępów"></canvas><p class="small" id="plat"></p></div>
      </div>
      <div class="card" style="margin-top:14px"><h3>Ostatnie wpisy</h3><div id="hist"></div></div>
      <div class="card" style="margin-top:14px"><div class="form">
        <div class="field"><label for="prio">Priorytet w harmonogramie</label><select id="prio"><option value="1">Niski</option><option value="2">Normalny</option><option value="3">Wysoki</option></select></div>
        <div class="field"><label><input type="checkbox" id="paused" ${st.paused ? "checked" : ""}> Wstrzymaj tę umiejętność</label></div></div></div>

      <h2 id="sec4">Fiszki: ${esc(s.name)}</h2>
      <div class="grid g2"><div class="card" id="fc"></div>${coachBlock(s.id)}</div>

      <h2 id="sec5">Źródła</h2>
      <ul class="small">${s.sources.map(k => `<li><a href="${SRC[k].u}" target="_blank" rel="noopener">${esc(SRC[k].t)}</a></li>`).join("")}</ul>
      <p class="small muted">Pewność tez oznaczona przy każdej karcie. Szczegóły metody w zakładce <a href="#/metodyka">Metodyka i dowody</a>.</p>`;

    $$("[data-step]", m).forEach(cb => cb.onchange = () => {
      E.updateEntry(S,{ id: Date.now() + Math.random(), skill:s.id, ts:new Date().setHours(12,0,0,0), step:cb.dataset.step,
        level:cb.checked ? "done" : "practice", learn:"", block:"" });
      saveNow();
      const updated = E.focusPlan([s],S,Date.now(),S.weekly.closed)[s.id];
      $("#skillfocus",m).innerHTML = J.focus(s.id,updated);
      $$("[data-step]",m).forEach(el => el.closest("li").classList.toggle("prioritystep",updated?.step.key === el.dataset.step));
      const progress = E.skillProgress(s,st);
      $(".hero .ring",m).style.setProperty("--p",progress.pct);
      $(".hero .ring span",m).textContent = progress.pct + "%";
      $(".hero .ring + div b",m).textContent = (progress.phase + 1) + ". " + s.phases[progress.phase].t;
      $(".hero .ring + div .num",m).textContent = progress.done + " z " + progress.total + " kroków";
      const [pi] = cb.dataset.step.split(":").map(Number);
      if (cb.checked && s.phases[pi].steps.every((_, si) => st.steps[pi + ":" + si])) toast(`Faza ${pi + 1} ukończona – kamień milowy: ${s.phases[pi].ms}`);
      const ph = cb.closest(".phase"); const done = s.phases[pi].steps.filter((_, si) => st.steps[pi + ":" + si]).length;
      ph.querySelector("summary .num").textContent = `${done}/${s.phases[pi].steps.length}`; nav();
    });
    $$("[data-yt]", m).forEach(b => b.onclick = () => { const f = document.createElement("iframe"); f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.title = b.getAttribute("aria-label"); b.replaceWith(f); });
    $$("[data-jump]", m).forEach(b => b.onclick = () => $("#" + b.dataset.jump, m).scrollIntoView({ behavior: "smooth" }));
    const prio = $("#prio", m); prio.value = st.priority || 2; prio.onchange = () => { st.priority = +prio.value; save(); };
    $("#paused", m).onchange = e => {
      st.paused = e.target.checked; save();
      $("#skillfocus",m).innerHTML = J.focus(s.id,E.focusPlan([s],S,Date.now(),S.weekly.closed)[s.id]);
    };
    const refresh = () => {
      const mid = $("#chm", m).value, met = s.metrics.find(x => x.id === mid);
      const pts = S.logs.filter(l => l.skill === s.id && l.metric === mid).sort((a, b) => a.ts - b.ts);
      drawChart($("#chart", m), pts, met);
      const pl = E.plateau(S.logs.filter(l => l.skill === s.id), met, Date.now());
      const msg = { "za-malo": `Za mało danych na ocenę trendu (${pl.n || 0}/5 pomiarów w ≥ 3 tygodnie). Nie zgaduję.`, plateau: "Plateau: brak nowego rekordu od 3 tygodni i płaski trend. Zmień bodziec – nowy wariant ćwiczenia, inna pora, krótka przerwa.", postep: "Trend rosnący – kontynuuj obecny plan.", stabilnie: "Trend stabilny – rozważ trudniejsze ćwiczenie." }[pl.status];
      $("#plat", m).innerHTML = `<span class="${pl.status === "plateau" ? "bad" : pl.status === "postep" ? "ok" : "muted"}">${esc(msg)}</span>`;
      const rows = [...S.sessions.filter(x => x.skill === s.id).map(x => ({ ...x, k: "s" })), ...S.logs.filter(x => x.skill === s.id).map(x => ({ ...x, k: "l" }))].sort((a, b) => b.ts - a.ts).slice(0, 12);
      $("#hist", m).innerHTML = rows.length ? `<table class="t"><thead><tr><th>Data</th><th>Wpis</th><th>Notatka</th><th></th></tr></thead><tbody>${rows.map(r => `<tr><td class="num">${fmtDate(r.ts)}</td><td class="num">${r.k === "s" ? `${r.min} min` : `${esc((s.metrics.find(x => x.id === r.metric) || {}).name || r.metric)}: <b>${r.value}</b>`}</td><td>${esc(r.note)}</td><td>${r.entryId != null ? `<a class="small" href="${J.link(s.id)}">Dziennik</a>` : `<button class="btn ghost sm" data-del="${r.k}:${r.id}" aria-label="Usuń wpis">Usuń</button>`}</td></tr>`).join("")}</tbody></table>` : `<p class="muted small">Brak wpisów.</p>`;
      $$("[data-del]", m).forEach(b => b.onclick = () => { const [k, id] = b.dataset.del.split(":"); const arr = k === "s" ? S.sessions : S.logs; const i = arr.findIndex(x => String(x.id) === id); if (i >= 0) arr.splice(i, 1); save(); refresh(); });
    };
    $("#chm", m).onchange = refresh;
    $("#logf", m).onsubmit = e => {
      e.preventDefault();
      const ts = Math.min(Date.now(),E.parseISO($("#ld",m).value).setHours(12));
      const min = +$("#lm", m).value, mk = $("#lk", m).value, v = $("#lv", m).value, note = $("#ln", m).value.trim();
      if (!!mk !== (v !== "")) return toast("Podaj metrykę i wartość razem.");
      if (!min && !mk && !note) return toast("Uzupełnij wpis.");
      if (min > 0 || note) addSession(s.id, min, note, ts);
      if (mk && v !== "") { logMetric(s.id, mk, v, note, ts); $("#chm", m).value = mk; }
      $("#ln", m).value = ""; $("#lv", m).value = ""; toast("Zapisano wpis"); refresh(); nav();
    };
    refresh();
    flashcards($("#fc", m), s.id);
    wireCoach(m);
    if (window.Trainers) window.Trainers.mount(s.trainer, $("#trainer", m), s);
  }

  /* ---------- Widok: Metodyka ---------- */
  function viewMethod(m) {
    m.innerHTML = `<h1>Metodyka i dowody</h1>
      <p class="lead">Plan łączy badania nad uczeniem się z praktyką najszybciej uczących się ludzi. Każda teza ma oznaczoną pewność i źródło. Tam, gdzie dowodów brak, piszę to wprost.</p>
      <div class="grid g3">
        <div class="card">${confPill("W")}<p class="small">Metaanaliza, duże badanie lub dokument źródłowy (np. tekst książki, oficjalne wyniki).</p></div>
        <div class="card">${confPill("S")}<p class="small">Pojedyncze badania, małe próby, wywiady z mistrzami lub spójna praktyka ekspertów.</p></div>
        <div class="card">${confPill("N")}<p class="small">Anegdota, opinia praktyka lub przeniesienie wyników z innej dziedziny.</p></div>
      </div>
      <h2>Co wiemy o szybkiej nauce</h2>
      <div class="grid g2">
        <div class="card"><div class="row" style="justify-content:space-between"><h3>Praktyka rozłożona w czasie</h3>${confPill("W")}</div><p class="small">Te same godziny rozłożone na wiele krótkich sesji dają trwalsze efekty niż jedna długa. Rozłożone przywoływanie z pamięci: g = 0,74.</p><p class="small muted">${srcLinks(["cepeda2006", "latimier2021", "carpenter2022"])}</p></div>
        <div class="card"><div class="row" style="justify-content:space-between"><h3>Testowanie i przeplatanie</h3>${confPill("W")}</div><p class="small">W realnych klasach: testowanie g = 0,37, odstępy g = 0,20, przeplatanie g = 0,40. Dlatego aplikacja ma fiszki i miesza umiejętności w planie dnia.</p><p class="small muted">${srcLinks(["classroom2026"])}</p></div>
        <div class="card"><div class="row" style="justify-content:space-between"><h3>Praktyka celowa – ważna, ale nie wszystko</h3>${confPill("W")}</div><p class="small">Wyjaśnia 26% różnic w grach, 21% w muzyce, 18% w sporcie i poniżej 1% w zawodach. U elity sportowej tylko 1%. Wniosek: liczy się jakość i informacja zwrotna, a oczekiwania warto ustawiać realnie.</p><p class="small muted">${srcLinks(["macnamara2014", "macnamara2016"])}</p></div>
        <div class="card"><div class="row" style="justify-content:space-between"><h3>Mózg dorosłego się zmienia</h3>${confPill("W")}</div><p class="small">3 miesiące nauki żonglowania zwiększyły istotę szarą w obszarach ruchu wzrokowego; po przerwie część zmian zanikła.</p><p class="small muted">${srcLinks(["draganski2004"])}</p></div>
      </div>
      <h2>Jak dziennik zmienia plan</h2>
      <p>Ostatnia ocena danego kroku decyduje, czy jest zamknięty. Trudności mają pierwszeństwo przed utrwalaniem. Po ponownym zgłoszeniu trudności sesje są krótsze. Wstrzymane umiejętności nie trafiają do rekomendacji. Dwa pierwsze miejsca mogą zająć powtórki, jeśli nie były dziś ćwiczone.</p>
      <p>Przy zapisie przeliczam bieżący i ostatni pełny tydzień od poniedziałku. Gorsza średnia z co najmniej dwóch dni pomiarowych w każdym tygodniu lub zastój kierują do ponownego pomiaru. To reguła pomocnicza, nie diagnoza. Notatki nie są analizowane przez AI.</p>
      <h2>Techniki AI w aplikacji</h2>
      <div class="grid g2">
        <div class="card"><h3>FSRS-4 – powtórki w odstępach</h3><p class="small">Model pamięci DSR (trudność, stabilność, przywoływalność) z domyślnymi wagami FSRS-4, wytrenowanymi przez autorów algorytmu na dużych zbiorach powtórek. Wyznacza powtórkę, gdy szansa przypomnienia spada do 90%. Wagi nie są dopasowywane do Ciebie – to uczciwe ograniczenie.</p></div>
        <div class="card"><h3>Adaptacyjny harmonogram</h3><p class="small">Wynik = priorytet × (1 + dni przerwy/3) × (1 + 0,5 × opóźnienie fazy) × 1,3 przy plateau. Najwyżej ocenione 3 umiejętności trafiają na dziś. To heurystyka oparta na badaniach o przeplataniu i odstępach – nie model uczony na danych.</p></div>
        <div class="card"><h3>Wykrywanie plateau</h3><p class="small">Regresja liniowa na 8 ostatnich pomiarach + porównanie rekordu z ostatnich 21 dni. Poniżej 5 pomiarów aplikacja nie ocenia trendu.</p></div>
        <div class="card"><h3>Kalibracja (wynik Briera)</h3><p class="small">W zakładce Wykrywanie kłamstw mierzysz nie tylko trafność, ale też dopasowanie pewności do trafności – tak ocenia się prognostów.</p></div>
        <div class="card"><h3>Coach LLM</h3><p class="small">Prompt z Twoimi danymi dla dowolnego modelu językowego. Prompt wymaga od modelu oznaczania pewności i niezgadywania. Aplikacja nie wysyła danych sama.</p></div>
        <div class="card"><h3>Weryfikacja materiałów</h3><p class="small">Filmy wybrane skryptem: wyszukiwanie, filtr trafności, długości i popularności, potem weryfikacja oEmbed. Zdjęcia tylko z wolnymi licencjami z Wikimedia Commons, z podpisem autora.</p></div>
      </div>
      <h2>Ograniczenia</h2>
      <ul class="small"><li>Cele 3-letnie to ambitne, ale realistyczne szacunki (pewność średnia/niska). Tempo dorosłych bywa wolniejsze niż w historiach mistrzów, którzy zaczynali jako dzieci.</li>
      <li>Dla części technik (np. konkretne metody Vossa, wiele trików żonglerskich) nie ma badań kontrolowanych – oznaczam je jako niską pewność.</li>
      <li>Treści o wychowaniu i psychologii nie zastępują konsultacji ze specjalistą.</li>
      <li>Dane postępów są tylko w tej przeglądarce – rób kopię w Ustawieniach.</li></ul>
      <h2>Wszystkie źródła</h2>
      <ol class="small">${Object.values(SRC).map(x => `<li><a href="${x.u}" target="_blank" rel="noopener">${esc(x.t)}</a></li>`).join("")}</ol>`;
  }

  /* ---------- Widok: Ustawienia ---------- */
  function viewSettings(m) {
    m.innerHTML = `<h1>Ustawienia i kopia danych</h1>
      <div class="grid g2">
        <div class="card"><h3>Plan</h3><div class="form">
          <div class="field"><label for="st">Data startu planu</label><input type="date" id="st" value="${esc(S.settings.start)}"></div>
          <div class="field"><label for="cb">Data urodzenia dziecka (opcjonalnie)</label><input type="date" id="cb" value="${esc(S.settings.childBirth)}"></div>
          <div class="field"><label for="th">Motyw</label><select id="th"><option value="auto">Systemowy</option><option value="light">Jasny</option><option value="dark">Ciemny</option></select></div>
        </div><p class="small muted" id="childinfo"></p></div>
        <div class="card"><h3>Kalendarz</h3><p class="small">Plik .ics dla Kalendarza Apple, Google lub Outlook: codzienne przypomnienie o treningu oraz kamienie milowe wszystkich faz (72 terminy).</p>
          <div class="form"><label>Godzina przypomnienia <input type="time" id="icsT" value="${esc(S.settings.icsTime || "19:30")}"></label></div>
          <div class="row"><button class="btn" id="ics">Pobierz kalendarz .ics</button></div></div>
        <div class="card"><h3>Kopia zapasowa</h3><p class="small">Postępy są zapisane lokalnie (localStorage). Eksportuj plik JSON i zaimportuj go na innym urządzeniu.</p>
          <div class="row"><button class="btn" id="exp">Eksportuj JSON</button><label class="btn ghost" style="margin:0">Importuj JSON<input type="file" id="imp" accept="application/json" hidden></label></div>
          <p class="small muted">Ostatni eksport: ${S.settings.lastExport ? fmtDate(S.settings.lastExport) : "nigdy"}</p></div>
        <div class="card"><h3>Statystyki</h3><p class="small num">Sesje: ${S.sessions.length} · Pomiary: ${S.logs.length} · Fiszki poznane: ${Object.keys(S.cards).length}/${CARDS.length} · Wpisy dziennika: ${S.entries.length} · Historie: ${S.journal.length}</p>
          <button class="btn ghost" id="reset">Wyczyść wszystkie dane</button></div>
      </div>`;
    $("#th", m).value = S.settings.theme;
    const ci = () => { const b = S.settings.childBirth; if (!b) { $("#childinfo", m).textContent = "Bez daty urodzenia zakładam ok. 1,5–2 lata na starcie (z wcześniejszych rozmów)."; return; } const mo = Math.floor(E.monthsSince(b, Date.now())); $("#childinfo", m).textContent = `Dziecko ma teraz ok. ${Math.floor(mo / 12)} l. ${mo % 12} mies. – fazy w zakładce Wychowanie są opisane wiekiem.`; };
    ci();
    $("#st", m).onchange = e => { if (e.target.value) { S.settings.start = e.target.value; saveNow(); toast("Zapisano datę startu"); } };
    $("#cb", m).onchange = e => { S.settings.childBirth = e.target.value; saveNow(); ci(); };
    $("#th", m).onchange = e => { S.settings.theme = e.target.value; saveNow(); applyTheme(); };
    $("#ics", m).onclick = () => { const t = $("#icsT", m).value || "19:30"; S.settings.icsTime = t; saveNow();
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([buildICS(t)], { type: "text/calendar" })); a.download = "trener-umiejetnosci.ics"; a.click(); toast("Pobrano kalendarz – otwórz plik, aby dodać do kalendarza"); };
    $("#exp", m).onclick = () => { S.settings.lastExport = Date.now(); saveNow(); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" })); a.download = `trener-postepy-${E.iso(Date.now())}.json`; a.click(); toast("Pobrano kopię"); };
    $("#imp", m).onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      const original = S;
      try {
        const d = JSON.parse(await f.text());
        if (!d || typeof d !== "object" || !d.settings) throw 0;
        const candidate = E.migrate(d);
        if (candidate.entries.some(x => !skill(x.skill) || !E.stepsOf(skill(x.skill)).some(step => step.key === x.step))) throw 0;
        S = candidate; saveNow(); toast("Zaimportowano dane"); render();
      } catch (x) { S = original; toast("Nie udało się zaimportować danych"); }
    };
    $("#reset", m).onclick = () => { if (confirm("Usunąć wszystkie postępy z tej przeglądarki?")) { S = E.defaultState(); saveNow(); render(); toast("Wyczyszczono"); } };
  }

  /* ---------- Start ---------- */
  window.addEventListener("hashchange", render);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);
  $("#themeBtn").onclick = () => { S.settings.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; saveNow(); applyTheme(); if ((location.hash || "").startsWith("#/s/")) render(); };
  S.entries = S.entries.filter(x => skill(x.skill) && E.stepsOf(skill(x.skill)).some(y => y.key === x.step));
  const wasClosed = S.weekly?.current;
  saveNow();
  window.WeeklySync?.start(S.weekly.current, wasClosed);
  let lastDay = E.iso(Date.now());
  function tick() {
    if (document.hidden || E.iso(Date.now()) === lastDay || localStorage.getItem(E.STORE_KEY) !== previousRaw) return;
    lastDay = E.iso(Date.now());
    const changed = E.monday(Date.now()) !== S.weekly.current.start;
    saveNow();
    if (location.hash.startsWith("#/dziennik")) window.onTrainerWeek?.(changed);
    else if (!location.hash || location.hash === "#/dzis") render();
    else {
      const ld = $("#ld");
      if (ld) { if (ld.value === ld.max) ld.value = lastDay; ld.max = lastDay; }
      if (changed) toast("Nowy przegląd jest gotowy. Otwórz ponownie dziennik.");
    }
  }
  window.addEventListener("pageshow",tick);
  document.addEventListener("visibilitychange",tick);
  setInterval(tick,60000);
  render();
})();
