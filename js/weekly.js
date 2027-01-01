/* Opcjonalny lokalny przegląd w tle dla zainstalowanej aplikacji.
   Worker nie ma dostępu do localStorage. Przekazujemy tylko agregaty, nigdy notatki. */
(function (root) {
  "use strict";
  const tag = "trener-przeglad";
  const E = root.Engine;
  const background = typeof document === "undefined";
  function transaction(action) {
    return new Promise((resolve,reject) => {
      const req = indexedDB.open(tag,1);
      req.onupgradeneeded = () => req.result.createObjectStore("review");
      req.onerror = () => reject(req.error);
      req.onsuccess = () => {
        const db = req.result, tx = db.transaction("review","readwrite"), store = tx.objectStore("review");
        const get = store.get("latest");
        let result;
        get.onsuccess = () => {
          result = action(get.result);
          if (result) store.put(result,"latest");
        };
        tx.oncomplete = () => { db.close(); resolve(result); };
        tx.onabort = () => { db.close(); reject(tx.error); };
      };
    });
  }
  function closeWeek(data, now) {
    if (!data?.pending || data.pending.end > now) return data;
    return { completed: data.pending, decisions: E.decisions(data.pending), checkedAt: now };
  }
  if (background) {
    root.addEventListener("periodicsync", e => {
      if (e.tag === tag) e.waitUntil(transaction(data => closeWeek(data,Date.now())));
    });
    return;
  }
  let enabled = false, last = "", checked = false, latest;
  const summary = report => ({ start:report.start, end:report.end, metrics:report.metrics });
  function status() {
    const node = document.getElementById("syncinfo");
    if (node) node.textContent = checked ? "Ostatni przegląd wykonano w tle na tym urządzeniu." :
      enabled ? "Przegląd w tle aktywny. O czasie uruchomienia decyduje przeglądarka." :
        "Plan przelicza się lokalnie przy każdym zapisie. Gdy aplikacja jest zamknięta, nowy tydzień zobaczysz przy następnym otwarciu.";
  }
  function stage(report) {
    latest = summary(report);
    if (!enabled || JSON.stringify(latest) === last) return;
    const pending = latest;
    last = JSON.stringify(pending);
    transaction(() => ({ pending })).catch(() => { enabled = false; status(); });
  }
  async function start(report, old) {
    if (!navigator.serviceWorker || !("PeriodicSyncManager" in root) || !navigator.permissions) return;
    try {
      const permission = await navigator.permissions.query({name:"periodic-background-sync"});
      if (permission.state !== "granted") return;
      const reg = await navigator.serviceWorker.ready;
      if (!reg.periodicSync) return;
      // Kontrola raz na dobę, zamknięcie tylko raz i dopiero po północy w poniedziałek.
      await reg.periodicSync.register(tag,{minInterval:E.DAY});
      await transaction(data => {
        if (data?.completed && old && old.end === report.start && JSON.stringify(summary(old)) === JSON.stringify(data.completed)) {
          checked = true;
        }
        return { pending:latest };
      });
      last = JSON.stringify(latest); enabled = true; status();
    } catch (_) { status(); }
  }
  root.WeeklySync = { start, stage, status };
})(globalThis);
