// Test E2E: NODE_PATH=<katalog z playwright-core> node tests/e2e/e2e.js [katalog_zrzutów]
const { chromium } = require("playwright-core");
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const ROOT = path.join(__dirname, "..", ".."), OUT = process.argv[2] || "/tmp/shots";
const MIME = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml" };
const srv = http.createServer((q, r) => { let p = path.join(ROOT, decodeURIComponent(q.url.split("?")[0])); if (p.endsWith("/")) p += "index.html";
  fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { "Content-Type": MIME[path.extname(p)] || "application/octet-stream" }); r.end(d); } }); });
const fails = []; const ok = (c, m) => { if (!c) { fails.push(m); console.log("FAIL", m); } else console.log("ok  ", m); };
(async () => {
  await new Promise(r => srv.listen(8765, r)); const base = "http://localhost:8765/";
  const exe = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright")).find(d => d.startsWith("chromium-"));
  const b = await chromium.launch({ executablePath: path.join(os.homedir(), ".cache/ms-playwright", exe, "chrome-linux64/chrome") });
  const ctx = await b.newContext({ viewport: { width: 1360, height: 900 } }); const pg = await ctx.newPage();
  const errs = []; pg.on("pageerror", e => errs.push(e.message)); pg.on("console", m => { if (m.type() === "error" && !/youtube|ytimg|ERR_|Failed to load resource/i.test(m.text())) errs.push(m.text()); });
  await pg.goto(base + "#/dzis"); await pg.waitForSelector("#main h1");
  ok((await pg.$$("#side a")).length >= 13, "menu boczne ma ≥13 pozycji");
  await pg.screenshot({ path: OUT + "/dzis.png", fullPage: true });
  const ids = await pg.evaluate(() => window.SKILLS.map(s => s.id));
  for (const id of ids) {
    await pg.goto(base + "#/s/" + id); await pg.waitForSelector("#sec1");
    const n = await pg.$$eval(".phases details, .phases .phase", x => x.length); ok(n === 6, `${id}: 6 faz`);
    ok(await pg.$eval("figure img", i => i.complete && i.naturalWidth > 0).catch(() => false), `${id}: zdjęcie załadowane`);
    ok((await pg.$$("#trainer *")).length > 2, `${id}: trenażer wyrenderowany`);
    await pg.screenshot({ path: `${OUT}/s-${id}.png`, fullPage: false });
  }
  for (const v of ["metodyka", "ustawienia"]) { await pg.goto(base + "#/" + v); await pg.waitForSelector("#main h1"); await pg.screenshot({ path: `${OUT}/${v}.png`, fullPage: true }); ok(true, v); }
  // trwałość checkboxa
  await pg.goto(base + "#/s/pies"); await pg.waitForSelector(".phases input[type=checkbox]");
  await pg.evaluate(() => { const d = document.querySelector(".phases details"); if (d) d.open = true; });
  await pg.click(".phases input[type=checkbox]"); await pg.waitForTimeout(700); await pg.reload(); await pg.waitForSelector(".phases input[type=checkbox]");
  ok(await pg.$eval(".phases input[type=checkbox]", c => c.checked), "krok zapisany po przeładowaniu");
  // dziennik postępów
  await pg.fill("#lm", "25"); const opt = await pg.$$eval("#lk option", o => o.map(x => x.value).filter(Boolean)); if (opt[0]) { await pg.selectOption("#lk", opt[0]); await pg.fill("#lv", "7"); }
  await pg.click("#logf [type=submit]"); await pg.waitForTimeout(300);
  ok((await pg.$$("#hist tbody tr")).length >= 1, "wpis w dzienniku");
  ok(await pg.evaluate(() => JSON.parse(localStorage.getItem("trener.v1")).sessions.length >= 1), "sesja w localStorage");
  // trenażer doomsday
  await pg.goto(base + "#/s/schematy"); await pg.waitForSelector("#trainer button");
  await (await pg.$("#trainer")).scrollIntoViewIfNeeded(); await (await pg.$("#trainer")).screenshot({ path: OUT + "/trainer-schematy.png" });
  const btns = await pg.$$eval("#trainer button", x => x.map(b => b.textContent.trim())); console.log("   przyciski schematy:", btns.join(" | "));
  // liczenie
  await pg.goto(base + "#/s/liczenie"); await pg.waitForSelector("#trainer button"); console.log("   przyciski liczenie:", (await pg.$$eval("#trainer button", x => x.map(b => b.textContent.trim()))).join(" | "));
  // fiszki
  await pg.goto(base + "#/dzis"); await pg.waitForSelector("#main h1"); const show = await pg.$("#show");
  if (show) { await show.click(); await pg.click('[data-g="3"]'); await pg.waitForTimeout(800); ok(await pg.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("trener.v1")).cards).length >= 1), "ocena fiszki zapisana (FSRS)"); }
  // kalendarz ICS
  const ics = await pg.evaluate(() => window.App.buildICS("19:30"));
  ok((ics.match(/BEGIN:VEVENT/g) || []).length === 73, "ICS: 1 przypomnienie + 72 kamienie milowe");
  ok(ics.split("\r\n").every(l => new TextEncoder().encode(l).length <= 75), "ICS: linie ≤ 75 bajtów (RFC 5545)");
  ok(/RRULE:FREQ=DAILY/.test(ics) && /DTSTART:\d{8}T193000/.test(ics), "ICS: codzienne przypomnienie 19:30");
  // motyw ciemny
  await pg.click("#themeBtn"); ok(await pg.evaluate(() => document.documentElement.dataset.theme === "dark"), "motyw ciemny"); await pg.screenshot({ path: OUT + "/dzis-dark.png" });
  await pg.goto(base + "#/s/gry"); await pg.waitForSelector("#sec1"); await pg.screenshot({ path: OUT + "/gry-dark.png" });
  await pg.click("#themeBtn");
  // mobile
  const mp = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 })).newPage(); mp.on("pageerror", e => errs.push("mob: " + e.message));
  await mp.goto(base + "#/s/zonglowanie"); await mp.waitForSelector("#sec1"); await mp.screenshot({ path: OUT + "/mob-zonglowanie.png" });
  ok(await mp.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "brak poziomego przewijania na mobile");
  await mp.goto(base + "#/dzis"); await mp.waitForSelector("#main h1"); await mp.screenshot({ path: OUT + "/mob-dzis.png", fullPage: true });
  ok(await mp.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "mobile Dziś bez przewijania w poziomie");
  ok(errs.length === 0, "brak błędów JS w konsoli: " + errs.join(" / "));
  await mp.click('#mobnav a[href="#/dziennik"]');
  await mp.selectOption("#skillpick","storytelling");
  await mp.selectOption("#steppick","0:1");
  await mp.fill("#block","Za dużo szczegółów");
  await mp.click('input[value="hard"] + span');
  await mp.click("#submitentry");
  await mp.waitForSelector("[data-edit]");
  await mp.reload(); await mp.waitForSelector(".focusbox");
  ok((await mp.innerText(".focusbox")).includes("Za dużo szczegółów"),"dziennik: powtórka zachowana");
  ok(await mp.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),"dziennik bez przewijania");
  await mp.click('[data-edit]');
  await mp.click('input[value="done"] + span');
  await mp.click("#submitentry");
  await mp.waitForSelector(".focusbox",{state:"detached"});
  await mp.click('#mobnav a[href="#/s/storytelling"]');
  ok(await mp.isChecked('[data-step="0:1"]'),"opanowany krok na mapie");
  ok(!errs.length,"dziennik bez błędów: "+errs.join(" / "));
  await b.close(); srv.close(); console.log(fails.length ? `\n${fails.length} BŁĘDÓW` : "\nWSZYSTKO OK"); process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
