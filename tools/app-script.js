{
const KEY='smartlift.v2';
/* ---------- Übungen (Studioplan „Ausdauer Definition“) ---------- */
const EX={
 sq:{n:'Kniebeuge Multipresse',inc:5},
 sldl:{n:'Kreuzheben gestreckte Beine Langhantel',inc:2.5},
 lunge:{n:'Ausfallschritt vorwärts Kurzhantel',inc:2,note:'pro Bein'},
 back:{n:'Rückenstrecker 45°',inc:2.5,tag:'glute'},
 thrust:{n:'Hip Thrust Maschine',inc:5,tag:'glute'},
 press:{n:'Linear Leg Press',inc:5},
 khdl:{n:'Kreuzheben Kurzhantel',inc:2},
 abd:{n:'Abduktionsmaschine',inc:2.5,tag:'iso'},
 schraeg:{n:'Bankdrücken schräg Kurzhantel',inc:2,up:1},
 ruder:{n:'Rudern einarmig Flachbank Kurzhantel',inc:2,note:'pro Seite',up:1},
 schulter:{n:'Schulterdrücken sitzend Kurzhantel',inc:2,up:1},
 latzug:{n:'Latzug am Kabelturm',inc:2.5,up:1},
 beinheben:{n:'Beinheben stützend',inc:0,bw:1,tag:'core'},
 oblique:{n:'Abdominal Oblique Crunch',inc:2.5,tag:'core'},
 isolow:{n:'Iso-Lateral Low Row',inc:5,up:1},
 bankmp:{n:'Bankdrücken Multipresse',inc:5,up:1},
 isohigh:{n:'Iso-Lateral High Row',inc:5,up:1},
 schultermp:{n:'Schulterdrücken sitzend Multipresse',inc:5,up:1},
 ham:{n:'Beinbeuger liegend Maschine',inc:2.5},
 kick_pump:{n:'Kabel-Kickbacks mit Fußschlaufe (Pump)',inc:2.5,note:'pro Seite',tag:'pump'},
 thrust_pump:{n:'Hip Thrust Maschine (Pump)',inc:5,tag:'pump'},
 abd_pump:{n:'Abduktionsmaschine (Pump)',inc:2.5,tag:'pump'},
 kick:{n:'Kickbacks am Kabelturm',inc:2.5,note:'pro Bein',tag:'iso'}
};
const L1=['Beine & Po 1',[['T1','sq',4],['T2','sldl',4],['T2','lunge',3],['T3','back',3]]];
const UA=['Oberkörper · Drücken zuerst + Glute-Pump',[['T1','schraeg',4],['T2','ruder',3],['T2','schulter',3],['T2','latzug',3],['T3','kick_pump',2],['T3','abd_pump',3],['T3','beinheben',2]]];
const L3=['Beine & Po 3',[['T1','thrust',4],['T2','press',3],['T2','khdl',3],['T3','abd',3]]];
const UB=['Oberkörper · Ziehen zuerst + Glute-Pump',[['T2','isolow',3],['T2','bankmp',3],['T2','isohigh',3],['T2','schultermp',3],['T3','kick_pump',2],['T3','thrust_pump',3],['T3','beinheben',2]]];
const L5=['Beine & Po 5',[['T1','sq',4],['T1','thrust',4],['T2','sldl',3],['T3','ham',3],['T3','kick',3]]];
const D=([n,s])=>({n,s});
const PLANS={
 3:{sub:'2× Beine & Po, 1× Oberkörper. Abgeleitet vom 5-Tage-Plan.',days:[D(['Beine & Po A',[['T1','sq',4],['T2','sldl',4],['T2','lunge',3],['T3','back',3],['T3','abd',3]]]),D(['Oberkörper + Glute-Pump',[['T1','schraeg',4],['T2','ruder',3],['T2','schulter',3],['T2','latzug',3],['T3','kick_pump',2],['T3','abd_pump',3],['T3','beinheben',2]]]),D(['Beine & Po B',[['T1','thrust',4],['T2','press',3],['T2','khdl',3],['T3','ham',3],['T3','kick',3]]])]},
 4:{sub:'2× Beine & Po, 2× Oberkörper (Drücken und Ziehen im Wechsel). Abgeleitet vom 5-Tage-Plan.',days:[D(L1),D(UA),D(['Beine & Po 3',[['T1','thrust',4],['T2','press',3],['T2','khdl',3],['T3','abd',3],['T3','kick',3]]]),D(UB)]},
 5:{sub:'Dein Studioplan (Booty Bombshell): 3× Beine & Po, 2× Oberkörper. Tag 2 Drücken zuerst, Tag 4 Ziehen zuerst.',days:[D(L1),D(UA),D(L3),D(UB),D(L5)]}
};
const REST={T1:120,T2:90,T3:60};
/* ---------- Schema-Bibliothek (Kategorien wie bei Zero to Hero) ---------- */
const CATS=[
 {id:'ad',n:'Ausdauer & Definition',d:'Viele Wiederholungen, kurze Pausen, Ja/Nein nach Kilo-Regel. Für Definition und Kraftausdauer.'},
 {id:'hy',n:'Hypertrophie',d:'Muskelaufbau nach Bret Contreras: T1 schwer 6–10, T2 8–12, T3 Burn 12–20.'},
 {id:'pb',n:'Powerbuilding',d:'Kraft in den Grundübungen, Muskelaufbau im Zubehör.'},
 {id:'kr',n:'Kraft',d:'Wenige Wiederholungen, lange Pausen. GZCLP T1 als Raster mit % vom Trainings-Max.'},
 {id:'pu',n:'Pump',d:'Kurze Blöcke am Ende: leichtes Gewicht, 15–20 Wdh., 45–60 s Pause, letzter Satz nahe am Versagen. Gilt bei jedem Prinzip.'},
 {id:'eigen',n:'Eigene Schemata',d:'Von dir angelegt oder kopiert. Wdh.-Bereich mit Ja/Nein oder Raster mit % vom Trainings-Max.'}
];
const PRINC=CATS.filter(c=>['ad','hy','pb','kr'].includes(c.id));
const SCH={
 ad_t1:{c:'ad',n:'AD Grundübung',r:[12,12],rest:90,tier:'T1'},
 ad_glute:{c:'ad',n:'AD Glute',r:[12,15],rest:90,tier:'T1'},
 ad_t2:{c:'ad',n:'AD Zubehör',r:[10,12],rest:75,tier:'T2'},
 ad_t2l:{c:'ad',n:'AD Beine Zubehör',r:[12,15],rest:75,tier:'T2'},
 ad_iso:{c:'ad',n:'AD Isolation',r:[15,20],rest:45,tier:'T3'},
 ad_core:{c:'ad',n:'AD Rumpf',r:[15,20],rest:45,tier:'T3'},
 hy_t1:{c:'hy',n:'Bret T1',r:[6,10],rest:150,tier:'T1'},
 hy_t2:{c:'hy',n:'Bret T2',r:[8,12],rest:90,tier:'T2'},
 hy_t3:{c:'hy',n:'Bret T3',r:[12,20],rest:60,tier:'T3'},
 pb_t1:{c:'pb',n:'Powerbuilding T1',r:[5,8],rest:180,tier:'T1'},
 pb_t2:{c:'pb',n:'Powerbuilding T2',r:[8,12],rest:120,tier:'T2'},
 pb_t3:{c:'pb',n:'Powerbuilding T3',r:[12,15],rest:60,tier:'T3'},
 kr_t1:{c:'kr',n:'GZCLP T1 (Raster)',rest:180,tier:'T1',grid:[[{r:3,p:85},{r:3,p:85},{r:3,p:85},{r:3,p:85},{r:3,p:85,a:1}],[{r:3,p:87.5},{r:3,p:87.5},{r:3,p:87.5},{r:3,p:87.5},{r:3,p:87.5,a:1}],[{r:3,p:90},{r:3,p:90},{r:3,p:90},{r:3,p:90},{r:3,p:90,a:1}]]},
 kr_t2:{c:'kr',n:'GZCLP T2',r:[10,10],rest:120,tier:'T2'},
 kr_t3:{c:'kr',n:'GZCLP T3',r:[15,15],rest:60,tier:'T3',amrap:1},
 pu_glute:{c:'pu',n:'Glute-Pump',r:[15,20],rest:50,tier:'T3',note:'Leichtes Gewicht, letzter Satz nahe am Versagen.'},
 pu_kick:{c:'pu',n:'Kickback-Pump',r:[20,20],rest:45,tier:'T3',note:'20 pro Seite, letzter Satz nahe am Versagen.'}
};
/* ---------- Speicher ---------- */
let S={plan:null,cat:'ad',day:0,hist:{},sessions:[],cur:null,ov:{},tm:{},custom:{},sch:{},exc:{}};
try{const r=JSON.parse(localStorage.getItem(KEY)||'null');if(r&&typeof r==='object')S=Object.assign(S,r)}catch(e){}
for(const k of ['ov','tm','custom','sch','exc','hist'])if(!S[k]||typeof S[k]!=='object')S[k]={};
if(!Array.isArray(S.sessions))S.sessions=[];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const EXA=id=>EX[id]||S.exc[id]||{n:id,inc:2.5};
const ALLEX=()=>Object.assign({},EX,S.exc);
const SCHA=()=>Object.assign({},SCH,S.sch);
const catN=id=>(CATS.find(c=>c.id===id)||{n:id}).n;
const plan=()=>S.plan&&PLANS[S.plan]?{sub:PLANS[S.plan].sub,days:S.custom[S.plan]||PLANS[S.plan].days}:null;
const clone=o=>JSON.parse(JSON.stringify(o));
function editableDays(){if(!S.custom[S.plan])S.custom[S.plan]=clone(PLANS[S.plan].days);return S.custom[S.plan]}
/* ---------- Hilfen ---------- */
const fmt=w=>w==null||w===''||isNaN(w)?'–':(Math.round(w*10)/10).toString().replace('.',',');
const roundTo=(w,inc)=>inc?Math.round(w/inc)*inc:Math.round(w*2)/2;
const rr=r=>r[0]===r[1]?''+r[0]:r[0]+'–'+r[1];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=v=>{const n=parseFloat(String(v).replace(',','.'));return isNaN(n)?null:n};
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const e1rm=m=>m&&m.w?m.w*(1+(m.r||1)/30):null;           // Epley
const tmOf=id=>{const e=e1rm(S.tm[id]);return e?e*0.9:null};  // Trainings-Max = 90 % des geschätzten 1RM
/* ---------- Schema-Zuordnung ---------- */
function autoSch(cat,t,id){const e=EXA(id);if(e.tag==='pump')return id==='kick_pump'?'pu_kick':'pu_glute';
  if(cat==='ad'){if(e.tag==='core')return'ad_core';if(e.tag==='iso')return'ad_iso';if(e.tag==='glute')return'ad_glute';if(e.up||id==='lunge')return'ad_t2';if(t==='T1'||id==='sldl'||id==='khdl')return'ad_t1';return'ad_t2l'}
  return cat+'_'+t.toLowerCase()}
const schId=(t,id)=>{const o=S.ov[id];return o&&SCHA()[o]?o:autoSch(S.cat||'ad',t,id)};
const schOf=(t,id)=>SCHA()[schId(t,id)];
const gridRange=g=>{const a=g.flat().map(c=>c.r);return[Math.min(...a),Math.max(...a)]};
const schRange=sc=>sc.grid?gridRange(sc.grid):sc.r;
const schDesc=sc=>sc.grid?`Raster · ${sc.grid.length} Workouts · ${rr(gridRange(sc.grid))} Wdh. · % vom Max`:`${rr(sc.r)} Wdh.${sc.amrap?' (letzter Satz AMRAP)':''}`;
/* ---------- Empfehlung: Raster oder Ja/Nein (Kilo-Prinzip: Ja steigert, 2× Nein → −10 % und +1 Satz) ---------- */
function rec(t,id,n){
  const e=EXA(id),sid=schId(t,id),sc=SCHA()[sid],h=S.hist[id]||[],tm=tmOf(id),last=h.length?h[h.length-1]:null;
  if(sc.grid){
    const k=h.filter(x=>x.sc===sid).length%sc.grid.length,col=sc.grid[k];
    const sets=col.map(c=>({r:c.r,a:c.a?1:0,w:e.bw?0:tm?roundTo(tm*c.p/100,e.inc):last?last.w:null,p:c.p}));
    return{sid,sc,sets,rr:gridRange([col]),col:k,why:`Raster ${esc(sc.n)}: Workout ${k+1} von ${sc.grid.length}`+(tm?` · Gewicht aus ${fmt(tm)} kg Trainings-Max`:' · kein Max eingetragen: Gewicht selbst wählen')};
  }
  const R=sc.r,mk=(w,c)=>Array.from({length:c},(_,j)=>({r:R[1],w:e.bw?0:w,a:sc.amrap&&j===c-1?1:0}));
  if(!last){
    if(tm){const w=roundTo(e1rm(S.tm[id])/(1+(R[1]+2)/30),e.inc);return{sid,sc,sets:mk(w,n),rr:R,why:`Aus deinem Max abgeleitet (${fmt(S.tm[id].w)} kg × ${S.tm[id].r}), etwa 2 Wdh. Reserve.`}}
    return{sid,sc,sets:mk(null,n),rr:R,why:'Erstes Mal: Gewicht wählen, bei dem die Wdh. gerade so sauber gehen.'};
  }
  let nein=0;for(let i=h.length-1;i>=0&&h[i].ok===false&&!h[i].korr;i--)nein++;
  if(last.ok===true)return{sid,sc,sets:mk(last.w+e.inc,n),rr:R,why:'Letztes Mal Ja: +'+fmt(e.inc)+' kg.'};
  if(nein>=2)return{sid,sc,sets:mk(roundTo(last.w*0.9,e.inc),n+1),rr:R,korr:1,why:'Zweimal Nein: Auto-Korrektur −10 % Gewicht, +1 Satz.'};
  if(last.ok===false)return{sid,sc,sets:mk(last.w,n),rr:R,why:'Letztes Mal Nein: gleiches Gewicht, neuer Versuch.'};
  return{sid,sc,sets:mk(last.w,n),rr:R,why:'Gleiches Gewicht wie letztes Mal.'};
}
const lastTxt=id=>{const h=S.hist[id];if(!h||!h.length)return'';const l=h[h.length-1];return l.reps.join('/')+' × '+fmt(l.w)+' kg · '+(l.ok===true?'JA':l.ok===false?'NEIN':'–')+' · '+new Date(l.d).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit'})};
/* ---------- Grundgerüst ---------- */
const app=document.getElementById('app');
let view='home',pick=S.day,back=null;
const hd=(k,t,extra='')=>`<div class="hd"><div class="top"><div class="k">${k}</div><button class="menu" id="mn" type="button">MENÜ</button></div><h1 class="t">${t}</h1>${extra}</div>`;
const wireMenu=()=>{const m=document.getElementById('mn');if(m)m.onclick=menu};
function doneThisWeek(i){const wk=Date.now()-6*864e5;return S.sessions.some(s=>s.plan===S.plan&&s.day===i&&s.end>wk)}
function home(){
  view='home';const P=plan();if(pick>=P.days.length)pick=0;if(S.day>=P.days.length)S.day=0;const d=P.days[pick];
  app.innerHTML=hd(`${esc(catN(S.cat))} · ${S.plan} Tage${S.custom[S.plan]?' · angepasst':''}`,`${pick===S.day?'Heute':'Tag '+(pick+1)}: ${esc(d.n)}`)+`
  <div class="days">${P.days.map((x,i)=>`<button type="button" data-d="${i}" aria-pressed="${i===pick}" class="${doneThisWeek(i)?'done':''}">TAG ${i+1}</button>`).join('')}</div>
  <div class="wrap"><div class="sub k" style="display:flex;justify-content:space-between"><span>${pick===S.day?'Als Nächstes dran':'Vorschlag ist Tag '+(S.day+1)} · ${d.s.length} Übungen</span><button type="button" class="lnk" id="edit">BEARBEITEN ›</button></div>
  ${d.s.map(([t,id,n])=>{const e=EXA(id),r=rec(t,id,n),w=r.sets[0]?r.sets[0].w:null;return`<div class="card" data-x="${t}:${id}" role="button" tabindex="0"><div class="tier ${t}">${t}</div><div style="min-width:0"><div class="nm">${esc(e.n)}</div><div class="mt">${r.sets.length} × ${rr(r.rr)} WDH.${e.note?' · '+esc(e.note).toUpperCase():''}${r.korr?' · <span class="flag">AUTO-KORREKTUR</span>':''}</div><div class="mt" style="color:var(--pink)">SCHEMA ${esc(r.sc.n).toUpperCase()}${S.ov[id]?' · EIGENE WAHL':''} ›</div></div><div class="rt">${e.bw?'KÖRPER':w==null?'–':fmt(w)+' kg'}<small>${S.hist[id]?'LETZTES MAL '+fmt(S.hist[id].at(-1).w):S.tm[id]?'AUS MAX':'NEU'}</small></div></div>`}).join('')}
  </div><div class="bar"><button class="btn" id="go" type="button">Training starten</button></div>`;
  app.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{pick=+b.dataset.d;home()});
  app.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{const [t,id]=b.dataset.x.split(':');pickSch(t,id)});
  document.getElementById('go').onclick=()=>S.cur?resumeAsk(()=>start(pick)):start(pick);
  document.getElementById('edit').onclick=()=>{back=home;editor(pick)};
  wireMenu();
}
/* ---------- Planwahl: Prinzip, Tage, dann Training Maxes ---------- */
function choose(){
  view='choose';const cat=S.cat||'ad';
  app.innerHTML=`<div class="hd"><div class="top"><div class="k">Schritt 1 Prinzip · 2 Tage · 3 Maxes</div>${S.plan?'<button class="menu" id="mn" type="button">MENÜ</button>':''}</div><h1 class="t">Dein Prinzip</h1><div style="font-size:13px;color:#E6D6DF;margin-top:6px">Das Prinzip wählt pro Übung das passende Schema aus der Bibliothek. Du kannst später wechseln, dein Verlauf bleibt.</div></div>
  <div class="wrap"><div class="seg2">${PRINC.map(c=>`<button type="button" data-c="${c.id}" aria-pressed="${c.id===cat}">${esc(c.n).toUpperCase()}</button>`).join('')}</div>
  <div style="font-size:13px;color:var(--mute);padding:0 4px 12px">${esc(catN(cat))}: ${esc(CATS.find(c=>c.id===cat).d)}</div>
  <div class="sub k">Wie oft trainierst du?</div>
  ${[3,4,5].map(n=>`<button type="button" class="card" data-p="${n}" style="width:100%;text-align:left;border:${S.plan==n?'2px solid var(--pink)':'0'}"><div class="tier ${n===5?'T1':'T2'}" style="flex-direction:column;line-height:1">${n}<span style="font-size:8px;font-family:var(--fm)">TAGE</span></div><div><div class="nm">${n} Tage${n===5?' <span class="flag">· DEIN STUDIOPLAN</span>':' <span class="flag">· VORSCHLAG</span>'}${S.custom[n]?' <span class="flag">· ANGEPASST</span>':''}</div><div class="mt" style="font-family:var(--fb);font-size:12px">${esc(PLANS[n].sub)}</div><div class="mt">${(S.custom[n]||PLANS[n].days).map(d=>d.n).join(' · ').toUpperCase()}</div></div></button>`).join('')}
  <div class="hint">Die Übungsauswahl stammt aus deinem Studioplan „Ausdauer Definition“ und lässt sich danach unter „Bearbeiten“ ändern.</div></div>`;
  app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{S.cat=b.dataset.c;save();choose()});
  app.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{S.plan=+b.dataset.p;S.day=0;pick=0;save();maxes(true)});
  wireMenu();
}
function mainLifts(){const P=plan(),ids=[];P.days.forEach(d=>d.s.forEach(([t,id])=>{if((t==='T1'||schOf(t,id).grid)&&!EXA(id).bw&&!ids.includes(id))ids.push(id)}));return ids}
function maxes(onboarding){
  view='maxes';const ids=mainLifts();
  app.innerHTML=hd(onboarding?'Schritt 3 von 3':'Training Maxes','Training Maxes',`<div style="font-size:13px;color:#E6D6DF;margin-top:6px">Ein Max pro Hauptübung. Trag ein Gewicht ein, das du aktuell sauber für die genannten Wdh. schaffst. Daraus berechnet die App dein Startgewicht in T1, T2 und T3 und die Prozent-Raster. Leer lassen geht auch.</div>`)+`
  <div class="wrap">${ids.map(id=>{const m=S.tm[id]||{},e=e1rm(m);return`<div class="card" style="display:block"><div class="nm">${esc(EXA(id).n)}</div>
   <div style="display:flex;gap:8px;margin-top:8px;align-items:center"><div class="fld" style="flex:1.3"><input inputmode="decimal" data-tm="${id}" data-k="w" value="${m.w?fmt(m.w):''}" placeholder="kg" aria-label="Gewicht ${esc(EXA(id).n)}"><span>KG</span></div><span class="mt">×</span><div class="fld" style="flex:1"><input inputmode="numeric" data-tm="${id}" data-k="r" value="${m.r||5}" aria-label="Wiederholungen ${esc(EXA(id).n)}"><span>WDH</span></div></div>
   <div class="mt" style="margin-top:6px" data-out="${id}">${e?`GESCHÄTZTES 1RM ${fmt(e)} KG · TRAININGS-MAX ${fmt(e*0.9)} KG`:'NOCH KEIN MAX'}</div></div>`}).join('')}
   <div class="hint">Trainings-Max = 90 % des geschätzten 1RM (Formel nach Epley). Ab dem ersten Training steuert Ja/Nein das Gewicht, der Max bleibt Grundlage für Raster-Schemata.</div></div>
  <div class="bar"><button class="btn" id="ok" type="button">${onboarding?'Fertig, zum Plan':'Speichern'}</button></div>`;
  app.querySelectorAll('[data-tm]').forEach(inp=>inp.oninput=()=>{const id=inp.dataset.tm,m=S.tm[id]||{r:5};m[inp.dataset.k]=inp.dataset.k==='w'?num(inp.value):Math.max(1,Math.round(num(inp.value)||1));if(m.w)S.tm[id]=m;else delete S.tm[id];save();const e=e1rm(S.tm[id]);app.querySelector(`[data-out="${id}"]`).textContent=e?`GESCHÄTZTES 1RM ${fmt(e)} KG · TRAININGS-MAX ${fmt(e*0.9)} KG`:'NOCH KEIN MAX'});
  document.getElementById('ok').onclick=()=>{if(back){const b=back;back=null;b()}else home()};
  wireMenu();
}
/* ---------- Programm bearbeiten ---------- */
let edDay=0;
function editor(d){
  view='edit';if(d!=null)edDay=d;const P=plan();if(edDay>=P.days.length)edDay=0;const day=P.days[edDay];
  app.innerHTML=hd('Programm · '+S.plan+' Tage','Programm bearbeiten')+`
  <div class="days">${P.days.map((x,i)=>`<button type="button" data-d="${i}" aria-pressed="${i===edDay}">TAG ${i+1}</button>`).join('')}</div>
  <div class="wrap"><div class="fld" style="margin-bottom:10px"><input id="dn" value="${esc(day.n)}" aria-label="Name des Tages" style="text-align:left;padding:0 10px;font-family:var(--fd);text-transform:uppercase"></div>
  ${day.s.map(([t,id,n],j)=>`<div class="card ed"><button type="button" class="tier ${t}" data-a="tier" data-j="${j}" aria-label="Tier wechseln">${t}</button>
   <div style="min-width:0;flex:1"><button type="button" class="nm lnk2" data-a="swap" data-j="${j}">${esc(EXA(id).n)} ⇄</button>
    <div class="mini"><button type="button" data-a="s-" data-j="${j}" aria-label="Weniger Sätze">−</button><span class="mt">${n} SÄTZE</span><button type="button" data-a="s+" data-j="${j}" aria-label="Mehr Sätze">+</button></div></div>
   <div class="mv"><button type="button" data-a="up" data-j="${j}" aria-label="Nach oben" ${j===0?'disabled':''}>↑</button><button type="button" data-a="dn" data-j="${j}" aria-label="Nach unten" ${j===day.s.length-1?'disabled':''}>↓</button><button type="button" data-a="rm" data-j="${j}" aria-label="Entfernen">✕</button></div></div>`).join('')}
  <div class="small"><button type="button" id="add">+ ÜBUNG</button>${S.custom[S.plan]?'<button type="button" id="reset">VORLAGE WIEDERHERSTELLEN</button>':''}</div>
  <div class="hint">Änderungen gelten ab dem nächsten Training. Tier antippen wechselt T1 → T2 → T3, der Name tauscht die Übung.</div></div>
  <div class="bar"><button class="btn" id="ok" type="button">Fertig</button></div>`;
  const ed=()=>editableDays()[edDay];
  app.querySelectorAll('.days [data-d]').forEach(b=>b.onclick=()=>editor(+b.dataset.d));
  document.getElementById('dn').onchange=e=>{ed().n=e.target.value.trim()||ed().n;save()};
  app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,a=b.dataset.a,s=ed().s;
    if(a==='tier'){s[j][0]={T1:'T2',T2:'T3',T3:'T1'}[s[j][0]]}
    if(a==='s+')s[j][2]=Math.min(10,s[j][2]+1);if(a==='s-')s[j][2]=Math.max(1,s[j][2]-1);
    if(a==='up'&&j>0)[s[j-1],s[j]]=[s[j],s[j-1]];if(a==='dn'&&j<s.length-1)[s[j+1],s[j]]=[s[j],s[j+1]];
    if(a==='rm'){s.splice(j,1)}
    if(a==='swap'){exPicker('Übung tauschen',id=>{ed().s[j][1]=id;save();editor()});return}
    save();editor()});
  document.getElementById('add').onclick=()=>exPicker('Übung hinzufügen',id=>{ed().s.push(['T2',id,3]);save();editor()});
  const rs=document.getElementById('reset');if(rs)rs.onclick=()=>{delete S.custom[S.plan];save();editor()};
  document.getElementById('ok').onclick=()=>{if(back){const b=back;back=null;b()}else home()};
  wireMenu();
}
function exPicker(title,cb){
  const all=ALLEX();
  openS(`<h2>${esc(title)}</h2><input type="search" id="xq" placeholder="Suchen" style="width:100%;height:44px;border:1.5px solid var(--line);border-radius:6px;padding:0 10px;margin-bottom:6px">
  <div id="xl"></div>
  <div class="k" style="color:var(--mute);margin:14px 0 6px">Eigene Übung anlegen</div>
  <div style="display:flex;gap:6px"><input id="xn" placeholder="Name" style="flex:2;height:44px;border:1.5px solid var(--line);border-radius:6px;padding:0 10px"><input id="xi" inputmode="decimal" placeholder="Schritt kg" value="2,5" style="flex:1;height:44px;border:1.5px solid var(--line);border-radius:6px;padding:0 10px"></div>
  <button type="button" class="li" id="xadd">+ Anlegen und wählen</button><button type="button" class="li" id="xx">Abbrechen</button>`);
  const list=()=>{const q=document.getElementById('xq').value.trim().toLowerCase();document.getElementById('xl').innerHTML=Object.entries(all).filter(([k,v])=>!q||v.n.toLowerCase().includes(q)).sort((a,b)=>a[1].n.localeCompare(b[1].n,'de')).map(([k,v])=>`<button type="button" class="li" data-id="${k}">${esc(v.n)}${S.exc[k]?' <span class="mt">· EIGENE</span>':''}</button>`).join('');
    sheet.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{closeS();cb(b.dataset.id)})};
  list();document.getElementById('xq').oninput=list;
  document.getElementById('xadd').onclick=()=>{const n=document.getElementById('xn').value.trim();if(!n)return;const id='u_'+Date.now().toString(36);S.exc[id]={n,inc:num(document.getElementById('xi').value)||2.5};save();closeS();cb(id)};
  document.getElementById('xx').onclick=closeS;
}
/* ---------- Training ---------- */
function build(t,id,n){const r=rec(t,id,n);return{t,id,sid:r.sid,sc:r.sc.n,scn:r.sc.note||'',rr:r.rr,col:r.col,grid:!!r.sc.grid,rest:r.sc.rest,korr:r.korr||0,why:r.why,ok:null,sets:r.sets.map(s=>({w:s.w,r:s.r,a:s.a||0,p:s.p,done:false}))}}
function start(i){S.cur={day:i,i:0,start:Date.now(),ex:plan().days[i].s.map(([t,id,n])=>build(t,id,n))};save();train()}
function train(){
  view='train';const c=S.cur;if(c.i>=c.ex.length)c.i=c.ex.length-1;const x=c.ex[c.i],e=EXA(x.id);
  const allDone=x.sets.every(s=>s.done),ci=x.sets.findIndex(s=>!s.done);
  app.innerHTML=`<div class="tr"><div class="hd"><div class="top"><div class="k">Tag ${c.day+1} · Übung ${c.i+1}/${c.ex.length}</div><button class="menu" id="mn" type="button">MENÜ</button></div>
  <div style="display:flex;gap:10px;align-items:center;margin-top:6px"><div class="tier ${x.t}" style="${x.t==='T3'?'border-color:#F6EEF2':''}">${x.t}</div><h1 class="t" style="margin:0">${esc(e.n)}</h1></div>
  <div class="dots">${c.ex.map((y,j)=>`<i class="${y.sets.every(s=>s.done)?'d':j===c.i?'c':''}"></i>`).join('')}</div>
  <div class="lm">Ziel: <b>${x.sets.length} × ${rr(x.rr)} Wdh.</b> · ${esc(x.sc)}${x.scn?'<br>'+esc(x.scn):''}${e.note?' · '+esc(e.note):''}<br>${S.hist[x.id]?'Letztes Mal: '+esc(lastTxt(x.id))+'<br>':''}<span style="color:#D9BFCD">${x.why}</span></div></div>
  <div class="wrap"><div class="sets">${x.sets.map((s,j)=>`<div class="set ${j===ci?'cur':''}"><div class="n">${j+1}${s.a?'<small>AMRAP</small>':''}${s.p?`<small>${fmt(s.p)} %</small>`:''}</div>
   <div class="fld"><button type="button" data-a="w-" data-j="${j}" aria-label="Weniger Gewicht">−</button><input inputmode="decimal" data-f="w" data-j="${j}" value="${s.w==null?'':fmt(s.w)}" placeholder="kg" aria-label="Gewicht Satz ${j+1}"><span>KG</span><button type="button" data-a="w+" data-j="${j}" aria-label="Mehr Gewicht">+</button></div>
   <div class="fld"><button type="button" data-a="r-" data-j="${j}" aria-label="Weniger Wiederholungen">−</button><input inputmode="numeric" data-f="r" data-j="${j}" value="${s.r}" aria-label="Wiederholungen Satz ${j+1}"><span>WDH</span><button type="button" data-a="r+" data-j="${j}" aria-label="Mehr Wiederholungen">+</button></div>
   <button type="button" class="ok ${s.done?'on':''}" data-a="ok" data-j="${j}" aria-label="Satz ${j+1} fertig">✓</button></div>`).join('')}</div>
   <div class="small"><button type="button" id="addset">+ SATZ</button><button type="button" id="delset">− SATZ</button><button type="button" id="swap">⇄ TAUSCHEN</button></div>
   ${allDone?`<div class="yn"><div class="k" style="color:#D9BFCD">${x.grid?'Alle Sätze wie geplant geschafft?':`Alle Sätze am oberen Ende (${x.rr[1]} Wdh.) geschafft?`}</div><div class="row"><button type="button" class="ja" id="ja" aria-pressed="${x.ok===null?'':x.ok===true}">JA</button><button type="button" class="nein" id="nein" aria-pressed="${x.ok===null?'':x.ok===false}">NEIN</button></div></div>`:`<div class="hint">Tippe ✓ nach jedem Satz. Danach startet die Pause.</div>`}
  </div>
  <div class="bar"><button class="btn ghost" id="prev" type="button" ${c.i===0?'disabled':''} aria-label="Vorherige Übung">‹</button><button class="btn" id="next" type="button">${c.i<c.ex.length-1?'Nächste Übung':'Training beenden'}</button></div></div>`;
  app.querySelectorAll('input[data-f]').forEach(inp=>inp.onchange=()=>{const s=x.sets[+inp.dataset.j];if(inp.dataset.f==='w'){s.w=num(inp.value);for(let k=+inp.dataset.j+1;k<x.sets.length;k++)if(!x.sets[k].done&&!x.grid)x.sets[k].w=s.w}else s.r=Math.max(0,Math.round(num(inp.value)||0));save();setTimeout(train,0)});
  app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,s=x.sets[j],a=b.dataset.a,inc=e.inc||1;
    if(a==='w+'||a==='w-'){s.w=Math.max(0,(s.w||0)+(a==='w+'?inc:-inc));if(!x.grid)for(let k=j+1;k<x.sets.length;k++)if(!x.sets[k].done)x.sets[k].w=s.w}
    if(a==='r+')s.r++;if(a==='r-')s.r=Math.max(0,s.r-1);
    if(a==='ok'){s.done=!s.done;if(s.done){if(x.sets.every(q=>q.done)&&x.ok===null&&x.sets.every((q,k)=>q.r>=(x.grid?q.r:x.rr[1])&&(!x.grid||q.r>=gridTarget(x,k))))x.ok=true;timer(x.rest||REST[x.t])}}
    save();train()});
  document.getElementById('addset').onclick=()=>{const l=x.sets.at(-1);x.sets.push({w:l?l.w:null,r:l?l.r:x.rr[1],done:false});save();train()};
  document.getElementById('delset').onclick=()=>{if(x.sets.length>1){x.sets.pop();save();train()}};
  document.getElementById('swap').onclick=()=>swapToday();
  const ja=document.getElementById('ja'),nein=document.getElementById('nein');
  if(ja){ja.onclick=()=>{x.ok=true;save();train()};nein.onclick=()=>{x.ok=false;save();train()}}
  document.getElementById('prev').onclick=()=>{c.i=Math.max(0,c.i-1);save();train();scrollTo(0,0)};
  document.getElementById('next').onclick=()=>{if(c.i<c.ex.length-1){c.i++;save();train();scrollTo(0,0)}else finish()};
  wireMenu();
}
function gridTarget(x,k){const sc=SCHA()[x.sid];if(!sc||!sc.grid)return 0;const col=sc.grid[x.col||0]||[];return(col[k]||{r:0}).r}
function swapToday(){const c=S.cur,x=c.ex[c.i];exPicker('Übung tauschen (nur heute)',id=>{c.ex[c.i]=build(x.t,id,x.sets.length);save();train()})}
function addToday(){const c=S.cur;exPicker('Übung hinzufügen (nur heute)',id=>{c.ex.splice(c.i+1,0,build('T2',id,3));c.i++;save();train()})}
function finish(){
  const c=S.cur,now=Date.now();
  const done=c.ex.filter(x=>x.sets.some(s=>s.done));
  if(!done.length){S.cur=null;save();stopTimer();home();toast('Nichts erfasst, Training verworfen.');return}
  done.forEach(x=>{const ds=x.sets.filter(s=>s.done);const w=Math.max(...ds.map(s=>s.w||0));
    (S.hist[x.id]=S.hist[x.id]||[]).push({d:now,w,reps:ds.map(s=>s.r),sets:ds.length,ok:x.ok,korr:x.korr,sc:x.sid});
    const sc=SCHA()[x.sid];if(x.grid&&sc&&sc.grid&&x.ok===true&&(x.col||0)===sc.grid.length-1&&S.tm[x.id]){S.tm[x.id].w+=EXA(x.id).inc||2.5}});
  S.sessions.push({plan:S.plan,day:c.day,start:c.start,end:now,ex:done.map(x=>({id:x.id,t:x.t,ok:x.ok,sets:x.sets.filter(s=>s.done).map(s=>({w:s.w,r:s.r}))}))});
  S.day=(c.day+1)%plan().days.length;S.cur=null;save();stopTimer();pick=S.day;
  home();toast('Gespeichert. Nächstes Mal: Tag '+(S.day+1)+'.');
}
/* ---------- Unfertiges Training ---------- */
function resumeAsk(onDrop){
  const c=S.cur,done=c.ex.reduce((a,x)=>a+x.sets.filter(s=>s.done).length,0);
  openS(`<h2>Unfertiges Training</h2><div style="font-size:14px;margin-bottom:8px">Tag ${c.day+1} · begonnen ${new Date(c.start).toLocaleString('de-DE',{weekday:'short',hour:'2-digit',minute:'2-digit'})} · ${done} Sätze erfasst.</div>
  <button type="button" class="li" id="r-go">▶ Fortsetzen</button><button type="button" class="li" id="r-save">✓ Beenden und Erfasstes speichern</button><button type="button" class="li" id="r-drop" style="color:var(--pink)">✕ Verwerfen${onDrop?' und neu starten':''}</button>`);
  document.getElementById('r-go').onclick=()=>{closeS();train()};
  document.getElementById('r-save').onclick=()=>{closeS();finish()};
  document.getElementById('r-drop').onclick=()=>{closeS();S.cur=null;save();stopTimer();onDrop?onDrop():home()};
}
/* ---------- Pausentimer ---------- */
let tEnd=0,tInt=null,ac=null;
const tel=document.getElementById('timer'),tc=document.getElementById('tc');
function beep(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();[0,.25,.5].forEach(o=>{const g=ac.createGain(),os=ac.createOscillator();os.frequency.value=880;os.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.25,ac.currentTime+o);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+o+.2);os.start(ac.currentTime+o);os.stop(ac.currentTime+o+.2)})}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}}
function timer(sec){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}tEnd=Date.now()+sec*1000;tel.classList.add('on');clearInterval(tInt);let rang=false;
  const tick=()=>{const l=Math.round((tEnd-Date.now())/1000);tc.textContent=(l<0?'+':'')+mmss(Math.abs(l));tc.classList.toggle('end',l<=0);if(l<=0&&!rang){rang=true;beep()}};tick();tInt=setInterval(tick,500)}
