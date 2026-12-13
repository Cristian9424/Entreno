// Almacenamiento local, sin internet.
// Principal: IndexedDB. Copia espejo: localStorage (por si el navegador pierde una de las dos).
window.Store = (() => {
  const DBN = 'entreno', ST = 'kv', MIR = 'entreno-mirror';
  let idb = null, mem = {}, dirty = false, mt = null;

  const open = () => new Promise(res => {
    try {
      const r = indexedDB.open(DBN, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(ST);
      r.onsuccess = () => res(r.result);
      r.onerror = () => res(null);
      r.onblocked = () => res(null);
    } catch (e) { res(null); }
  });

  const readAll = db => new Promise(res => {
    try {
      const out = {}, c = db.transaction(ST, 'readonly').objectStore(ST).openCursor();
      c.onsuccess = () => { const k = c.result; if (k) { out[k.key] = k.value; k.continue(); } else res(out); };
      c.onerror = () => res(null);
    } catch (e) { res(null); }
  });

  const tx = (fn) => new Promise(res => {
    if (!idb) return res(false);
    try {
      const t = idb.transaction(ST, 'readwrite');
      fn(t.objectStore(ST));
      t.oncomplete = () => res(true);
      t.onerror = t.onabort = () => res(false);
    } catch (e) { res(false); }
  });

  function mirror() {
    if (!dirty) return; dirty = false;
    // Los respaldos automáticos solo van en IndexedDB, para no llenar localStorage.
    try { const o = {}; for (const k in mem) if (!k.startsWith('respaldo/')) o[k] = mem[k]; localStorage.setItem(MIR, JSON.stringify(o)); } catch (e) {}
  }
  function mirrorSoon() { dirty = true; clearTimeout(mt); mt = setTimeout(mirror, 600); }

  // Al salir de la app o pasar a segundo plano, se escribe la copia espejo de inmediato.
  addEventListener('pagehide', mirror);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') mirror(); });

  async function init() {
    idb = await open();
    let data = idb ? await readAll(idb) : null;
    let m = null;
    try { m = JSON.parse(localStorage.getItem(MIR) || 'null'); } catch (e) {}
    if (!data || !Object.keys(data).length) {
      data = m || {};
      if (idb && m) await tx(s => Object.entries(m).forEach(([k, v]) => s.put(v, k)));
    } else if (m) {
      const miss = Object.keys(m).filter(k => !(k in data));
      if (miss.length) { miss.forEach(k => { data[k] = m[k]; }); await tx(s => miss.forEach(k => s.put(m[k], k))); }
    }
    mem = data;
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    return { ...mem };
  }

  async function put(k, v) {
    mem[k] = JSON.parse(JSON.stringify(v));
    mirrorSoon();
    const ok = await tx(s => s.put(mem[k], k));
    if (!ok) mirror();
    return ok || !!localStorage;
  }
  async function del(k) { delete mem[k]; mirrorSoon(); return tx(s => s.delete(k)); }

  return { init, put, del, all: () => JSON.parse(JSON.stringify(mem)), get ok() { return !!idb; } };
})();
