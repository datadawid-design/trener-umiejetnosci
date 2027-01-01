const test = require("node:test"), assert = require("node:assert/strict");
const vm = require("node:vm"), fs = require("node:fs"), path = require("node:path");
const E = require("../js/engine.js"), ctx = { window:{} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../js/data.js"),"utf8"),ctx);
const skills = ctx.window.SKILLS, now = new Date(2027,0,4,10).getTime();
const entry = (id,level,delta=0,step="0:0") => ({ id, level, ts:E.shift(now,delta), skill:"pies", step });
test("sesja i pomiar z dziennika: edycja bez duplikatów oraz wycofanie bez utraty innych sesji",()=>{
  const s = E.defaultState(now);
  s.sessions.push({skill:"pies",min:8,ts:now});
  const e={...entry(1,"hard"),min:15,metric:"pulls",value:0};
  E.updateEntry(s,e);
  assert.equal(s.logs[0].value,0);
  E.updateEntry(s,{...e,min:13,value:3},1);
  assert.equal(s.logs.length,1);
  assert.equal(s.logs[0].value,3);
  assert.equal(E.weekReport(skills,s,now).minutes,21);
  E.updateEntry(s,null,1);
  assert.equal(s.sessions.length,1);assert.equal(s.logs.length,0);
});
test("starsza kopia zachowuje historie, sesje i ręcznie zaznaczony krok", () => {
  const s = E.migrate({ journal:[{text:"historia"}],sessions:[{min:12}],skills:{pies:{steps:{"0:0":true}}} });
  E.updateEntry(s,entry(1,"hard"));
  assert.equal(s.skills.pies.steps["0:0"],undefined);
  E.updateEntry(s,null,1);
  assert.ok(s.skills.pies.steps["0:0"]);
  assert.equal(s.journal[0].text,"historia"); assert.equal(s.sessions.length,1);
});
test("trudność wpływa na Dziś, kolejna próba skraca sesje, opanowanie i cofnięcie", () => {
  const s = E.defaultState(now);
  E.updateEntry(s,entry(1,"hard",-3));
  assert.equal(E.recommend(skills,s,now,3)[0].id,"pies");
  assert.match(E.focusPlan(skills,s,now).pies.action,/2 × 10/);
  E.updateEntry(s,entry(2,"hard",-2));
  assert.match(E.focusPlan(skills,s,now).pies.action,/3 × 5/);
  E.updateEntry(s,entry(3,"done"));
  assert.ok(s.skills.pies.steps["0:0"]); assert.ok(!E.focusPlan(skills,s,now).pies);
  E.updateEntry(s,entry(4,"hard",-5));
  assert.ok(s.skills.pies.steps["0:0"]);
  E.updateEntry(s,null,3); assert.ok(E.focusPlan(skills,s,now).pies);
  s.skills.pies.paused = true;
  assert.ok(!E.focusPlan(skills,s,now).pies);
  assert.ok(!E.recommend(skills,s,now,12).some(x=>x.id==="pies"));
});
test("przeniesienie wpisu, kolejka kroków i dwie oceny tego samego dnia", () => {
  const s = E.defaultState(now);
  E.updateEntry(s,entry(1,"done")); E.updateEntry(s,entry(2,"practice"));
  assert.equal(E.focusPlan(skills,s,now).pies.step.key,"0:0");
  E.updateEntry(s,entry(2,"hard",0,"1:0"),2);
  assert.ok(s.skills.pies.steps["0:0"]); assert.equal(E.focusPlan(skills,s,now).pies.step.key,"1:0");
  assert.equal(E.weekReport(skills,s,now).results.length,2);
});
test("poniedziałek, granica roku, zamknięty przedział lewy i otwarty prawy", () => {
  const s = E.defaultState(now), start=E.monday(now);
  s.sessions=[{min:10,ts:start-1},{min:20,ts:start},{min:15,ts:E.shift(start,-7)}];
  const w = E.prepareReview(skills,s,now);
  assert.equal(E.iso(w.closed.start),"2026-12-28");
  assert.equal(w.closed.minutes,25); assert.equal(w.current.minutes,20);
  assert.deepEqual(w.closed,E.weekReport(skills,s,E.shift(now,-1)));
  assert.equal(E.weekReport(skills,s,E.shift(now,28)).days,0);
});
test("obie zmiany czasu zachowują lokalny poniedziałek", () => {
  for (const day of ["2027-03-28","2027-10-31"]) {
    const next=E.shift(E.monday(E.parseISO(day)),7);
    assert.equal(new Date(next).getDay(),1);assert.equal(new Date(next).getHours(),0);
    assert.equal(E.iso(next),E.iso(E.shift(E.parseISO(day),1)));
  }
});
test("weryfikacja na podstawie dwóch dni na tydzień, kierunek metryki i przygotowanie planu z góry", () => {
  const s = E.defaultState(now);
  const log=(d,value,metric="pulls")=>s.logs.push({skill:"pies",metric,value,ts:E.shift(now,d)});
  log(-14,2);log(-13,4);log(-7,10);log(-7,6);
  assert.equal(E.prepareReview(skills,s,now).closed.metrics[0].direction,null);
  assert.ok(!E.focusPlan(skills,s,now).pies);
  log(-6,8);
  for(const d of [-14,-13,-7,-6]) log(d,d<-7?50:80,"loose");
  const r=E.prepareReview(skills,s,now);
  assert.equal(r.closed.metrics.find(x=>x.metric==="pulls").direction,-1);
  assert.equal(r.closed.metrics.find(x=>x.metric==="loose").direction,1);
  assert.deepEqual(r.decisions,E.prepareReview(skills,s,E.shift(now,-1)).next);
  assert.match(E.focusPlan(skills,s,now).pies.reason,/Szarpnięcia/);
  assert.ok(!E.focusPlan(skills,s,E.shift(now,14)).pies);
});
test("wszystkie 360 kroków można wybrać, zakończone umiejętności nie wracają do rekomendacji",()=>{
  const s=E.defaultState(now);
  for(const sk of skills) {
    const all=E.stepsOf(sk);assert.equal(all.length,30);
    s.skills[sk.id]={steps:Object.fromEntries(all.map(x=>[x.key,true]))};
  }
  assert.deepEqual(E.recommend(skills,s,now,3),[]);
});