function stopTimer(){clearInterval(tInt);tel.classList.remove('on')}
document.getElementById('tplus').onclick=()=>{tEnd+=30000};
document.getElementById('tskip').onclick=stopTimer;
/* ---------- Menü ---------- */
const sheet=document.getElementById('sheet'),veil=document.getElementById('veil');
const openS=h=>{sheet.innerHTML=h;sheet.classList.add('on');veil.classList.add('on');sheet.scrollTop=0};
const closeS=()=>{sheet.classList.remove('on');veil.classList.remove('on')};
veil.onclick=closeS;
function menu(){
  const inT=view==='train'&&S.cur;
  openS(`<h2>SmartLift</h2>
  ${inT?'<button class="li" id="m-add" type="button">Übung hinzufügen (nur heute)</button><button class="li" id="m-swap" type="button">Diese Übung tauschen (nur heute)</button><button class="li" id="m-end" type="button">Training beenden und speichern</button><button class="li" id="m-drop" type="button">Training verwerfen</button><button class="li" id="m-home" type="button">Zur Tagesübersicht (Training bleibt offen)</button>':''}
  ${!inT&&S.cur?'<button class="li" id="m-res" type="button">▶ Offenes Training fortsetzen</button>':''}
  ${view!=='home'&&!inT?'<button class="li" id="m-back" type="button">Zur Tagesübersicht</button>':''}
  <button class="li" id="m-edit" type="button">Programm bearbeiten</button>
  <button class="li" id="m-max" type="button">Training Maxes</button>
  <button class="li" id="m-lib" type="button">Schema-Bibliothek und Editor</button>
  <button class="li" id="m-hist" type="button">Verlauf</button>
  ${!S.cur?'<button class="li" id="m-plan" type="button">Prinzip oder Tage wechseln</button>':''}
  <a href="prototyp/">Klick-Prototyp (alle Stile und Schriften)</a>
  <a href="alt/">Alte App (Archiv)</a>
  <button class="li" id="m-close" type="button">Schließen</button>`);
  const ret=inT?train:view==='edit'?editor:view==='lib'?library:home;
  const on=(id,f)=>{const b=document.getElementById(id);if(b)b.onclick=()=>{closeS();f()}};
  on('m-add',addToday);on('m-swap',swapToday);on('m-end',finish);
  on('m-drop',()=>{S.cur=null;save();stopTimer();home()});
  on('m-home',()=>{pick=S.cur.day;home()});on('m-res',train);on('m-back',home);
  on('m-edit',()=>{back=ret;editor(inT?S.cur.day:pick)});
  on('m-max',()=>{back=ret;maxes(false)});
  on('m-lib',()=>{back=ret;library()});
  on('m-hist',()=>{back=ret;hist()});on('m-plan',choose);on('m-close',()=>{});
}
/* ---------- Schema-Bibliothek und Editor ---------- */
function libRows(sel,act){return CATS.map(c=>{const rows=Object.entries(SCHA()).filter(([k,v])=>v.c===c.id);return`<div class="k" style="color:var(--mute);margin:16px 0 4px">${esc(c.n)}</div><div style="font-size:12px;color:var(--mute);margin-bottom:6px">${esc(c.d)}</div>`+(rows.length?rows.map(([k,v])=>`<button type="button" class="li" data-${act}="${k}" style="${k===sel?'color:var(--pink)':''}">${k===sel?'✓ ':''}${esc(v.n)} <span class="mt">· ${v.tier} · ${schDesc(v).toUpperCase()} · PAUSE ${mmss(v.rest)}</span></button>`).join(''):'<div class="mt" style="padding:6px 4px">NOCH KEINE</div>')}).join('')}
function pickSch(t,id){
  const auto=autoSch(S.cat||'ad',t,id),cur=schId(t,id);
  openS(`<h2>Schema wählen</h2><div class="nm">${esc(EXA(id).n)}</div><div style="font-size:13px;color:var(--mute);margin:4px 0 6px">Vorauswahl über Prinzip und Tier (${t}): <b>${esc(SCH[auto]?SCH[auto].n:auto)}</b>. Deine Wahl gilt für diese Übung an allen Tagen.</div>
  ${S.ov[id]?'<button type="button" class="li" id="s-auto">↺ Zurück zur Vorauswahl</button>':''}${libRows(cur,'s')}<button type="button" class="li" id="s-x">Schließen</button>`);
  sheet.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{if(b.dataset.s===auto)delete S.ov[id];else S.ov[id]=b.dataset.s;save();closeS();home()});
  const a=document.getElementById('s-auto');if(a)a.onclick=()=>{delete S.ov[id];save();closeS();home()};
  document.getElementById('s-x').onclick=closeS;
}
function library(){
  view='lib';
  app.innerHTML=hd('Prinzip: '+esc(catN(S.cat)),'Schema-Bibliothek')+`<div class="wrap"><div style="font-size:13px;color:var(--mute);padding:0 4px">Tippe ein Schema an, um es anzusehen, zu kopieren oder (bei eigenen) zu bearbeiten. Ja/Nein-Regel bei Wdh.-Bereichen: Ja steigert, zweimal Nein gibt −10 % und +1 Satz. Raster rechnen mit % vom Trainings-Max.</div>
  <div class="libw">${libRows('','v')}</div></div><div class="bar"><button class="btn ghost" id="bk" type="button">Zurück</button><button class="btn" id="new" type="button">+ Neues Schema</button></div>`;
  app.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>schemaDetail(b.dataset.v));
  document.getElementById('new').onclick=()=>schemaEditor(null,{c:'eigen',n:'Mein Schema',tier:'T2',rest:90,r:[10,12]});
  document.getElementById('bk').onclick=()=>{if(back){const b=back;back=null;b()}else home()};
  wireMenu();
}
function schemaDetail(k){const v=SCHA()[k],own=!!S.sch[k],used=Object.values(S.ov).filter(x=>x===k).length;
  openS(`<h2>${esc(v.n)}</h2><div class="mt">${esc(catN(v.c)).toUpperCase()} · ${v.tier} · PAUSE ${mmss(v.rest)}</div><div style="font-size:14px;margin:8px 0">${esc(schDesc(v))}${v.note?'<br>'+esc(v.note):''}</div>
  ${v.grid?gridPreview(v.grid):''}
  ${own?'<button type="button" class="li" id="d-ed">✎ Bearbeiten</button>':''}<button type="button" class="li" id="d-cp">⧉ Kopieren und bearbeiten</button>${own?`<button type="button" class="li" id="d-rm" style="color:var(--pink)">✕ Löschen${used?` (von ${used} Übung${used>1?'en':''} genutzt)`:''}</button>`:''}<button type="button" class="li" id="d-x">Schließen</button>`);
  const on=(id,f)=>{const b=document.getElementById(id);if(b)b.onclick=()=>{closeS();f()}};
  on('d-ed',()=>schemaEditor(k,clone(v)));on('d-cp',()=>{const c=clone(v);c.c='eigen';c.n=v.n+' (Kopie)';schemaEditor(null,c)});
  on('d-rm',()=>{delete S.sch[k];for(const id in S.ov)if(S.ov[id]===k)delete S.ov[id];save();library()});on('d-x',()=>{});
}
function gridPreview(g){const rows=Math.max(...g.map(c=>c.length));let h='<div class="gridw"><table class="grid"><tr><th></th>'+g.map((c,i)=>`<th>W${i+1}</th>`).join('')+'</tr>';
  for(let r=0;r<rows;r++)h+=`<tr><th>S${r+1}</th>`+g.map(c=>c[r]?`<td>${c[r].r}${c[r].a?'+':''} × ${fmt(c[r].p)} %</td>`:'<td></td>').join('')+'</tr>';return h+'</table></div>'}
