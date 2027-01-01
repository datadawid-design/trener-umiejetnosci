/* Dziennik kroków i raport tygodniowy. Bez połączeń sieciowych. */
(function () {
  "use strict";
  const E = window.Engine, skills = window.SKILLS;
  const app = () => window.App, esc = x => app().esc(x);
  const date = ts => new Date(ts).toLocaleDateString("pl-PL", { day: "numeric", month: "short", year: "numeric" });
  const number = n => n == null ? "brak" : n.toLocaleString("pl-PL", { maximumFractionDigits: 3 });
  const labels = { hard: "Mam trudność", practice: "Utrwalam", done: "Opanowane" };
  const drills = {
    zonglowanie: "Nagraj jedną serię z przodu. Porównaj wysokość rzutów z obu rąk.",
    negocjacje: "Odegraj tę samą rozmowę dwa razy. Za drugim razem zamień argument na pytanie otwarte.",
    schematy: "Rozpisz jeden przykład krok po kroku. Zakryj rozwiązanie i odtwórz je z pamięci.",
    iluzja: "Nagraj sam ruch w zwolnionym tempie z perspektywy widza. Sprawdź, w którym momencie widać sekret.",
    storytelling: "Nagraj opowieść, a potem opowiedz ją ponownie bez jednego zbędnego wątku. Porównaj puenty.",
    klamstwa: "Oddziel fakty od interpretacji. Zapisz alternatywne wyjaśnienie i pytanie, które pozwoli je sprawdzić.",
    gry: "Wróć do jednej decyzji w partii. Porównaj dwa możliwe ruchy i odpowiedź przeciwnika.",
    liczenie: "Rozwiąż trzy podobne przykłady bez stopera. Sprawdź każdy wynik, zanim przyspieszysz.",
    rodzicielstwo: "Wybierz jedną codzienną sytuację. Zapisz swoją reakcję i jeden łagodniejszy wariant na następną okazję.",
    pies: "Zacznij w spokojnym miejscu. Nagradzaj małe sukcesy, a przy rozproszeniu zwiększ dystans od bodźca.",
    ai: "Ustal jedno kryterium sukcesu. Porównaj dwie wersje rozwiązania na tych samych trzech przykładach.",
    psychologia: "Opisz konkretną sytuację. Oddziel obserwację od interpretacji i sprawdź, co ją potwierdza."
  };
  const link = (id, key) => "#/dziennik/" + id + (key ? "/" + key : "");
  function focus(id, item, compact = false) {
    if (!item) return "";
    return `<div class="focusbox"><b>${esc(item.reason)} · krok ${item.step.key.split(":").map(n => +n + 1).join(".")}</b>
      <div>${esc(item.step.text)}</div>
      ${item.problem?.block ? `<div class="blocknote">Twoja trudność: ${esc(item.problem.block)}</div>` : ""}
      <p>${esc(item.action)}</p>${compact ? "" : `<p>${esc(drills[id])}</p>`}
      <a href="${link(id,item.step.key)}">Oceń ponownie</a></div>`;
  }
  function overview(state) {
    const r = state.weekly.closed;
    return `<div class="weekline"><div><b>Ostatni tydzień</b> · ${date(r.start)} – ${date(E.shift(r.end,-1))}
      <div class="small">${r.days ? `${r.minutes} min · pomiary: ${r.measures} · opanowane kroki: ${r.results.filter(x => x.level === "done").length}` :
        "Brak danych do porównania. To nie oznacza regresu."}</div></div><a class="btn ghost" href="#/dziennik">Dziennik i przegląd</a></div>`;
  }
  function reportHTML(r, current) {
    const delta = r.minutes - r.previousMinutes;
    const rows = r.metrics.map(x => {
      const s = app().skill(x.skill), m = s.metrics.find(y => y.id === x.metric);
      const verdict = x.direction == null ? "Za mało danych" : ["Słabiej", "Bez zmiany", "Lepiej"][x.direction + 1];
      return `<li><b>${esc(s.name)}</b> · ${esc(m.name)}<br>${number(x.before)} → ${number(x.value)} ${esc(m.unit === "liczba" ? "" : m.unit)} · ${verdict}${x.flat ? " · zastój" : ""}</li>`;
    });
    return `<div class="weekrange">${current ? "W trakcie" : "Zamknięty tydzień"} · ${date(r.start)} – ${date(E.shift(r.end, -1))}</div>
      ${!r.days ? `<p>Brak wpisów, sesji i pomiarów. Nie zmieniam planu na podstawie samej przerwy.</p>` : `
      <div class="weeknums"><div>Minuty<strong>${r.minutes}</strong></div><div>Sesje<strong>${r.sessions}</strong></div>
      <div>Pomiary<strong>${r.measures}</strong></div><div>Opanowane kroki<strong>${r.results.filter(x => x.level === "done").length}</strong></div></div>
      <p class="small">Czas względem poprzedniego tygodnia: ${delta > 0 ? "+" : ""}${number(delta)} min. Sam czas nie przesądza o postępie.</p>
      ${rows.length ? `<ul class="reviewrows">${rows.join("")}</ul>` : "<p>Brak pomiarów do porównania.</p>"}
      ${r.results.length ? `<h3>Ostatnia ocena każdego kroku</h3><ul class="reviewrows">${r.results.map(x => {
        const s = app().skill(x.skill);
        return `<li><b>${esc(labels[x.level])}</b> · ${esc(s.name)}: ${esc(E.stepsOf(s).find(y => y.key === x.step)?.text)}</li>`;
      }).join("")}</ul>` : ""}`}
      <p class="muted small">Porównuję średnie z dwóch kolejnych tygodni, jeśli w każdym masz pomiary z co najmniej dwóch różnych dni. Oceny kroków pochodzą od Ciebie.</p>`;
  }
  function mount(m, route) {
    const A = app(), S = A.state, now = Date.now();
    const plan = E.focusPlan(skills, S, now, S.weekly.closed);
    const [, , initial, key] = route.split("/");
    const selected = A.skill(initial) || skills.find(s => plan[s.id]) || skills[0];
    const opt = skills.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("");
    const ordered = Object.entries(plan);
    m.innerHTML = `<div class="notebook">
      <h1>Dziennik nauki</h1>
      <p class="lead">Wybierz krok i oceń, jak Ci idzie. Ocena zmienia plan od razu, a notatki zostają dla Ciebie.</p>
      <div class="bookgrid"><form id="entry" class="card">
        <h2 id="entrytitle">Nowy wpis</h2>
        <div class="bookmeta"><label>Umiejętność<select id="skillpick">${opt}</select></label>
        <label>Data<input id="entrydate" type="date" required min="2000-01-01" max="${E.iso(now)}" value="${E.iso(now)}"></label></div>
        <label>Krok planu<select id="steppick" required></select></label><div class="steptext" id="steptext"></div>
        <div class="small" id="lastlevel" hidden></div>
        <fieldset><legend>Jak Ci idzie?</legend><div class="levels">${Object.entries(labels).map(([v,t]) => `<label><input type="radio" name="level" value="${v}" required><span>${t}</span></label>`).join("")}</div></fieldset>
        <label>Czego się nauczyłem?<textarea id="learn" maxlength="1500" placeholder="Co potrafisz już zrobić samodzielnie?"></textarea></label>
        <label>Co sprawia mi trudność?<textarea id="block" maxlength="1500" placeholder="W którym momencie pojawia się problem?"></textarea></label>
        <details id="numbers"><summary>Dodaj czas lub wynik (opcjonalnie)</summary>
          <label>Co mierzę?<select id="entrymetric"></select></label>
          <div class="bookmeta"><label>Wynik<input type="number" step="any" id="entryvalue" disabled></label>
          <label>Minuty<input type="number" id="entrymin" min="0" max="600" step="1"></label></div>
          <div class="small muted">Pomiń, jeśli ten trening jest już zapisany w trenażerze.</div>
        </details>
        <div class="row"><button class="btn" id="submitentry">Zapisz i zaktualizuj plan</button><button type="button" id="cancelentry" hidden>Anuluj</button></div>
        <div class="small muted">„Opanowane” zaznacza krok na mapie. Pozostałe oceny otwierają go do powtórki. <a id="measure">Zobacz plan umiejętności</a>.</div>
      </form>
      <section class="card weekpanel"><h2>Przegląd tygodnia</h2>
        <div class="weeknav"><button class="btn ghost" id="older" aria-label="Poprzedni tydzień">←</button><button class="btn ghost" id="current">Ten tydzień</button><button class="btn ghost" id="newer" aria-label="Następny tydzień">→</button></div>
        <div id="review" aria-live="polite"></div>
        <div class="small muted">Tydzień trwa od poniedziałku do niedzieli. Kolejny przegląd: <span id="nextdate">${date(S.weekly.current.end)}</span>. Po przerwie raporty uzupełnią się przy otwarciu.</div>
        <p class="small" id="syncinfo"></p>
        <a class="small" id="weeklyics" download="przeglad-tygodnia.ics">Dodaj poniedziałkowe przypomnienie do kalendarza</a>
      </section></div>
      <h2>Co teraz ćwiczyć</h2>
      ${ordered.length ? `<div class="grid g2">${ordered.map(([id,item]) => `<article class="card"><h3><a href="#/s/${id}">${esc(A.skill(id).name)}</a></h3>${focus(id,item)}
        ${item.issues.slice(1).map(x => `<p class="small">W kolejce: <a href="${link(id,x.step)}">${esc(E.stepsOf(A.skill(id)).find(y => y.key === x.step).text)}</a></p>`).join("")}</article>`).join("")}</div>` :
        `<p>Nie ma otwartych trudności w aktywnych umiejętnościach. <a href="#/dzis">Sprawdź plan na dziś</a>.</p>`}
      <div class="historyhead"><h2>Historia wpisów</h2><select id="filterentries" aria-label="Filtruj historię"><option value="">Wszystkie umiejętności</option>${opt}</select></div>
      <div id="entrylist"></div>
      <p class="foot">Dziennik jest zapisany tylko w tej przeglądarce. <a href="#/ustawienia">Pobierz kopię danych</a> przed zmianą urządzenia.</p></div>`;
    const $ = id => m.querySelector("#" + id);
    const form = $("entry"), pick = $("skillpick"), step = $("steppick");
    let edit = null, week = S.weekly.closed.days || !S.weekly.current.days ? S.weekly.closed.start : S.weekly.current.start;
    const showWeek = () => {
      const current = week === S.weekly.current.start;
      const report = current ? S.weekly.current : week === S.weekly.closed.start ? S.weekly.closed : E.weekReport(skills,S,week);
      $("review").innerHTML = reportHTML(report, current);
      $("newer").disabled = $("current").disabled = current;
    };
    $("older").onclick = () => { week = E.shift(week,-7); showWeek(); };
    $("newer").onclick = () => { week = E.shift(week,7); showWeek(); };
    $("current").onclick = () => { week = S.weekly.current.start; showWeek(); };
    showWeek();
    step.onchange = () => {
      const s = A.skill(pick.value), detail = E.stepsOf(s).find(x => x.key === step.value);
      $("steptext").textContent = detail.text;
      $("steptext").hidden = detail.text.length * 8.5 + 68 < step.clientWidth;
      const last = E.latestEntries(S).find(x => x.skill === s.id && x.step === detail.key);
      $("lastlevel").hidden = !last && !A.sst(s.id).steps[detail.key];
      $("lastlevel").textContent = last ? "Ostatnia ocena: " + labels[last.level] + " (" + date(last.ts) + ")" : "Krok jest już zaznaczony na mapie.";
      $("measure").href = "#/s/" + s.id;
    };
    $("entrymetric").onchange = () => {
      $("entryvalue").disabled = !$("entrymetric").value;
      $("entryvalue").required = !!$("entrymetric").value;
      $("entryvalue").value = "";
    };
    function choose(s, wanted) {
      pick.value = s.id;
      $("entrymetric").innerHTML = '<option value="">Bez pomiaru</option>' + s.metrics.map(m => `<option value="${m.id}">${esc(m.name)} ${m.unit ? "(" + esc(m.unit) + ")" : ""}</option>`).join("");
      $("entrymetric").onchange();
      const steps = E.stepsOf(s), st = A.sst(s.id);
      step.innerHTML = s.phases.map((p,i) => `<optgroup label="Faza ${i+1}: ${esc(p.t)}">${steps.filter(x => x.phase === i).map(x => `<option value="${x.key}">${st.steps[x.key] ? "✓ " : ""}${x.key.split(":").map(n => +n+1).join(".")} · ${esc(x.text)}</option>`).join("")}</optgroup>`).join("");
      step.value = steps.find(x => x.key === wanted)?.key || plan[s.id]?.step.key || steps.find(x => !st.steps[x.key])?.key || steps[0].key;
      step.onchange();
    }
    pick.onchange = () => choose(A.skill(pick.value));
    choose(selected, key);
    function schedule() {
      $("nextdate").textContent = date(S.weekly.current.end);
      const start = E.iso(S.weekly.current.end).replaceAll("-","");
      const stamp = new Date().toISOString().replace(/[-:]/g,"").slice(0,15) + "Z";
      const calendar = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Trener//PL","BEGIN:VEVENT",
        "UID:weekly-review@trener","DTSTAMP:"+stamp,"DTSTART:"+start+"T090000","DURATION:PT10M",
        "RRULE:FREQ=WEEKLY;BYDAY=MO","SUMMARY:Przegląd tygodnia nauki",
        "URL:"+location.href.split("#")[0]+"#/dziennik","BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:Sprawdź plan","TRIGGER:PT0M",
        "END:VALARM","END:VEVENT","END:VCALENDAR",""].join("\r\n");
      $("weeklyics").href = "data:text/calendar;charset=utf-8," + encodeURIComponent(calendar);
    }
    schedule();
    window.onTrainerWeek = changed => {
      if (!form.isConnected) return;
      const input = $("entrydate");
      if (input.value === input.max && !edit) input.value = E.iso(Date.now());
      input.max = E.iso(Date.now());
      if (!changed) return;
      week = S.weekly.closed.start; showWeek(); schedule();
      A.toast("Przegląd tygodnia gotowy. Twój formularz pozostał otwarty.");
    };
    if (window.WeeklySync) window.WeeklySync.status();
    function change(entry, id) {
      const backup = JSON.stringify(S);
      try {
        E.updateEntry(S,entry,id);
        A.saveNow();
      } catch (err) {
        Object.assign(S,JSON.parse(backup));
        A.toast("Nie udało się zapisać. Sprawdź wolne miejsce i zrób kopię.");
        return;
      }
      const next = entry && E.stepsOf(A.skill(entry.skill)).find(x => !S.skills[entry.skill].steps[x.key]);
      const target = entry ? link(entry.skill, entry.level === "done" ? next?.key : entry.step) : "#/dziennik";
      if (location.hash !== target) location.hash = target;
      else A.render();
      const item = entry && E.focusPlan([A.skill(entry.skill)],S,Date.now(),S.weekly.closed)[entry.skill];
      A.toast(!entry ? "Wpis usunięty. Plan przeliczony." : !item ? "Wpis zapisany. Plan zaktualizowany." : "Plan po zmianie: " + item.action.split(".")[0] + ".");
    }
    form.onsubmit = e => {
      e.preventDefault();
      const ts = E.parseISO($("entrydate").value).setHours(12);
      change({ id: edit ?? Date.now() + Math.random(), ts, skill: pick.value, step: step.value,
        min: +$("entrymin").value, metric:$("entrymetric").value, value:$("entrymetric").value ? +$("entryvalue").value : null,
        level: form.elements.level.value, learn: $("learn").value.trim(), block: $("block").value.trim() }, edit);
    };
    $("cancelentry").onclick = () => A.render();
    const history = () => {
      const records = S.entries.slice().reverse().filter(x => !$("filterentries").value || x.skill === $("filterentries").value).sort((a,b) => b.ts - a.ts);
      $("entrylist").innerHTML = records.map((x,i) => {
        const s = A.skill(x.skill);
        return `<article class="historyitem"><div><div class="small muted">${date(x.ts)} · ${esc(s.name)} · ${esc(labels[x.level])}</div>
          <b>${esc(E.stepsOf(s).find(y => y.key === x.step).text)}</b>
          ${x.min || x.metric ? `<div class="small">${x.min ? esc(x.min) + " min " : ""}${x.metric ? esc(s.metrics.find(y => y.id === x.metric)?.name) + ": " + esc(x.value) : ""}</div>` : ""}
          ${x.learn ? `<div>Umiem: ${esc(x.learn)}</div>` : ""}${x.block ? `<div>Trudność: ${esc(x.block)}</div>` : ""}</div>
          <div class="row"><button class="btn ghost" data-edit="${i}">Edytuj</button><button class="btn ghost" data-remove="${i}">Usuń</button></div></article>`;
      }).join("") || '<p class="muted">Nie ma jeszcze wpisów dla tego wyboru.</p>';
      $("entrylist").querySelectorAll("[data-edit]").forEach(btn => btn.onclick = () => {
        const x = records[btn.dataset.edit];
        edit = x.id; choose(A.skill(x.skill),x.step);
        form.elements.level.value = x.level; $("entrydate").value = E.iso(x.ts);
        $("entrymin").value = x.min || ""; $("entrymetric").value = x.metric || "";
        $("entrymetric").onchange(); $("entryvalue").value = x.value ?? "";
        $("numbers").open = !!(x.min || x.metric);
        $("learn").value = x.learn || ""; $("block").value = x.block || "";
        $("entrytitle").textContent = "Edytuj wpis"; $("cancelentry").hidden = false;
        form.scrollIntoView({ block: "start" }); pick.focus({ preventScroll:true });
      });
      $("entrylist").querySelectorAll("[data-remove]").forEach(btn => btn.onclick = () => {
        const x = records[btn.dataset.remove];
        btn.parentElement.replaceChildren(btn);
        btn.textContent = "Potwierdź usunięcie";
        btn.onclick = () => change(null,x.id);
        const cancel = document.createElement("button"); cancel.className = "btn ghost";
        cancel.textContent = "Anuluj"; cancel.onclick = history; btn.after(cancel);
      });
    };
    $("filterentries").onchange = history; history();
  }
  window.Notebook = { mount, focus, overview, link };
})();
