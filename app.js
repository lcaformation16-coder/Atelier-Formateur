/* ============================================================
   L'Atelier du Formateur — V2 — Logique applicative
   ============================================================ */

const STORE_KEY = "atelier-formateur-v2";

let state = {objectives:[], active:0, meta:{form:"",trainer:"",date:""}};
let uid = 1;
const nid = ()=>"id"+(uid++);
function blankRow(){return {id:nid(),dur:"",op:"",method:"",tech:"",flux:"",deroule:""};}
function blankObjective(){return {id:nid(),name:"",bloom:3,rows:[blankRow()]};}

/* ---------- Helpers ---------- */
function escapeHtml(s){return (s||'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));}
function escapeAttr(s){return (s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function getCSS(v){return getComputedStyle(document.documentElement).getPropertyValue(v).trim();}
function val(id){return document.getElementById(id).value;}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('show'),2200);}
function techsFor(m){return m?TECHNIQUES.filter(t=>t.m===m||(t.also&&t.also.includes(m))).map(t=>t.n):[];}

/* ---------- Mémoire locale ---------- */
let saveTimer=null;
function persist(){
  // lit les valeurs meta depuis le DOM si présentes
  try{
    state.meta={form:val('meta-form'),trainer:val('meta-trainer'),date:val('meta-date')};
  }catch(e){}
  try{
    localStorage.setItem(STORE_KEY, JSON.stringify({v:2,meta:state.meta,objectives:state.objectives}));
  }catch(e){/* stockage indisponible : on continue sans planter */}
}
function scheduleSave(){clearTimeout(saveTimer);saveTimer=setTimeout(persist,400);}
function loadFromStore(){
  try{
    const raw=localStorage.getItem(STORE_KEY);
    if(!raw)return false;
    const d=JSON.parse(raw);
    if(!d.objectives||!d.objectives.length)return false;
    hydrate(d);
    return true;
  }catch(e){return false;}
}
function hydrate(d){
  state.objectives=d.objectives.map(o=>({
    id:nid(),name:o.name||"",bloom:o.bloom||3,
    rows:(o.rows&&o.rows.length?o.rows:[blankRow()]).map(r=>({
      id:nid(),dur:r.dur||"",op:r.op||"",method:r.method||"",tech:r.tech||"",flux:r.flux||"",deroule:r.deroule||""
    }))
  }));
  state.active=0;
  state.meta=d.meta||{form:"",trainer:"",date:""};
}
function applyMetaToDom(){
  document.getElementById('meta-form').value=state.meta.form||"";
  document.getElementById('meta-trainer').value=state.meta.trainer||"";
  document.getElementById('meta-date').value=state.meta.date||"";
}

/* ---------- Navigation ---------- */
function show(v){
  document.querySelectorAll('.view').forEach(s=>s.classList.remove('active'));
  document.getElementById('view-'+v).classList.add('active');
  document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.v===v));
  window.scrollTo(0,0);
  if(v==='lib')renderLib();
}

/* ---------- Bibliothèque ---------- */
let libFilter={method:"all",flux:"all",q:""};
function buildFilters(){
  const fm=document.getElementById('f-method');
  fm.innerHTML=`<button class="on" data-m="all" onclick="setMethod('all',this)">Toutes</button>`+
    Object.entries(METHODS).map(([k,m])=>`<button data-m="${k}" onclick="setMethod('${k}',this)">${m.name}</button>`).join('');
  const ff=document.getElementById('f-flux');
  ff.innerHTML=`<button class="on" data-f="all" onclick="setFlux('all',this)">Tous</button>`+
    Object.entries(FLUX).map(([k,f])=>`<button data-f="${k}" onclick="setFlux('${k}',this)">${f.ico} ${f.label}</button>`).join('');
  document.getElementById('f-search').addEventListener('input',e=>{libFilter.q=e.target.value.toLowerCase();renderLib();});
}
function setMethod(m,btn){libFilter.method=m;document.querySelectorAll('#f-method button').forEach(b=>b.classList.toggle('on',b===btn));renderLib();}
function setFlux(f,btn){libFilter.flux=f;document.querySelectorAll('#f-flux button').forEach(b=>b.classList.toggle('on',b===btn));renderLib();}

