{
const PM_VERS='7.0.88';
/* ---------- icone (Iconoir/Lucide, tratto 1.5) ---------- */
const ICO={check:'<path d="M5 13l4 4L19 7"/>',flusso:'<rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="15" width="6" height="6" rx="1.5"/><path d="M9 6h6M6 9v6a3 3 0 003 3h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',cartella:'<path d="M3 7.5V18a1.5 1.5 0 001.5 1.5h15A1.5 1.5 0 0021 18V9a1.5 1.5 0 00-1.5-1.5h-7.6L10 5H4.5A1.5 1.5 0 003 6.5z"/>',fulmine:'<path d="M14.5 1.5L6 13.2h5.2L9.5 22.5 18 10.6h-5.3z"/>',lista:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',kanban:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>',todo:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l1.5 1.5L11 8M7 15l1.5 1.5L11 13M13 9h6M13 15h6"/>',cerca:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',calendario:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/>',web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 4 6 4 9s-1.5 6.4-4 9c-2.5-2.6-4-6-4-9s1.5-6.4 4-9z"/>',server:'<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/>',euro:'<path d="M18 7a7 7 0 100 10M4 10h9M4 14h7"/>',listino:'<path d="M6 3h9l3 3v15H6z"/><path d="M15 3v3h3M9 11h6M9 15h6"/>',download:'<path d="M12 3v12m0 0l-4-4m4 4l4-4"/><path d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"/>',consumi:'<path d="M4 20V10M10 20V4M16 20v-7M22 20V13"/>',portafoglio:'<path d="M19 20H5a2 2 0 01-2-2V9a2 2 0 012-2h14a2 2 0 012 2v9a2 2 0 01-2 2z"/><path d="M16.5 14.25a.75.75 0 100-1.5.75.75 0 000 1.5z" fill="currentColor"/><path d="M18 7V5.6a2 2 0 00-2.52-1.93L4.48 6.67A2 2 0 003 8.6V9"/>',tutto:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',plus:'<path d="M12 5v14M5 12h14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',copia:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/>',avviso:'<path d="M12 3L2 20h20L12 3z"/><path d="M12 10v4M12 17h.01"/>',ore:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'};
const ico=(n,s)=>'<svg class="ico" width="'+(s||18)+'" height="'+(s||18)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+(ICO[n]||ICO.tutto)+'</svg>';

/* ---------- costanti ---------- */
const BU={UX:{n:'Web design',i:'web'},CNS:{n:'Pacchetti CNS',i:'ore'},HST:{n:'Hosting',i:'server'},IGY:{n:'Coworking',i:'tutto'}};
const TIPI={completo:{n:'Progetto completo',bu:'UX',sop:'ux_completo'},semplice:{n:'Progetto semplice',bu:'UX',sop:'ux_semplice'},pac:{n:'Pacchetto CNS',bu:'CNS',sop:'pac'},hosting:{n:'Hosting',bu:'HST',sop:'hst_nuovo'},coworker:{n:'Coworker',bu:'IGY',sop:'igy_onboarding'}};
const FST={contab:'Contabilizzata',dafare:'Da fare',fatta:'Fatta'};
const PST={lead:'Lead',bozza:'Bozza',inviato:'Inviato',accettato:'Accettato',rifiutato:'Rifiutato'};
const LKBU={trello:'CNS',pacmod:'CNS',compensi:'UX',ade:'UX',calcow:'IGY',recensione:'IGY'};
const LK=[['trello','Bacheca Trello progetti aperti'],['cal','Google Calendar'],['todoist','Todoist'],['tt','TrackingTime'],['compensi','Foglio calcola compensi'],['ade','Verifica P.IVA (Agenzia delle Entrate)'],['pacmod','Foglio modello pacchetti CNS'],['calcow','Calendario condiviso coworking (welcome email IGY)'],['recensione','Recensione Il Grande YEAH (email di saluto IGY)']];
const L=new Proxy({},{get:(_,k)=>{if(typeof k!=='string')return undefined;let v='';try{v=((st.set&&st.set.links)||{})[k]||''}catch(e){}return v||((window.PM_DEMO_DEF&&PM_DEMO_DEF.links)||{})[k]||''}});
const LNK=v=>v&&v[0]==='@'?L[v.slice(1)]:(v||'');
const SOPFULL={preventivo:'Nuovo preventivo',ux_completo:'Nuovo progetto completo',ux_semplice:'Nuovo progetto semplice',ux_end:'Chiusura progetto',pac:'Nuovo pacchetto ore',pac_rinnovo:'Rinnovo pacchetto ore',pac_off:'Chiusura pacchetto ore',hst_nuovo:'Nuovo hosting',hst_rinnovo:'Rinnovo hosting',hst_off:'Disattivazione hosting',igy_onboarding:'Onboarding coworker',igy_rinnovo:'Rinnovo contratto coworker',igy_offboarding:'Offboarding coworker'};
const COLAB={inviati:'COL INV',accettati:'COL ACC',doing:'COL DEV'};
const SOPAB={preventivo:'NEW PREV',pac:'CNS START',pac_rinnovo:'CNS RINN',pac_off:'CNS END',hst_nuovo:'HST START',hst_rinnovo:'HST RINN',hst_off:'HST END',ux_completo:'UX START CMPL',ux_semplice:'UX START',ux_end:'UX END',igy_onboarding:'IGY START',igy_rinnovo:'IGY RINN',igy_offboarding:'IGY END'};
const S=(t,s,l)=>({t,s,l:l||''});
const DEF_SOPS={
 preventivo:{n:'Nuovo preventivo',steps:[S('Drive','Duplica il template (pulsante in Nuovo preventivo)'),S('Drive','Compila il documento ed esporta il PDF'),S('Calendar','Fissa call con il cliente','@cal'),S('Mail','Invia il PDF a fine call, con esempi di lavori simili'),S('App','Segna inviato (follow-up automatico)')]},
 ux_semplice:{n:'Nuovo progetto semplice',steps:[S('TrackingTime','Seleziona progetto (nome cliente)','@tt'),S('TrackingTime','Aggiungi compito'),S('Drive AP2*','Sul foglio drive: inserisci nome cliente, descrizione, importo, eventuali costi nella colonna dedicata'),S('Todoist','Togli etichetta "da contabilizzare"','@todoist'),S('FattureInCloud','Emetti fattura (se pagamento anticipato)')]},
 ux_completo:{n:'Nuovo progetto completo',steps:[S('Drive','Foglio "calcola compensi": inserisci importo totale','@compensi'),S('Drive','Segna effort ore, acconto, saldo'),S('TrackingTime','Seleziona progetto (nome cliente)','@tt'),S('TrackingTime','Aggiungi compito (es. sito wp)'),S('TrackingTime','Informazioni: inserisci tempo stimato'),S('TrackingTime','Se non è cliente diretto, indica il nome del cliente finale'),S('Drive AP2*','Sul foglio drive: inserisci nome cliente, descrizione, importo, indica il totale nella colonna note, segna eventuali costi nella colonna dedicata'),S('Drive AP2*','Se c\'è provvigione: costo nelle note + riga a parte per il costo'),S('Drive AP2*','Se c\'è stampa: costo vivo nella stessa riga'),S('Drive HST2*','Se c\'è nuovo hosting: nuova riga con servizi e prezzo rinnovo'),S('Drive','Archivia il preventivo firmato in "preventivi accettati"'),S('FattureInCloud','Se nuovo cliente: verifica P.IVA su ADE e salva anagrafica','@ade'),S('FattureInCloud','Emetti fattura acconto'),S('FattureInCloud','Invia fattura acconto'),S('Drive AP2*','Cancella o sposta la riga dell\'acconto'),S('App','Sposta in sviluppo e aggiorna deadline e note (link risorse)'),S('Todoist','Crea un task per ogni macroattività del preventivo','@todoist'),S('Calendar','Aggiungi le scadenze intermedie (tranne la deadline)','@cal')]},
 pac:{n:'Nuovo pacchetto ore',steps:[S('TrackingTime','Seleziona progetto (nome cliente)','@tt'),S('TrackingTime','Crea compito (es. pac 15h rif 01)'),S('TrackingTime','Inserisci tempo stimato'),S('Drive','Condividi: cambia permessi per inviare il link'),S('FattureInCloud','Crea fattura (duplica dalla più recente), "RIF" in descrizione'),S('Chrome','Aggiungi ai preferiti (cartella CNS)'),S('Todoist','Pianifica task','@todoist'),S('Mail','Invia fattura e link al report condiviso')]},
 hst_nuovo:{n:'Nuovo hosting (da definire)',steps:[]},
 pac_rinnovo:{n:'CNS RINN',steps:[S('TrackingTime','Crea il timer TrackingTime','@tt'),S('Drive','Nuovo foglio ore: duplica dal più recente'),S('Drive','Se c\'è extra effort dal pacchetto precedente: prima riga con link e ore già usate'),S('FattureInCloud','Crea la fattura con "RIF" in descrizione'),S('Mail','Invia fattura e link al report condiviso')]},
 pac_off:{n:'CNS END',steps:[S('TrackingTime','Archivia progetto e compito','@tt'),S('Chrome','Togli dai preferiti (cartella CNS)')]},
 ux_end:{n:'UX END',steps:[S('TrackingTime','Chiudi il timer del progetto','@tt'),S('Calendar','Programma il follow-up per la referenza','@cal'),S('Portfolio','Pubblica la case history'),S('Backup','Copia su SSD in doppia copia')]},
 igy_onboarding:{n:'IGY onboarding',steps:[]},
 igy_rinnovo:{n:'IGY rinnovo contratto',steps:[]},
 igy_offboarding:{n:'IGY offboarding',steps:[]}
};
const DEF_MODELLI=[
 {id:'m1',cat:'UX',nome:'UX Sito Web',tipo:'completo',doc:''},
 {id:'m2',cat:'UX',nome:'UX Email Marketing annuale',tipo:'ricorrente',doc:''},
 {id:'m3',cat:'CNS',nome:'CNS Pacchetti Consuntivo',tipo:'pac',doc:''},
 {id:'m4',cat:'HST',nome:'HST Web Hosting',tipo:'hosting',doc:''},
 {id:'m5',cat:'HST',nome:'HST VPS con assistenza sistemistica',tipo:'hosting',doc:''},
 {id:'m6',cat:'HST',nome:'HST Piattaforma Whistleblowing',tipo:'hosting',doc:''},
 {id:'m7',cat:'HST',nome:'HST Web Accessibility',tipo:'hosting',doc:''},
 {id:'m8',cat:'UX',nome:'Lista prezzi',tipo:'semplice',doc:''}
];
const DEF={v:1,
set:{tariffa:(window.PM_DEMO_DEF&&PM_DEMO_DEF.tariffa)||0,acconto:30,settimane:5,follow:7,cartella:(window.PM_DEMO_DEF&&PM_DEMO_DEF.cartella)||''},sops:DEF_SOPS,modelli:[],modelliV2:0,prev:[],prog:[],fat:[],costi:[],clienti:[],anaV:[],anaA:[],anaD:[],seq:1};

/* ---------- stato e persistenza (solo nel browser di Andrea) ---------- */
/* Lo stato arriva decifrato da pm-sync.js (boot.js) e torna cifrato a ogni save() */
let st=Object.assign(JSON.parse(JSON.stringify(DEF)),window.__PM_ST||{}), persistOk=true;
/* Adegua i dati alla specifica delle card (02/12/2026): PAC → CNS, servizi HST, preventivi accettati */
function migrate(S){try{const r=S.sops&&S.sops.pac_rinnovo;if(r)(r.steps||[]).forEach(x=>{if(x.s==='Crea il compito con il RIF e inserisci il tempo stimato')x.s='Crea il timer TrackingTime'})}catch(e){}try{const sp=S.sops&&S.sops.pac;if(sp&&!sp._v2){const O=sp.steps||[],rm=x=>/^Duplica dal file più recente|^Se c'è extra effort dal pacchetto precedente/.test(x.s||''),tail=['Chrome','Todoist','Mail'];const keep=O.map((x,i)=>[x,i]).filter(([x])=>!rm(x));const pick=t=>keep.filter(([x])=>x.t===t&&tail.includes(t));const N=keep.filter(([x])=>!tail.includes(x.t)).concat(...tail.map(pick));sp.steps=N.map(([x])=>x);if(/New pacchetto ore a consuntivo/i.test(sp.n||''))sp.n='Nuovo pacchetto ore';(S.prog||[]).forEach(p=>{const c=p.checks&&p.checks.pac;if(!c)return;const nc={};N.forEach(([,oi],ni)=>{if(c[oi])nc[ni]=true});p.checks.pac=nc});sp._v2=1}Object.values(S.sops||{}).forEach(o=>{if(o&&o.n)o.n=o.n.replace(/^New /,'Nuovo ')});['pac_rinnovo','pac_off','ux_end'].forEach(k=>{const o=S.sops&&S.sops[k];if(o&&o.n)o.n=o.n.replace('PAC RINN','CNS RINN').replace('PAC END','CNS END').replace('PRJ END','UX END')})}catch(e){}if(S.sops&&S.sops.ux_semplice&&!(S.sops.ux_semplice.steps||[]).some(x=>x.t==='FattureInCloud'&&/^Emetti fattura/i.test(x.s||'')))S.sops.ux_semplice.steps.push({t:'FattureInCloud',s:'Emetti fattura (se pagamento anticipato)',l:''});if(S.colSop&&S.colSop.conclusi)delete S.colSop.conclusi;(S.prog||[]).forEach(p=>{if(p.bu==='IGY'&&p.servizio&&p.titolo!==p.servizio)p.titolo=p.servizio});if(S.sops&&S.sops.igy_onboarding&&/da definire/.test(S.sops.igy_onboarding.n||''))S.sops.igy_onboarding.n='IGY onboarding';['igy_rinnovo','igy_offboarding'].forEach(k=>{if(S.sops&&S.sops[k])S.sops[k].n=S.sops[k].n.replace(/ \(da definire\)/,'')});Object.values(S.sops||{}).forEach(q=>(q.steps||[]).forEach(x=>{if(x.t==='Drive AP2*'&&/^Archivia il preventivo firmato/.test(x.s||''))x.t='Drive'}));const P=b=>b==='PAC'?'CNS':b;{let mx=0;const ids={};(S.prog||[]).forEach(p=>{if(p.igyId)mx=Math.max(mx,parseInt(String(p.igyId).replace(/\D/g,''),10)||0)});(S.prog||[]).forEach(p=>{if((p.bu==='IGY'||p.tipo==='coworker')&&!p.igyId){const c=String(p.cliente||'').trim().toLowerCase();p.igyId=ids[c]||('IGY'+String(++mx).padStart(3,'0'));ids[c]=p.igyId}})}(S.prog||[]).forEach(p=>{if(!p.pagamento&&!(p.righe&&p.righe.length)&&!p.parentId){const fs=(S.fat||[]).filter(f=>f.progettoId===p.id);if(fs.length)p.pagamento=fs.some(f=>f.tipo==='acconto')?'acc':fs.some(f=>f.stato==='contab')?'fine':'ant'}});(S.fat||[]).forEach(f=>{if(P(f.bu)==='CNS'&&f.desc!=null&&!/RIF\s?\d/i.test(f.desc)){const q=(S.prog||[]).find(x=>x.id===f.progettoId);if(q)f.desc=(f.desc+' RIF'+String(q.rif||'01').padStart(2,'0')).trim()}});
 (S.prog||[]).forEach(p=>{p.bu=P(p.bu);if(p.tipo==='ricorrente'){p.tipo='pac';p.bu='CNS';p.sop='pac'}
  if(p.bu==='CNS'){p.rif=String(parseInt(p.rif,10)||1).padStart(2,'0');p.storico=p.storico||[];p.rifData=p.rifData||p.creato||''}
  if(p.bu==='HST'){p.servizi=(p.servizi||[]).map(x=>({Hosting:'Web hosting',Database:'DB',Accessibility:'AccessiWeb'})[x]||x);p.storico=p.storico||[]}
  if(p.bu==='IGY'){p.servizio=p.servizio||p.titolo;p.storico=p.storico||[];try{if((p.per||0)>0&&p.storico.length===(p.per||0)){/* qui IGYSERV e num non esistono ancora: valori scritti a mano */const N=v=>parseFloat(String(v==null?'':v).replace(',','.'))||0,f0=(S.fat||[]).filter(f=>f.progettoId===p.id&&!(f.per||0)),ds=f0.map(f=>String(f.desc||'')).join(' ').toLowerCase(),sv=['Abbonamento mensile','Abbonamento trimestrale','Abbonamento semestrale','Giornaliero','Free pass','Settimanale','Sala riunioni giornata intera','Sala riunioni mezza giornata','Carnet 5 ingressi','Carnet 10 ingressi'].find(n=>ds.includes(n.toLowerCase()));p.storico.unshift({servizio:sv||p.servizio,data:p.attivazione||p.inizio||p.creato,al:p.storico[0].data,importo:f0.reduce((a,f)=>a+(typeof f.importo==='number'?f.importo:N(f.importo)),0),ivaEsc:f0.length?f0[0].ivaEsc===true:p.ivaEsc===true,rc:f0.length?!!f0[0].rc:!!p.rc})}}catch(e){}if(!p.pagFuori&&p.storico.length&&!(S.fat||[]).some(f=>f.progettoId===p.id))p.pagFuori={0:true,[p.per||0]:true};/* importate e poi rinnovate nell'app: il primo periodo resta pagato fuori app */if(p.storico.length>1&&!(p.pagFuori&&(0 in p.pagFuori))&&!(S.fat||[]).some(f=>f.progettoId===p.id&&!(f.per||0))){p.pagFuori=p.pagFuori||{};p.pagFuori[0]=true}}
  if(p.col==='accettati')p.col={UX:'doing',CNS:'ricorrenti',IGY:'coworkers',HST:'ricorrenti'}[p.bu]||'doing';
  p.creato=p.creato||''});
 ['fat','costi','notule'].forEach(k=>(S[k]||[]).forEach(x=>{x.bu=P(x.bu)}));
 (S.modelli||[]).forEach(m=>{if(m.cat==='PAC'){m.cat='CNS';m.nome=String(m.nome).replace(/^PAC\s+/,'CNS ')}});
 (S.prev||[]).forEach(p=>{if(p.stato==='bozza')p.stato='inviato'});
 return S}
migrate(st);
if(!st.set.links&&window.PM_DEMO_DEF&&PM_DEMO_DEF.links)st.set.links=Object.assign({},PM_DEMO_DEF.links);if(st.set.cartella==null)st.set.cartella=(window.PM_DEMO_DEF&&PM_DEMO_DEF.cartella)||'';
if(!st.set.dirs){const y=new Date().getFullYear();st.set.dirs={[y]:{prev:st.set.cartella||'',job:st.set.job||'',cns:''}}}
st.prog.forEach(p=>{if(p.tipo==='coworker'){if(p.col==='ricorrenti')p.col='coworkers';if(!p.igyTipo)p.igyTipo='fisso'}if((p.tipo==='hosting'||p.tipo==='coworker')&&!p.cadenza)p.cadenza=p.tipo==='hosting'?12:1;if(!p.col)p.col=p.stato==='completato'?'conclusi':(p.tipo==='pac'?'ricorrenti':'doing');if(!p.labels)p.labels=[]});st.prev.forEach(p=>{if(!p.labels)p.labels=[]});
if(!st.sopComplV2){st.sops.ux_completo=JSON.parse(JSON.stringify(DEF_SOPS.ux_completo));st.prog.forEach(p=>{const c=p.checks&&p.checks.ux_completo;if(c){const n={};Object.keys(c).forEach(i=>{i=+i;if(i<16)n[i]=c[i];else if(i===16)n[16]=c[16]&&c[17]&&c[18];else if(i>18)n[i-2]=c[i]});p.checks.ux_completo=n}});st.sopComplV2=1}
st.modelli.forEach(m=>{if(m.id==='m2'&&m.tipo==='semplice')m.tipo='ricorrente'});
if(!st.listino)st.listino=((window.PM_DEMO_DEF&&PM_DEMO_DEF.listino)||[]);
if(!st.sopPrevV2){st.sops.preventivo=JSON.parse(JSON.stringify(DEF_SOPS.preventivo));st.sopPrevV2=1}
if(!st.modelliV2){st.modelli=JSON.parse(JSON.stringify(DEF_MODELLI));const MD=(window.PM_DEMO_DEF&&PM_DEMO_DEF.modelli)||{};st.modelli.forEach(m=>{if(MD[m.id])m.doc=MD[m.id]});st.modelliV2=1}
st.sops=Object.assign({},JSON.parse(JSON.stringify(DEF_SOPS)),st.sops||{});
function syncPdf(){const st0=(st.sops||{}).ux_completo;if(!st0)return;const i=(st0.steps||[]).findIndex(x=>/^Archivia il preventivo firmato/.test(x.s||''));if(i<0)return;(st.prog||[]).forEach(p=>{if(String(p.pdfFirmato||'').trim()&&projKey(p)==='ux_completo'){p.checks=p.checks||{};p.checks.ux_completo=p.checks.ux_completo||{};p.checks.ux_completo[i]=true}})}
const save=()=>{dDirty=null;try{syncPdf()}catch(e){}try{syncImp()}catch(e){}try{syncCli()}catch(e){console.error(e)}setTimeout(()=>{try{toastCheck()}catch(e){}},0);try{window.PM&&PM.changed(st);persistOk=true}catch(e){persistOk=false}try{calSoon()}catch(e){}};
window.__pmApply=s=>{st=migrate(Object.assign(JSON.parse(JSON.stringify(DEF)),s));try{syncCli()}catch(e){console.error(e)}render();if(document.body.classList.contains('open')&&typeof dState!=='undefined'&&dState&&dState.id){const o=dState.k==='cli'?cliBy(dState.id):find(dState.k,dState.id);if(!o)closeDrawer()}};
const ui={filter:{},q:{},period:'anno',modello:null,draft:null};

/* ---------- utilità ---------- */
const $=id=>document.getElementById(id);
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isFinite(n)?n:0};
const eur=n=>{n=Math.round((+n||0)*100)/100;const neg=n<0,a=Math.abs(n),i=Math.floor(a),d=Math.round((a-i)*100);return (neg?'-':'')+String(i).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(d?','+String(d).padStart(2,'0'):'')+' €'};
const ecost=n=>n?'−'+eur(Math.abs(n)):'0 €';
const iso=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const today=()=>iso(new Date());
const addMonths=(s,n)=>{const b=new Date(s+'T12:00'),y=b.getFullYear(),m=b.getMonth()+n;return iso(new Date(y,m,Math.min(b.getDate(),new Date(y,m+1,0).getDate()),12))};
const addDays=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const fd=s=>s?s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4):'—';
const secondWed=()=>{const d=new Date();let c=0;while(c<2){d.setDate(d.getDate()+1);if(d.getDay()===3)c++}return iso(d)};
const totVoci=v=>v.reduce((a,x)=>a+(x.ore!=null&&x.ore!==''?num(x.ore)*st.set.tariffa:num(x.imp)),0);
const REGT=/TrackingTime|Drive|FattureInCloud|Todoist/;
/* Contabilizzato (03/12/2026): passi della SOP "Preventivi accettati" (o SOP rinnovo) spuntati + step Contabilizza da listino fatto (fatture create). Le card nate insieme a un progetto UX seguono il progetto. */
const RINN_SOP=bu=>['Aggiorna scadenza'].concat(bu==='CNS'?['TrackingTime: crea nuovo timer']:[],['Drive: segna pagamenti, costi e provvigioni','FattureInCloud: fattura da emettere']);
const contabSteps=p=>p.rinnovoAperto?RINN_SOP(p.bu):colSop(COLS.find(c=>c.k==='accettati'));
const contabKey=p=>p.rinnovoAperto?'rinnovo':'accettati';
/* passi che restano validi dopo un rinnovo (non vanno rifatti) */
const RINN_KEEP=/preferiti|Aggiungi link al file condiviso|Condividi: cambia permessi|Pianifica task/i;
const openFat=o=>st.fat.filter(f=>f.progettoId===o.id&&!(f.stato==='contab'&&f.tipo==='rinnovo')&&!(f.stato==='fatta'&&f.incassata)).length;
function endPrep(o){let n=0;st.fat.forEach(f=>{if(f.progettoId===o.id&&f.stato==='contab'&&f.tipo!=='rinnovo'){f.stato='dafare';f.data=today();n++}});return n}
const uxEndSteps=o=>((st.sops.ux_end||{steps:[]}).steps||[]).map((s,i)=>({s,i})).filter(x=>!(x.s.t==='Portfolio'&&o.tipo!=='completo'));
const uxEndReq=o=>{const nf=openFat(o),ch=(o.checks||{}).ux_end||{};return[{f:'@fat',l:nf?(nf===1?'1 fattura da emettere o incassare':nf+' fatture da emettere o incassare'):'fatture emesse e incassate',ok:!nf,auto:1}].concat(uxEndSteps(o).map(x=>({f:'@end',l:x.s.s.charAt(0).toLowerCase()+x.s.s.slice(1),ok:x.s.o?true:!!ch[x.i],opt:x.s.o?1:0,x})))};
const stepReq=(o,k)=>{const ch=(o.checks||{})[k]||{};return((st.sops[k]||{steps:[]}).steps||[]).map((s,i)=>{if(fatStep(s)){const pv=k==='pac_rinnovo'&&o.pagamento==='fine',L=pv?st.fat.filter(f=>f.progettoId===o.id&&(f.per||0)===curPer(o)-1):startFats(o,startPer(k,o));if(!L.length)return null;const ok=fatsOk(L),rp=pv?' del periodo precedente':'';return{f:'@fat',l:ok?'fattura'+rp+' emessa e incassata':'emetti e incassa la fattura'+rp,ok,auto:1,fl:L,i,s}}if(invStep(s)&&noInv(o,k))return null;return{f:'@'+k,l:s.s.charAt(0).toLowerCase()+s.s.slice(1),ok:s.o?true:!!ch[i],opt:s.o?1:0,i,s}}).filter(Boolean).sort((a,b)=>(b.f==='@fat')-(a.f==='@fat'))};
const fatReq=o=>{const nf=openFat(o);return{f:'@fat',l:nf?(nf===1?'1 fattura da emettere o incassare':nf+' fatture da emettere o incassare'):'fatture emesse e incassate',ok:!nf,auto:1}};
const pacRnReq=o=>curPer(o)>0?stepReq(o,'pac_rinnovo'):[];
const pacOffReq=o=>[fatReq(o)].concat(stepReq(o,'pac_off'));
const prg=r=>{r=r.filter(x=>!x.opt);return{d:r.filter(x=>x.ok).length,t:r.length}};
const uxEndProg=o=>prg(uxEndReq(o));
const projKey=p=>p.sop||(TIPI[p.tipo]||{}).sop;
const sopTT=k=>((st.sops[k]||{steps:[]}).steps||[]).some(x=>x.t==='TrackingTime');
const isContab=p=>{if(p.parentId){const q=find('prog',p.parentId);if(q)return isContab(q)}const k=projKey(p);if(!k||!st.sops[k])return true;const pr=sopProg(p,k);return pr.d===pr.t};
const sbar=g=>'<i class="sbar'+(g.t&&g.d>=g.t?' full':'')+'"><b style="width:'+(g.t?Math.round(g.d/g.t*100):0)+'%"></b></i>';
/* inizio del periodo IGY in corso: storico[ultimo].data, altrimenti data inizio contratto */
const igyStart=o=>{const H=o.storico||[];return (H.length?H[H.length-1].data:'')||o.attivazione||o.inizio||''};
const dueB=p=>{if(p.bu!=='IGY'||p.col==='conclusi'||!p.deadline)return '';const t=today();if(p.deadline<t){const n=Math.round((new Date(t)-new Date(p.deadline))/864e5);return '<span class="cb ko dueb">Scaduta da '+n+(n===1?' giorno':' giorni')+'</span>'}if(p.deadline<=addDays(t,7))return '<span class="cb due dueb">In scadenza</span>';return ''};
function sopPending(p){const C=(lab,g)=>g.t&&g.d<g.t?{lab,d:g.d,t:g.t}:null;if(p.bu==='IGY'&&p.tipo==='coworker'){const on=prg(igyOnReq(p)),rn=prg(igyRnReq(p));return C('IGY START',on)||C('IGY RINN',rn)||((p.offStart||p.col==='conclusi')?C('IGY END',prg(igyOffReq(p))):null)}
 const rf=p.parentId&&find('prog',p.parentId)||p,k=projKey(rf);let r=k&&st.sops[k]?C(SOPAB[k]||'SOP',sopProg(rf,k)):null;if(r)return r;if(rf!==p)return null;
 if(p.bu==='CNS')return C('CNS RINN',prg(pacRnReq(p)))||((p.offStart||p.col==='conclusi')?C('CNS END',prg(pacOffReq(p))):null);
 if(p.bu==='UX'&&(p.endStart||p.col==='conclusi'))return C('UX END',uxEndProg(p));return null}
const sopPill=g=>g?'<span class="cb ko sopgo" data-sopgo title="Passi della SOP ancora da fare: apri la card">'+g.lab+' '+g.d+'/'+g.t+'</span>':'';
const cBadge=(p,nd)=>{const DB=nd?'':dueB(p);return DB+sopPill(sopPending(p))};
const fatStep=s=>s.t==='FattureInCloud'&&/^(Emetti fattura|Crea (la )?fattura)/i.test(s.s||'');
const startPer=(k,o)=>k==='pac'?0:k==='pac_rinnovo'?curPer(o):null;
const startFats=(o,per)=>st.fat.filter(f=>f.progettoId===o.id&&(per==null||(f.per||0)===per)&&((f.tipo==='acconto'&&f.start!==false)||f.start===true||(o.pagamento==='ant'&&['unica','rinnovo','periodo'].includes(f.tipo))));
const fatsOk=L=>L.every(f=>f.stato==='fatta'&&f.incassata);
const hidStep=s=>s.t==='TrackingTime'||/calcola compensi|Segna effort|Sposta in sviluppo/i.test(s.s);
const invStep=s=>/^invia fattura/i.test(String(s.s||''));
const sopFatL=(o,k)=>k==='pac_rinnovo'&&o.pagamento==='fine'?st.fat.filter(f=>f.progettoId===o.id&&(f.per||0)===curPer(o)-1):startFats(o,startPer(k,o));
const noInv=(o,k)=>((st.sops[k]||{steps:[]}).steps||[]).some(fatStep)&&!sopFatL(o,k).length;
const sopProg=(o,key)=>{if(o&&o.bu==='IGY'&&o.tipo==='coworker'){const r=igyReq(o);return{d:r.filter(x=>x.ok).length,t:r.length}}const steps=(st.sops[key]||{steps:[]}).steps;const ch=(o.checks||{})[key]||{};let d=0,t=0;const ni=noInv(o,key);steps.forEach((s,i)=>{if(hidStep(s))return;if(ni&&invStep(s))return;if(s.o&&!fatStep(s))return;if(fatStep(s)){const L=startFats(o,startPer(key,o));if(!L.length)return;t++;if(fatsOk(L))d++;return}t++;if(ch[i])d++});if(o.bu&&steps.some(s=>s.t==='TrackingTime')){t++;if(o.ttTimer)d++}return{d,t}};
const progHtml=(o,key)=>{const p=sopProg(o,key);return '<div class="prog"><i><b style="width:'+(p.t?p.d/p.t*100:0)+'%"></b></i><small>'+p.d+'/'+p.t+'</small></div>'};
const find=(c,id)=>st[c].find(x=>x.id===id);
let toastT,undoFn;
const WARNRX=/^(Per [^:]{1,45}: |Per segnarla|Scrivi |Una card conclusa|Un lead può|Un preventivo accettato non|Prima segnalo|Qui arrivano|Data non|Valore non|Dispositivo non|File senza|Operazione non|Mancano|Concludendo|Non modificabile|Inserisci|Link non|Copia non|File non|Non |Le fatture arrivano|Un progetto non|Eliminat|Il totale dei servizi)|vanno solo card/,INFORX=/^(Sostituit|Sovrascritt|Listino fatto|Download non|Accettato: il servizio)/;
const CL=o=>{if(!o||!o.cliente)return '';const t=cardName(o);return String(o.cliente).toUpperCase()+' · '+(t?t+' · ':'')+'\u200b'};
let toastOk=null;
function toastCheck(){if(toastOk&&$('toast').classList.contains('on')){let ok=false;try{ok=toastOk()}catch(e){}if(ok){$('toast').classList.remove('on');toastOk=null}}}
document.addEventListener('input',()=>setTimeout(toastCheck,0),true);document.addEventListener('change',()=>setTimeout(toastCheck,0),true);document.addEventListener('click',()=>setTimeout(toastCheck,0),true);
const AUTOCLOSE=10000;/* avvisi a chiusura automatica: 10 secondi */
const UNDOCLOSE=15000;/* avvisi con Annulla/Ripristina: si chiudono dopo 15 secondi */
let toastTm=null;const E2=(tg,c)=>{const e=document.createElement(tg);if(c)e.className=c;return e};
function toast(msg,undo,go,ok,auto){toastOk=ok||null;if(undo)auto=UNDOCLOSE;clearTimeout(toastTm);if(auto)toastTm=setTimeout(()=>$('toast').classList.remove('on'),auto);const m0=String(msg).includes('\u200b')?String(msg).split('\u200b').pop():String(msg).replace(/^[^·]{1,80} · /,''),w=WARNRX.test(m0),inf=!w&&INFORX.test(m0),t=$('toast');t.classList.toggle('warn',w);t.classList.toggle('info',inf);$('toastIco').innerHTML=w?ico('avviso',16):inf?'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>':'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';{msg=String(msg);let ctx='',body=msg;if(msg.includes('\u200b')){const z=msg.split('\u200b');ctx=z[0].replace(/ · $/,'');body=z.slice(1).join('')}else{const mm=msg.match(/^([^·]{1,80}) · ([\s\S]*)$/);if(mm&&mm[1]===mm[1].toUpperCase()&&/[A-Z]/.test(mm[1])){ctx=mm[1];body=mm[2]}}msg=msg.replace('\u200b','');const tm=$('toastMsg'),E=(tg,c,tx)=>{const e=document.createElement(tg);if(c)e.className=c;if(tx!=null)e.textContent=tx;return e};tm.textContent='';if(ctx)tm.append(E('div','tctx',ctx));const tot=body.match(/^Il totale passa da (.+?) a (.+)$/);if(tot){t.classList.add('info');tm.append(E('div','ttl','Il totale cambia'));const d=E('div','tdelta');d.append(E('s','',tot[1]),E('span','tarr','→'),E('b','',tot[2]));tm.append(d)}else{const k=body.search(/: | · /);let ttl=k>0?body.slice(0,k):body,rest=k>0?body.slice(k+(body[k]===':'?2:3)):'';tm.append(E('div','ttl',ttl));if(rest){if(w&&/^Per [^:]*(compila|completa|scrivi)$/.test(ttl)){const pl=E('div','tpills');rest.split(', ').forEach(x=>pl.append(E('span','tpill',x.charAt(0).toUpperCase()+x.slice(1))));tm.append(pl)}else tm.append(E('div','tdet',rest))}}if(ok&&w)tm.append(E('div','thint','Si chiude da solo quando hai completato'))}{let bar=t.querySelector('.tbar');if(!bar){bar=E2('div','tbar');bar.append(E2('i'));t.append(bar)}const bi=bar.firstChild;bar.style.display=auto?'':'none';bi.style.animation='none';void bi.offsetWidth;if(auto)bi.style.animation='tbar '+auto+'ms linear forwards'}undoFn=undo;$('toastUndo').style.display=undo?'':'none';$('toastUndo').textContent=/^(Eliminat|Sostituit|Sovrascritt)/.test(msg)?'Ripristina':'Annulla';goFn=go&&go[1];$('toastGo').style.display=go?'':'none';$('toastActs').style.display=(undo||go)?'':'none';if(go)$('toastGo').textContent=go[0];t.classList.add('on');clearTimeout(toastT)}
let goFn=null;$('toastGo').onclick=()=>{$('toast').classList.remove('on');if(goFn){if(document.body.classList.contains('open'))closeDrawer();goFn()}};
function showFats(op){op=op.filter(Boolean);if(op.length===1){openDrawer('fat',op[0].id);return}if(document.body.classList.contains('open'))closeDrawer();ui.filter.fat='tutte';location.hash='fatture';render();setTimeout(()=>{let first=null;document.querySelectorAll('tr[data-open^="fat:"],tr[data-fid]').forEach(tr=>{const f=st.fat.find(x=>x.id===(tr.dataset.fid||tr.dataset.open.slice(4)));if(f&&op.includes(f)){tr.classList.add('hlrow');first=first||tr}});if(first)first.scrollIntoView({block:'center'})},80)}
const GO={fatture:f=>['Apri fatture',()=>{ui.filter.fat=f||'dafare';location.hash='fatture';render()}],fat:op=>[op.filter(Boolean).length===1?'Apri fattura':'Apri fatture',()=>showFats(op)],card:(k,id,l)=>[l||'Apri',()=>openDrawer(k,id)],lista:(h,l)=>[l,()=>{location.hash=h}]};
$('toastX').innerHTML=ico('x',14);$('toastX').onclick=()=>$('toast').classList.remove('on');
$('toastUndo').onclick=()=>{if(undoFn){undoFn();save();render();if(dState)openDrawer(dState.k,dState.id)}$('toast').classList.remove('on')};
function copyText(t){const done=()=>toast('Copiato negli appunti');try{navigator.clipboard.writeText(t).then(done,fallback)}catch(e){fallback()}function fallback(){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');done()}catch(e){toast('Copia non riuscita: il browser blocca gli appunti')}a.remove()}}
let downloads=null;
try{window.claude&&window.claude.use&&window.claude.use('downloads').then(d=>{downloads=d}).catch(()=>{})}catch(e){}
async function saveFile(name,data,mime){if(downloads){try{await downloads.save({filename:name,data:new Blob([data],{type:mime})});return}catch(e){}}
 try{const u=URL.createObjectURL(new Blob([data],{type:mime}));const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);return}catch(e){}copyText(data);toast('Download non disponibile qui: contenuto copiato negli appunti')}

/* ---------- routing ---------- */
const ROUTES={'bacheca':'Bacheca','prev-nuovo':'Nuovo preventivo','prev-lista':'Preventivi','mkt-newsletter':'Newsletter','mkt-eventi':'Eventi','prog-ux':'Progetti UX','prog-cns':'Pacchetti CNS','prog-hst':'Servizi HST','prog-igy':'Prenotazioni IGY','fatture':'Fatture','amm-conclusi':'Progetti conclusi','amm-clienti':'Clienti','amm-analisi':'Analisi costi e ricavi','flussi':'Mappa dei flussi','imp':'Impostazioni'};
const OLDP={'prog-pac':'prog-cns'};
const OLDF={'fat-contab':'contab','fat-dafare':'dafare','fat-fatte':'dainc','amm-notule':'notule'};
const route=()=>{let h=location.hash.slice(1).split('?')[0].split('/')[0];if(OLDP[h]){h=OLDP[h];history.replaceState(null,'','#'+h)}if(OLDF[h]){ui.filter.fat=OLDF[h];history.replaceState(null,'','#fatture');return 'fatture'}return ROUTES[h]?h:'bacheca'};
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('nav a[href^="#"]');if(a&&document.body.classList.contains('open')&&dState){e.preventDefault();const h=a.getAttribute('href');closeDrawer();if(location.hash!==h)location.hash=h}},true);
window.addEventListener('hashchange',()=>{document.body.classList.remove('navopen');window.__nosync=1;try{applyUrl();render();urlDrawer()}finally{window.__nosync=0}});

/* ---------- sidebar ---------- */
const NAVG=[['B','BACHECA','kanban',[['bacheca','Bacheca']]],['M','MARKETING','listino',[['prev-lista','Preventivi'],['mkt-newsletter','Newsletter'],['mkt-eventi','Eventi']]],['P','PRODUZIONE','tutto',[['prog-ux','Progetti UX'],['prog-cns','Pacchetti CNS'],['prog-hst','Servizi HST'],['prog-igy','Prenotazioni']]],['A','AMMINISTRAZIONE','portafoglio',[['fatture','Fatture'],['amm-clienti','Clienti'],['amm-conclusi','Progetti conclusi'],['amm-analisi','Analisi costi e ricavi']]]];
/* Logo e icone PowerMe (dicembre 2026) */
const PM_WORD='<svg class="pmword" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PowerMe" viewBox="6.2 -76.6 487.8 94.7" height="22" width="113"><defs><clipPath id="c0"><path transform="translate(-21.52 -96.61) scale(0.23971)" d="M217.6 93.7Q219 91 222 91H286Q287 91 287.9 91.4Q289.9 92.2 290.6 94.1Q291.4 96 290.6 97.9L239.5 219H298Q299.5 219 300.7 219.8Q302.4 220.9 302.9 222.9Q303.3 224.9 302.2 226.7L148.2 468.7Q146.3 471.7 142.8 470.9Q140.8 470.4 139.7 468.6Q138.7 466.9 139.1 464.8L181.7 287H124Q122.8 287 121.7 286.4Q119.8 285.5 119.2 283.5Q118.6 281.5 119.6 279.7Z"/><path transform="translate(-21.52 -96.61) scale(0.23971)" d="M271.5 314 312.3 250H321Q339.6 250 352.8 236.8Q366 223.6 366 205Q366 186.4 352.8 173.2Q339.6 160 321 160H286L311.9 96H321Q343.2 96 363.4 104.6Q383 112.9 398.1 127.9Q413.1 143 421.4 162.6Q430 182.8 430 205Q430 227.2 421.4 247.4Q413.1 267 398.1 282.1Q383 297.1 363.4 305.4Q343.2 314 321 314H271.5Z"/><path d="M117.7 1.9Q110.5 1.9 104.9 -0.3Q99.3 -2.6 95.4 -6.5Q91.6 -10.4 89.6 -15.4Q87.6 -20.5 87.6 -26.1V-28.4Q87.6 -34.1 89.6 -39.2Q91.7 -44.4 95.6 -48.3Q99.6 -52.2 105.2 -54.5Q110.8 -56.7 117.7 -56.7Q124.8 -56.7 130.3 -54.5Q135.9 -52.2 139.8 -48.3Q143.7 -44.4 145.8 -39.2Q147.9 -34.1 147.9 -28.4V-26.1Q147.9 -20.5 145.9 -15.4Q143.9 -10.4 140.0 -6.5Q136.2 -2.6 130.6 -0.3Q125.0 1.9 117.7 1.9ZM117.7 -11.6Q122.4 -11.6 125.5 -13.6Q128.6 -15.6 130.2 -19.2Q131.9 -22.8 131.9 -27.2Q131.9 -31.9 130.2 -35.5Q128.5 -39.0 125.3 -41.1Q122.2 -43.2 117.7 -43.2Q113.3 -43.2 110.1 -41.1Q106.9 -39.0 105.2 -35.5Q103.6 -31.9 103.6 -27.2Q103.6 -22.8 105.2 -19.2Q106.8 -15.6 110.0 -13.6Q113.2 -11.6 117.7 -11.6ZM176.2 0.0 186.2 -53.0H203.7L215.3 0.0H202.9L191.0 -52.6H198.1L187.4 0.0ZM172.4 0.0 172.3 -13.3H183.3L183.4 0.0ZM165.2 0.0 150.5 -54.8H166.2L179.9 0.0ZM207.0 0.0 207.1 -13.3H218.1V0.0ZM211.5 0.0 223.7 -54.8H238.4L225.2 0.0ZM270.4 1.9Q263.4 1.9 258.0 -0.5Q252.7 -2.9 249.1 -7.0Q245.6 -11.0 243.7 -16.1Q241.9 -21.1 241.9 -26.4V-28.4Q241.9 -33.9 243.7 -39.0Q245.6 -44.0 249.1 -48.0Q252.6 -52.0 257.8 -54.4Q263.1 -56.7 269.8 -56.7Q278.6 -56.7 284.6 -52.8Q290.7 -48.8 293.9 -42.5Q297.1 -36.1 297.1 -28.6V-23.2H248.6V-32.3H287.4L282.2 -28.1Q282.2 -33.0 280.8 -36.5Q279.4 -40.0 276.6 -41.9Q273.9 -43.7 269.8 -43.7Q265.6 -43.7 262.7 -41.8Q259.8 -39.9 258.3 -36.2Q256.8 -32.6 256.8 -27.3Q256.8 -22.4 258.2 -18.8Q259.6 -15.1 262.6 -13.1Q265.6 -11.1 270.4 -11.1Q274.8 -11.1 277.6 -12.8Q280.4 -14.5 281.4 -17.0H296.1Q294.9 -11.5 291.4 -7.2Q287.9 -2.9 282.6 -0.5Q277.3 1.9 270.4 1.9ZM304.7 0.0V-54.8H317.4V-31.3H317.1Q317.1 -42.9 322.0 -49.2Q327.0 -55.5 336.4 -55.5H338.5V-41.7H334.5Q327.9 -41.7 324.3 -38.2Q320.7 -34.6 320.7 -27.9V0.0Z"/><path d="M346.7 0.0V-73.0H369.3L386.0 -32.0H387.9L404.4 -73.0H427.4V0.0H411.2V-62.3L413.5 -62.1L394.2 -14.8H378.6L359.2 -62.1L361.7 -62.3V0.0ZM465.0 1.9Q458.0 1.9 452.6 -0.5Q447.3 -2.9 443.7 -7.0Q440.2 -11.0 438.3 -16.1Q436.5 -21.1 436.5 -26.4V-28.4Q436.5 -33.9 438.3 -39.0Q440.2 -44.0 443.7 -48.0Q447.2 -52.0 452.4 -54.4Q457.7 -56.7 464.4 -56.7Q473.2 -56.7 479.2 -52.8Q485.3 -48.8 488.5 -42.5Q491.7 -36.1 491.7 -28.6V-23.2H443.2V-32.3H482.0L476.8 -28.1Q476.8 -33.0 475.4 -36.5Q474.0 -40.0 471.2 -41.9Q468.5 -43.7 464.4 -43.7Q460.2 -43.7 457.3 -41.8Q454.4 -39.9 452.9 -36.2Q451.4 -32.6 451.4 -27.3Q451.4 -22.4 452.8 -18.8Q454.2 -15.1 457.2 -13.1Q460.2 -11.1 465.0 -11.1Q469.4 -11.1 472.2 -12.8Q475.0 -14.5 476.0 -17.0H490.7Q489.5 -11.5 486.0 -7.2Q482.5 -2.9 477.2 -0.5Q471.9 1.9 465.0 1.9Z"/></clipPath><linearGradient id="g1" gradientUnits="userSpaceOnUse" x1="6.2" y1="18.1" x2="494.0" y2="-76.6"><stop offset="0" stop-color="#1f78c1"/><stop offset=".55" stop-color="#1f78c1"/><stop offset="1" stop-color="#12a088"/></linearGradient><radialGradient id="r2" gradientUnits="userSpaceOnUse" cx="35.5" cy="-17.9" r="117.1"><stop offset="0" stop-color="#e0b000"/><stop offset="0.5" stop-color="#e0b000"/><stop offset="1" stop-color="#e0b000" stop-opacity="0"/></radialGradient><radialGradient id="r3" gradientUnits="userSpaceOnUse" cx="454.9" cy="-57.7" r="165.8"><stop offset="0" stop-color="#12a088"/><stop offset="0" stop-color="#12a088"/><stop offset="1" stop-color="#12a088" stop-opacity="0"/></radialGradient><radialGradient id="r4" gradientUnits="userSpaceOnUse" cx="274.5" cy="22.8" r="107.3"><stop offset="0" stop-color="#12a088"/><stop offset="0" stop-color="#12a088"/><stop offset="1" stop-color="#12a088" stop-opacity="0"/></radialGradient><radialGradient id="r5" gradientUnits="userSpaceOnUse" cx="176.9" cy="-86.1" r="97.6"><stop offset="0" stop-color="#1f78c1"/><stop offset="0" stop-color="#1f78c1"/><stop offset="1" stop-color="#1f78c1" stop-opacity="0"/></radialGradient></defs><g clip-path="url(#c0)"><rect x="6.2" y="-76.6" width="487.8" height="94.7" fill="url(#g1)"/><rect x="6.2" y="-76.6" width="487.8" height="94.7" fill="url(#r3)"/><rect x="6.2" y="-76.6" width="487.8" height="94.7" fill="url(#r4)"/><rect x="6.2" y="-76.6" width="487.8" height="94.7" fill="url(#r2)"/></g></svg>',PM_ICON='<svg xmlns="http://www.w3.org/2000/svg" class="pmicon" aria-hidden="true" viewBox="0 0 512 512" width="34" height="34"><circle cx="256" cy="256" r="256" fill="#053b3b"/><path d="M271.3 511.6C266.2 511.8 261.1 512 256 512C188 512 126.2 485.5 80.4 442.3L324.7 9.3C393.3 28.4 450.2 75.2 482.7 137L271.3 511.6ZM378.6 480.8C358.8 491.6 337.4 499.9 314.8 505.2L499.8 177.6C506.6 198.9 510.8 221.5 511.8 244.9L378.6 480.8Z" fill="#095858"/><g transform="translate(256 256) scale(0.77) translate(-277 -281)"><path d="M271.5 314 312.3 250H321Q339.6 250 352.8 236.8Q366 223.6 366 205Q366 186.4 352.8 173.2Q339.6 160 321 160H286L311.9 96H321Q343.2 96 363.4 104.6Q383 112.9 398.1 127.9Q413.1 143 421.4 162.6Q430 182.8 430 205Q430 227.2 421.4 247.4Q413.1 267 398.1 282.1Q383 297.1 363.4 305.4Q343.2 314 321 314H271.5Z" fill="#efefdf"/><path d="M217.6 93.7Q219 91 222 91H286Q287 91 287.9 91.4Q289.9 92.2 290.6 94.1Q291.4 96 290.6 97.9L239.5 219H298Q299.5 219 300.7 219.8Q302.4 220.9 302.9 222.9Q303.3 224.9 302.2 226.7L148.2 468.7Q146.3 471.7 142.8 470.9Q140.8 470.4 139.7 468.6Q138.7 466.9 139.1 464.8L181.7 287H124Q122.8 287 121.7 286.4Q119.8 285.5 119.2 283.5Q118.6 281.5 119.6 279.7Z" fill="#f2c200"/></g></svg>',PM_ICONL='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="56" height="56" style="display:block;flex:none" class="pmicon" aria-hidden="true"><rect width="512" height="512" rx="115" fill="#053b3b"/><path d="M330 0H397C451.9 0 497.8 38.5 509.3 89.9L271 512H115C91.6 512 69.9 505 51.7 493ZM512 155.9V244.5L361 512H311L512 155.9Z" fill="#095858"/><g transform="translate(256 256) scale(0.84) translate(-277 -281)"><path d="M266.8 314 301.2 260H321Q343.8 260 359.9 243.9Q376 227.8 376 205Q376 182.2 359.9 166.1Q343.8 150 321 150H285.7L307.6 96H321Q343.2 96 363.4 104.6Q383 112.9 398.1 127.9Q413.1 143 421.4 162.6Q430 182.8 430 205Q430 227.2 421.4 247.4Q413.1 267 398.1 282.1Q383 297.1 363.4 305.4Q343.2 314 321 314H266.8Z" fill="#efefdf"/><path d="M217.6 93.7Q219 91 222 91H286Q287 91 287.9 91.4Q289.9 92.2 290.6 94.1Q291.4 96 290.6 97.9L239.5 219H298Q299.5 219 300.7 219.8Q302.4 220.9 302.9 222.9Q303.3 224.9 302.2 226.7L148.2 468.7Q146.3 471.7 142.8 470.9Q140.8 470.4 139.7 468.6Q138.7 466.9 139.1 464.8L181.7 287H124Q122.8 287 121.7 286.4Q119.8 285.5 119.2 283.5Q118.6 281.5 119.6 279.7Z" fill="#f2c200"/></g></svg>',PM_SYM='<svg class="pmsym" aria-hidden="true" viewBox="112 86 330 392" width="20" height="24"><path class="p" d="M271.5 314 312.3 250H321Q339.6 250 352.8 236.8Q366 223.6 366 205Q366 186.4 352.8 173.2Q339.6 160 321 160H286L311.9 96H321Q343.2 96 363.4 104.6Q383 112.9 398.1 127.9Q413.1 143 421.4 162.6Q430 182.8 430 205Q430 227.2 421.4 247.4Q413.1 267 398.1 282.1Q383 297.1 363.4 305.4Q343.2 314 321 314H271.5Z"/><path class="b" d="M217.6 93.7Q219 91 222 91H286Q287 91 287.9 91.4Q289.9 92.2 290.6 94.1Q291.4 96 290.6 97.9L239.5 219H298Q299.5 219 300.7 219.8Q302.4 220.9 302.9 222.9Q303.3 224.9 302.2 226.7L148.2 468.7Q146.3 471.7 142.8 470.9Q140.8 470.4 139.7 468.6Q138.7 466.9 139.1 464.8L181.7 287H124Q122.8 287 121.7 286.4Q119.8 285.5 119.2 283.5Q118.6 281.5 119.6 279.7Z"/></svg>';
function sidebarH(r){
 const cur=NAVG.find(g=>g[3].some(x=>x[0]===r));
 $('side').innerHTML='<div class="hrow"><a href="#bacheca" class="brand brandlk" aria-label="PowerMe: vai alla bacheca">'+PM_WORD+'</a>'+NAVG.map(g=>'<a class="hm '+(cur===g?'on':'')+'" href="#'+g[3][0][0]+'">'+ico(g[2],16)+g[1]+'</a>').join('')+'<span class="sp"></span><a class="hm '+(r==='imp'?'on':'')+'" href="#imp">'+ico('gear',16)+'Impostazioni</a></div>'+
  (cur&&cur[3].length>1?'<div class="hsub">'+cur[3].map(x=>'<a class="'+(x[0]===r?'on':'')+'" href="#'+x[0]+'">'+esc(x[1])+'</a>').join('')+'</div>':'');
}
function sidebar(r){
 st.set.nav='v';document.body.classList.toggle('hnav',false);if(st.set.nav==='h')return sidebarH(r);
 const a=(h,t,b)=>'<a href="#'+h+'" class="'+(r===h?'on':'')+'">'+esc(t)+(b?'<span class="b">'+b+'</span>':'')+'</a>';
 const att=bu=>st.prog.filter(p=>p.bu===bu&&p.stato==='attivo').length||'';
 const ab=(h,t,bu)=>'<a href="#'+h+'" class="'+(r===h?'on':'')+'">'+esc(t)+'<span class="bup sb" style="color:'+BUC[bu]+'">'+bu+'</span>'+(att(bu)?'<span class="b">'+att(bu)+'</span>':'')+'</a>';
 const aperti=st.prev.filter(p=>p.stato==='bozza'||p.stato==='inviato').length||'';
 const df=st.fat.filter(f=>f.stato==='dafare').length||'';
 const nr=(st.notule||[]).filter(n=>!n.ricevuta).length||'';
 const g=(i,t,links)=>'<div class="grp"><div class="gh">'+ico(i)+t+'</div><nav class="nav">'+links+'</nav></div>';
 let mini=false;try{mini=localStorage.getItem('pm-navmini')==='1'&&innerWidth>640}catch(e){}document.body.classList.toggle('navmini',mini);
 const nP=st.prog.filter(p=>p.stato==='attivo').length;
 const tg=(m)=>'<button type="button" class="'+(m?'mi':'navtog')+'" id="navCol" aria-label="'+(m?'Espandi menu':'Comprimi menu')+'"'+(m?' data-tip="Espandi menu"':'')+'><svg viewBox="0 0 24 24" width="'+(m?18:16)+'" height="'+(m?18:16)+'" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M9.5 4.5v15"/><path d="'+(m?'M13.5 10l2 2-2 2':'M16 10l-2 2 2 2')+'"/></svg>'+(m?'':'<span>Comprimi menu</span>')+'</button>';
 if(mini){const dot=n=>'';
  const ic=(h,i,t,on,n)=>'<a href="#'+h+'" class="mi'+(on?' on':'')+'" data-tip="'+t+'" aria-label="'+t+'">'+ico(i,18)+dot(n)+'</a>';
  const gi=(k,i,t,on,links,n)=>'<div class="mg"><button type="button" class="mi'+(on?' on':'')+'" data-fly="'+k+'" aria-haspopup="true" aria-expanded="false" aria-controls="fly-'+k+'" aria-label="'+t+'">'+ico(i,18)+dot(n)+'</button><div class="fly" id="fly-'+k+'" hidden><div class="flyh">'+t+'</div><nav class="nav">'+links+'</nav></div></div>';
  $('side').innerHTML='<a href="#bacheca" class="mlogo" aria-label="PowerMe · Bacheca">'+PM_ICON+'</a><nav class="mini">'+ic('bacheca','kanban','Bacheca',r==='bacheca')+gi('mkt','listino','Marketing',/^(prev|mkt)/.test(r),a('prev-lista','Preventivi',aperti)+a('mkt-newsletter','Newsletter')+a('mkt-eventi','Eventi'),aperti)+gi('prod','tutto','Produzione',/^prog/.test(r),ab('prog-ux','Progetti','UX')+ab('prog-cns','Pacchetti','CNS')+ab('prog-hst','Servizi','HST')+ab('prog-igy','Prenotazioni','IGY'),nP)+gi('amm','portafoglio','Amministrazione',/^(fatture|amm)/.test(r),a('fatture','Fatture',df)+a('amm-clienti','Clienti')+a('amm-conclusi','Progetti conclusi')+a('amm-analisi','Analisi costi e ricavi'),df)+'</nav><span class="sp"></span><nav class="mini mfoot">'+ic('flussi','flusso','Mappa dei flussi',r==='flussi')+ic('imp','gear','Impostazioni',r==='imp')+tg(1)+'</nav>';
  $('navCol').onclick=()=>navToggle(r);flyInit();return}
 $('side').innerHTML='<div class="brand"><a href="#bacheca" class="brandlk" aria-label="PowerMe: vai alla bacheca">'+PM_WORD+'</a><span class="pmvers">vers '+PM_VERS+'</span></div><div class="sidescroll"><div class="grp"><nav class="nav"><a href="#bacheca" class="solo '+(r==='bacheca'?'on':'')+'">'+ico('kanban')+'BACHECA</a></nav></div>'+
  g('listino','MARKETING',a('prev-lista','Preventivi',aperti)+a('mkt-newsletter','Newsletter')+a('mkt-eventi','Eventi'))+
  g('tutto','PRODUZIONE',ab('prog-ux','Progetti','UX')+ab('prog-cns','Pacchetti','CNS')+ab('prog-hst','Servizi','HST')+ab('prog-igy','Prenotazioni','IGY'))+
  g('portafoglio','AMMINISTRAZIONE',a('fatture','Fatture',df)+a('amm-clienti','Clienti')+a('amm-conclusi','Progetti conclusi')+a('amm-analisi','Analisi costi e ricavi'))+
  '</div><div class="sidefoot"><nav class="nav"><a href="#flussi" class="solo '+(r==='flussi'?'on':'')+'">'+ico('flusso')+'Mappa dei flussi</a><a href="#imp" class="solo '+(r==='imp'?'on':'')+'">'+ico('gear')+'Impostazioni</a></nav>'+tg(0)+'</div>';
 $('navCol').onclick=()=>navToggle(r);
}
function navToggle(r){let m=false;try{m=localStorage.getItem('pm-navmini')==='1';localStorage.setItem('pm-navmini',m?'0':'1')}catch(e){}sidebar(r||route());const b=$('navCol');if(b)b.focus({preventScroll:true})}
let flyOk=false,flyT=0;
function flyClose(except){document.querySelectorAll('.side .fly').forEach(f=>{if(f===except)return;f.hidden=true;const b=document.querySelector('[data-fly="'+f.id.slice(4)+'"]');if(b)b.setAttribute('aria-expanded','false')})}
function flyOpen(b){clearTimeout(flyT);const f=$('fly-'+b.dataset.fly);if(!f)return;flyClose(f);f.hidden=false;b.setAttribute('aria-expanded','true')}
function flyInit(){document.querySelectorAll('.side [data-fly]').forEach(b=>{const f=$('fly-'+b.dataset.fly),later=()=>{clearTimeout(flyT);flyT=setTimeout(()=>flyClose(),160)};
  b.onmouseenter=()=>flyOpen(b);b.onmouseleave=later;f.onmouseenter=()=>clearTimeout(flyT);f.onmouseleave=later;
  b.onclick=()=>{if(f.hidden)flyOpen(b);else flyClose()};
  b.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();flyOpen(b);const l=f.querySelector('a');l&&l.focus()}};
  f.onkeydown=e=>{const ls=[...f.querySelectorAll('a')],k=ls.indexOf(document.activeElement);if(e.key==='ArrowDown'){e.preventDefault();(ls[k+1]||ls[0]).focus()}else if(e.key==='ArrowUp'){e.preventDefault();(ls[k-1]||ls[ls.length-1]).focus()}else if(e.key==='ArrowLeft'){e.preventDefault();flyClose();b.focus()}};
  f.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>flyClose()))});
 if(flyOk)return;flyOk=true;
 document.addEventListener('click',e=>{if(!e.target.closest||!e.target.closest('.side .mg'))flyClose()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=document.querySelector('.side .fly:not([hidden])');if(o){flyClose();const b=document.querySelector('[data-fly="'+o.id.slice(4)+'"]');b&&b.focus()}}})}
document.addEventListener('keydown',e=>{if(e.key!=='['||e.metaKey||e.ctrlKey||e.altKey||innerWidth<=640)return;const t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;e.preventDefault();navToggle()});
$('burger').innerHTML=ico('menu',20);$('dClose').innerHTML=ico('x',18);$('dClose').setAttribute('aria-label','Chiudi');
$('burger').onclick=()=>document.body.classList.add('navopen');
/* Menu mobile: pillola fissa in basso con le sezioni; le sezioni con più voci si aprono dal basso */
function mnav(r){
 let n=$('mnav');if(!n){n=document.createElement('nav');n.id='mnav';n.className='mnav';n.setAttribute('aria-label','Menu');document.body.append(n);const sh=document.createElement('dialog');sh.id='msheet';sh.className='msp';sh.setAttribute('aria-labelledby','msT');sh.setAttribute('closedby','any');sh.innerHTML='<div class="msh"><b id="msT"></b><button class="iconbtn" data-mclose aria-label="Chiudi">'+ico('x',18)+'</button></div><div class="msl" id="msL"></div>';document.body.append(sh);sh.addEventListener('click',e=>{if(dlgOutside(sh,e)||e.target.closest('[data-mclose]')||e.target.closest('a'))sh.close()})}
 const G=NAVG.concat([['F','FLUSSI','flusso',[['flussi','Mappa dei flussi']]],['I','IMPOSTAZIONI','gear',[['imp','Impostazioni']]]]),cur=G.find(g=>g[3].some(x=>x[0]===r));
 const nm={B:'Bacheca',M:'Marketing',P:'Produzione',A:'Amministrazione',F:'Mappa dei flussi',I:'Impostazioni'};
 n.innerHTML=G.map(g=>'<button type="button" data-mg="'+g[0]+'" class="'+(g[0]==='B'?'pmb ':'')+(g===cur?'on':'')+'" aria-label="'+nm[g[0]]+'"'+(g===cur?' aria-current="page"':'')+' title="'+nm[g[0]]+'">'+(g[0]==='B'?PM_SYM:ico(g[2],22))+'</button>').join('');
 n.querySelectorAll('[data-mg]').forEach(b=>b.onclick=()=>{const g=G.find(x=>x[0]===b.dataset.mg);if(g[3].length===1){location.hash=g[3][0][0];return}
  $('msT').textContent=nm[g[0]];const MBU={'prog-ux':'UX','prog-cns':'CNS','prog-hst':'HST','prog-igy':'IGY'};$('msL').innerHTML=g[3].map(x=>'<a href="#'+x[0]+'" class="'+(x[0]===r?'on':'')+'">'+esc(MBU[x[0]]?x[1].replace(/ (UX|CNS|HST|IGY)$/,''):x[1])+(MBU[x[0]]?'<span class="bup sb" style="color:'+BUC[MBU[x[0]]]+'">'+MBU[x[0]]+'</span>':'')+'</a>').join('');$('msheet').showModal();const f=$('msL').querySelector('a.on')||$('msL').querySelector('a');f&&f.focus()});
}

/* ---------- render principale ---------- */
function fitCli(){const ts=[...document.querySelectorAll('table.ftab')];if(!ts.length)return;if(innerWidth<=700){ts.forEach(t=>{t.style.width='';t.style.minWidth='';t.querySelectorAll('col').forEach(c=>c.style.width='')});return}
 const mw=(cell)=>{const r=document.createRange();r.selectNodeContents(cell);const cs=getComputedStyle(cell);return Math.ceil(r.getBoundingClientRect().width+parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight))+2};
 ts.forEach(t=>{t.style.setProperty('width','max-content','important');t.style.setProperty('table-layout','auto','important');t.querySelectorAll('col').forEach(c=>c.style.width='')});
 const W=ts.map(t=>{const w=[];t.querySelectorAll('tr').forEach(tr=>{let ci=0;[...tr.children].forEach(c=>{const sp=+(c.getAttribute('colspan')||1);if(sp===1){const v=mw(c);if(!(w[ci]>=v))w[ci]=v}ci+=sp})});return w});
 const sh=[0,1,2].map(i=>Math.max(...W.map(w=>w[i]||0)));sh[1]=Math.min(sh[1],520);
 const Z=ts.map((t,k)=>{const cols=[...t.querySelectorAll('col')];return cols.map((c,i)=>i<3?sh[i]:Math.max(W[k][i]||0,60))}),M0=Math.max(...Z.map(z=>z.reduce((a,b)=>a+b,0))),AV=Math.min(...ts.map(t=>(t.closest('.tw')||t.parentElement).clientWidth||M0)),M=AV;
 /* se non ci sta: si stringe la descrizione (min 180px, poi puntini) e l'ultima colonna, mai il cliente */
 if(M0>AV){const r1=Math.min(M0-AV,Math.max(0,sh[1]-180));Z.forEach(z=>z[1]-=r1)}
 /* se avanza spazio: va tutto alla descrizione (uguale in ogni lista), le colonne dopo l'importo restano larghe quanto il loro contenuto */
 else if(AV>M0)Z.forEach(z=>z[1]+=AV-M0);
 ts.forEach((t,k)=>{const cols=[...t.querySelectorAll('col')],z=Z[k],d=M-z.reduce((a,b)=>a+b,0);z[z.length-1]=Math.max(60,z[z.length-1]+d);cols.forEach((c,i)=>c.style.width=z[i]+'px');t.style.removeProperty('table-layout');t.style.removeProperty('width');t.style.width=M+'px';t.style.minWidth='0'})}
addEventListener('resize',()=>fitCli());
function fitBoard(){const b=document.querySelector('main .board');if(!b)return;b.style.setProperty('--bt',Math.round(b.getBoundingClientRect().top+scrollY)+'px');b.querySelectorAll('.cl').forEach(l=>{const u=()=>{l.classList.toggle('vt',l.scrollTop>2);l.classList.toggle('vb',l.scrollTop+l.clientHeight<l.scrollHeight-2)};if(!l._vf){l._vf=1;l.addEventListener('scroll',u,{passive:true})}u()})}
addEventListener('resize',()=>{if(document.querySelector('main .board'))fitBoard()});
function render(){
 try{st.prog.forEach(p=>{if(p.bu==='IGY'&&p.chiave==='DA ATTIVARE')p.chiave='DA CONSEGNARE'});{const sp=(st.sops&&st.sops.preventivo&&st.sops.preventivo.steps)||[],ix=sp.findIndex(x=>x.t==='App'&&/Segna inviato/i.test(x.s));if(ix>=0)(st.prev||[]).forEach(o=>{if(o.stato==='lead')return;o.checks=o.checks||{};o.checks.preventivo=o.checks.preventivo||{};o.checks.preventivo[ix]=!!o.follow})};if(!st.sopMerge1&&st.sops){const MG=(key,olds,nt,ns)=>{const sp=st.sops[key]&&st.sops[key].steps;if(!sp)return;const ix=olds.map(o=>sp.findIndex(x=>x.s===o));if(ix.some(i=>i<0))return;const a=Math.min(...ix);ix.slice().sort((x,y)=>y-x).forEach(i=>sp.splice(i,1));sp.splice(a,0,{t:nt,s:ns,l:''});const rm=ix.filter(i=>i!==a);st.prog.concat(st.prev).forEach(o=>{const c=o.checks&&o.checks[key];if(!c)return;const all=ix.every(i=>c[i]),n={};Object.keys(c).forEach(k=>{k=+k;if(ix.includes(k))return;const sh=rm.filter(r=>r<k).length;n[k-sh]=c[k]});if(all)n[a]=true;o.checks[key]=n})};MG('ux_semplice',['Inserisci nome cliente','Inserisci descrizione attività','Eventuali costi su una riga sotto, nella colonna dedicata'],'Drive AP2*','Sul foglio drive: inserisci nome cliente, descrizione, importo, eventuali costi nella colonna dedicata');MG('ux_completo',['Crea una riga per ogni acconto e una per il saldo','Indica il totale nella colonna note'],'Drive AP2*','Sul foglio drive: inserisci nome cliente, descrizione, importo, indica il totale nella colonna note, segna eventuali costi nella colonna dedicata');st.sopMerge1=1};if(st.modelli&&!st.modelli.some(x=>x.id==='vuoto'))st.modelli.unshift({id:'vuoto',nome:'Vuoto',cat:'UX',tipo:'semplice',doc:''});if(!st.pacNoTrello&&st.sops&&st.sops.pac){const sp=st.sops.pac.steps||[],ix=sp.findIndex(x=>/^Trello/.test(x.t||'')&&/Aggiungi link al file condiviso/i.test(x.s||''));if(ix>=0){sp.splice(ix,1);st.prog.forEach(p=>{const c=p.checks&&p.checks.pac;if(!c)return;const n={};Object.keys(c).forEach(k=>{k=+k;if(k<ix)n[k]=c[k];else if(k>ix)n[k-1]=c[k]});p.checks.pac=n})}st.pacNoTrello=1};st.fat.forEach(f=>{if(f.incassata&&f.stato!=='fatta')f.incassata=false})}catch(e){}
 try{st.fat.forEach(f=>{if(!f.refOk4&&(!f.progettoId||find('prog',f.progettoId))){if(f.stato!=='fatta')addFatRef(f);f.refOk4=1}})}catch(e){}
 autoRinnovi();const r=route();sidebar(r);mnav(r);$('topTitle').textContent=ROUTES[r];document.title=ROUTES[r]+' · PowerMe';
 let h='';
 if(!persistOk)h+='<div class="warnbar">Il salvataggio nel browser non è disponibile in questa vista: i dati restano solo finché la pagina è aperta. Esporta un backup da Impostazioni.</div>';
 if(r==='bacheca')h+=vBoard();
 else if(r==='prev-nuovo'){location.replace('#prev-lista');setTimeout(()=>{ui.draft=null;ui.modello=null;prevDialog()},0);return}
 else if(r==='prev-lista')h+=vPrevLista();
 else if(r==='mkt-newsletter'||r==='mkt-eventi')h+='<div class="vh"><h1>'+ROUTES[r]+'</h1></div><div class="box empty"><p>Elenco da definire.</p></div>';
 else if(r.startsWith('prog-'))h+=vProg(r.slice(5).toUpperCase());
 else if(r==='fatture')h+=vFatture();
 else if(r==='amm-conclusi')h+=vConclusi();
 else if(r==='amm-clienti')h+=vClienti();
 else if(r==='amm-analisi')h+=vAnalisi(null);
 else if(r==='flussi')h+=vFlussi();
 else h+=vImp()+'<p class="pmver">PowerMe v'+PM_VERS+'</p>';
 $('main').innerHTML=h;bindMain(r);fitCli();if(r==='bacheca'){bindBoard();fitBoard()}if(r==='flussi')initFlussi();
}
const seg=(key,opts,cur,q)=>'<div class="seg" role="group"><span class="sind" aria-hidden="true"></span>'+opts.map(o=>'<button data-seg="'+key+'" data-v="'+o[0]+'" class="'+(cur===o[0]?'on':'')+'">'+o[1]+'</button>').join('')+(q?((ui.sOpen||{})[q]||ui.q[q]?'<label class="segsrch open">'+ico('cerca',16)+'<input data-q="'+q+'" value="'+esc(ui.q[q]||'')+'" aria-label="Cerca"></label>':'<button type="button" class="segsrch" data-sopen="'+q+'" aria-label="Cerca">'+ico('cerca',16)+'</button>'):'')+'</div>';
const searchBox=k=>'<label class="search" data-sbox="'+k+'">'+ico('cerca',16)+'<input data-q="'+k+'" value="'+esc(ui.q[k]||'')+'" aria-label="Cerca"></label>';
/* Filtri e ricerca su una riga: se non c'è spazio la ricerca diventa una lente che si apre */
function fitHeaders(){document.querySelectorAll('#main .vh').forEach(v=>{const sb=v.querySelector('.search');if(!sb)return;const k=sb.dataset.sbox,inp=sb.querySelector('input');v.classList.add('one');v.classList.remove('sq');if(v.scrollWidth>v.clientWidth+1)v.classList.add('sq');
 const open=()=>{v.classList.add('sop');ui.q[k]=ui.q[k]||'';inp.focus()};if(v.classList.contains('sq')&&(k in ui.q||document.activeElement===inp))v.classList.add('sop');
 sb.onmousedown=e=>{if(v.classList.contains('sq')&&!v.classList.contains('sop')){e.preventDefault();open()}};
 inp.addEventListener('blur',()=>setTimeout(()=>{const a=document.activeElement;if(!inp.value.trim()&&!(a&&a.dataset&&a.dataset.q===k)){v.classList.remove('sop');delete ui.q[k]}},120))})}
addEventListener('resize',()=>fitHeaders());
const match=(o,k)=>{const q=(ui.q[k]||'').toLowerCase();return !q||JSON.stringify([o.cliente,o.titolo,o.desc,o.numero]).toLowerCase().includes(q)};
const emptyDemo=t=>'<div class="box empty"><p>'+t+'</p></div>';

/* ---------- Preventivi ---------- */
const MODORD=['UX','CNS','HST','IGY'],modRk=x=>x.id==='vuoto'?-1:(MODORD.indexOf(x.cat)<0?9:MODORD.indexOf(x.cat)),modSort=a=>a.slice().sort((x,y)=>modRk(x)-modRk(y));
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dup]');if(!b||!dState)return;const o=find('prev',dState.id);if(!o)return;const m=st.modelli.find(x=>x.id===o.modello);const nm=nomeFile(m,o.cliente);copyText(nm);const u=!m||m.id==='vuoto'||!m.doc?'https://docs.new':copyUrl(m.doc);window.open(u,'_blank','noopener');toast('Nome file copiato: «'+nm+'». Incollalo nella copia su Drive, poi incolla qui il link del preventivo.')});
function vPrevNuovo(){
 let h='<div class="vh"><h1>Nuovo preventivo</h1></div>';if(!st.modelli.length)return h+'<div class="box empty"><p>Nessun modello ancora.</p><a class="btn p" href="#imp">Crea un modello in Impostazioni</a></div>';
 const d0=ui.draft,m0=d0&&st.modelli.find(x=>x.id===ui.modello);
 if(d0&&m0)h='<div class="vh"><h1>Nuovo preventivo</h1>'+buPill(m0.cat)+'<span class="note" style="font-size:14px;color:var(--ink)">'+esc(m0.nome.replace(/^(UX|PAC|CNS|HST|IGY)\s+/,''))+'</span></div>';
 else h+='<div class="tcards">'+modSort(st.modelli).map(m=>'<button class="tcard" data-mod="'+m.id+'">'+buPill(m.cat)+'<b>'+esc(m.nome.replace(/^(UX|PAC|CNS|HST|IGY)\s+/,''))+'</b><span class="glab note">'+(m.id==='vuoto'?'Documento vuoto':m.doc?GI.doc+'Template su Drive':'<span class="cost">Template mancante</span>')+'</span></button>').join('')+'</div>';
 const d=ui.draft;
 const fl=ui.fromLead&&find('prev',ui.fromLead);if(fl)h='<div class="warnbar" style="background:#dbe9f3;color:var(--sky)">Preventivo per il lead <b>'+esc(fl.cliente)+'</b>: scegli il modello.</div>'+h;
 if(!d)return h+'<p class="note">Scegli un modello: duplichi il template su Drive, lo compili ed esporti il PDF. Qui registri cliente, importo e link per follow-up e analisi.</p>';
 const m=st.modelli.find(x=>x.id===ui.modello),fname=nomeFile(m,d.cliente);
 h+='<div class="box"><div class="form">'+
  fld('Cliente','<input id="f_cliente" value="'+esc(d.cliente)+'">')+
  fld('Titolo','<input id="f_titolo" value="'+esc(d.titolo)+'">')+
  fld('Importo (€)','<input id="f_importo" inputmode="decimal" value="'+esc(d.importo)+'">'+vatRow(d,'f'))+
  (d.tipo==='pac'?fld('Ore pacchetto','<input id="f_ore" inputmode="decimal" value="'+esc(d.ore)+'">'):'')+
  fld('Follow-up provvisorio','<input type="date" id="f_follow" value="'+d.follow+'">')+
  '</div>'+
  '<div class="form" style="margin-top:12px">'+fld('Note','<textarea id="f_note">'+esc(d.note)+'</textarea>','w')+'</div></div>'+
  '<div class="fab"><button class="btn p" data-act="createPrev">'+ico('plus')+'Crea preventivo</button><span style="flex:1"></span><button class="btn g" data-act="cancelDraft">Annulla</button></div>';
 return h;
}
const docId=u=>{const s=String(u||'').trim();const m=s.match(/\/d\/([\w-]{20,})/)||s.match(/[?&]id=([\w-]{20,})/)||s.match(/^([\w-]{20,})$/);return m?m[1]:''};
const copyUrl=id=>'https://docs.google.com/document/d/'+encodeURIComponent(id)+'/copy'+(dirId('prev')?'?copyDestination='+encodeURIComponent(dirId('prev')):'');
const docUrl=u=>{const id=docId(u);return id?'https://docs.google.com/document/d/'+id+'/edit':''};
const nomeFile=(m,c)=>'Preventivo '+String(m?m.nome:'').replace(/^(UX|PAC|CNS|HST|IGY)\s+/,'').replace(/\s*Nome Cliente\s*/i,' ').trim()+' '+(c||'Nome Cliente');
const fld=(l,c,cl)=>'<div class="fld '+(cl||'')+'"><label>'+l+'</label>'+c+'</div>';
function vPrevLista(){
 const f=ui.filter.prev||'tutti';
 const rows=st.prev.filter(p=>(f==='tutti'||(f==='aperti'?(p.stato==='bozza'||p.stato==='inviato'):p.stato===f))&&match(p,'prev')).sort(byImp);
 let h='<div class="vh"><h1>Preventivi</h1>'+seg('prev',[['tutti','Tutti'],['lead','Lead'],['aperti','Inviati'],['accettato','Accettati'],['rifiutato','Rifiutati']],f)+'<span class="sp"></span>'+searchBox('prev')+'</div>';
 if(!st.prev.length)return h+emptyDemo('Nessun preventivo. Creane uno da un modello.');
 if(!rows.length)return h+'<div class="box empty">Nessun preventivo con questo filtro.</div>';
 h+='<div class="tw"><table class="stack"><thead><tr><th>Cliente</th><th>Progetto</th><th>Follow-up</th></tr></thead><tbody>'+
 rows.map(p=>'<tr data-open="prev:'+p.id+'"><td>'+esc(p.cliente)+(p.stato==='rifiutato'||p.stato==='lead'?'':(()=>{const g=sopProg(p,'preventivo');return g.t&&g.d<g.t?' <span class="cb ko sopgo" data-sopgo title="Passi della SOP ancora da fare: apri la card">NEW PREV '+g.d+'/'+g.t+'</span>':''})())+'</td><td>'+esc(p.titolo)+'</td><td class="'+(overdue(p)?'cost':'')+'">'+fd(p.follow)+'</td></tr>').join('')+'</tbody></table></div>';
 return h+'<div class="fab"><button class="btn p" data-newprev>'+ico('plus')+'Nuovo preventivo</button></div>';
}
const overdue=p=>(p.stato==='bozza'||p.stato==='inviato')&&!p.dueOk&&p.follow&&p.follow<today();
const stBadge=s=>'<span class="badge '+({accettato:'g',rifiutato:'r',inviato:'b',attivo:'b',completato:'g',fatta:'g',dafare:'r',contab:''}[s]||'')+'">'+(PST[s]||FST[s]||({attivo:'Attivo',completato:'Completato'}[s])||s)+'</span>';

/* ---------- Bacheca kanban ---------- */
const COLS=[
 {k:'lead',n:'Acquisition',e:'🌑',s:'Lead',sop:[]},
 {k:'inviati',n:'Activation',e:'🌘',s:'Preventivi inviati',sop:['Inserisci effort','Inserisci follow-up','Call di follow-up dopo N giorni (Impostazioni)']},
 {k:'accettati',n:'Revenue',e:'🌗',s:'Preventivi accettati',sop:['Aggiorna deadline','TrackingTime: crea nuovo timer','Drive: segna pagamenti, costi e provvigioni','FattureInCloud: anagrafica cliente + invia fattura']},
 {k:'doing',n:'Doing',e:'🚀🌕',s:'Progetti in sviluppo',sop:['Todoist: pianifica task','Aggiorna deadline']},
 {k:'standby',n:'Stand-by',e:'🌔',s:'Progetti UX in attesa',sop:[]},
 {k:'ricorrenti',n:'Resurrection',e:'🌓',s:'Pacchetti CNS attivi',sop:[]},
 {k:'coworkers',n:'Resurrection',e:'🌓',s:'Coworkers IGY attivi',sop:[]},
 {k:'conclusi',n:'Referral',e:'🌒',s:'Progetti conclusi',sop:[]},
 {k:'emesse',n:'Fatture',e:'🌑',s:'Fatture emesse',sop:[]}
];
const PCOLS=COLS.slice(2).filter(c=>c.k!=='emesse');
const RIC=['pac','hosting','coworker','ricorrente'];
const nextCol=t=>t==='coworker'?'coworkers':t==='pac'?'ricorrenti':'doing';
const LABELS=[['CLIENTE PRO','#1f2118'],['HST','#6b4ea0'],['PRSN','#b4570f'],['CNS','#146c43'],['RESELLER','#0b6aa2'],['DLGT','#2f5fa8'],['IGY','#8a6d00']];
const labHtml=o=>(o.labels||[]).map(n=>{const l=LABELS.find(x=>x[0]===n);return l?'<span class="lb" style="background:'+l[1]+'">'+esc(n)+'</span>':''}).join('');
/* Flussi (specifica card 02/12/2026) */
const COLOK={doing:['UX','CNS'],standby:['UX'],ricorrenti:['CNS'],coworkers:['IGY']},BUCOL={UX:'doing',CNS:'ricorrenti',IGY:'coworkers'};
const COLBU=Object.fromEntries(Object.entries(COLOK).filter(e=>e[1].length===1).map(e=>[e[0],e[1][0]]));
const FLOW={UX:['doing','standby','conclusi'],CNS:['ricorrenti','doing','conclusi'],IGY:['coworkers','conclusi']};
const BUNAME={UX:'Progetto UX',CNS:'Pacchetto CNS',HST:'Servizio HST',IGY:'Servizio IGY'};
const modCat=o=>{const m=st.modelli.find(x=>x.id===o.modello);const c=m?m.cat:(TIPI[o.tipo]?TIPI[o.tipo].bu:'');return c==='PAC'?'CNS':c};
const KIND={UX:'ux',CNS:'pac',HST:'hst',IGY:'igy'};
const colOf=(k,o)=>k==='prev'?(o.stato==='lead'?'lead':o.stato==='accettato'?'accettati':'inviati'):k==='fat'?'emesse':((!FLOW[o.bu]||!FLOW[o.bu].includes(o.col))&&BUCOL[o.bu]?BUCOL[o.bu]:o.col);
const cardBu=(k,o)=>k==='fat'?o.bu:k==='prev'?(o.stato==='lead'?'':modCat(o)):o.bu;
const isEmessa=f=>f.stato==='fatta';
function setCol(p,col){if(col==='conclusi'&&p.col!=='conclusi')p.concluso=today();p.col=col;p.stato=col==='conclusi'?'completato':'attivo'}
function boardItems(){
 const it=[];
 st.prev.filter(p=>p.stato==='lead'||p.stato==='bozza'||p.stato==='inviato'||(p.stato==='accettato'&&!p.progettoId)).forEach(o=>it.push({k:'prev',o}));
 st.prog.filter(o=>o.bu!=='HST').forEach(o=>it.push({k:'prog',o}));
 return it.filter(x=>match(x.o,'board'));
}
const BUCOLS={UX:['lead','inviati','accettati','doing','standby','conclusi'],CNS:['lead','inviati','accettati','ricorrenti','doing','conclusi'],HST:['lead','inviati','accettati'],IGY:['lead','inviati','accettati','coworkers','conclusi']};
function boardCol(k,o){const c=colOf(k,o);if(k==='prev'){if(c==='inviati'){const g=sopProg(o,'preventivo');if(g.t&&g.d<g.t)return 'lead'}return c}if(k==='prog'){if((o.endStart||o.offStart)&&o.col!=='conclusi')return 'conclusi';if(o.col!=='conclusi'){const g=sopPending(o);if(g&&!/ END$/.test(g.lab))return 'accettati'}}return c}
function vBoard(){
 const fb=ui.filter.boardbu||'',VC=(fb?COLS.filter(c=>BUCOLS[fb].includes(c.k)):COLS).filter(c=>c.k!=='emesse'),its=boardItems().filter(x=>!fb||colOf(x.k,x.o)==='lead'||cardBu(x.k,x.o)===fb),t=today();
 const buF=seg('boardbu',[['','Tutto']].concat(['UX','CNS','HST','IGY'].map(b=>[b,'<b>'+b+'</b>'])),fb).replace('<div class="seg"','<div class="seg segbu" data-on="'+fb+'"')+'<span class="sp"></span>'+searchBox('board')+'<button type="button" class="eyeb" data-eyepr aria-pressed="'+(ui.nopr?'true':'false')+'" aria-label="'+(ui.nopr?'Mostra i prezzi':'Nascondi i prezzi')+'" title="'+(ui.nopr?'Mostra i prezzi':'Nascondi i prezzi')+'">'+(ui.nopr?'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a10 10 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>':'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>')+'</button>';
 document.body.classList.toggle('nopr',!!ui.nopr);let h=(st.prev.some(p=>p.demo)||st.prog.some(p=>p.demo)||st.fat.some(f=>f.demo)?'<div class="warnbar" style="background:#dbe9f3;color:var(--sky);display:flex;gap:10px;align-items:center;flex-wrap:wrap">Card di prova prese dalle prime card Trello di ogni colonna.<button class="btn s sm" data-act="cleardemo" style="margin-left:auto">Rimuovi card di prova</button></div>':'')+'<div class="vh">'+buF+'</div><div class="jumpw"><button type="button" class="jarr" data-jarr="-1" aria-label="Colonna precedente"><svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 6l-6 6 6 6\"/></svg></button><nav class="jump"><span class="jind" aria-hidden="true"></span>'+VC.map(c=>{const n=its.filter(x=>boardCol(x.k,x.o)===c.k).length,b=COLBU[c.k];return '<button data-jump="'+c.k+'"'+(b?' data-bu="'+b+'"':'')+' class="'+((ui.jump||'lead')===c.k?'on':'')+'"><span class="jl">'+(w=>{if(w.length<2)return esc(w.join(' '));let bi=1,bd=1e9;for(let i=1;i<w.length;i++){const d=Math.abs(w.slice(0,i).join(' ').length-w.slice(i).join(' ').length);if(d<bd){bd=d;bi=i}}return esc(w.slice(0,bi).join(' '))+'<br>'+esc(w.slice(bi).join(' '))})(c.s.split(' '))+'</span>'+''+'</button>'}).join('')+'</nav><button type="button" class="jarr" data-jarr="1" aria-label="Colonna successiva"><svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 6l6 6-6 6\"/></svg></button></div><div class="board">';
 VC.forEach(c=>{
  const cs=its.filter(x=>boardCol(x.k,x.o)===c.k).sort(c.k==='coworkers'?(a,b)=>(a.o.deadline||'9999').localeCompare(b.o.deadline||'9999')||String(a.o.cliente).localeCompare(String(b.o.cliente)):(a,b)=>num(b.o.importo)-num(a.o.importo)||String(a.o.cliente).localeCompare(String(b.o.cliente)));
  const tot=cs.reduce((a,x)=>a+num(x.o.importo),0);
  h+='<section class="col" data-col="'+c.k+'"><div class="ch"><span class="cn">'+c.n+' '+c.e+' '+cs.length+' '+c.s+'</span><span class="cm">'+(tot?'<span class="pr">'+eur(tot)+'</span>':'')+'</span></div>'+
   '<div class="cl">'+(colSop(c).length?'<ol class="colsop">'+colSop(c).map(s=>'<li>'+esc(s.replace('N giorni (Impostazioni)',(st.set.follow||7)+' giorni'))+'</li>').join('')+'</ol>':'')+cs.map(x=>{if(x.k==='fat'){const f=x.o;return '<article class="kc'+(ui.lastCard==='fat:'+f.id?' last':'')+'" data-kc="fat:'+f.id+'" data-pos="0" tabindex="0" style="cursor:pointer"><div class="kl">'+(f.bu==='IGY'&&!f.incassata?'<span class="lb" style="background:var(--red)">NON INCASSATA</span>':'')+'</div><div class="kt">'+buPill(f.bu)+'<b>'+esc(String(f.cliente||'').toUpperCase())+'</b> '+esc(f.desc||'')+'</div><div class="km"><span class="pr">'+eur(f.importo)+VS(f)+'</span><span>n. '+esc(f.numero||'—')+'</span><span>'+ico('calendario',13)+fd(f.emessa)+'</span></div></article>'}const o=x.o,due=x.k==='prev'?o.follow:o.deadline,late=due&&due<t&&c.k!=='conclusi'&&!o.dueOk,ref=x.k==='prog'&&o.parentId&&find('prog',o.parentId)||o,key=x.k==='prev'?'preventivo':projKey(ref),p=sopProg(ref,key);
    const bu=cardBu(x.k,o);
    return '<article class="kc'+(ui.lastCard===x.k+':'+o.id?' last':'')+'" draggable="true" data-kc="'+x.k+':'+o.id+'" data-pos="'+(o.pos||0)+'" tabindex="0"><div class="kl">'+(()=>{const ms=missing(x.k,o).filter(z=>!(x.k==='prog'&&z.f==='@sop')),n=ms.length;return (x.k==='prog'?cBadge(o):x.k==='prev'&&o.stato!=='lead'&&o.stato!=='rifiutato'&&p.t&&(p.d<p.t||c.k==='accettati')?'<span class="cb sopp'+(p.d<p.t?' ko':' ok')+'">NEW PREV '+p.d+'/'+p.t+'</span>':'')})()+'</div><div class="kt">'+buPill(bu)+'<b>'+esc(String(o.cliente||'').toUpperCase())+'</b> '+esc(x.k==='prog'?cardName(o):(o.titolo||''))+'</div><div class="km">'+(c.k==='lead'?'<span>'+ico('calendario',13)+fd(o.data)+'</span>':(
     (num(o.importo)?'<span class="pr">'+eur(num(o.importo))+VS(o)+'</span>':'')+(x.k==='prog'&&o.bu==='IGY'?(()=>{const da=igyStart(o);return da||due?'<span title="Periodo in corso" class="'+(late?'cost':'')+'">'+ico('calendario',13)+(da?fd(da):'—')+' → '+(due?fd(due):'—')+'</span>':''})():x.k==='prog'&&o.bu==='CNS'?((o.rifData||o.creato)?'<span title="Data di creazione">'+ico('calendario',13)+'Creato '+fd(o.rifData||o.creato)+'</span>':''):due?'<span class="'+(o.dueOk?'ok':late?'cost':'')+'">'+ico('calendario',13)+fd(due)+'</span>':'')+(c.k==='lead'?'<span>'+ico('calendario',13)+fd(o.data)+'</span>':c.k==='inviati'?(()=>{autoColInviati(o);const st2=colSop(c),ch=colChecks(o,'inviati'),dn=st2.filter((_,i)=>ch[i]).length;return ''})():'')))+'</div></article>'}).join('')+'</div>'+
   '</section>';
 });
 return h+'</div><div class="fab"><button class="btn p" data-newpick>'+ico('plus')+'Nuovo</button></div>';
}
function prevMiss(o){const m=[],P=(lab,g)=>{if(g.t&&g.d<g.t)m.push('SOP '+lab+' ('+g.d+'/'+g.t+')')};
 if(o.bu==='IGY'&&o.tipo==='coworker'){P('IGY START',prg(igyOnReq(o)));P('IGY RINN',prg(igyRnReq(o)))}
 else if(o.bu==='CNS'){P('CNS START',sopProg(o,'pac'));if(curPer(o)>0)P('CNS RINN',prg(pacRnReq(o)))}
 else if(o.bu==='UX'){const rf=o.parentId&&find('prog',o.parentId)||o,k=projKey(rf);if(k&&st.sops[k]){P(SOPAB[k]||'SOP',sopProg(rf,k));if(sopTT(k)&&!rf.ttTimer)m.push('timer TrackingTime')}}
 return m}
function moveCard(k,id,col,pos){ui.lastCard=k+':'+id;
 const o=find(k,id);if(!o)return;const from=colOf(k,o);if(from===col)return render();
 const no=t=>{toast(t);render()};const CN=c=>COLS.find(x=>x.k===c).s;
 if(k==='fat')return no('Qui arrivano solo fatture emesse: apri la fattura e premi Segna emessa');
 const u=snapshot();let msg='';
 if(k==='prev'){
  if(o.stato==='lead'){if(col!=='inviati')return no('Un lead può andare solo in Preventivi inviati');if(gate(o,()=>reqs('prev',Object.assign({},o,{follow:o.follow||'x'}),'inviato'),'prev','Per farlo diventare preventivo compila'))return render();o.stato='inviato';if(!o.follow)o.follow=addDays(today(),st.set.follow||7);msg='In preventivi inviati'+(o.numero?'':': crea il documento da "Nuovo preventivo"')}
  else if(col==='accettati'){if(gate(o,()=>{const r=reqs('prev',o,'accettato').filter(x=>x.f!=='pdfFirmato'),g=sopProg(o,'preventivo');if(g.t&&g.d<g.t)r.push({f:'@sop',l:'SOP NEW PREV ('+g.d+'/'+g.t+')'});return r},'prev','Per segnarlo accettato completa'))return render();o.stato='accettato';msg='Preventivo accettato: ora trasformalo in '+(BUNAME[modCat(o)]||'progetto')}
  else if(col==='inviati'){o.stato='inviato';msg='Riportato in Preventivi inviati'}
  else if(o.stato==='accettato'&&['doing','ricorrenti','coworkers'].includes(col)){render();return transformPrev(o)}
  else return no(o.stato==='accettato'?'Un preventivo accettato non si sposta: usa Trasforma':'Prima segnalo accettato, poi trasformalo');
 }else{
  if(from==='conclusi')return no('Una card conclusa non si riapre: creane una nuova');
  if(!(FLOW[o.bu]||[]).includes(col))return no('Un '+BUNAME[o.bu]+' va solo in: '+(FLOW[o.bu]||[]).map(CN).join(', '));
  if(o.bu==='IGY'&&col==='conclusi'){if(!o.offStart){const pm=prevMiss(o);if(pm.length){render();return toast(CL(o)+'Per avviare la chiusura completa prima: '+pm.join(', '))}}const first=!o.offStart;igyOffStart(o);const nm=first?endPrep(o):0;const ms=igyReq(o).concat(igyOffReq(o)).filter(x=>!x.ok);if(ms.length){save();render();if(dState&&dState.id===id)openDrawer(k,id);return toast(CL(o)+(first?'Offboarding avviato'+(nm?' ('+nm+(nm===1?' fattura passata':' fatture passate')+' in Da emettere)':'')+'. ':'')+'Per archiviare completa: '+ms.map(x=>x.l).join(', '),first?u:null)}}
  else if(o.bu==='CNS'&&col==='conclusi'){if(!o.offStart){const pm=prevMiss(o);if(pm.length){render();return toast(CL(o)+'Per avviare la chiusura completa prima: '+pm.join(', '))}}const first=!o.offStart;let nm=0;if(first){o.offStart=today();nm=endPrep(o)}const ms=reqs('prog',o).concat(pacRnReq(o).filter(x=>!x.ok),pacOffReq(o).filter(x=>!x.ok));if(ms.length){save();render();if(dState&&dState.id===id)openDrawer(k,id);return toast(CL(o)+(first?'CNS END avviata'+(nm?' ('+nm+(nm===1?' fattura passata':' fatture passate')+' in Da emettere)':'')+'. ':'')+'Per archiviare completa: '+ms.map(x=>x.l).join(', '),first?u:null)}}
  else if(o.bu==='UX'&&col==='conclusi'){if(!o.endStart){const pm=prevMiss(o);if(pm.length){render();return toast(CL(o)+'Per avviare la chiusura completa prima: '+pm.join(', '))}}const first=!o.endStart;let nm=0;if(first){o.endStart=today();nm=endPrep(o)}const ms=reqs('prog',o).concat(uxEndReq(o).filter(x=>!x.ok));if(ms.length){save();render();if(dState&&dState.id===id)openDrawer(k,id);return toast(CL(o)+(first?'UX END avviata'+(nm?' ('+nm+(nm===1?' fattura passata':' fatture passate')+' in Da emettere)':'')+'. ':'')+'Per archiviare completa: '+ms.map(x=>x.l).join(', '),first?u:null)}}
  else if(gate(o,()=>reqs('prog',o),'prog','Per spostarla completa'))return render();
  if(col==='conclusi'){const fut=st.fat.filter(f=>f.progettoId===o.id&&f.stato==='contab'&&f.tipo==='rinnovo');if(fut.length&&!o._concOk){render();return toast(CL(o)+'Archiviando elimini '+(fut.length===1?'il rinnovo futuro':fut.length+' rinnovi futuri')+' in Contabilizzate: '+fut.map(f=>fd(f.data)+' '+eur(f.importo)).join(', '),null,['Archivia ed elimina',()=>{o._concOk=1;moveCard(k,id,col,pos)}])}delete o._concOk;const n=concludi(o);msg='Progetto archiviato';setTimeout(()=>fxConfetti(o.bu),120)+(n?' · '+n+(n===1?' fattura passata':' fatture passate')+' in Da emettere':'')}else{setCol(o,col);msg='Spostata in '+CN(col)}
 }
 if(pos!=null)o.pos=pos;save();render();if(dState&&dState.id===id)openDrawer(k,id);toast(CL(o)+msg,u,col==='conclusi'&&/fattura/.test(msg)?GO.fat(st.fat.filter(f=>f.progettoId===id&&f.stato==='dafare')):k==='prev'&&col==='accettati'?GO.card('prev',id,'Trasforma'):null);
}
/* Preventivo accettato → si trasforma nella card del template (UX, CNS, HST) */
function transformPrev(o){if(o.stato==='accettato'&&gate(o,()=>{const r=reqs('prev',o,'accettato'),g=sopProg(o,'preventivo');if(g.t&&g.d<g.t)r.push({f:'@sop',l:'SOP NEW PREV ('+g.d+'/'+g.t+')'});return r},'prev','Per trasformarlo completa')){render();if(!(dState&&dState.id===o.id))openDrawer('prev',o.id);return}const c=modCat(o);if(KIND[c])return actionDialog(KIND[c],o);
 dState={k:'pick'};$('dTitle').textContent='Trasforma il preventivo · '+o.cliente;
 $('dBody').innerHTML='<div class="sec"><p class="note" style="margin:0 0 10px">Il preventivo non ha un template: scegli la tipologia.</p><div class="labs">'+Object.keys(KIND).map(b=>'<button type="button" class="pill" data-pick="'+b+'">'+BUNAME[b]+'</button>').join('')+'</div></div>';
 $('dFoot').innerHTML='<span style="flex:1"></span><button class="btn g" id="pk_x">Annulla</button>';document.body.classList.add('open');$('pk_x').onclick=closeDrawer;
 $('dBody').querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>actionDialog(KIND[b.dataset.pick],o));
}
function acceptPrevOld(o){const p=makeProject({tipo:o.tipo,cliente:o.cliente,titolo:o.titolo,importo:o.importo,note:o.note,voci:o.voci,prevId:o.id});p.labels=(o.labels||[]).slice();p.firmato=!!o.firmato;p.pos=o.pos;p.doc=o.doc||'';p.ivaEsc=!!o.ivaEsc;p.rc=!!o.rc;st.fat.filter(f=>f.progettoId===p.id).forEach(f=>{f.ivaEsc=p.ivaEsc;f.rc=p.rc});if(o.demo)p.demo=true;o.stato='accettato';o.progettoId=p.id;return p}
function concludi(o){let n=0;st.fat=st.fat.filter(f=>!(f.progettoId===o.id&&f.stato==='contab'&&f.tipo==='rinnovo'));st.fat.forEach(f=>{if(f.progettoId===o.id&&f.stato==='contab'&&f.tipo!=='rinnovo'){f.stato='dafare';f.data=today();n++}});setCol(o,'conclusi');return n}
function fade(el){const l=el.scrollLeft>2,r=el.scrollLeft+el.clientWidth<el.scrollWidth-2;el.classList.toggle('fl',l);el.classList.toggle('fr',r)}
function bindBoard(){
 const m=$('main');let drag=null;
 m.querySelectorAll('.kc').forEach(c=>{
  c.onclick=()=>{const [k,id]=c.dataset.kc.split(':');openDrawer(k,id)};
  c.onkeydown=e=>{if(e.key==='Enter')c.onclick()};
  c.ondragstart=e=>{if(c.dataset.kc.startsWith('fat:')){e.preventDefault();return}drag=c;c.classList.add('drag');e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',c.dataset.kc)}catch(x){}};
  c.ondragend=()=>{c.classList.remove('drag');m.querySelectorAll('.col.over').forEach(x=>x.classList.remove('over'))};
 });
 m.querySelectorAll('.col').forEach(col=>{
  col.ondragover=e=>{e.preventDefault();col.classList.add('over')};
  col.ondragleave=e=>{if(!col.contains(e.relatedTarget))col.classList.remove('over')};
  col.ondrop=e=>{e.preventDefault();col.classList.remove('over');if(!drag)return;
   const cards=[...col.querySelectorAll('.kc')].filter(x=>x!==drag);let i=cards.findIndex(x=>{const r=x.getBoundingClientRect();return e.clientY<r.top+r.height/2});if(i<0)i=cards.length;
   const pv=i>0?+cards[i-1].dataset.pos:null,nx=i<cards.length?+cards[i].dataset.pos:null;
   const pos=pv==null&&nx==null?Date.now():pv==null?nx-1000:nx==null?pv+1000:(pv+nx)/2;
   const [k,id]=drag.dataset.kc.split(':');drag=null;
   if(col.dataset.col==='emesse'){toast('Qui arrivano solo fatture emesse: apri la fattura e premi Segna emessa');return render()}if(colOf(k,find(k,id))===col.dataset.col){render()}else moveCard(k,id,col.dataset.col,pos)};
 });
 const jp=m.querySelector('.jump'),bd=m.querySelector('.board'),ind=m.querySelector('.jind');let lock=0;
 const place=(k,anim)=>{const b=jp&&jp.querySelector('[data-jump="'+k+'"]');if(!b||!ind)return;ui.jump=k;jp.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));ind.classList.toggle('noanim',!anim);ind.dataset.bu=b.dataset.bu||'';ind.style.width=b.offsetWidth+'px';ind.style.transform='translateX('+b.offsetLeft+'px)';
  const l=b.offsetLeft,r=l+b.offsetWidth;if(l<jp.scrollLeft||r>jp.scrollLeft+jp.clientWidth)jp.scrollTo({left:l-24,behavior:anim?'smooth':'auto'})};
 /* mobile: all'apertura della bacheca si parte da Progetti in sviluppo, con il link centrato tra le frecce */
 if(!window.__bOpen&&matchMedia('(max-width:860px)').matches){const c0=m.querySelector('.col[data-col="doing"]'),b0=jp&&jp.querySelector('[data-jump="doing"]');if(c0&&b0&&bd){ui.jump='doing';lock=Date.now();bd.scrollLeft=c0.offsetLeft-bd.offsetLeft;ui.boardX=bd.scrollLeft}}
 window.__bOpen=1;
 place(ui.jump||'lead',false);
 if(ui.jump==='doing'&&!window.__bCen&&matchMedia('(max-width:860px)').matches){window.__bCen=1;const b0=jp&&jp.querySelector('[data-jump="doing"]');if(b0)jp.scrollLeft=b0.offsetLeft+b0.offsetWidth/2-jp.clientWidth/2}
 if(!window.__bHash){window.__bHash=1;addEventListener('hashchange',()=>{if(!/^#bacheca\b/.test(location.hash)&&location.hash!==''&&location.hash!=='#'){window.__bOpen=0;window.__bCen=0}})}
 if(!window.__jrs){window.__jrs=1;addEventListener('resize',()=>{const j=document.querySelector('.jump'),i=j&&j.querySelector('.jind'),b=j&&j.querySelector('button.on');if(i&&b){i.classList.add('noanim');i.style.width=b.offsetWidth+'px';i.style.transform='translateX('+b.offsetLeft+'px)'}})}
 m.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{const c=m.querySelector('.col[data-col="'+b.dataset.jump+'"]');lock=Date.now();place(b.dataset.jump,true);if(c&&bd)bd.scrollTo({left:c.offsetLeft-bd.offsetLeft,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
 if(bd){if(ui.boardX)bd.scrollLeft=ui.boardX;bd.addEventListener('scroll',()=>{ui.boardX=bd.scrollLeft;fade(bd);if(Date.now()-lock<900)return;const cols=[...bd.querySelectorAll('.col')];const x=bd.scrollLeft;let best=cols[0];cols.forEach(c=>{if(c.offsetLeft-bd.offsetLeft<=x+40)best=c});if(best&&best.dataset.col!==ui.jump)place(best.dataset.col,true)},{passive:true});fade(bd)}
 if(jp){jp.addEventListener('scroll',()=>fade(jp),{passive:true});fade(jp)}
 if(window.boardRO)window.boardRO.disconnect();window.boardRO=new ResizeObserver(()=>{bd&&fade(bd);jp&&fade(jp);place(ui.jump||'lead',false)});bd&&window.boardRO.observe(bd);
 m.querySelectorAll('[data-addlead]').forEach(b=>b.onclick=()=>{ui.quickLead=true;render();const i=$('ql_c');i&&i.focus()});
 m.querySelectorAll('[data-qlx]').forEach(b=>b.onclick=()=>{ui.quickLead=false;render()});
 m.querySelectorAll('[data-qlead]').forEach(f=>{f.onsubmit=e=>{e.preventDefault();const c=$('ql_c').value.trim();if(!c){toast('Scrivi il nome del cliente');return $('ql_c').focus()}const ps=st.prev.filter(p=>p.stato==='lead').map(p=>p.pos||0);st.prev.push({id:uid(),numero:'',cliente:c,titolo:$('ql_d').value.trim(),tipo:'semplice',importo:0,voci:[],data:today(),follow:'',stato:'lead',note:'',checks:{},labels:[],pos:(ps.length?Math.max(...ps):0)+1000});ui.lastCard='prev:'+st.prev[st.prev.length-1].id;save();render();const i=$('ql_c');i&&i.focus();toast(String(st.prev[st.prev.length-1].cliente).toUpperCase()+' · Lead aggiunto')};
  f.onkeydown=e=>{if(e.key==='Escape'){ui.quickLead=false;render()}}});
 m.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>actionDialog(b.dataset.action));
 m.querySelectorAll('[data-addprog]').forEach(b=>b.onclick=()=>{const tipo=b.dataset.addprog==='ricorrenti'?'pac':b.dataset.addprog==='coworkers'?'coworker':'semplice';ui.newObj={bu:TIPI[tipo].bu,tipo,col:b.dataset.addprog,cliente:'',titolo:'',importo:0,ore:tipo==='pac'?10:0,deadline:addDays(today(),st.set.settimane*7),pot:5,pri:'p3',note:'',labels:[]};openDrawer('prog',null,true)});
}
/* ---------- Azioni colonna Preventivi accettati ---------- */
function colChecks(o,k){o.colChecks=o.colChecks||{};o.colChecks[k]=o.colChecks[k]||{};return o.colChecks[k]}
function autoColInviati(o){const c=colChecks(o,'inviati'),L=colSop(COLS.find(x=>x.k==='inviati')),ie=L.findIndex(x=>/effort/i.test(x)),ifu=L.findIndex(x=>/^Inserisci follow/i.test(x));if(num(o.importo)>0&&ie>=0)c[ie]=true;if(o.follow&&ifu>=0)c[ifu]=true}
function colSopSec(o,k,alt,altTitle){const col=COLS.find(c=>c.k===k);if(!col&&!alt)return'';const steps=alt||colSop(col);if(!steps.length)return'';const ch=colChecks(o,k),d=steps.filter((_,i)=>ch[i]).length;
 return '<div class="sec"><h3>SOP 🐝 '+(altTitle?esc(altTitle):esc(col.s))+'<span class="sp"></span>'+sbar({d,t:steps.length})+'<span class="badge '+(d===steps.length?'g':'')+'">'+d+'/'+steps.length+'</span></h3>'+steps.map((s,i)=>'<div class="step '+(ch[i]?'done':'')+'"><label class="sw"><input type="checkbox" data-colchk="'+k+':'+i+'" '+(ch[i]?'checked':'')+'><i></i></label><span class="tx">'+esc(s.replace('N giorni (Impostazioni)',(st.set.follow||7)+' giorni'))+'</span></div>').join('')+'</div>'}
const pacT=()=>{if(!st.set.pacT)st.set.pacT=(window.PM_DEMO_DEF&&PM_DEMO_DEF.pacT)||[{ore:5,rate:0},{ore:10,rate:0},{ore:15,rate:0},{ore:12.5,rate:0,altro:1}];return st.set.pacT};
const fmtN2=n=>String(Math.round(n*100)/100).replace('.',',');
const HSTSERV=['Dominio','Web hosting','Email','DB','VPS','Whistleblowing','AccessiWeb'];
const HSTMAP={Hosting:'Web hosting',Database:'DB',Accessibility:'AccessiWeb'};
const hstServ=p=>(p.servizi||[]).filter(x=>HSTSERV.includes(x)).join(', ')||'—';
const IGYSERV={fisso:[['Abbonamento mensile',{m:1}],['Abbonamento trimestrale',{m:3}],['Abbonamento semestrale',{m:6}]],occasionale:[['Giornaliero',{d:0}],['Free pass',{d:0}],['Settimanale',{d:6}],['Sala riunioni giornata intera',{d:0}],['Sala riunioni mezza giornata',{d:0}],['Carnet 5 ingressi',{d:60}],['Carnet 10 ingressi',{d:60}]]};
const igyDur=(t,sv)=>(IGYSERV[t].find(x=>x[0]===sv)||IGYSERV[t][0])[1];
const igyEnd=(t,sv,s)=>{const d=igyDur(t,sv);return d.m?addMonths(s,d.m):addDays(s,d.d)};
/* IGY onboarding: campi con stato (sostituiscono la SOP vuota) */
const igyLab=t=>(t||'fisso')==='fisso'?'Abbonamento (Dedicated desk)':'Pacchetto';
function igyNewId(cli){const c=String(cli||'').trim().toLowerCase();const same=st.prog.find(p=>p.bu==='IGY'&&p.igyId&&String(p.cliente).trim().toLowerCase()===c);if(same)return same.igyId;let mx=0;st.prog.forEach(p=>{if(p.igyId)mx=Math.max(mx,parseInt(String(p.igyId).replace(/\D/g,''),10)||0)});return 'IGY'+String(mx+1).padStart(3,'0')}
function igyFat(o,per){if(per==null)per=curPer(o);const fs=st.fat.filter(f=>f.progettoId===o.id&&(f.per||0)===per);if(!fs.length&&o.pagFuori&&o.pagFuori[per])return{fat:'FUORI',pag:'OK'};const fat=!fs.length?'NO':fs.every(f=>f.stato==='fatta')?'EMESSA':'SEGNATA';const pag=fs.length&&fs.every(f=>f.stato==='fatta'&&f.incassata)?'OK':'KO';return{fat,pag}}
function igyReq(o){return igyOnReq(o).concat(igyRnReq(o))}
function igyRnReq(o){const P=curPer(o);if(!P)return [];const F=igyFat(o,P);return[{f:'@fat',l:'fattura del rinnovo segnata o emessa',ok:F.fat!=='NO'},{f:'@pag',l:'pagamento del rinnovo OK',ok:F.pag==='OK'},{f:'rnMail',l:'email di conferma rinnovo',ok:o.rnMailPer===P}]}
function igyOffReq(o){const nf=openFat(o);return[{f:'chiave',l:'accessi a NO',ok:!IGYACC.some(a=>/^(SI|DA .+)$/.test(o[a[0]]||''))},{f:'@pag',l:nf?(nf===1?'1 fattura da incassare':nf+' fatture da incassare'):'fatture incassate',ok:!nf},{f:'recensione',l:'richiesta recensione',ok:!!o.recensione}]}
const igyPhase=o=>{const C=(lab,r)=>({lab,d:r.filter(x=>x.ok).length,t:r.length});if(o.col==='conclusi')return C('OFF',igyOffReq(o));const on=C('ON',igyOnReq(o));if(on.d<on.t)return on;const rn=igyRnReq(o),R=C('RINN',rn);if(rn.length&&R.d<R.t)return R;if(o.offStart)return C('OFF',igyOffReq(o));return rn.length?R:on};
function igyOffStart(o){if(o.offStart)return;o.offStart=today();IGYACC.forEach(a=>{if(o[a[0]]==='SI')o[a[0]]=a[2][3];else if(/^DA (ATTIVARE|CONSEGNARE)$/.test(o[a[0]]||''))o[a[0]]='NO'})}
function igyOnReq(o){const T=v=>String(v||'').trim(),F=igyFat(o,0);return[{f:'igyId',l:'ID coworker',ok:!!o.igyId},{f:'servizio',l:igyLab(o.igyTipo).toLowerCase(),ok:!!T(o.servizio)},{f:'attivazione',l:'data inizio',ok:!!(o.attivazione||o.inizio)},{f:'contratto',l:'contratto firmato',ok:!!T(o.contratto)},{f:'scansione',l:'scansione documento',ok:!!T(o.scansione)},{f:'@fat',l:'fattura segnata o emessa',ok:F.fat!=='NO'},{f:'@pag',l:'pagamento OK (fattura incassata)',ok:F.pag==='OK'},{f:'chiave',l:'chiave cancellino da consegnare',ok:!/^DA (ATTIVARE|CONSEGNARE)$/.test(o.chiave||'')},{f:'calendario',l:'accesso calendario da attivare',ok:o.calendario!=='DA ATTIVARE'},{f:o.wifi==='SI'?(T(o.wifiUser)?'wifiPass':'wifiUser'):'wifi',l:o.wifi==='SI'?'utente e password wifi':'accesso wifi da attivare',ok:o.wifi!=='DA ATTIVARE'&&(o.wifi!=='SI'||(!!T(o.wifiUser)&&!!T(o.wifiPass)))},{f:o.apriportaStato==='SI'?(T(o.apriporta)?'apriportaPos':'apriporta'):'apriportaStato',l:o.apriportaStato==='SI'?'codice e posizione apriporta':'stato apriporta da attivare',ok:o.apriportaStato!=='DA ATTIVARE'&&(o.apriportaStato!=='SI'||(!!T(o.apriporta)&&!!T(o.apriportaPos)))}]}
const IGYACC=[['chiave','Chiave cancellino',['','SI','NO','DA RESTITUIRE','DA CONSEGNARE']],['allarme','Accesso app allarme',['','SI','NO','DA DISATTIVARE']],['calendario','Accesso calendario',['','SI','NO','DA DISATTIVARE','DA ATTIVARE']],['wifi','Accesso wifi',['','SI','NO','DA DISATTIVARE','DA ATTIVARE']],['apriportaStato','Accesso apriporta',['','SI','NO','DA DISATTIVARE','DA ATTIVARE']]];
const IGYREC="{nome}, ci lasci una recensione?\n\nCiao {nome},\n\ncome ti trovi al Grande YEAH? Se ti va, lasciaci una recensione: bastano due minuti e ci aiuta tantissimo a farci conoscere → {link_recensione}\n\nGrazie mille!\n\nAndrea - Il Grande YEAH!";
const PACCL="{nome}, il tuo pacchetto ore è concluso\n\nCiao {nome},\n\nil pacchetto {descrizione} ({rif}) è concluso. Qui trovi il report finale delle ore: {link_foglio}\n\nGrazie per la collaborazione! Quando ti serve di nuovo una mano, scrivimi.\n\nAndrea";
const UXCL="{nome}, {titolo} è concluso!\n\nCiao {nome},\n\nil progetto {titolo} è concluso: grazie per la fiducia e per il lavoro fatto insieme!\n{saldo_frase}\nSe in futuro ti serve una mano, per modifiche o nuovi progetti, scrivimi pure.\n\nA presto,\nAndrea";
const MAILT={pv:"{nome}, ecco il preventivo per {titolo}\n\nCiao {nome},\n\ngrazie per la chiacchierata. Come promesso ti mando il preventivo per {titolo}: {link}\n\nTi lascio anche qualche lavoro simile che ho seguito:\n- \n\nSe hai domande o vuoi cambiare qualcosa, scrivimi pure.\n\nAndrea",
acc:"{nome}, fattura di acconto per {titolo}\n\nCiao {nome},\n\nti mando la fattura di acconto per {titolo}: {importo}. Appena arriva il pagamento partiamo con il lavoro.\n\nGrazie!\n\nAndrea",
pac:"{nome}, il tuo pacchetto ore è attivo\n\nCiao {nome},\n\nti mando la fattura del pacchetto {titolo} ({rif}). Qui trovi il report delle ore, sempre aggiornato: {link}\n\nQuando ti serve qualcosa, scrivimi.\n\nAndrea",
pacr:"{nome}, il tuo pacchetto ore è rinnovato\n\nCiao {nome},\n\nti mando la fattura del rinnovo del pacchetto {titolo} ({rif}). Il report delle ore è qui, sempre aggiornato: {link}\n\nGrazie di continuare a lavorare con me!\n\nAndrea"};
function mailFor(o,key,s){const MK={preventivo:'pv',ux_completo:'acc',pac:'pac',pac_rinnovo:'pacr'},k=MK[key];if(!k)return null;if(!(s.t==='Mail'||(k==='acc'&&/Invia fattura acconto/i.test(s.s))))return null;
 const nm=String(o.cliente||'').trim(),miss=[];let link='',imp='';
 if(k==='pv'){link=String(o.doc||'').trim();if(!link)miss.push('link del preventivo')}
 if(k==='pac'||k==='pacr'){link=String(o.foglio||'').trim();if(!link)miss.push('link al foglio ore')}
 if(k==='acc'){const f=st.fat.find(x=>x.progettoId===o.id&&x.tipo==='acconto');if(f)imp=eur(num(f.importo))+' '+vatTxt(f);else miss.push('fattura di acconto')}
 const t=MAILT[k].split('{nome}').join(nm||'[DA COMPILARE]').split('{titolo}').join(o.titolo||'').replace('{rif}',k.startsWith('pac')?pacRif(o):'').replace('{link}',link||'[DA COMPILARE]').replace('{importo}',imp||'[DA COMPILARE]'),i=t.indexOf('\n'),op=ui.bz&&ui.bz[k];
 return {btn:'<button type="button" class="btn s sm" data-bz="'+k+'" aria-expanded="'+!!op+'" aria-controls="'+k+'Box">Bozza email</button>',box:'<div class="wlbox" id="'+k+'Box"'+(op?'':' hidden')+'><div class="wlh"><span class="wlbtn"><button type="button" class="btn s sm" data-mcopy="'+k+':s">Copia oggetto</button><button type="button" class="btn s sm" data-mcopy="'+k+':b">Copia testo</button></span></div>'+(miss.length?'<p class="wlmiss" id="'+k+'Miss">Manca: '+esc(miss.join(', '))+'</p>':'')+'<div class="wlsub" id="'+k+'Sub">'+esc(t.slice(0,i))+'</div><pre class="wltxt" id="'+k+'Txt">'+esc(t.slice(i).replace(/^\n+/,''))+'</pre></div>'}}
const IGYSAL="Grazie {nome}, alla prossima!\n\nCiao {nome},\n\nil tuo {servizio} al Grande YEAH si è concluso. Grazie per il tempo passato in coworking con noi!\n{chiave_frase}\nSe ti va, lasciaci una recensione: ci aiuta tantissimo → {link_recensione}\n\nQuando vuoi tornare, la tua scrivania ti aspetta.\n\nAndrea - Il Grande YEAH!";
const IGYRN="{nome}, il tuo {servizio_nuovo} è rinnovato!\n\nCiao {nome},\n\nti confermo il rinnovo del tuo {servizio_nuovo} al Grande YEAH!\n\nPeriodo: {periodo}\nImporto: {importo}\n\nChiave, wifi e codice apriporta restano gli stessi: non devi fare niente.\n\nGrazie di continuare a lavorare con noi, ci vediamo in coworking!\n\nAndrea - Il Grande YEAH!";
const IGYWL="{nome}, welcome al Grande YEAH!\n\nSono Andrea e ti do il benvenuto nel nostro spazio di coworking. Ecco una breve comunicazione di servizio con le domande più frequenti. Per qualsiasi altra necessità sono a tua disposizione.\n\n\n🔑 ACCESSO\n\nRiceverai una chiave per aprire il cancellino di accesso pedonale dall’esterno. \n\nPer entrare inserisci questo numero personale nella tastiera che troverai vicino alla porta:\n\nCodice apriporta: {apriporta_codice}\n\nDalle ore 18:00 alle 9:00 la porta verrà chiusa a chiave e la serratura elettronica verrà disattivata. Se hai necessità di usare gli spazi in questa fascia oraria, avvisami e ci organizzeremo.\n\n\n🛜 INTERNET\n\nPer collegare i tuoi dispositivi a internet collegati alla rete wifi \"IL GRANDE YEAH!\" e inserisci questi dati.\n\nUtente: {wifi_user}\n\nPassword: {wifi_password}\n\n\n🗓️ SALA RIUNIONI\n\nRiceverai una notifica email da Google Calendar per informarti che sei stato aggiunto al nostro calendario condiviso.\n\nPer utilizzare il calendario dovrai prima cliccare sul link \"aggiungi calendario\" contenuto nella prima notifica email.\n\nPuoi usare la sala riunioni (e tutti gli spazi condivisi) senza limiti di tempo e orario. Se hai necessità di prenotare la saletta in un giorno/orario specifico, puoi aggiungere un evento sul nostro Google Calendar condiviso ({link_calendario}) scrivendo \"Tuo nome - sala riunioni\".\n\n\n🚨 ALLARME\n\nAbbiamo una centrale di allarme in ufficio che si spegne automaticamente dal lunedi al venerdi alle ore 7:00 e si attiva automaticamente tutte le sere alle 20:00. \n\nSe hai necessità di arrivare prima delle ore 7:00, trattenerti dopo le ore 20:00, o venire nel fine settimana, avvisami e ti fornirò accesso all’app dedicata.\n\n\n☕️ NETWORKING\n\nTroverai cialde per la macchinetta del caffè, bustine di te e tisane per il bollitore ed un frigo a disposizione.\n\nÈ sempre bello condividere una pause con persone interessanti. Non vedo l’ora di fare la tua conoscenza!\n\nBenvenuto/a a bordo!\n\nAndrea - Il Grande YEAH!";
function igyOffPending(o){return igyOffReq(o).filter(x=>!x.ok).map(x=>({f:x.f,l:x.l}))}
/* ---------- Listino (da export FattureInCloud) ---------- */
/* Lettura file Excel (.xls / .xlsx): libreria caricata solo quando serve */
let _xl=null;
function loadXLSX(){if(window.XLSX)return Promise.resolve(window.XLSX);if(_xl)return _xl;_xl=new Promise((ok,ko)=>{const e=document.createElement('script');e.src='xlsx.min.js';e.onload=()=>ok(window.XLSX);e.onerror=()=>{_xl=null;ko(new Error('lib'))};document.head.appendChild(e)});return _xl}
/* step(n): avanzamento da 0 a 1; il codice dell'errore dice se il problema è il lettore, l'apertura o il tipo di file */
async function readSheet(file,step){const E=c=>Object.assign(new Error(c),{code:c}),go=async n=>{if(step){step(n);await new Promise(r=>setTimeout(r,40))}};
 if(!/\.xlsx?$/i.test(file.name))throw E('ext');await go(.1);let X,b;
 try{X=await loadXLSX()}catch(e){throw E('lib')}await go(.4);
 try{b=await file.arrayBuffer();await go(.6);const wb=X.read(b,{type:'array'}),r=X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,raw:true,defval:''});await go(1);return r}catch(e){throw E('open')}}
const FILEERR={ext:['File non valido',n=>'«'+n+'» non è un file Excel. Serve un .xls o .xlsx.'],lib:['Non riesco a leggere i file Excel',()=>'non è un problema del tuo file, manca un componente dell\'app. Controlla la connessione, ricarica la pagina e riprova.'],open:['File non aperto',n=>'non riesco a leggere «'+n+'». Se è aperto in un altro programma chiudilo e riprova. Se succede ancora può essere danneggiato o protetto da password.'],cols:['File non riconosciuto',(n,need)=>'in «'+n+'» non trovo le colonne giuste. '+need],empty:['File senza dati',n=>'in «'+n+'» le colonne sono giuste, ma non c\'è nessuna riga da importare.']};
/* ko: [[codice, nome file]] */
function fileErr(ko,need){const k=[...new Set(ko.map(x=>x[0]))],only=k.length===1?FILEERR[k[0]]:null;return(only?only[0]:'File non caricati')+': '+k.map(c=>{const t=FILEERR[c][1](ko.filter(x=>x[0]===c).map(x=>x[1]).join('», «'),need);return t.charAt(0).toUpperCase()+t.slice(1)}).join(' ')}
/* barra di avanzamento dei caricamenti; p null = nascondi */
function loadBar(p,txt){let b=$('loadBar');if(!b){b=document.createElement('div');b.id='loadBar';b.className='loadbar';b.innerHTML='<span role="status"></span><div role="progressbar" aria-label="Caricamento file" aria-valuemin="0" aria-valuemax="100"><i></i></div>';document.body.appendChild(b)}
 b.classList.toggle('on',p!=null);document.querySelectorAll('[data-act=anaup],[data-act=lstup]').forEach(x=>x.disabled=p!=null);if(p==null)return;if(txt&&b.firstChild.textContent!==txt)b.firstChild.textContent=txt;const v=Math.round(p*100),g=b.lastChild;g.setAttribute('aria-valuenow',v);g.firstChild.style.transform='scaleX('+p+')'}
function listinoFromRows(r){const hi=r.findIndex(x=>{const l=x.map(c=>String(c).toLowerCase());return l.some(c=>c.includes('nome'))&&l.some(c=>c.includes('prezzo'))});if(hi<0)return null;const h=r[hi].map(x=>String(x).toLowerCase());
 const ix=k=>h.findIndex(x=>x.includes(k));const iBU=ix('bu'),iCod=ix('codice'),iNome=ix('nome'),iDesc=ix('descrizione'),iP=ix('prezzo');
 const pr=v=>typeof v==='number'?v:num(String(v||'').replace(/[€\s]/g,'').replace(/\./g,'').replace(',','.'));const tx=i=>i>=0?String(r2[i]==null?'':r2[i]).trim():'';let r2;
 return r.slice(hi+1).filter(x=>x.some(c=>String(c).trim())).map(x=>{r2=x;return{bu:tx(iBU).replace(/^PAC H$/i,'PAC').toUpperCase(),cod:tx(iCod),nome:tx(iNome),desc:tx(iDesc),prezzo:pr(x[iP])}}).filter(x=>x.nome)}
const IGYCOD={'Abbonamento mensile':'COW01M','Abbonamento trimestrale':'COW03M','Abbonamento semestrale':'COW06M','Giornaliero':'COW01D','Settimanale':'COW01W','Sala riunioni giornata intera':'SALA1D','Sala riunioni mezza giornata':'SALA1DM'};
const lstBy=cod=>(st.listino||[]).find(x=>x.cod===cod);
const IGYFUORI=['Carnet 5 ingressi','Carnet 10 ingressi'];
const igyLst=sv=>lstBy(IGYCOD[sv])||(st.listino||[]).find(x=>String(x.nome||'').trim().toLowerCase()===String(sv).toLowerCase());
const igyPrice=sv=>{const it=igyLst(sv);if(it)return it.prezzo;if(sv==='Free pass')return 0;const v=((st.set||{}).igyPrezzi||{})[sv];return v===undefined||v===''?null:num(v)};
const igyNoLst=()=>IGYFUORI.filter(sv=>!igyLst(sv));

/* Periodi, importo bloccato, campi obbligatori (03/12/2026) */
const curPer=p=>p.per||0;
const contabDone=p=>!!(p&&((p.righe&&p.righe.length)||p.parentId||p.pagamento));
const perFat=p=>st.fat.filter(f=>f.progettoId===p.id&&(f.per||0)===curPer(p));
function syncImp(){(st.prog||[]).forEach(p=>{if(contabDone(p))p.importo=Math.round(perFat(p).reduce((a,f)=>a+num(f.importo),0)*100)/100})}
const curStage=o=>o.stato==='bozza'?'inviato':o.stato;
function reqs(k,o,stage){const m=[],E=(c,f,l)=>{if(!c)m.push({f,l})},T=v=>String(v||'').trim();
 if(k==='prev'){
  if(['lead','inviato','accettato'].includes(stage)){E(T(o.cliente),'cliente','cliente');E(T(o.titolo),'titolo','descrizione')}
  if(stage==='inviato'||stage==='accettato'){E(o.modello,'modello','template');E(T(o.doc),'doc','link preventivo');E(num(o.importo)>0,'importo','importo');E(o.follow,'follow','follow-up')}
  if(stage==='accettato')E(T(o.pdfFirmato),'pdfFirmato','link preventivo firmato');
 }else if(k==='prog'&&o.col==='conclusi'&&o.bu==='IGY'){igyOffPending(o).forEach(x=>m.push(x))
 }else if(k==='prog'&&o.col!=='conclusi'){
  if(o.bu==='IGY'&&o.tipo==='coworker'){igyReq(o).forEach(x=>{if(!x.ok)m.push({f:x.f,l:x.l})})}
  else if(!isContab(o)){const rf=o.parentId&&find('prog',o.parentId)||o,k=projKey(rf),pr=sopProg(rf,k);if(pr.d<pr.t)m.push({f:'@sop',n:pr.t-pr.d,l:(rf!==o?'SOP del progetto '+rf.titolo:'SOP di progetto')+' ('+pr.d+'/'+pr.t+')'+(sopTT(k)&&!rf.ttTimer?', timer TrackingTime':'')})}
  if(o.bu==='CNS'){E(T(o.foglio),'foglio','link foglio ore');if(isContab(o))E(o.ttTimer,'@tt','timer TrackingTime')}
 }
 return m}
const missing=(k,o)=>k==='prev'?(['lead','inviato','accettato'].includes(curStage(o))?reqs('prev',o,curStage(o)):[]):k==='prog'?reqs('prog',o):[];
function copyMail(b,t,missEl){const m=missEl&&!missEl.hidden?missEl.textContent.replace(/^Mancan?o?:\s*/,'').replace(/^Manca:\s*/,''):'';if(m||/\[DA COMPILARE\]/.test(t))return toast('Bozza incompleta, prima compila: '+(m||'i campi [DA COMPILARE]'));(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{const o0=b.textContent;b.textContent='Copiato ✓';clearTimeout(b._t);b._t=setTimeout(()=>b.textContent=o0,2000)}).catch(()=>{const a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();if(ok){const o0=b.textContent;b.textContent='Copiato ✓';clearTimeout(b._t);b._t=setTimeout(()=>b.textContent=o0,2000)}else toast('Copia non riuscita: il browser blocca gli appunti')})}
document.addEventListener('change',e=>{const t=e.target,B=$('dBody');if(!B||!B.contains(t)||!t.dataset||!t.dataset.o||!dState||dState.k!=='prog')return;const k=dState.k,id=dState.id,f=t.dataset.o;setTimeout(()=>{if(!dState||dState.id!==id||!$('dBody'))return;const sc=$('dBody').scrollTop,af=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.o:null;openDrawer(k,id);const nb=$('dBody');if(nb){nb.scrollTop=sc;if(af&&af!==f){const x=nb.querySelector('[data-o="'+af+'"]');x&&x.focus({preventScroll:true})}}},60)});
function markReq(){const D=$('drawer');if(!D||!dState||!['prog','prev'].includes(dState.k))return;const o=find(dState.k,dState.id);if(!o)return;try{const bl=Object.assign({},o),b2=Object.assign({},o);D.querySelectorAll('input[data-o],textarea[data-o]').forEach(el=>{if(el.type!=='checkbox')bl[el.dataset.o]=''});D.querySelectorAll('[data-o]').forEach(el=>{if(el.type!=='checkbox')b2[el.dataset.o]=''});const rr=missing(dState.k,bl).concat(missing(dState.k,b2));if(rr.some(z=>z.f==='wifiUser'||z.f==='wifiPass'))rr.push({f:'wifiPass'},{f:'wifiUser'});if(rr.some(z=>z.f==='apriporta'||z.f==='apriportaPos'))rr.push({f:'apriporta'},{f:'apriportaPos'});rr.forEach(z=>{if(!z.f||z.f[0]==='@')return;D.querySelectorAll('[data-o="'+z.f+'"]').forEach(el=>{if(el.type==='checkbox')return;const f=el.closest('.fld');if(f)f.classList.add('rq');el.setAttribute('aria-required','true')})})}catch(e){}let ms=[];try{ms=missing(dState.k,o)}catch(e){}if(o.bu==='IGY'&&(o.offStart||o.col==='conclusi'))ms=ms.concat(igyOffPending(o));ms.forEach(z=>{if(!z.f||z.f[0]==='@')return;D.querySelectorAll('[data-o="'+z.f+'"]').forEach(el=>{if(el.type==='checkbox'){const sp=el.closest('.step');if(sp&&sp.querySelector('.fac'))return;const sw=el.closest('.sw');if(sw)sw.classList.add('req')}else{const f=el.closest('.fld');if(f)f.classList.add('miss');el.setAttribute('aria-invalid','true')}})})}
document.addEventListener('input',e=>{const el=e.target,D=$('drawer');if(!D||!D.contains(el)||el.type==='checkbox'||el.tagName==='SELECT')return;const f=el.closest('.fld.miss');if(f&&String(el.value||'').trim())f.classList.remove('miss')});
function igyLive(D){if(!D)return;IGYACC.forEach(a=>{const x=D.querySelector('select[data-o="'+a[0]+'"]');if(x)x.closest('.fld').classList.toggle('miss',/^DA /.test(x.value))});const V=f=>{const x=D.querySelector('[data-o="'+f+'"]');return x?String(x.value||'').trim():''};const ws=V('wifi'),u=D.querySelector('[data-o="wifiUser"]'),pw=D.querySelector('[data-o="wifiPass"]');if(u&&pw){u.closest('.fld').classList.toggle('miss',ws==='SI'&&!V('wifiUser'));pw.closest('.fld').classList.toggle('miss',ws==='SI'&&!V('wifiPass'))}const as=V('apriportaStato');if(as==='SI'){['apriporta','apriportaPos'].forEach(f=>{const x=D.querySelector('[data-o="'+f+'"]');if(x&&!V(f))x.closest('.fld').classList.add('miss')})}const wb=$('wlBox'),wt=D.querySelector('[data-o="welcome"]');if(wb&&wt){const nome=(D.querySelector('.cliname')||{}).textContent||V('cliente')||'',miss=[],F=(v,l)=>{if(v)return v;miss.push(l);return '[DA COMPILARE]'};const txt=IGYWL.replace('{nome}',nome.trim()||F('','nome')).replace('{apriporta_codice}',F(V('apriporta'),'codice apriporta')).replace('{wifi_user}',F(V('wifiUser'),'utente wifi')).replace('{wifi_password}',F(V('wifiPass'),'password wifi')).replace('{link_calendario}',F(L.calcow,'link del calendario condiviso (Impostazioni → IGY)'));const i=txt.indexOf('\n');$('wlSub').textContent=txt.slice(0,i);$('wlTxt').textContent=txt.slice(i).replace(/^\n+/,'');const m=$('wlMiss');m.hidden=!miss.length;m.textContent=miss.length?'Mancano: '+miss.join(', '):''}}
document.addEventListener('change',e=>{const D=$('drawer');if(D&&D.contains(e.target))igyLive(D);const t=e.target;if(t&&t.matches&&t.matches('#dBody [data-rnmail]')&&dState&&dState.k==='prog'){const o=find('prog',dState.id);if(o){o.rnMailPer=t.checked?curPer(o):null;save();openDrawer('prog',o.id)}}if(t&&t.dataset&&['recensione','recensioneFin','contratto'].includes(t.dataset.o)&&D&&D.contains(t)&&dState&&dState.k==='prog'){const id=dState.id;setTimeout(()=>{if(dState&&dState.id===id)openDrawer('prog',id)},30)}});
document.addEventListener('click',e=>{const z=e.target.closest&&e.target.closest('[data-bz]');if(!z)return;const k=z.dataset.bz;ui.bz=ui.bz||{};ui.bz[k]=!ui.bz[k];const x=$(k+'Box');if(x)x.hidden=!ui.bz[k];z.setAttribute('aria-expanded',String(!!ui.bz[k]))});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-mcopy]');if(!b)return;const[k,w]=b.dataset.mcopy.split(':');copyMail(b,$(k+(w==='s'?'Sub':'Txt')).textContent,$(k+'Miss'))});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rncopy],[data-salcopy]');if(!b)return;const sl=b.dataset.salcopy,t=sl?(sl==='s'?$('salSub'):$('salTxt')).textContent:b.dataset.rncopy==='s'?$('rnSub').textContent:$('rnTxt').textContent;copyMail(b,t,sl?$('salMiss'):null)});document.addEventListener('input',e=>{const D=$('drawer');if(D&&D.contains(e.target))igyLive(D)});document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-wlcopy]');if(!b)return;copyMail(b,b.dataset.wlcopy==='s'?$('wlSub').textContent:$('wlTxt').textContent,$('wlMiss'))});
function apPair(D){const a=D.querySelector('[data-o="apriporta"]'),b=D.querySelector('[data-o="apriportaPos"]');if(!a||!b)return;const va=a.value.trim(),vb=b.value.trim();a.closest('.fld').classList.toggle('miss',!va&&!!vb);b.closest('.fld').classList.toggle('miss',!vb&&!!va)}
document.addEventListener('input',e=>{const t=e.target;if(t&&t.matches&&t.matches('input[data-num]')){const v=t.value.replace(/\D/g,'');if(v!==t.value)t.value=v;apPair($('drawer'))}});
function markMiss(k,o,list){const D=$('drawer');if(!D)return;D.querySelectorAll('.miss').forEach(x=>x.classList.remove('miss'));setTimeout(()=>{apPair(D);igyLive(D)},0);
 (list||missing(k,o)).forEach(x=>{if(x.f==='@sop'){D.querySelectorAll('input[data-chk]:not(:checked)').forEach(i=>i.closest('.step').classList.add('miss'));if(!o.ttTimer){const t=D.querySelector('.step.tt');t&&t.classList.add('miss')}}else if(x.f==='@tt'){const t=D.querySelector('.step.tt');t&&t.classList.add('miss')}else if(x.f==='@contab'){const b=D.querySelector('[data-d="contab"]');b&&b.classList.add('miss')}else{const i=D.querySelector('[data-o="'+x.f+'"]');const f=i&&i.closest('.fld');f&&f.classList.add('miss')}})}
function gate(o,fn,k,pre){const list=fn();if(!list.length)return false;toast(CL(o)+(pre||'Per continuare completa')+': '+list.map(x=>x.l).join(', '),null,null,()=>!fn().length);if(k&&dState&&dState.id===o.id)markMiss(k,o,list);return true}
/* Fatture e card collegate dopo lo step Contabilizza, secondo l'etichetta della voce a listino */
function contabApply(p){const rs=p.righe||[],sum=f=>Math.round(rs.filter(f).reduce((a,r)=>a+r.qta*r.prezzo,0)*100)/100,keep={ivaEsc:!!p.ivaEsc,rc:!!p.rc};
 (p.linked||[]).forEach(id=>{const q=find('prog',id);if(q&&!st.fat.some(f=>f.progettoId===id&&f.stato==='fatta')){st.prog=st.prog.filter(x=>x.id!==id);st.fat=st.fat.filter(f=>f.progettoId!==id)}});p.linked=[];
 const em=st.fat.filter(f=>f.progettoId===p.id&&f.stato==='fatta'&&(f.per||0)===curPer(p));st.fat=st.fat.filter(f=>!(f.progettoId===p.id&&f.stato!=='fatta'&&((f.per||0)===curPer(p)||(f.tipo==='rinnovo'&&f.stato==='contab'))));const n0=st.fat.length;
 const hstFat=(q,rows)=>{const a=Math.round(rows.filter(r=>r.pag!=='omaggio').reduce((x,r)=>x+r.qta*r.prezzo,0)*100)/100,og=rows.filter(r=>r.pag==='omaggio'),ag=Math.round(og.reduce((x,r)=>x+r.qta*r.prezzo,0)*100)/100;q.omaggio=rows.length>0&&a===0;if(ag){const d0=addMonths(q.attivazione||today(),12);newFat(q,'rinnovo',ag,'contab',d0,'Rinnovo '+og.map(r=>r.nome).join(', ')+' '+fd(d0)+' — '+fd(addDays(addMonths(d0,12),-1))+' (primi 12 mesi in omaggio)',curPer(q)+1)}if(a)newFat(q,'periodo',a,'dafare',q.attivazione||today(),'Rinnovo annuale '+(rows.filter(r=>r.pag!=='omaggio').map(r=>r.nome).filter(Boolean).join(', ')||q.titolo))};
 if(p.bu==='UX'){const ux=sum(r=>r.bu==='UX'),eA=em.filter(f=>f.tipo==='acconto').reduce((a,f)=>a+num(f.importo),0),eS=em.filter(f=>f.tipo==='saldo').reduce((a,f)=>a+num(f.importo),0),acc=eA||Math.round(ux*(p.accPct!=null?p.accPct:st.set.acconto)/100);p.importo=ux;if(ux){if(!eA)newFat(p,'acconto',acc,'dafare',today());const rest=Math.round((ux-acc-eS)*100)/100;if(!eS)newFat(p,'saldo',rest,'contab',p.deadline);else if(rest)newFat(p,'conguaglio',rest,'dafare',today(),p.titolo+' conguaglio')}
  const hs=rs.filter(r=>r.bu==='HST');if(hs.length){const q=makeProject({tipo:'hosting',cliente:p.cliente,titolo:hs.map(r=>r.nome).join(', '),importo:sum(r=>r.bu==='HST')});st.fat=st.fat.filter(f=>f.progettoId!==q.id);q.attivazione=today();q.deadline=addMonths(today(),12);q.servizi=[];q.storico=[];q.parentId=p.id;q.righe=hs;q.col='ricorrenti';hstFat(q,hs);p.linked.push(q.id)}
  rs.filter(r=>r.bu==='CNS').forEach(r=>{const q=makeProject({tipo:'pac',cliente:p.cliente,titolo:r.nome,importo:Math.round(r.qta*r.prezzo*100)/100});st.fat=st.fat.filter(f=>f.progettoId!==q.id);q.rif=String(nextRif(p.cliente)).padStart(2,'0');q.rifData=today();q.storico=[];q.parentId=p.id;q.righe=[r];q.col='ricorrenti';newFat(q,'unica',q.importo,r.pag==='fine'?'contab':'dafare',r.pag==='fine'?'':today());p.linked.push(q.id)});
 }else if(p.bu==='HST'){hstFat(p,rs)}
 else if(p.bu==='CNS'){const r=rs[0]||{};newFat(p,'unica',p.importo,r.pag==='fine'?'contab':'dafare',r.pag==='fine'?'':today())}
 else rifaiFatture(p,true);
 if(p.bu!=='UX'){st.fat.slice(n0).filter(f=>f.progettoId===p.id&&(f.per||0)===curPer(p)).forEach(nf=>{const e=em.find(x=>x.tipo===nf.tipo);if(!e)return;const d=Math.round((num(nf.importo)-num(e.importo))*100)/100;if(!d)st.fat=st.fat.filter(x=>x!==nf);else{nf.tipo='conguaglio';nf.importo=d;nf.desc+=' conguaglio';nf.stato='dafare'}})}
 st.fat.filter(f=>f.progettoId===p.id||(p.linked||[]).includes(f.progettoId)).forEach(f=>{if(!f.righe){Object.assign(f,keep);f.righe=rs}});
 st.fat.slice(n0).forEach(f=>Object.assign(f,keep));
}
function rifaiFatture(p){st.fat=st.fat.filter(f=>!(f.progettoId===p.id&&f.stato!=='fatta'&&((f.per||0)===curPer(p)||(f.tipo==='rinnovo'&&f.stato==='contab'))));const keep={ivaEsc:!!p.ivaEsc,rc:!!p.rc};const n0=st.fat.length;
 if(p.tipo==='completo'||p.tipo==='semplice'){const acc=Math.round(p.importo*(p.accPct!=null?p.accPct:st.set.acconto)/100);newFat(p,'acconto',acc,'dafare',today());newFat(p,'saldo',p.importo-acc,'contab',p.deadline)}
 else if(p.tipo==='ricorrente'||p.tipo==='pac')newFat(p,'unica',p.importo,'dafare',today());
 else if(p.tipo==='hosting'||p.tipo==='coworker'){newFat(p,'periodo',p.importo,'dafare',p.attivazione||p.inizio||today());if(p.cadenza&&p.bu==='HST')newFat(p,'rinnovo',p.importo,'contab',p.deadline,'',curPer(p)+1)}
 st.fat.slice(n0).forEach(f=>{Object.assign(f,keep);f.righe=p.righe||[]})}
function actionDialog(kind,pv){
 const T={ux:'Nuovo progetto UX',pac:'Nuovo pacchetto CNS',hst:'Attivazione nuovo HST',igy:'Nuova prenotazione IGY'};
 dState={k:'action'};$('dTitle').textContent=T[kind]+(pv?' · dal preventivo':'');
 const F=(l,c,w)=>'<div class="fld'+(w?' w':'')+'"><label>'+l+'</label>'+c+'</div>';const V=v=>esc(v==null?'':String(v));
 const imp0=pv&&num(pv.importo)?String(pv.importo).replace('.',','):'';
 let b='<div class="sec"><div class="form">'+F('Cliente','<input id="ac_cli" value="'+V(pv&&pv.cliente)+'">',1);
 if(kind==='ux')b+=F('Progetto','<input id="ac_desc" value="'+V(pv&&pv.titolo)+'">',1)+F('Tipo','<select id="ac_tipo"><option value="semplice">Progetto semplice</option><option value="completo">Progetto completo</option></select>',1)+F('Importo (€)','<input id="ac_imp" inputmode="decimal" value="'+imp0+'">'+vatRow(pv,'ac'))+F('Pagamento',payField('UX').replace(/^<label[^>]*>Pagamento<\/label>/,''))+F('Scadenza (deadline)','<input type="date" id="ac_dl" value="'+addDays(today(),st.set.settimane*7)+'">',1)+F(gl('doc','Link preventivo Drive'),lw('<input id="ac_doc" value="'+V(pv&&pv.doc)+'">','prev'),1)+F(gl('pdf','Link PDF preventivo firmato'),lw('<input id="ac_pdf" value="'+V(pv&&pv.pdfFirmato)+'">','job'),1);
 if(kind==='pac')b+='<div class="fld w"><div class="cmeta"><b id="ac_rif"></b><span aria-hidden="true">·</span>Creato il '+fd(today())+'</div></div>'+F('Descrizione','<input id="ac_desc" value="'+V(pv?pv.titolo:'Pacchetto '+fmtN2(pacT()[1].ore)+' ore')+'">',1)+F('Taglia','<div class="labs" id="ac_taglia">'+pacT().filter(t=>!t.altro).map((t,i)=>'<button type="button" class="pill '+(i===1&&!pv?'on':'')+'" data-ore="'+t.ore+'" data-rate="'+t.rate+'">'+fmtN2(t.ore)+' h · '+eur(t.ore*t.rate)+'</button>').join('')+'<button type="button" class="pill" data-ore="custom">Altro</button><span class="pcust" hidden><input id="ac_orec" inputmode="decimal" aria-label="Ore" value="'+fmtN2(pacT().find(t=>t.altro).ore)+'"><span>h</span></span></div>',1)+F('Importo (€)','<input id="ac_imp" inputmode="decimal" value="'+(pv?imp0:fmtN2(pacT()[1].ore*pacT()[1].rate))+'">'+vatRow(pv,'ac'))+F('Pagamento',payField('CNS').replace(/^<label[^>]*>Pagamento<\/label>/,''))+F(gl('sheet','Link foglio ore Drive'),lw('<input id="ac_foglio">','cns'),1);
 if(kind==='hst')b+=F('Descrizione','<input id="ac_desc" value="'+V(pv&&pv.titolo)+'">',1)+F('Importo (€)','<input id="ac_imp" inputmode="decimal" value="'+imp0+'">'+vatRow(pv,'ac')+payField('HST'))+F('Scadenza rinnovo','<input type="date" id="ac_dl" value="'+addMonths(today(),12)+'">')+F('Dominio','<input id="ac_dom">')+F('Contatto email','<input id="ac_mail" type="email">')+F('Account Hestia','<input id="ac_acc">')+F('Servizi attivi','<div class="labs" id="ac_serv">'+HSTSERV.map(x=>'<button type="button" class="pill" data-s="'+x+'">'+x+'</button>').join('')+'</div>',1);
 if(kind==='igy')b+=F('Tipologia','<select id="ac_igyt"><option value="fisso">Coworker fisso</option><option value="occasionale">Coworker occasionale</option></select>')+F(igyLab('fisso'),'<select id="ac_serv">'+IGYSERV.fisso.map(x=>'<option>'+x[0]+'</option>').join('')+'</select>')+F('Importo (€)','<input id="ac_imp" inputmode="decimal" value="'+imp0+'">'+vatRow(pv,'ac'))+F('Data inizio contratto','<input type="date" id="ac_start" value="'+today()+'">')+F('Data fine (calcolata)','<input type="date" id="ac_dl" value="'+addMonths(today(),1)+'">');
 b+='</div></div>';
 $('dBody').innerHTML=b;$('dFoot').innerHTML='<button class="btn p" id="ac_ok">'+({ux:'Crea progetto',pac:'Crea pacchetto',hst:'Attiva hosting',igy:'Crea prenotazione'}[kind]||'Crea')+'</button><span style="flex:1"></span><button class="btn g" id="ac_x">Annulla</button>';$('dClose').hidden=true;
 document.body.classList.add('open');$('ac_cli').focus();$('ac_x').onclick=closeDrawer;
 const D=$('dBody');let dlTouched=false;
 if(kind==='pac'){const rif=()=>{$('ac_rif').textContent=pacRif({rif:nextRif($('ac_cli').value)})};rif();$('ac_cli').addEventListener('input',rif);$('ac_cli').addEventListener('change',rif);let dT=!!pv&&!/\d\s*(h|ore)\b/i.test(pv.titolo||'');$('ac_desc').oninput=()=>dT=true;
  const fmtN=n=>String(Math.round(n*100)/100).replace('.',',');const pOre=()=>{const t=D.querySelector('#ac_taglia .pill.on');return !t?0:t.dataset.ore==='custom'?num($('ac_orec').value):+t.dataset.ore};
  const setT=(ore,prezzo)=>{const de=$('ac_desc'),RX=/\d+(?:[.,]\d+)?(\s*)(ore|h)\b/i;if(RX.test(de.value))de.value=de.value.replace(RX,(m,sp,u)=>fmtN(ore)+sp+u);else if(!dT)de.value='Pacchetto '+fmtN(ore)+' ore';$('ac_imp').value=fmtN(prezzo);payNote()};
  D.querySelectorAll('#ac_taglia .pill').forEach(p=>p.onclick=()=>{D.querySelectorAll('#ac_taglia .pill').forEach(x=>x.classList.toggle('on',x===p));const cu=p.dataset.ore==='custom';D.querySelector('.pcust').hidden=!cu;if(cu){const A=pacT().find(t=>t.altro);$('ac_orec').value=fmtN(A.ore);setT(A.ore,A.ore*A.rate);$('ac_orec').focus()}else setT(+p.dataset.ore,+p.dataset.ore*+p.dataset.rate)});
  $('ac_orec').oninput=()=>{const A=pacT().find(t=>t.altro);setT(pOre(),pOre()*A.rate)}}
 if($('ac_pag')){let pt=false;$('ac_imp').addEventListener('input',payNote);$('ac_pag').onchange=()=>{pt=true;payNote()};if($('ac_tipo'))$('ac_tipo').addEventListener('change',()=>{if(!pt){$('ac_pag').value=pagDef('UX',$('ac_tipo').value);payNote()}});payNote()}
 if(kind==='hst')D.querySelectorAll('#ac_serv .pill').forEach(p=>p.onclick=()=>p.classList.toggle('on'));
 if(kind==='igy'){$('ac_dl').oninput=()=>dlTouched=true;const pr=()=>{const v=igyPrice($('ac_serv').value);if(v!=null&&!pv)$('ac_imp').value=String(v).replace('.',',')};const upd=()=>{if(dlTouched)return;dpVal($('ac_dl'),igyEnd($('ac_igyt').value,$('ac_serv').value,$('ac_start').value||today()))};$('ac_start').onchange=upd;$('ac_serv').onchange=()=>{upd();pr()};pr();$('ac_igyt').onchange=()=>{const lb=$('ac_serv').closest('.fld').querySelector('label');if(lb)lb.textContent=igyLab($('ac_igyt').value);$('ac_serv').innerHTML=IGYSERV[$('ac_igyt').value].map(x=>'<option>'+x[0]+'</option>').join('');dlTouched=false;upd();pr()}}
 $('ac_ok').onclick=()=>{
  const acMiss=()=>{const V=id=>{const e=$(id);return e?String(e.value||'').trim():''},ms=[];const need=(ok,id,l)=>{if(!ok)ms.push([id,l])};
   need(V('ac_cli'),'ac_cli','cliente');if(kind!=='igy')need(V('ac_desc'),'ac_desc',kind==='ux'?'progetto':'descrizione');need(num(V('ac_imp'))>0||(kind==='igy'&&V('ac_serv')==='Free pass'),'ac_imp','importo');if(kind!=='pac')need(V('ac_dl'),'ac_dl','scadenza');
   if(kind!=='igy')need(V('ac_pag'),'ac_pag','pagamento');
   if(V('ac_pag')==='pers'&&ui.tr){const imp=num(V('ac_imp')),T=ui.tr,sum=T.slice(0,-1).reduce((a,t)=>a+num(t.imp),0);need(T.slice(0,-1).every(t=>num(t.imp)>0)&&imp-sum>0.004&&T.every(t=>t.w!=='data'||t.d)&&T.every(t=>t.w!=='gg'||num(t.g)>0),'ac_tr','tranche (importi, date e giorni; il saldo deve restare positivo)')}
   if(kind==='pac'){const t=D.querySelector('#ac_taglia .pill.on');need(t&&(t.dataset.ore!=='custom'||num(V('ac_orec'))>0),'ac_taglia','taglia')}
   if(kind==='hst'){need(D.querySelectorAll('#ac_serv .pill.on').length,'ac_serv','servizi attivi');need(V('ac_mail'),'ac_mail','contatto email')}
   if(kind==='igy'){need(V('ac_igyt'),'ac_igyt','tipologia');need(V('ac_serv'),'ac_serv','servizio');need(V('ac_start'),'ac_start','data inizio')}
   return ms};
  {const ms=acMiss();D.querySelectorAll('.fld.miss').forEach(x=>x.classList.remove('miss'));ms.forEach(m=>{const e=$(m[0]);const f=e&&e.closest('.fld');f&&f.classList.add('miss')});
   if(ms.length)return toast(($('ac_cli').value.trim()?$('ac_cli').value.trim().toUpperCase()+' · ':'')+'Per salvare la card compila: '+ms.map(m=>m[1]).join(', '),null,null,()=>!acMiss().length)}
  const cli=$('ac_cli').value.trim();if(!cli)return toast('Scrivi il nome del cliente');const imp=num($('ac_imp').value);const u=snapshot();let p,msg;
  if(kind==='pac'){const c0=cli.toLowerCase(),act=st.prog.filter(q=>q.bu==='CNS'&&String(q.cliente||'').trim().toLowerCase()===c0&&q.col!=='conclusi'&&!q.offStart).sort((x,y)=>(parseInt(y.rif,10)||0)-(parseInt(x.rif,10)||0));if(act.length){const L=act[0];return toast(cli.toUpperCase()+' · Ha già un pacchetto attivo ('+pacRif(L)+'): rinnovalo invece di crearne uno nuovo',null,['Rinnova '+pacRif(L),()=>rinnovaCns(L)])}}
  const fix=p=>{if(p.pagamento==='pers')return;st.fat.filter(f=>f.progettoId===p.id&&f.stato==='contab'&&f.tipo==='saldo').forEach(f=>f.data=p.deadline)};
  if(kind==='ux'){const desc=$('ac_desc').value.trim();if(!desc)return toast('Per salvare la card compila: descrizione');p=makeProject({tipo:$('ac_tipo').value,cliente:cli,titolo:desc,importo:imp});p.deadline=$('ac_dl').value||p.deadline;p.doc=$('ac_doc').value.trim();p.pdfFirmato=$('ac_pdf').value.trim();if($('ac_pag').value==='pers')p.tranche=(ui.tr||[]).map(t=>({imp:num(t.imp),w:t.w,d:t.d||'',g:num(t.g)||0}));fix(p);payApply(p,$('ac_pag').value,imp);setCol(p,'doing');msg='Progetto UX in Progetti in sviluppo'}
  if(kind==='pac'){const t=D.querySelector('#ac_taglia .pill.on'),ore=t?(t.dataset.ore==='custom'?num($('ac_orec').value):+t.dataset.ore):0;const desc=$('ac_desc').value.trim();if(!desc)return toast('Per salvare la card compila: descrizione');const rif=String(nextRif(cli)).padStart(2,'0');p=makeProject({tipo:'pac',cliente:cli,titolo:desc,importo:imp,voci:ore?[{ore}]:[]});p.ore=ore||null;p.rif=rif;p.rifData=today();p.deadline='';p.foglio=$('ac_foglio').value.trim();p.storico=[];payApply(p,$('ac_pag').value,imp);setCol(p,'ricorrenti');msg=pacRif(p)+' in Pacchetti CNS'}
  if(kind==='hst'){const dom=$('ac_dom').value.trim(),sv=[...D.querySelectorAll('#ac_serv .pill.on')].map(x=>x.dataset.s);p=makeProject({tipo:'hosting',cliente:cli,titolo:$('ac_desc').value.trim()||dom||'Servizio HST',importo:imp});p.deadline=$('ac_dl').value||addMonths(today(),12);p.dominio=dom;p.servizi=sv;p.email=$('ac_mail').value.trim();p.hestia=$('ac_acc').value.trim();p.attivazione=p.attivazione||today();p.storico=[];payApply(p,$('ac_pag').value,imp);setCol(p,'ricorrenti');msg='Servizio attivato: lo trovi in Produzione → Servizi HST'}
  if(kind==='igy'){const t=$('ac_igyt').value,sv=$('ac_serv').value;p=makeProject({tipo:'coworker',cliente:cli,titolo:sv,importo:imp});p.igyTipo=t;p.servizio=sv;p.igyId=igyNewId(cli);p.attivazione=$('ac_start').value||today();st.fat.filter(f=>f.progettoId===p.id).forEach(f=>f.data=p.attivazione);p.deadline=$('ac_dl').value||p.deadline;p.storico=[];payApply(p,'ant',imp);setCol(p,'coworkers');msg='Prenotazione in Coworkers attivi'}
  if(pv){p.creato=pv.data||p.creato;if(pv.colChecks&&pv.colChecks.accettati){p.colChecks=p.colChecks||{};p.colChecks.accettati=Object.assign({},pv.colChecks.accettati)}p.note=pv.note||p.note;if(kind!=='ux'){p.doc=pv.doc||'';p.pdfFirmato=pv.pdfFirmato||''}p.modello=pv.modello;st.prev=st.prev.filter(x=>x.id!==pv.id);msg='Preventivo trasformato · '+msg}
  Object.assign(p,vatGet('ac'));st.fat.filter(f=>f.progettoId===p.id).forEach(f=>Object.assign(f,vatGet('ac')));ui.lastCard='prog:'+p.id;save();render();openDrawer('prog',p.id);toast(CL(p)+'Card creata'+(p.deadline?' · deadline '+fd(p.deadline):''),u,null,null,AUTOCLOSE)};
}
/* Pagamento scelto alla creazione di UX e CNS (al posto del listino, provvisorio) */
const PAGO={acc:()=>{const a=st.set.acconto||30;return a+'-'+(100-a)},tre:()=>'30-40-30',ant:()=>'Pagamento anticipato',pers:()=>'Personalizzato',fine:()=>'Pagamento alla consegna',omaggio:()=>'Omaggio primi 12 mesi'};
const pagOrder=bu=>bu==='CNS'?['ant','fine']:bu==='HST'?['ant','omaggio']:bu==='IGY'?['ant']:['fine','ant','acc','tre','pers'];
const pagDef=(bu,tipo)=>bu==='UX'&&tipo!=='completo'?'fine':pagOrder(bu)[0];
const payField=(bu,cur)=>'<label class="sublab" for="ac_pag">Pagamento</label><select id="ac_pag">'+pagOrder(bu).map(k=>'<option value="'+k+'"'+((cur||pagDef(bu,'semplice'))===k?' selected':'')+'>'+PAGO[k]()+'</option>').join('')+'</select><span class="note accnote" id="ac_accnote"></span><div class="trbox" id="ac_tr" hidden></div>';
function payNote(){const n=$('ac_accnote'),s=$('ac_pag'),i=$('ac_imp');if(!n||!s||!i)return;const imp=num(i.value),tb=$('ac_tr');if(tb){tb.hidden=s.value!=='pers';if(s.value==='pers'){n.textContent='';n.hidden=true;if(!tb.dataset.on)trRender();else trRest();return}}if(s.value==='tre'){const a=Math.round(imp*30)/100,b=Math.round(imp*40)/100;n.hidden=false;n.textContent='Alla conferma '+eur(a)+' · Alla pubblicazione '+eur(b)+' · A 30 gg dalla pubblicazione '+eur(Math.round((imp-a-b)*100)/100);return}if(s.value!=='acc'){n.textContent='';n.hidden=true;return}const a=Math.round(imp*(st.set.acconto||30)/100*100)/100;n.hidden=false;n.textContent='Acconto '+eur(a)+' · Saldo '+eur(Math.round((imp-a)*100)/100)}
function payApply(p,mode,imp){st.fat=st.fat.filter(f=>!(f.progettoId===p.id&&f.stato!=='fatta'&&((f.per||0)===curPer(p)||(f.tipo==='rinnovo'&&f.stato==='contab'))));p.pagamento=mode;p.importo=imp;const dl=p.deadline||'';
 if(!imp)return;
 if(p.bu==='HST'){const a=p.attivazione||today(),per=(d)=>' '+fd(d)+' — '+fd(addDays(addMonths(d,12),-1)),nm=(p.servizi&&p.servizi.length?p.servizi.join(', '):p.titolo);p.omaggio=mode==='omaggio';if(mode==='omaggio'){const d0=addMonths(a,12);newFat(p,'rinnovo',imp,'contab',d0,'Rinnovo '+nm+per(d0)+' (primi 12 mesi in omaggio)',curPer(p)+1)}else newFat(p,'periodo',imp,'dafare',a,'Rinnovo annuale '+nm);return}
 if(p.bu==='IGY'){newFat(p,'periodo',imp,'dafare',p.attivazione||today());Object.assign(st.fat[st.fat.length-1],{dal:p.attivazione||today(),al:p.deadline||''});return}if(mode==='acc'){const pct=st.set.acconto||30,a=Math.round(imp*pct/100*100)/100;p.accPct=pct;newFat(p,'acconto',a,'dafare',today());newFat(p,'saldo',Math.round((imp-a)*100)/100,'contab',dl)}
 else if(mode==='pers'&&(p.tranche||[]).length){const T=p.tranche,n=T.length,sum=T.slice(0,-1).reduce((a,t)=>a+num(t.imp),0);T.forEach((t,i)=>{const im=i===n-1?Math.round((imp-sum)*100)/100:num(t.imp),dt=t.w==='conf'?today():t.w==='cons'?dl:t.w==='data'?t.d:(dl?addDays(dl,num(t.g)):''),tp=i===0?'acconto':i===n-1?'saldo':'tranche';newFat(p,tp,im,t.w==='conf'?'dafare':'contab',dt,tp==='tranche'?trName(i,n)+' '+p.titolo:p.titolo);const nf=st.fat[st.fat.length-1];nf.start=t.w==='conf';if(tp==='tranche')nf.tn=i})}
 else if(mode==='tre'){const a=Math.round(imp*30)/100,b=Math.round(imp*40)/100;p.accPct=30;newFat(p,'acconto',a,'dafare',today());newFat(p,'golive',b,'contab',dl);newFat(p,'saldo',Math.round((imp-a-b)*100)/100,'contab',dl?addDays(dl,30):'')}
 else if(mode==='ant')newFat(p,'unica',imp,'dafare',today());else newFat(p,'unica',imp,'contab',dl)}
function nextRif(cli){const c=String(cli||'').trim().toLowerCase();let mx=0;st.prog.filter(p=>p.bu==='CNS'&&String(p.cliente).trim().toLowerCase()===c).forEach(p=>{mx=Math.max(mx,parseInt(p.rif,10)||0);(p.storico||[]).forEach(h=>mx=Math.max(mx,parseInt(String(h.rif).replace(/\D/g,''),10)||0))});return mx+1}
/* Rinnovo pacchetto CNS: stessa card, 5 campi obbligatori, il precedente va nello storico */
function rnFatNote(o,nr){const prev=st.fat.filter(f=>f.progettoId===o.id&&(f.per||0)===curPer(o)&&f.stato==='contab'),sum=prev.reduce((a,f)=>a+num(f.importo),0);
 return '<p class="note" style="margin:14px 0 0">'+(o.pagamento==='fine'?(prev.length?'Rinnovando, la fattura di '+esc(pacRif(o))+' ('+eur(sum)+') passa in <b>Da emettere</b>. ':'')+'La fattura di RIF'+nr+' va in <b>Contabilizzate</b>: si emette al prossimo rinnovo o alla consegna.':'La fattura di RIF'+nr+' va in <b>Da emettere</b>.')+'</p>'}
function rinnovaCns(o){
 dState={k:'rinnovo',id:o.id};$('dTitle').textContent='Rinnova pacchetto · '+o.cliente;const nr=String(nextRif(o.cliente)).padStart(2,'0');let timer=false;
 $('dBody').innerHTML='<div class="sec"><p style="margin:0;font-size:15px">Nuovo periodo <b>RIF'+nr+'</b></p><p class="note" style="margin:2px 0 16px">'+esc(pacRif(o))+' · '+esc(o.titolo)+' va nello storico rinnovi</p><div class="form"><div class="crow w"><div class="fld"><label>Descrizione</label><input id="rn_d" value="'+esc(o.titolo)+'"></div><div class="fld"><label>Importo (€)</label><input id="rn_i" inputmode="decimal" value="'+esc(String(o.importo||'').replace('.',','))+'">'+vatRow(o,'rn')+'</div></div><div class="fld w"><label>'+gl('sheet','Nuovo link foglio ore Drive')+'</label>'+lw('<input id="rn_f">','cns')+'</div>'+(PAGO[o.pagamento]?'<div class="fld w"><label for="rn_pg">Condizioni di pagamento (come '+esc(pacRif(o))+')</label><select id="rn_pg" disabled>'+pagOrder('CNS').concat(pagOrder('CNS').includes(o.pagamento)?[]:[o.pagamento]).map(k=>'<option value="'+k+'"'+(k===o.pagamento?' selected':'')+'>'+esc(PAGO[k]())+'</option>').join('')+'</select></div>':'')+'</div>'+rnFatNote(o,nr)+'</div>';
 $('dFoot').innerHTML='<button class="btn p" id="rn_ok">Rinnova</button><span style="flex:1"></span><button class="btn g" id="rn_x">Annulla</button>';$('dClose').hidden=true;document.body.classList.add('open');$('rn_x').onclick=()=>openDrawer('prog',o.id);
 $('rn_ok').onclick=()=>{const d=$('rn_d').value.trim(),imp=num($('rn_i').value),f=$('rn_f').value.trim();
  {const miss=()=>{const m=[];if(!$('rn_d')||!$('rn_d').value.trim())m.push(['rn_d','descrizione']);if(!$('rn_i')||!num($('rn_i').value))m.push(['rn_i','importo']);if(!$('rn_f')||!$('rn_f').value.trim())m.push(['rn_f','link foglio ore']);return m};const ms=miss();if(ms.length){$('dBody').querySelectorAll('.fld.miss').forEach(x=>x.classList.remove('miss'));ms.forEach(m=>{const e=$(m[0]);e&&e.closest('.fld')&&e.closest('.fld').classList.add('miss')});return toast(CL(o)+'Per rinnovare compila: '+ms.map(m=>m[1]).join(', '),null,null,()=>!miss().length)}}
  const u=snapshot();o.storico=o.storico||[];o.storico.push({rif:pacRif(o),foglio:o.foglio||'',desc:o.titolo,data:o.rifData||o.creato||'',importo:num(o.importo),ivaEsc:o.ivaEsc===true,rc:!!o.rc});o.per=curPer(o)+1;o.rif=nr;o.titolo=d;o.importo=imp;o.ivaEsc=!!($('rn_ivaEsc')&&$('rn_ivaEsc').checked);o.rc=!!($('rn_rc')&&$('rn_rc').checked);o.foglio=f;o.rifData=today();o.checks=o.checks||{};o.checks.pac_rinnovo=(()=>{const c={},j=rnFI();if(j>=0)c[j]=true;return c})();o.rinnovoAperto=true;o.colChecks=o.colChecks||{};o.colChecks.rinnovo={};
  const FN=o.pagamento==='fine',PV=FN?st.fat.filter(f=>f.progettoId===o.id&&(f.per||0)===o.per-1&&f.stato==='contab'):[];PV.forEach(f=>{f.stato='dafare';f.data=today()});
  newFat(o,FN?'saldo':'rinnovo',imp,FN?'contab':'dafare',FN?'':today(),d+' RIF'+nr);Object.assign(st.fat[st.fat.length-1],{ivaEsc:!!o.ivaEsc,rc:!!o.rc});save();openDrawer('prog',o.id);toast(CL(o)+'Pacchetto rinnovato: RIF'+nr+(FN?(PV.length?' · fattura precedente in Da emettere':'')+' · nuova fattura in Contabilizzate':' · fattura in Da emettere'),u,GO.fat(FN&&PV.length?PV:[st.fat[st.fat.length-1]]))};
}
/* Rinnovo manuale coworker fisso */
function rinnovaIgy(o){
 dState={k:'rinnovo',id:o.id};$('dTitle').textContent='Rinnova · '+o.cliente;const da=o.deadline||today();
 $('dBody').innerHTML='<div class="sec"><div class="form f2"><div class="fld"><label>Servizio</label><select id="ri_s">'+IGYSERV[o.igyTipo||'fisso'].map(x=>'<option '+((o.servizio||o.titolo)===x[0]?'selected':'')+'>'+x[0]+'</option>').join('')+'</select></div><div class="fld"><label>Importo (€)</label><input id="ri_i" inputmode="decimal" value="'+esc(String(o.importo||'').replace('.',','))+'">'+vatRow(o,'ri')+'</div><div class="fld"><label>Dal</label><input type="date" id="ri_d" value="'+da+'"></div><div class="fld"><label>Nuova scadenza</label><input type="date" id="ri_e" value="'+igyEnd(o.igyTipo||'fisso',o.servizio||o.titolo,da)+'"></div></div></div>';
 $('dFoot').innerHTML='<button class="btn p" id="ri_ok">Rinnova</button><span style="flex:1"></span><button class="btn g" id="ri_x">Annulla</button>';$('dClose').hidden=true;document.body.classList.add('open');$('ri_x').onclick=()=>openDrawer('prog',o.id);
 const upd=()=>dpVal($('ri_e'),igyEnd(o.igyTipo||'fisso',$('ri_s').value,$('ri_d').value||da));$('ri_s').onchange=()=>{upd();const v=igyPrice($('ri_s').value);if(v!=null)$('ri_i').value=String(v).replace('.',',')};$('ri_d').onchange=upd;
 $('ri_ok').onclick=()=>{const imp=num($('ri_i').value);if(!imp&&$('ri_s').value!=='Free pass')return toast('Per rinnovare compila: importo');const u=snapshot();const sv=$('ri_s').value,d=$('ri_d').value||da;
  o.storico=o.storico||[];if(!o.storico.length&&!curPer(o))o.storico.push({servizio:o.servizio||o.titolo,data:o.attivazione||o.inizio||o.creato,al:o.deadline,importo:num(o.importo),ivaEsc:o.ivaEsc===true,rc:!!o.rc});o.storico.push({servizio:sv,data:d,importo:imp,ivaEsc:o.ivaEsc===true,rc:!!o.rc});o.per=curPer(o)+1;o.servizio=sv;o.titolo=sv;o.importo=imp;o.ivaEsc=!!($('ri_ivaEsc')&&$('ri_ivaEsc').checked);o.rc=!!($('ri_rc')&&$('ri_rc').checked);o.deadline=$('ri_e').value||igyEnd(o.igyTipo||'fisso',sv,d);o.storico[o.storico.length-1].al=o.deadline;o.checks=o.checks||{};{const kk=projKey(o),old=o.checks[kk]||{},nw={};((st.sops[kk]||{}).steps||[]).forEach((x,i)=>{if(old[i]&&RINN_KEEP.test(x.s))nw[i]=true});o.checks[kk]=nw}o.rinnovoAperto=true;o.colChecks=o.colChecks||{};o.colChecks.rinnovo={};
  newFat(o,'rinnovo',imp,'dafare',d,sv);Object.assign(st.fat[st.fat.length-1],{ivaEsc:!!o.ivaEsc,rc:!!o.rc,dal:d,al:o.deadline});save();openDrawer('prog',o.id);toast(CL(o)+'Rinnovato fino al '+fd(o.deadline)+' · fattura in Da emettere',u,GO.fat([st.fat[st.fat.length-1]]))};
}

/* Pulsante Nuovo della bacheca: scelta del tipo, poi lo stesso modulo degli elenchi */
function newPick(){dState={k:'pick'};$('dTitle').textContent='Nuovo';$('dClose').hidden=false;
 const T=[['lead','','Lead','Una richiesta da valutare'],['prev','','Preventivo','Da un modello, con il documento su Drive'],['ux','UX','Progetto UX','Semplice o completo'],['pac','CNS','Pacchetto CNS','Pacchetto ore con RIF'],['hst','HST','Servizio HST','Hosting, dominio, email…'],['igy','IGY','Prenotazione IGY','Coworker fisso o occasionale'],['fatc','','Fattura contabilizzata','Fattura prevista, senza card: va in Contabilizzate']];
 $('dBody').innerHTML='<div class="sec"><div class="pickl">'+T.map(t=>'<button type="button" data-pick="'+t[0]+'">'+(t[1]?buPill(t[1]):'<span class="pksp"></span>')+'<span><b>'+t[2]+'</b><small>'+t[3]+'</small></span></button>').join('')+'</div></div>';
 $('dFoot').innerHTML='<span style="flex:1"></span><button class="btn g" data-pickx>Annulla</button>';document.body.classList.add('open');
 $('dBody').querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{const v=b.dataset.pick;if(v==='fatc'){ui.newObj={id:uid(),progettoId:null,cliente:'',bu:'UX',desc:'',tipo:'unica',importo:0,stato:'contab',data:today(),emessa:'',numero:'',incassata:false};openDrawer('fat',null,true)}else if(v==='lead')leadDialog();else if(v==='prev'){ui.draft=null;ui.modello=null;ui.fromLead=null;prevDialog()}else actionDialog(v)});$('dFoot').querySelector('[data-pickx]').onclick=()=>closeDrawer(true);const f=$('dBody').querySelector('button');f&&f.focus()}
/* Nuovo preventivo in un pannello (prima era una pagina) */
function prevDialog(){dState={k:'pnew'};$('dTitle').textContent='Nuovo preventivo';$('dClose').hidden=false;
 let h=vPrevNuovo();h=h.replace(/<div class="vh"><h1>Nuovo preventivo<\/h1>/,'<div class="vh pnh">');let foot='';h=h.replace(/<div class="fab">([\s\S]*?)<\/div>$/,(m,x)=>{foot=x;return ''});
 $('dBody').innerHTML=h;$('dFoot').innerHTML=(foot||'<span style="flex:1"></span><button class="btn g" data-act="cancelDraft">Annulla</button>');document.body.classList.add('open');
 if(ui.draft&&ui.draft.ivaEsc==null&&ui.draft.rc==null)cliVat($('f_cliente'));
 const D=$('drawer');D.querySelectorAll('[data-mod]').forEach(b=>b.onclick=()=>{const mo=st.modelli.find(x=>x.id===b.dataset.mod);const ld=ui.fromLead&&find('prev',ui.fromLead);ui.modello=mo.id;ui.draft={leadId:ld?ld.id:null,cliente:ld?ld.cliente:'',titolo:ld&&ld.titolo?ld.titolo:mo.nome.replace(/^(UX|PAC|CNS|HST|IGY)\s+/,'').replace(/\s*Nome Cliente\s*/i,' ').trim(),tipo:mo.tipo,importo:ld&&ld.importo?ld.importo:'',ore:mo.tipo==='pac'?10:'',follow:secondWed(),note:ld?ld.note||'':'',doc:''};prevDialog()});
 const fc=$('f_cliente');if(fc)fc.oninput=()=>{$('fName').textContent=nomeFile(st.modelli.find(x=>x.id===ui.modello),fc.value)};
 D.querySelectorAll('[data-copyname]').forEach(b=>b.onclick=()=>copyText($('fName').textContent));D.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>act(b.dataset.act,b));const fi=$('f_cliente')||D.querySelector('[data-mod]');fi&&fi.focus()}
/* Mappa animata dei flussi (creazione, in sviluppo, modifica, conclusione) */
const FXHTML="<div class=\"fxwrap\">\n<div class=\"fxgrid\">\n<div class=\"fxhead\"><div class=\"vh\"><h1>Mappa dei flussi</h1></div>\n<p class=\"fxlead\">Scegli un flusso e scorri i passi: i punti in movimento mostrano dove va la card (o la fattura) a ogni azione. Ogni blocco è a strati, uno per BU (UX in alto, IGY in basso): sugli strati colorati c'è la SOP di quella fase. Tocca una BU per sollevarne lo strato.</p>\n<div class=\"fxseg\" role=\"group\" aria-label=\"Flusso\">\n<button data-fx=\"crea\" aria-pressed=\"true\">Creazione</button><button data-fx=\"lav\" aria-pressed=\"false\">In lavorazione</button><button data-fx=\"rin\" aria-pressed=\"false\">Rinnovo</button><button data-fx=\"chi\" aria-pressed=\"false\">Chiusura</button><button data-fx=\"fat\" aria-pressed=\"false\">Fatture</button>\n</div>\n<div class=\"fxbu\" role=\"group\" aria-label=\"Strati delle BU\"><span class=\"fxbul\">Strati</span><button data-fxbu=\"\" aria-pressed=\"true\">Tutte</button><button data-fxbu=\"UX\" aria-pressed=\"false\"><i style=\"background:#34495e\"></i>UX</button><button data-fxbu=\"CNS\" aria-pressed=\"false\"><i style=\"background:#1abc9c\"></i>CNS</button><button data-fxbu=\"HST\" aria-pressed=\"false\"><i style=\"background:#3498db\"></i>HST</button><button data-fxbu=\"IGY\" aria-pressed=\"false\"><i style=\"background:#f1c40f\"></i>IGY</button></div>\n<div class=\"fxsops\" id=\"fxsops\"></div>\n<div class=\"fxleg\"><span><i class=\"fxsw a\"></i>passo attivo</span><span><i class=\"fxsw g\"></i>blocco SOP</span><span><svg width=\"18\" height=\"10\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"5\" r=\"3.5\" fill=\"#0b6b6b\"/></svg>movimento</span></div>\n</div>\n<div class=\"fxmapw\">\n<svg id=\"fxmap\" viewBox=\"0 0 520 600\" role=\"img\" aria-labelledby=\"fxmapT fxmapD\"><title id=\"fxmapT\">Mappa dei flussi di PowerMe</title><desc id=\"fxmapD\">Nodi per le schermate e gli stati della card e delle fatture, collegati da frecce; il passo attivo è evidenziato.</desc>\n<defs><marker id=\"fxah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5 0 10z\" fill=\"#c9c9b4\"/></marker><marker id=\"fxaha\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0L10 5 0 10z\" fill=\"#0b6b6b\"/></marker></defs>\n<g id=\"fxall\"><g id=\"fxlane\"></g><g id=\"fxnodes\"></g><g id=\"fxedges\"></g><g id=\"fxntext\"></g><g id=\"fxlabels\"></g><g id=\"fxdots\"></g></g>\n</svg>\n</div>\n<aside class=\"fxpanel\" aria-live=\"polite\">\n<p class=\"fxkick\" id=\"fxkick\"></p>\n<h2 id=\"fxtitle\"></h2>\n<div class=\"fxprg\" id=\"fxprog\"></div>\n<p class=\"fxtxt\" id=\"fxtxt\"></p>\n<div class=\"fxnav\"><button id=\"fxprev\" aria-label=\"Passo precedente\">Indietro</button><button id=\"fxnext\">Avanti</button><span class=\"fxsp\"></span><button id=\"fxplay\" class=\"fxp\" aria-pressed=\"false\">Riproduci</button></div>\n\n</aside>\n</div>\n</div>\n";
function vFlussi(){return '<div class="flx">'+FXHTML+'</div>'}
function initFlussi(){

const N={
 N:[1,0,'Nuovo','pulsante in bacheca'],
 L:[0,1,'Lead','colonna Lead'],
 P:[1,1,'Preventivo','Preventivi inviati'],
 D:[2,1,'Modulo card','UX · CNS · HST · IGY'],
 A:[1,2,'Preventivo','accettato'],
 K:[1,3,'Card attiva','nella sua colonna'],
 S:[0,3,'SOP incompleta','card bloccata','gate'],
 U:[2,3,'Altra colonna','pulsante sposta'],
 M:[0,4,'Card aperta','salvataggio automatico'],
 R:[2,4,'Rinnovo','CNS · IGY · HST'],
 O:[1,4,'Chiusura','SOP END · OFF'],
 C:[1,5,'Progetti','conclusi'],
 FC:[3,2,'Contabilizzate',''],
 FD:[4,3,'Da emettere',''],
 FE:[3,3,'Emesse','']
};
const PS=132,A2=40,LT=9,T=4*LT,X0=0,X1=PS,X2=2*PS,X3=3*PS,X4=4*PS,Y0=0,Y1=PS,Y2=2*PS,Y3=3*PS,Y4=4*PS,Y5=5*PS,YA=(Y2+Y3)/2,YB=(Y3+Y4)/2,YF=(Y2+Y3)/2,YC=Y5+A2+26,GA=(X2+X3)/2;
const E={
 'N-L':['N','L',''],'N-P':['N','P',''],'N-D':['N','D',''],
 'L-P':['L','P','crea preventivo'],'P-A':['P','A','Accettato'],'A-D':['A','D','Trasforma'],
 'D-K':['D','K','Crea'],'D-FD':['D','FD',''],'D-FC':['D','FC',''],
 'K-S':['K','S','bloccata'],'S-K':['S','K','spunta i passi'],'K-U':['K','U',''],'U-K':['U','K',''],
 'K-M':['K','M','modifica'],'M-K':['M','K',''],'M-FD':['M','FD','servizio extra'],
 'K-R':['K','R','Rinnova'],'R-K':['R','K',''],'R-FD':['R','FD','fattura rinnovo'],
 'FC-FD':['FC','FD',''],'FD-FE':['FD','FE','Segna emessa'],'K-O':['K','O','Chiudi progetto'],'O-C':['O','C','Archivia progetto']
};
const box=k=>{const n=N[k];return{x:n[0]*PS,y:n[1]*PS,hw:A2,hd:A2}};
const P=(k,s,o)=>{const b=box(k);return s==='n'?[b.x+o,b.y-b.hd]:s==='s'?[b.x+o,b.y+b.hd]:s==='w'?[b.x-b.hw,b.y+o]:[b.x+b.hw,b.y+o]};
const RT={
 'N-L':[P('N','w',0),[X0,Y0],P('L','n',0)],
 'N-P':[P('N','s',0),P('P','n',0)],
 'N-D':[P('N','e',0),[X2,Y0],P('D','n',0)],
 'L-P':[P('L','e',0),P('P','w',0)],
 'P-A':[P('P','s',0),P('A','n',0)],
 'A-D':[P('A','e',0),[X2-22,Y2],P('D','s',-22)],
 'D-K':[P('D','s',10),[X2+10,YA],[X1+20,YA],P('K','n',20)],
 'D-FC':[P('D','e',8),[X3,Y1+8],P('FC','n',0)],
 'D-FD':[P('D','e',-8),[X4+24,Y1-8],P('FD','n',24)],
 'K-S':[P('K','w',-7),P('S','e',-7)],'S-K':[P('S','e',7),P('K','w',7)],
 'K-U':[P('K','e',-7),P('U','w',-7)],'U-K':[P('U','w',7),P('K','e',7)],
 'K-M':[P('K','s',-30),[X1-30,YB-6],[X0-10,YB-6],P('M','n',-10)],
 'M-K':[P('M','n',10),[X0+10,YB+6],[X1-20,YB+6],P('K','s',-20)],
 'K-R':[P('K','s',30),[X1+30,YB-6],[X2+10,YB-6],P('R','n',10)],
 'R-K':[P('R','n',-10),[X2-10,YB+6],[X1+20,YB+6],P('K','s',20)],
 'K-O':[P('K','s',0),P('O','n',0)],
 'O-C':[P('O','s',0),P('C','n',0)],
 'M-FD':[P('M','s',0),[X0,YC],[X4,YC],P('FD','s',0)],
 'R-FD':[P('R','e',0),[GA,Y4],[GA,YF],[X4-12,YF],P('FD','n',-12)],
 'FC-FD':[P('FC','e',0),[X4+8,Y2],P('FD','n',8)],
 'FD-FE':[P('FD','w',0),P('FE','e',0)]
};
const F={
 crea:{n:'Creazione',s:[
  {n:['N'],e:[],t:'Nuovo',x:'In bacheca tocchi **Nuovo** in basso a destra e scegli cosa creare: Lead, Preventivo o una card (Progetto UX, Pacchetto CNS, Servizio HST, Prenotazione IGY).'},
  {n:['N','L'],e:['N-L'],t:'Lead',x:'Un **lead** è una richiesta da valutare: cliente e descrizione. Resta nella colonna Lead.'},
  {n:['L','P'],e:['L-P'],t:'Dal lead al preventivo',x:'Dalla card del lead, **Crea preventivo da modello** apre il pannello Nuovo preventivo già compilato con cliente e descrizione.'},
  {n:['N','P'],e:['N-P'],t:'Preventivo diretto',x:'Oppure Nuovo › **Preventivo**: scegli il modello, duplichi il template su Drive e incolli il link. Il preventivo va in **Preventivi inviati**.'},
  {n:['P','A'],e:['P-A'],t:'Accettato',x:'Quando il cliente firma premi **Accettato**: serve il link al PDF firmato. Il preventivo passa in Preventivi accettati.'},
  {n:['A','D'],e:['A-D'],t:'Trasforma',x:'**Trasforma** apre il modulo della card con i dati del preventivo: cliente, descrizione, importo.'},
  {n:['N','D'],e:['N-D'],t:'Card diretta',x:'Oppure Nuovo › Progetto UX, Pacchetto CNS, Servizio HST o Prenotazione IGY: è lo **stesso modulo**. Anche il pulsante + di ogni elenco lo apre già sul tipo giusto.'},
  {n:['D','K','FD','FC'],e:['D-K','D-FD','D-FC'],t:'Nasce la card e le sue fatture',x:'Con **Crea** nasce la card e, subito, le fatture secondo il Pagamento: acconto in **Da emettere** e saldo in **Contabilizzate**; pagamento anticipato tutto in Da emettere, alla consegna tutto in Contabilizzate.'}
 ]},
 lav:{n:'In lavorazione',s:[
  {n:['K'],e:[],t:'La card nella sua colonna',x:'UX in **Progetti in sviluppo**, CNS in **Pacchetti CNS attivi**, IGY in **Coworkers IGY attivi**. HST esce dalla bacheca e vive nell\'elenco Servizi HST.'},
  {n:['K','S'],e:['K-S'],t:'Bloccata dalla SOP',x:'Finché la **SOP di progetto** non è completa la card è bloccata: in bacheca ha la pillola rossa con la mini barra, per esempio "2/5". Non si sposta, non si rinnova e non si conclude.'},
  {n:['S','K'],e:['S-K'],t:'Completare la SOP',x:'Tocchi la pillola: la card si apre sul **primo passo mancante**, evidenziato. Le spunte si salvano subito; il timer TrackingTime conta come passo.'},
  {n:['K','U'],e:['K-U','U-K'],t:'Spostare la card',x:'Con la SOP completa usi il **pulsante sposta** in fondo alla card (es. «Metti in attesa», o trascini in bacheca). Compaiono solo le colonne permesse: UX ⇄ Progetti UX in attesa, CNS ⇄ Progetti in sviluppo. Si può tornare indietro; solo Progetti conclusi è definitivo.'},
  {n:['K','M'],e:['K-M','M-K'],t:'Modificare i campi',x:'Cambi un campo e si **salva da solo** quando esci dal campo: in alto compare "Salvato ✓". Se hai sbagliato, **Annulla ultima modifica** riporta il valore di prima.'},
  {n:['M','FD'],e:['M-FD'],t:'Servizio extra e costi',x:'Nel **Riepilogo** un servizio extra crea una fattura in **Da emettere** e aumenta il totale. Un costo resta solo nel riepilogo, sempre netto (+IVA).'},
 ]},
 rin:{n:'Rinnovo',s:[
  {n:['K'],e:[],t:'Scadenza in arrivo',x:'IGY: 7 giorni prima la card mostra **In scadenza**, dopo la data **Scaduta da N giorni**. CNS: si rinnova quando il cliente ha finito le ore. HST: il rinnovo annuale nasce da solo in Contabilizzate.'},
  {n:['K','R'],e:['K-R'],t:'Rinnova',x:'**Rinnova** è il bottone principale della card. Si apre solo se la SOP di attivazione e quella dell\'ultimo rinnovo sono complete. CNS: nuovo RIF, link al foglio ore e timer TrackingTime. IGY: servizio, importo e nuove date.'},
  {n:['R','FD'],e:['R-FD'],t:'Fattura del nuovo periodo',x:'Nasce la fattura del rinnovo in **Da emettere**, con il riferimento nella descrizione: "Rinnovo Pacchetto 15 ore RIF03", "Abbonamento mensile dal 01 dic al 01 gen".'},
  {n:['R'],e:[],t:'SOP di rinnovo',x:'Nella card compare la SOP di rinnovo: **CNS RINN** (timer TrackingTime, nuovo foglio, extra effort, fattura, mail), **IGY RINN** (fattura, pagamento incassato, email di conferma con bozza), **HST RINN** da definire. I passi già fatti nella finestra Rinnova si spuntano da soli.'},
  {n:['R','K'],e:['R-K'],t:'Stessa card, storico',x:'La card resta la stessa: il **Riepilogo** conserva i periodi passati. Finché la SOP di rinnovo non è completa, un nuovo Rinnova è bloccato e la card mostra "CNS RINN 2/5".'}
 ]},
 chi:{n:'Chiusura',s:[
  {n:['K','O'],e:['K-O'],t:'Chiudi progetto',x:'**Chiudi progetto** (o trascinare in Progetti conclusi) porta la card tra i conclusi e avvia la **SOP di chiusura**; un avviso elenca cosa manca.'},
  {n:['O','FD'],e:[],t:'Cosa cambia subito',x:'Le fatture contabilizzate passano in **Da emettere**. IGY: gli accessi attivi diventano **DA DISATTIVARE** o **DA RESTITUIRE** (quelli mai attivati NO): li porti a NO tu.'},
  {n:['O'],e:[],t:'SOP di chiusura',x:'**UX END**: fatture incassate, chiudi timer, follow-up referenza, case history, backup. **CNS END**: fatture incassate, archivia TrackingTime, togli dai preferiti. **IGY END**: accessi a NO, fatture incassate, richiesta recensione. **HST END** da definire. Email di saluto o chiusura facoltative.'},
  {n:['FD','FE'],e:['FD-FE'],t:'Incassare tutto',x:'Il passo **Incassa tutte le fatture** si chiude da solo quando ogni fattura è emessa e incassata. **Vedi fattura** porta direttamente alla fattura da sistemare.'},
  {n:['O','C'],e:['O-C'],t:'Archivia progetto',x:'Con SOP di attivazione, ultimo rinnovo e chiusura tutte complete, **Archivia progetto** chiude definitivamente la card, che appare attenuata.'},
  {n:['C'],e:[],t:'Definitivo',x:'Un progetto concluso **non si riapre**: per altro lavoro si crea una card nuova.'}
 ]},
 fat:{n:'Fatture',s:[
  {n:['FC','FD'],e:['FC-FD'],t:'Da contabilizzata a da emettere',x:'Quando è il momento di fatturare, la fattura passa da **Contabilizzate** a **Da emettere** (pulsante Sposta in da emettere).'},
  {n:['FD','FE'],e:['FD-FE'],t:'Segna emessa e incassata',x:'Emetti su FattureInCloud e premi **Segna emessa**: numero FIC e data. Poi l\'interruttore Incassata segna il pagamento; nelle Emesse le non incassate hanno la scritta rossa "da incassare".'}
 ]}
};
const ns='http://www.w3.org/2000/svg',$=id=>document.getElementById(id);
const el=(t,a,p)=>{const e=document.createElementNS(ns,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
const ISO=(x,y,z)=>[((y-x)*0.866).toFixed(1),((x+y)*0.5-(z||0)).toFixed(1)];
const IP=(p,z)=>ISO(p[0],p[1],z).join(' ');
function rpath(pts){pts=pts.map(q=>q.slice());const r=9,z=pts.length-1,a=pts[z-1],b=pts[z],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];pts[z]=[b[0]-u[0]*7,b[1]-u[1]*7];let d='M'+IP(pts[0],T);
 for(let i=1;i<pts.length-1;i++){const a=pts[i-1],b=pts[i],c=pts[i+1];
  const l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1]),k=Math.min(r,l1/2,l2/2);
  const p1=[b[0]+(a[0]-b[0])/l1*k,b[1]+(a[1]-b[1])/l1*k],p2=[b[0]+(c[0]-b[0])/l2*k,b[1]+(c[1]-b[1])/l2*k];
  d+=' L'+IP(p1,T)+' Q'+IP(b,T)+' '+IP(p2,T)}
 return d+' L'+IP(pts[pts.length-1],T)}
function ahead(pts){const z=pts.length-1,a=pts[z-1],b=pts[z],l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],v=[-u[1],u[0]],L=12,w=5.5,q=(x,y)=>ISO(x,y,T).join(',');
 return [q(b[0],b[1]),q(b[0]-u[0]*L+v[0]*w,b[1]-u[1]*L+v[1]*w),q(b[0]-u[0]*L-v[0]*w,b[1]-u[1]*L-v[1]*w)].join(' ')}
function slab(g,x0,y0,x1,y1,h,cls){const q=(x,y,z)=>ISO(x,y,z).join(',');
 el('polygon',{class:'sr'+(cls?' '+cls:''),points:[q(x0,y1,h),q(x1,y1,h),q(x1,y1,0),q(x0,y1,0)].join(' ')},g);
 el('polygon',{class:'sl'+(cls?' '+cls:''),points:[q(x1,y0,h),q(x1,y1,h),q(x1,y1,0),q(x1,y0,0)].join(' ')},g);
 return el('polygon',{class:'fxtop'+(cls?' '+cls:''),points:[q(x0,y0,h),q(x1,y0,h),q(x1,y1,h),q(x0,y1,h)].join(' ')},g)}
const LANE=(x0,y0,x1,y1,lab)=>{const g=el('g',{class:'fxlane'},$('fxlane'));slab(g,x0,y0,x1,y1,3);const c=ISO(x0,y0,3);const t=el('text',{x:+c[0]+10,y:+c[1]-8,class:'fxlanet'},g);t.textContent=lab};
LANE(X0-A2-16,Y0-A2-16,X2+A2+16,Y2+A2+16,'Creazione');LANE(X0-A2-16,Y3-A2-16,X2+A2+16,Y4+A2+16,'In lavorazione');LANE(X3-A2-16,Y2-A2-16,X4+A2+16,Y3+A2+16,'Fatture');
const paths={};
for(const id in RT){const lab=E[id][2];
 paths[id]=el('path',{d:rpath(RT[id]),class:'fxedge',id:'fxe_'+id},$('fxedges'));el('polygon',{points:ahead(RT[id]),class:'fxah'},$('fxedges'));
 if(lab){const L=paths[id].getTotalLength(),m=paths[id].getPointAtLength(L/2);const t=el('text',{x:m.x,y:m.y-7,class:'fxelab',id:'fxl_'+id},$('fxlabels'));t.textContent=lab}
}
const nodes={};
const BUL=[['IGY','#f1c40f'],['HST','#3498db'],['CNS','#1abc9c'],['UX','#34495e']];
const NS={K:{UX:'UX START CMPL/UX START',CNS:'CNS START',HST:'HST START',IGY:'IGY START'},S:{UX:'UX START CMPL/UX START',CNS:'CNS START',HST:'HST START',IGY:'IGY START'},R:{CNS:'CNS RINN',HST:'HST RINN',IGY:'IGY RINN'},O:{UX:'UX END',CNS:'CNS END',HST:'HST END',IGY:'IGY END'}};
const mix=(h,w)=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,m=c=>Math.round(c+(255-c)*w);return 'rgb('+m(r)+','+m(g)+','+m(b)+')'};
let ni=0;
for(const k in N){const b=box(k),n=N[k],cl='fxnode'+(n[4]?' '+n[4]:'');
 const g=el('g',{class:cl,id:'fxn_'+k},$('fxnodes'));const x0=b.x-b.hw,y0=b.y-b.hd,x1=b.x+b.hw,y1=b.y+b.hd,q=(x,y,z)=>ISO(x,y,z).join(',');
 BUL.forEach(([bu,col],i)=>{const z0=i*LT,z1=z0+LT,has=NS[k]&&NS[k][bu],lg=el('g',{class:'fxly'+(has?' has':''),'data-bu':bu,style:'--d:'+(ni*40+i*90)+'ms;--up:'+((BUL.length-1-i)*LT+6)+'px'},g);
  el('polygon',{class:'lyr',fill:has?col:mix(col,.55),points:[q(x0,y1,z1),q(x1,y1,z1),q(x1,y1,z0),q(x0,y1,z0)].join(' ')},lg);
  el('polygon',{class:'lyl',fill:has?mix(col,.25):mix(col,.72),points:[q(x1,y0,z1),q(x1,y1,z1),q(x1,y1,z0),q(x1,y0,z0)].join(' ')},lg);
  el('polygon',{class:i===BUL.length-1?'fxtop':'lyt',fill:i===BUL.length-1?null:mix(col,has?.6:.85),points:[q(x0,y0,z1),q(x1,y0,z1),q(x1,y1,z1),q(x0,y1,z1)].join(' ')},lg);
  if(has){const o=ISO(b.x,y1,z0+LT/2);const t=el('text',{class:'fxlyt'+(bu==='IGY'?' dk':''),transform:`matrix(0.866,-0.5,0,1,${o[0]},${o[1]})`},lg);t.textContent=has}});
 ni++;
 const g2=el('g',{class:cl+' fxnt'},$('fxntext'));const c=ISO(b.x,b.y,T);
 const t1=el('text',{x:c[0],y:n[3]?+c[1]-7:c[1],class:'t1'},g2);t1.textContent=n[2];
 if(n[3]){const t2=el('text',{x:c[0],y:+c[1]+9},g2);t2.textContent=n[3]}
 if(k==='S'){const lk=el('g',{transform:`translate(${+c[0]-50},${+c[1]+1})`},g2);el('rect',{x:2,y:6,width:9,height:7,rx:1.5,fill:'none',stroke:'#b3261e','stroke-width':1.3},lk);el('path',{d:'M4 6V4a2.5 2.5 0 015 0v2',fill:'none',stroke:'#b3261e','stroke-width':1.3},lk)}
 nodes[k]={classList:{toggle:(c,v)=>{g.classList.toggle(c,v);g2.classList.toggle(c,v)}}}}
{const bb=$('fxall').getBBox(),p=10;$('fxmap').setAttribute('viewBox',`${(bb.x-p).toFixed(0)} ${(bb.y-p).toFixed(0)} ${(bb.width+2*p).toFixed(0)} ${(bb.height+2*p).toFixed(0)}`)}
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let flow='crea',step=0,act=[],timer=null,raf=0,t0=0;
const md=s=>s.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
function show(){const f=F[flow],s=f.s[step];
 $('fxkick').textContent=f.n+' · passo '+(step+1)+' di '+f.s.length;$('fxtitle').textContent=s.t;$('fxtxt').innerHTML=md(s.x);
 $('fxprog').innerHTML=f.s.map((_,i)=>'<i class="'+(i<=step?'done':'')+'"></i>').join('');
 for(const k in nodes){nodes[k].classList.toggle('on',s.n.includes(k));nodes[k].classList.toggle('dim',!s.n.includes(k))}
 for(const id in paths){const on=s.e.includes(id);paths[id].classList.toggle('on',on);paths[id].classList.toggle('dim',!on);const l=$('fxl_'+id);l&&l.classList.toggle('on',on)}
 act=s.e.map(id=>paths[id]);$('fxdots').innerHTML='';
 act.forEach(p=>{for(let i=0;i<3;i++)el('circle',{r:4,class:'fxdot','data-i':i},$('fxdots'))});
 $('fxprev').disabled=step===0;$('fxnext').textContent=step===f.s.length-1?'Ricomincia':'Avanti';t0=performance.now();
 if(RM)place(0.5)}
function place(ph){const ds=[...$('fxdots').children];act.forEach((p,j)=>{const L=p.getTotalLength();for(let i=0;i<3;i++){const c=ds[j*3+i];if(!c)continue;let u=(ph+i/3)%1;const pt=p.getPointAtLength(u*L);c.setAttribute('cx',pt.x);c.setAttribute('cy',pt.y);c.setAttribute('opacity',RM?(i===1?1:0):Math.sin(u*Math.PI))}})}
function loop(t){if(!$('fxmap'))return;place(((t-t0)/1600)%1);ring(t);raf=requestAnimationFrame(loop)}
cancelAnimationFrame(window.__fxraf||0);if(!RM)raf=window.__fxraf=requestAnimationFrame(loop);
function go(d){const n=F[flow].s.length;step=d==='next'?(step+1)%n:Math.max(0,step-1);show()}
$('fxnext').onclick=()=>{stop();go('next')};$('fxprev').onclick=()=>{stop();go('prev')};
const DUR=4200;let stepAt=0;
const RINGH='<svg class="fxring" viewBox="0 0 22 22" aria-hidden="true"><circle class="bg" cx="11" cy="11" r="9"/><circle class="fg" cx="11" cy="11" r="9" pathLength="100"/><text x="11" y="11.5"></text></svg>';
function ring(t){if(!timer)return;const b=$('fxplay');const fg=b.querySelector('.fg'),tx=b.querySelector('text');if(!fg)return;const el=Math.min(1,(t-stepAt)/DUR);fg.style.strokeDashoffset=100-el*100;tx.textContent=Math.max(1,Math.ceil((DUR-(t-stepAt))/1000))}
function stop(){if(timer){clearInterval(timer);timer=null;$('fxplay').innerHTML='Riproduci';$('fxplay').setAttribute('aria-pressed','false');$('fxplay').setAttribute('aria-label','Riproduci i passi')}}
$('fxplay').onclick=()=>{if(timer)return stop();if(step===F[flow].s.length-1){step=0;show()}$('fxplay').innerHTML=RINGH+'Pausa';$('fxplay').setAttribute('aria-pressed','true');$('fxplay').setAttribute('aria-label','Pausa, passo successivo tra pochi secondi');stepAt=performance.now();timer=setInterval(()=>{if(step===F[flow].s.length-1)return stop();go('next');stepAt=performance.now()},DUR);if(RM){const tick=()=>{if(!timer)return;ring(performance.now());setTimeout(tick,250)};tick()}};
document.querySelectorAll('[data-fx]').forEach(b=>b.onclick=()=>{stop();document.querySelectorAll('[data-fx]').forEach(x=>x.setAttribute('aria-pressed',x===b));flow=b.dataset.fx;step=0;show()});
document.onkeydown_fx&&document.removeEventListener('keydown',document.onkeydown_fx);document.onkeydown_fx=e=>{if(!$('fxmap')||(e.target.closest&&e.target.closest('input,textarea,select')))return;if(e.key==='ArrowRight'){stop();go('next')}if(e.key==='ArrowLeft'){stop();go('prev')}};document.addEventListener('keydown',document.onkeydown_fx);
const SOPL={UX:[['ON',['ux_completo','ux_semplice']],['RINN',[]],['OFF',['ux_end']]],CNS:[['ON',['pac']],['RINN',['pac_rinnovo']],['OFF',['pac_off']]],HST:[['ON',['hst_nuovo']],['RINN',['hst_rinnovo']],['OFF',['hst_off']]],IGY:[['ON',['igy_onboarding']],['RINN',['igy_rinnovo']],['OFF',['igy_offboarding']]]};
const PH={ON:'Attivazione',RINN:'Rinnovo',OFF:'Chiusura'},TBD={hst_rinnovo:1,hst_off:1};
function bu(b){$('fxall').classList.toggle('fxsel',!!b);document.querySelectorAll('#fxnodes .fxly').forEach(l=>{l.classList.toggle('up',l.dataset.bu===b);l.classList.toggle('off',!!b&&l.dataset.bu!==b)});document.querySelectorAll('[data-fxbu]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.fxbu===(b||''))));
 const S=$('fxsops');if(!b){S.innerHTML='';S.hidden=true;return}S.hidden=false;S.innerHTML='<p class="fxsk">SOP '+b+' · prima della card: NEW PREV · Nuovo preventivo</p><ol>'+SOPL[b].map(([ph,ks])=>'<li><b>'+PH[ph]+'</b>'+(ks.length?ks.map(k=>'<span><b class="ab">'+(SOPAB[k]||k)+'</b> '+(SOPFULL[k]||'')+(TBD[k]?' <em>da definire</em>':'')+'</span>').join(''):'<span class="none">nessuna SOP</span>')+'</li>').join('')+'</ol>'}
document.querySelectorAll('[data-fxbu]').forEach(x=>x.onclick=()=>bu(x.dataset.fxbu));bu('');
requestAnimationFrame(()=>requestAnimationFrame(()=>{$('fxall').classList.add('fxin');setTimeout(()=>{const a=$('fxall');a&&a.classList.add('fxready')},ni*40+900)}));
show();

}
function leadDialog(){
 dState={k:'lead'};$('dTitle').textContent='Nuovo lead';
 $('dBody').innerHTML='<div class="sec"><div class="form"><div class="fld"><label>Cliente</label><input id="ld_c"></div><div class="fld"><label>Cosa chiede</label><input id="ld_t"></div><div class="fld"><label>Effort stimato (€)</label><input id="ld_i" inputmode="decimal"></div><div class="fld"><label>Tipologia</label><select id="ld_tipo">'+Object.keys(TIPI).map(k=>'<option value="'+k+'">'+TIPI[k].bu+' · '+TIPI[k].n+'</option>').join('')+'</select></div><div class="fld w"><label>Note</label><textarea id="ld_n"></textarea></div></div></div>';
 $('dFoot').innerHTML='<button class="btn p" id="ld_ok">Aggiungi lead</button><span style="flex:1"></span><button class="btn g" id="ld_x">Annulla</button>';$('dClose').hidden=true;
 document.body.classList.add('open');$('ld_c').focus();$('ld_x').onclick=closeDrawer;
 $('ld_ok').onclick=()=>{const c=$('ld_c').value.trim();if(!c)return toast('Scrivi il nome del cliente');const ps=st.prev.filter(p=>p.stato==='lead').map(p=>p.pos||0);st.prev.push({id:uid(),numero:'',cliente:c,titolo:$('ld_t').value.trim(),tipo:$('ld_tipo').value,importo:num($('ld_i').value),voci:[],data:today(),follow:'',stato:'lead',note:$('ld_n').value,checks:{},labels:[],pos:(ps.length?Math.max(...ps):0)+1000});save();closeDrawer();toast(String(st.prev[st.prev.length-1].cliente).toUpperCase()+' · Lead aggiunto')};
}
const labSec=o=>'<div class="sec"><h3>Etichette</h3><div class="labs">'+LABELS.map(l=>'<button class="pill '+((o.labels||[]).includes(l[0])?'on':'')+'" data-lab="'+esc(l[0])+'"><i style="background:'+l[1]+'"></i>'+esc(l[0])+'</button>').join('')+'</div><div class="step" style="margin-top:10px"><label class="sw"><input type="checkbox" data-o="firmato" '+(o.firmato?'checked':'')+'><i></i></label><span class="tx">Preventivo firmato</span></div></div>';


function clearDemo(){const u=snapshot();const ids=new Set(st.prog.filter(p=>p.demo).map(p=>p.id));st.prev=st.prev.filter(p=>!p.demo);st.prog=st.prog.filter(p=>!p.demo);st.fat=st.fat.filter(f=>!f.demo&&!ids.has(f.progettoId));st.notule=(st.notule||[]).filter(n=>!n.demo);st.costi=st.costi.filter(c=>!ids.has(c.progettoId));save();render();toast('Card di prova rimosse',u)}

/* ---------- Amministrazione ---------- */
const METODI=['Bonifico','Carta di credito','PayPal','RID / addebito','Contanti','Altro'];
function vNotule(){
 st.notule=st.notule||[];
 const rows=st.notule.slice().sort(byImp);
 let h='<div class="vh"><h1>Notule pagate a fornitori</h1></div><p class="sub">Pagamenti già fatti ai fornitori di cui aspetti la fattura.</p>';
 const fab='<div class="fab"><button class="btn p" data-newnotula>'+ico('plus')+'Nuova notula</button></div>';
 if(!st.notule.length)return h+'<div class="box empty">Nessuna notula registrata.</div>'+fab;
 if(!rows.length)return h+'<div class="box empty">Niente qui.</div>'+fab;
 const tot=rows.reduce((a,n)=>a+n.importo,0);
 return h+'<div class="tw"><table class="stack"><thead><tr><th>Fornitore</th><th>Descrizione</th><th class="n">Costo netto</th><th>Data pagamento</th><th>Metodo di pagamento</th></tr></thead><tbody>'+rows.map(n=>'<tr data-notula="'+n.id+'"><td>'+esc(n.fornitore)+'</td><td>'+esc(n.desc)+'</td><td class="n cost">'+ecost(n.importo)+'</td><td>'+fd(n.pagata)+'</td><td>'+esc(n.metodo||'')+'</td></tr>').join('')+'</tbody><tfoot><tr><td>Totale</td><td></td><td class="n cost">'+ecost(tot)+'</td><td colspan="2"></td></tr></tfoot></table></div>'+fab;
}
function notulaDialog(n){
 const isNew=!n;n=n||{fornitore:'',desc:'',importo:'',pagata:today(),bu:'UX',ricevuta:false,numero:''};
 dState={k:'notula'};$('dTitle').textContent=isNew?'Nuova notula':'Notula · '+n.fornitore;
 $('dBody').innerHTML='<div class="sec"><div class="form"><div class="fld"><label>Fornitore</label><input id="nt_f" value="'+esc(n.fornitore)+'"></div><div class="fld"><label>Descrizione</label><input id="nt_d" value="'+esc(n.desc)+'"></div><div class="fld"><label>Costo netto (€)</label><input id="nt_i" inputmode="decimal" value="'+esc(n.importo)+'">'+vatRow(n,'nt')+'</div><div class="fld"><label>Data pagamento</label><input type="date" id="nt_p" value="'+esc(n.pagata)+'"></div><div class="fld"><label>Metodo di pagamento</label><select id="nt_m">'+METODI.map(x=>'<option '+((n.metodo||'Bonifico')===x?'selected':'')+'>'+x+'</option>').join('')+'</select></div><div class="fld"><label>Business unit</label><select id="nt_b">'+Object.keys(BU).map(k=>'<option '+(n.bu===k?'selected':'')+'>'+k+'</option>').join('')+'</select></div></div></div>';
 $('dFoot').innerHTML='<button class="btn p" id="nt_ok">'+(isNew?'Aggiungi':'Salva')+'</button><span style="flex:1"></span><button class="btn g" id="nt_x">Annulla</button>';$('dClose').hidden=true;
 document.body.classList.add('open');$('nt_f').focus();$('nt_x').onclick=closeDrawer;
 $('nt_ok').onclick=()=>{const imp=Math.abs(num($('nt_i').value));if(!$('nt_f').value.trim())return toast('Per salvare compila: fornitore'+(imp?'':', importo'));if(!imp)return toast('Per salvare compila: importo');const u=snapshot();
  Object.assign(n,{fornitore:$('nt_f').value.trim(),desc:$('nt_d').value.trim(),importo:imp,pagata:$('nt_p').value||today(),metodo:$('nt_m').value,...vatGet('nt'),bu:$('nt_b').value});
  if(isNew){n.id=uid();st.notule=st.notule||[];st.notule.push(n)}save();closeDrawer();toast(isNew?'Notula aggiunta':'Notula salvata',u)};
 if(!isNew)if($('nt_del'))$('nt_del').onclick=()=>{const u=snapshot();st.notule=st.notule.filter(x=>x.id!==n.id);save();closeDrawer();toast('Notula eliminata',u)};
}
/* ---------- Clienti: scheda unica (20/12/2026) ----------
   st.clienti = [{id,nome,piva,email,iva,no}]; card, preventivi e fatture puntano alla scheda con cliId.
   L'ID nasce dal nome, così due dispositivi che creano la stessa scheda ottengono lo stesso ID. */
const cNorm=v=>String(v||'').trim().toLowerCase().replace(/\s+/g,' ');
const cHash=t=>{let a=2166136261,b=5381;for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,16777619)>>>0;b=(Math.imul(b,33)+c)>>>0}return a.toString(36)+b.toString(36)};
const CLK=['prev','prog','fat'],CIVA=[['','IVA'],['esc','IVA esclusa'],['rc','Reverse charge']];
const cliBy=id=>(st.clienti||[]).find(c=>c.id===id);
const cliFind=n=>{const k=cNorm(n);return k?(st.clienti||[]).find(c=>cNorm(c.nome)===k):null};
function syncCli(){
 if(!Array.isArray(st.clienti))st.clienti=[];
 const ids=new Map(),nm=new Map(),used=new Set();st.clienti.forEach(c=>{ids.set(c.id,c);const k=cNorm(c.nome);if(!nm.has(k))nm.set(k,c)});
 CLK.forEach(k=>(st[k]||[]).forEach(o=>{const n=cNorm(o.cliente);if(!n){if(o.cliId)delete o.cliId;return}
  let c=o.cliId&&ids.get(o.cliId);
  /* le fatture emesse tengono il nome di quando sono state emesse */
  if(!(c&&(cNorm(c.nome)===n||(k==='fat'&&o.stato==='fatta')))){c=nm.get(n);
   if(!c){let id='c'+cHash(n);while(ids.has(id))id='c'+uid()+uid();c={id,nome:String(o.cliente).trim().replace(/\s+/g,' '),piva:'',email:'',iva:''};st.clienti.push(c);ids.set(id,c);nm.set(n,c)}
   o.cliId=c.id}
  used.add(c.id)}));
 /* schede rimaste senza card e senza dati (es. nome corretto mentre lo scrivevi) */
 if(st.clienti.some(c=>!used.has(c.id)&&!c.piva&&!c.email&&!c.iva))st.clienti=st.clienti.filter(c=>used.has(c.id)||c.piva||c.email||c.iva);
}
/* Nomi simili: solo segnalazione, decide Andrea */
const cPlain=n=>cNorm(n).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\./g,'').replace(/[^a-z0-9]+/g,' ').replace(/\b(s ?r ?l ?s?|s ?p ?a|s ?a ?s|s ?n ?c|ss|ditta individuale|di)\b/g,' ').replace(/\s+/g,' ').trim();
function cDist(a,b,mx){if(Math.abs(a.length-b.length)>mx)return mx+1;let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[b.length]}
const CGEN=/^(studio|group|gruppo|italia|service|servizi|web|design|centro|the|il|la|lo|e|and)$/;
function cliSame(a,b){if((a.no||[]).includes(b.id)||(b.no||[]).includes(a.id))return false;if(a.piva&&b.piva)return cNorm(a.piva).replace(/^it|\s/g,'')===cNorm(b.piva).replace(/^it|\s/g,'');
 const x=cPlain(a.nome),y=cPlain(b.nome);if(!x||!y)return false;const X=x.replace(/ /g,''),Y=y.replace(/ /g,'');if(X===Y)return true;
 const n=Math.min(X.length,Y.length);if(n>=5&&!/\d/.test(X+Y)&&cDist(X,Y,n>=9?2:1)<=(n>=9?2:1))return true;
 const [s1,s2]=x.split(' ').length<=y.split(' ').length?[x.split(' '),y.split(' ')]:[y.split(' '),x.split(' ')];
 return s1.every(w=>s2.includes(w))&&s1.some(w=>w.length>=4&&!CGEN.test(w))}
function cliPairs(){const L=st.clienti||[],r=[];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(cliSame(L[i],L[j]))r.push([L[i],L[j]]);return r}
const cliProg=id=>st.prog.filter(p=>p.cliId===id);
const nInc=n=>n?n+(n===1?' incarico':' incarichi'):'Nessun incarico';
/* Nuovo nome su card, preventivi e fatture non ancora emesse */
function cliApply(from,to){let n=0;const old=from.nome;st.prog.forEach(p=>{if(p.cliId===from.id)st.costi.forEach(c=>{if(c.progettoId===p.id&&old&&c.desc)c.desc=String(c.desc).split(' · '+p.cliente).join(' · '+to.nome)})});
 CLK.forEach(k=>(st[k]||[]).forEach(o=>{if(o.cliId!==from.id)return;o.cliId=to.id;if(k==='fat'&&o.stato==='fatta')return;o.cliente=to.nome;if(k==='prog')n++}));return n}
function cliRename(c,v){const u=snapshot();c.nome=v;const n=cliApply(c,c);return{u,n}}
function cliMerge(keep,lose){const u=snapshot();['piva','email','iva'].forEach(f=>{if(!keep[f]&&lose[f])keep[f]=lose[f]});keep.no=[...new Set((keep.no||[]).concat(lose.no||[]))].filter(x=>x!==keep.id&&x!==lose.id);if(!keep.no.length)delete keep.no;
 st.clienti.forEach(c=>{if((c.no||[]).includes(lose.id))c.no=[...new Set(c.no.map(x=>x===lose.id?keep.id:x))].filter(x=>x!==c.id)});
 cliApply(lose,keep);const ig=cliProg(keep.id).map(p=>p.igyId).filter(Boolean).sort()[0];if(ig)cliProg(keep.id).forEach(p=>{if(p.igyId)p.igyId=ig});
 st.clienti=st.clienti.filter(c=>c.id!==lose.id);return u}
/* Scheda cliente */
function cliFatTot(c,id){const mine=f=>f.cliId===id||cNorm(f.cliente)===cNorm(c.nome),
 /* IGY: i periodi senza fattura nell'app (es. importati) contano come fatturati e incassati fuori app */
 XF=[];st.prog.filter(p=>p.bu==='IGY'&&mine(p)).forEach(p=>{const H=p.storico||[];for(let i=0;i<=curPer(p);i++){if(st.fat.some(f=>f.progettoId===p.id&&(f.per||0)===i))continue;const r=H[i]||(i===curPer(p)?p:null);if(r&&num(r.importo))XF.push({importo:num(r.importo),ivaEsc:r.ivaEsc===true,rc:!!r.rc,incassata:true,fuori:1})}}),
 F=st.fat.filter(f=>f.stato==='fatta'&&mine(f)).concat(XF),D=st.fat.filter(f=>(f.stato==='dafare'||f.stato==='contab')&&mine(f)),R=v=>Math.round(v*100)/100,tot=R(F.reduce((a,f)=>a+num(f.importo),0)),inc=R(F.filter(f=>f.incassata).reduce((a,f)=>a+num(f.importo),0)),da=R(tot-inc),de=R(D.reduce((x,f)=>x+num(f.importo),0));
 const VL=f=>f.rc?'Reverse charge':f.ivaEsc?'IVA esclusa':'+IVA',VR=L=>{const g={};L.forEach(f=>{const k=VL(f);g[k]=R((g[k]||0)+num(f.importo))});const k=Object.keys(g);return !k.length?'':k.length===1?k[0]:k.map(x=>eur(g[x])+' '+x).join(' · ')};
 const T=(l,v,cl,L)=>'<div class="clt"><span>'+l+'</span><b'+(cl?' class="'+cl+'"':'')+'>'+eur(v)+'</b><i>'+VR(L)+'</i></div>';
 return '<div class="sec"><h3>Fatture e incassi</h3>'+(F.length||D.length?'<div class="cltot">'+T('Fatturato',tot,'',F)+T('Incassato',inc,inc>0?'cg':'',F.filter(f=>f.incassata))+T('Da incassare',da,da>0?'cr':'',F.filter(f=>!f.incassata))+T('Da emettere',de,'',D)+'</div>'+(XF.length?'<p class="note" style="margin:8px 0 0">Comprende '+XF.length+(XF.length===1?' periodo IGY importato':' periodi IGY importati')+' ('+eur(R(XF.reduce((a,f)=>a+f.importo,0)))+').</p>':''):'<p class="note" style="margin:0">Nessuna fattura emessa.</p>')+'</div>'}
function openCli(id){const c=cliBy(id);if(!c)return closeDrawer(true);if(!dState||dState.k!=='cli'||dState.id!==id)dUndo=null;dState={k:'cli',id};
 $('dTitle').textContent='Dettagli cliente';$('drawer').setAttribute('aria-label','Cliente '+c.nome);$('dClose').hidden=false;
 const fs=st.fat.filter(f=>!f.progettoId&&(f.cliId===id||cNorm(f.cliente)===cNorm(c.nome))).sort((a,b)=>String(b.emessa||b.data||'').localeCompare(String(a.emessa||a.data||''))),pv=(st.prev||[]).filter(o=>(o.cliId===id||cNorm(o.cliente)===cNorm(c.nome))&&!st.prog.some(p=>p.preventivoId===o.id)).sort((a,b)=>String(b.data||'').localeCompare(String(a.data||''))),ps=cliProg(id).sort((a,b)=>(isConc(a)-isConc(b))||String(b.creato||'').localeCompare(String(a.creato||''))),sm=cliPairs().filter(p=>p.includes(c)).map(p=>p[0]===c?p[1]:p[0]);
 const F=(l,x,w)=>'<div class="fld'+(w?' w':'')+'"><label>'+l+'</label>'+x+'</div>';
 $('dBody').innerHTML='<div class="sec"><div class="form">'+F('Cliente','<input id="cl_nome" value="'+esc(c.nome)+'" aria-required="true">',1)+F('P.IVA o codice fiscale','<input id="cl_piva" autocomplete="off" autocapitalize="characters" spellcheck="false" value="'+esc(c.piva||'')+'">')+F('Email','<input id="cl_email" type="email" autocomplete="off" value="'+esc(c.email||'')+'">')+F('Regime IVA predefinito','<select id="cl_iva" data-noseg>'+CIVA.map(x=>'<option value="'+x[0]+'"'+((c.iva||'')===x[0]?' selected':'')+'>'+x[1]+'</option>').join('')+'</select>')+'</div></div>'+
  (sm.length?'<div class="sec"><h3>Nomi simili</h3>'+sm.map(x=>simRow(c,x,1)).join('')+'</div>':'')+
  '<div class="sec"><h3>Incarichi e preventivi</h3>'+(ps.length||fs.length||pv.length?'<table class="mini clinc">'+pv.map(o=>'<tr data-cliprev="'+o.id+'" tabindex="0"><td>'+buPill(cardBu('prev',o))+' '+esc(o.titolo||'Preventivo')+' <span class="note">· '+({lead:'Lead',bozza:'Preventivo in bozza',inviato:'Preventivo inviato',accettato:'Preventivo accettato',rifiutato:'Preventivo rifiutato'}[o.stato]||'Preventivo')+'</span></td><td class="n">'+(num(o.importo)?eur(num(o.importo))+VS(o):'')+'</td></tr>').join('')+ps.map(p=>'<tr data-cliprog="'+p.id+'" tabindex="0"><td>'+buPill(p.bu)+' '+(isConc(p)?'':'<span class="live bef" style="--lc:'+LC(p.bu)+'" title="Attivo" role="img" aria-label="Attivo"></span>')+esc(cardName(p))+(p.bu==='CNS'&&!String(cardName(p)).includes(pacRif(p))?' · '+esc(pacRif(p)):'')+'</td><td class="n">'+eur(num(p.importo))+VS(p)+'</td></tr>').join('')+fs.map(f=>'<tr data-clifat="'+f.id+'" tabindex="0"><td>'+buPill(f.bu)+' '+esc(f.desc||'Fattura')+' <span class="note">· '+(f.stato==='contab'?'Fattura contabilizzata':f.stato==='dafare'?'Fattura da emettere':f.incassata?'Fattura incassata':'Fattura emessa')+'</span></td><td class="n">'+eur(num(f.importo))+VS(f)+'</td></tr>').join('')+'</table>':'<p class="note" style="margin:0">Nessun incarico o preventivo.</p>')+'</div>'+cliFatTot(c,id);
 $('dFoot').innerHTML='<span style="flex:1"></span><button class="btn g" id="cl_undo"'+(dUndo?'':' hidden')+'>Annulla ultima modifica</button>';document.body.classList.add('open');
 const done=(u,msg)=>{save();dUndo=u;dSavedAt=Date.now();if(dState&&dState.k==='cli'&&dState.id===id)openCli(id);savedFlash();if(msg)toast(msg)};
 $('cl_nome').onchange=e=>{const v=e.target.value.trim().replace(/\s+/g,' ');if(v===c.nome){e.target.value=v;return}
  if(!v){e.target.value=c.nome;return toast('Per salvare compila: nome del cliente')}
  const x=cliFind(v);if(x&&x.id!==c.id){e.target.value=c.nome;return toast('Non salvato: «'+x.nome+'» esiste già',null,['Unisci',()=>mergeDialog(c.id,x.id)])}
  const r=cliRename(c,v);done(r.u,c.nome.toUpperCase()+' · Nome aggiornato su '+(r.n===1?'1 card':r.n+' card')+'. Le fatture emesse restano come sono')};
 [['cl_piva','piva'],['cl_email','email'],['cl_iva','iva']].forEach(([i,f])=>{$(i).onchange=e=>{const v=e.target.value.trim();if(v===(c[f]||''))return;const u=snapshot();c[f]=v;done(u)}});
 $('cl_undo').onclick=()=>{const u=dUndo;dUndo=null;if(u){u();save();openCli(id);toast('Ultima modifica annullata')}};
 $('dBody').querySelectorAll('[data-cliprog]').forEach(t=>{const go=()=>openDrawer('prog',t.dataset.cliprog);t.onclick=go;t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}}});
 $('dBody').querySelectorAll('[data-cliprev]').forEach(t=>{const go=()=>openDrawer('prev',t.dataset.cliprev);t.onclick=go;t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}}});
 $('dBody').querySelectorAll('[data-clifat]').forEach(t=>{const go=()=>{ui.fatOpen=true;try{openDrawer('fat',t.dataset.clifat)}finally{ui.fatOpen=false}};t.onclick=go;t.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}}});
}
const simRow=(a,b,one)=>'<div class="simrow"><span class="simn">'+(one?'':'<b>'+esc(a.nome)+'</b> <span class="note">('+nInc(cliProg(a.id).length).toLowerCase()+')</span> e ')+'<b>'+esc(b.nome)+'</b> <span class="note">('+nInc(cliProg(b.id).length).toLowerCase()+')</span></span><button type="button" class="btn g sm" data-simno="'+a.id+':'+b.id+'">Sono diversi</button><button type="button" class="btn s sm" data-simyes="'+a.id+':'+b.id+'">Unisci</button></div>';
/* Unione: Andrea sceglie il nome da tenere */
function mergeDialog(ia,ib){const A=cliBy(ia),B=cliBy(ib);if(!A||!B)return;let keep=cliProg(ib).length>cliProg(ia).length?ib:ia;const bothP=A.piva&&B.piva&&A.piva!==B.piva,cns=x=>cliProg(x).some(p=>p.bu==='CNS');
 dState={k:'climerge'};$('dTitle').textContent='Unisci clienti';$('drawer').setAttribute('aria-label','Unisci clienti');$('dClose').hidden=true;
 $('dBody').innerHTML='<div class="sec"><p style="margin:0 0 10px"><b>Quale nome vuoi tenere?</b></p><div class="labs" role="group" aria-label="Nome da tenere">'+[A,B].map(c=>'<button type="button" class="pill" data-keep="'+c.id+'">'+esc(c.nome)+'</button>').join('')+'</div><p class="note" style="margin:12px 0 0">Card, preventivi e fatture non ancora emesse passano al nome scelto. Le fatture già emesse restano come sono.'+(bothP?' Le due schede hanno P.IVA diverse: resta quella del nome scelto.':'')+(cns(ia)&&cns(ib)?' I RIF dei pacchetti CNS non cambiano.':'')+'</p></div>';
 $('dFoot').innerHTML='<button class="btn p" id="mg_ok">Unisci</button><span style="flex:1"></span><button class="btn g" id="mg_x">Annulla</button>';document.body.classList.add('open');
 const bs=[...$('dBody').querySelectorAll('[data-keep]')],draw=()=>bs.forEach(b=>{const on=b.dataset.keep===keep;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))});bs.forEach(b=>b.onclick=()=>{keep=b.dataset.keep;draw()});draw();
 $('mg_x').onclick=()=>closeDrawer(true);$('mg_ok').onclick=()=>{const k=cliBy(keep),l=cliBy(keep===ia?ib:ia);if(!k||!l)return closeDrawer(true);const ln=l.nome,u=cliMerge(k,l);save();closeDrawer(true);toast(k.nome.toUpperCase()+' · Unito con «'+ln+'»',u)}}
document.addEventListener('click',e=>{if(!e.target.closest)return;const n=e.target.closest('[data-simno]'),y=e.target.closest('[data-simyes]');if(y){const [a,b]=y.dataset.simyes.split(':');return mergeDialog(a,b)}
 if(n){const [a,b]=n.dataset.simno.split(':'),A=cliBy(a),B=cliBy(b);if(!A||!B)return;const u=snapshot();A.no=[...new Set((A.no||[]).concat(b))];save();if(dState&&dState.k==='cli')openCli(dState.id);else render();toast('Segnati come clienti diversi',u)}});
/* Nuove card: il regime IVA del cliente precompila gli interruttori, che restano modificabili */
function cliVat(el){if(!el||el._vt)return;const pre=el.id==='ac_cli'?'ac':el.id==='f_cliente'?'f':'';if(!pre)return;const c=cliFind(el.value),v=c&&c.iva||'';if(!v&&!el._va)return;const a=$(pre+'_ivaEsc'),b=$(pre+'_rc');if(!a||!b)return;a.checked=v==='esc';b.checked=v==='rc';el._va=!!v}
['input','change'].forEach(t=>document.addEventListener(t,e=>{const x=e.target;if(!x||!x.closest)return;if(x.id==='ac_cli'||x.id==='f_cliente')cliVat(x);else if(e.isTrusted&&x.type==='checkbox'&&x.closest('#dBody .vat')){const c=$('ac_cli')||$('f_cliente');if(c)c._vt=1}}));
/* Elenco clienti: il nome apre la scheda, il + i progetti */
document.addEventListener('click',e=>{const k=e.target.closest&&e.target.closest('[data-clik]');if(k)return openCli(k.dataset.clik);const t=e.target.closest&&e.target.closest('[data-clitog]');if(!t)return;const c=t.dataset.clitog;ui.cliOpen=ui.cliOpen||{};ui.cliOpen[c]=!ui.cliOpen[c];render()});
function vClienti(){
 const rows=[],q=(ui.q.cli||'').toLowerCase();st.prog.filter(p=>match(p,'cli')).forEach(p=>{const cli=p.cliId||'';/* IGY e HST: l'ultima riga dello storico è il periodo in corso, già contato sotto */(['IGY','HST'].includes(p.bu)?(p.storico||[]).slice(0,-1):(p.storico||[])).forEach(x=>rows.push({cli,p,d:x.desc||x.servizio||cardName(p),rif:x.rif,imp:num(x.importo),v:{ivaEsc:x.ivaEsc,rc:x.rc},data:x.data||'',att:false}));rows.push({cli,p,d:cardName(p),rif:p.bu==='CNS'?pacRif(p):'',imp:num(p.importo),v:p,data:p.rifData||p.attivazione||p.inizio||p.creato||'',att:!isConc(p)})});
 const has=new Set(st.prog.map(p=>p.cliId)),vuoti=(st.clienti||[]).filter(c=>!has.has(c.id)&&(!q||c.nome.toLowerCase().includes(q)));
 let h='<div class="vh"><h1>Clienti</h1>'+searchBox('cli')+'</div>';
 const sim=q?[]:cliPairs();if(sim.length)h+='<div class="box simbox"><h3>Nomi simili</h3><p class="note" style="margin:0 0 8px">Potrebbero essere lo stesso cliente: decidi tu se unirli.</p>'+sim.map(x=>simRow(x[0],x[1])).join('')+'</div>';
 if(!rows.length&&!vuoti.length)return h+'<div class="box empty">Nessun cliente.</div>';
 const G={};rows.forEach(r=>(G[r.cli]=G[r.cli]||[]).push(r));const N=c=>(cliBy(c)||{}).nome||'—';
 const nb=c=>cliBy(c)?'<button type="button" class="clik" data-clik="'+c+'">'+esc(N(c))+'</button>':'—';
 const op=ui.cliOpen=ui.cliOpen||{},row=(r,c)=>'<tr '+(cliBy(c)?'data-clik="'+c+'"':'data-open="prog:'+r.p.id+'"')+'><td>'+nb(c)+'</td><td>'+(r.att?'<span class="live bef" style="--lc:'+LC(r.p.bu)+'" title="Attivo" role="img" aria-label="Attivo"></span>':'')+esc(r.d)+(r.rif&&!String(r.d).includes(r.rif)?' · '+esc(r.rif):'')+'</td><td class="n">'+eur(r.imp)+VSL(r.v)+'</td></tr>';
 const body=Object.keys(G).sort((a,b)=>{const T=k=>G[k].reduce((x,r)=>x+r.imp,0);return T(b)-T(a)||N(a).localeCompare(N(b),'it',{sensitivity:'base'})}).map(c=>{const rs=G[c].sort((a,b)=>String(a.data).localeCompare(String(b.data)));if(rs.length===1)return row(rs[0],c);const tot={};rs.forEach(r=>{const k=vatTxt(r.v);tot[k]=tot[k]||{s:0,v:r.v};tot[k].s+=r.imp});const np=new Set(rs.map(r=>r.p.id)).size;
  return '<tr '+(cliBy(c)?'data-clik="'+c+'"':'')+'><td>'+nb(c)+'</td><td>'+(()=>{const ac={};rs.filter(r=>r.att).forEach(r=>ac[r.p.bu]=(ac[r.p.bu]||0)+r.imp);const k=Object.keys(ac).sort((x,y)=>ac[y]-ac[x])[0];return k?'<span class="live bef" style="--lc:'+LC(k)+'" title="Attivo" role="img" aria-label="Attivo"></span>':''})()+np+(np===1?' progetto':' progetti')+(rs.length>np?' · '+(rs.length-np)+(rs.length-np===1?' rinnovo':' rinnovi'):'')+'</td><td class="n">'+Object.values(tot).map(t=>eur(t.s)+VSL(t.v)).join('<br>')+'</td></tr>'}).join('')+
  vuoti.sort((a,b)=>a.nome.localeCompare(b.nome,'it',{sensitivity:'base'})).map(c=>'<tr data-clik="'+c.id+'"><td>'+nb(c.id)+'</td><td><span class="note">Nessun incarico</span></td><td class="n">—</td></tr>').join('');
 return h+'<div class="tw twfull"><table class="stack ftab">'+FCG([])+'<thead><tr><th>Cliente</th><th>Descrizione</th><th class="n">Importo</th></tr></thead><tbody>'+body+'</tbody></table></div>';
}
function vConclusi(){
 const CF=[['tutti','Tutti'],['UX','UX'],['CNS','CNS'],['HST','HST'],['IGY','IGY']],ck=CF.some(x=>x[0]===ui.filter.conc)?ui.filter.conc:'tutti';
 const rows=st.prog.filter(p=>isConc(p)&&(ck==='tutti'||p.bu===ck)&&match(p,'conc')).sort(byImp);
 let h='<div class="vh"><h1>Progetti conclusi</h1>'+seg('conc',CF,ck)+'<span class="sp"></span>'+searchBox('conc')+'</div>';
 if(!rows.length)return h+'<div class="box empty">Nessun progetto concluso.</div>';
 return h+'<div class="tw"><table class="stack"><thead><tr><th>Cliente</th><th>Descrizione servizio</th><th class="n">Importo</th><th>Data pagamento</th></tr></thead><tbody>'+rows.map(p=>'<tr data-open="prog:'+p.id+'"><td>'+esc(p.cliente)+' '+cBadge(p,1)+'</td><td>'+esc(cardName(p))+'</td><td class="n">'+eur(p.importo)+VSL(p)+'</td><td>'+fd(p.pagato)+'</td></tr>').join('')+'</tbody></table></div>';
}

/* ---------- Progetti ---------- */
const isConc=p=>p.col==='conclusi'||!!(p.endStart||p.offStart);
const PFILT={
 UX:[['tutti','Tutti',()=>true],['corso','In corso',p=>p.col==='doing'],['bloccati','Bloccati',p=>p.col==='standby'],['conclusi','Conclusi',p=>isConc(p)]],
 CNS:[['tutti','Tutti',()=>true],['attivi','Attivi',p=>!isConc(p)],['conclusi','Conclusi',p=>isConc(p)]],
 HST:[['tutti','Tutti',()=>true],['attivi','Attivi',p=>!isConc(p)],['scadenza','In scadenza',p=>!isConc(p)&&p.deadline&&p.deadline<=addDays(today(),30)],['disattivati','Disattivati',p=>isConc(p)]],
 IGY:[['tutti','Tutti',()=>true],['fissi','Fissi',p=>!isConc(p)&&(p.igyTipo||'fisso')==='fisso'],['occasionali','Occasionali',p=>!isConc(p)&&p.igyTipo==='occasionale'],['scadenza','In scadenza',p=>!isConc(p)&&p.deadline&&p.deadline<=addDays(today(),7)],['conclusi','Conclusi',p=>isConc(p)]]
};
const GI={todoist:'<svg class="gi" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="3.2" fill="#e44332"/><path d="M4 5.6l1.6 1 2.4-1.4L12 3.4M4 8.6l1.6 1 2.4-1.4L12 6.4M4 11.6l1.6 1 2.4-1.4L12 9.4" fill="none" stroke="#fff" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',tt:'<svg class="gi" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#0b3d6b"/><path d="M8 4.2V8l2.6 1.6" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',sheet:'<svg class="gi" viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="1" width="11" height="14" rx="1.8" fill="#188038"/><path d="M5 6h6M5 9h6M5 12h6M8 5v8" stroke="#fff" stroke-width="1.1"/></svg>',doc:'<svg class="gi" viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="1" width="11" height="14" rx="1.8" fill="#2a6fdb"/><path d="M5 5.5h6M5 8h6M5 10.5h4" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/></svg>',chrome:'<svg class="gi" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#db4437"/><path d="M8 8L14.06 11.5A7 7 0 011.94 11.5z" fill="#0f9d58"/><path d="M8 8L1.94 11.5A7 7 0 011.94 4.5z" fill="#f4b400"/><circle cx="8" cy="8" r="3.3" fill="#fff"/><circle cx="8" cy="8" r="2.4" fill="#4285f4"/></svg>',trello:'<svg class="gi" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="2.8" fill="#0079bf"/><rect x="3.4" y="3.4" width="3.8" height="8.6" rx=".9" fill="#fff"/><rect x="8.8" y="3.4" width="3.8" height="5.4" rx=".9" fill="#fff"/></svg>',fic:'<svg class="gi" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="14" height="14" rx="3.2" fill="#0d86c9"/><path d="M10.6 5.2a3.4 3.4 0 100 5.6M4.2 7.2h4.6M4.2 9h4.6" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></svg>',mail:'<svg class="gi" viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="3" width="14" height="10" rx="1.8" fill="#ea4335"/><path d="M2.2 4.4L8 8.8l5.8-4.4" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',folder:'<svg class="gi" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 4a1.5 1.5 0 011.5-1.5h3.2l1.5 1.6H13A1.5 1.5 0 0114.5 5.6v6.9A1.5 1.5 0 0113 14H3a1.5 1.5 0 01-1.5-1.5z" fill="#5b5b4c"/></svg>'};
GI.pdf='<svg class="gi" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.2h5.8l3.4 3.4v8.9a1.3 1.3 0 01-1.3 1.3H4a1.3 1.3 0 01-1.3-1.3V2.5A1.3 1.3 0 014 1.2z" fill="#f4f4ea" stroke="#5b5b4c" stroke-width="1.1"/><path d="M9.8 1.2v3.4h3.4" fill="none" stroke="#5b5b4c" stroke-width="1.1"/><text x="7.9" y="11.6" text-anchor="middle" font-family="Arial" font-weight="700" font-size="4.3" fill="#5b5b4c">PDF</text></svg>';
const YEAR=new Date().getFullYear();
const DIRS={prev:'Cartella preventivi',job:'Cartella JOB (PDF firmati)',cns:'Cartella pacchetti CNS'};
const dirId=k=>((st.set.dirs||{})[YEAR]||{})[k]||'';
const dirBtn=k=>{const id=dirId(k);return id?'<a class="u ua" target="_blank" rel="noopener" href="https://drive.google.com/drive/folders/'+encodeURIComponent(id)+'" title="Apri '+DIRS[k]+' '+YEAR+'" aria-label="Apri '+DIRS[k]+' '+YEAR+'">'+ico('cartella',22)+'</a>':'<span class="u uoff" title="Imposta la '+DIRS[k].toLowerCase()+' '+YEAR+' in Impostazioni">'+ico('cartella',22)+'</span>'};
const lw=(input,k)=>'<div class="ig igl">'+input+dirBtn(k)+'</div>';
const inpL=(l,f,v,k,cl)=>fld(l,lw('<input data-o="'+f+'" value="'+esc(v==null?'':v)+'">',k),cl==null?'w':cl);
const vatRow=(o,pre)=>{const iv=o?o.ivaEsc===true:false,rc=o?!!o.rc:false,a=(f,id)=>pre?'id="'+pre+'_'+f+'"':'data-o="'+f+'"';return '<div class="vat"><label><span class="sw sm"><input type="checkbox" '+a('ivaEsc')+(iv?' checked':'')+'><i></i></span>IVA esclusa</label><label><span class="sw sm"><input type="checkbox" '+a('rc')+(rc?' checked':'')+'><i></i></span>Reverse charge</label></div>'};
const vatTxt=o=>o&&o.rc?'(Reverse charge)':o&&o.ivaEsc?'(IVA esclusa)':'+IVA';
const VS=o=>' <span class="vsfx">'+vatTxt(o)+'</span>';const VSL=o=>o&&o.ivaEsc&&!o.rc?'':VS(o);
const vatGet=pre=>({ivaEsc:$(pre+'_ivaEsc')?$(pre+'_ivaEsc').checked:false,rc:$(pre+'_rc')?$(pre+'_rc').checked:false});
const gl=(t,l)=>'<span class="glab">'+GI[t]+l+'</span>';
const BUC={UX:'#34495e',CNS:'#1abc9c',HST:'#3498db',IGY:'#f1c40f',RNT:'#a3452c',MY:'#e67e22'};const LC=b=>b==='IGY'?'#d4ac0d':BUC[b];
const buPill=b=>b&&BUC[b]?'<span class="bup" style="color:'+BUC[b]+'">'+b+'</span>':'';
const PTITLE={UX:'Progetti UX',CNS:'Pacchetti CNS',HST:'Servizi HST',IGY:'Prenotazioni IGY'};
function vProg(bu){
 const fl=PFILT[bu],fk=fl.some(x=>x[0]===ui.filter['p'+bu])?ui.filter['p'+bu]:fl[0][0],pred=fl.find(x=>x[0]===fk)[2];
 const rows=st.prog.filter(p=>p.bu===bu&&pred(p)&&match(p,'p'+bu)).sort(bu==='IGY'?byDue:byImp);
 let h='<div class="vh"><h1>'+PTITLE[bu]+'</h1>'+seg('p'+bu,fl.map(x=>[x[0],x[1]]),fk)+'<span class="sp"></span>'+searchBox('p'+bu)+'</div>';
 const fab='<div class="fab"><button class="btn p" data-newprog="'+bu+'">'+ico('plus')+({UX:'Nuovo progetto UX',CNS:'Nuovo pacchetto CNS',HST:'Attivazione nuovo HST',IGY:'Nuova prenotazione IGY'})[bu]+'</button></div>';
 if(!st.prog.some(p=>p.bu===bu))return h+emptyDemo('Nessun elemento. Accetta un preventivo o creane uno.')+fab;
 if(!rows.length)return h+'<div class="box empty">Niente con questo filtro.</div>'+fab;
 const late=p=>!isConc(p)&&p.deadline&&p.deadline<today();
 const tbl=(rs,head,cells,cg)=>'<div class="tw" style="margin-bottom:16px"><table class="stack'+(cg?' ptab':'')+'">'+(cg||'')+'<thead><tr>'+head.map(x=>'<th'+(x[1]?' class="n"':'')+'>'+x[0]+'</th>').join('')+'</tr></thead><tbody>'+rs.map(p=>'<tr data-open="prog:'+p.id+'">'+cells(p)+'</tr>').join('')+'</tbody></table></div>';
 if(bu==='UX'){const hd=[['Cliente'],['Progetto']],cl=p=>'<td>'+esc(p.cliente)+' '+cBadge(p)+'</td><td>'+esc(p.titolo)+'</td>',cg='<colgroup><col class="c-cli"><col></colgroup>';if(fk!=='tutti')return h+tbl(rows,hd,cl,cg)+fab;return h+[['att','In corso',p=>!isConc(p)&&p.col!=='standby'],['blo','Bloccati',p=>!isConc(p)&&p.col==='standby'],['con','Conclusi',p=>isConc(p)]].map(([k2,t,fn])=>{const rs=rows.filter(fn);if(k2==='con'&&!rs.length)return '';return '<h3 class="igyh">'+(k2==='att'?'<span class="live" style="--lc:'+LC(bu)+'" aria-hidden="true"></span>':'')+t+' <span class="badge">'+rs.length+'</span></h3>'+(rs.length?tbl(rs,hd,cl,cg):'<p class="note">Nessuno.</p>')}).join('')+fab}
 if(bu==='CNS'){const hd=[['Cliente'],['RIF'],['Descrizione']],cl=p=>'<td><b>'+esc(p.cliente)+'</b> '+cBadge(p)+'</td><td>'+esc(pacRif(p))+'</td><td>'+esc(p.titolo)+'</td>';const cg='<colgroup><col class="c-cli"><col style="width:110px"><col></colgroup>';if(fk!=='tutti')return h+tbl(rows,hd,cl,cg)+fab;return h+[['att','Attivi',p=>!isConc(p)],['con','Conclusi',p=>isConc(p)]].map(([k2,t,fn])=>{const rs=rows.filter(fn);if(k2==='con'&&!rs.length)return '';return '<h3 class="igyh">'+(k2==='att'?'<span class="live" style="--lc:'+LC(bu)+'" aria-hidden="true"></span>':'')+t+' <span class="badge">'+rs.length+'</span></h3>'+(rs.length?tbl(rs,hd,cl,cg):'<p class="note">Nessuno.</p>')}).join('')+fab}
 if(bu==='IGY'){cells=p=>'<td>'+esc(p.cliente)+' '+cBadge(p,1)+'</td><td>'+esc(p.titolo)+'</td><td class="'+(late(p)?'cost':'')+'"><span class="pernw">'+(igyStart(p)?fd(igyStart(p))+' → ':'')+fd(p.deadline)+'</span>'+(dueB(p)?'<div class="dueln">'+dueB(p)+'</div>':'')+'</td>',hd=[['Cliente'],['Servizio'],['Periodo in corso']];
  const cg='<colgroup><col class="c-cli"><col><col class="c-dt c-due c-per"></colgroup>';if(fk!=='tutti')return h+tbl(rows,hd,cells,cg)+fab;
  return h+['fisso','occasionale','conclusi'].map(t=>{const rs=rows.filter(p=>t==='conclusi'?isConc(p):!isConc(p)&&(p.igyTipo||'fisso')===t);if(t==='conclusi'&&!rs.length)return '';return '<h3 class="igyh">'+(t!=='conclusi'?'<span class="live" style="--lc:'+LC('IGY')+'" aria-hidden="true"></span>':'')+({fisso:'Coworker fissi',occasionale:'Coworker occasionali',conclusi:'Conclusi'})[t]+' <span class="badge">'+rs.length+'</span></h3>'+(rs.length?tbl(rs,hd,cells,cg):'<p class="note">Nessuno.</p>')}).join('')+fab}
 // HST: raggruppato per cliente
 const g={};rows.forEach(p=>{(g[p.cliente]=g[p.cliente]||[]).push(p)});
 const gt=k=>g[k].reduce((a,p)=>a+num(p.importo),0);const ks=Object.keys(g).sort((x,y)=>gt(y)-gt(x)||x.localeCompare(y));ui.open=ui.open||{};
 return h+'<div class="tw"><table class="stack"><thead><tr><th>Cliente</th><th>Servizi attivi</th><th>Scadenza</th></tr></thead><tbody>'+ks.map(c=>{const ps=g[c],d=minD(ps),lt=d&&d<today()&&ps.some(p=>!isConc(p));
  if(ps.length===1){const p=ps[0];return '<tr data-open="prog:'+p.id+'"><td>'+esc(c)+' '+cBadge(p)+'</td><td>'+esc(hstServ(p))+'</td><td class="'+(late(p)?'cost':'')+'">'+fd(p.deadline)+'</td></tr>'}
  const op=ui.open[c];return '<tr data-grp="'+esc(c)+'"><td>'+(op?'▾ ':'▸ ')+esc(c)+(ps.some(p=>!isContab(p))?' <span class="cb ko">Da contabilizzare</span>':'')+'</td><td>'+ps.length+' servizi</td><td class="'+(lt?'cost':'')+'">'+fd(d)+'</td></tr>'+(op?ps.map(p=>'<tr data-open="prog:'+p.id+'"><td></td><td>'+esc(hstServ(p))+' '+cBadge(p)+'</td><td class="'+(late(p)?'cost':'')+'">'+fd(p.deadline)+'</td></tr>').join(''):'')}).join('')+'</tbody></table></div>'+fab;
}
const pacRif=p=>'RIF'+String(p.rif||'01').padStart(2,'0');
const cardName=o=>{const t=String(o.titolo||o.desc||'');return o.bu==='CNS'&&o.tipo==='pac'&&!/RIF\s?\d/i.test(t)?(t+' '+pacRif(o)).trim():t};
const byImp=(a,b)=>num(b.importo)-num(a.importo)||String(a.cliente||a.fornitore||'').localeCompare(String(b.cliente||b.fornitore||''));
const byDue=(a,b)=>(a.deadline||'9999').localeCompare(b.deadline||'9999')||String(a.cliente).localeCompare(String(b.cliente));
const minD=ps=>ps.map(p=>p.deadline).filter(Boolean).sort()[0]||'';
const oreUsate=p=>p.oreSegnate!=null&&p.oreSegnate!==''?num(p.oreSegnate):(p.log||[]).reduce((a,l)=>a+num(l.ore),0);
const fmtH=n=>(Math.round(n*10)/10).toLocaleString('it-IT')+' h';

/* ---------- Fatture ---------- */
function vFat(stato){
 const rows=st.fat.filter(x=>stato==='fatta'?isEmessa(x):x.stato===stato).sort(byImp);
 const titles={contab:'Fatture contabilizzate',dafare:'Fatture da emettere',fatta:'Fatture emesse'};
 let h='<div class="vh"><h1>'+titles[stato]+'</h1></div>';
 const fab='<div class="fab"><button class="btn p" data-newfat="'+stato+'">'+ico('plus')+'Nuova fattura</button></div>';
 if(!rows.length)return h+'<div class="box empty">Nessuna fattura.</div>'+fab;
 const tot=rows.reduce((a,x)=>a+x.importo,0);
 if(stato==='fatta')return h+'<div class="tw"><table class="stack"><thead><tr><th>Cliente</th><th>Descrizione servizio</th><th class="n">Importo</th><th>Incasso</th><th>N°</th><th>Emessa il</th></tr></thead><tbody>'+rows.map(x=>'<tr data-open="fat:'+x.id+'"><td>'+buPill(x.bu)+' '+esc(x.cliente)+'</td><td>'+esc(x.desc)+'</td><td class="n">'+eur(x.importo)+VS(x)+'</td><td><label class="incsw"><span class="sw"><input type="checkbox" data-incf="'+x.id+'"'+(x.incassata?' checked':'')+' aria-label="Incassata: '+esc(x.cliente)+' '+esc(fatDesc(x))+'"><i></i></span><span class="'+(x.incassata?'incok':'incko')+'">'+(x.incassata?'Incassata':'Da incassare')+'</span></label></td><td>'+esc(x.numero||'')+'</td><td>'+fd(x.emessa)+'</td></tr>').join('')+'</tbody><tfoot><tr><td>Totale</td><td></td><td class="n rev">'+eur(tot)+'</td><td colspan="3"></td></tr></tfoot></table></div>';
 return h+'<div class="tw"><table class="stack"><thead><tr><th>Cliente</th><th>Descrizione servizio</th><th class="n">Importo</th></tr></thead><tbody>'+
  rows.map(x=>'<tr data-open="fat:'+x.id+'"><td>'+buPill(x.bu)+' '+esc(x.cliente)+'</td><td>'+esc(fatDesc(x))+(fatTipo(x))+'</td><td class="n">'+eur(x.importo)+VS(x)+'</td></tr>').join('')+
  '</tbody><tfoot><tr><td>Totale</td><td></td><td class="n rev">'+eur(tot)+'</td></tr></tfoot></table></div>'+fab;
}
/* ---------- Fatture: lista unica con 5 filtri ---------- */
const FATF=[['tutte','Tutte'],['contab','Contabilizzate'],['dafare','Da emettere'],['dainc','Da incassare'],['inc','Incassate'],['notule','Notule fornitori']];
const fOrd=f=>f.tipo==='tranche'?1+(f.tn||0)/100:({acconto:0,golive:1,saldo:3}[f.tipo]??2);
const TRORD=['Acconto','Secondo acconto','Terzo acconto','Quarto acconto','Quinto acconto','Sesto acconto','Settimo acconto','Ottavo acconto','Nono acconto','Decimo acconto'];
const trName=(i,n)=>i===n-1?'Saldo':(TRORD[i]||((i+1)+'° acconto'));
const TRW=[['conf','Alla conferma'],['cons','Alla consegna'],['data','Data fissa'],['gg','N giorni dalla consegna']];
function trRest(){const tb=$('ac_tr');if(!tb||!ui.tr)return;const imp=num(($('ac_imp')||{}).value),sum=ui.tr.slice(0,-1).reduce((a,t)=>a+num(t.imp),0),r=Math.round((imp-sum)*100)/100,e=tb.querySelector('.trrest');if(e){e.textContent=eur(r);e.classList.toggle('cost',r<=0)}}
function trRender(){const tb=$('ac_tr');if(!tb)return;tb.dataset.on=1;ui.tr=ui.tr&&ui.tr.length>1?ui.tr:[{imp:'',w:'conf',d:'',g:30},{imp:'',w:'cons',d:'',g:30}];const n=ui.tr.length;
 tb.innerHTML=ui.tr.map((t,i)=>'<div class="trrow'+(t.w==='data'||t.w==='gg'?' hx':'')+'"><span class="trn">'+trName(i,n)+'</span>'+(i<n-1?'<input class="trin" data-tri="'+i+'" inputmode="decimal" placeholder="€" aria-label="Importo '+trName(i,n)+'" value="'+esc(String(t.imp||''))+'">':'<span class="trrest" title="Resto: si calcola da solo"></span>')+'<select class="trsel fsel" data-trw="'+i+'" aria-label="Scadenza '+trName(i,n)+'">'+TRW.map(w=>'<option value="'+w[0]+'"'+(t.w===w[0]?' selected':'')+'>'+w[1]+'</option>').join('')+'</select>'+(t.w==='data'?'<input type="date" class="trin" data-trd="'+i+'" aria-label="Data '+trName(i,n)+'" value="'+esc(t.d||'')+'">':t.w==='gg'?'<span class="trggw"><input class="trin trgg" data-trg="'+i+'" inputmode="numeric" aria-label="Giorni dalla consegna" value="'+esc(String(t.g||''))+'"><span class="note">gg</span></span>':'<span></span>')+(i<n-1&&n>2?'<button type="button" class="trx" data-trx="'+i+'" aria-label="Togli '+trName(i,n)+'">×</button>':'<span></span>')+'</div>').join('')+'<button type="button" class="btn s sm" data-tradd>Aggiungi tranche</button>';
 trRest();
 tb.oninput=e=>{const x=e.target;if(x.dataset.tri!=null){ui.tr[+x.dataset.tri].imp=x.value;trRest()}if(x.dataset.trd!=null)ui.tr[+x.dataset.trd].d=x.value;if(x.dataset.trg!=null)ui.tr[+x.dataset.trg].g=x.value};
 tb.onchange=e=>{const x=e.target;if(x.dataset.trw!=null){ui.tr[+x.dataset.trw].w=x.value;trRender()}};
 tb.onclick=e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.trx!=null){ui.tr.splice(+x.dataset.trx,1);trRender()}else if(x.dataset.tradd!=null){ui.tr.splice(ui.tr.length-1,0,{imp:'',w:'cons',d:'',g:30});trRender()}}}
function fatGroups(rows){ // raggruppa per progetto (acconto + saldo insieme), ordina per importo totale del progetto
 const g=new Map();rows.forEach(x=>{const k=x.progettoId?'p:'+x.progettoId+':'+(x.per||0):'f:'+x.id;if(!g.has(k))g.set(k,[]);g.get(k).push(x)});
 const tot=(k,xs)=>{if(!k.startsWith('p:'))return xs.reduce((a,x)=>a+num(x.importo),0);const [,pid,pr]=k.split(':');return Math.round(st.fat.filter(f=>f.progettoId===pid&&String(f.per||0)===pr).reduce((a,f)=>a+num(f.importo),0)*100)/100};
 const G=[...g.entries()].map(([k,xs])=>({k,xs:xs.sort((a,b)=>fOrd(a)-fOrd(b)||(a.data||'').localeCompare(b.data||'')),t:tot(k,xs)})),ck=gr=>String(gr.xs[0].cliente||'').trim().toLowerCase(),CT={};G.forEach(gr=>{CT[ck(gr)]=Math.max(CT[ck(gr)]||0,gr.t)});
 return G.sort((a,b)=>CT[ck(b)]-CT[ck(a)]||ck(a).localeCompare(ck(b))||b.t-a.t);
}
const FCG=tr=>'<colgroup><col class="c-cli"><col><col class="c-imp">'+tr.map(w=>'<col style="width:'+w+'px">').join('')+'</colgroup>';
function fatTable(stato){
 const EM=stato==='dainc'||stato==='inc',rows=st.fat.filter(x=>(EM?isEmessa(x)&&!!x.incassata===(stato==='inc'):x.stato===stato)&&match(x,'fat'));
 if(!rows.length)return '<div class="box empty">Nessuna fattura.</div>';
 const tot=rows.reduce((a,x)=>a+num(x.importo),0);
 const tipo=fatTipo;
 if(EM){
  const ys={},YR=stato==='inc';rows.slice().sort((a,b)=>(a.emessa||'').localeCompare(b.emessa||'')||String(a.numero||'').localeCompare(String(b.numero||''),'it',{numeric:true})).forEach(x=>{const y=YR?(x.emessa||'').slice(0,4)||'Senza data':'';(ys[y]=ys[y]||[]).push(x)});
  return '<div class="tw twfull"><table class="stack ftab">'+FCG([130,60,120])+'<thead><tr><th>Cliente</th><th>Descrizione servizio</th><th class="n">Importo</th><th>Incasso</th><th>N°</th><th>Emessa il</th></tr></thead><tbody>'+
   Object.keys(ys).sort().map(y=>(YR?'<tr class="yrow"><td colspan="2"><b>'+y+'</b> <span class="note">· '+ys[y].length+(ys[y].length===1?' fattura':' fatture')+'</span></td><td class="n"><b>'+eur(ys[y].reduce((a,x)=>a+num(x.importo),0))+'</b></td><td colspan="3"></td></tr>':'')+
    ys[y].map(x=>'<tr data-fid="'+x.id+'" data-open="fat:'+x.id+'" tabindex="0"><td>'+buPill(x.bu)+' <b>'+esc(x.cliente)+'</b></td><td>'+esc(fatDesc(x))+tipo(x)+'</td><td class="n">'+eur(x.importo)+VSL(x)+'</td><td><label class="incsw"><span class="sw"><input type="checkbox" data-incf="'+x.id+'"'+(x.incassata?' checked':'')+' aria-label="Incassata: '+esc(x.cliente)+' '+esc(fatDesc(x))+'"><i></i></span><span class="'+(x.incassata?'incok':'incko')+'">'+(x.incassata?'Incassata':'Da incassare')+'</span></label></td><td>'+esc(x.numero||'')+'</td><td>'+fd(x.emessa)+'</td></tr>').join('')).join('')+
   '</tbody><tfoot><tr><td>Totale</td><td></td><td class="n rev">'+eur(tot)+'</td><td colspan="3"></td></tr></tfoot></table></div>';
 }
 return '<div class="tw twfull"><table class="stack ftab">'+FCG([180])+'<thead><tr><th>Cliente</th><th>Descrizione servizio</th><th class="n">Importo</th><th class="n">Note</th></tr></thead><tbody>'+
  fatGroups(rows).map(gr=>gr.xs.map((x,i)=>{const tp=gr.xs.length>1||gr.k.startsWith('p:')?eur(gr.t)+VSL(x):'';let nc=tp;{const p=x.progettoId&&find('prog',x.progettoId),pg=p&&p.bu==='CNS'&&(p.pagamento==='ant'||p.pagamento==='fine')?PAGO[p.pagamento]():'';nc=[pg?esc(pg):'',tp?'<span class="note">Totale progetto</span> '+tp:'',String(x.note||'').trim()?'<span class="fnote">'+esc(String(x.note).trim().replace(/\s*\n+\s*/g,' · '))+'</span>':''].filter(Boolean).join(' · ')}return '<tr data-open="fat:'+x.id+'"><td>'+buPill(x.bu)+' <b>'+esc(x.cliente)+'</b></td><td>'+esc(fatDesc(x))+tipo(x)+'</td><td class="n">'+eur(x.importo)+VSL(x)+'</td><td class="n fnc">'+nc+'</td></tr>'}).join('')).join('')+
  '</tbody><tfoot><tr><td>Totale</td><td></td><td class="n rev">'+eur(tot)+'</td><td></td></tr></tfoot></table></div>';
}
function notTable(){
 st.notule=st.notule||[];const qn=(ui.q.fat||'').toLowerCase(),rows=st.notule.filter(n=>!qn||JSON.stringify([n.fornitore,n.desc,n.metodo]).toLowerCase().includes(qn)).slice().sort(byImp);
 if(!rows.length)return '<div class="box empty">Nessuna notula registrata.</div>';
 const tot=rows.reduce((a,n)=>a+num(n.importo),0);
 return '<div class="tw twfull"><table class="stack ftab">'+FCG([90,90])+'<thead><tr><th>Fornitore</th><th>Descrizione</th><th class="n">Costo netto</th><th>Data pagamento</th><th>Metodo di pagamento</th></tr></thead><tbody>'+rows.map(n=>'<tr data-notula="'+n.id+'"><td>'+buPill(n.bu)+' <b>'+esc(n.fornitore)+'</b></td><td>'+esc(n.desc)+'</td><td class="n cost">'+ecost(n.importo)+'</td><td>'+fd(n.pagata)+'</td><td>'+esc(n.metodo||'')+'</td></tr>').join('')+'</tbody><tfoot><tr><td>Totale</td><td></td><td class="n cost">'+ecost(tot)+'</td><td colspan="2"></td></tr></tfoot></table></div>';
}
function vFatture(){
 if(ui.filter.fat==='fatta')ui.filter.fat='dainc';if(!FATF.some(x=>x[0]===ui.filter.fat))ui.filter.fat='tutte';
 const f=ui.filter.fat;
 const NOTE={contab:'Fatture già previste da progetti contabilizzati, non ancora da emettere.',dafare:'Fatture da emettere su FattureInCloud.',dainc:'Fatture emesse non ancora incassate, dalla più vecchia.',inc:'Fatture emesse e incassate, per data di emissione e divise per anno.',notule:'Pagamenti già fatti ai fornitori di cui aspetti la fattura.'};
 let h='<div class="vh"><h1>Fatture</h1>'+seg('fat',FATF,f)+'<span class="sp"></span>'+searchBox('fat')+'</div>';
 const sec=(k,t)=>'<h2 class="fsec">'+t+'</h2><p class="sub">'+NOTE[k]+'</p>'+(k==='notule'?notTable():fatTable(k));
 if(f==='tutte')h+=sec('contab','Contabilizzate')+sec('dafare','Da emettere')+sec('dainc','Da incassare')+sec('inc','Incassate')+sec('notule','Notule fornitori');
 else h+='<p class="sub">'+NOTE[f]+'</p>'+(f==='notule'?notTable():fatTable(f));
 h+='<div class="fab">'+(f==='notule'||f==='tutte'?'<button class="btn '+(f==='notule'?'p':'s')+'" data-newnotula>'+ico('plus')+'Nuova notula</button>':'')+(f!=='notule'?'<button class="btn p" data-newfat="'+(f==='contab'?'contab':'dafare')+'">'+ico('plus')+'Nuova fattura</button>':'')+'</div>';
 return h;
}
const fDate=x=>(x.stato==='fatta'?x.emessa:x.data)||'';

/* ---------- Analisi ---------- */
function period(){const t=new Date(),y=t.getFullYear(),m=t.getMonth();
 if(ui.period==='mese')return[iso(new Date(y,m,1)),iso(new Date(y,m+1,0)),'mese corrente'];
 if(ui.period==='trim'){const q=Math.floor(m/3)*3;return[iso(new Date(y,q,1)),iso(new Date(y,q+3,0)),'trimestre corrente']}
 return[y+'-01-01',y+'-12-31','anno '+y]}
const ANA_BU=[['UX','Progetti UX'],['RNT','Locazione'],['IGY','Coworking'],['HST','Hosting'],['CNS','Consulenze'],['PRNT','Stampe'],['MY','Altro']];
const ANA_IT={gennaio:1,febbraio:2,marzo:3,aprile:4,maggio:5,giugno:6,luglio:7,agosto:8,settembre:9,ottobre:10,novembre:11,dicembre:12};
function anaDate(v){if(v==null||v==='')return '';if(typeof v==='number'&&v>20000&&v<80000)return new Date(Math.round((v-25569)*864e5)).toISOString().slice(0,10);
 const t=String(v).trim();let m=t.match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return m[1]+'-'+m[2]+'-'+m[3];
 m=t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);if(m){const y=+m[3]<100?2000+ +m[3]:+m[3];return y+'-'+String(m[2]).padStart(2,'0')+'-'+String(m[1]).padStart(2,'0')}
 m=t.toLowerCase().match(/^(\d{1,2})\s+([a-zà]+)\s+(\d{4})/);if(m&&ANA_IT[m[2]])return m[3]+'-'+String(ANA_IT[m[2]]).padStart(2,'0')+'-'+String(m[1]).padStart(2,'0');return ''}
function anaAmt(v){if(typeof v==='number')return v;const t=String(v==null?'':v).replace(/[€\s]/g,'');if(!t)return 0;const n=parseFloat(t.indexOf(',')>=0?t.replace(/\./g,'').replace(',','.'):t);return isFinite(n)?n:0}
function anaParse(rows){const L=r=>r.map(c=>String(c==null?'':c).trim().toLowerCase());
 for(let i=0;i<Math.min(rows.length,15);i++){const h=L(rows[i]),ix=k=>h.findIndex(x=>x===k),cell=(r,k)=>k<0?'':r[k];
  if(h.includes('imponibile')&&(h.includes('centro ricavo')||h.includes('centro costo'))){const vend=h.includes('centro ricavo'),iD=ix('data'),iS=ix('prox scadenza'),iDoc=ix('documento'),iN=ix('numero'),iSal=ix('saldato'),iB=ix(vend?'centro ricavo':'centro costo'),iC=ix('cliente'),iCat=ix('categoria'),iF=ix('fornitore'),iDe=ix('descrizione'),iI=ix('imponibile'),iL=ix('lordo');
   const out=rows.slice(i+1).filter(r=>anaDate(cell(r,iD))).map(r=>vend?{d:anaDate(r[iD]),s:anaDate(cell(r,iS)),doc:String(cell(r,iDoc)||''),n:String(cell(r,iN)||''),sal:/^s/i.test(String(cell(r,iSal))),bu:String(cell(r,iB)||'').trim().toUpperCase(),cl:String(cell(r,iC)||''),imp:anaAmt(r[iI]),lor:anaAmt(cell(r,iL))}:{d:anaDate(r[iD]),bu:String(cell(r,iB)||'').trim().toUpperCase(),cat:String(cell(r,iCat)||''),f:String(cell(r,iF)||''),desc:String(cell(r,iDe)||''),imp:anaAmt(r[iI])});
   return{kind:vend?'V':'A',rows:out}}
  if(h.includes('entrate')&&h.includes('data')){const iE=ix('entrate'),iU=ix('uscite'),iD=ix('data'),bu=/hst/.test(h[0])?'HST':'IGY';const out=[];
   rows.slice(i+1).forEach(r=>{const d=anaDate(r[iD]);if(!d)return;const e=anaAmt(r[iE]),u=iU>=0?anaAmt(r[iU]):0;if(e)out.push({bu,k:'r',d,cl:String(r[0]||''),imp:Math.abs(e)});if(u)out.push({bu,k:'c',d,cl:String(r[0]||''),imp:Math.abs(u)})});
   return{kind:'D',bu,rows:out}}
  /* file integrativo: una riga per voce, tutte le BU insieme, entrate e uscite in due colonne */
  const iD=ix('data'),iN=h.findIndex(x=>/^(cliente|fornitore)/.test(x)),iE=h.findIndex(x=>/^(prezzo|entrat|ricav)/.test(x)),iU=h.findIndex(x=>/^(cost|uscit)/.test(x));
  if(iD>=0&&iN>=0&&(iE>=0||iU>=0)){const out=[];let iB=h.findIndex(x=>/^(bu|centro|settore|business unit)/.test(x));if(iB<0)iB=h.findIndex((x,j)=>!x&&j<iN);
   const iDe=ix('descrizione'),TX=v=>String(v==null?'':v).trim();
   rows.slice(i+1).forEach(r=>{const bu=TX(cell(r,iB)).toUpperCase(),cl=TX(r[iN]),d=anaDate(r[iD]),e=anaAmt(cell(r,iE)),u=anaAmt(cell(r,iU));if(!bu&&!cl||/^totale/i.test(cl)||!bu&&!d)return;const x={bu,d,cl,desc:TX(cell(r,iDe)),int:1};if(e)out.push({...x,k:'r',imp:e});if(u)out.push({...x,k:'c',imp:Math.abs(u)})});
   return{kind:'I',rows:out}}}
 return null}
const anaPct=(a,b)=>(Math.round(a/b*1000)/10+'').replace('.',',')+'%';
function anaFill(a){return a.map((x,i)=>Object.assign({id:String(i+1)},x))}
function anaYears(){const y=new Set();[...(st.anaV||[]),...(st.anaA||[]),...(st.anaD||[])].forEach(x=>{const n=+String(x.d||'').slice(0,4);if(n)y.add(n)});return[...y].sort((a,b)=>b-a)}
/* Voci del file integrativo che sembrano già su FattureInCloud: stessa BU, stesso importo, nome simile, date entro 31 giorni. Ogni fattura vale per una voce sola. */
function anaDup(V,A,D){const W=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean),STOP=/^(srl|srls|snc|sas|spa|studio|ditta|the|and|del|dei|della|delle|di|da|la|il|lo|le)$/,key=t=>W(t).filter(x=>x.length>2&&!STOP.test(x)),sim=(a,b)=>{const x=key(a),y=key(b);return x.length&&y.length?x.some(k=>y.includes(k)):!!W(a).length&&W(a).join(' ')===W(b).join(' ')},gg=(a,b)=>Math.abs(new Date(a)-new Date(b))/864e5,used=new Set(),out=[];
 D.forEach(x=>{if(!x.d)return;const c=(x.k==='r'?V:A).filter(y=>!used.has(y)&&y.bu===x.bu&&Math.abs(y.imp-x.imp)<.005&&gg(x.d,y.d)<=31&&sim(x.cl,x.k==='r'?y.cl:y.f)).sort((a,b)=>gg(x.d,a.d)-gg(x.d,b.d))[0];if(c){used.add(c);out.push([x,c])}});return out}
function vAnalisi(bu){
 const YS=anaYears(),Y=YS.includes(+ui.filter.anaY)?+ui.filter.anaY:YS[0]||new Date().getFullYear(),lab='Anno '+Y;
 const V=st.anaV||[],A=st.anaA||[],D=st.anaD||[],has=V.length||A.length||D.length;
 const head='<div class="vh"><h1>'+(bu?bu+' · '+BU[bu].n:'Analisi costi e ricavi')+'</h1>'+(YS.length?seg('anaY',YS.map(y=>[String(y),String(y)]),String(Y)):'')+'</div>';
 const last=a=>a.reduce((m,x)=>x.d>m?x.d:m,'');
 const nR=n=>n+(n===1?' riga':' righe'),src=(t,a,no)=>'<li><b>'+t+'</b><span>'+(a.length?nR(a.length)+(last(a)?' · fino al '+fd(last(a)):''):no)+'</span></li>',Di=D.filter(x=>x.int),Dr=D.filter(x=>!x.int);
 const out=D.filter(x=>!x.d),outL=out.map(x=>esc((x.bu?x.bu+' ':'')+x.cl)+' '+(x.k==='r'?eur(x.imp):ecost(x.imp))).join(', ');
 const up='<section class="box anaup"><div class="setb"><button class="btn p" data-act="anaup">'+ico('download')+'Carica file</button><span class="note">'+(st.set.anaData?'Aggiornato il '+fd(st.set.anaData)+'. ':'')+'File .xls o .xlsx, anche più insieme: l\'app li riconosce da sola e ognuno sostituisce il precedente dello stesso tipo.</span></div><ul class="anasrc">'+src('Vendite FattureInCloud',V,'non caricate')+src('Acquisti FattureInCloud',A,'non caricati')+(Dr.length?src('Registri '+[...new Set(Dr.map(x=>x.bu))].join(', '),Dr):'')+src('File integrativo',Di,'non caricato')+'</ul><details class="anahelp"><summary>Come deve essere il file integrativo</summary><p>Un foglio con una riga per voce e queste colonne: BU (anche senza titolo, prima del nome), Cliente o Fornitore, Descrizione, Prezzo (iva esclusa), Costi (netti), Data. Entrate e uscite di tutte le BU stanno insieme e si sommano ai file di FattureInCloud: metti solo ciò che lì non c\'è, altrimenti conta due volte.</p></details>'+(out.length?'<p class="anaout"><b>'+nR(out.length)+' senza data, fuori dai conti:</b> '+outL+'.</p>':'')+'</section>';
 if(!has)return head+up+'<div class="box empty"><p><b>'+lab+'</b></p><p>Carica i file per vedere ricavi e costi.</p></div>';
 const ms=[1,2,3,4,5,6,7,8,9,10,11,12];
 const inP=d=>d&&+d.slice(0,4)===Y;
 const xBU=[...new Set([...V,...A,...D].map(x=>x.bu).filter(b=>b&&!ANA_BU.some(y=>y[0]===b)))].sort().map(b=>[b,'Altro']),keys=[...ANA_BU,...xBU].map(x=>x[0]),bk=b=>keys.includes(b)?b:'—';
 /* due fonti: FattureInCloud (vendite, acquisti) e non contabilizzati (file integrativo); il totale le somma */
 const calc=l=>{const T={},M={};[...keys,'—'].forEach(b=>T[b]={r:0,c:0});ms.forEach(m=>M[m]={r:0,c:0});l.forEach(([b,k,d,v])=>{if(!inP(d))return;T[bk(b)][k]+=v;M[+d.slice(5,7)][k]+=v});const S=k=>Object.values(T).reduce((s,x)=>s+x[k],0);return{T,M,r:S('r'),c:S('c')}};
 const lF=[...V.map(x=>[x.bu,'r',x.d,x.imp]),...A.map(x=>[x.bu,'c',x.d,x.imp])],lN=D.map(x=>[x.bu,x.k==='r'?'r':'c',x.d,x.imp]);
 const S={tot:{n:'Totale',...calc([...lF,...lN]),okR:1,okC:1},fic:{n:'FattureInCloud',...calc(lF),okR:V.length,okC:A.length},non:{n:'Non contabilizzati',...calc(lN),okR:D.length,okC:D.length}};
 const f=S[ui.filter.anaF]?ui.filter.anaF:'tot',X=S[f],{T,M}=X,R=S.tot.r,C=S.tot.c,NC='<span class="anano">Non caricato</span>';
 const part=(k,ok,fm)=>'<dl class="anapart">'+['fic','non'].map(q=>'<div><dt>'+S[q].n+'</dt><dd>'+(S[q][ok]?fm(S[q][k]):NC)+'</dd></div>').join('')+'</dl>';
 let h=head+up+'<div class="kpis"><div class="kpi"><div class="l">Ricavi</div><div class="v rev">'+eur(R)+'</div>'+part('r','okR',eur)+'</div><div class="kpi"><div class="l">Costi</div><div class="v cost">'+ecost(C)+'</div>'+part('c','okC',ecost)+'</div><div class="kpi"><div class="l">Margine</div><div class="v" style="font-weight:800">'+eur(R-C)+'</div>'+(R?'<div class="f">'+anaPct(R-C,R)+' dei ricavi</div>':'')+'</div></div>';
 const dup=anaDup(V,A,D.filter(x=>inP(x.d)));
 if(dup.length)h+='<details class="box anadup"><summary>'+ico('avviso',16)+'<b>'+(dup.length===1?'1 possibile doppione':dup.length+' possibili doppioni')+'</b><span>Sembrano sia nel file integrativo sia su FattureInCloud: se è così, contano due volte.</span></summary><ul>'+dup.map(([x,y])=>'<li>'+(buPill(x.bu)||esc(x.bu))+' <b>'+esc(x.cl)+'</b> '+(x.k==='r'?eur(x.imp):ecost(x.imp))+'<span>'+(x.desc?esc(x.desc)+' · ':'')+'nel file il '+fd(x.d)+' · su FattureInCloud il '+fd(y.d)+', '+esc((x.k==='r'?y.cl:y.f)+(y.n?' n. '+y.n:''))+'</span></li>').join('')+'</ul><p>Se è la stessa voce, toglila dal foglio e ricaricalo. L\'app non toglie niente dai conti.</p></details>';
 h+='<div class="anaseg">'+seg('anaF',['tot','fic','non'].map(q=>[q,S[q].n]),f)+'</div>';
 if(!X.okR&&!X.okC)h+='<div class="box empty" style="margin-bottom:14px"><p><b>'+X.n+'</b></p><p>Non caricato.</p></div>';
 else{const full=f==='tot',rows=[...ANA_BU,...xBU,['—','Senza centro']].filter(x=>T[x[0]].r||T[x[0]].c),vR=v=>X.okR?eur(v):'—',vC=v=>X.okC?ecost(v):'—';
 h+='<div class="tw" style="margin-bottom:14px"><table class="stack"><thead><tr><th>Settore</th><th class="n">Ricavi</th><th class="n">Costi</th>'+(full?'<th class="n">Margine €</th><th class="n">Margine %</th>':'')+'</tr></thead><tbody>'+(rows.map(x=>{const t=T[x[0]],mg=t.r-t.c;return '<tr style="cursor:default"><td>'+(x[0]==='—'?'':(buPill(x[0])||'<span class="bup">'+esc(x[0])+'</span>')+' ')+esc(x[1])+'</td><td class="n rev">'+vR(t.r)+'</td><td class="n cost">'+vC(t.c)+'</td>'+(full?'<td class="n">'+eur(mg)+'</td><td class="n">'+(t.r?anaPct(mg,t.r):'—')+'</td>':'')+'</tr>'}).join('')||'<tr style="cursor:default"><td colspan="'+(full?5:3)+'">Nessuna voce nel '+Y+'.</td></tr>')+'</tbody><tfoot><tr><td>'+(full?'Totale':'Totale '+X.n)+'</td><td class="n rev">'+(X.okR?eur(X.r):NC)+'</td><td class="n cost">'+(X.okC?ecost(X.c):NC)+'</td>'+(full?'<td class="n">'+eur(R-C)+'</td><td class="n">'+(R?anaPct(R-C,R):'—')+'</td>':'')+'</tr></tfoot></table></div>';
 const mx=Math.max(1,...ms.map(m=>Math.max(M[m].r,M[m].c)));
 h+='<div class="box" style="margin-bottom:14px"><h3>Andamento mensile'+(full?'':' · '+X.n)+'</h3><div class="months" style="grid-template-columns:repeat('+ms.length+',minmax(0,1fr))">'+ms.map(m=>'<div class="mcol" title="'+MESI3[m-1]+': ricavi '+eur(M[m].r)+' · costi '+ecost(M[m].c)+'"><div class="r" style="height:'+Math.round(M[m].r/mx*130)+'px"></div><div class="c" style="height:'+Math.round(M[m].c/mx*130)+'px"></div><span>'+MESI3[m-1]+'</span></div>').join('')+'</div></div>'}
 const t0=today(),sc=V.filter(x=>!x.sal&&x.s&&x.s<t0).sort((a,b)=>a.s<b.s?-1:1);
 if(sc.length){const days=s=>Math.round((new Date(t0)-new Date(s))/864e5),tot=sc.reduce((s,x)=>s+x.lor,0);
  h+='<h3 class="fsec">Fatture scadute</h3><div class="tw"><table class="stack"><thead><tr><th>Cliente</th><th>Fattura</th><th>Scadenza</th><th class="n">Giorni</th><th class="n">Importo</th></tr></thead><tbody>'+sc.map(x=>'<tr style="cursor:default"><td>'+esc(x.cl)+'</td><td>'+esc(x.n)+'</td><td>'+fd(x.s)+'</td><td class="n cost">'+days(x.s)+'</td><td class="n">'+eur(x.lor)+'</td></tr>').join('')+'</tbody><tfoot><tr><td>Totale</td><td></td><td></td><td></td><td class="n">'+eur(tot)+'</td></tr></tfoot></table></div>'}
 return h
}
const kpi=(l,v,c,f)=>'<div class="kpi"><div class="l">'+l+'</div><div class="v '+c+'">'+v+'</div>'+(f?'<div class="f">'+f+'</div>':'')+'</div>';
function todoBox(){
 const t=today(),soon=addDays(t,7),items=[];
 st.prev.filter(overdue).forEach(p=>items.push([p.follow,'prev:'+p.id,'Follow-up preventivo · '+p.cliente,'cost']));
 st.fat.filter(x=>x.stato==='dafare').forEach(x=>items.push([x.data||t,'fat:'+x.id,'Emetti fattura · '+x.cliente+' · '+eur(x.importo),x.data&&x.data<t?'cost':'']));
 st.fat.filter(x=>x.stato==='contab'&&x.data&&x.data<=soon).forEach(x=>items.push([x.data,'fat:'+x.id,'Fattura in scadenza · '+x.cliente+' · '+x.tipo,'skyt']));
 st.prog.filter(p=>p.stato==='attivo'&&p.deadline&&p.deadline<=soon).forEach(p=>items.push([p.deadline,'prog:'+p.id,'Deadline '+p.bu+' · '+p.cliente+' · '+p.titolo,p.deadline<t?'cost':'']));
 items.sort((a,b)=>a[0].localeCompare(b[0]));
 return '<div class="box" style="margin-bottom:14px"><h3>Da fare oggi e nei prossimi 7 giorni</h3>'+(items.length?'<div class="todo">'+items.map(i=>'<a data-open="'+i[1]+'">'+esc(i[2])+'<span class="x '+i[3]+'">'+fd(i[0])+'</span></a>').join('')+'</div>':'<p class="note">Tutto in ordine.</p>')+'</div>';
}

/* ---------- Impostazioni ---------- */
/* Ogni scheda è fatta di sezioni .set: titolo e spiegazione a sinistra, comandi a destra; .setw = contenuto a tutta larghezza */
function vImp(){
 const s=st.set,tab=ui.impTab||'gen';
 const tabs=[['gen','Generali'],['dev','Dispositivi'],['link','Link'],['listino','Listino'],['prev','Preventivi'],['sop','SOP'],['UX','UX'],['CNS','CNS'],['HST','HST'],['IGY','IGY']];
 const box=setBox,btns=c=>'<div class="setb">'+c+'</div>',grid=(c,cl)=>'<div class="setg'+(cl?' '+cl:'')+'">'+c+'</div>';
 const lnkF=ks=>{const LS=s.links||{};return grid(ks.map(([k,l])=>'<div class="fld"><label for="lnk_'+k+'">'+esc(l)+'</label><input id="lnk_'+k+'" data-lnk="'+k+'" inputmode="url" autocomplete="off" value="'+esc(LS[k]||'')+'"></div>').join(''),'l')};
 const lnkBox=bu=>{const ks=LK.filter(([k])=>LKBU[k]===bu);return ks.length?box('Link esterni '+bu,lnkF(ks),'Salvati solo nei tuoi dati cifrati, non nel codice pubblicato.'):''};
 let h='<div class="vh"><h1>Impostazioni</h1>'+seg('imp',tabs,tab)+'</div><div class="sets">';
 if(tab==='link'){
  h+=box('Link esterni condivisi',lnkF(LK.filter(([k])=>!LKBU[k]))+btns('<button class="btn s" data-act="lnkimp">Importa link da file</button><input type="file" id="lnkFile" accept=".json,application/json" hidden>'),'Restano solo nei tuoi dati cifrati, non nel codice pubblicato. I passi delle SOP li richiamano con @nome (es. @trello).</p><p>I link di una sola BU sono nella sua scheda (UX, CNS, IGY); cartelle Drive e modelli sono in Preventivi.')}
 else if(tab==='gen'){
  h+=box('Calendario per Google',(s.icalOn?grid('<div class="fld"><label for="cal_url">Indirizzo del calendario</label><input id="cal_url" readonly value="'+esc(calUrl())+'"></div>','one'):'')+'<p class="setst" id="calNote">'+esc(calStatus())+'</p>'+btns(s.icalOn?'<button class="btn p" data-act="calcopy">Copia indirizzo</button><button class="btn s" data-act="calsync">Aggiorna ora</button><button class="btn d" data-act="caloff">Disattiva</button>':'<button class="btn p" data-act="calon">Attiva calendario</button>')+'<p class="setn">In Google Calendar: Altri calendari → + → Da URL, incolla l\'indirizzo. Google lo rilegge ogni qualche ora. Tieni l\'indirizzo per te: chi lo ha può leggere il calendario.</p>','Follow-up, consegne UX, rinnovi HST, fine abbonamenti IGY, acconti e saldi previsti: solo nomi e date, mai importi.');
  h+=box('Backup',btns('<button class="btn p" data-act="export">'+ico('download')+'Esporta backup</button><button class="btn s" data-act="import">Importa backup</button>'),'I dati sono cifrati su questo dispositivo e sincronizzati solo con i tuoi dispositivi autorizzati. Il backup esportato qui è in chiaro: conservalo in un posto sicuro.');
  h+=box('Storico IGY',btns('<button class="btn s" data-act="igyimp">Importa storico IGY</button>'),'Crea una prenotazione con tutti i periodi passati, partendo da un testo incollato.');
  h+=box('Svuota i dati',btns('<button class="btn d" data-act="wipecp">Svuota clienti e progetti</button><button class="btn d" data-act="reset">Svuota tutto</button>'),'Il primo pulsante toglie clienti, preventivi, progetti, fatture e notule; il secondo tutto, impostazioni comprese. Esporta prima un backup.');
 }else if(tab==='sop'){
  h+='<p class="setintro">Trascina i passi dalla maniglia per cambiarne l\'ordine (da tastiera: frecce su e giù); tocca il testo per modificarlo, nel formato Strumento | testo | link. Le card mostrano le SOP in questo stesso ordine.</p>'+vSopOrd();
 }else if(tab==='dev'){
  h+='<div id="devBox" class="sets"><section class="box set setw"><p class="setst">Caricamento dispositivi…</p></section></div>';setTimeout(devLoad,0);
 }else if(tab==='listino'){
  const L=st.listino||[];
  h+=box('Listino prodotti e servizi',btns('<button class="btn p" data-act="lstup">'+ico('download')+'Carica listino</button><span class="setst">'+L.length+(L.length===1?' voce':' voci')+(st.set.lstData?' · aggiornato il '+fd(st.set.lstData):'')+'</span>')+(igyNoLst().length?'<p class="setn">Non ancora nel listino: <b>'+igyNoLst().map(esc).join(', ')+'</b>. Aggiungili su FattureInCloud con lo stesso nome prima di ricaricare il listino; intanto valgono i prezzi in Impostazioni → IGY.</p>':'')+
   (L.length?'<div class="tw" style="max-height:60vh"><table class="stack"><thead><tr><th>BU</th><th>Codice</th><th>Nome</th><th class="n">Prezzo netto</th></tr></thead><tbody>'+L.slice().sort((a,b)=>(a.bu+a.cod).localeCompare(b.bu+b.cod)).map(x=>'<tr style="cursor:default"><td>'+(buPill(x.bu)||'<span class="bup">'+esc(x.bu)+'</span>')+'</td><td>'+esc(x.cod)+'</td><td title="'+esc(x.desc)+'">'+esc(x.nome)+'</td><td class="n">'+eur(x.prezzo)+'</td></tr>').join('')+'</tbody></table></div>':'<div class="empty">Nessun listino caricato.</div>'),'Esporta il listino da FattureInCloud (file .xls o .xlsx con BU, Codice, Nome, Descrizione, Prezzo netto) e caricalo qui: sostituisce quello attuale.',1);
 }else if(tab==='prev'){
  h+=box('Follow-up',grid(fld('Richiama dopo (giorni)','<input data-set="follow" inputmode="numeric" value="'+(s.follow||7)+'">')),'Dopo quanti giorni richiamare il cliente a cui hai inviato un preventivo.');
  h+=box('Cartelle Drive '+YEAR,grid(Object.keys(DIRS).map(k=>fld(gl('folder',DIRS[k]+' '+YEAR),'<input data-dir="'+k+'" value="'+esc(dirId(k)?'https://drive.google.com/drive/folders/'+dirId(k):'')+'">')).join(''),'l'),'A gennaio aggiorna i link con le cartelle del nuovo anno.');
  h+=box('Modelli di preventivo',(st.modelli.length?'<div class="mods">'+st.modelli.map((m,i)=>'<div class="mod" role="group" aria-label="Modello '+esc(m.nome)+'">'+fld('Nome','<input data-mf="nome" data-mi="'+i+'" value="'+esc(m.nome)+'">','mn')+fld('Categoria','<select data-mf="cat" data-mi="'+i+'">'+Object.keys(BU).map(k=>'<option '+(m.cat===k?'selected':'')+'>'+k+'</option>').join('')+'</select>','mc')+fld('Tipologia progetto','<select data-mf="tipo" data-mi="'+i+'">'+Object.keys(TIPI).map(k=>'<option value="'+k+'" '+(m.tipo===k?'selected':'')+'>'+TIPI[k].bu+' · '+TIPI[k].n+'</option>').join('')+'</select>','mt')+fld(gl('doc','Link template Google Docs'),lw('<input data-mf="doc" data-mi="'+i+'" value="'+esc(m.doc?'https://docs.google.com/document/d/'+m.doc+'/edit':'')+'">','prev'),'md')+(m.id==='vuoto'?'':'<button type="button" class="modx" data-delmod="'+i+'" aria-label="Elimina modello '+esc(m.nome)+'" title="Elimina modello">'+ico('x',18)+'</button>')+'</div>').join('')+'</div>':'<div class="empty">Nessun modello.</div>')+btns('<button class="btn s" data-act="addmod">'+ico('plus')+'Nuovo modello</button>'),'Sono le scelte che trovi in Nuovo preventivo. A gennaio aggiorna i link dei template.',1);
 }else if(tab==='UX'){
  h+=lnkBox('UX')+box('Regole UX',grid(fld('Costo orario (€/h)','<input data-set="tariffa" inputmode="decimal" value="'+fmtN2(s.tariffa)+'">')+fld('Acconto (%)','<input data-set="acconto" inputmode="decimal" value="'+s.acconto+'">')+fld('Deadline predefinita (settimane)','<input data-set="settimane" inputmode="numeric" value="'+s.settimane+'">')+fld('Follow-up referenza UX END (giorni)','<input data-set="endFollow" inputmode="numeric" value="'+(s.endFollow||30)+'">')),'Valori proposti nei nuovi progetti e nella chiusura.');
 }else if(tab==='CNS'){h+=lnkBox('CNS')+box('Taglie pacchetti','<div class="tw pact"><table data-m2="1"><thead><tr><th>Taglia</th><th>Ore (h)</th><th>Costo orario (€/h)</th><th class="n">Prezzo</th></tr></thead><tbody>'+pacT().map((t,i)=>{const n=t.altro?'Altro':fmtN2(t.ore)+' h';return '<tr style="cursor:default"><td><b>'+n+'</b></td><td><input data-pact="'+i+'" data-k="ore" inputmode="decimal" aria-label="Ore, taglia '+n+'" value="'+fmtN2(t.ore)+'"></td><td><input data-pact="'+i+'" data-k="rate" inputmode="decimal" aria-label="Costo orario, taglia '+n+'" value="'+fmtN2(t.rate)+'"></td><td class="n" data-pacp="'+i+'">'+eur(t.ore*t.rate)+'</td></tr>'}).join('')+'</tbody></table></div>','Il prezzo è ore × costo orario. Sono i valori proposti in Nuovo PAC h; “Altro” è la taglia personalizzata.')}
 else if(tab==='HST'){h+=box('Impostazioni HST','<p class="setst">Impostazioni da definire.</p>')}
 else{h+=lnkBox('IGY')+box('Servizi IGY fuori listino',grid(IGYFUORI.map(sv=>{const it=igyLst(sv);return fld(esc(sv)+' (€)',it?'<input disabled value="dal listino: '+eur(it.prezzo)+'">':'<input data-igyp="'+esc(sv)+'" inputmode="decimal" value="'+esc(String(((s.igyPrezzi||{})[sv])??''))+'">')}).join('')),'Prezzi usati finché il servizio non è nel listino di FattureInCloud; salvati solo nei tuoi dati cifrati. Free pass vale 0 €.')}
 return h+'</div>';
}
function setBox(t,c,note,wide){return '<section class="box set'+(wide?' setw':'')+'"><header class="seth"><h2>'+t+'</h2>'+(note?'<p>'+note+'</p>':'')+'</header><div class="setc">'+c+'</div></section>'}
const colSop=c=>(st.colSop&&st.colSop[c.k])||c.sop;

/* ---------- drawer ---------- */
let dState=null;
const fatStatus=f=>f.stato==='contab'?'Fattura contabilizzata':f.stato==='dafare'?'Fattura da emettere':f.incassata?'Fattura incassata':'Fattura da incassare';
function noteGrow(){$('dBody').querySelectorAll('textarea[data-o="note"]').forEach(t=>{const g=()=>{t.style.height='auto';t.style.height=Math.max(t.scrollHeight+2,64)+'px'};requestAnimationFrame(g);t.addEventListener('input',g)})}
function calMark(k,o){let f='',b='';
 if(k==='prev'&&(o.stato==='bozza'||o.stato==='inviato')&&!o.dueOk){f='follow';b=modCat(o)}
 else if(k==='prog'&&['UX','HST','IGY'].includes(o.bu)&&!isConc(o)){f='deadline';b=o.bu}
 else if(k==='fat'&&o.stato==='contab'&&['acconto','saldo','tranche'].includes(o.tipo)){f='data';b=o.bu}
 if(!f)return;const i=$('dBody').querySelector('[data-o="'+f+'"]'),fl=i&&i.closest('.fld'),lb=fl&&fl.querySelector(':scope>label');
 if(lb&&!lb.querySelector('.live')){const d=document.createElement('span');d.className='live';d.setAttribute('aria-hidden','true');if(b&&BU[b])d.style.setProperty('--lc',LC(b));lb.prepend(d);lb.title='Data visibile nel calendario'}}
function openDrawer(k,id,isNew){if(k==='cli')return openCli(id);if(id&&!isNew&&['prev','prog','fat'].includes(k))ui.lastCard=k+':'+id;
 if(document.body.classList.contains('open')&&dState&&(dState.k!==k||dState.id!==id)){if(hasUnsaved())flushAdds();dUndo=null}
 const o=isNew?ui.newObj:find(k==='prev'?'prev':k==='prog'?'prog':'fat',id);if(!o)return closeDrawer(true);
 dState={k,id,isNew};if(!dDirty)dSnap=isNew?null:JSON.stringify(o);
 let title,body='',foot='';
 if(k==='prev'){title='Preventivo '+(o.numero||'');body=dPrev(o);foot=fPrev(o)}
 else if(k==='prog'){title=isNew?'Nuovo progetto '+o.bu:o.cliente+' · '+o.titolo;body=dProg(o,isNew);foot=isNew?'':fProg(o);}
 else {title=isNew?'Nuova fattura':'Fattura · '+o.cliente;body=dFat(o);foot=isNew?'':(o.stato==='contab'?'<button class="btn p" data-d="fDafare">Sposta in da emettere</button>':o.stato==='dafare'?'<button class="btn p" data-d="fEmetti">Segna emessa</button><button class="btn s" data-d="fContab">Riporta in contabilizzate</button>':'')+'<button class="btn d" data-d="del">Elimina</button>'}
 {const DB='<button class="btn d" data-d="del">Elimina</button>';if(!isNew&&foot.includes(DB)){foot=foot.split(DB).join('');if(k!=='fat'||o.stato==='fatta')body+='<div class="delsec" id="delsec">'+(k==='fat'&&o.stato==='fatta'?'<button type="button" class="dellink edlink" data-fated>'+(ui.fatEdit===o.id?'Fine modifica':'Modifica fattura')+'</button>':'')+'<button type="button" class="dellink" data-delstep="1">Elimina '+(k==='prev'&&o.stato==='lead'?'lead':k==='prog'&&o.bu==='IGY'?'prenotazione':{prev:'preventivo',prog:'progetto',fat:'fattura'}[k])+'</button></div>'}}
 $('dTitle').textContent=isNew?title:(k==='fat'&&o?fatStatus(o):'');$('drawer').setAttribute('aria-label',title);$('dBody').innerHTML=body;$('dClose').hidden=!!isNew;$('dFoot').innerHTML=isNew?'<button class="btn p" data-d="create">'+({fat:'Crea fattura',prev:'Crea preventivo',prog:'Crea progetto'}[k]||'Crea')+'</button><span style="flex:1"></span><button class="btn g" data-d="close">Annulla</button>':foot+'<span style="flex:1"></span><button class="btn g" data-d="undo" id="dUndo"'+(dUndo?'':' hidden')+'>Annulla ultima modifica</button>';
 document.body.classList.add('open');bindDrawer(o);calMark(k,o);noteGrow();if(!isNew)markMiss(k,o);if(dSavedAt&&Date.now()-dSavedAt<2000)savedFlash();
 if(ui.focusSop&&!isNew){ui.focusSop=false;setTimeout(()=>{const B=$('dBody'),t=B.querySelector('.step.miss,.step.lk.pend')||[...B.querySelectorAll('.sec')].find(x=>/🐝/.test((x.querySelector('h3')||{}).textContent||''));if(t){t.scrollIntoView({behavior:'smooth',block:'center'});t.classList.add('flash');setTimeout(()=>t.classList.remove('flash'),1600)}},60)}
}

/* ---------- effetti decorativi (disattivati con Riduci movimento) ---------- */
const FXRM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function fxConfetti(bu){if(FXRM)return;const c=BUC[bu]||'#0b6b6b',cols=[c,'#0b6b6b','#f1c40f','#ffffff'],L=document.createElement('div');L.className='fxconf';L.setAttribute('aria-hidden','true');for(let i=0;i<70;i++){const e=document.createElement('i');e.style.left=(Math.random()*100)+'vw';e.style.background=cols[i%cols.length];e.style.animationDelay=(Math.random()*.35)+'s';e.style.setProperty('--dx',((Math.random()-.5)*160)+'px');e.style.setProperty('--r',(Math.random()*720-360)+'deg');e.style.width=e.style.height=(5+Math.random()*5)+'px';if(i%3===0)e.style.borderRadius='50%';L.appendChild(e)}document.body.appendChild(L);setTimeout(()=>L.remove(),2600)}
function fxAfterDrawer(){const D=$('drawer');if(!D||!dState)return;ui.sopDone=ui.sopDone||{};
 D.querySelectorAll('#dBody .sec>h3').forEach(h=>{if(!/SOP/.test(h.textContent))return;if(!h.querySelector('.bee'))h.innerHTML=h.innerHTML.replace('🐝','<span class="bee" aria-hidden="true">🐝</span>');const b=h.querySelector('.badge');if(!b)return;const key=dState.k+':'+dState.id+':'+h.textContent.replace(/\d+\/\d+/g,'').trim(),done=b.classList.contains('g');ui.sopWin=ui.sopWin||{};if(done&&ui.sopDone[key]===false&&!FXRM)ui.sopWin[key]=Date.now();if(done&&Date.now()-(ui.sopWin[key]||0)<400){h.classList.add('sopwin');setTimeout(()=>h.classList.remove('sopwin'),1600)}ui.sopDone[key]=done});
 const jt=ui.justTog;ui.justTog=null;if(jt&&!FXRM&&Date.now()-jt.t<1500){const i=D.querySelector(jt.sel);if(i){}}}
document.addEventListener('change',e=>{const t=e.target;if(!t||t.type!=='checkbox'||!t.closest||!t.closest('#drawer'))return;const a=['data-chk','data-o','data-igypag','data-rnmail','data-ttsw','data-emwith','data-emconc'].find(k=>t.hasAttribute(k));if(!a)return;const v=t.getAttribute(a);ui.justTog={sel:'['+a+(v?'="'+v.replace(/"/g,'\\"')+'"':'')+']',t:Date.now()};},true);
function dimConc(){if(!/^#?prog-(ux|cns|hst|igy)/.test(location.hash.replace('#','#')))return;document.querySelectorAll('#main tr[data-open^="prog:"]').forEach(tr=>{const p=find('prog',tr.dataset.open.slice(5));tr.classList.toggle('rconc',!!p&&(p.col==='conclusi'||(isConc(p)&&!sopPending(p))))});document.querySelectorAll('#main table').forEach(t=>{const rs=t.querySelectorAll('tbody tr[data-open^="prog:"]');t.classList.toggle('tconc',rs.length>0&&[...rs].every(r=>r.classList.contains('rconc')))})}
{const _rd=render;render=function(){try{syncPdf()}catch(e){}const r=_rd.apply(this,arguments);try{dimConc()}catch(e){}return r}}
/* URL per ogni schermata: #pagina[/tipo/id][?f.chiave=valore&q.chiave=testo] */
const URLK={prog:1,prev:1,fat:1,cli:1};
function hashParts(){const h=location.hash.slice(1),i=h.indexOf('?'),pa=i<0?h:h.slice(0,i),qs=i<0?'':h.slice(i+1),x=pa.split('/');return{pg:x[0],k:x[1],id:x[2]?decodeURIComponent(x[2]):'',q:new URLSearchParams(qs)}}
function applyUrl(){try{const P=hashParts();P.q.forEach((v,key)=>{if(key.indexOf('f.')===0)ui.filter[key.slice(2)]=v;else if(key.indexOf('q.')===0)ui.q[key.slice(2)]=v})}catch(e){}}
function urlNow(){let h='#'+route();if(document.body.classList.contains('open')&&dState&&URLK[dState.k]&&dState.id&&!dState.isNew)h+='/'+dState.k+'/'+encodeURIComponent(dState.id);const sp=new URLSearchParams(),M=document.getElementById('main');if(M){new Set([...M.querySelectorAll('[data-seg]')].map(b=>b.dataset.seg)).forEach(k=>{if(ui.filter[k]!=null&&ui.filter[k]!=='')sp.set('f.'+k,ui.filter[k])});new Set([...M.querySelectorAll('[data-q]')].map(i=>i.dataset.q)).forEach(k=>{if(ui.q[k])sp.set('q.'+k,ui.q[k])})}const q=sp.toString();return h+(q?'?'+q:'')}
function syncUrl(push){if(window.__nosync)return;try{const h=urlNow();if(h!==location.hash)history[push?'pushState':'replaceState'](null,'',h)}catch(e){}}
function urlDrawer(){const P=hashParts(),op=document.body.classList.contains('open');if(P.k&&URLK[P.k]&&P.id){if(op&&dState&&dState.k===P.k&&dState.id===P.id)return;if(P.k==='cli'){if(cliBy(P.id))openCli(P.id)}else if(find(P.k,P.id))openDrawer(P.k,P.id)}else if(op&&dState&&URLK[dState.k]&&!dState.isNew)closeDrawer()}
{const _r2=render;let init=0;render=function(){if(!init){init=1;applyUrl();const r=_r2.apply(this,arguments);setTimeout(()=>{urlDrawer();syncUrl(false)},0);return r}const r=_r2.apply(this,arguments);syncUrl(false);return r}}
{const _od=openDrawer;openDrawer=function(){const r=_od.apply(this,arguments);setTimeout(()=>syncUrl(true),0);return r}}
{const _oc=openCli;openCli=function(){const was=dState&&dState.k==='cli'&&dState.id===arguments[0]&&document.body.classList.contains('open');const r=_oc.apply(this,arguments);if(!was)setTimeout(()=>syncUrl(true),0);return r}}
{const _cd=closeDrawer;closeDrawer=function(){const r=_cd.apply(this,arguments);setTimeout(()=>syncUrl(false),0);return r}}
document.addEventListener('input',e=>{if(e.target&&e.target.dataset&&e.target.dataset.q!=null){clearTimeout(window.__uq);window.__uq=setTimeout(()=>syncUrl(false),300)}});
function fatReqMark(){if(!dState||dState.k!=='fat')return;const f=find('fat',dState.id);if(!f||f.stato!=='dafare')return;document.querySelectorAll('#dBody [data-o=cliente],#dBody [data-o=desc],#dBody [data-o=importo],#em_n,#em_d').forEach(e=>{const fl=e.closest('.fld');if(!fl)return;const v=String(e.value||'').trim(),bad=!v||(e.dataset.o==='importo'&&!(num(v)>0));fl.classList.toggle('miss',bad);fl.classList.toggle('rq',true);e.setAttribute('aria-required','true');e.setAttribute('aria-invalid',bad?'true':'false')})}
document.addEventListener('input',e=>{if(e.target&&e.target.closest&&e.target.closest('#dBody'))setTimeout(fatReqMark,0)});
/* UI kit: segnaposto per le etichette mobili e select brevi → controllo segmentato */
function mobCols(){const prodR=/^#?prog-/.test(location.hash);document.querySelectorAll('table.stack:not([data-m2])').forEach(t=>{t.dataset.m2=1;t.classList.add('mob2');if(prodR)t.classList.add('mfull');const hr=t.tHead&&t.tHead.rows[t.tHead.rows.length-1];if(!hr)return;const H=[...hr.cells],nc=H.length,ctl=c=>!!c.querySelector('input,select,button,textarea,.incsw,.sw');
 let ai=H.findIndex(h=>h.classList.contains('n'));const keep=new Set([0]);if(ai>0)keep.add(ai);
 [...t.querySelectorAll('tbody tr,tfoot tr')].forEach(r=>{const C=[...r.cells];if(C.length!==nc)return;C.forEach((c,i)=>{if(!keep.has(i)&&ctl(c))keep.add(i)})});
 H.forEach((h,i)=>{if(!keep.has(i))h.classList.add('mhide')});
 t._keep=keep;t._nc=nc;if(matchMedia('(max-width:640px)').matches&&!t.classList.contains('mfull'))mobSpan(t,true);
 [...t.querySelectorAll('tbody tr,tfoot tr')].forEach(r=>{const C=[...r.cells];if(C.length!==nc)return;const parts=[];C.forEach((c,i)=>{if(keep.has(i))return;c.classList.add('mhide');const tx=c.textContent.trim();if(!tx)return;const lab=(H[i].textContent||'').trim(),f=document.createElement('span');f.className='m2p'+(c.classList.contains('fnc')?' fnc':'');f.innerHTML=(parts.length&&lab?'<i>'+esc(lab)+'</i> ':'')+c.innerHTML.replace(/\sid="[^"]*"/g,'');parts.push(f.outerHTML)});if(parts.length)C[0].insertAdjacentHTML('beforeend','<span class="m2">'+parts.join('<em> · </em>')+'</span>')});if(matchMedia('(max-width:640px)').matches&&!t.classList.contains('mfull'))m2Rows(t)})}
/* telefono: la riga grigia (descrizione, n°, date…) va in una riga sua a tutta larghezza, sotto anche importo e interruttori */
function m2Rows(t){const k=(t._keep&&t._keep.size)||1;[...t.querySelectorAll('tbody tr')].forEach(r=>{const m=r.cells[0]&&r.cells[0].querySelector(':scope>.m2');if(!m||k<2)return;const x=document.createElement('tr');x.className='m2row';const td=document.createElement('td');td.colSpan=k;td.appendChild(m);x.appendChild(td);x.onclick=e=>{if(e.target.closest('a,button,input,label'))return;r.click()};r.after(x)})}
function mobSpan(t,on){const keep=t._keep,nc=t._nc;if(!keep)return;[...t.querySelectorAll('tbody tr,tfoot tr')].forEach(r=>{const C=[...r.cells];if(C.length===nc&&!r.dataset.spn)return;r.dataset.spn=1;let ci=0;C.forEach(c=>{if(c.dataset.cs==null)c.dataset.cs=c.colSpan||1;const sp=+c.dataset.cs;if(!on){c.colSpan=sp;c.classList.remove('mhsp');ci+=sp;return}let v=0;for(let k=ci;k<ci+sp;k++)if(keep.has(k))v++;ci+=sp;if(!v)c.classList.add('mhsp');else c.colSpan=v})})}
function mobColl(){if(matchMedia('(max-width:640px)').matches)return;document.querySelectorAll('table.stack.mob2').forEach(t=>{if(t.classList.contains('mcol')){t.classList.remove('mcol');mobSpan(t,false)}const w=t.closest('.tw')||t.parentElement,tight=[...t.querySelectorAll('tbody td:not(.n)')].some(td=>td.colSpan===1&&td.clientWidth<110&&td.innerText.trim().length>14);if(w&&(t.scrollWidth>w.clientWidth+2||tight)){t.classList.add('mcol');mobSpan(t,true)}})}
addEventListener('resize',()=>{clearTimeout(window.__mct);window.__mct=setTimeout(mobColl,150)});
function mobFit(){if(!matchMedia('(max-width:640px)').matches)return;document.querySelectorAll('table.stack.mfull:not([data-fit])').forEach(t=>{t.dataset.fit=1;const bad=[...t.querySelectorAll('tbody td')].some(td=>{const cs=getComputedStyle(td),lh=parseFloat(cs.lineHeight)||parseFloat(cs.fontSize)*1.3,h=td.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);return h>lh*3+4});if(bad)t.classList.remove('mfull')})}
function kitApply(){mobCols();requestAnimationFrame(()=>{mobFit();mobColl()});document.querySelectorAll('.sec>h3:not(.soph)').forEach(h=>{if(/^\s*SOP\b/.test(h.textContent))h.classList.add('soph')});document.querySelectorAll('.fld>input:not([type=checkbox]):not([type=radio]):is(:not([placeholder]),[placeholder=""]),.fld>textarea:is(:not([placeholder]),[placeholder=""]),.fld>.ig input:is(:not([placeholder]),[placeholder=""])').forEach(e=>e.setAttribute('placeholder',' '));
 document.querySelectorAll('#drawer .fld>select:not([multiple]):not(.segh)').forEach(sl=>{const op=[...sl.options].filter(o=>o.value!=='');if(!op.length||op.length>2||sl.dataset.noseg!=null)return;const fmt=t=>{t=String(t).trim();if(/^[A-ZÀ-Ü\s]+$/.test(t)&&/[A-Z]/.test(t))t=t.charAt(0)+t.slice(1).toLowerCase();return t==='Si'?'Sì':t};const w0=op.map(o=>String(o.text).trim().split(/\s+/)),pre=op.length>1&&w0.every(w=>w.length>1&&w[0].toLowerCase()===w0[0][0].toLowerCase())?w0[0][0].length+1:0;const box=document.createElement('div');box.className='segc';box.setAttribute('role','group');const lb=sl.parentNode.querySelector(':scope>label');if(lb)box.setAttribute('aria-label',lb.textContent.trim());
  op.forEach(o=>{const b=document.createElement('button');b.type='button';{let t=String(o.text).trim();if(pre){t=t.slice(pre);t=t.charAt(0).toUpperCase()+t.slice(1)}b.textContent=fmt(t)}b.setAttribute('aria-pressed',String(sl.value===o.value));if(sl.disabled)b.disabled=true;b.onclick=()=>{if(sl.disabled||sl.value===o.value)return;sl.value=o.value;box.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));sl.dispatchEvent(new Event('input',{bubbles:true}));sl.dispatchEvent(new Event('change',{bubbles:true}))};box.appendChild(b)});
  sl.classList.add('segh');sl.setAttribute('tabindex','-1');sl.setAttribute('aria-hidden','true');sl.after(box)})}
{let kq=0;new MutationObserver(()=>{if(kq)return;kq=requestAnimationFrame(()=>{kq=0;try{kitApply()}catch(e){}})}).observe(document.documentElement,{childList:true,subtree:true})}
function wlMark(){const D=$('drawer');if(!D)return;D.querySelectorAll('.wltxt,.wlsub').forEach(e=>{if(e.innerHTML.includes('[DA COMPILARE]')&&!e.querySelector('.wlph'))e.innerHTML=e.innerHTML.split('[DA COMPILARE]').join('<mark class="wlph">[DA COMPILARE]</mark>')});D.querySelectorAll('.wlmiss').forEach(e=>{if(!e.querySelector('.wlico')){const t=e.textContent;e.innerHTML='<span class="wlico" aria-hidden="true">'+ico('avviso',14)+'</span><span>'+esc(t)+'</span>'}})}
document.addEventListener('input',()=>setTimeout(wlMark,0));document.addEventListener('change',()=>setTimeout(wlMark,0));document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-bz]'))setTimeout(wlMark,0)});
{const _od=openDrawer;openDrawer=function(){if(arguments[0]==='fat'){const f0=find('fat',arguments[1]);if(f0&&f0.stato==='fatta'&&!ui.fatOpen&&!(dState&&dState.k==='fat'&&dState.id===arguments[1]&&document.body.classList.contains('open'))){if(document.body.classList.contains('open'))closeDrawer(true);ui.filter.fat=ui.filter.fat==='tutte'?'tutte':(f0.incassata?'inc':'dainc');location.hash='fatture';render();setTimeout(()=>{const tr=document.querySelector('tr[data-fid="'+f0.id+'"]');if(tr){tr.classList.add('hlrow');tr.scrollIntoView({block:'center'})}},80);return}}const r=_od.apply(this,arguments);try{markReq()}catch(e){}try{document.querySelectorAll('#dBody .sec').forEach(sc=>{const h=sc.querySelector(':scope>h3');const b=h&&h.querySelector('.badge');if(h&&/SOP/.test(h.textContent)&&b&&b.classList.contains('g'))sc.hidden=true})}catch(e){}try{wlMark()}catch(e){}try{fxAfterDrawer()}catch(e){}try{fatReqMark()}catch(e){}return r}}
/* Pillola SOP bloccata: apre la card sui passi mancanti */
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-sopgo]'))ui.focusSop=true},true);
/* Modifiche non salvate: i campi della scheda si salvano con "Salva modifiche"; uscendo prima si chiede cosa fare */
let dDirty=null,dSnap=null;
function markDirty(){if(!dDirty&&dState&&!dState.isNew&&dSnap&&['prog','prev','fat'].includes(dState.k))dDirty={k:dState.k,id:dState.id,snap:dSnap}}
let dUndo=null,dSavedAt=0;
function savedFlash(){const e=$('dSaved');if(!e)return;const D=$('drawer');if(e.parentNode!==D)D.appendChild(e);e.innerHTML=ico('check',14)+'Salvato';e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2500)}
function savedMark(u){if(u)dUndo=u;dSavedAt=Date.now();savedFlash();const b=$('dUndo');if(b)b.hidden=!dUndo}
let ADDN=0;
function addRowHtml(k,o,v){const n=++ADDN;v=v||{};const X=k==='extra';return '<div class="addrow" data-k="'+k+'"><div class="addcost"><input data-f="desc" value="'+esc(v.d||'')+'" placeholder="'+(X?'Desc. servizio extra':'Desc. costo')+'" aria-label="'+(X?'Descrizione servizio extra':'Descrizione costo')+'"><input data-f="imp" inputmode="decimal" value="'+esc(v.i||'')+'" placeholder="Importo €" aria-label="Importo'+(X?' servizio extra':' costo')+'"><button type="button" class="btn p sm" data-ar="save">Salva</button><button type="button" class="iconbtn" data-ar="rm" aria-label="Rimuovi riga">'+ico('x',14)+'</button></div>'+(X?'<div class="xvat">'+vatRow(v.vat||o,'x'+n)+'</div>':'')+'</div>'}
const rowVals=r=>{const q=s=>r.querySelector(s);return{k:r.dataset.k,d:q('[data-f=desc]').value.trim(),i:q('[data-f=imp]').value.trim(),vat:{ivaEsc:!!(q('[id$=_ivaEsc]')&&q('[id$=_ivaEsc]').checked),rc:!!(q('[id$=_rc]')&&q('[id$=_rc]').checked)}}};
const pendAdds=()=>[...document.querySelectorAll('#dBody .addrow')].filter(r=>[...r.querySelectorAll('.addcost input')].some(i=>i.value.trim()));
const hasUnsaved=()=>pendAdds().length>0;
function addRowApply(o,v){const imp=v.k==='cost'?Math.abs(num(v.i)):num(v.i);if(!v.d||!(imp>0))return null;if(v.k==='cost'){st.costi.push({id:uid(),bu:o.bu,desc:v.d+' · '+o.cliente,importo:imp,data:today(),progettoId:o.id})}else{newFat(o,'extra',imp,'dafare',today(),v.d);if(!contabDone(o))o.importo=Math.round((num(o.importo)+imp)*100)/100;Object.assign(st.fat[st.fat.length-1],v.vat)}return imp}
function flushAdds(){const o=dState&&find('prog',dState.id);if(!o)return true;let bad=0;pendAdds().forEach(r=>{if(addRowApply(o,rowVals(r))==null)bad++;else r.remove()});save();return bad===0}
function addRowsRestore(o,keep){const box=$('addRows');if(box)keep.forEach(v=>box.insertAdjacentHTML('beforeend',addRowHtml(v.k,o,v)))}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#dBody [data-ar]');if(!b||!dState||dState.k!=='prog')return;const o=find('prog',dState.id);if(!o)return;const a=b.dataset.ar;
 if(a==='newextra'||a==='newcost'){$('addRows').insertAdjacentHTML('beforeend',addRowHtml(a==='newextra'?'extra':'cost',o));const rs=$('addRows').querySelectorAll('.addrow');rs[rs.length-1].querySelector('[data-f=desc]').focus();return}
 const r=b.closest('.addrow');if(!r)return;if(a==='rm'){r.remove();return}
 if(a==='save'){const v=rowVals(r),X=v.k==='extra';const imp=X?num(v.i):Math.abs(num(v.i));if(!v.d||!(imp>0))return toast(CL(o)+(X?'Per aggiungere il servizio scrivi: ':'Per aggiungere il costo scrivi: ')+[!v.d&&'descrizione',!(imp>0)&&'importo'].filter(Boolean).join(', '),null,null,()=>!r.isConnected||(r.querySelector('[data-f=desc]').value.trim()&&num(r.querySelector('[data-f=imp]').value)>0));
  const keep=pendAdds().filter(x=>x!==r).map(rowVals);addRowApply(o,v);save();openDrawer('prog',o.id);addRowsRestore(o,keep);
  if(X)toast(CL(o)+'Servizio extra aggiunto: '+eur(imp)+' '+vatTxt(v.vat)+' in Da emettere',null,GO.fat([st.fat.filter(f=>f.progettoId===o.id&&f.stato==='dafare').pop()]));else toast(CL(o)+'Costo aggiunto al riepilogo: '+eur(imp)+' +IVA',null,null,null,AUTOCLOSE)}});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const i=e.target;if(!i.closest||!i.closest('#dBody .addrow .addcost'))return;e.preventDefault();i.closest('.addrow').querySelector('[data-ar=save]').click()});
/* finestra nativa modale: Esc, gesto indietro e clic fuori = resta nella scheda */
const dlgOutside=(d,e)=>{if(e.target!==d)return false;const r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
document.addEventListener('click',e=>{if(!e.target.closest('[data-fated]')||!dState||dState.k!=='fat')return;const a=document.activeElement;if(a&&a.blur)a.blur();ui.fatEdit=ui.fatEdit===dState.id?null:dState.id;openDrawer('fat',dState.id)});
/* ---------- import temporaneo storico IGY (da togliere quando Andrea lo dice) ---------- */
function igyImpParse(txt){const out=[],err=[];let c=null;const D=v=>{const m=String(v||'').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);return m?m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0'):''};
 String(txt||'').split(/\r?\n/).forEach((ln,n)=>{const l=ln.trim();if(!l)return;let m=l.match(/^cliente\s*:\s*(.+)$/i);if(m){c={cliente:m[1].trim(),iva:'+IVA',P:[]};out.push(c);return}
  m=l.match(/^iva\s*:\s*(.+)$/i);if(m){if(c)c.iva=/escl/i.test(m[1])?'esc':/rev/i.test(m[1])?'rc':'+IVA';return}
  if(!c){err.push('riga '+(n+1)+': manca "Cliente:" prima');return}
  const f=l.split(';').map(x=>x.trim()),sv=IGYSERV.fisso.concat(IGYSERV.occasionale,[['Abbonamento annuale']]).find(x=>x[0].toLowerCase()===String(f[0]||'').toLowerCase()),da=D(f[1]),al=D(f[2]),im=num(f[3]);
  if(!sv||!da||!al||!(im>=0))err.push(c.cliente+', riga '+(n+1)+': controlla servizio, date (gg/mm/aaaa) e importo');else c.P.push({servizio:sv[0],data:da,al,importo:im,nota:f.slice(4).join('; ')})});
 out.forEach(x=>{if(!x.P.length)err.push(x.cliente+': nessun periodo');else if(x.P[x.P.length-1].servizio==='Abbonamento annuale')err.push(x.cliente+': "Abbonamento annuale" vale solo per i periodi passati, non per quello in corso')});return{out,err}}
function igyImpDialog(){let d=$('igyImp');if(d)d.remove();d=document.createElement('dialog');d.id='igyImp';d.className='impdlg';d.setAttribute('aria-labelledby','iiT');d.setAttribute('closedby','any');
 d.innerHTML='<p id="iiT" style="margin:0 0 4px"><b>Importa storico IGY</b></p><p class="note" style="margin:0 0 10px">Incolla il testo preparato. L\'ultimo periodo di ogni cliente è quello in corso. Nessuna fattura viene creata.</p><div class="fld w"><label for="ii_t">Testo da importare</label><textarea id="ii_t" rows="12" spellcheck="false"></textarea></div><p class="note" id="ii_h" style="margin:8px 0 14px"></p><div class="impbt"><button class="btn p" id="ii_ok" disabled>Importa</button><span style="flex:1"></span><button class="btn g" id="ii_x">Annulla</button></div>';
 document.body.appendChild(d);d.addEventListener('close',()=>d.remove());d.onclick=e=>{if(dlgOutside(d,e))d.close()};$('ii_x').onclick=()=>d.close();
 const upd=()=>{const r=igyImpParse($('ii_t').value);$('ii_ok').disabled=!r.out.length||r.err.length>0;$('ii_h').innerHTML=r.err.length?'<b style="color:var(--red)">'+r.err.map(esc).join('<br>')+'</b>':r.out.length?r.out.map(x=>'<b>'+esc(x.cliente)+'</b>: '+x.P.length+' periodi, in corso '+rangeIt(x.P[x.P.length-1].data,x.P[x.P.length-1].al)).join('<br>'):''};$('ii_t').oninput=upd;
 $('ii_ok').onclick=()=>{const r=igyImpParse($('ii_t').value);if(!r.out.length||r.err.length)return;const u=snapshot();
  r.out.forEach(x=>{const cur=x.P[x.P.length-1],v={ivaEsc:x.iva==='esc',rc:x.iva==='rc'};const p=makeProject({tipo:'coworker',cliente:x.cliente,titolo:cur.servizio,importo:cur.importo});st.fat=st.fat.filter(f=>f.progettoId!==p.id);
   Object.assign(p,v,{igyTipo:IGYSERV.fisso.some(s=>s[0]===cur.servizio)?'fisso':'occasionale',servizio:cur.servizio,igyId:igyNewId(x.cliente),attivazione:x.P[0].data,deadline:cur.al,storico:x.P.map(q=>Object.assign({},q,v)),per:x.P.length-1,chiave:'SI',calendario:'SI',wifi:'',apriportaStato:'',welcome:true,recensione:true,referral:true,newsletter:true,gadget:true,rnMailPer:x.P.length-1,pagFuori:{0:true,[x.P.length-1]:true}});
   if(!p.storico[p.storico.length-1].nota)delete p.storico[p.storico.length-1].nota;setCol(p,'coworkers')});
  save();d.close();render();toast(r.out.length+(r.out.length===1?' card IGY importata':' card IGY importate'),u)};
 d.showModal();$('ii_t').focus()}
/* ---------- modifica provvisoria dello storico IGY (da togliere quando Andrea lo dice) ---------- */
function stEdit(o,i){const H=o.storico||[],r=H[i];if(!r)return;const last=i===H.length-1,blk=st.fat.some(f=>f.progettoId===o.id&&(f.per||0)===i);
 let d=$('stEd');if(d)d.remove();d=document.createElement('dialog');d.id='stEd';d.className='impdlg';d.setAttribute('aria-labelledby','seT');d.setAttribute('closedby','any');
 const svs=IGYSERV.fisso.concat(IGYSERV.occasionale).map(x=>x[0]);if(r.servizio&&!svs.includes(r.servizio))svs.unshift(r.servizio);
 d.innerHTML='<p id="seT" style="margin:0 0 4px"><b>Modifica riga dello storico'+(last?' · periodo in corso':'')+'</b></p><p class="note" style="margin:0 0 12px">'+esc(o.cliente)+'</p><div class="form f2"><div class="fld w"><label for="se_s">Servizio</label><select id="se_s">'+svs.map(n=>'<option'+(n===r.servizio?' selected':'')+'>'+esc(n)+'</option>').join('')+'</select></div><div class="fld"><label for="se_d">Dal</label><input type="date" id="se_d" value="'+esc(r.data||'')+'"></div><div class="fld"><label for="se_a">Al</label><input type="date" id="se_a" value="'+esc((last?o.deadline:r.al)||'')+'"></div><div class="fld"><label for="se_i">Importo (€)</label><input id="se_i" inputmode="decimal" value="'+esc(String(r.importo==null?'':r.importo).replace('.',','))+'"></div><div class="fld w"><label for="se_n">Nota</label><textarea id="se_n" rows="2">'+esc(r.nota||'')+'</textarea></div></div><p class="note" id="se_h" style="margin:8px 0 14px">'+(last?'È il periodo in corso: le modifiche valgono anche per la card (servizio, importo, scadenza).':blk?'Questo periodo ha delle fatture: puoi modificarlo ma non eliminarlo.':'')+'</p><div class="impbt"><button class="btn p" id="se_ok">Salva</button>'+(last||blk?'':'<button class="btn s" id="se_del" style="color:var(--red)">Elimina riga</button>')+'<span style="flex:1"></span><button class="btn g" id="se_x">Annulla</button></div>';
 document.body.appendChild(d);d.addEventListener('close',()=>d.remove());d.onclick=e=>{if(dlgOutside(d,e))d.close()};$('se_x').onclick=()=>d.close();
 $('se_ok').onclick=()=>{const da=$('se_d').value,al=$('se_a').value;if(!da||!al)return toast('Compila le due date');if(al<da)return toast('La data di fine è prima di quella di inizio');const u=snapshot();
  Object.assign(r,{servizio:$('se_s').value,data:da,al,importo:num($('se_i').value)});const n=$('se_n').value.trim();if(n)r.nota=n;else delete r.nota;
  if(last){o.servizio=r.servizio;o.titolo=r.servizio;o.importo=r.importo;o.deadline=al}if(i===0){o.attivazione=da}
  save();d.close();openDrawer('prog',o.id);render();toast(CL(o)+'Riga dello storico aggiornata',u)};
 const del=$('se_del');if(del)del.onclick=()=>{if(del.dataset.sure!=='1'){del.dataset.sure='1';del.textContent='Conferma eliminazione';return}const u=snapshot();H.splice(i,1);o.per=Math.max(0,curPer(o)-1);
  st.fat.forEach(f=>{if(f.progettoId===o.id&&(f.per||0)>i)f.per=(f.per||0)-1});if(o.pagFuori){const nf={};Object.keys(o.pagFuori).forEach(k=>{const n=+k;if(n<i)nf[n]=o.pagFuori[k];else if(n>i)nf[n-1]=o.pagFuori[k]});o.pagFuori=nf}
  if(o.rnMailPer!=null&&o.rnMailPer>i)o.rnMailPer--;if(i===0&&H[0])o.attivazione=H[0].data;
  save();d.close();openDrawer('prog',o.id);render();toast(CL(o)+'Riga eliminata dallo storico',u)};
 d.showModal()}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('tr[data-sth]');if(!t||!dState||dState.k!=='prog')return;const o=find('prog',dState.id);if(o&&o.bu==='IGY')stEdit(o,+t.dataset.sth)});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const t=e.target.closest&&e.target.closest('tr[data-sth]');if(!t||!dState||dState.k!=='prog')return;const o=find('prog',dState.id);if(o&&o.bu==='IGY')stEdit(o,+t.dataset.sth)});
function closeDrawer(force){ui.fatEdit=null;if(typeof force!=='boolean')force=false;{const a=document.activeElement;if(a&&a.closest&&a.closest('#dBody')&&a.blur)a.blur()}if(force!==true&&dState&&!dState.isNew&&hasUnsaved())flushAdds();dDirty=null;dUndo=null;document.body.classList.remove('open');dState=null;render();return true}
$('dClose').onclick=()=>closeDrawer();
{let pushed=false;new MutationObserver(()=>{const o=document.body.classList.contains('open');if(o&&!pushed){pushed=true;history.pushState({pg:1},'')}else if(!o&&pushed){pushed=false;if(history.state&&history.state.pg)history.back()}}).observe(document.body,{attributes:true,attributeFilter:['class']});
 window.addEventListener('popstate',()=>{if(document.body.classList.contains('open')){pushed=false;if(!closeDrawer()){pushed=true;history.pushState({pg:1},'')}}})}
$('scrim').onclick=()=>{if(document.body.classList.contains('navopen'))document.body.classList.remove('navopen');else closeDrawer()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(document.querySelector('dialog[open]'))return;if(dState)closeDrawer();document.body.classList.remove('navopen')}});
window.addEventListener('beforeunload',e=>{if(document.body.classList.contains('open')&&hasUnsaved()){e.preventDefault();e.returnValue=''}});
const inp=(l,f,v,type,cl)=>fld(l,'<input data-o="'+f+'" '+(type?'type="'+type+'"':'')+(type==='num'?' inputmode="decimal"':'')+' value="'+esc(v==null?'':v)+'">',cl);
const sel=(l,f,v,opts)=>fld(l,'<select data-o="'+f+'">'+opts.map(x=>'<option value="'+x[0]+'" '+(v===x[0]?'selected':'')+'>'+esc(x[1])+'</option>').join('')+'</select>');
/* Struttura uniforme delle card: dati → pannelli BU → SOP (la più recente prima) → Riepilogo */
function secOrder(h){const t=document.createElement('template');t.innerHTML=h;const els=[...t.content.children],ttl=e=>((e.querySelector&&e.querySelector(':scope>h3'))||{}).textContent||'',isSop=e=>/^SOP 🐝/.test(ttl(e)),isRie=e=>/^Riepilogo/.test(ttl(e))||(e.classList&&e.classList.contains('srie')),rk=e=>/Chiusura|Offboarding|Disattivazione/.test(ttl(e))?0:/Rinnovo/.test(ttl(e))?1:2;
 const data=els.filter(e=>!isSop(e)&&!isRie(e)),sops=els.filter(isSop).map((e,i)=>[e,i]).sort((a,b)=>rk(a[0])-rk(b[0])||a[1]-b[1]).map(x=>x[0]),rie=els.filter(isRie);return data.concat(sops,rie).map(e=>e.outerHTML).join('')}
function autoRow(ok,label,note,btn){return '<div class="step auto'+(ok?' done':'')+'"><span class="tx">'+esc(label)+'<span class="sr-only">'+(ok?' (fatto)':' (da fare)')+'</span></span>'+(ok?'':(note?'<span class="opt">'+esc(note)+'</span>':'')+(btn||''))+'</div>'}
const incLab=f=>'Conferma incasso '+eur(num(f.importo)).replace(/\s+€$/,'€')+(f.numero?' fatt. '+f.numero:'')+' - '+(fatDesc(f)||'fattura');
function fatRow(o,per,list){const fs=list||st.fat.filter(f=>f.progettoId===o.id&&!(f.stato==='contab'&&f.tipo==='rinnovo')&&(per==null||(f.per||0)===per)),de=fs.filter(f=>f.stato!=='fatta'),em=fs.filter(f=>f.stato==='fatta'&&(!f.incassata||f.incData===today()));let h='';
 if(de.length)h+=autoRow(false,de.length===1?'Emetti la fattura':'Emetti le fatture',de.length===1?'1 da emettere · '+eur(num(de[0].importo)):de.length+' da emettere','<button type="button" class="btn s sm" data-gofat="dafare" data-gop="'+o.id+'">'+(de.length===1?'Vedi fattura':'Vedi fatture')+'</button>');
 em.forEach(f=>{const on=!!f.incassata;h+='<div class="step'+(on?' done':'')+'"><label class="sw'+(on?'':' req')+'"><input type="checkbox" data-incf="'+f.id+'" '+(on?'checked':'')+' aria-label="'+esc(incLab(f))+'"><i></i></label><span class="tx">'+toolIco('FattureInCloud')+esc(incLab(f))+'</span></div>'});
 if(!h&&list)h=autoRow(true,fs.length===1?(fs[0].tipo==='acconto'?'Fattura acconto emessa e incassata':'Fattura emessa e incassata'):'Fatture emesse e incassate','','');
 if(!h&&per!=null&&!fs.length&&o.pagFuori&&per in o.pagFuori){const on=!!o.pagFuori[per];return '<div class="step'+(on?' done':'')+'"><label class="sw'+(on?'':' req')+'"><input type="checkbox" data-pagfuori="'+per+'" '+(on?'checked':'')+'><i></i></label><span class="tx">'+(per>0?'Fattura del rinnovo':'Fattura del primo periodo')+' pagata fuori app</span></div>'}
 if(!h)h=per!=null&&!fs.length?autoRow(false,per>0?'Fattura del rinnovo':'Fattura del primo periodo','prima serve una fattura',''):autoRow(true,per==null?'Incassa tutte le fatture':per>0?'Pagamento del rinnovo incassato':'Pagamento incassato','','');return h}
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.pagfuori==null||!dState||dState.k!=='prog')return;e.stopPropagation();const o=find('prog',dState.id);if(!o||!o.pagFuori)return;const u=snapshot();o.pagFuori[t.dataset.pagfuori]=t.checked;save();openDrawer('prog',o.id);render();toast(CL(o)+(t.checked?'Segnata pagata fuori app':'Tolto "pagata fuori app"'),u)});
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.incf==null)return;e.stopPropagation();const f=find('fat',t.dataset.incf);if(!f||f.stato!=='fatta')return;const u=snapshot(),v=t.checked;st.fat.forEach(x=>{if(x===f||(x.stato==='fatta'&&String(x.numero||'').trim()&&String(x.numero).trim()===String(f.numero||'').trim()&&(x.emessa||'')===(f.emessa||''))){x.incassata=v;x.incData=v?today():''}});save();render();if(dState&&document.body.classList.contains('open'))openDrawer(dState.k,dState.id);toast(CL(f)+(v?'Fattura segnata incassata':'Fattura di nuovo da incassare'),u)},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gofat]');if(b){const pid=b.dataset.gop,op=st.fat.filter(f=>f.progettoId===pid&&!(f.stato==='contab'&&f.tipo==='rinnovo')&&!(f.stato==='fatta'&&f.incassata)&&(b.dataset.goper==null||(f.per||0)===+b.dataset.goper));showFats(op);return}{const g=e.target.closest&&e.target.closest('[data-godoc]');if(g){const t=$('igyDocs');if(t){t.scrollIntoView({behavior:'smooth',block:'start'});const i=t.nextElementSibling&&t.nextElementSibling.querySelector('input');if(i)setTimeout(()=>i.focus({preventScroll:true}),350)}return}}const a=e.target.closest&&e.target.closest('[data-goacc]');if(a){const s=[...document.querySelectorAll('#dBody .sec')].find(x=>/Accessi/.test((x.querySelector('h3')||{}).textContent||''));if(s){s.scrollIntoView({behavior:'smooth',block:'start'});s.classList.add('flash');setTimeout(()=>s.classList.remove('flash'),1600)}}});
function phaseSec(o,k,r,extra){const g=prg(r),ch=(o.checks||{})[k]||{};const P=[];let h='<div class="sec"><h3>SOP 🐝 '+esc(SOPFULL[k]||k)+'<span class="sp"></span>'+sbar(g)+'<span class="badge '+(g.d===g.t?'g':'')+'">'+g.d+'/'+g.t+'</span></h3>',last='';
 r.forEach(x=>{if(x.auto){P.push({t:x.i==null?'fat':'s',i:x.i,h:fatRow(o,null,x.fl)});return}const s=x.s,i=x.i,MF=mailFor(o,k,s);if(k==='pac_rinnovo'&&i===rnFI()){P.push({t:'s',i,h:autoRow(!!ch[i],s.s,ch[i]?'':'si fa con Rinnova','')});return}const sl=s.t==='TrackingTime'?(o.ttUrl||LNK(s.l)):LNK(s.l),lk=/^https:\/\//.test(sl);
  P.push({t:'s',i,h:'<div class="step '+(ch[i]?'done':'')+'"><label class="sw'+(ch[i]||s.o?'':' req')+'"><input type="checkbox" data-chk="'+k+':'+i+'" '+(ch[i]?'checked':'')+' aria-label="'+esc(s.s)+'"><i></i></label><span class="tx">'+toolIco(s.t,s.s)+esc(s.s)+(s.o?'<span class="fac"></span>':'')+'</span>'+(lk?'<a class="btn s sm" href="'+esc(sl)+'" target="_blank" rel="noopener">Apri</a>':'')+(MF?MF.btn:'')+'</div>'+(MF?MF.box:'')})});
 if(extra)P.push({t:'mail',h:extra});
 return h+ordPieces(k,P)+'</div>'}
function pacMail(o){const fl=String(o.foglio||'').trim(),t=PACCL.split('{nome}').join(String(o.cliente||'').trim()).replace('{descrizione}',o.titolo||'').replace('{rif}',pacRif(o)).replace('{link_foglio}',fl||'[DA COMPILARE]'),i=t.indexOf('\n'),op=ui.bz&&ui.bz.pcl;
 return '<div class="step"><label class="sw"><input type="checkbox" data-o="chiusuraMail" '+(o.chiusuraMail?'checked':'')+'><i></i></label><span class="tx">'+SL('pac_off','mail','Invia email di chiusura')+'<span class="fac"></span></span><button type="button" class="btn s sm" data-bz="pcl" aria-expanded="'+!!op+'" aria-controls="pclBox">Bozza email</button></div><div class="wlbox" id="pclBox"'+(op?'':' hidden')+'><div class="wlh"><span class="wlbtn"><button type="button" class="btn s sm" data-mcopy="pcl:s">Copia oggetto</button><button type="button" class="btn s sm" data-mcopy="pcl:b">Copia testo</button></span></div>'+(fl?'':'<p class="wlmiss" id="pclMiss">Manca: link al foglio ore</p>')+'<div class="wlsub" id="pclSub">'+esc(t.slice(0,i))+'</div><pre class="wltxt" id="pclTxt">'+esc(t.slice(i).replace(/^\n+/,''))+'</pre></div>'}
function uxMail(o){const f=st.fat.find(x=>x.progettoId===o.id&&/^(saldo|unica)$/.test(x.tipo||'')),sf=f?'\nTi ho inviato la fattura di saldo di '+eur(num(f.importo))+' '+vatTxt(f)+'.\n':'',t=UXCL.split('{nome}').join(String(o.cliente||'').trim()).split('{titolo}').join(o.titolo||'').replace('{saldo_frase}',sf),i=t.indexOf('\n'),op=ui.bz&&ui.bz.uxcl;
 return '<div class="step"><label class="sw"><input type="checkbox" data-o="endMail" '+(o.endMail?'checked':'')+'><i></i></label><span class="tx">'+toolIco('Mail')+SL('ux_end','mail','Invia email di chiusura')+'<span class="fac"></span></span><button type="button" class="btn s sm" data-bz="uxcl" aria-expanded="'+!!op+'" aria-controls="uxclBox">Bozza email</button></div><div class="wlbox" id="uxclBox"'+(op?'':' hidden')+'><div class="wlh"><span class="wlbtn"><button type="button" class="btn s sm" data-mcopy="uxcl:s">Copia oggetto</button><button type="button" class="btn s sm" data-mcopy="uxcl:b">Copia testo</button></span></div><div class="wlsub" id="uxclSub">'+esc(t.slice(0,i))+'</div><pre class="wltxt" id="uxclTxt">'+esc(t.slice(i).replace(/^\n+/,''))+'</pre></div>'}
function endSec(o){const r=uxEndReq(o),g=uxEndProg(o),ch=(o.checks||{}).ux_end||{},nf=r[0];let h='<div class="sec"><h3>SOP 🐝 '+SOPFULL.ux_end+'<span class="sp"></span>'+sbar(g)+'<span class="badge '+(g.d===g.t?'g':'')+'">'+g.d+'/'+g.t+'</span></h3>';let last='';const P=[{t:'fat',h:fatRow(o)}];
 uxEndSteps(o).forEach(({s,i})=>{let sl=s.t==='TrackingTime'?(o.ttUrl||LNK(s.l)):LNK(s.l),ex='';if(s.t==='Calendar'){const dt=addDays(o.endStart||today(),num(st.set.endFollow)||30);ex='<span class="opt">proposta: '+fd(dt)+'</span>'}const lk=/^https:\/\//.test(sl);
  P.push({t:'s',i,h:'<div class="step '+(ch[i]?'done':'')+'"><label class="sw'+(ch[i]||s.o?'':' req')+'"><input type="checkbox" data-chk="ux_end:'+i+'" '+(ch[i]?'checked':'')+' aria-label="'+esc(s.s)+'"><i></i></label><span class="tx">'+toolIco(s.t,s.s)+esc(s.s)+(s.o?'<span class="fac"></span>':'')+'</span>'+ex+''+(lk?'<a class="btn s sm" href="'+esc(sl)+'" target="_blank" rel="noopener">Apri</a>':'')+'</div>'})});
 P.push({t:'mail',h:uxMail(o)});
 return h+ordPieces('ux_end',P)+'</div>'}
const toolIco=(t,x)=>{x=x||'';const g=/^Invia fattura/i.test(x)?GI.mail:t==='Drive'&&/template|documento|PDF/i.test(x)?GI.doc:t==='Drive'&&/foglio|file più recente|extra effort|Condividi/i.test(x)?GI.sheet:/^TrackingTime|^Compito TT/.test(t)?GI.tt:/^(Drive )?(AP2|HST2|IGY2)\*/.test(t)?GI.sheet:t==='Drive'?GI.folder:/^Chrome/.test(t)?GI.chrome:/^Trello/.test(t)?GI.trello:/^FattureInCloud|^FIC/.test(t)?GI.fic:/^Mail/.test(t)?GI.mail:/^Todoist/.test(t)?GI.todoist:/^Calendar/.test(t)?ico('calendario',14):/^Portfolio/.test(t)?ico('web',14):/^Backup/.test(t)?ico('download',14):/^App/.test(t)?ico('fulmine',14):ico('check',14);return '<span class="tico" title="'+esc(t)+'">'+g+'<span class="sr-only">'+esc(t)+': </span></span>'};
function sopSec(o,key,extra){
 const sop=st.sops[key];if(!sop)return'';if(!sop.steps.length)return '<div class="sec"><h3>SOP 🐝 '+esc(SOPFULL[key]||sop.n)+'</h3>'+(extra||'')+'<p class="note" style="margin:0">Passi non ancora definiti: aggiungili in Impostazioni.</p></div>';const ch=(o.checks||{})[key]||{};const p=sopProg(o,key);
 let last='',h='<div class="sec"><h3>SOP 🐝 '+esc(SOPFULL[key]||sop.n)+'<span class="sp"></span>'+sbar(p)+'<span class="badge '+(p.d===p.t?'g':'')+'">'+p.d+'/'+p.t+'</span></h3>'+(extra||'');
 const ttFirst=sop.steps.findIndex(x=>x.t==='TrackingTime');
 sop.steps.forEach((s,i)=>{if(fatStep(s)){const L=startFats(o,startPer(key,o));if(!L.length)return;o.checks=o.checks||{};o.checks[key]=o.checks[key]||{};o.checks[key][i]=fatsOk(L);h+=fatRow(o,null,L);return}
  if(i===ttFirst){h+='<div class="step lk tt'+(o.ttTimer?' done':' pend')+'"><label class="sw'+(o.ttTimer?'':' req')+'"><input type="checkbox" data-ttsw '+(o.ttTimer?'checked':'')+' aria-label="Timer TrackingTime"><i></i></label><span class="tx">'+toolIco('TrackingTime')+'Crea timer TrackingTime'+'</span>'+'<a class="btn s sm" target="_blank" rel="noopener" href="'+esc(o.ttUrl||L.tt||'#')+'">Apri</a>'+'</div>';return}
  if(hidStep(s))return;if(invStep(s)&&noInv(o,key))return;if(ch[i]&&/da contabilizzare/i.test(s.s))return;
  if(s.t==='App'&&/Segna inviato/i.test(s.s)){const ok=!!o.follow;o.checks=o.checks||{};o.checks[key]=o.checks[key]||{};o.checks[key][i]=ok;h+=autoRow(ok,s.s,ok?'':'manca la data di follow-up','');return}
  const MF=mailFor(o,key,s),DUP=key==='preventivo'&&/Duplica il template/i.test(s.s),sl=LNK(s.l),lk=/^https:\/\//.test(sl);h+='<div class="step '+(ch[i]?'done':'')+(lk?' lk'+(ch[i]?'':' pend'):'')+'"'+(REGT.test(s.t)?' data-reg':'')+'><label class="sw'+(ch[i]||s.o?'':' req')+'"><input type="checkbox" data-chk="'+key+':'+i+'" '+(ch[i]?'checked':'')+' aria-label="'+esc(s.s)+'"><i></i></label><span class="tx">'+toolIco(s.t,s.s)+esc(s.s.replace(/\s*\(pulsante in Nuovo preventivo\)/i,''))+(s.o?'<span class="fac"></span>':'')+'</span>'+(lk?'<a class="btn s sm" href="'+esc(sl)+'" target="_blank" rel="noopener">Apri</a>':'')+(DUP?'<button type="button" class="btn s sm" data-dup>Duplica template</button>':'')+(MF?MF.btn:'')+'</div>'+(MF?MF.box:'')});
 return h+'</div>';
}
const toolLab=t=>/^(Drive )?(AP2|HST2|IGY2)\*/.test(t)?gl('sheet',esc(t)):/^Chrome/.test(t)?gl('chrome',esc(t)):/^Trello/.test(t)?gl('trello',esc(t)):/^FattureInCloud|^FIC/.test(t)?gl('fic',esc(t)):/^Mail/.test(t)?gl('mail',esc(t)):t==='Drive'?gl('folder',esc(t)):/^Todoist/.test(t)?gl('todoist',esc(t)):/^TrackingTime|^Compito TT/.test(t)?gl('tt',esc(t)):t;
const copyRow=(k,t)=>'<div class="copy"><span class="k">'+toolLab(k)+'</span><code>'+esc(t)+'</code><button class="iconbtn" data-copy="'+esc(t)+'" aria-label="Copia">'+ico('copia',14)+'</button></div>';
const comuni=(o,scad,scadF,extra)=>{const L=!!o.bu&&contabDone(o),cr=scadF==='follow'?'data':'creato',TL=o.bu==='UX'?'Progetto':'Titolo / descrizione';if(L)return '<div class="fld w"><div class="cliname">'+esc(o.cliente)+(o.bu==='CNS'?' <span class="clirif">'+esc(pacRif(o))+'</span>':'')+'</div></div>'+(o.bu==='IGY'?inp(scad,scadF,o[scadF],'date'):'<div class="crow w'+(o.bu==='UX'?' eq':'')+'">'+inp(TL,'titolo',o.titolo)+inp(scad,scadF,o[scadF],'date')+'</div>')+(extra||'')+fld('Note','<textarea data-o="note">'+esc(o.note||'')+'</textarea>','w');return inp(o.bu==='CNS'?'Cliente · '+pacRif(o):'Cliente','cliente',o.cliente,'','w')+(o.bu==='IGY'?'':inp(TL,'titolo',o.titolo,'','w'))+fld('Data di creazione','<div class="ro">'+(o[cr]?fd(o[cr]):'—')+'</div>')+inp(scad,scadF,o[scadF],'date')+(false?fld('Importo','<div class="ro">'+eur(num(o.importo))+VS(o)+'</div>'+''):fld('Importo (€)','<input data-o="importo" inputmode="decimal" value="'+esc(o.importo==null?'':o.importo)+'">'+'<span class="note vnote">'+vatTxt(o)+'</span>'))+(extra||'')+fld('Note','<textarea data-o="note">'+esc(o.note||'')+'</textarea>','w')};
function dPrev(o){
 if(o.stato==='lead')return '<div class="sec"><div class="form">'+inp('Cliente','cliente',o.cliente,'','w')+inp('Descrizione','titolo',o.titolo,'','w')+fld('Data di creazione','<div class="ro">'+fd(o.data)+'</div>')+fld('Note','<textarea data-o="note">'+esc(o.note||'')+'</textarea>','w')+'</div></div>';
 let h='<div class="sec"><div class="form pv3">'+inp('Cliente','cliente',o.cliente)+fld('Data di creazione','<div class="ro">'+(o.data?fd(o.data):'—')+'</div>')+inp('Scadenza (follow-up)','follow',o.follow,'date')+inp('Titolo / descrizione','titolo',o.titolo,'','t2')+fld('Importo (€)','<input data-o="importo" inputmode="decimal" value="'+esc(o.importo==null?'':o.importo)+'">'+'<span class="note vnote">'+vatTxt(o)+'</span>')+fld('Note','<textarea data-o="note">'+esc(o.note||'')+'</textarea>','w')+'</div></div>';
 h+='<div class="sec"><div class="form">'+sel('Template usato','modello',o.modello||'',[['','—']].concat(modSort(st.modelli).map(m=>[m.id,m.nome])))+inpL(gl('doc','Link preventivo'),'doc',o.doc,'prev','w')+(o.stato==='accettato'?inpL(gl('pdf','Link preventivo firmato'),'pdfFirmato',o.pdfFirmato,'job','w'):'')+'</div></div>';
 autoColInviati(o);return h+sopSec(o,'preventivo');
}
function fPrev(o){
 let f='';
 if(o.stato==='lead')f+='<button class="btn p" data-d="daLead">Crea preventivo da modello</button>';
 const g=sopProg(o,'preventivo'),ok=!g.t||g.d>=g.t;
 if((o.stato==='bozza'||o.stato==='inviato')&&ok)f+='<button class="btn p" data-d="accetta">Segna accettato</button><button class="btn s" data-d="rifiuta">Segna rifiutato</button>';
 if(o.stato==='accettato')f+=(ok?'<button class="btn p" data-d="trasforma">':'<button hidden data-d="trasforma">')+'Trasforma in '+(BUNAME[modCat(o)]||'…')+'</button><button class="btn s" data-d="riInvia">Riporta in inviati</button><button class="btn s" data-d="rifiuta">Segna rifiutato</button>';
 return f+'<button class="btn d" data-d="del">Elimina</button>';
}
function helpers(p){
 const t=st.set.tariffa,ore=p.ore||p.importo/t,C=p.cliente.toUpperCase(),TT=p.cliente+'\t'+p.titolo+'\t'+(Math.round(ore*10)/10).toString().replace('.',',');
 const row=(imp,desc,note)=>['F',p.cliente,desc,'',String(imp).replace('.',','),'',fd(today()),note||''].join('\t');
 let h='<div class="sec"><h3>Pronti da copiare</h3>';
 if(p.tipo==='completo'){const acc=Math.round(p.importo*st.set.acconto/100),sal=p.importo-acc;
  h+=copyRow('Compensi','Totale '+eur(p.importo)+' · acconto '+eur(acc)+' · saldo '+eur(sal)+' · '+fmtH(ore))+copyRow('TrackingTime',TT)+copyRow('AP2* acconto',row(acc,p.titolo+' acconto','tot. '+eur(p.importo)))+copyRow('AP2* saldo',row(sal,p.titolo+' saldo','tot. '+eur(p.importo)))}
 else if(p.tipo==='semplice'||p.tipo==='ricorrente'){h+=copyRow('TrackingTime',TT)+copyRow('AP2* riga',row(p.importo,p.titolo,p.note))}
 else if(p.tipo==='pac'){const rif=p.rif||'01';h+=copyRow('Compito TT',pacRif(p))+copyRow('Tempo stimato',p.ore+' h')+copyRow('Descr. FIC',p.titolo+' RIF '+rif)}
 else if(p.tipo==='hosting'){h+=copyRow('HST2* riga',[p.cliente,p.titolo,String(p.importo).replace('.',','),fd(p.deadline)].join('\t'))}
 else{h+=copyRow('IGY2* riga',[p.cliente,p.titolo,String(p.importo).replace('.',','),fd(p.deadline)].join('\t'))}
 h+=copyRow('Todoist','['+(p.pot||5)+'] '+C+' '+p.titolo+' '+(p.pri||'p3')+' @🤖 bot');
 return h+'<p class="note" style="margin:8px 0 0">Le righe usano il tab: incollale direttamente nel foglio.</p></div>';
}
function dProg(o,isNew){
 if(isNew)return '<div class="sec"><div class="form">'+inp('Cliente','cliente',o.cliente,'','w')+inp('Attività','titolo',o.titolo,'','w')+sel('Tipo','tipo',o.tipo,Object.keys(TIPI).map(k=>[k,TIPI[k].bu+' · '+TIPI[k].n]))+fld('Importo (€)','<input data-o="importo" inputmode="decimal" value="'+esc(o.importo==null?'':o.importo)+'">'+vatRow(o))+inp('Scadenza','deadline',o.deadline,'date')+'</div></div>';
 const SC={UX:'Scadenza (deadline)',CNS:'Scadenza',HST:'Scadenza rinnovo',IGY:'Scadenza rinnovo'};
 const colSel=FLOW[o.bu]&&o.col!=='conclusi'?sel('Colonna bacheca','col',colOf('prog',o),FLOW[o.bu].map(k=>[k,COLS.find(c=>c.k===k).s])):'';
 const tog=(f,l)=>'<div class="step"><label class="sw"><input type="checkbox" data-o="'+f+'" '+(o[f]?'checked':'')+'><i></i></label><span class="tx">'+l+'<span class="fac"></span></span></div>';
 const storico=(rows,empty,cur)=>{const RC=cur&&(contabDone(o)||o.bu==='IGY');if(RC)rows=rows.concat([cur]);return '<div class="sec"><h3>'+(RC?'Riepilogo':'Storico rinnovi')+'</h3>'+(rows.length?'<table class="mini storico">'+rows.map(r=>'<tr>'+r.map((c,i)=>'<td'+(i===r.length-1?' class="n"':'')+'>'+c+'</td>').join('')+'</tr>').join('')+'</table>':'<p class="note" style="margin:0">'+empty+'</p>')+'</div>'};
 const EX=o.bu==='UX'?(contabDone(o)?'':sel('Tipo','tipo',o.tipo,[['semplice','Progetto semplice'],['completo','Progetto completo']]))+'<div class="crow eq w">'+inpL(gl('doc','Link preventivo'),'doc',o.doc,'prev','')+inpL(gl('pdf','Link PDF preventivo firmato'),'pdfFirmato',o.pdfFirmato,'job','')+'</div>':o.bu==='CNS'?(PAGO[o.pagamento]?fld('Condizioni di pagamento','<div class="ro">'+esc(PAGO[o.pagamento]())+'</div>','fpag'):'')+fld('Costo orario','<div class="ro">'+(num(o.ore)>0&&num(o.importo)>0?eur(Math.round(num(o.importo)/num(o.ore)*100)/100)+'/h '+esc(vatTxt(o)):'—')+'</div>','fcost')+inpL(gl('sheet','Link foglio ore condiviso '+pacRif(o)),'foglio',o.foglio,'cns','ffog'):'';
 let h=o.bu==='IGY'?'':'<div class="sec"><div class="form">'+(o.bu==='CNS'?comuni(o,'Data di creazione','creato',EX):comuni(o,SC[o.bu],'deadline',EX))+'</div></div>';
 if(o.bu==='UX'){
  const fs=st.fat.filter(f=>f.progettoId===o.id).sort((a,b)=>fOrd(a)-fOrd(b)||(fDate(a)||'').localeCompare(fDate(b)||'')),cs=st.costi.filter(c=>c.progettoId===o.id),cn=d=>String(d||'').replace(' · '+o.cliente,''),T3=o.pagamento==='tre'||o.pagamento==='pers';
  h+='<div class="sec"><h3>Riepilogo</h3>'+(fs.length||cs.length?'<table class="mini">'+fs.map(f=>'<tr data-openfat="'+f.id+'" style="cursor:pointer"><td>'+esc(f.tipo==='extra'?(f.desc||'servizio extra'):f.tipo==='unica'?'fattura':T3&&f.tipo==='acconto'?'Acconto':f.tipo==='golive'?'Secondo acconto (alla pubblicazione)':T3&&f.tipo==='saldo'?(o.pagamento==='tre'?'Saldo (30gg dalla pubblicazione)':'Saldo'):f.tipo==='tranche'?(TRORD[f.tn]||'Acconto'):f.tipo)+'</td><td>'+stBadge(f.stato)+'</td><td>'+fd(fDate(f))+'</td><td class="n">'+eur(f.importo)+VS(f)+'</td><td class="n">'+(f.tipo==='extra'&&f.stato!=='fatta'?'<button class="iconbtn" data-delextra="'+f.id+'" aria-label="Elimina servizio extra">'+ico('x',14)+'</button>':'')+'</td></tr>').join('')+(contabDone(o)?'<tr class="tot"><td>Totale progetto</td><td></td><td><span class="note">creato il '+fd(o.creato)+'</span></td><td class="n"><b>'+eur(num(o.importo))+'</b>'+VS(o)+'</td><td></td></tr>':'')+cs.map(c=>'<tr><td>'+esc(cn(c.desc))+'</td><td><span class="note">costo</span></td><td>'+fd(c.data)+'</td><td class="n cost">'+ecost(c.importo)+VS({})+'</td><td class="n"><button class="iconbtn" data-delcost="'+c.id+'" aria-label="Elimina costo">'+ico('x',14)+'</button></td></tr>').join('')+'</table>':'<p class="note" style="margin:0">Nessuna fattura.</p>')+
   '<div id="addRows"></div><div class="addbtns"><button type="button" class="btn s sm" data-ar="newextra">'+ico('plus',14)+'Aggiungi servizio</button><button type="button" class="btn s sm" data-ar="newcost">'+ico('plus',14)+'Aggiungi costo</button></div></div>';
 }
 if(o.bu==='CNS'){
  const FG=(u,r)=>{u=String(u||'').trim();if(!u)return '';if(!/^https?:\/\//i.test(u))u='https://'+u;return ' <a class="fglk" href="'+esc(u)+'" target="_blank" rel="noopener" title="Foglio ore '+esc(r)+'" aria-label="Apri foglio ore '+esc(r)+'">'+GI.sheet+'</a>'};h+=storico((o.storico||[]).map(r=>[esc(r.rif)+FG(r.foglio,r.rif),esc(r.desc),fd(r.data),r.importo!=null?eur(r.importo)+VS(r.ivaEsc!=null?r:o):'']),'Nessun rinnovo.',[esc(pacRif(o))+FG(o.foglio,pacRif(o)),esc(o.titolo),fd(o.rifData||o.creato),eur(num(o.importo))+VS(o)]);
 }
 if(o.bu==='HST'){const sv=o.servizi||[];
  h+='<div class="sec"><div class="form">'+inp('Contatto email','email',o.email,'email')+inp('Account Hestia','hestia',o.hestia)+inp('Dominio','dominio',o.dominio)+fld('Servizi attivi','<div class="labs">'+HSTSERV.map(x=>'<button type="button" class="pill '+(sv.includes(x)?'on':'')+'" data-serv="'+x+'">'+x+'</button>').join('')+'</div>','w')+'</div></div>';
  if(sv.includes('Dominio'))h+='<div class="sec"><h3>Dominio</h3><div class="form">'+fld('Dati intestatario dominio','<textarea data-o="intestatario">'+esc(o.intestatario||'')+'</textarea>','w')+inp('Costo dominio (€)','costoDominio',o.costoDominio,'num')+'</div>'+tog('domReg','Dominio registrato')+tog('dnsOk','DNS configurati')+'</div>';
  if(sv.includes('Email'))h+='<div class="sec"><h3>Email</h3>'+tog('mailOn','Posta elettronica attivata')+tog('mailCert','Certificato server di posta')+tog('credSalv','Credenziali salvate')+tog('credInv','Credenziali inviate al cliente')+'</div>';
  {const H=o.storico||[];h+=storico(H.slice(0,-1).map(r=>[fd(r.data),esc(r.servizi),eur(r.importo)+VS(r.ivaEsc!=null?r:o)]),'Nessun rinnovo.',[fd(H.length?H[H.length-1].data:(o.attivazione||o.creato)),esc((o.servizi||[]).join(', ')),eur(num(o.importo))+VS(o)])}
 }
 if(o.bu==='IGY'){
  {const v=String(o.apriporta||'').trim();if(v&&!/^\d+$/.test(v)){if(/DA DISATTIVARE/i.test(v))o.apriportaStato='DA DISATTIVARE';else if(/^NO$/i.test(v))o.apriportaStato='NO';o.apriporta=v.replace(/\D/g,'')}if(/^\d+$/.test(String(o.apriporta||''))&&!o.apriportaStato)o.apriportaStato='SI'}
  const recMail=k=>{const lr=L.recensione,t=IGYREC.split('{nome}').join(String(o.cliente||'').trim()).replace('{link_recensione}',lr||'[DA COMPILARE]'),i=t.indexOf('\n');return '<div class="wlbox" id="'+k+'Box"'+bzH(k)+'><div class="wlh"><span class="wlbtn"><button type="button" class="btn s sm" data-mcopy="'+k+':s">Copia oggetto</button><button type="button" class="btn s sm" data-mcopy="'+k+':b">Copia testo</button></span></div>'+(lr?'':'<p class="wlmiss" id="'+k+'Miss">Manca: link della recensione (Impostazioni → IGY → Link esterni IGY)</p>')+'<div class="wlsub" id="'+k+'Sub">'+esc(t.slice(0,i))+'</div><pre class="wltxt" id="'+k+'Txt">'+esc(t.slice(i).replace(/^\n+/,''))+'</pre></div>'},bzB=k=>'<button type="button" class="btn s sm" data-bz="'+k+'" aria-expanded="'+!!(ui.bz&&ui.bz[k])+'" aria-controls="'+k+'Box">Bozza email</button>',bzH=k=>(ui.bz&&ui.bz[k])?'':' hidden',pagSw=(F2,per)=>fatRow(o,per),F2=igyFat(o),opt=(f,l,vals)=>fld(l,'<select data-o="'+f+'">'+vals.map(v=>'<option value="'+v+'"'+((o[f]||'')===v?' selected':'')+'>'+(v||'—')+'</option>').join('')+'</select>'),lkf=(l,f,k)=>inpL(l,f,o[f],k).replace('<div class="fld w">','<div class="fld w'+(String(o[f]||'').trim()?'':' lkpend')+'">');
  {const L1=contabDone(o)||!!(o.pagFuori&&Object.values(o.pagFuori).some(Boolean)),idS=o.igyId&&st.prog.some(x=>x!==o&&x.bu==='IGY'&&String(x.cliente||'').trim().toLowerCase()===String(o.cliente||'').trim().toLowerCase())?' <span class="cid">'+esc(o.igyId)+'</span>':'';h+='<div class="sec"><div class="form">'+(L1?'<div class="fld w"><div class="cliname">'+esc(o.cliente)+idS+'</div></div>':fld('Cliente'+idS,'<input data-o="cliente" value="'+esc(o.cliente||'')+'">','w'))+sel('Tipologia','igyTipo',o.igyTipo||'fisso',[['fisso','Coworker fisso'],['occasionale','Coworker occasionale']])+sel(igyLab(o.igyTipo),'servizio',o.servizio||o.titolo,IGYSERV[o.igyTipo||'fisso'].map(x=>[x[0],x[0]]))+(L1?'':fld('Importo (€)','<input data-o="importo" inputmode="decimal" value="'+esc(o.importo==null?'':o.importo)+'">'+'<span class="note vnote">'+vatTxt(o)+'</span>'))+inp('Data inizio contratto','attivazione',o.attivazione||o.inizio,'date')+inp(SC.IGY,'deadline',o.deadline,'date')+fld('Note','<textarea data-o="note">'+esc(o.note||'')+'</textarea>','w')+'</div>'}
  h+='<h4 class="subh">Accessi e comunicazioni</h4><div class="form f3">'+opt('chiave',IGYACC.find(a=>a[0]==='chiave')[1],IGYACC.find(a=>a[0]==='chiave')[2])+opt('allarme',IGYACC.find(a=>a[0]==='allarme')[1],IGYACC.find(a=>a[0]==='allarme')[2])+opt('calendario',IGYACC.find(a=>a[0]==='calendario')[1],IGYACC.find(a=>a[0]==='calendario')[2])+opt('wifi',IGYACC.find(a=>a[0]==='wifi')[1],IGYACC.find(a=>a[0]==='wifi')[2])+fld('Wifi utente','<input data-o="wifiUser" autocomplete="off" autocapitalize="off" spellcheck="false" value="'+esc(o.wifiUser||'')+'">')+fld('Wifi password','<input data-o="wifiPass" autocomplete="off" autocapitalize="off" spellcheck="false" value="'+esc(o.wifiPass||'')+'">')+'<div class="w aprow">'+opt('apriportaStato',IGYACC.find(a=>a[0]==='apriportaStato')[1],IGYACC.find(a=>a[0]==='apriportaStato')[2])+fld('Posizione apriporta','<input data-o="apriportaPos" data-num inputmode="numeric" value="'+esc(o.apriportaPos||'')+'">')+fld('Codice apriporta','<input data-o="apriporta" data-num inputmode="numeric" value="'+esc(o.apriporta||'')+'">')+'</div>'+'</div>'+'<h4 class="subh" id="igyDocs">Documenti</h4><div class="form">'+lkf(gl('pdf','Contratto firmato (Drive)'),'contratto','job')+lkf(gl('pdf','Scansione documento (Drive)'),'scansione','job')+'</div>'+'</div>';
  if(o.col==='conclusi'||o.offStart){const nf=openFat(o),OG={d:igyOffReq(o).filter(x=>x.ok).length,t:igyOffReq(o).length},acc=IGYACC.filter(a=>/^(SI|DA .+)$/.test(o[a[0]]||'')).map(a=>a[1]+' ('+String(o[a[0]]).toLowerCase()+')'),line=(ok,t)=>'<div class="step stl '+(ok?'ok':'ko')+'"><span class="stk" aria-hidden="true">'+(ok?'✓':'✕')+'</span><span class="tx"><b>'+t+'</b><span class="sr-only">'+(ok?' (fatto)':' (da fare)')+'</span></span></div>',sw=(f,l,req)=>'<div class="step"><label class="sw'+(req&&!o[f]?' req':'')+'"><input type="checkbox" data-o="'+f+'" '+(o[f]?'checked':'')+'><i></i></label><span class="tx">'+l+'</span></div>';
   const chR=/^DA RESTITUIRE/.test(o.chiave||''),lr=L.recensione,t=IGYSAL.split('{nome}').join(String(o.cliente||'').trim()).split('{servizio}').join(o.servizio||o.titolo||'').replace('{chiave_frase}',chR?'\nSe hai ancora la chiave del cancellino, lasciala pure in ufficio.\n':'').replace('{link_recensione}',lr||'[DA COMPILARE]'),ti=t.indexOf('\n');
   h+='<div class="sec"><h3>SOP 🐝 '+SOPFULL.igy_offboarding+'<span class="sp"></span>'+sbar(OG)+'<span class="badge '+(OG.d===OG.t?'g':'')+'">'+OG.d+'/'+OG.t+'</span></h3>'+ordM('igy_offboarding',PM0('acc')+autoRow(!acc.length,SL('igy_offboarding','acc','Metti a NO tutti gli accessi'),acc.length?acc.join(', '):'automatico','<button type="button" class="btn s sm" data-goacc>Vai agli accessi</button>')+PM0('fat')+fatRow(o)+PM0('rec')+sw('recensione',SL('igy_offboarding','rec','Chiedi recensione'),1).replace('</span></div>','</span>'+bzB('rec2')+'</div>')+recMail('rec2')+PM0('saluto')+sw('salutoMail',SL('igy_offboarding','saluto','Invia email di saluto')+'<span class="fac"></span>',0).replace('</span></div>','</span>'+bzB('sal')+'</div>')+'<div class="wlbox" id="salBox"'+bzH('sal')+'><div class="wlh"><span class="wlbtn"><button type="button" class="btn s sm" data-salcopy="s">Copia oggetto</button><button type="button" class="btn s sm" data-salcopy="b">Copia testo</button></span></div>'+(lr?'':'<p class="wlmiss" id="salMiss">Manca: link della recensione (Impostazioni → IGY → Link esterni IGY)</p>')+'<div class="wlsub" id="salSub">'+esc(t.slice(0,ti))+'</div><pre class="wltxt" id="salTxt">'+esc(t.slice(ti).replace(/^\n+/,'').replace(/\n{3,}/g,'\n\n'))+'</pre></div>')+'</div>'}
  if(curPer(o)>0&&o.col!=='conclusi')h+='<div class="sec"><h3>SOP 🐝 '+SOPFULL.igy_rinnovo+'<span class="sp"></span>'+(()=>{const r=igyRnReq(o),d=r.filter(x=>x.ok).length;return sbar({d,t:r.length})+'<span class="badge '+(d===r.length?'g':'')+'">'+d+'/'+r.length+'</span>'})()+'</h3>'+ordM('igy_rinnovo',PM0('fatc')+autoRow(igyFat(o).fat!=='NO',SL('igy_rinnovo','fatc','Fattura del rinnovo creata'),igyFat(o).fat==='NO'?'si crea con Rinnova':'','')+PM0('pag')+pagSw(igyFat(o),curPer(o))+PM0('mail')+(curPer(o)>0?(()=>{const ok=o.rnMailPer===curPer(o),H=o.storico||[],st0=H.length?H[H.length-1].data:(o.attivazione||o.inizio),nm=String(o.cliente||'').trim(),t=IGYRN.split('{nome}').join(nm).split('{servizio_nuovo}').join(o.servizio||o.titolo||'').replace('{periodo}',fmtRange(st0,o.deadline)||fd(o.deadline)).replace('{fine}',fd(o.deadline)).replace('{importo}',eur(num(o.importo))+' '+vatTxt(o)),i=t.indexOf('\n');return '<div class="step"><label class="sw'+(ok?'':' req')+'"><input type="checkbox" data-rnmail'+(ok?' checked':'')+'><i></i></label><span class="tx">'+SL('igy_rinnovo','mail','Invia email di conferma rinnovo')+'</span>'+bzB('rn')+'</div><div class="wlbox" id="rnBox"'+bzH('rn')+'><div class="wlh"><span class="wlbtn"><button type="button" class="btn s sm" data-rncopy="s">Copia oggetto</button><button type="button" class="btn s sm" data-rncopy="b">Copia testo</button></span></div><div class="wlsub" id="rnSub">'+esc(t.slice(0,i))+'</div><pre class="wltxt" id="rnTxt">'+esc(t.slice(i).replace(/^\n+/,''))+'</pre></div>'})():''))+'</div>';
  h+='<div class="sec"><h3>SOP 🐝 '+SOPFULL.igy_onboarding+'<span class="sp"></span>'+(()=>{const r=igyOnReq(o),d=r.filter(x=>x.ok).length;return sbar({d,t:r.length})+'<span class="badge '+(d===r.length?'g':'')+'">'+d+'/'+r.length+'</span>'})()+'</h3>'+ordM('igy_onboarding',PM0('docs')+(()=>{const T=v=>String(v||'').trim(),m=[!T(o.contratto)?'contratto':'',!T(o.scansione)?'scansione':''].filter(Boolean);return autoRow(!m.length,'Contratto e scansione caricati',m.length?'manca: '+m.join(' e '):'','<button type="button" class="btn s sm" data-godoc>Vai ai documenti</button>')})()+PM0('pag')+pagSw(igyFat(o,0),0)+PM0('welcome')+'<div class="step"><label class="sw"><input type="checkbox" data-o="welcome" '+(o.welcome?'checked':'')+'><i></i></label><span class="tx">'+SL('igy_onboarding','welcome','Invia welcome email')+'<span class="fac"></span></span>'+bzB('wl')+'</div><div class="wlbox" id="wlBox"'+bzH('wl')+'><div class="wlh"><span class="wlbtn"><button type="button" class="btn s sm" data-wlcopy="s">Copia oggetto</button><button type="button" class="btn s sm" data-wlcopy="b">Copia testo</button></span></div><p class="wlmiss" id="wlMiss" hidden></p><div class="wlsub" id="wlSub"></div><pre class="wltxt" id="wlTxt"></pre></div>'+PM0('rec')+'<div class="step"><label class="sw"><input type="checkbox" data-o="recensione" '+(o.recensione?'checked':'')+'><i></i></label><span class="tx">'+SL('igy_onboarding','rec','Chiedi recensione')+'<span class="fac"></span></span>'+bzB('rec')+'</div>'+recMail('rec')+PM0('referral')+tog('referral',SL('igy_onboarding','referral','Chiedi referral'))+PM0('newsletter')+tog('newsletter',SL('igy_onboarding','newsletter','Aggiungi email alla newsletter (Brevo)'))+PM0('gadget')+tog('gadget',SL('igy_onboarding','gadget','Consegna gadget omaggio')))+'</div>';
  {const H=o.storico||[],cs0=H.length?H[H.length-1].data:(o.inizio||o.attivazione||o.creato);ui._sti=0;h+=storico(H.slice(0,-1).map((r,i)=>[esc(r.servizio),(rangeIt(r.data,r.al||(H[i+1]?addDays(H[i+1].data,-1):o.deadline))||fd(r.data))+(r.nota?'<span class="stnota">'+esc(r.nota)+'</span>':''),eur(r.importo)+VS(r.ivaEsc!=null?r:o)]),'Nessun rinnovo.',[esc(o.servizio||o.titolo),(rangeIt(cs0,o.deadline)||fd(cs0))+(H.length&&H[H.length-1].nota?'<span class="stnota">'+esc(H[H.length-1].nota)+'</span>':''),eur(num(o.importo))+VS(o)]).replace('<div class="sec">','<div class="sec srie">').replace(/<tr>/g,()=>{const i=ui._sti++;return H.length&&i<H.length?'<tr class="sted" data-sth="'+i+'" tabindex="0" title="Modifica riga">':'<tr>'})}
 }
 if(o.parentId){const q=find('prog',o.parentId);h+='<div class="sec"><p class="note" style="margin:0">Creato insieme al progetto UX '+(q?'<b>'+esc(q.cliente)+'</b> · '+esc(q.titolo):'')+': la contabilizzazione segue quel progetto.</p></div>'}
 if(o.bu!=='IGY')h+=sopSec(o,o.sop);
 if(o.bu==='UX'&&(o.endStart||o.col==='conclusi'))h+=endSec(o);
 if(o.bu==='CNS'){if(curPer(o)>0&&o.col!=='conclusi')h+=phaseSec(o,'pac_rinnovo',pacRnReq(o));if(o.offStart||o.col==='conclusi')h+=phaseSec(o,'pac_off',pacOffReq(o),pacMail(o))}
 return secOrder(h);
}
function fProg(o){const c=o.col,fin=c==='conclusi',endS=o.bu==='UX'?o.endStart:o.offStart,B=(d,l,v)=>'<button class="btn '+(v||'s')+'" data-d="'+d+'">'+l+'</button>',pm=['UX','CNS','IGY'].includes(o.bu)?prevMiss(o).length:0,CH={UX:'Chiudi progetto',CNS:'Chiudi pacchetto',IGY:'Chiudi contratto'}[o.bu];let f='';
 if(!fin&&endS){if(['UX','CNS','IGY'].includes(o.bu)&&!sopPending(o))f+=B('archivia','Archivia progetto','p');return f+'<button class="btn d" data-d="del">Elimina</button>'}
 if(!fin&&!pm){const P=[],S=[];
  if(o.bu==='UX'){if(c==='standby'){P.push(B('mvDoing','Riporta in sviluppo','p'));S.push(B('chiudi',CH))}else{P.push(B('chiudi',CH,'p'));S.push(B('mvStandby','Metti in attesa'))}}
  if(o.bu==='CNS'){P.push(B('rinnovaCns','Rinnova','p'));S.push(c==='doing'?B('mvRic','Riporta nei pacchetti attivi'):B('mvDoing','Sposta in sviluppo'));S.push(B('chiudi',CH))}
  if(o.bu==='IGY'){if((o.igyTipo||'fisso')==='fisso'){P.push(B('rinnovaIgy','Rinnova','p'));S.push(B('chiudi',CH))}else{P.push(B('chiudi',CH,'p'));S.push(B('rinnovaIgy','Rinnova'))}}
  f+=P.join('')+S.join('')}
 return f+'<button class="btn d" data-d="del">Elimina</button>';
}

function dFat(o){
 const rg=(o.righe||[]).length?'<div class="sec"><h3>Righe da listino</h3><table class="mini">'+o.righe.map(r=>'<tr><td><b>'+esc(r.cod)+'</b> '+esc(r.nome)+'</td><td class="n">'+String(r.qta).replace('.',',')+' ×</td><td class="n">'+eur(r.prezzo)+'</td></tr>').join('')+'</table></div>':'';
 const FS=o.stato==='fatta',E=FS&&ui.fatEdit===o.id,F=FS&&!E,C=o.stato==='contab',isNew=!st.fat.includes(o),RO=(l,v,c)=>fld(l,'<div class="ro">'+v+'</div>',c);
 const cli=FS?RO('Cliente',esc(o.cliente||'—')):inp('Cliente','cliente',o.cliente),
  desc=F?RO('Descrizione',esc(o.desc||'—'),'fdesc'):inp('Descrizione','desc',o.desc,'','fdesc'),
  bu=isNew&&!o.progettoId?sel('Business unit','bu',o.bu,Object.keys(BU).map(k=>[k,k+' · '+BU[k].n])):'',
  nr=F?RO('Numero FIC',esc(o.numero||'—')):'<div class="fld"><label for="em_n">Numero FIC</label><input id="em_n" data-o="numero" value="'+esc(o.numero||'')+'"'+(C?' disabled':'')+'>'+(C?'<span class="note">prima sposta in da emettere</span>':'')+'</div>',
  imp=F?RO('Importo',eur(num(o.importo))+VS(o)):fld('Importo (€)','<input data-o="importo" inputmode="decimal" value="'+esc(o.importo==null?'':o.importo)+'">'+vatRow(o)),
  dp=F?RO('Data prevista',o.data?fd(o.data):'—'):inp('Data prevista','data',o.data,'date'),
  em=F?RO('Data emissione',o.emessa?fd(o.emessa):'—'):'<div class="fld"><label for="em_d">Data emissione</label><input type="date" id="em_d" data-o="emessa" value="'+esc(o.emessa||(o.stato==='dafare'?today():''))+'"'+(C?' disabled':'')+'></div>',
  ok=FS&&o.incassata,inc=fld('Incassata','<label class="pagsw"><span class="sw"><input type="checkbox" data-o="incassata"'+(ok?' checked':'')+(FS?'':' disabled')+'><i></i></span><b class="'+(ok?'pok':FS?'pko':'pdis')+'">'+(ok?'Sì':'No')+'</b></label>');
 return rg+'<div class="sec"><div class="form fu'+(bu?' fub':'')+'">'+bu+cli+desc+nr+imp+dp+em+inc+(o.stato==='dafare'?emGroupHtml(o):'')+fld('Note','<textarea data-o="note">'+esc(o.note||'')+'</textarea>','w')+'</div></div>'+
 (o.progettoId&&find('prog',o.progettoId)?'<p class="note">Collegata al progetto '+esc(find('prog',o.progettoId).titolo)+'.</p>':'');
}

/* ---------- azioni sul modello dati ---------- */
/* Fatture IGY e HST: al posto di periodo/rinnovo il periodo coperto, gg mmm — gg mmm (con l'anno se a cavallo di due anni) */
const MESI3=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
function perRange(x){let a=x.dal,b=x.al;const p=x.progettoId&&find('prog',x.progettoId);if(x.bu==='HST'){if(!/^(periodo|rinnovo)$/.test(x.tipo||''))return '';a=a||x.data;if(a&&!b)b=addDays(addMonths(a,(p&&p.cadenza)||12),-1)}else if((!a||!b)&&p){/* IGY: storico[i] = periodo i (l'ultimo è quello in corso) */const per=x.per||0,h=p.storico||[],st0=h[per]?h[per].data:(p.attivazione||p.inizio);a=a||st0;b=b||(per===curPer(p)?p.deadline:(h[per+1]?addDays(h[per+1].data,-1):(h[per]&&h[per].al)||''))}return fmtRange(a,b)}
/* periodo mostrato nell'app: gg/mm/aaaa → gg/mm/aaaa (fatture ed email restano in parole con fmtRange) */
const rangeIt=(a,b)=>a&&b?fd(a)+' → '+fd(b):'';
function fmtRange(a,b,Y){if(!a||!b)return '';const y=Y||a.slice(0,4)!==b.slice(0,4),f=d=>{const z=d.split('-');return z[2]+' '+MESI3[+z[1]-1]+(y?' '+z[0]:'')};return f(a)+' — '+f(b)}
function fatDesc(x){return x.desc}
function fatTipo(x){const D=String(x.desc||'');if(x.tipo==='golive'||x.tipo==='tranche')return '';if(x.bu==='HST')return '';if(/\bdal\b/i.test(D)&&(x.bu==='IGY'||x.bu==='HST'))return '';if(x.tipo&&new RegExp('^'+x.tipo,'i').test(D))return '';if(x.bu==='IGY'||x.bu==='HST'){const r=perRange(x);if(r&&!D.includes(r))return ' <span class="note">· '+r+'</span>';if(r)return ''}if(x.tipo&&new RegExp('\\b'+x.tipo+'\\b','i').test(D))return '';return x.tipo&&x.tipo!=='unica'?' <span class="note">· '+esc(x.tipo)+'</span>':''}
function addFatRef(f){let D=String(f.desc||'').replace(/\s·\s(acconto|saldo)$/i,'').replace(/\s·\s\d{2} [a-z]{3}( \d{4})? — \d{2} [a-z]{3}( \d{4})?$/i,'').trim();const T=f.tipo||'',cap=w=>w.charAt(0).toUpperCase()+w.slice(1);
 if(f.bu==='UX'&&/^(acconto|saldo|extra)$/.test(T)&&!new RegExp('^'+T,'i').test(D))D=cap(T)+' '+D;
 if(f.bu==='UX'&&T==='golive'&&!/^Secondo acconto/i.test(D))D='Secondo acconto '+D.replace(/^Go-live /i,'');
 if(f.bu==='CNS'){if(f.progettoId&&!/RIF\s?\d/i.test(D)){const p=find('prog',f.progettoId);if(p)D+=' '+pacRif(p)}if(T==='rinnovo'&&!/^Rinnovo/i.test(D))D='Rinnovo '+D}
 if(f.bu==='HST'&&/^(periodo|rinnovo)$/.test(T)&&!/omaggio/i.test(D)&&(!/^Rinnovo annuale /.test(D)||/servizi hosting$/.test(D))){const p=f.progettoId&&find('prog',f.progettoId),sv=p?((p.servizi&&p.servizi.length?p.servizi:(p.righe||[]).map(r=>r.nome).filter(Boolean)).join(', ')||p.titolo):'';D='Rinnovo annuale '+(sv||D.replace(/ dal .*$/,''))}
 if(f.bu==='IGY'&&!/\bdal\b/i.test(D)){const r=perRange(f);if(r)D+=' dal '+r.replace(' — ',' al ')}
 f.desc=D}
function newFat(p,tipo,imp,stato,data,desc,per){desc=desc||(p?p.titolo:'');if(p&&p.bu==='CNS'&&!/RIF\s?\d/i.test(desc))desc+=' '+pacRif(p);st.fat.push({id:uid(),per:per!=null?per:(p?curPer(p):0),progettoId:p?p.id:null,cliente:p?p.cliente:'',bu:p?p.bu:'UX',desc,tipo,importo:imp,stato,data,emessa:stato==='fatta'?data:'',numero:'',incassata:false});try{const nf=st.fat[st.fat.length-1];addFatRef(nf);nf.refOk4=1}catch(e){}}
function makeProject(src){
 const t=TIPI[src.tipo],d=addDays(today(),st.set.settimane*7);
 const oreV=(src.voci||[]).reduce((a,v)=>a+(v.ore!=null&&v.ore!==''?num(v.ore):0),0);
 const p={id:uid(),bu:t.bu,tipo:src.tipo,sop:t.sop,cliente:src.cliente,titolo:src.titolo,importo:src.importo,ore:src.tipo==='pac'?(oreV||15):(st.set.tariffa>0?Math.round(src.importo/st.set.tariffa*10)/10:0),deadline:src.tipo==='hosting'?addMonths(today(),12):src.tipo==='coworker'?addMonths(today(),1):d,cadenza:src.tipo==='hosting'?12:src.tipo==='coworker'?1:null,igyTipo:src.tipo==='coworker'?'fisso':undefined,...(src.tipo==='coworker'?{chiave:'DA CONSEGNARE',calendario:'DA ATTIVARE',wifi:'DA ATTIVARE',apriportaStato:'DA ATTIVARE'}:{}),stato:'attivo',col:'accettati',labels:[],pos:Date.now(),firmato:false,note:src.note||'',pot:5,pri:'p3',checks:{},log:[],rif:'01',preventivoId:src.prevId||null,creato:today()};
 st.prog.push(p);

 return p;
}
function snapshot(){const s=JSON.stringify(st);return()=>{st=JSON.parse(s)}}

/* ---------- binding vista ---------- */
function bindMain(r){
 const m=$('main');
 const segPlace=(g,b,anim)=>{const i=g.querySelector('.sind');if(!i||!b)return;i.classList.toggle('noanim',!anim);i.style.width=b.offsetWidth+'px';i.style.transform='translateX('+b.offsetLeft+'px)';g.classList.add('ready');
  const l=b.offsetLeft,r=l+b.offsetWidth;if(l<g.scrollLeft||r>g.scrollLeft+g.clientWidth)g.scrollTo({left:l-24,behavior:anim?'smooth':'auto'})};
 m.querySelectorAll('.seg').forEach(g=>{segPlace(g,g.querySelector('button.on'),false);if(g.querySelector('label.segsrch.open')){requestAnimationFrame(()=>{g.scrollLeft=g.scrollWidth});}else if(ui.segX&&ui.segX[g.querySelector('[data-seg]')?.dataset.seg])g.scrollLeft=ui.segX[g.querySelector('[data-seg]').dataset.seg];fade(g);g.addEventListener('scroll',()=>fade(g),{passive:true})});
 const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
 m.querySelectorAll('[data-seg]').forEach(b=>b.onclick=()=>{const g=b.closest('.seg'),k=b.dataset.seg,v=b.dataset.v;if(b.classList.contains('on'))return;
  g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));if(g.classList.contains('segbu'))g.dataset.on=v;segPlace(g,b,true);ui.segX=ui.segX||{};ui.segX[k]=g.scrollLeft;
  setTimeout(()=>{if(k==='imp')ui.impTab=v;else if(k==='period')ui.period=v;else ui.filter[k]=v;if(k==='boardbu')ui.jump='lead';render()},RM?0:300)});
 m.querySelectorAll('[data-sopen]').forEach(b=>b.onclick=()=>{ui.sOpen=ui.sOpen||{};ui.sOpen[b.dataset.sopen]=1;render();const n=m.querySelector('[data-q="'+b.dataset.sopen+'"]');n&&n.focus()});
 m.querySelectorAll('.segsrch [data-q]').forEach(i=>i.addEventListener('blur',()=>setTimeout(()=>{if(!i.value.trim()&&!(document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.q===i.dataset.q)&&ui.sOpen&&ui.sOpen[i.dataset.q]){ui.sOpen[i.dataset.q]=0;render()}},150)));
 m.querySelectorAll('[data-q]').forEach(i=>i.oninput=()=>{ui.q[i.dataset.q]=i.value;const pos=i.selectionStart;render();const n=m.querySelector('[data-q="'+i.dataset.q+'"]');n.focus();n.setSelectionRange(pos,pos)});
 m.querySelectorAll('[data-grp]').forEach(t=>t.onclick=()=>{ui.open[t.dataset.grp]=!ui.open[t.dataset.grp];render()});
 m.querySelectorAll('[data-newnotula]').forEach(b=>b.onclick=()=>notulaDialog());
 m.querySelectorAll('[data-notula]').forEach(t=>t.onclick=e=>{if(e.target.closest('button'))return;notulaDialog(st.notule.find(n=>n.id===t.dataset.notula))});
 m.querySelectorAll('[data-open]').forEach(t=>t.onclick=e=>{if(e.target.closest('button,label,input,a'))return;const [k,id]=t.dataset.open.split(':');ui.fatOpen=!!t.dataset.fid;try{openDrawer(k,id)}finally{ui.fatOpen=false}});
 m.querySelectorAll('[data-mod]').forEach(b=>b.onclick=()=>{const mo=st.modelli.find(x=>x.id===b.dataset.mod);const ld=ui.fromLead&&find('prev',ui.fromLead);ui.modello=mo.id;ui.draft={leadId:ld?ld.id:null,cliente:ld?ld.cliente:'',titolo:ld&&ld.titolo?ld.titolo:mo.nome.replace(/^(UX|PAC|CNS|HST|IGY)\s+/,'').replace(/\s*Nome Cliente\s*/i,' ').trim(),tipo:mo.tipo,importo:ld&&ld.importo?ld.importo:'',ore:mo.tipo==='pac'?10:'',follow:secondWed(),note:ld?ld.note||'':'',doc:''};render()});
 const fc=$('f_cliente');if(fc)fc.oninput=()=>{$('fName').textContent=nomeFile(st.modelli.find(x=>x.id===ui.modello),fc.value)};
 m.querySelectorAll('[data-copyname]').forEach(b=>b.onclick=()=>copyText($('fName').textContent));
 m.querySelectorAll('[data-fmove]').forEach(b=>b.onclick=()=>{const f=find('fat',b.dataset.fmove);if(b.dataset.to==='fatta')return emitDialog(f);const u=snapshot();f.stato=b.dataset.to;if(f.stato==='fatta'&&!f.emessa)f.emessa=today();save();render();toast(CL(f)+(b.dataset.to==='fatta'?'Fattura emessa':'Riportata in Da emettere'),u)});
 m.querySelectorAll('[data-incassa]').forEach(b=>b.onclick=()=>{const f=find('fat',b.dataset.incassa),u=snapshot();f.incassata=true;save();render();toast(CL(f)+'Segnata come incassata',u)});
 m.querySelectorAll('[data-newpick]').forEach(b=>b.onclick=()=>newPick());
 m.querySelectorAll('[data-newprev]').forEach(b=>b.onclick=()=>{ui.draft=null;ui.modello=null;ui.fromLead=null;prevDialog()});
 m.querySelectorAll('[data-newprog]').forEach(b=>b.onclick=()=>actionDialog(({UX:'ux',CNS:'pac',HST:'hst',IGY:'igy'})[b.dataset.newprog]));
 m.querySelectorAll('[data-newfat]').forEach(b=>b.onclick=()=>{ui.newObj={id:uid(),progettoId:null,cliente:'',bu:'UX',desc:'',tipo:'unica',importo:0,stato:b.dataset.newfat,data:today(),emessa:b.dataset.newfat==='fatta'?today():'',numero:'',incassata:false};openDrawer('fat',null,true)});
 m.querySelectorAll('[data-newcost]').forEach(b=>b.onclick=()=>{ui.newCostBu=b.dataset.newcost;costDialog()});
 m.querySelectorAll('[data-delcost]').forEach(b=>b.onclick=()=>delCost(b.dataset.delcost));
 m.querySelectorAll('[data-dir]').forEach(i=>i.onchange=()=>{const id=(i.value.match(/folders\/([\w-]{20,})/)||i.value.match(/[?&]id=([\w-]{20,})/)||i.value.match(/^([\w-]{20,})$/)||[])[1]||'';if(i.value&&!id)return toast('Link non riconosciuto: incolla il link di una cartella Drive');st.set.dirs=st.set.dirs||{};st.set.dirs[YEAR]=st.set.dirs[YEAR]||{};st.set.dirs[YEAR][i.dataset.dir]=id;if(i.dataset.dir==='prev')st.set.cartella=id;save();render();toast('Cartella salvata')});
 m.querySelectorAll('[data-setjob]').forEach(i=>i.onchange=()=>{const id=(i.value.match(/folders\/([\w-]{20,})/)||i.value.match(/[?&]id=([\w-]{20,})/)||i.value.match(/^([\w-]{20,})$/)||[])[1]||'';if(i.value&&!id)return toast('Link non riconosciuto: incolla il link di una cartella Drive');st.set.job=id;save();toast('Cartella JOB salvata')});
 m.querySelectorAll('[data-setfolder]').forEach(i=>i.onchange=()=>{const id=(i.value.match(/folders\/([\w-]{20,})/)||i.value.match(/[?&]id=([\w-]{20,})/)||i.value.match(/^([\w-]{20,})$/)||[])[1]||'';if(i.value&&!id)return toast('Link non riconosciuto: incolla il link di una cartella Drive');st.set.cartella=id;save();toast('Cartella salvata')});
 m.querySelectorAll('[data-pact]').forEach(i=>i.onchange=()=>{const t=pacT()[+i.dataset.pact],v=num(i.value);if(!(v>0))return toast('Valore non valido: scrivi un numero');t[i.dataset.k]=v;save();m.querySelector('[data-pacp="'+i.dataset.pact+'"]').textContent=eur(t.ore*t.rate);toast('Impostazione salvata')});
 m.querySelectorAll('[data-set]').forEach(i=>i.onchange=()=>{st.set[i.dataset.set]=num(i.value);save();toast('Impostazione salvata')});
 m.querySelectorAll('[data-igyp]').forEach(i=>i.onchange=()=>{st.set.igyPrezzi=st.set.igyPrezzi||{};const v=i.value.trim();if(v==='')delete st.set.igyPrezzi[i.dataset.igyp];else st.set.igyPrezzi[i.dataset.igyp]=num(v);save();toast('Prezzo salvato')});
  m.querySelectorAll('[data-lnk]').forEach(i=>i.onchange=()=>{const v=i.value.trim();if(v&&!/^https:\/\//.test(v))return toast('Il link deve iniziare con https://');st.set.links=st.set.links||{};st.set.links[i.dataset.lnk]=v;save();toast('Link salvato')});
 {const lf=$('lnkFile');if(lf)lf.onchange=e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{let j;try{j=JSON.parse(rd.result)}catch(er){return toast('File non valido: «'+f.name+'» non è il file dei link o è danneggiato. Serve powerme-links.json.')}const u=snapshot();let n=0;st.set.links=st.set.links||{};Object.entries(j.links||{}).forEach(([k,v])=>{if(/^https:\/\//.test(v)){st.set.links[k]=v;n++}});Object.entries(j.modelli||{}).forEach(([id,d])=>{const mo=st.modelli.find(x=>x.id===id);if(mo&&d){mo.doc=d;n++}});if(j.cartella){st.set.cartella=j.cartella;st.set.dirs=st.set.dirs||{};st.set.dirs[YEAR]=st.set.dirs[YEAR]||{};if(!st.set.dirs[YEAR].prev)st.set.dirs[YEAR].prev=j.cartella;n++}save();render();toast(n+' link importati',u)};rd.onerror=()=>toast(fileErr([['open',f.name]]));rd.readAsText(f);lf.value=''}}
 m.querySelectorAll('[data-mf]').forEach(i=>i.onchange=()=>{const mo=st.modelli[+i.dataset.mi];if(i.dataset.mf==='doc'){mo.doc=docId(i.value);if(i.value&&!mo.doc)return toast('Link non riconosciuto: incolla il link di un documento Google')}else mo[i.dataset.mf]=i.value;save();toast('Modello salvato')});
 m.querySelectorAll('[data-delmod]').forEach(b=>b.onclick=()=>{const u=snapshot();st.modelli.splice(+b.dataset.delmod,1);save();render();toast('Modello eliminato',u)});
 m.querySelectorAll('[data-colsop]').forEach(t=>t.onchange=()=>{st.colSop=st.colSop||{};st.colSop[t.dataset.colsop]=t.value.split('\n').map(x=>x.trim()).filter(Boolean);save();toast('SOP colonna salvata')});
 m.querySelectorAll('[data-sop]').forEach(t=>t.onchange=()=>{st.sops[t.dataset.sop].steps=t.value.split('\n').filter(x=>x.trim()).map(l=>{const p=l.split('|').map(x=>x.trim());return S(p.length>1?p[0]:'Generale',p.length>1?p[1]:p[0],p[2]||'')});save();toast('SOP salvata')});
 m.querySelectorAll('[data-resetsop]').forEach(b=>b.onclick=()=>{const u=snapshot();st.sops[b.dataset.resetsop]=JSON.parse(JSON.stringify(DEF_SOPS[b.dataset.resetsop]));save();render();toast('SOP riportata ai passi iniziali',u)});
 m.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>act(b.dataset.act,b));
 m.querySelectorAll('[data-jarr]').forEach(b=>b.onclick=()=>{const bs=[...m.querySelectorAll('[data-jump]')];if(!bs.length)return;let i=bs.findIndex(x=>x.classList.contains('on'));i=Math.max(0,Math.min(bs.length-1,(i<0?0:i)+(+b.dataset.jarr)));bs[i].click();const nb=m.querySelectorAll('[data-jump]')[i];nb&&nb.scrollIntoView({inline:'nearest',block:'nearest',behavior:'smooth'})});
 fitHeaders();
}
function keepDraft(){const d=ui.draft;if(!d)return;['cliente','titolo','tipo','follow','note','importo','ore','doc'].forEach(k=>{const e=$('f_'+k);if(e)d[k]=e.value});if($('f_ivaEsc'))Object.assign(d,vatGet('f'))}
function delCost(id){const u=snapshot();const dc=(st.costi.find(c=>c.id===id)||{}).desc||'';st.costi=st.costi.filter(c=>c.id!==id);save();if(dState)openDrawer(dState.k,dState.id);else render();toast(CL(dState&&dState.id?find('prog',dState.id):null)+'Costo «'+String(dc).split(' · ')[0]+'» eliminato',u)}
function nextRinnovo(f){const p=f.progettoId&&find('prog',f.progettoId);if(!p||p.bu!=='HST'||!/^(rinnovo|periodo)$/.test(f.tipo||'')||p.col==='conclusi'||p.stato==='disattivato')return;const nd=addMonths(f.data||p.deadline||today(),p.cadenza||12);if(st.fat.some(x=>x.progettoId===p.id&&x.tipo==='rinnovo'&&x.stato!=='fatta'))return;p.deadline=nd;newFat(p,'rinnovo',num(f.importo),'contab',nd,'',(f.per||0)+1)}
function fixIgyDemo(){st.prog.forEach(p=>{if(p.demo&&p.bu==='IGY'&&!p.attivazione&&!p.inizio&&p.deadline)p.attivazione=addMonths(p.deadline,-(p.cadenza||1))})}
function healHst(){st.prog.forEach(p=>{if(p.bu!=='HST'||p.col==='conclusi'||p.stato==='disattivato')return;const fs=st.fat.filter(f=>f.progettoId===p.id&&/^(rinnovo|periodo)$/.test(f.tipo||''));if(!fs.length||fs.some(f=>f.stato!=='fatta'))return;const last=fs.slice().sort((a,b)=>(a.data||'').localeCompare(b.data||'')).pop();nextRinnovo(last)})}
function autoRinnovi(){try{healHst()}catch(e){}let n=0;st.fat.forEach(f=>{if(f.stato==='contab'&&f.tipo==='rinnovo'&&f.data&&f.data<=today()){f.stato='dafare';n++;const p=f.progettoId&&find('prog',f.progettoId);if(p&&(f.per||0)>curPer(p))p.per=f.per}});if(n)save()}
const cliKey=x=>String(x.cliente||'').trim().toLowerCase();
function emGroup(f){ui.emWith=ui.emWith||{};const sel=ui.emWith[f.id]||[];return [f].concat(st.fat.filter(x=>x.id!==f.id&&x.stato==='dafare'&&cliKey(x)===cliKey(f)&&sel.includes(x.id)))}
function emGroupHtml(o){const others=st.fat.filter(x=>x.id!==o.id&&x.stato==='dafare'&&cliKey(x)&&cliKey(x)===cliKey(o));ui.emWith=ui.emWith||{};ui.emConc=ui.emConc||{};const sel=ui.emWith[o.id]||[],G=emGroup(o);let h='';
 if(others.length){const tot=G.reduce((a,x)=>a+num(x.importo),0);h+='<div class="fld w emg"><label>Emetti insieme a</label>'+others.map(x=>'<label class="pagsw emrow"><span class="sw"><input type="checkbox" data-emwith="'+x.id+'"'+(sel.includes(x.id)?' checked':'')+'><i></i></span><span class="emd">'+buPill(x.bu)+' '+esc(fatDesc(x)||'Fattura')+'</span><span class="emi">'+eur(num(x.importo))+'</span></label>').join('')+'<div class="emtot"><span>Totale fattura'+(G.length>1?' ('+G.length+' voci)':'')+'</span><b>'+eur(Math.round(tot*100)/100)+'</b></div><div><button type="button" class="btn s sm" data-emcopy>Copia righe</button></div></div>'}
 const pids=[...new Set(G.filter(x=>x.progettoId&&find('prog',x.progettoId)).map(x=>x.progettoId))];

 return h}
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset)return;if(t.dataset.emwith!=null&&dState&&dState.k==='fat'){ui.emWith=ui.emWith||{};const a=ui.emWith[dState.id]||[];ui.emWith[dState.id]=t.checked?a.concat(t.dataset.emwith):a.filter(x=>x!==t.dataset.emwith);openDrawer('fat',dState.id)}else if(t.dataset.emconc!=null){ui.emConc=ui.emConc||{};ui.emConc[t.dataset.emconc]=t.checked}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-emcopy]');if(!b||!dState)return;const f=find('fat',dState.id);if(!f)return;const t=emGroup(f).map(x=>(fatDesc(x)||'')+'\t'+String(num(x.importo).toFixed(2)).replace('.',',')).join('\n');copyMail(b,t,null)});
function emitDialog(f){openDrawer('fat',f.id);setTimeout(()=>{const n=$('em_n');if(n)n.focus()},60)}
function emitNow(f){const n=($('em_n')||{}).value,d=($('em_d')||{}).value;const nn=String(n||'').trim();const miss=[!nn?'numero FIC':'',!d?'data emissione':''].filter(Boolean);if(miss.length){[[!nn,'em_n'],[!d,'em_d']].forEach(([m,id])=>{const e=$(id);if(e&&e.closest('.fld'))e.closest('.fld').classList.toggle('miss',!!m)});const e=$(!nn?'em_n':'em_d');if(e)e.focus();return toast('Per segnarla emessa compila: '+miss.join(', '))}const G=emGroup(f),conc=[...document.querySelectorAll('#dBody [data-emconc]')].filter(i=>i.checked).map(i=>i.dataset.emconc);const u=snapshot();G.forEach(x=>{x.numero=nn;x.emessa=d;x.stato='fatta';x.dest=x.progettoId&&conc.includes(x.progettoId)?'conclusi':'emesse';nextRinnovo(x)});if(ui.emWith)delete ui.emWith[f.id];ui.emConc={};save();closeDrawer(true);toast(CL(f)+(G.length>1?'Fattura '+nn+' emessa ('+G.length+' voci)':'Fattura '+nn+' emessa'),u);conc.forEach((pid,k)=>{const pc=find('prog',pid);if(!pc)return;if(['UX','CNS','IGY'].includes(pc.bu))setTimeout(()=>moveCard('prog',pc.id,'conclusi'),50+k*80);else{concludi(pc);save();render();fxConfetti(pc.bu)}})}
function costDialog(){
 dState={k:'cost'};$('dTitle').textContent='Nuovo costo '+ui.newCostBu;
 $('dBody').innerHTML='<div class="sec"><div class="form"><div class="fld"><label>Descrizione</label><input id="nc_desc"></div><div class="fld"><label>Importo (€)</label><input id="nc_imp" inputmode="decimal">'+vatRow(null,'nc')+'</div><div class="fld"><label>Data</label><input type="date" id="nc_data" value="'+today()+'"></div></div></div><p class="note">Costi generali della business unit (fornitori, licenze, affitto…). I costi di un singolo progetto si aggiungono dal progetto.</p>';
 $('dFoot').innerHTML='<button class="btn p" id="nc_ok">Aggiungi costo</button><span style="flex:1"></span><button class="btn g" id="nc_x">Annulla</button>';$('dClose').hidden=true;
 document.body.classList.add('open');$('nc_desc').focus();
 $('nc_x').onclick=closeDrawer;
 $('nc_ok').onclick=()=>{const imp=Math.abs(num($('nc_imp').value));if(!imp)return toast('Per salvare compila: importo');st.costi.push(Object.assign({id:uid(),bu:ui.newCostBu,desc:$('nc_desc').value||'Costo',importo:imp,data:$('nc_data').value||today(),progettoId:null},vatGet('nc')));save();closeDrawer();toast('Costo registrato in Analisi costi')};
}
/* ---------- Calendario per Google (sola lettura, "da URL") ---------- */
const CAL={busy:false,again:false,last:0,n:0,err:'',sent:''};
const calUp=v=>String(v||'').trim().toUpperCase();
const calJ=(...a)=>a.map(x=>String(x||'').trim()).filter(Boolean).join(' ');
function calEvents(){const ev=[],add=(k,d,t)=>{if(d&&/^\d{4}-\d{2}-\d{2}$/.test(d))ev.push({uid:k+'@powerme',date:d,summary:t})};
 st.prev.filter(p=>(p.stato==='bozza'||p.stato==='inviato')&&!p.dueOk&&p.follow).forEach(p=>add('fu'+p.id,p.follow,calJ(modCat(p)?'['+modCat(p)+']':'',calUp(p.cliente),cardName(p))+', Follow-up'));
 st.prog.filter(p=>!isConc(p)&&p.deadline).forEach(p=>{
  if(p.bu==='UX')add('dl'+p.id,p.deadline,calJ('[UX]',calUp(p.cliente),cardName(p))+', Consegna');
  else if(p.bu==='HST')add('dl'+p.id,p.deadline,calJ('[HST]',calUp(p.cliente),cardName(p)||p.servizio)+', Scadenza');
  else if(p.bu==='IGY')add('dl'+p.id,p.deadline,calJ('[IGY]',calUp(p.cliente),p.igyTipo==='occasionale'?'Coworker occasionale':'Coworker fisso')+', Fine abbonamento')});
 st.fat.filter(f=>f.stato==='contab'&&f.data&&['acconto','saldo','tranche'].includes(f.tipo)).forEach(f=>{const p=st.prog.find(x=>x.id===f.progettoId),tl=f.tipo==='tranche'?(TRORD[f.tn]||'Tranche'):f.tipo==='acconto'?'Acconto':'Saldo';
  add('ft'+f.id,f.data,calJ(calUp(f.cliente),p?cardName(p):(f.desc||''))+', '+tl)});
 return ev.sort((a,b)=>a.date.localeCompare(b.date)||a.uid.localeCompare(b.uid))}
function calIcs(){const esc2=t=>String(t).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n'),dt=d=>d.replace(/-/g,'');
 const fold=l=>{const b=new TextEncoder().encode(l);if(b.length<=74)return l;let out='',cur='';for(const ch of l){if(new TextEncoder().encode(cur+ch).length>73){out+=cur+'\r\n ';cur=''}cur+=ch}return out+cur};
 const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//PowerMe//IT','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:PowerMe','X-WR-TIMEZONE:Europe/Rome','REFRESH-INTERVAL;VALUE=DURATION:PT1H','X-PUBLISHED-TTL:PT1H'];
 calEvents().forEach(e=>L.push('BEGIN:VEVENT','UID:'+e.uid,'DTSTAMP:'+dt(today())+'T000000Z','DTSTART;VALUE=DATE:'+dt(e.date),'DTEND;VALUE=DATE:'+dt(addDays(e.date,1)),'SUMMARY:'+esc2(e.summary),'TRANSP:TRANSPARENT','END:VEVENT'));
 L.push('END:VCALENDAR');return L.map(fold).join('\r\n')+'\r\n'}
const calUrl=()=>st.set.icalKey&&window.PM&&PM.apiBase?PM.apiBase+(PM.apiBase.includes('?')?'&':'?')+'r=ical&k='+st.set.icalKey:'';
async function calPush(force){if(!st.set.icalOn||!st.set.icalKey||!window.PM||!PM.icalPut)return;if(CAL.busy){CAL.again=true;return}
 const ics=calIcs();if(!force&&ics===CAL.sent)return;CAL.busy=true;CAL.err='';
 try{await PM.icalPut(ics,st.set.icalKey);CAL.sent=ics;CAL.last=Date.now();CAL.n=calEvents().length}
 catch(e){CAL.err=e.offline?'Offline: il calendario si aggiorna quando torna la connessione.':'Aggiornamento del calendario non riuscito. Riprova'}
 CAL.busy=false;calNote();if(CAL.again){CAL.again=false;calPush()}}
let calT=0;const calSoon=()=>{if(!st.set.icalOn)return;clearTimeout(calT);calT=setTimeout(()=>calPush(),4000)};
function calOn(){const k=Array.from(crypto.getRandomValues(new Uint8Array(32))).map(b=>b.toString(16).padStart(2,'0')).join('');st.set.icalKey=k;st.set.icalOn=true;save();render();calPush(true)}
async function calOffNow(){try{await PM.icalOff()}catch(e){return toast('Operazione non riuscita: controlla la connessione e riprova')}st.set.icalOn=false;st.set.icalKey='';CAL.sent='';CAL.last=0;save();render();toast('Calendario disattivato: l\'indirizzo non funziona più. Puoi rimuovere il calendario anche da Google')}
function calStatus(){if(!st.set.icalOn)return 'Non attivo.';if(CAL.busy)return 'Aggiornamento in corso…';if(CAL.err)return CAL.err;
 return CAL.last?'Attivo · aggiornato alle '+new Date(CAL.last).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'})+' · '+CAL.n+' eventi':'Attivo.'}
function calNote(){const n=$('calNote');if(n)n.textContent=calStatus()}
setTimeout(()=>{try{calPush()}catch(e){}},5000);
/* ---------- Ordine SOP (riordino visuale in Impostazioni → SOP) ---------- */
const SOPPSEUDO={pac_off:{pre:['fat'],post:['mail']},ux_end:{pre:['fat'],post:['mail']},igy_onboarding:{pre:['docs','pag','welcome','rec','referral','newsletter','gadget']},igy_rinnovo:{pre:['fatc','pag','mail']},igy_offboarding:{pre:['acc','fat','rec','saluto']}};
const SOPPL={pac_off:{fat:'Controllo fatture emesse e incassate',mail:'Invia email di chiusura'},ux_end:{fat:'Controllo fatture emesse e incassate',mail:'Invia email di chiusura'},
 igy_onboarding:{docs:'Contratto firmato e scansione documento',pag:'Fattura e pagamento incassato',welcome:'Invia welcome email',rec:'Chiedi recensione',referral:'Chiedi referral',newsletter:'Aggiungi email alla newsletter (Brevo)',gadget:'Consegna gadget omaggio'},
 igy_rinnovo:{fatc:'Fattura del rinnovo creata',pag:'Fattura e pagamento del rinnovo',mail:'Invia email di conferma rinnovo'},
 igy_offboarding:{acc:'Metti a NO tutti gli accessi',fat:'Incassa tutte le fatture',rec:'Chiedi recensione',saluto:'Invia email di saluto'}};
const SOPAUTO={fat:1,fatc:1,acc:1,pag:1,docs:1};
const SOPEDL={ux_end:['mail'],pac_off:['mail'],igy_onboarding:['welcome','rec','referral','newsletter','gadget'],igy_rinnovo:['fatc','mail'],igy_offboarding:['acc','rec','saluto']};
const SL=(k,t,d)=>{const v=(((st.set||{}).sopLab||{})[k]||{})[t];return v?esc(v):d};
function sopPat(k){const n=((st.sops[k]||{}).steps||[]).length,d=SOPPSEUDO[k]||{},post=d.post||[],ps=(d.pre||[]).concat(post);let p=(((st.set||{}).sopOrd||{})[k]||[]).filter(t=>t==='s'||ps.includes(t));
 if(!p.length)p=(d.pre||[]).concat(Array(n).fill('s'),post);ps.forEach(t=>{if(!p.includes(t))p.push(t)});
 let c=p.filter(t=>t==='s').length;while(c<n){let j=p.length;while(j>0&&post.includes(p[j-1]))j--;p.splice(j,0,'s');c++}while(c>n){p.splice(p.lastIndexOf('s'),1);c--}return p}
function ordPieces(k,P){const used=new Set(),out=[];let si=0;
 sopPat(k).forEach(t=>{const x=t==='s'?P.find(y=>y.t==='s'&&y.i===si&&!used.has(y)):P.find(y=>y.t===t&&!used.has(y));if(t==='s')si++;if(x){out.push(x);used.add(x)}});
 P.forEach(x=>{if(!used.has(x))out.push(x)});return out.map(x=>x.h).join('')}
const PM0=t=>'\u0000'+t+'\u0000';
function ordM(k,html){const a=String(html).split('\u0000'),P=[];if(a[0])P.push({t:'_',h:a[0]});for(let j=1;j<a.length;j+=2)P.push({t:a[j],h:a[j+1]||''});return ordPieces(k,P)}
const rnFI=()=>((st.sops.pac_rinnovo||{steps:[]}).steps||[]).findIndex(x=>/foglio ore/i.test(x.s||''));
const SOPGRP=[['Preventivi e bacheca',['preventivo','col:inviati','col:accettati','col:doing']],['UX',['ux_semplice','ux_completo','ux_end']],['CNS',['pac','pac_rinnovo','pac_off']],['HST',['hst_nuovo']],['IGY',['igy_onboarding','igy_rinnovo','igy_offboarding']]];
function sopItems(k){if(k.startsWith('col:')){const c=COLS.find(x=>x.k===k.slice(4));return c?colSop(c).map((s,i)=>({t:'s',i,l:s,v:s})):[]}
 const steps=((st.sops[k]||{}).steps||[]);let si=0;return sopPat(k).map(t=>{if(t==='s'){const i=si++,s=steps[i]||{};return{t,i,l:(s.t?s.t+': ':'')+(s.s||''),v:(s.t||'Generale')+' | '+(s.s||'')+(s.l?' | '+s.l:''),o:!!s.o,canO:!fatStep(s)}}const df=(SOPPL[k]||{})[t]||t,ov=(((st.set||{}).sopLab||{})[k]||{})[t];return{t,l:ov||df,auto:!!SOPAUTO[t],pv:(SOPEDL[k]||[]).includes(t)?(ov||df):null,df}})}
const sopTitle=k=>k.startsWith('col:')?(()=>{const c=COLS.find(x=>x.k===k.slice(4));return (c?c.s:k)+(COLAB[k.slice(4)]?' <span class="note">('+COLAB[k.slice(4)]+')</span>':'')})():esc(SOPFULL[k]||(st.sops[k]||{}).n||k)+(SOPAB[k]?' <span class="note">('+SOPAB[k]+')</span>':'');
const DDH='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><g fill="currentColor"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></g></svg>';
function vSopOrd(){const op=ui.sopOpen||{};return SOPGRP.map(([g,ks])=>{const body=ks.map(k=>{const it=sopItems(k);if(!it.length&&!(st.sops[k]||k.startsWith('col:')))return '';
  return '<details data-sopd="'+k+'"'+(op[k]?' open':'')+' class="sopr"><summary><span class="sopn">SOP 🐝 '+sopTitle(k)+'</span><span class="note">'+(it.length?it.length+(it.length===1?' passo':' passi'):'da definire')+'</span></summary><ul class="sopdd" data-sk="'+k+'">'+it.map(x=>'<li data-t="'+x.t+'"'+(x.i!=null?' data-i="'+x.i+'"':'')+(x.v==null&&x.pv==null?' class="fix"':'')+'><button type="button" class="ddh" aria-label="Sposta: '+esc(x.l)+' (frecce su e giù)" title="Trascina per spostare">'+DDH+'</button>'+(x.pv!=null?'<input class="ddin" data-sk="'+k+'" data-pt="'+x.t+'" value="'+esc(x.pv)+'" placeholder="'+esc(x.df)+'" aria-label="Testo del passo" autocomplete="off" spellcheck="false"><span class="badge">fisso</span>':x.v!=null?'<input class="ddin" data-sk="'+k+'" data-i="'+x.i+'" value="'+esc(x.v)+'" aria-label="Passo '+(x.i+1)+': '+(k.startsWith('col:')?'testo':'strumento | testo | link')+'" autocomplete="off" spellcheck="false">'+(x.canO?'<label class="ddo" title="Un passo facoltativo non conta nel completamento della SOP"><span class="sw"><input type="checkbox" data-sopopt="'+k+':'+x.i+'"'+(x.o?' checked':'')+'><i></i></span>Facoltativo</label>':'')+'<button type="button" class="ddx" data-sopdel="'+k+':'+x.i+'" aria-label="Elimina passo '+(x.i+1)+'" title="Elimina passo">'+ico('x',16)+'</button>':'<span class="ddl">'+esc(x.l)+'</span>'+(x.auto?'<span class="badge">automatico</span>':'<span class="badge">fisso</span>'))+'</li>').join('')+'</ul>'+(SOPPSEUDO[k]&&!((st.sops[k]||{}).steps||[]).length&&k.startsWith('igy')?'':'<div class="setb"><button type="button" class="btn s sm" data-sopadd="'+k+'">'+ico('plus',14)+'Aggiungi passo</button>'+(DEF_SOPS[k]?'<button type="button" class="btn s sm" data-resetsop="'+k+'">Ripristina originale</button>':'')+'</div>')+(SOPNOTE[k]?'<p class="setn">'+SOPNOTE[k]+'</p>':'')+'</details>'}).join('');
  return body?setBox(g,body,'',1):''}).join('')}
const SOPNOTE={ux_end:'I passi con strumento Portfolio compaiono solo nei progetti completi.',pac_rinnovo:'Il passo con "foglio ore" si spunta da solo quando inserisci il link al foglio nella finestra Rinnova.',preventivo:'Formato di ogni passo: Strumento | testo | link (facoltativo). Il link può essere una chiave dei Link esterni.'};
const sopRemap=(k,perm)=>[...st.prev,...st.prog].forEach(o=>{const isC=k.startsWith('col:'),ck=k.slice(4),c=isC?(o.colChecks&&o.colChecks[ck]):(o.checks&&o.checks[k]);if(!c)return;const n={};perm.forEach((oi,ni)=>{if(oi!=null&&c[oi])n[ni]=c[oi]});if(isC)o.colChecks[ck]=n;else o.checks[k]=n});
const sopArr=k=>{if(k.startsWith('col:')){const ck=k.slice(4);st.colSop=st.colSop||{};if(!st.colSop[ck])st.colSop[ck]=colSop(COLS.find(c=>c.k===ck)).slice();return st.colSop[ck]}return st.sops[k].steps};
const sopParse=(k,v)=>{v=String(v).trim();if(k.startsWith('col:'))return v;const p=v.split('|').map(x=>x.trim());return S(p.length>1?(p[0]||'Generale'):'Generale',p.length>1?p[1]:p[0],p[2]||'')};
document.addEventListener('change',e=>{const t=e.target;if(!t.classList||!t.classList.contains('ddin'))return;if(t.dataset.pt){const k=t.dataset.sk;st.set.sopLab=st.set.sopLab||{};st.set.sopLab[k]=st.set.sopLab[k]||{};const v=t.value.trim();if(v&&v!==t.placeholder)st.set.sopLab[k][t.dataset.pt]=v;else{delete st.set.sopLab[k][t.dataset.pt];t.value=t.placeholder}save();return}const k=t.dataset.sk,i=+t.dataset.i,A=sopArr(k);if(!t.value.trim()){t.value=sopItems(k).find(x=>x.i===i)?.v||'';return toast('Il passo non può essere vuoto: per toglierlo usa il cestino')}{const nv=sopParse(k,t.value);if(!k.startsWith('col:')&&A[i]&&A[i].o)nv.o=1;A[i]=nv}save()});
document.addEventListener('change',e=>{const t=e.target;if(!t.dataset||!t.dataset.sopopt)return;const [k,i]=t.dataset.sopopt.split(':'),s0=st.sops[k]&&st.sops[k].steps[+i];if(!s0)return;if(t.checked)s0.o=1;else delete s0.o;save()});
document.addEventListener('click',e=>{const d=e.target.closest&&e.target.closest('[data-sopdel],[data-sopadd]');if(!d)return;const u=snapshot();
 if(d.dataset.sopadd){const k=d.dataset.sopadd,A=sopArr(k);A.push(k.startsWith('col:')?'Nuovo passo':S('Generale','Nuovo passo',''));save();ui.sopOpen=ui.sopOpen||{};ui.sopOpen[k]=true;render();setTimeout(()=>{const ins=document.querySelectorAll('.ddin[data-sk="'+k+'"]'),n=ins[ins.length-1];if(n){n.focus();n.select()}},0);return}
 const [k,is]=d.dataset.sopdel.split(':'),i=+is,A=sopArr(k),perm=A.map((_,j)=>j).filter(j=>j!==i);A.splice(i,1);sopRemap(k,perm);save();render();toast('Passo eliminato',u)});
function sopCommit(k,ul){const it=[...ul.children].map(li=>({t:li.dataset.t,i:li.dataset.i==null?null:+li.dataset.i})),u=snapshot(),remap=(get,set)=>(perm)=>[...st.prev,...st.prog].forEach(o=>{const c=get(o);if(!c)return;const n={};perm.forEach((oi,ni)=>{if(c[oi])n[ni]=c[oi]});set(o,n)});
 if(k.startsWith('col:')){const ck=k.slice(4),col=COLS.find(c=>c.k===ck),old=colSop(col).slice(),perm=it.map(x=>x.i);st.colSop=st.colSop||{};st.colSop[ck]=perm.map(i=>old[i]);remap(o=>o.colChecks&&o.colChecks[ck],(o,n)=>{o.colChecks[ck]=n})(perm)}
 else{const perm=it.filter(x=>x.t==='s').map(x=>x.i),sop=st.sops[k];if(sop&&perm.some((v,j)=>v!==j)){const old=sop.steps.slice();sop.steps=perm.map(i=>old[i]);remap(o=>o.checks&&o.checks[k],(o,n)=>{o.checks[k]=n})(perm)}
  st.set.sopOrd=st.set.sopOrd||{};st.set.sopOrd[k]=it.map(x=>x.t)}
 save();render();toast('Ordine della SOP salvato',u);
 if(ui.sopFocus){const [fk,fi]=ui.sopFocus;ui.sopFocus=null;setTimeout(()=>{const b=document.querySelector('.sopdd[data-sk="'+fk+'"]>li:nth-child('+(fi+1)+') .ddh');b&&b.focus()},0)}}
let sopDD=null;
document.addEventListener('pointerdown',e=>{const h=e.target.closest&&e.target.closest('.sopdd .ddh');if(!h||e.button>0)return;e.preventDefault();const li=h.closest('li');sopDD={li,ul:li.parentNode,moved:false};li.classList.add('drag');try{h.setPointerCapture(e.pointerId)}catch(er){}});
document.addEventListener('pointermove',e=>{if(!sopDD)return;const {li,ul}=sopDD,y=e.clientY;let before=null;for(const x of ul.children){if(x===li)continue;const r=x.getBoundingClientRect();if(y<r.top+r.height/2){before=x;break}}
 if(before?before!==li.nextElementSibling:li!==ul.lastElementChild){ul.insertBefore(li,before);sopDD.moved=true}});
const sopDDEnd=()=>{if(!sopDD)return;const {li,ul,moved}=sopDD;li.classList.remove('drag');sopDD=null;if(moved)sopCommit(ul.dataset.sk,ul)};
document.addEventListener('pointerup',sopDDEnd);document.addEventListener('pointercancel',sopDDEnd);
document.addEventListener('keydown',e=>{const h=e.target.closest&&e.target.closest('.sopdd .ddh');if(!h||(e.key!=='ArrowUp'&&e.key!=='ArrowDown'))return;e.preventDefault();const li=h.closest('li'),ul=li.parentNode,o=e.key==='ArrowUp'?li.previousElementSibling:li.nextElementSibling;if(!o)return;
 if(e.key==='ArrowUp')ul.insertBefore(li,o);else ul.insertBefore(o,li);e.stopPropagation();ui.sopFocus=[ul.dataset.sk,[...ul.children].indexOf(li)];sopCommit(ul.dataset.sk,ul)},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-eyepr]');if(!b)return;ui.nopr=!ui.nopr;render();setTimeout(()=>{const n=document.querySelector('[data-eyepr]');n&&n.focus()},0)});
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.dataset&&d.dataset.sopd){ui.sopOpen=ui.sopOpen||{};ui.sopOpen[d.dataset.sopd]=d.open}},true);
function act(a,b){
 if(a==='cancelDraft'){ui.draft=null;ui.modello=null;ui.fromLead=null;if(dState&&dState.k==='pnew')closeDrawer(true);else render()}
 else if(a==='createPrev'){keepDraft();const d=ui.draft;{const ms=reqs('prev',{cliente:d.cliente,titolo:d.titolo,modello:ui.modello,doc:'x',importo:d.importo,follow:d.follow},'inviato');if(ms.length){const dv=id=>{const e=$(id);return e?e.value:''};toast('Per creare il preventivo compila: '+ms.map(x=>x.l).join(', '),null,null,()=>!reqs('prev',{cliente:dv('f_cliente'),titolo:dv('f_titolo'),modello:ui.modello,doc:dv('f_doc'),importo:dv('f_importo'),follow:dv('f_follow')},'inviato').filter(x=>x.f!=='doc').length);const mp={cliente:'f_cliente',titolo:'f_titolo',doc:'f_doc',importo:'f_importo',follow:'f_follow'};document.querySelectorAll('#main .fld.miss,#dBody .fld.miss').forEach(x=>x.classList.remove('miss'));ms.forEach(x=>{const e=$(mp[x.f]);e&&e.closest('.fld')&&e.closest('.fld').classList.add('miss')});return}}
  const y=new Date().getFullYear(),n=st.prev.filter(p=>(p.data||'').startsWith(y)).length+1;
  const p={id:uid(),numero:y+'-'+String(n).padStart(3,'0'),cliente:d.cliente.trim(),titolo:d.titolo,tipo:d.tipo,modello:ui.modello,doc:String(d.doc||'').trim(),importo:num(d.importo),ivaEsc:!!d.ivaEsc,rc:!!d.rc,voci:d.tipo==='pac'?[{ore:num(d.ore)}]:[],data:today(),follow:d.follow,stato:'bozza',note:d.note,checks:{}};
  const ld=d.leadId&&find('prev',d.leadId);if(ld){Object.assign(ld,p,{id:ld.id,data:ld.data||p.data,labels:ld.labels||[],pos:ld.pos,checks:ld.checks||{}});p.id=ld.id}else{p.labels=[];p.pos=Date.now();st.prev.push(p)}ui.fromLead=null;save();ui.draft=null;ui.modello=null;if(dState&&dState.k==='pnew'){dState=null;render();openDrawer('prev',p.id)}else{location.hash='prev-lista';setTimeout(()=>openDrawer('prev',p.id),0)}toast(CL(p)+'Preventivo '+p.numero+' creato in Preventivi inviati')}
 else if(a==='csv'){const rows=st.fat.filter(x=>x.stato===b.dataset.stato);const csv='﻿'+[['Cliente','Data','Descrizione','BU','Tipo','Numero','Importo','Incassata']].concat(rows.map(x=>[x.cliente,fd(fDate(x)),x.desc,x.bu,x.tipo,x.numero,String(x.importo).replace('.',','),x.incassata?'sì':'no'])).map(r=>r.map(c=>'"'+String(c==null?'':c).replace(/"/g,'""')+'"').join(';')).join('\r\n');saveFile('fatture-'+b.dataset.stato+'-'+today()+'.csv',csv,'text/csv')}
 else if(a==='export')saveFile('ops-hub-backup-'+today()+'.json',JSON.stringify(st,null,1),'application/json');
 else if(a==='import')$('importFile').click();
 else if(a==='reset'){if(b.dataset.sure){const u=snapshot();st=JSON.parse(JSON.stringify(DEF));save();render();toast('Dati svuotati',u)}else{b.dataset.sure='1';b.textContent='Conferma: svuota tutto';setTimeout(()=>{b.textContent='Svuota tutto';delete b.dataset.sure},4000)}}
 else if(a==='igyimp')igyImpDialog();
 else if(a==='wipecp'){if(b.dataset.sure){const u=snapshot();const ids=new Set([...st.prev,...st.prog].map(x=>x.id));st.costi=(st.costi||[]).filter(c=>!c.progettoId||!ids.has(c.progettoId));st.clienti=[];st.prev=[];st.prog=[];st.fat=[];st.notule=[];save();render();toast('Clienti, preventivi, progetti, fatture, notule e relativi costi svuotati',u)}else{b.dataset.sure='1';b.textContent='Conferma: svuota clienti e progetti';setTimeout(()=>{b.textContent='Svuota clienti e progetti';delete b.dataset.sure},4000)}}else if(a==='calon')calOn();else if(a==='calsync')calPush(true);else if(a==='caloff'){if(b.dataset.sure)calOffNow();else{b.dataset.sure='1';b.textContent='Conferma: disattiva';setTimeout(()=>{b.textContent='Disattiva';delete b.dataset.sure},4000)}}else if(a==='calcopy'){navigator.clipboard.writeText(calUrl()).then(()=>toast('Indirizzo copiato'),()=>toast('Copia non riuscita: seleziona l\'indirizzo e copialo a mano'))}else if(a==='cleardemo')clearDemo();
 else if(a==='lstup')$('lstFile').click();
 else if(a==='anaup')$('anaFile').click();
 else if(a==='lnkimp')$('lnkFile').click();
 else if(a==='addmod'){st.modelli.push({id:uid(),cat:'UX',nome:'Nuovo modello',tipo:'semplice',doc:''});save();render()}
}
$('anaFile').onchange=async e=>{const fs=[...e.target.files];e.target.value='';if(!fs.length)return;const u=snapshot(),ok=[],ko=[];
 try{for(const [i,f] of fs.entries()){const step=p=>loadBar((i+p)/fs.length,'Carico '+(fs.length>1?(i+1)+' di '+fs.length+': ':'')+f.name+'…');
  try{const r=anaParse(await readSheet(f,step));if(!r){ko.push(['cols',f.name]);continue}if(!r.rows.length){ko.push(['empty',f.name]);continue}
  if(r.kind==='V'){st.anaV=anaFill(r.rows);ok.push('vendite')}else if(r.kind==='A'){st.anaA=anaFill(r.rows);ok.push('acquisti')}else if(r.kind==='I'){st.anaD=anaFill(r.rows);ok.push('integrativo ('+r.rows.length+' voci)')}else{st.anaD=anaFill((st.anaD||[]).filter(x=>x.bu!==r.bu).concat(r.rows));ok.push('da contabilizzare '+r.bu)}}catch(x){ko.push([FILEERR[x.code]?x.code:'open',f.name])}}
 if(ok.length){st.set.anaData=today();save();render()}}finally{loadBar(null)}
 const good=ok.length?'Caricati: '+ok.join(', ')+'.':'';
 toast(ko.length?fileErr(ko,'Servono gli export di vendite e acquisti di FattureInCloud, o il file integrativo con le colonne Cliente o Fornitore, Prezzo, Costi e Data.')+(good?' '+good:''):good,ok.length?u:null)};
$('lstFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let L;
 try{L=listinoFromRows(await readSheet(f,p=>loadBar(p,'Carico '+f.name+'…')))}catch(x){return toast(fileErr([[FILEERR[x.code]?x.code:'open',f.name]]))}finally{loadBar(null)}
 if(!L||!L.length)return toast(fileErr([[L?'empty':'cols',f.name]],'Serve il listino esportato da FattureInCloud, con Nome e Prezzo.'));
 const u=snapshot();st.listino=L;st.set.lstData=today();save();render();toast('Listino aggiornato: '+L.length+' voci'+(igyNoLst().length?'. Mancano ancora: '+igyNoLst().join(', ')+' (prezzi in Impostazioni → IGY)':''),u)};
$('importFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let t,d;
 try{t=await f.text()}catch(x){return toast(fileErr([['open',f.name]]))}
 try{d=JSON.parse(t)}catch(x){return toast('File non valido: «'+f.name+'» non è un backup di PowerMe o è danneggiato. Serve il file .json scaricato da Backup.')}
 if(!d||!Array.isArray(d.prev)||!Array.isArray(d.fat))return toast('File non riconosciuto: «'+f.name+'» si apre, ma non è un backup di PowerMe. Serve il file .json scaricato da Backup.');
 const u=snapshot();st=d;st.sops=Object.assign({},JSON.parse(JSON.stringify(DEF_SOPS)),st.sops||{});save();render();toast('Backup importato',u)};

/* ---------- binding drawer ---------- */
function bindDrawer(o){
 const D=$('drawer');
 D.querySelectorAll('[data-lab]').forEach(b=>b.onclick=()=>{const n=b.dataset.lab;o.labels=o.labels||[];o.labels=o.labels.includes(n)?o.labels.filter(x=>x!==n):o.labels.concat(n);b.classList.toggle('on');if(!dState.isNew)save()});
 D.querySelectorAll('[data-o]').forEach(i=>{i.onchange=()=>{const u0=dState&&!dState.isNew?snapshot():null;const f=i.dataset.o;let v=i.type==='checkbox'?i.checked:i.value;if(f==='col'&&!dState.isNew){moveCard('prog',o.id,v);if(o.col!==v&&colOf('prog',o)!==v)i.value=colOf('prog',o);return}if(f==='tipo'&&dState.isNew&&TIPI[v]){o.tipo=v;o.bu=TIPI[v].bu;return openDrawer('prog',null,true)}if(['importo','ore'].includes(f))v=num(v);if(f==='oreSegnate')v=i.value===''?null:num(v);if(f==='pot'||f==='cadenza')v=+v;if(f==='servizio'&&o.bu==='IGY')o.titolo=v;let pair=null;if(dState.k==='fat'&&f==='importo'&&v!==num(o.importo)&&(o.tipo==='acconto'||o.tipo==='saldo')&&o.progettoId){const ot=o.tipo==='acconto'?'saldo':'acconto',sd=st.fat.find(x=>x.progettoId===o.progettoId&&x.tipo===ot&&(x.per||0)===(o.per||0));if(sd)pair={sd,ot,tot:num(o.importo)+num(sd.importo)}}o[f]=v;if(dState.k==='fat'&&f==='incassata'&&o.stato==='fatta'&&String(o.numero||'').trim())st.fat.forEach(x=>{if(x!==o&&x.stato==='fatta'&&String(x.numero||'').trim()===String(o.numero).trim()&&(x.emessa||'')===(o.emessa||''))x.incassata=v});if(pair){const pp=find('prog',o.progettoId),nt=Math.round((v+num(pair.sd.importo))*100)/100,keep=Math.round((pair.tot-v)*100)/100;setTimeout(()=>toast(CL(o)+'Il totale passa da '+eur(pair.tot)+' a '+eur(nt),null,pair.sd.stato!=='fatta'&&keep>=0&&nt!==pair.tot?['Mantieni '+eur(pair.tot)+': '+pair.ot+' a '+eur(keep),()=>{pair.sd.importo=keep;save();render();toast(CL(o)+(pair.ot==='saldo'?'Saldo':'Acconto')+' aggiornato a '+eur(keep)+': il totale resta '+eur(pair.tot))}]:null),0)}if(f==='tipo'&&TIPI[v])o.sop=TIPI[v].sop;if(!dState.isNew){setTimeout(()=>{save();savedMark(u0)},0);if(f==='servizio'&&o.bu==='IGY')o.titolo=v;if(f==='igyTipo'){o.servizio=IGYSERV[v][0][0];o.titolo=o.servizio}if(o.bu==='IGY'&&['servizio','igyTipo','attivazione'].includes(f)&&(o.attivazione||o.inizio))o.deadline=igyEnd(o.igyTipo||'fisso',o.servizio,o.attivazione||o.inizio);if(['stato','tipo','pot','pri','importo','ore','rif','cliente','titolo','doc','foglio','oreSegnate','igyTipo','cadenza','pdfFirmato','servizio','modello'].includes(f)){if(f==='pdfFirmato'){try{syncPdf();save()}catch(e){}}openDrawer(dState.k,dState.id)}}}});
 D.querySelectorAll('[data-chk]').forEach(i=>i.onchange=()=>{const [k,idx]=i.dataset.chk.split(':');o.checks=o.checks||{};o.checks[k]=o.checks[k]||{};o.checks[k][idx]=i.checked;save();{const sp=i.closest('.step');sp.classList.toggle('done',i.checked);sp.classList.remove('miss');if(sp.classList.contains('lk'))sp.classList.toggle('pend',!i.checked)}if(k==='ux_end'||k==='pac_rinnovo'||k==='pac_off'){render();openDrawer(dState.k,dState.id);return}const p=sopProg(o,k);const bd=i.closest('.sec').querySelector('h3 .badge');bd.textContent=p.d+'/'+p.t;bd.className='badge '+(p.d===p.t?'g':'');{const sb=bd.parentNode.querySelector('.sbar');if(sb)sb.outerHTML=sbar(p)}try{fxAfterDrawer()}catch(e){}});
 D.querySelectorAll('[data-colchk]').forEach(i=>i.onchange=()=>{const [k,idx]=i.dataset.colchk.split(':');colChecks(o,k)[idx]=i.checked;save();openDrawer(dState.k,dState.id)});
 D.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>copyText(b.dataset.copy));
 D.querySelectorAll('[data-serv]').forEach(b=>b.onclick=()=>{const x=b.dataset.serv;o.servizi=o.servizi||[];o.servizi=o.servizi.includes(x)?o.servizi.filter(y=>y!==x):o.servizi.concat(x);save();openDrawer('prog',o.id)});
 D.querySelectorAll('[data-openfat]').forEach(t=>t.onclick=()=>openDrawer('fat',t.dataset.openfat));
 D.querySelectorAll('[data-ttsw]').forEach(i=>i.onchange=e=>{e.stopPropagation();o.ttTimer=i.checked;save();openDrawer(dState.k,o.id)});D.querySelectorAll('[data-ttcrea]').forEach(b=>b.onclick=e=>{e&&e.preventDefault&&e.preventDefault();const ore=o.ore||(st.set.tariffa>0?num(o.importo)/st.set.tariffa:0);const t=o.cliente+'\t'+(o.bu==='CNS'?o.titolo+' '+pacRif(o):o.titolo)+'\t'+String(Math.round(ore*10)/10).replace('.',',');try{navigator.clipboard.writeText(t).catch(()=>{})}catch(e){}window.open(L.tt,'_blank','noopener');o.ttTimer=true;save();openDrawer(dState.k,o.id);toast('Dati del timer copiati: incollali nel nuovo timer su TrackingTime')});
 D.querySelectorAll('[data-sopsw]').forEach(b=>b.onclick=()=>{o.sop=b.dataset.sopsw;save();openDrawer('prog',o.id)});
 D.querySelectorAll('[data-dellog]').forEach(b=>b.onclick=()=>{const u=snapshot();o.log=o.log.filter(l=>l.id!==b.dataset.dellog);save();openDrawer('prog',o.id);toast('Registrazione eliminata',u)});
 D.querySelectorAll('[data-delcost]').forEach(b=>b.onclick=()=>delCost(b.dataset.delcost));
 D.querySelectorAll('.addcost input').forEach(i=>i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const bt=i.closest('.addcost').querySelector('[data-d]');bt&&bt.click()}});

 D.querySelectorAll('[data-delextra]').forEach(b=>b.onclick=e=>{e.stopPropagation();const f=st.fat.find(x=>x.id===b.dataset.delextra);if(!f)return;const u=snapshot();st.fat=st.fat.filter(x=>x.id!==f.id);if(!contabDone(o))o.importo=Math.round((num(o.importo)-num(f.importo))*100)/100;save();openDrawer('prog',o.id);toast(CL(o)+'Servizio extra «'+f.desc+'» eliminato, anche dalle fatture',u)});
 D.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>dAct(b.dataset.d,o));
 {const ds=D.querySelector('#delsec');if(ds){const nm=esc(String(o.cliente||'').toUpperCase())+(o.titolo||o.desc?' '+esc(o.titolo||o.desc):'');const lbl=ds.innerHTML;const step=n=>{if(n===0){ds.innerHTML=lbl;ds.classList.remove('ask');bind();return}ds.classList.add('ask');ds.innerHTML=(n===1?'<p><b>Eliminare '+nm+'?</b></p>':'<p><b>Confermi l\'eliminazione definitiva?</b> Potrai ripristinare la card solo dall\'avviso che compare subito dopo.</p>')+'<div class="delbtns"><button type="button" class="btn g" data-delx>Annulla</button><button type="button" class="btn '+(n===1?'s':'dd')+'" data-delgo>'+(n===1?'Continua':'Elimina definitivamente')+'</button></div>';ds.querySelector('[data-delx]').onclick=()=>step(0);ds.querySelector('[data-delgo]').onclick=()=>n===1?step(2):dAct('del',o);ds.scrollIntoView({block:'nearest',behavior:'smooth'})};const bind=()=>{const l=ds.querySelector('[data-delstep]');if(l)l.onclick=()=>step(1)};bind()}}
}
function dAct(a,o){if(a==='chiudi'||a==='archivia'){moveCard('prog',o.id,'conclusi');if(find('prog',o.id))openDrawer('prog',o.id);return}if(/^mv(Doing|Standby|Ric)$/.test(a)){moveCard('prog',o.id,{mvDoing:'doing',mvStandby:'standby',mvRic:'ricorrenti'}[a]);if(find('prog',o.id))openDrawer('prog',o.id);return}if(a==='concludiIgy'){moveCard('prog',o.id,'conclusi');if(o.col==='conclusi')openDrawer('prog',o.id);return}
 const k=dState.k;
 if(a==='undo'){if(dUndo){const u=dUndo;dUndo=null;u();save();openDrawer(k,o.id);toast(CL(find(k,o.id)||o)+'Ultima modifica annullata')}return}
 if(a==='close'){dDirty=null;if(!dState.isNew)save();return closeDrawer(true)}
 if(a==='create'){
  if(k==='prog'){if(!o.cliente.trim())return toast('Scrivi il nome del cliente');const p=makeProject({tipo:o.tipo,cliente:o.cliente.trim(),titolo:o.titolo||TIPI[o.tipo].n,importo:o.importo,note:o.note,voci:o.tipo==='pac'?[{ore:o.ore}]:[]});Object.assign(p,{ore:o.ore||p.ore,deadline:o.deadline||p.deadline,pot:o.pot,pri:o.pri,labels:o.labels||[],firmato:!!o.firmato});if(o.igyTipo)p.igyTipo=o.igyTipo;if(o.col)setCol(p,o.col);const fs=p.pagamento==='pers'?[]:st.fat.filter(f=>f.progettoId===p.id&&(f.tipo==='saldo'||f.tipo==='unica')&&f.stato==='contab');fs.forEach(f=>f.data=p.deadline);ui.lastCard='prog:'+p.id;save();render();openDrawer('prog',p.id)}
  else{if(!o.cliente.trim())return toast('Scrivi il nome del cliente');st.fat.push(o);save();closeDrawer();toast(CL(o)+'Fattura creata in '+({dafare:'Da emettere',contab:'Contabilizzate',fatta:'Emesse'}[o.stato]||'Fatture'))}
  return;
 }
 const coll=k==='prev'?'prev':k==='prog'?'prog':'fat';
 if(a==='del'){const u=snapshot();st[coll]=st[coll].filter(x=>x.id!==o.id);if(k==='prog'){st.fat=st.fat.filter(f=>!(f.progettoId===o.id&&f.stato!=='fatta'));st.costi=st.costi.filter(c=>c.progettoId!==o.id)}save();closeDrawer();toast(CL(o)+(k==='prog'?'Card eliminata, con le sue fatture non emesse':k==='fat'?'Fattura eliminata':'Card eliminata'),u);return}
 if(a==='inviato'){o.stato='inviato';o.follow=addDays(today(),st.set.follow||7);save();openDrawer('prev',o.id);toast(CL(o)+'Follow-up spostato al '+fd(o.follow))}
 else if(a==='rifiuta'){const u=snapshot();o.stato='rifiutato';save();closeDrawer();toast(CL(o)+'Preventivo rifiutato: lo trovi in Preventivi › Rifiutati',u,GO.lista('prev-lista','Apri Preventivi'))}
 else if(a==='accetta'){moveCard('prev',o.id,'accettati')}
 else if(a==='riInvia'){moveCard('prev',o.id,'inviati')}
 else if(a==='trasforma'){transformPrev(o)}
 else if(a==='rinnovaCns'){if(!isContab(o)&&gate(o,()=>isContab(o)?[]:reqs('prog',o),'prog','Per rinnovare completa'))return;{const g=sopProg(o,'pac'),ms=pacRnReq(o).filter(x=>!x.ok);if(g.t&&g.d<g.t)ms.unshift({l:'SOP CNS START ('+g.d+'/'+g.t+')'});if(ms.length)return toast(CL(o)+'Per rinnovare completa: '+ms.map(x=>x.l).join(', '))}rinnovaCns(o)}
 else if(a==='concludiCns'){moveCard('prog',o.id,'conclusi')}
 else if(a==='rinnovaIgy'){const ms=igyOnReq(o).concat(igyRnReq(o)).filter(x=>!x.ok);if(ms.length)return toast(CL(o)+'Per rinnovare completa: '+ms.map(x=>x.l).join(', '));rinnovaIgy(o)}
 else if(a==='goProg'){const p=find('prog',o.progettoId);if(p){location.hash='prog-'+p.bu.toLowerCase();setTimeout(()=>openDrawer('prog',p.id),0)}}
 else if(a==='completa')moveCard('prog',o.id,'conclusi');
 else if(a==='avvia')moveCard('prog',o.id,nextCol(o.tipo));
 else if(a==='standby')moveCard('prog',o.id,'standby');
 else if(a==='riprendi')moveCard('prog',o.id,'doing');
 else if(a==='daLead'){if(gate(o,()=>reqs('prev',o,'lead'),'prev','Per creare il preventivo compila'))return;ui.modello=null;ui.draft=null;ui.fromLead=o.id;prevDialog()}
 else if(a==='rinnovaPac'){const u=snapshot();const r=String((parseInt(o.rif,10)||0)+1).padStart(2,'0');const extra=Math.max(0,oreUsate(o)-o.ore);setCol(o,'conclusi');const p=makeProject({tipo:'pac',cliente:o.cliente,titolo:o.titolo,importo:o.importo,voci:[{ore:o.ore}]});p.rif=r;setCol(p,'ricorrenti');p.labels=(o.labels||[]).slice();if(extra)p.oreSegnate=extra;save();openDrawer('prog',p.id);toast(CL(o)+'Nuovo pacchetto rif '+r+(extra?' con '+fmtH(extra)+' di extra effort':''),u)}
 else if(a==='contab'){if(o.parentId)return openDrawer('prog',o.parentId);const D=$('drawer'),t=D.querySelector('input[data-colchk]:not(:checked)');if(t){t.scrollIntoView({behavior:'smooth',block:'center'});t.closest('.step,.ttbox').classList.add('flash');setTimeout(()=>t.closest('.step,.ttbox').classList.remove('flash'),1600)}toast('Fatture create: completa i passi evidenziati della SOP')}
 else if(a==='fDafare'){const u=snapshot();o.stato='dafare';save();closeDrawer();toast(CL(o)+'Riportata in Da emettere',u)}
 else if(a==='fEmetti'){emitNow(o)}
  else if(a==='fContab'){const u=snapshot();o.stato='contab';delete o.emessa;delete o.numero;save();closeDrawer();toast(CL(o)+'Riportata in Contabilizzate',u)}
 else if(a==='piano'){const u=snapshot();const pf={modo:$('pf_modo').value,invii:Math.max(1,parseInt($('pf_n').value,10)||1),setup:num($('pf_setup').value),primo:$('pf_primo').value||today()};o.piano=pf;
  st.fat=st.fat.filter(f=>!(f.progettoId===o.id&&f.stato!=='fatta'));
  if(pf.modo==='unica')newFat(o,'unica',o.importo,'dafare',today());
  else{if(pf.setup)newFat(o,'setup',pf.setup,'dafare',today(),o.titolo+' setup');const rata=Math.round((o.importo-pf.setup)/pf.invii*100)/100;for(let i=0;i<pf.invii;i++){const b=new Date(pf.primo+'T12:00'),y=b.getFullYear(),m=b.getMonth()+i,d=new Date(y,m,Math.min(b.getDate(),new Date(y,m+1,0).getDate()),12);newFat(o,'invio '+(i+1)+'/'+pf.invii,rata,'contab',iso(d),o.titolo+' invio '+(i+1))}}
  save();openDrawer('prog',o.id);toast(CL(o)+'Piano fatture applicato',u)}
 else if(a==='addlog'){const ore=num($('l_ore').value);if(!ore)return toast('Scrivi le ore da registrare');o.log=o.log||[];o.log.push({id:uid(),data:$('l_data').value||today(),ore,nota:$('l_nota').value});save();openDrawer('prog',o.id);toast(CL(o)+fmtH(ore)+' registrate sul pacchetto')}
 else if(a==='addfat'){newFat(o,'extra',0,'contab',o.deadline||today());const f=st.fat[st.fat.length-1];save();openDrawer('fat',f.id)}
}


const lab=new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack tbody td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}});lab.observe(document.body,{childList:true,subtree:true});
/* ---------- Date picker (desktop popover, mobile bottom sheet) ---------- */
const MESI=['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'];
let dpEl=null,dpInp=null,dpView=null;
function dpParse(t){const m=String(t).trim().match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{2,4})$/);if(!m)return'';let y=+m[3];if(y<100)y+=2000;const d=new Date(y,+m[2]-1,+m[1],12);return d.getMonth()===+m[2]-1?iso(d):''}
function dpSet(inp,v){inp.value=v;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));const vis=inp._vis;if(vis)vis.value=v?fd(v):'';relNote(inp)}
function dpVal(inp,v){inp.value=v;if(inp._vis)inp._vis.value=v?fd(v):'';relNote(inp)}
/* nota in grigio: tra 5 giorni, tra 1 settimana, 3 mesi fa… */
function relTxt(v){if(!v)return '';const d=Math.round((new Date(v+'T12:00:00')-new Date(today()+'T12:00:00'))/864e5);if(d===0)return 'oggi';if(d===1)return 'domani';if(d===-1)return 'ieri';const a=Math.abs(d);let n,u;if(a<14){n=a;u=n===1?'giorno':'giorni'}else if(a<60){n=Math.round(a/7);u=n===1?'settimana':'settimane'}else if(a<365){n=Math.round(a/30.4);u=n===1?'mese':'mesi'}else{n=Math.round(a/365*10)/10;n=String(n).replace('.0','').replace('.',',');u=n==='1'?'anno':'anni'}return d>0?'tra '+n+' '+u:n+' '+u+' fa'}
function relNote(inp){const g=inp._vis&&inp._vis.closest('.ig');if(!g)return;const f=g.closest('.fld')||g.parentElement;let n=f.querySelector(':scope>.dnote');if(!n){n=document.createElement('span');n.className='dnote';f.appendChild(n)}n.textContent=relTxt(inp.value)}
function dpClose(){if(dpEl){dpEl.remove();dpEl=null;document.removeEventListener('mousedown',dpOut,true)}if(dpInp&&dpInp._vis)dpInp._vis.closest('.ig').classList.remove('open');dpInp=null}
function dpOut(e){if(dpEl&&!dpEl.contains(e.target)&&!(dpInp&&dpInp._vis&&dpInp._vis.closest('.ig').contains(e.target)))dpClose()}
function dpOpen(inp){
 if(dpInp===inp)return dpClose();dpClose();dpInp=inp;const v=inp.value||today();dpView=v.slice(0,7);
 dpEl=document.createElement('div');dpEl.className='dp';dpEl.setAttribute('role','dialog');dpEl.setAttribute('aria-label','Scegli una data');document.body.appendChild(dpEl);
 inp._vis.closest('.ig').classList.add('open');dpDraw();dpPos();setTimeout(()=>document.addEventListener('mousedown',dpOut,true),0);
 const f=dpEl.querySelector('.on')||dpEl.querySelector('.tod');f&&f.focus();
}
function dpPos(){if(!dpEl||!dpInp)return;if(matchMedia('(max-width:640px)').matches){dpEl.classList.add('sheet');dpEl.style.cssText='';return}
 dpEl.classList.remove('sheet');const r=dpInp._vis.closest('.ig').getBoundingClientRect(),h=dpEl.offsetHeight,w=dpEl.offsetWidth;
 let top=r.bottom+6;if(top+h>innerHeight-8)top=Math.max(8,r.top-h-6);let left=Math.min(r.left,innerWidth-w-8);dpEl.style.top=top+'px';dpEl.style.left=Math.max(8,left)+'px'}
function dpDraw(){
 const [y,m]=dpView.split('-').map(Number),first=new Date(y,m-1,1),start=(first.getDay()+6)%7,days=new Date(y,m,0).getDate(),sel=dpInp.value,t=today();
 let cells='';for(let i=0;i<start;i++)cells+='<span></span>';
 for(let d=1;d<=days;d++){const k=y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');cells+='<button type="button" data-d="'+k+'" class="'+(k===sel?'on ':'')+(k===t?'tod':'')+'" aria-label="'+d+' '+MESI[m-1]+' '+y+'"'+(k===sel?' aria-pressed="true"':'')+'>'+d+'</button>'}
 dpEl.innerHTML='<div class="dph"><button type="button" class="dpn" data-n="-1" aria-label="Mese precedente">‹</button><b>'+MESI[m-1]+' '+y+'</b><button type="button" class="dpn" data-n="1" aria-label="Mese successivo">›</button></div><div class="dpw">'+['L','M','M','G','V','S','D'].map(x=>'<span>'+x+'</span>').join('')+'</div><div class="dpg">'+cells+'</div><div class="dpf"><button type="button" data-clear>Cancella</button><button type="button" data-today>Oggi</button></div>';
 dpEl.querySelectorAll('.dpn').forEach(b=>b.onclick=()=>{const d=new Date(y,m-1+(+b.dataset.n),1);dpView=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');dpDraw()});
 dpEl.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const i=dpInp;dpSet(i,b.dataset.d);dpClose();i._vis.focus()});
 dpEl.querySelector('[data-today]').onclick=()=>{const i=dpInp;dpSet(i,today());dpClose()};
 dpEl.querySelector('[data-clear]').onclick=()=>{const i=dpInp;dpSet(i,'');dpClose()};
 dpEl.onkeydown=e=>{const a=document.activeElement;if(e.key==='Escape'){const i=dpInp;dpClose();i&&i._vis.focus();return}
  if(a&&a.dataset.d&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();const n=addDays(a.dataset.d,{ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key]);if(n.slice(0,7)!==dpView){dpView=n.slice(0,7);dpDraw()}const b=dpEl.querySelector('[data-d="'+n+'"]');b&&b.focus()}};
}
addEventListener('resize',()=>dpPos());

/* ---------- Autocompletamento clienti ---------- */
function knownClients(){const m=new Map();const add=(n,bu)=>{n=String(n||'').trim();if(!n)return;const k=cNorm(n);if(!m.has(k))m.set(k,{n,bu:new Set()});if(bu)m.get(k).bu.add(bu)};
 (st.clienti||[]).forEach(c=>add(c.nome));
 st.prog.forEach(p=>add(p.cliente,p.bu));st.prev.forEach(p=>add(p.cliente,TIPI[p.tipo]&&p.stato!=='lead'?TIPI[p.tipo].bu:''));st.fat.forEach(f=>{const c=f.cliId&&cliBy(f.cliId);add(c?c.nome:f.cliente,f.bu)});return [...m.values()]}
function knownSuppliers(){const m=new Map();(st.notule||[]).forEach(n=>{const v=String(n.fornitore||'').trim();if(v&&!m.has(v.toLowerCase()))m.set(v.toLowerCase(),{n:v,bu:new Set()})});return [...m.values()]}
function acAttach(inp){const SUP=inp.id==='nt_f';if(inp._ac)return;inp._ac=1;inp.setAttribute('autocomplete','off');const f=inp.closest('.fld')||inp.parentElement;const box=document.createElement('div');box.className='acl';box.hidden=true;box.setAttribute('role','listbox');f.appendChild(box);let items=[],idx=-1;
 const pick=n=>{inp.value=n;box.hidden=true;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));box.hidden=true};
 const show=()=>{const q=inp.value.trim().toLowerCase();if(q.length<1){box.hidden=true;return}items=(SUP?knownSuppliers():knownClients()).filter(c=>c.n.toLowerCase().includes(q)&&c.n.toLowerCase()!==q).slice(0,6);idx=-1;
  if(!items.length){box.hidden=true;return}box.innerHTML='<div class="ach">'+(SUP?'Fornitori già usati':'Clienti esistenti')+'</div>'+items.map((c,i)=>{const n=esc(c.n),j=c.n.toLowerCase().indexOf(q);const hl=j<0?n:esc(c.n.slice(0,j))+'<b>'+esc(c.n.slice(j,j+q.length))+'</b>'+esc(c.n.slice(j+q.length));return '<button type="button" role="option" data-i="'+i+'"><span class="acn">'+hl+'</span><span>'+[...c.bu].map(buPill).join('')+'</span></button>'}).join('');box.hidden=false;
  box.querySelectorAll('button').forEach(b=>b.onmousedown=e=>{e.preventDefault();pick(items[+b.dataset.i].n)})};
 inp.addEventListener('input',e=>{if(e.isTrusted)show()});inp.addEventListener('focus',show);inp.addEventListener('blur',()=>setTimeout(()=>box.hidden=true,120));
 inp.addEventListener('keydown',e=>{if(box.hidden)return;const bs=[...box.querySelectorAll('button')];if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();idx=(idx+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length;bs.forEach((b,i)=>b.classList.toggle('on',i===idx))}else if(e.key==='Enter'&&idx>=0){e.preventDefault();pick(items[idx].n)}else if(e.key==='Escape'){box.hidden=true;e.stopPropagation()}})}
const acObs=new MutationObserver(()=>document.querySelectorAll('#ac_cli,#f_cliente,#ql_c,#nt_f,input[data-o="cliente"]').forEach(acAttach));acObs.observe(document.body,{childList:true,subtree:true});
const UNRX=/\s*\((€\/h|€|%|giorni|settimane)(?:,\s*([^)]+))?\)\s*$/;
/* Griglia dei campi: niente campo da solo sull'ultima riga, riduce le colonne se serve */
function balanceForms(){{const D=$('drawer');if(!(dState&&['prog','prev','fat'].includes(dState.k)&&!dState.isNew)){const sv=$('dSaved');sv&&sv.classList.remove('on')}D&&D.classList.toggle('airy',!!(dState&&(dState.isNew||['action','cost','lead','notula','pnew','rinnovo'].includes(dState.k))))}document.querySelectorAll('#drawer .form').forEach(fm=>{const w=fm.clientWidth;if(!w)return;const max=fm.classList.contains('f3')?(w<420?1:3):Math.max(1,Math.min(fm.classList.contains('f2')?2:4,Math.floor((w+12)/(180+12))));fm.style.gridTemplateColumns='repeat(12,minmax(0,1fr))';
 let run=[];const flush=()=>{const k=run.length;if(!k)return;const rows=Math.ceil(k/max),base=Math.floor(k/rows),ex=k%rows;let i=0;for(let r=0;r<rows;r++){const sz=base+(r<ex?1:0);for(let j=0;j<sz;j++)run[i++].style.gridColumn='span '+(12/sz)}run=[]};
 [...fm.children].forEach(c=>{if(c.hidden||getComputedStyle(c).display==='none')return;if(c.classList.contains('w')||c.classList.contains('step')){flush();c.style.gridColumn='1/-1'}else run.push(c)});flush()})}
addEventListener('resize',()=>balanceForms());
function enhanceInputs(){balanceForms();document.querySelectorAll('.fld:not([data-u])').forEach(f=>{f.dataset.u='1';const lb=f.querySelector(':scope>label'),inp=f.querySelector(':scope>input');if(!lb||!inp||inp.readOnly||inp.type==='checkbox')return;
 let unit='';const tn=[...lb.childNodes].filter(n=>n.nodeType===3).pop();
 if(tn){const m=tn.textContent.match(UNRX);if(m){unit=m[1];tn.textContent=tn.textContent.replace(UNRX,m[2]?' ('+m[2]+')':'')}}
 const isDate=inp.type==='date';if(!unit&&!isDate)return;
 const g=document.createElement('div');g.className='ig'+(isDate?' igd':'');inp.replaceWith(g);g.appendChild(inp);
 if(isDate){inp.hidden=true;inp.tabIndex=-1;const vis=document.createElement('input');vis.type='text';vis.inputMode='numeric';vis.placeholder='gg/mm/aaaa';vis.autocomplete='off';vis.value=inp.value?fd(inp.value):'';vis.setAttribute('aria-label',(lb.textContent||'Data').trim()+' (gg/mm/aaaa)');inp._vis=vis;g.insertBefore(vis,inp);
  vis.onchange=()=>{const v=vis.value.trim();if(!v){dpSet(inp,'');return}const p=dpParse(v);if(p)dpSet(inp,p);else{vis.value=inp.value?fd(inp.value):'';toast('Data non valida: scrivila come gg/mm/aaaa')}};
  vis.onclick=()=>{if(matchMedia('(pointer:coarse)').matches)dpOpen(inp)};vis.onkeydown=e=>{if(e.key==='ArrowDown'||(e.key===' '&&!vis.value)){e.preventDefault();dpOpen(inp)}};
  if(matchMedia('(pointer:coarse)').matches)vis.readOnly=true;if(inp.disabled){vis.disabled=true;vis.placeholder=' '}relNote(inp);}
 const u=document.createElement(isDate?'button':'span');u.className='u';if(isDate){u.type='button';u.setAttribute('aria-label','Apri calendario');u.innerHTML=ico('calendario',22);u.onclick=()=>dpOpen(inp);if(inp.disabled)u.disabled=true}else{u.textContent=unit;inp.classList.add('num')}g.appendChild(u)})}
const enh=new MutationObserver(enhanceInputs);enh.observe(document.body,{childList:true,subtree:true});


fixIgyDemo();
try{syncCli()}catch(e){console.error(e)}


render();

/* ---------- Dispositivi autorizzati (Impostazioni → Dispositivi) ---------- */
const relTime=t=>{if(!t)return '—';const m=Math.round((Date.now()-t)/60000);return m<1?'adesso':m<60?m+' min fa':m<1440?Math.round(m/60)+' h fa':fd(new Date(t).toISOString().slice(0,10))};
async function devLoad(){const box=$('devBox');if(!box)return;
 let r;try{r=await PM.listDevices()}catch(e){box.innerHTML='<div class="box set setw"><p class="setst">'+(e.offline?'Sei offline: i dispositivi si vedono quando torna la connessione.':'Impossibile leggere i dispositivi ('+esc(e.code||e.message)+').')+'</p></div>';return}
 const ap=r.devices.filter(d=>d.status==='approved').length;
 box.innerHTML='<section class="box set setw"><header class="seth"><h2>Dispositivi autorizzati · '+ap+' di '+r.max+'</h2><p>Solo questi dispositivi possono leggere e modificare i dati di PowerMe. Per aggiungerne uno: apri PowerMe sul nuovo dispositivo, scegli <b>Collega a PowerMe</b> e approvalo qui solo se il codice è identico.</p></header><div class="setc"><div class="tw"><table class="stack"><thead><tr><th>Dispositivo</th><th>Codice</th><th>Stato</th><th>Ultimo accesso</th><th></th></tr></thead><tbody>'+
  r.devices.map(d=>'<tr style="cursor:default" data-dev="'+d.id+'"><td><b>'+esc(d.name)+'</b>'+(d.me?' <span class="note">(questo)</span>':'')+'</td><td><code>'+d.code+'</code></td><td>'+(d.status==='approved'?'<span class="cb ok">✓ Autorizzato</span>':'<span class="cb ko">In attesa</span>')+'</td><td>'+relTime(d.lastSeen)+'</td><td class="n">'+(d.status==='pending'?'<button class="btn p sm" data-devapp="'+d.id+'"'+(ap>=r.max?' disabled title="Limite di dispositivi raggiunto"':'')+'>Approva</button> ':'')+(d.me?'':'<button class="dellink" data-devrev="'+d.id+'">'+(d.status==='pending'?'Rifiuta':'Revoca')+'</button>')+'</td></tr>').join('')+
  '</tbody></table></div><div id="devAsk"></div></div></section>'+
  setBox('Sincronizzazione','<p class="setst" id="syncNote">'+syncText()+'</p><div class="setb"><button class="btn s" data-devsync>Sincronizza ora</button><button class="btn s" data-devbk>'+ico('download')+'Scarica copia cifrata</button></div>','Avviene da sola: usa il pulsante se vuoi forzarla.');
 const ask=(html,okLbl,danger,fn)=>{const a=$('devAsk');a.className='delsec ask';a.innerHTML=html+'<div class="delbtns"><button type="button" class="btn g" data-x>Annulla</button><button type="button" class="btn '+(danger?'dd':'p')+'" data-go>'+okLbl+'</button></div>';a.querySelector('[data-x]').onclick=()=>{a.className='';a.innerHTML=''};a.querySelector('[data-go]').onclick=fn;a.scrollIntoView({block:'nearest',behavior:'smooth'})};
 box.querySelectorAll('[data-devapp]').forEach(b=>b.onclick=()=>{const d=r.devices.find(x=>x.id===b.dataset.devapp);
  ask('<p><b>Sul nuovo dispositivo «'+esc(d.name)+'» compare il codice <code>'+d.code+'</code>?</b> Approva solo se è identico: altrimenti qualcuno sta tentando di collegarsi.</p>','Sì, è identico: approva',false,async()=>{try{await PM.approve(d);toast('Dispositivo approvato ('+(r.devices.filter(x=>x.status==='approved').length+1)+' di '+r.max+')');devLoad()}catch(e){toast(e.code==='max_devices'?'Dispositivo non autorizzato: ne hai già '+r.max+'. Revocane uno in Impostazioni':'Dispositivo non autorizzato ('+(e.code||e.message)+')')}})});
 box.querySelectorAll('[data-devrev]').forEach(b=>b.onclick=()=>{const d=r.devices.find(x=>x.id===b.dataset.devrev);let step=1;
  const go=()=>ask(step===1?'<p><b>'+(d.status==='pending'?'Rifiutare':'Revocare')+' «'+esc(d.name)+'»?</b></p>':'<p><b>Confermi?</b> «'+esc(d.name)+'» non potrà più leggere né modificare i dati. Per riaverlo dovrai collegarlo di nuovo.</p>',step===1?'Continua':(d.status==='pending'?'Rifiuta':'Revoca definitivamente'),step===2,async()=>{if(step===1){step=2;return go()}try{await PM.revoke(d.id);toast('Dispositivo «'+d.name+'» revocato: non legge più i dati');devLoad()}catch(e){toast('Operazione non riuscita ('+(e.code||e.message)+'). Controlla la connessione e riprova')}});go()});
 box.querySelector('[data-devsync]').onclick=async()=>{await PM.sync();const n=$('syncNote');n&&(n.textContent=syncText())};
 box.querySelector('[data-devbk]').onclick=async()=>saveFile('powerme-cifrato-'+today()+'.json',await PM.exportEncrypted(),'application/json');
}
function syncText(){const t=PM.lastOk;return t?'Ultima sincronizzazione: '+new Date(t).toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'})+(PM.lastErr?' · ultimo tentativo: '+(PM.lastErr==='offline'?'offline':'errore'):''):(PM.lastErr==='offline'?'Offline: le modifiche restano su questo dispositivo e partono quando torna la connessione.':'Non ancora sincronizzato.')}

window.toast=toast;
window.document.addEventListener('change',e=>{const t=e.target,v=t&&t.closest&&t.type==='checkbox'&&t.checked&&t.closest('.vat');if(!v)return;v.querySelectorAll('input[type=checkbox]').forEach(x=>{if(x!==t&&x.checked){x.checked=false;x.dispatchEvent(new Event('change',{bubbles:true}))}})},true);
__pmDbg={get st(){return st},save:()=>save(),open:(k,id)=>openDrawer(k,id),isContab:id=>isContab(find('prog',id)),prog:id=>{const p=find('prog',id),k=projKey(p);return Object.assign({k},sopProg(p,k))}};
}