let SD=null,SDk=null;
function schemaEditor(k,draft){
  if(draft){SD=draft;SDk=k}view='sed';const v=SD,isG=!!v.grid;
  app.innerHTML=hd('Eigenes Schema',SDk?'Schema bearbeiten':'Neues Schema')+`<div class="wrap">
  <div class="card" style="display:block"><label class="k" for="sn" style="color:var(--mute)">Name</label><div class="fld" style="margin-top:4px"><input id="sn" value="${esc(v.n)}" style="text-align:left;padding:0 10px"></div>
   <div class="k" style="color:var(--mute);margin-top:12px">Tier</div><div class="seg2">${['T1','T2','T3'].map(t=>`<button type="button" data-t="${t}" aria-pressed="${v.tier===t}">${t}</button>`).join('')}</div>
   <div class="k" style="color:var(--mute);margin-top:12px">Pause</div><div class="mini"><button type="button" id="p-">−</button><span class="mt" style="font-size:14px">${mmss(v.rest)}</span><button type="button" id="p+">+</button></div>
   <div class="k" style="color:var(--mute);margin-top:12px">Art</div><div class="seg2"><button type="button" id="ty-r" aria-pressed="${!isG}">WDH.-BEREICH + JA/NEIN</button><button type="button" id="ty-g" aria-pressed="${isG}">RASTER % VOM MAX</button></div></div>
  ${isG?`<div class="card" style="display:block"><div class="k" style="color:var(--mute)">Raster: Spalten = Workouts nacheinander, Zeilen = Sätze. Zelle antippen zum Ändern.</div>${gridEdit(v.grid)}<div class="small"><button type="button" id="g-addc">+ WORKOUT</button>${v.grid.length>1?'<button type="button" id="g-rmc">− LETZTES WORKOUT</button>':''}</div><div class="hint">Nach dem letzten Workout mit Ja steigt dein Trainings-Max um den Gewichtsschritt der Übung, dann beginnt das Raster von vorn.</div></div>`
  :`<div class="card" style="display:block"><div class="k" style="color:var(--mute)">Wiederholungen von bis</div><div style="display:flex;gap:10px;margin-top:6px"><div class="mini"><button type="button" id="lo-">−</button><span class="mt" style="font-size:14px">${v.r[0]}</span><button type="button" id="lo+">+</button></div><div class="mini"><button type="button" id="hi-">−</button><span class="mt" style="font-size:14px">${v.r[1]}</span><button type="button" id="hi+">+</button></div></div>
   <label style="display:flex;gap:8px;align-items:center;margin-top:10px;font-size:14px"><input type="checkbox" id="am" ${v.amrap?'checked':''}> Letzter Satz AMRAP (so viele wie möglich)</label></div>`}
  </div><div class="bar"><button class="btn ghost" id="cx" type="button">Abbrechen</button><button class="btn" id="sv" type="button">Speichern</button></div>`;
  const re=()=>schemaEditor();
  document.getElementById('sn').oninput=e=>{v.n=e.target.value};
  app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{v.tier=b.dataset.t;re()});
  document.getElementById('p-').onclick=()=>{v.rest=Math.max(15,v.rest-15);re()};document.getElementById('p+').onclick=()=>{v.rest=Math.min(600,v.rest+15);re()};
  document.getElementById('ty-r').onclick=()=>{if(v.grid){const g=gridRange(v.grid);delete v.grid;v.r=g}re()};
  document.getElementById('ty-g').onclick=()=>{if(!v.grid){const r=(v.r||[5,5])[1];v.grid=[[{r,p:75},{r,p:75},{r,p:75,a:1}],[{r,p:77.5},{r,p:77.5},{r,p:77.5,a:1}],[{r,p:80},{r,p:80},{r,p:80,a:1}]];delete v.r;delete v.amrap}re()};
  if(isG){app.querySelectorAll('[data-gc]').forEach(b=>b.onclick=()=>cellEdit(+b.dataset.gc,+b.dataset.gr));
    app.querySelectorAll('[data-ga]').forEach(b=>b.onclick=()=>{const c=v.grid[+b.dataset.ga],l=c.at(-1)||{r:5,p:75};c.push({r:l.r,p:l.p});re()});
    document.getElementById('g-addc').onclick=()=>{const l=v.grid.at(-1);v.grid.push(l.map(c=>({r:c.r,p:Math.min(110,c.p+2.5),a:c.a})));re()};
    const rc=document.getElementById('g-rmc');if(rc)rc.onclick=()=>{v.grid.pop();re()}}
  else{const st=(i,d)=>{v.r[i]=Math.max(1,Math.min(50,v.r[i]+d));if(v.r[0]>v.r[1])v.r[i?0:1]=v.r[i];re()};
    document.getElementById('lo-').onclick=()=>st(0,-1);document.getElementById('lo+').onclick=()=>st(0,1);document.getElementById('hi-').onclick=()=>st(1,-1);document.getElementById('hi+').onclick=()=>st(1,1);
    document.getElementById('am').onchange=e=>{if(e.target.checked)v.amrap=1;else delete v.amrap}}
  document.getElementById('cx').onclick=library;
  document.getElementById('sv').onclick=()=>{v.n=(v.n||'').trim()||'Mein Schema';v.c='eigen';const id=SDk||'e_'+Date.now().toString(36);S.sch[id]=clone(v);save();toast('Schema gespeichert. Zuweisen: Übung in der Tagesansicht antippen.');library()};
  wireMenu();
}
function gridEdit(g){const rows=Math.max(...g.map(c=>c.length));let h='<div class="gridw"><table class="grid ed"><tr><th></th>'+g.map((c,i)=>`<th>W${i+1}</th>`).join('')+'</tr>';
  for(let r=0;r<rows;r++)h+=`<tr><th>S${r+1}</th>`+g.map((c,ci)=>c[r]?`<td><button type="button" data-gc="${ci}" data-gr="${r}">${c[r].r}${c[r].a?'+':''} × ${fmt(c[r].p)} %</button></td>`:'<td></td>').join('')+'</tr>';
  h+='<tr><th></th>'+g.map((c,ci)=>`<td><button type="button" data-ga="${ci}" class="plus">+ SATZ</button></td>`).join('')+'</tr>';return h+'</table></div>'}