function techMatchesMethod(t,m){return t.m===m||(t.also&&t.also.includes(m));}

function renderLib(){
  const grid=document.getElementById('lib-grid');
  const res=TECHNIQUES.filter(t=>{
    if(libFilter.method!=='all'&&!techMatchesMethod(t,libFilter.method))return false;
    if(libFilter.flux!=='all'&&!t.flux.includes(libFilter.flux))return false;
    if(libFilter.q){
      let hay=(t.n+' '+t.what+' '+t.how+' '+METHODS[t.m].name);
      if(t.variants)hay+=' '+t.variants.map(v=>v.n+' '+v.d).join(' ');
      if(!hay.toLowerCase().includes(libFilter.q))return false;
    }
    return true;
  });
  document.getElementById('lib-count').textContent=`${res.length} technique${res.length>1?'s':''} ${libFilter.method==='all'?'au total':'· '+METHODS[libFilter.method].name}`;
  if(res.length===0){grid.innerHTML=`<div class="empty">Aucune technique ne correspond à ces filtres. Élargissez la recherche.</div>`;return;}
  grid.innerHTML=res.map(t=>{
    const c=getCSS(METHODS[t.m].color);
    const alsoTxt=t.also?t.also.map(a=>METHODS[a].name).join(', '):'';
    const variants=t.variants?`<details class="variants"><summary>${t.variants.length} variantes</summary>${t.variants.map(v=>`<div class="v"><b>${escapeHtml(v.n)}</b> — ${escapeHtml(v.d)}</div>`).join('')}</details>`:'';
    return `<div class="tcard" style="border-top-color:${c}">
      <h4>${escapeHtml(t.n)}</h4>
      <div class="mlabel" style="color:${c}">${METHODS[t.m].name}${alsoTxt?` <span class="also">+ ${alsoTxt}</span>`:''}</div>
      <p class="what">${escapeHtml(t.what)}</p>
      <div class="meta"><span>⏱ ${t.dur}</span><span>👥 ${t.grp}</span></div>
      <div class="how"><b>Comment l'animer</b>${escapeHtml(t.how)}</div>
      ${variants}
      <div class="flux-tags">${t.flux.map(f=>`<span class="ft ${FLUX[f].cls}">${FLUX[f].ico} ${FLUX[f].label}</span>`).join('')}</div>
      <button class="addbtn" onclick='addToBuilder(${JSON.stringify(t.n)},${JSON.stringify(t.m)},${JSON.stringify(t.flux[0])})'>+ Ajouter à mon déroulé</button>
    </div>`;
  }).join('');
}

/* ---------- Biblio -> constructeur ---------- */
function addToBuilder(techName,method,flux){
  const o=state.objectives[state.active];
  let row=o.rows.find(r=>!r.method&&!r.tech&&!r.deroule&&!r.dur&&!r.op);
  if(!row){row=blankRow();o.rows.push(row);}
  row.method=method;row.tech=techName;row.flux=flux||"";
  renderBuilder();persist();
  const banner=document.getElementById('pick-banner');
  banner.innerHTML=`<span>« ${escapeHtml(techName)} » ajoutée à l'objectif <strong>${escapeHtml(o.name.trim()||'n°'+(state.active+1))}</strong>.</span><button onclick="show('build')">Voir le déroulé →</button>`;
  banner.classList.add('show');
  toast("Technique ajoutée au déroulé");
}

/* ---------- Constructeur : onglets ---------- */
function renderTabs(){
  const t=document.getElementById('tabs');t.innerHTML='';
  state.objectives.forEach((o,i)=>{
    const b=document.createElement('button');
    b.className='tab b'+o.bloom+(i===state.active?' active':'');
    const lbl=o.name.trim()||('Objectif '+(i+1));
    b.innerHTML=`<span class="dot"></span><span class="lbl">${escapeHtml(lbl)}</span>`;
    if(state.objectives.length>1){const x=document.createElement('span');x.className='x';x.textContent='×';x.title='Supprimer cet objectif';x.onclick=(e)=>{e.stopPropagation();delObjective(i);};b.appendChild(x);}
    b.onclick=()=>{state.active=i;renderBuilder();};
    t.appendChild(b);
  });
  const add=document.createElement('button');add.className='tab-add';add.textContent='+ Objectif';add.onclick=addObjective;t.appendChild(add);
}

