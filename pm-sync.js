/* =====================================================================
   PowerMe · cifratura end-to-end e sincronizzazione tra dispositivi
   - Ogni dispositivo ha 2 chiavi NON esportabili (firma ECDSA, scambio ECDH)
     salvate in IndexedDB: non possono essere copiate altrove.
   - I dati sono cifrati con una chiave dati (AES-GCM 256) che esiste solo
     sui dispositivi autorizzati, ricevuta "imbustata" per ciascuno di essi.
   - Il server vede solo identificativi opachi e blocchi cifrati.
   - Chiave di recupero: 24 parole (BIP39 italiano, 256 bit).
   ===================================================================== */
(function () {
  'use strict';
  const enc = new TextEncoder(), dec = new TextDecoder();
  const S = crypto.subtle;
  const b64 = buf => { const b = new Uint8Array(buf); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const b64url = buf => b64(buf).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const rnd = n => crypto.getRandomValues(new Uint8Array(n));
  const hex = buf => [...new Uint8Array(buf)].map(x => x.toString(16).padStart(2, '0')).join('');
  const sha256 = async data => new Uint8Array(await S.digest('SHA-256', typeof data === 'string' ? enc.encode(data) : data));

  /* ---------- IndexedDB (chiavi, cache cifrata, coda modifiche) ---------- */
  let dbp = null;
  const idb = () => dbp || (dbp = new Promise((res, rej) => {
    const r = indexedDB.open('powerme', 1);
    r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('kv'); d.createObjectStore('recs'); d.createObjectStore('queue'); };
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const tx = async (store, mode, fn) => { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction(store, mode); const s = t.objectStore(store); let out; const p = fn(s); if (p) p.onsuccess = () => { out = p.result; }; t.oncomplete = () => res(out); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error); }); };
  const kvGet = k => tx('kv', 'readonly', s => s.get(k));
  const kvSet = (k, v) => tx('kv', 'readwrite', s => s.put(v, k));
  const all = store => tx(store, 'readonly', s => s.getAll());
  const allKeys = store => tx(store, 'readonly', s => s.getAllKeys());
  const putMany = async (store, entries) => { const d = await idb(); return new Promise((res, rej) => { const t = d.transaction(store, 'readwrite'); const s = t.objectStore(store); entries.forEach(([k, v]) => v === undefined ? s.delete(k) : s.put(v, k)); t.oncomplete = res; t.onerror = () => rej(t.error); }); };
  const wipeLocal = async () => { const d = await idb(); await new Promise(res => { const t = d.transaction(['kv', 'recs', 'queue'], 'readwrite'); ['kv', 'recs', 'queue'].forEach(n => t.objectStore(n).clear()); t.oncomplete = res; }); };

  /* ---------- Chiavi del dispositivo ---------- */
  async function deviceKeys(create) {
    let k = await kvGet('device');
    if (k || !create) return k || null;
    const sig = await S.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign', 'verify']);
    const dh = await S.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, false, ['deriveBits']);
    k = { id: hex(rnd(16)), sig, dh, sigPub: b64(await S.exportKey('raw', sig.publicKey)), dhPub: b64(await S.exportKey('raw', dh.publicKey)) };
    await kvSet('device', k);
    return k;
  }
  /* Codice di verifica: uguale su entrambi i dispositivi quando li abbini */
  async function fingerprint(sigPub, dhPub) {
    const h = await sha256(new Uint8Array([...unb64(sigPub), ...unb64(dhPub)]));
    const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = '';
    for (let i = 0; i < 8; i++) s += A[h[i] % 32];
    return s.slice(0, 4) + '-' + s.slice(4);
  }

  /* ---------- Imbustare la chiave dati per un dispositivo (ECDH effimero + HKDF + AES-KW) ---------- */
  async function kwFromShared(bits, salt) {
    const base = await S.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
    return S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt, info: enc.encode('powerme-wrap-v1') }, base, { name: 'AES-KW', length: 256 }, false, ['wrapKey', 'unwrapKey']);
  }
  async function wrapFor(dek, dhPubB64) {
    const eph = await S.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
    const peer = await S.importKey('raw', unb64(dhPubB64), { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const bits = await S.deriveBits({ name: 'ECDH', public: peer }, eph.privateKey, 256);
    const salt = rnd(16);
    const kw = await kwFromShared(bits, salt);
    const w = await S.wrapKey('raw', dek, kw, 'AES-KW');
    return btoa(JSON.stringify({ v: 1, e: b64(await S.exportKey('raw', eph.publicKey)), s: b64(salt), w: b64(w) }));
  }
  async function unwrapSelf(dev, wrap) {
    const o = JSON.parse(atob(wrap));
    const eph = await S.importKey('raw', unb64(o.e), { name: 'ECDH', namedCurve: 'P-256' }, false, []);
    const bits = await S.deriveBits({ name: 'ECDH', public: eph }, dev.dh.privateKey, 256);
    const kw = await kwFromShared(bits, unb64(o.s));
    return S.unwrapKey('raw', unb64(o.w), kw, 'AES-KW', { name: 'AES-GCM' }, true, ['encrypt', 'decrypt']);
  }

  /* ---------- Chiave di recupero (24 parole) ---------- */
  async function mnemonicFromEntropy(ent) {
    const W = window.PM_WORDS; const cs = (await sha256(ent))[0];
    let bits = ''; ent.forEach(b => bits += b.toString(2).padStart(8, '0')); bits += cs.toString(2).padStart(8, '0');
    const out = []; for (let i = 0; i < 24; i++) out.push(W[parseInt(bits.slice(i * 11, i * 11 + 11), 2)]);
    return out;
  }
  async function entropyFromMnemonic(words) {
    const W = window.PM_WORDS;
    const ws = String(words).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').trim().split(/\s+/);
    if (ws.length !== 24) throw new Error('Servono esattamente 24 parole');
    const norm = W.map(w => w.normalize('NFKD').replace(/[̀-ͯ]/g, ''));
    let bits = '';
    for (const w of ws) { const i = norm.indexOf(w); if (i < 0) throw new Error('Parola non valida: ' + w); bits += i.toString(2).padStart(11, '0'); }
    const ent = new Uint8Array(32); for (let i = 0; i < 32; i++) ent[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2);
    if ((await sha256(ent))[0] !== parseInt(bits.slice(256), 2)) throw new Error('Le parole non sono nell\'ordine giusto o ce n\'è una sbagliata');
    return ent;
  }
  async function recoveryKeys(ent) {
    const base = await S.importKey('raw', ent, 'HKDF', false, ['deriveKey', 'deriveBits']);
    const kw = await S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: enc.encode('powerme'), info: enc.encode('recovery-wrap-v1') }, base, { name: 'AES-KW', length: 256 }, false, ['wrapKey', 'unwrapKey']);
    const proof = new Uint8Array(await S.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: enc.encode('powerme'), info: enc.encode('recovery-auth-v1') }, base, 256));
    return { kw, proof, verifier: b64(await sha256(proof)) };
  }

  /* ---------- Chiavi derivate dalla chiave dati ---------- */
  let K = null; // {dek, aes, idk}
  async function useDek(dek) {
    const raw = await S.exportKey('raw', dek);
    const base = await S.importKey('raw', raw, 'HKDF', false, ['deriveKey']);
    const aes = await S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: enc.encode('powerme'), info: enc.encode('records-aes-v1') }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    const idk = await S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt: enc.encode('powerme'), info: enc.encode('records-id-v1') }, base, { name: 'HMAC', hash: 'SHA-256', length: 256 }, false, ['sign']);
    K = { dek, aes, idk };
  }
  const rid = async key => b64url((await S.sign('HMAC', K.idk, enc.encode(key))).slice(0, 24));
  async function seal(id, obj) { const iv = rnd(12); const ct = await S.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(id) }, K.aes, enc.encode(JSON.stringify(obj))); return { iv: b64(iv), ct: b64(ct) }; }
  async function open(id, ct, iv) { const pt = await S.decrypt({ name: 'AES-GCM', iv: unb64(iv), additionalData: enc.encode(id) }, K.aes, unb64(ct)); return JSON.parse(dec.decode(pt)); }

  /* ---------- API firmata ---------- */
  let API = '', DEV = null;
  async function api(r, body, query) {
    const raw = body ? JSON.stringify(body) : '';
    const method = body ? 'POST' : 'GET';
    const ts = String(Date.now()), nonce = b64url(rnd(18));
    const msg = method + '\n' + r + '\n' + ts + '\n' + nonce + '\n' + b64(await sha256(enc.encode(raw)));
    const sig = await S.sign({ name: 'ECDSA', hash: 'SHA-256' }, DEV.sig.privateKey, enc.encode(msg));
    const url = API + (API.includes('?') ? '&' : '?') + 'r=' + r + (query ? '&' + new URLSearchParams(query) : '');
    let res;
    try { res = await fetch(url, { method, body: raw || undefined, headers: { 'Content-Type': 'application/json', 'X-Dev': DEV.id, 'X-Ts': ts, 'X-Nonce': nonce, 'X-Sig': b64(sig) }, cache: 'no-store', credentials: 'omit' }); }
    catch (e) { const er = new Error('offline'); er.offline = true; throw er; }
    const j = await res.json().catch(() => ({}));
    if (!res.ok) { const er = new Error(j.error || ('http_' + res.status)); er.code = j.error; er.status = res.status; throw er; }
    return j;
  }

  /* ---------- Stato ↔ record ---------- */
  const LISTS = ['prev', 'prog', 'fat', 'costi', 'notule'];
  const isColl = v => Array.isArray(v) && v.length > 0 && v.every(x => x && typeof x === 'object' && !Array.isArray(x) && x.id != null);
  function explode(st) {
    const m = new Map();
    for (const k of Object.keys(st)) {
      const v = st[k];
      if (LISTS.includes(k) || isColl(v)) (v || []).forEach(x => m.set('c:' + k + ':' + x.id, JSON.stringify({ v: x })));
      else m.set('d:' + k, JSON.stringify({ v }));
    }
    return m;
  }
  function implode(entries) { // entries: [{key, json}]
    const st = {}; const cols = {};
    for (const { key, json } of entries) {
      const o = JSON.parse(json);
      if (key.startsWith('c:')) { const p = key.indexOf(':', 2); const c = key.slice(2, p); (cols[c] = cols[c] || []).push(o); }
      else st[key.slice(2)] = o.v;
    }
    for (const c of Object.keys(cols)) st[c] = cols[c].map(o => o.v);
    for (const c of LISTS) if (!st[c]) st[c] = [];
    return st;
  }

  /* shadow: chiave → {rid, json, seq, ts}  (in memoria, in chiaro, solo su questo dispositivo) */
  let shadow = new Map(), byRid = new Map(), head = 0, st0 = null;
  let onRemote = null, onConflict = null, onStatus = null;
  let pushT = null, syncing = false, again = false, lastOk = 0, lastErr = '';

  async function loadCache() {
    shadow = new Map(); byRid = new Map();
    head = (await kvGet('head')) || 0;
    const recs = await all('recs'), keys = await allKeys('recs');
    for (let i = 0; i < recs.length; i++) {
      const r = recs[i]; const id = keys[i];
      if (r.del) { byRid.set(id, { key: null, seq: r.seq }); continue; }
      try { const o = await open(id, r.ct, r.iv); shadow.set(o.k, { rid: id, json: o.j, seq: r.seq, ts: o.t }); byRid.set(id, { key: o.k, seq: r.seq }); } catch (e) { console.warn('record illeggibile', id); }
    }
    // modifiche locali non ancora inviate
    const q = await all('queue'), qk = await allKeys('queue');
    for (let i = 0; i < q.length; i++) { try { const o = await open(qk[i], q[i].ct, q[i].iv); if (o.del) shadow.delete(o.k); else shadow.set(o.k, Object.assign({}, shadow.get(o.k) || {}, { rid: qk[i], json: o.j, ts: o.t })); } catch (e) {} }
  }
  const currentState = () => implode([...shadow.entries()].map(([key, v]) => ({ key, json: v.json })));

  /* Chiamata dall'app a ogni salvataggio: calcola le differenze e le mette in coda cifrate */
  let changeChain = Promise.resolve();
  function changed(st) { const snap = JSON.parse(JSON.stringify(st)); changeChain = changeChain.then(() => diffAndQueue(snap)).catch(e => console.error(e)); return changeChain; }
  async function diffAndQueue(st) {
    const now = Date.now(), m = explode(st), ops = [];
    for (const [key, json] of m) { const s = shadow.get(key); if (!s || s.json !== json) ops.push({ key, json }); }
    for (const key of shadow.keys()) if (!m.has(key)) ops.push({ key, del: true });
    if (!ops.length) return;
    const entries = [];
    for (const op of ops) {
      const id = shadow.get(op.key)?.rid || await rid(op.key);
      const box = await seal(id, op.del ? { k: op.key, del: 1, t: now, d: DEV.id } : { k: op.key, j: op.json, t: now, d: DEV.id });
      entries.push([id, box]);
      if (op.del) shadow.delete(op.key); else shadow.set(op.key, Object.assign({}, shadow.get(op.key) || { seq: 0 }, { rid: id, json: op.json, ts: now }));
    }
    await putMany('queue', entries);
    schedule(1200);
  }
  function schedule(ms) { clearTimeout(pushT); pushT = setTimeout(() => sync(), ms); }

  async function sync() {
    if (!K || !DEV) return;
    if (syncing) { again = true; return; }
    syncing = true; status('sync');
    try {
      await changeChain;
      await flushLock();
      await pushQueue();
      await pull();
      lastOk = Date.now(); lastErr = ''; status('ok');
    } catch (e) {
      lastErr = e.offline ? 'offline' : (e.code || e.message); status(e.offline ? 'offline' : 'error', e);
      if (e.code === 'not_approved' || e.code === 'unknown_device') status('revoked', e);
    } finally { syncing = false; if (again) { again = false; schedule(300); } }
  }
  function status(s, e) { onStatus && onStatus(s, { lastOk, lastErr, head, error: e }); }

  async function pushQueue() {
    const q = await all('queue'), qk = await allKeys('queue');
    if (!q.length) return;
    const recs = qk.map((id, i) => ({ rid: id, base: byRid.get(id)?.seq || 0, ct: q[i].ct, iv: q[i].iv, del: 0, _box: q[i] }));
    // marca le cancellazioni
    for (const r of recs) { const o = await open(r.rid, r.ct, r.iv); r.del = o.del ? 1 : 0; r._o = o; }
    const res = await api('push', { records: recs.map(({ rid, base, ct, iv, del }) => ({ rid, base, ct, iv, del })) });
    const done = [], cache = [];
    for (const a of res.applied) {
      const r = recs.find(x => x.rid === a.rid);
      byRid.set(a.rid, { key: r._o.k, seq: a.seq });
      cache.push([a.rid, { seq: a.seq, ct: r.ct, iv: r.iv, del: r.del }]); done.push([a.rid, undefined]);
      const s = shadow.get(r._o.k); if (s) s.seq = a.seq;
    }
    // Conflitti: vince la modifica più recente (orario di modifica), con avviso e possibilità di ripristino
    const retry = []; let remoteWon = false;
    for (const c of res.conflicts) {
      const mine = recs.find(x => x.rid === c.rid);
      let theirs = null; try { theirs = await open(c.rid, c.ct, c.iv); } catch (e) {}
      byRid.set(c.rid, { key: mine._o.k, seq: c.seq });
      if (theirs && theirs.t > mine._o.t) { // vince l'altro dispositivo
        cache.push([c.rid, { seq: c.seq, ct: c.ct, iv: c.iv, del: c.del }]); done.push([c.rid, undefined]);
        if (theirs.del) shadow.delete(mine._o.k); else shadow.set(mine._o.k, { rid: c.rid, json: theirs.j, seq: c.seq, ts: theirs.t });
        remoteWon = true; notifyConflict(mine._o, theirs, 'remote');
      } else { // vince questo dispositivo: reinvia sopra la versione remota
        retry.push(c.rid);
        if (theirs) notifyConflict(theirs, mine._o, 'local');
      }
    }
    await putMany('recs', cache);
    // togli dalla coda solo ciò che è stato davvero inviato (una nuova modifica nel frattempo resta in coda)
    const nowQ = new Map((await allKeys('queue')).map((k, i) => [k, i])); const qv = await all('queue');
    await putMany('queue', done.filter(([id]) => { const i = nowQ.get(id); const r = recs.find(x => x.rid === id); return i !== undefined && qv[i].ct === r.ct; }));
    if (remoteWon) emitRemote();
    if (retry.length) await pushQueue();
  }
  function notifyConflict(loser, winner, who) {
    if (!onConflict || loser.del) return;
    const key = loser.k;
    onConflict({ key, who, restore: () => { const cur = currentState(); applyKeyToState(cur, key, loser.j); onRemote && onRemote(cur); return changed(cur); } });
  }
  function applyKeyToState(st, key, json) {
    const o = JSON.parse(json);
    if (key.startsWith('c:')) { const p = key.indexOf(':', 2); const c = key.slice(2, p), id = key.slice(p + 1); st[c] = st[c] || []; const i = st[c].findIndex(x => String(x.id) === id); if (i >= 0) st[c][i] = o.v; else st[c].push(o.v); }
    else st[key.slice(2)] = o.v;
  }

  async function pull() {
    let more = true, changedAny = false;
    while (more) {
      const res = await api('pull', null, { since: head });
      const cache = [];
      const pending = new Set(await allKeys('queue'));
      for (const r of res.records) {
        cache.push([r.rid, { seq: r.seq, ct: r.ct, iv: r.iv, del: r.del }]);
        const prev = byRid.get(r.rid);
        if (prev && prev.seq >= r.seq) continue;
        if (pending.has(r.rid)) { byRid.set(r.rid, { key: prev?.key, seq: prev?.seq || 0 }); continue; } // gestito al prossimo push come conflitto
        let o; try { o = await open(r.rid, r.ct, r.iv); } catch (e) { console.warn('record non decifrabile', r.rid); continue; }
        byRid.set(r.rid, { key: o.k, seq: r.seq });
        if (o.del || r.del) { if (shadow.delete(o.k)) changedAny = true; }
        else { const s = shadow.get(o.k); if (!s || s.json !== o.j) changedAny = true; shadow.set(o.k, { rid: r.rid, json: o.j, seq: r.seq, ts: o.t }); }
      }
      await putMany('recs', cache);
      if (res.records.length) head = Math.max(head, res.records[res.records.length - 1].seq);
      head = Math.max(head, Math.min(res.head, head || res.head));
      await kvSet('head', head);
      more = !!res.more;
    }
    if (changedAny) emitRemote();
  }
  function emitRemote() { onRemote && onRemote(currentState()); }

  /* ---------- Sblocco con Face ID / Touch ID (WebAuthn + estensione PRF) ----------
     La busta della chiave dati è chiusa da un secondo lucchetto: una chiave AES che si
     ricava SOLO dal segreto PRF della passkey, rilasciato dopo Face ID / Touch ID.
     Senza la passkey, né la copia locale né quella sul server bastano per aprire i dati. */
  let fresh = null; // busta appena aperta con Face ID in bioRegister: evita una seconda richiesta subito dopo
  const isLocked = wrap => { try { return JSON.parse(atob(wrap)).v === 'L1'; } catch (e) { return false; } };
  async function prfKey(secret, salt) {
    const base = await S.importKey('raw', secret, 'HKDF', false, ['deriveKey']);
    return S.deriveKey({ name: 'HKDF', hash: 'SHA-256', salt, info: enc.encode('powerme-unlock-v1') }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function prfEval(credId, salt) {
    const a = await navigator.credentials.get({ publicKey: { challenge: rnd(32), allowCredentials: [{ type: 'public-key', id: credId }], userVerification: 'required', timeout: 60000, extensions: { prf: { eval: { first: salt } } } } });
    const r = a && a.getClientExtensionResults && a.getClientExtensionResults().prf;
    if (!r || !r.results || !r.results.first) { const e = new Error('no_prf'); e.code = 'no_prf'; throw e; }
    return new Uint8Array(r.results.first);
  }
  async function lockWrap(wrap, credId, secret, salt) {
    const iv = rnd(12);
    const ct = await S.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode('powerme-lock:' + DEV.id) }, await prfKey(secret, salt), enc.encode(wrap));
    return btoa(JSON.stringify({ v: 'L1', c: b64(credId), s: b64(salt), iv: b64(iv), ct: b64(ct) }));
  }
  async function openLocked(locked) {
    const o = JSON.parse(atob(locked)), salt = unb64(o.s);
    const secret = await prfEval(unb64(o.c), salt);
    const pt = await S.decrypt({ name: 'AES-GCM', iv: unb64(o.iv), additionalData: enc.encode('powerme-lock:' + DEV.id) }, await prfKey(secret, salt), unb64(o.ct));
    return dec.decode(pt);
  }
  async function prfSupported() {
    if (!window.PublicKeyCredential || !(await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(() => false))) return false;
    try { if (PublicKeyCredential.getClientCapabilities) { const c = await PublicKeyCredential.getClientCapabilities(); if (c && c['extension:prf'] === false) return false; } } catch (e) {}
    return true;
  }
  /* Registra la passkey e chiude la busta con il secondo lucchetto. Lancia no_prf se il dispositivo non lo supporta. */
  async function bioRegister() {
    if (!(await prfSupported())) { const e = new Error('no_prf'); e.code = 'no_prf'; throw e; }
    const wrap = await kvGet('wrap');
    if (!wrap) throw new Error('Nessuna chiave da proteggere');
    const inner = isLocked(wrap) ? await openLocked(wrap) : wrap;
    const salt = rnd(32);
    const c = await navigator.credentials.create({ publicKey: { rp: { name: 'PowerMe' }, user: { id: rnd(16), name: 'powerme-' + DEV.id.slice(0, 6), displayName: 'PowerMe' }, challenge: rnd(32), pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'preferred' }, timeout: 60000, attestation: 'none', extensions: { prf: { eval: { first: salt } } } } });
    const credId = new Uint8Array(c.rawId);
    const ext = (c.getClientExtensionResults && c.getClientExtensionResults().prf) || {};
    if (ext.enabled === false) { const e = new Error('no_prf'); e.code = 'no_prf'; throw e; }
    // alcuni browser danno il segreto già alla creazione, altri solo al primo uso
    const secret = ext.results && ext.results.first ? new Uint8Array(ext.results.first) : await prfEval(credId, salt);
    const locked = await lockWrap(inner, credId, secret, salt);
    await kvSet('wrap', locked); await kvSet('lockPending', 1); fresh = inner;
    await tx('kv', 'readwrite', s => s.delete('bio'));
    await flushLock();
    return true;
  }
  /* Sostituisce sul server la busta in chiaro con quella chiusa (riprova a ogni sincronizzazione) */
  async function flushLock() {
    if (!(await kvGet('lockPending'))) return;
    const wrap = await kvGet('wrap'); if (!isLocked(wrap)) return;
    try { await api('setwrap', { wrap }); await tx('kv', 'readwrite', s => s.delete('lockPending')); }
    catch (e) { console.warn('busta protetta non ancora inviata al server', e.code || e.message); }
  }

  /* ---------- Flussi ---------- */
  async function configure(apiUrl) { API = apiUrl; await kvSet('api', apiUrl); }
  async function init(defaultApi) {
    API = defaultApi || (await kvGet('api')); DEV = await deviceKeys(false);
    const phase = DEV ? ((await kvGet('wrap')) ? 'locked' : ((await kvGet('phase')) || 'new')) : 'new';
    const w = DEV && (await kvGet('wrap'));
    return { phase, api: API, deviceId: DEV && DEV.id, protected: !!w && isLocked(w) };
  }
  async function setupFirst(token, name) {
    DEV = await deviceKeys(true);
    const dek = await S.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
    const ent = rnd(32), words = await mnemonicFromEntropy(ent), rk = await recoveryKeys(ent);
    const recoveryWrap = b64(await S.wrapKey('raw', dek, rk.kw, 'AES-KW'));
    const wrap = await wrapFor(dek, DEV.dhPub);
    await api('setup', { setupToken: token, device: { id: DEV.id, name, sigPub: DEV.sigPub, dhPub: DEV.dhPub }, recoveryVerifier: rk.verifier, recoveryWrap, wrap });
    await kvSet('wrap', wrap); await kvSet('name', name); await kvSet('head', 0);
    await useDek(dek);
    return words;
  }
  async function requestPairing(name) {
    DEV = await deviceKeys(true);
    const r = await api('register', { device: { id: DEV.id, name, sigPub: DEV.sigPub, dhPub: DEV.dhPub } });
    await kvSet('phase', 'pending'); await kvSet('name', name);
    return { status: r.status, code: await fingerprint(DEV.sigPub, DEV.dhPub) };
  }
  async function pairingCode() { return DEV ? fingerprint(DEV.sigPub, DEV.dhPub) : ''; }
  /* La busta ricevuta deve essere firmata dal dispositivo che ha approvato, e la firma deve riguardare
     proprio QUESTO dispositivo. Poi l'utente confronta il codice dell'approvante: così un server
     manomesso non può consegnare una chiave dati scelta da lui. */
  const approveMsg = (id, dhPub, wrap) => enc.encode('powerme-approve-v1\n' + id + '\n' + dhPub + '\n' + wrap);
  async function checkApproved() {
    const r = await api('me');
    if (r.status === 'approved' && r.wrap) {
      let o; try { o = JSON.parse(atob(r.wrap)); } catch (e) { o = null; }
      if (!o || o.v !== 'S1') { const e = new Error('unsigned_approval'); e.code = 'unsigned_approval'; throw e; }
      const pub = await S.importKey('raw', unb64(o.bs), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
      const ok = await S.verify({ name: 'ECDSA', hash: 'SHA-256' }, pub, unb64(o.sig), approveMsg(DEV.id, DEV.dhPub, o.w));
      if (!ok) { const e = new Error('bad_approval'); e.code = 'bad_approval'; throw e; }
      approval = { wrap: o.w, code: await fingerprint(o.bs, o.bd), name: String(o.n || '') };
      return 'verify';
    }
    return r.status;
  }
  let approval = null;
  /* Codice e nome del dispositivo che ha approvato, da confrontare a vista */
  function approverInfo() { return approval && { code: approval.code, name: approval.name }; }
  /* L'utente ha confermato che il codice è identico: solo ora la busta viene accettata */
  async function confirmApproval() {
    if (!approval) throw new Error('Nessuna approvazione da confermare');
    await kvSet('wrap', approval.wrap); await kvSet('phase', 'locked'); approval = null;
  }
  async function recover(words, name, revokeOthers) {
    const ent = await entropyFromMnemonic(words); const rk = await recoveryKeys(ent);
    DEV = await deviceKeys(true);
    const r = await api('recover', { device: { id: DEV.id, name, sigPub: DEV.sigPub, dhPub: DEV.dhPub }, proof: b64(rk.proof), revokeOthers: !!revokeOthers });
    const dek = await S.unwrapKey('raw', unb64(r.recoveryWrap), rk.kw, 'AES-KW', { name: 'AES-GCM' }, true, ['encrypt', 'decrypt']);
    const wrap = await wrapFor(dek, DEV.dhPub);
    await api('setwrap', { wrap });
    await kvSet('wrap', wrap); await kvSet('name', name); await kvSet('phase', 'locked'); await kvSet('head', 0);
    await putMany('recs', (await allKeys('recs')).map(k => [k, undefined]));
  }
  /* Passkey persa: con le 24 parole si ricollega lo STESSO dispositivo (nessun posto in più); poi va registrata una nuova passkey */
  async function rebindWithWords(words) {
    if (!DEV) throw new Error('Questo dispositivo non ha una chiave: usa Recupero.');
    const name = (await kvGet('name')) || 'Dispositivo';
    await recover(words, name, false);
  }
  /* Serve una nuova passkey? (busta ancora senza secondo lucchetto) */
  async function needsPasskey() { const w = await kvGet('wrap'); return !!w && !isLocked(w); }
  /* Sblocco: Face ID / Touch ID → segreto PRF → busta → chiave dati, cache locale, poi sincronizza */
  async function unlock() {
    const wrap = await kvGet('wrap');
    if (!isLocked(wrap)) { const e = new Error('needs_passkey'); e.code = 'needs_passkey'; throw e; }
    const inner = fresh || await openLocked(wrap); fresh = null;
    await useDek(await unwrapSelf(DEV, inner));
    await loadCache();
    try { await sync(); } catch (e) {}
    return currentState();
  }
  async function listDevices() {
    const r = await api('devices');
    for (const d of r.devices) { d.me = d.id === DEV.id; d.code = d.me ? await fingerprint(DEV.sigPub, DEV.dhPub) : await fingerprint(d.sigPub, d.dhPub); } // il codice di «questo» viene dalle chiavi locali, non dal server
    return r;
  }
  /* Approva un nuovo dispositivo: la busta è firmata con la chiave di firma di QUESTO dispositivo */
  async function approve(d) {
    const w = await wrapFor(K.dek, d.dhPub);
    const sig = await S.sign({ name: 'ECDSA', hash: 'SHA-256' }, DEV.sig.privateKey, approveMsg(d.id, d.dhPub, w));
    const wrap = btoa(JSON.stringify({ v: 'S1', w, bs: DEV.sigPub, bd: DEV.dhPub, n: String((await kvGet('name')) || '').slice(0, 40), sig: b64(sig) }));
    return api('approve', { id: d.id, wrap });
  }
  async function revoke(id) { return api('revoke', { id }); }
  async function icalPut(ics, key) { return api('icalput', { ics, key }); }
  async function icalOff() { return api('icaloff', {}); }
  async function exportEncrypted() { // copia locale cifrata (per backup manuale)
    const recs = await all('recs'), keys = await allKeys('recs');
    return JSON.stringify({ kind: 'powerme-local-backup', v: 1, at: Date.now(), head, records: keys.map((k, i) => Object.assign({ rid: k }, recs[i])) });
  }
  async function forget() { await wipeLocal(); }

  window.PM = {
    init, configure, setupFirst, requestPairing, pairingCode, checkApproved, approverInfo, confirmApproval, recover, rebindWithWords, needsPasskey, prfSupported, unlock, bioRegister, sync, changed,
    listDevices, approve, revoke, icalPut, icalOff, exportEncrypted, forget, fingerprint,
    get apiBase() { return API; },
    get deviceId() { return DEV && DEV.id; }, get lastOk() { return lastOk; }, get lastErr() { return lastErr; },
    set onRemote(f) { onRemote = f; }, set onConflict(f) { onConflict = f; }, set onStatus(f) { onStatus = f; },
    _test: { mnemonicFromEntropy, entropyFromMnemonic, explode, implode }
  };
})();