function cellEdit(ci,r){const c=SD.grid[ci][r];
  const draw=()=>{openS(`<h2>Workout ${ci+1} · Satz ${r+1}</h2>
  <div class="k" style="color:var(--mute)">Wiederholungen</div><div class="mini"><button type="button" id="c-r-">−</button><span class="mt" style="font-size:16px">${c.r}</span><button type="button" id="c-r+">+</button></div>
  <div class="k" style="color:var(--mute);margin-top:12px">% vom Trainings-Max</div><div class="mini"><button type="button" id="c-p-">−</button><span class="mt" style="font-size:16px">${fmt(c.p)} %</span><button type="button" id="c-p+">+</button></div>
  <label style="display:flex;gap:8px;align-items:center;margin-top:12px;font-size:14px"><input type="checkbox" id="c-a" ${c.a?'checked':''}> AMRAP (so viele wie möglich)</label>
  <button type="button" class="li" id="c-del" style="color:var(--pink)">✕ Satz entfernen</button><button type="button" class="li" id="c-ok">Fertig</button>`);
  const b=(id,f)=>document.getElementById(id).onclick=()=>{f();draw()};
  b('c-r-',()=>c.r=Math.max(1,c.r-1));b('c-r+',()=>c.r=Math.min(50,c.r+1));b('c-p-',()=>c.p=Math.max(20,c.p-2.5));b('c-p+',()=>c.p=Math.min(120,c.p+2.5));
  document.getElementById('c-a').onchange=e=>{c.a=e.target.checked?1:0};
  document.getElementById('c-del').onclick=()=>{if(SD.grid[ci].length>1)SD.grid[ci].splice(r,1);closeS();schemaEditor()};
  document.getElementById('c-ok').onclick=()=>{closeS();schemaEditor()}};
  draw();
}
/* ---------- Verlauf ---------- */
function hist(){
  view='hist';
  app.innerHTML=hd(esc(catN(S.cat)),'Verlauf')+`<div class="wrap hist">
  ${S.sessions.length?S.sessions.slice().reverse().map(s=>`<div class="card"><div class="k" style="color:var(--mute)">${new Date(s.end).toLocaleDateString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit'})} · Tag ${s.day+1} · ${Math.round((s.end-s.start)/60000)} Min</div>${s.ex.map(x=>`<div style="display:flex;justify-content:space-between;gap:8px;margin-top:6px"><span class="nm" style="font-size:13px">${esc(EXA(x.id).n)}</span><span class="mt" style="white-space:nowrap">${x.sets.map(q=>q.r).join('/')} × ${fmt(Math.max(...x.sets.map(q=>q.w||0)))} kg ${x.ok===true?'· JA':x.ok===false?'· NEIN':''}</span></div>`).join('')}</div>`).join(''):'<div class="empty">Noch keine Trainings gespeichert.</div>'}
  </div><div class="bar"><button class="btn" id="bk" type="button">Zurück</button></div>`;
  document.getElementById('bk').onclick=()=>{if(back){const b=back;back=null;b()}else home()};
  wireMenu();
}
function toast(t){const d=document.createElement('div');d.textContent=t;d.style.cssText='position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 14px);transform:translateX(-50%);background:#16151A;color:#fff;padding:10px 14px;border-radius:6px;font-size:14px;z-index:20;max-width:90vw';document.body.append(d);setTimeout(()=>d.remove(),2800)}
/* ---------- Start ---------- */
if(!plan()){S.cur=null;choose()}else if(S.cur){home();resumeAsk()}else home();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