function renderPanels(){
  const p=document.getElementById('panels');p.innerHTML='';
  state.objectives.forEach((o,i)=>{
    const panel=document.createElement('section');panel.className='panel'+(i===state.active?' active':'');
    panel.innerHTML=`<div class="panel-print-title">Objectif ${i+1} — ${escapeHtml(o.name.trim()||'(sans titre)')} · niveau : ${BLOOM[o.bloom].name}</div>
      <div class="obj-head">
        <div class="field"><label>Objectif pédagogique ${i+1}</label>
          <input class="obj-name" type="text" placeholder="À l'issue, l'apprenant sera capable de…" value="${escapeAttr(o.name)}"></div>
        <div class="field" style="flex:0 0 auto"><label>Niveau visé (Bloom)</label>
          <div class="bloom-pick">${[1,2,3,4].map(b=>`<button data-b="${b}" class="${o.bloom==b?'on':''}" title="${BLOOM[b].verbs}">${BLOOM[b].name}</button>`).join('')}</div></div>
      </div>
      <table class="seq"><thead><tr>
        <th class="col-ord"></th>
        <th class="col-dur">Durée</th>
        <th class="col-op">Objectif opérationnel</th>
        <th class="col-meth">Méthode</th>
        <th class="col-tech">Technique</th>
        <th class="col-flux">Mouvement</th>
        <th class="col-der">Déroulé — ce que fait le formateur, ce que font les apprenants</th>
        <th class="col-act no-print"></th>
      </tr></thead><tbody></tbody></table>
      <div class="seq-foot"><button class="add-row no-print">+ Ajouter une séquence</button>
        <span class="total no-print">Durée cumulée : <b class="tot">0</b> min</span></div>`;
    panel.querySelector('.obj-name').addEventListener('input',e=>{o.name=e.target.value;renderTabs();scheduleSave();});
    panel.querySelectorAll('.bloom-pick button').forEach(btn=>btn.onclick=()=>{o.bloom=+btn.dataset.b;renderBuilder();persist();});
    const tbody=panel.querySelector('tbody');
    o.rows.forEach((r,ri)=>tbody.appendChild(buildRow(o,r,ri)));
    panel.querySelector('.add-row').onclick=()=>{o.rows.push(blankRow());renderBuilder();persist();};
    updateTotal(panel,o);
    p.appendChild(panel);
  });
}

