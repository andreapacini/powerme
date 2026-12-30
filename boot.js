/* PowerMe · avvio: primo dispositivo, collegamento, recupero, sblocco con Face ID/Touch ID */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const G = $('gate'), B = $('gateBody');
  try { if (matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelector('.gbg').pauseAnimations(); } catch (e) {}
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CFG = window.PM_CONFIG || {};
  const guessName = () => { const u = navigator.userAgent; return /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) ? 'iPad' : /Mac/.test(u) ? 'Mac' : 'Dispositivo'; };
  const ERR = { bad_setup_token: 'Codice di configurazione non valido.', already_setup: 'PowerMe è già configurato: usa «Collega a PowerMe».', not_setup: 'PowerMe non è ancora configurato: usa «Primo dispositivo».', too_many_pending: 'Troppe richieste in attesa: approvale o rifiutale da un dispositivo autorizzato.', bad_recovery: 'Chiave di recupero non valida.', too_many_attempts: 'Troppi tentativi: riprova tra un\'ora.', max_devices: 'Hai già il numero massimo di dispositivi.', clock: 'L\'orologio di questo dispositivo non è corretto.', offline: 'Nessuna connessione con l\'archivio.' };
  const msg = e => ERR[e.code] || ERR[e.message] || e.message || 'Errore';

  function view(html) { B.innerHTML = html; G.hidden = false; const f = B.querySelector('input,button.btn.p'); f && f.focus(); }
  function err(t) { const e = B.querySelector('.gerr'); if (e) { e.textContent = t; e.hidden = !t; } }
  const busy = (b, on, lbl) => { if (!b) return; b.disabled = on; if (lbl) { b.dataset.l = b.dataset.l || b.textContent; b.textContent = on ? lbl : b.dataset.l; } };

  function home() {
    view('<p class="gsub">Questo dispositivo non è ancora collegato.</p>' +
      '<button class="gopt" data-go="pair"><b>Collega a PowerMe</b><span>Lo approvi da un altro dispositivo.</span></button>' +
      '<button class="gopt" data-go="setup"><b>Primo dispositivo</b><span>Configura da zero con il codice.</span></button>' +
      '<button class="gopt" data-go="recover"><b>Recupera con la chiave di 24 parole</b><span>Se hai perso gli altri dispositivi.</span></button>');
    B.querySelectorAll('[data-go]').forEach(b => b.onclick = () => ({ pair, setup, recover })[b.dataset.go]());
  }
  const nameFld = () => '<div class="fld"><label for="gName">Nome di questo dispositivo</label><input id="gName" value="' + esc(guessName()) + '" maxlength="40"></div>';
  const back = '<button class="btn g" data-back>Indietro</button>';
  const bindBack = () => { const b = B.querySelector('[data-back]'); if (b) b.onclick = home; };

  function setup() {
    view('<h1>Primo dispositivo</h1><p class="gsub">Crea la chiave dei dati su questo dispositivo. Il codice di configurazione è in <code>config.php</code> sul server.</p>' + nameFld() +
      '<div class="fld"><label for="gTok">Codice di configurazione</label><input id="gTok" autocomplete="off" autocapitalize="off" spellcheck="false"></div>' +
      '<p class="gerr" hidden></p><div class="gbtns">' + back + '<button class="btn p" id="gOk">Configura</button></div>');
    bindBack();
    $('gOk').onclick = async () => {
      const b = $('gOk'); err(''); busy(b, true, 'Configuro…');
      try { const words = await PM.setupFirst($('gTok').value.trim(), $('gName').value.trim()); showWords(words); }
      catch (e) { err(msg(e)); busy(b, false); }
    };
  }
  function showWords(words) {
    view('<h1>Chiave di recupero</h1><p class="gsub">Queste 24 parole sono l\'unico modo per recuperare i dati se perdi tutti i dispositivi. <b>Stampale e conservale in un posto sicuro.</b> Non verranno mostrate di nuovo e non sono salvate da nessuna parte.</p>' +
      '<ol class="gwords">' + words.map(w => '<li>' + esc(w) + '</li>').join('') + '</ol>' +
      '<label class="gchk"><input type="checkbox" id="gSaved"> Ho stampato le parole e le conservo in un posto sicuro</label>' +
      '<div class="gbtns"><button class="btn s" id="gPrint">Stampa</button><button class="btn p" id="gOk" disabled>Continua</button></div>');
    $('gPrint').onclick = () => window.print();
    $('gSaved').onchange = e => { $('gOk').disabled = !e.target.checked; };
    $('gOk').onclick = () => bio();
  }
  async function pair() {
    view('<h1>Collega a PowerMe</h1><p class="gsub">Questo dispositivo chiederà l\'accesso. Poi lo approvi da un dispositivo già autorizzato, in Impostazioni → Dispositivi.</p>' + nameFld() +
      '<p class="gerr" hidden></p><div class="gbtns">' + back + '<button class="btn p" id="gOk">Chiedi l\'accesso</button></div>');
    bindBack();
    $('gOk').onclick = async () => {
      const b = $('gOk'); err(''); busy(b, true, 'Invio…');
      try { const r = await PM.requestPairing($('gName').value.trim()); waiting(r.code); }
      catch (e) { err(msg(e)); busy(b, false); }
    };
  }
  let poll = null;
  async function waiting(code) {
    code = code || await PM.pairingCode();
    view('<h1>In attesa di approvazione</h1><p class="gsub">Su un dispositivo già autorizzato apri <b>Impostazioni → Dispositivi</b> e approva questo solo se il codice è identico:</p>' +
      '<div class="gcode">' + esc(code) + '</div><p class="note gwait">Controllo ogni 5 secondi…</p><p class="gerr" hidden></p>' +
      '<div class="gbtns"><button class="btn g" id="gReset">Annulla richiesta</button></div>');
    $('gReset').onclick = async () => { clearInterval(poll); await PM.forget(); location.reload(); };
    const check = async () => {
      try { const s = await PM.checkApproved(); if (s === 'verify') { clearInterval(poll); verifyApprover(); } else if (s === 'revoked') { clearInterval(poll); err('Richiesta rifiutata.'); } }
      catch (e) {
        if (e.code === 'unknown_device') { clearInterval(poll); err('Richiesta scaduta o rifiutata: annullala e riprova.'); }
        else if (e.code === 'unsigned_approval' || e.code === 'bad_approval') { clearInterval(poll); err(e.code === 'unsigned_approval' ? 'Approvazione non firmata: aggiorna PowerMe sul dispositivo che approva (ricarica la pagina), poi annulla e riprova.' : 'Approvazione non valida: potrebbe essere un tentativo di manomissione. Annulla la richiesta e riprova.'); }
      }
    };
    clearInterval(poll); poll = setInterval(check, 5000); check();
  }
  /* Secondo controllo: il codice del dispositivo che ha approvato deve essere identico a quello che mostra lui */
  function verifyApprover() {
    const a = PM.approverInfo();
    view('<h1>Controlla chi ti ha approvato</h1><p class="gsub">Questo dispositivo è stato approvato' + (a.name ? ' da «' + esc(a.name) + '»' : '') + '. Sul dispositivo che hai usato per approvare, in <b>Impostazioni → Dispositivi</b>, il codice di «questo» deve essere identico a:</p>' +
      '<div class="gcode">' + esc(a.code) + '</div><p class="gerr" hidden></p>' +
      '<div class="gbtns"><button class="btn g" id="gNo">È diverso</button><button class="btn p" id="gOk">Sì, è identico</button></div>');
    $('gNo').onclick = async () => { await PM.forget(); view('<h1>Collegamento annullato</h1><p class="gsub">Il codice non corrispondeva: qualcuno potrebbe aver tentato di manomettere il collegamento. Revoca questo dispositivo da quello autorizzato e riprova.</p><div class="gbtns"><button class="btn p" id="gOk">Ricomincia</button></div>'); $('gOk').onclick = () => location.reload(); };
    $('gOk').onclick = async () => { try { await PM.confirmApproval(); bio(); } catch (e) { err(msg(e)); } };
  }
  function recover() {
    view('<h1>Recupero</h1><p class="gsub">Scrivi le 24 parole della chiave di recupero, separate da spazi.</p>' + nameFld() +
      '<div class="fld"><label for="gWords">Chiave di recupero</label><textarea id="gWords" rows="4" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></div>' +
      '<label class="gchk"><input type="checkbox" id="gRevoke"> Revoca tutti gli altri dispositivi (se li hai persi)</label>' +
      '<p class="gerr" hidden></p><div class="gbtns">' + back + '<button class="btn p" id="gOk">Recupera</button></div>');
    bindBack();
    $('gOk').onclick = async () => {
      const b = $('gOk'); err(''); busy(b, true, 'Recupero…');
      try { await PM.recover($('gWords').value, $('gName').value.trim(), $('gRevoke').checked); bio(); }
      catch (e) { err(e.code === 'max_devices' ? 'Hai già 3 dispositivi: spunta «Revoca tutti gli altri dispositivi» oppure revocane uno da un dispositivo autorizzato.' : msg(e)); busy(b, false); }
    };
  }
  /* Passkey obbligatoria: senza Face ID / Touch ID (PRF) i dati di questo dispositivo non si aprono */
  async function bio() {
    view('<h1>Proteggi con Face ID / Touch ID</h1><p class="gsub">Da ora PowerMe si apre solo con Face ID o Touch ID su questo dispositivo: senza, nessuno può leggere i dati salvati qui, nemmeno con il dispositivo in mano.</p><p class="gerr" hidden></p>' +
      '<div class="gbtns"><button class="btn p" id="gOk">Attiva</button></div>');
    $('gOk').onclick = async () => {
      const b = $('gOk'); err(''); busy(b, true, 'Attivo…');
      try { await PM.bioRegister(); unlock(); }
      catch (e) { busy(b, false); err(e.code === 'no_prf' ? 'Questo browser non supporta lo sblocco protetto con Face ID / Touch ID. Serve Safari su iOS 18 / macOS 15 o successivi, oppure Chrome aggiornato con il gestore password di Google.' : e.name === 'NotAllowedError' ? 'Attivazione annullata: riprova.' : 'Attivazione non riuscita: ' + msg(e)); }
    };
  }
  function locked() {
    view('<div class="glock"><p class="gsub">Bloccato.</p><p class="gerr" hidden></p><div class="gbtns"><button class="btn p" id="gOk">Passkey</button><button class="btn s" id="gLost" title="Sblocca con le 24 parole">Recupera</button></div></div>');
    $('gOk').onclick = () => unlock();
    $('gLost').onclick = e => { e.preventDefault(); rebind(); };
    setTimeout(() => unlock(), 50);
  }
  function rebind() {
    view('<h1>Sblocca con le 24 parole</h1><p class="gsub">Usa questa strada solo se la passkey di Face ID / Touch ID è andata persa. Questo dispositivo resta collegato e non occupa un posto in più; dopo potrai registrare una nuova passkey.</p>' +
      '<div class="fld"><label for="gWords">Chiave di recupero</label><textarea id="gWords" rows="4" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea></div>' +
      '<p class="gerr" hidden></p><div class="gbtns"><button class="btn g" id="gBack">Indietro</button><button class="btn p" id="gOk">Sblocca</button></div>');
    $('gBack').onclick = () => locked();
    $('gOk').onclick = async () => {
      const b = $('gOk'); err(''); busy(b, true, 'Verifica…');
      try { await PM.rebindWithWords($('gWords').value); bio(); }
      catch (e) { err(e.code === 'bad_recovery' ? 'Le parole non sono corrette.' : e.code === 'too_many_attempts' ? 'Troppi tentativi: riprova tra un\'ora.' : msg(e)); busy(b, false); }
    };
  }
  async function unlock() {
    const b = $('gOk'); busy(b, true, 'Sblocco…'); err('');
    try {
      const st = await PM.unlock();
      window.__PM_ST = st;
      G.hidden = true; document.body.classList.remove('gated'); try { document.querySelector('meta[name=theme-color]').content = '#efefdf'; } catch (e) {} try { document.querySelector('.gbg').pauseAnimations(); } catch (e) {}
      startApp();
    } catch (e) {
      if (e.code === 'needs_passkey') return bio();
      busy(b, false);
      err(e.name === 'NotAllowedError' ? 'Sblocco annullato.' : e.code === 'no_prf' ? 'Questa passkey non può aprire i dati: usa «Recupera» con le 24 parole e registrane una nuova.' : 'Impossibile aprire i dati: ' + msg(e));
    }
  }
  let started = false;
  function startApp() {
    if (started) return; started = true;
    PM.onRemote = s => window.__pmApply && window.__pmApply(s);
    PM.onConflict = c => window.toast && window.toast(c.who === 'remote' ? 'Sostituita da una modifica più recente fatta su un altro dispositivo' : 'Sovrascritta una modifica meno recente di un altro dispositivo', c.restore);
    PM.onStatus = s => { document.body.dataset.sync = s; if (s === 'revoked') { G.hidden = false; view('<h1>Accesso revocato</h1><p class="gsub">Questo dispositivo non è più autorizzato.</p><div class="gbtns"><button class="btn p" id="gOk">Ricollega</button></div>'); $('gOk').onclick = async () => { await PM.forget(); location.reload(); }; } };
    const s = document.createElement('script'); s.src = 'app.js?v=' + (CFG.version || '1'); document.body.appendChild(s);
    const tick = () => { if (document.visibilityState === 'visible') PM.sync(); };
    setInterval(tick, 60000); document.addEventListener('visibilitychange', tick); addEventListener('online', tick);
  }

  let boot = {};
  (async function () {
    if (!window.crypto || !crypto.subtle || !window.indexedDB) { view('<p class="gsub">Questo browser non supporta la cifratura necessaria.</p>'); return; }
    boot = await PM.init(CFG.api || '');
    if (boot.phase === 'locked') { if (boot.protected) locked(); else bio(); }
    else if (boot.phase === 'pending') waiting();
    else home();
  })();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