function buildRow(o,r,ri){
  const tr=document.createElement('tr');

  /* colonne ordre ▲▼ */
  const tdOrd=document.createElement('td');tdOrd.className='col-ord no-print';
  const ord=document.createElement('div');ord.className='ord';
  const up=document.createElement('button');up.innerHTML='▲';up.title='Monter cette séquence';up.disabled=(ri===0);
  up.onclick=()=>moveRow(o,ri,-1);
  const down=document.createElement('button');down.innerHTML='▼';down.title='Descendre cette séquence';down.disabled=(ri===o.rows.length-1);
  down.onclick=()=>moveRow(o,ri,1);
  const num=document.createElement('span');num.className='num';num.textContent=(ri+1);
  ord.append(up,num,down);tdOrd.appendChild(ord);

  /* durée */
  const tdDur=document.createElement('td');tdDur.className='col-dur';tdDur.dataset.l='Durée';
  tdDur.innerHTML=`<input class="dur-in" type="text" inputmode="numeric" placeholder="min" value="${escapeAttr(r.dur)}">`;
  tdDur.querySelector('input').addEventListener('input',e=>{r.dur=e.target.value;updateTotal(tr.closest('.panel'),o);scheduleSave();});

  /* objectif opérationnel */
  const tdOp=document.createElement('td');tdOp.className='col-op';tdOp.dataset.l='Objectif opérationnel';
  tdOp.innerHTML=`<textarea class="op-in no-print" placeholder="mon objectif est de…">${escapeHtml(r.op)}</textarea><div class="print-only print-mirror"></div>`;
  const opTa=tdOp.querySelector('textarea');
  const opMir=tdOp.querySelector('.print-mirror');
  opMir.textContent=r.op;
  opTa.addEventListener('input',e=>{r.op=e.target.value;opMir.textContent=r.op;scheduleSave();});

  /* méthode */
  const tdM=document.createElement('td');tdM.className='col-meth';tdM.dataset.l='Méthode';
  const mwrap=document.createElement('div');mwrap.className='meth-wrap'+(r.method?' has':'');
  const msel=document.createElement('select');
  msel.innerHTML=`<option value="">— choisir —</option>`+Object.entries(METHODS).map(([k,m])=>`<option value="${k}" ${r.method==k?'selected':''}>${m.name}</option>`).join('');
  const gauge=document.createElement('div');gauge.className='gauge';
  function paintGauge(){
    if(r.method){const m=METHODS[r.method];const c=getCSS(m.color);
      gauge.style.background=`linear-gradient(90deg, ${c} 0%, ${c} ${m.trainer}%, var(--line) ${m.trainer}%, var(--line) 100%)`;
      gauge.innerHTML=`<div class="gtxt"><span>formateur</span><span>apprenant</span></div>`;
      mwrap.classList.add('has');msel.style.borderColor=c;msel.style.color=c;
    }else{mwrap.classList.remove('has');msel.style.borderColor='';msel.style.color='';}
  }
  msel.addEventListener('change',e=>{r.method=e.target.value;if(!techsFor(r.method).includes(r.tech))r.tech='';refreshTech();paintGauge();scheduleSave();});
  mwrap.appendChild(msel);mwrap.appendChild(gauge);tdM.appendChild(mwrap);

  /* technique */
  const tdT=document.createElement('td');tdT.className='col-tech';tdT.dataset.l='Technique';
  const tsel=document.createElement('select');
  function refreshTech(){
    const list=techsFor(r.method);
    if(!r.method){tsel.innerHTML=`<option value="">— méthode d'abord —</option>`;tsel.disabled=true;}
    else{tsel.disabled=false;tsel.innerHTML=`<option value="">— choisir —</option>`+list.map(t=>`<option value="${escapeAttr(t)}" ${r.tech==t?'selected':''}>${escapeHtml(t)}</option>`).join('');}
  }
  tsel.addEventListener('change',e=>{r.tech=e.target.value;scheduleSave();});refreshTech();tdT.appendChild(tsel);

  /* mouvement */
  const tdF=document.createElement('td');tdF.className='col-flux';tdF.dataset.l='Mouvement';
  const fwrap=document.createElement('div');fwrap.className='flux-pick';
  Object.entries(FLUX).forEach(([k,f])=>{const fb=document.createElement('button');fb.dataset.f=k;fb.className=(r.flux==k?'on':'');
    fb.innerHTML=`<span class="ico">${f.ico}</span> ${f.label}`;fb.title=f.desc;
    fb.onclick=()=>{r.flux=(r.flux==k?'':k);renderBuilder();persist();};fwrap.appendChild(fb);});
  tdF.appendChild(fwrap);

  /* déroulé (élargi) */
  const tdD=document.createElement('td');tdD.className='col-der';tdD.dataset.l='Déroulé';
  tdD.innerHTML=`<textarea class="der-in no-print" placeholder="Formateur : … / Apprenants : …">${escapeHtml(r.deroule)}</textarea><div class="print-only print-mirror"></div>`;
  const derTa=tdD.querySelector('textarea');
  const derMir=tdD.querySelector('.print-mirror');
  derMir.textContent=r.deroule;
  derTa.addEventListener('input',e=>{r.deroule=e.target.value;derMir.textContent=r.deroule;scheduleSave();});

  /* suppression */
  const tdX=document.createElement('td');tdX.className='col-act no-print';
  const del=document.createElement('button');del.className='row-del';del.textContent='×';del.title='Supprimer la séquence';
  del.onclick=()=>{if(o.rows.length>1){o.rows=o.rows.filter(x=>x.id!==r.id);}else{Object.assign(r,blankRow());}renderBuilder();persist();};
  tdX.appendChild(del);

  tr.append(tdOrd,tdDur,tdOp,tdM,tdT,tdF,tdD,tdX);paintGauge();return tr;
}

/* déplacement d'une séquence */
function moveRow(o,index,dir){
  const ni=index+dir;
  if(ni<0||ni>=o.rows.length)return;
  const tmp=o.rows[index];o.rows[index]=o.rows[ni];o.rows[ni]=tmp;
  renderBuilder();persist();
}

function updateTotal(panel,o){if(!panel)return;const t=o.rows.reduce((s,r)=>s+(parseInt(r.dur)||0),0);const el=panel.querySelector('.tot');if(el)el.textContent=t;}
function renderBuilder(){renderTabs();renderPanels();}
function addObjective(){state.objectives.push(blankObjective());state.active=state.objectives.length-1;show('build');renderBuilder();persist();}
function delObjective(i){
  if(!confirm("Supprimer cet objectif et toutes ses séquences ?"))return;
  state.objectives.splice(i,1);
  if(state.active>=state.objectives.length)state.active=state.objectives.length-1;
  if(state.objectives.length===0)state.objectives.push(blankObjective());
  renderBuilder();persist();
}

/* ---------- Export / Import ---------- */
function exportProject(){
  persist();
  const data={v:2,meta:state.meta,objectives:state.objectives};
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  const name=(state.meta.form||'mon-deroule').replace(/[^a-z0-9]+/gi,'-').toLowerCase();
  a.download='atelier-formateur_'+name+'.json';a.click();URL.revokeObjectURL(a.href);
  toast("Projet exporté");
}
function importProject(){document.getElementById('file-input').click();}
document.getElementById('file-input').addEventListener('change',e=>{
  const f=e.target.files[0];if(!f)return;
  const rd=new FileReader();
  rd.onload=()=>{
    try{
      const d=JSON.parse(rd.result);
      if(!d.objectives)throw new Error("format");
      hydrate(d);applyMetaToDom();show('build');renderBuilder();persist();toast("Projet rechargé");
    }catch(err){toast("Fichier illisible");}
    e.target.value='';
  };
  rd.readAsText(f);
});

/* ---------- Ressources ---------- */
const RES=[
  {title:"Pourquoi forme-t-on ?", lead:"Former, c'est provoquer un changement durable, pas déverser ce qu'on sait.", notions:[
    {h:"Combler un écart", tag:"besoin", p:"Une formation existe parce qu'il y a un écart entre un état présent et un état désiré. Pas d'écart, pas de formation — et c'est cet écart qui justifie l'objectif."},
    {h:"L'adulte n'est pas un vase vide", tag:"andragogie · Knowles", p:"Il arrive avec de l'expérience, un besoin de comprendre pourquoi il apprend, une envie d'appliquer vite. Votre matière première, c'est ce qu'il sait déjà."},
    {h:"Savoir / savoir-faire / savoir-être", tag:"", p:"Une connaissance, un geste, une posture ne se transmettent pas de la même manière. C'est pourquoi une seule méthode ne suffit jamais."}
  ], img:"Former, ce n'est pas remplir un seau, c'est allumer un feu."},
  {title:"Comment apprend-on ?", lead:"Apprendre, c'est accrocher du nouveau à ce qui est déjà là.", notions:[
    {h:"La création par lien", tag:"constructivisme · Piaget", p:"On n'inscrit pas dans une tête vide : on accroche le nouveau au connu. Une notion qui ne se relie à rien glisse et tombe."},
    {h:"On retient ce qui a du sens", tag:"", p:"Ce qui se relie à un besoin, un vécu, un problème s'ancre. Le hors-sol s'oublie. Partir d'un cas concret est une condition de mémorisation."},
    {h:"On apprend avec les autres", tag:"Vygotski", p:"Expliquer à un pair crée des liens plus forts que l'écoute passive. Celui qui explique apprend deux fois."},
    {h:"Trop d'un coup bloque", tag:"charge cognitive", p:"La mémoire de travail est limitée. Moins mais mieux relié vaut mieux que beaucoup mais empilé."}
  ], img:"La connaissance n'est pas une bibliothèque, c'est une toile d'araignée : chaque fil nouveau doit s'accrocher aux fils existants."},
  {title:"Formuler un objectif", lead:"Un objectif pédagogique s'écrit avec un verbe d'action observable.", notions:[
    {h:"Trois niveaux à distinguer", tag:"", p:"L'objectif de formation (la finalité, côté commanditaire), les objectifs pédagogiques (ce que l'apprenant saura faire), les objectifs opérationnels (les micro-étapes de chaque séquence)."},
    {h:"La formule qui marche", tag:"Mager", p:"« À l'issue, l'apprenant sera capable de [verbe d'action] + [objet] + [condition] + [critère]. » Le verbe d'action observable est le minimum vital."},
    {h:"Le piège des verbes mentaux", tag:"", p:"« Comprendre », « connaître », « savoir », « être sensibilisé à » ne sont pas observables. On observe qu'on explique, trie, réalise, démontre."},
    {h:"Le test infaillible", tag:"", p:"Un vrai objectif commence par « l'apprenant sera capable de… », jamais par « je vais leur parler de… »."}
  ], img:"L'objectif, c'est la destination du voyage. Sans lui, impossible d'ordonner le chemin."},
  {title:"Les principes d'andragogie", lead:"Ce qui distingue la formation d'adultes de l'enseignement aux enfants (Malcolm Knowles).", andra:true,
   img:"Un adulte n'apprend pas parce qu'on le lui demande, mais parce qu'il y trouve un sens et une utilité."},
  {title:"Les 5 méthodes pédagogiques", lead:"Le critère qui les distingue : qui fait le travail cognitif ?", methodCards:true,
   img:"Plus l'objectif monte (de connaître à analyser), plus la méthode doit rendre l'apprenant actif."}
];

function renderRes(){
  const host=document.getElementById('res-content');
  host.innerHTML=RES.map(b=>{
    let inner=`<div class="res-block"><h3>${b.title}</h3><p class="lead">${b.lead}</p>`;
    if(b.methodCards){
      inner+=`<div class="andra-grid">`+Object.values(METHODS).map(m=>{const c=getCSS(m.color);
        return `<div class="andra" style="border-left-color:${c}">
          <h4>${m.name}</h4>
          <p class="q">${m.who}</p>
          <div class="row"><span class="vv">${m.desc}</span></div>
        </div>`;}).join('')+`</div>`;
    } else if(b.andra){
      inner+=`<div class="andra-grid">`+ANDRAGOGIE.map(a=>`
        <div class="andra">
          <h4>${a.h}</h4>
          <p class="q">${a.q}</p>
          <div class="row"><span class="k">Ce que ça change</span><span class="vv">${a.change}</span></div>
          <div class="row"><span class="k">Comment faire</span><span class="vv">${a.how}</span></div>
        </div>`).join('')+`</div>`;
    } else {
      inner+=b.notions.map(n=>`<div class="notion"><h4>${n.h}${n.tag?`<span class="tag">${n.tag}</span>`:''}</h4><p>${n.p}</p></div>`).join('');
    }
    if(b.img)inner+=`<div class="imgbox">${b.img}</div>`;
    inner+=`</div>`;return inner;
  }).join('');
}

/* ---------- Installation PWA ---------- */
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',e=>{
  e.preventDefault();deferredPrompt=e;
  document.getElementById('install-bar').classList.add('show');
});
document.getElementById('install-btn').addEventListener('click',async()=>{
  if(!deferredPrompt)return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt=null;
  document.getElementById('install-bar').classList.remove('show');
});

/* ---------- meta inputs : sauvegarde ---------- */
['meta-form','meta-trainer','meta-date'].forEach(id=>{
  // attaché après le DOM prêt dans init()
});

/* ---------- Init ---------- */
function init(){
  const restored=loadFromStore();
  if(!restored){state.objectives=[blankObjective()];state.active=0;}
  document.getElementById('stat-tech').textContent=TECHNIQUES.length;
  buildFilters();
  renderLib();
  applyMetaToDom();
  ['meta-form','meta-trainer','meta-date'].forEach(id=>{
    document.getElementById(id).addEventListener('input',scheduleSave);
  });
  renderBuilder();
  renderRes();
  // raccourci clavier : sur les cartes home, Entrée active
  document.querySelectorAll('.home-card').forEach(c=>{
    c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();c.click();}});
  });
}
init();
