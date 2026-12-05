/* ═══════════════════════════════════════════════════════════════════
   📰 LE KIOSQUE (04/12) — où vivent les liens
   Avant, un lien n'avait qu'une seule porte d'entrée : « Garder un essai
   pour plus tard » (lir().liens, dans la feuille Aeon). C'est fait pour un
   ARTICLE qu'on lira une fois. Une SOURCE, c'est autre chose : on y revient.
   Le Kiosque range les sources — Quanta, la SEP, CFNEWS, la BIS — et les apps
   de Thomas (LE DIVAN, PRISME…), lues directement dans CATALOGUE : zéro copie,
   donc une app ajoutée au catalogue apparaît ici toute seule.
   L'état tient dans lir().sites : une ligne par site touché. Deux formes dans
   le même tiroir, pour n'avoir qu'un seul chemin de synchro (lireMerge) :
     {id, ref:"quanta", fav:1, vu:"2026-12-04", n:3, mod}   ← un site du catalogue
     {id, nom, url, r:"science", note, d, mod, del}          ← un site à lui
   Rien n'est migré, rien n'est réécrit : lir().liens reste où il est.
   ═══════════════════════════════════════════════════════════════════ */

const KIO_RAYONS=[
  {id:"moi",     e:"🛠",  nom:"Mes apps",   long:"Mes apps",            sous:"tout ce que tu as construit"},
  {id:"science", e:"🔬",  nom:"Science",    long:"Science",             sous:"la recherche, racontée ou brute"},
  {id:"philo",   e:"🏛",  nom:"Philo",      long:"Philosophie",         sous:"les encyclopédies, les revues, les essais"},
  {id:"finance", e:"💼",  nom:"Finance",    long:"Finance, PE & M&A",   sous:"les deals, les chiffres, les méthodes"},
  {id:"macro",   e:"🪙",  nom:"Monnaie",    long:"Monnaie & macro",     sous:"banques centrales, régulation, crypto"},
  {id:"reste",   e:"♟",   nom:"Le reste",   long:"Échecs & musique",    sous:"ce qui n'est pas du travail"},
  {id:"perso",   e:"🔗",  nom:"Mes liens",  long:"Mes liens",           sous:"ce que tu as ajouté toi-même"}
];
function kioRayon(id){ return KIO_RAYONS.find(r=>r.id===id)||KIO_RAYONS[1]; }

/* acc : "libre" (tout est ouvert) · "partiel" (quelques articles par mois)
   · "abonnement" (payant). Laissé vide quand je n'en suis pas sûr — mieux
   vaut rien qu'une indication fausse. */
const KIO_SITES=[
  /* ---- 🔬 science ---- */
  {id:"quanta",   r:"science", nom:"Quanta Magazine",      u:"https://www.quantamagazine.org/",            d:"maths, physique, bio, informatique — le meilleur du genre", l:"en", acc:"libre"},
  {id:"cnrs",     r:"science", nom:"CNRS Le Journal",      u:"https://lejournal.cnrs.fr/",                 d:"la recherche française, expliquée par ceux qui la font", l:"fr", acc:"libre"},
  {id:"pls",      r:"science", nom:"Pour la Science",      u:"https://www.pourlascience.fr/",              d:"l'édition française de Scientific American", l:"fr", acc:"partiel"},
  {id:"sciam",    r:"science", nom:"Scientific American",  u:"https://www.scientificamerican.com/",        d:"la revue de vulgarisation américaine, depuis 1845", l:"en", acc:"partiel"},
  {id:"nature",   r:"science", nom:"Nature",               u:"https://www.nature.com/",                    d:"la revue de référence — lis au moins les résumés", l:"en", acc:"abonnement"},
  {id:"science",  r:"science", nom:"Science (AAAS)",       u:"https://www.science.org/",                   d:"l'autre grande revue généraliste", l:"en", acc:"abonnement"},
  {id:"convers",  r:"science", nom:"The Conversation FR",  u:"https://theconversation.com/fr",             d:"des chercheurs écrivent eux-mêmes, sans intermédiaire", l:"fr", acc:"libre"},
  {id:"arxiv",    r:"science", nom:"arXiv",                u:"https://arxiv.org/",                         d:"les preprints : la science avant la publication", l:"en", acc:"libre"},
  {id:"owid",     r:"science", nom:"Our World in Data",    u:"https://ourworldindata.org/",                d:"les séries longues en graphiques, sources citées", l:"en", acc:"libre"},
  {id:"nautilus", r:"science", nom:"Nautilus",             u:"https://nautil.us/",                         d:"science et essai, format long", l:"en", acc:"partiel"},
  {id:"setonn",   r:"science", nom:"Science étonnante",    u:"https://scienceetonnante.com/",              d:"David Louapre — physique, probas, et le reste", l:"fr", acc:"libre"},

  /* ---- 🏛 philosophie ---- */
  {id:"sep",      r:"philo", nom:"Stanford Encyclopedia",  u:"https://plato.stanford.edu/",                d:"l'encyclopédie de référence : articles signés, relus, datés", l:"en", acc:"libre"},
  {id:"iep",      r:"philo", nom:"Internet Encyclopedia",  u:"https://iep.utm.edu/",                       d:"l'autre encyclopédie, souvent plus abordable que la SEP", l:"en", acc:"libre"},
  {id:"philpap",  r:"philo", nom:"PhilPapers",             u:"https://philpapers.org/",                    d:"l'index de toute la littérature philosophique", l:"en", acc:"libre"},
  {id:"philrel",  r:"philo", nom:"Philo de la religion",   u:"https://philpapers.org/browse/philosophy-of-religion", d:"ta spécialité sur PhilPapers, classée par thème", l:"en", acc:"libre"},
  {id:"aeon",     r:"philo", nom:"Aeon",                   u:"https://aeon.co/philosophy",                 d:"essais longs — ceux que Claude te choisit sont dans « À lire »", l:"en", acc:"libre"},
  {id:"dailynous",r:"philo", nom:"Daily Nous",             u:"https://dailynous.com/",                     d:"l'actualité de la discipline, débats et postes", l:"en", acc:"libre"},
  {id:"philbites",r:"philo", nom:"Philosophy Bites",       u:"https://philosophybites.com/",               d:"15 minutes, un philosophe, une idée", l:"en", acc:"libre"},
  {id:"cairn",    r:"philo", nom:"Cairn.info",             u:"https://www.cairn.info/",                    d:"les revues françaises de sciences humaines", l:"fr", acc:"partiel"},
  {id:"philomag", r:"philo", nom:"Philosophie Magazine",   u:"https://www.philomag.com/",                  d:"la philo dans l'actualité, niveau grand public", l:"fr", acc:"partiel"},
  {id:"chemins",  r:"philo", nom:"Avec philosophie",       u:"https://www.radiofrance.fr/franceculture/podcasts/avec-philosophie", d:"France Culture, 4 émissions par semaine (ex-Chemins de la philosophie)", l:"fr", acc:"libre"},

  /* ---- 💼 finance, private equity, M&A ---- */
  {id:"cfnews",   r:"finance", nom:"CFNEWS",               u:"https://www.cfnews.net/",                    d:"les deals small et mid cap en France, au jour le jour", l:"fr", acc:"abonnement"},
  {id:"capfi",    r:"finance", nom:"Capital Finance",      u:"https://capitalfinance.lesechos.fr/",        d:"Les Echos : le private equity français, deal par deal", l:"fr", acc:"abonnement"},
  {id:"franceinv",r:"finance", nom:"France Invest",        u:"https://www.franceinvest.eu/",               d:"l'association du capital-investissement : études et chiffres du marché", l:"fr", acc:"libre"},
  {id:"pei",      r:"finance", nom:"Private Equity Int'l", u:"https://www.privateequityinternational.com/",d:"le PE vu du côté LP, à l'international", l:"en", acc:"abonnement"},
  {id:"pitchbook",r:"finance", nom:"PitchBook News",       u:"https://pitchbook.com/news",                 d:"levées, valorisations, sorties — les data notes sont gratuites", l:"en", acc:"partiel"},
  {id:"bainpe",   r:"finance", nom:"Bain Global PE Report",u:"https://www.bain.com/insights/topics/global-private-equity-report/", d:"le rapport annuel de référence, en libre accès", l:"en", acc:"libre"},
  {id:"mckpm",    r:"finance", nom:"McKinsey Private Capital", u:"https://www.mckinsey.com/industries/private-capital/our-insights", d:"la Private Markets Review annuelle", l:"en", acc:"libre"},
  {id:"damodaran",r:"finance", nom:"Damodaran (NYU Stern)",u:"https://pages.stern.nyu.edu/~adamodar/",     d:"ses tableaux de multiples, bêtas et prime de risque — gratuits, à jour", l:"en", acc:"libre"},
  {id:"mi",       r:"finance", nom:"Mergers & Inquisitions",u:"https://mergersandinquisitions.com/",       d:"tests de modélisation et entretiens, côté candidat", l:"en", acc:"partiel"},
  {id:"wso",      r:"finance", nom:"Wall Street Oasis",    u:"https://www.wallstreetoasis.com/",           d:"forums et guides — utile, à prendre avec recul", l:"en", acc:"partiel"},
  {id:"agefi",    r:"finance", nom:"L'Agefi",              u:"https://www.agefi.fr/",                      d:"la presse financière française", l:"fr", acc:"abonnement"},
  {id:"amf",      r:"finance", nom:"AMF",                  u:"https://www.amf-france.org/",                d:"le régulateur : doctrine, sanctions, documents d'émetteurs", l:"fr", acc:"libre"},

  /* ---- 🪙 monnaie, macro, crypto ---- */
  {id:"bis",      r:"macro", nom:"BIS",                    u:"https://www.bis.org/",                       d:"la banque des banques centrales — les meilleurs papiers sur la monnaie", l:"en", acc:"libre"},
  {id:"bdf",      r:"macro", nom:"Banque de France",       u:"https://www.banque-france.fr/",              d:"publications, statistiques, notes de conjoncture", l:"fr", acc:"libre"},
  {id:"blocnotes",r:"macro", nom:"Bloc-notes Éco (BdF)",   u:"https://www.banque-france.fr/fr/publications-et-statistiques/publications/billets-de-blog", d:"des billets courts d'économistes de la Banque de France", l:"fr", acc:"libre"},
  {id:"bce",      r:"macro", nom:"BCE",                    u:"https://www.ecb.europa.eu/",                 d:"décisions, discours, working papers", l:"en", acc:"libre"},
  {id:"esma",     r:"macro", nom:"ESMA",                   u:"https://www.esma.europa.eu/",                d:"le régulateur européen des marchés : MiCA, DORA, consultations", l:"en", acc:"libre"},
  {id:"fmi",      r:"macro", nom:"FMI",                    u:"https://www.imf.org/",                       d:"WEO, GFSR, et des papiers très lisibles sur les stablecoins", l:"en", acc:"libre"},
  {id:"chainal",  r:"macro", nom:"Chainalysis Blog",       u:"https://www.chainalysis.com/blog/",          d:"flux on-chain, conformité, rapports annuels", l:"en", acc:"libre"},
  {id:"coinmet",  r:"macro", nom:"Coin Metrics",           u:"https://coinmetrics.io/insights/",           d:"State of the Network : des données, pas des opinions", l:"en", acc:"partiel"},
  {id:"a16zc",    r:"macro", nom:"a16z crypto",            u:"https://a16zcrypto.com/",                    d:"la recherche côté industrie — intéressée, donc à lire en connaissance", l:"en", acc:"libre"},
  {id:"theblock", r:"macro", nom:"The Block",              u:"https://www.theblock.co/",                   d:"l'actualité crypto et ses données", l:"en", acc:"partiel"},
  {id:"oddlots",  r:"macro", nom:"Odd Lots",               u:"https://www.bloomberg.com/oddlots",          d:"le podcast macro de Bloomberg — deux épisodes par semaine", l:"en", acc:"partiel"},

  /* ---- ♟ échecs & musique ---- */
  {id:"lichess",  r:"reste", nom:"Lichess",                u:"https://lichess.org/",                       d:"échecs : parties, études, analyse — gratuit, sans pub", l:"", acc:"libre"},
  {id:"chessable",r:"reste", nom:"Chessable",              u:"https://www.chessable.com/",                 d:"la répétition espacée appliquée aux ouvertures", l:"en", acc:"partiel"},
  {id:"imslp",    r:"reste", nom:"IMSLP",                  u:"https://imslp.org/",                         d:"toutes les partitions du domaine public", l:"", acc:"libre"},
  {id:"mtheory",  r:"reste", nom:"musictheory.net",        u:"https://www.musictheory.net/",               d:"la théorie et ses exercices, en clair", l:"en", acc:"libre"},
  {id:"ug",       r:"reste", nom:"Ultimate Guitar",        u:"https://www.ultimate-guitar.com/",           d:"les tablatures et les grilles d'accords", l:"en", acc:"partiel"}
];

/* ---- l'état ---- */
function kioSites(){ const L=lir(); if(!Array.isArray(L.sites)) L.sites=[]; return L.sites; }
function kioEtat(ref,creer){ const A=kioSites(); let x=A.find(s=>s.ref===ref);
  if(!x&&creer){ x={id:"k"+Date.now().toString(36)+Math.random().toString(36).slice(2,5), ref, mod:Date.now()}; A.push(x); }
  return x||null; }
function kioMiens(){ return kioSites().filter(s=>!s.del&&s.url); }
function kioHost(u){ try{ return new URL(u).hostname.replace(/^www\./,""); }catch(e){ return String(u||"").replace(/^https?:\/\/(www\.)?/,"").split("/")[0]; } }

/* les apps de Thomas : lues dans CATALOGUE (index.html), jamais recopiées */
function kioMesApps(){
  try{ const b=(typeof BASE!=="undefined"?BASE:"https://niclaeysthomas-ctrl.github.io/");
    return CATALOGUE.flatMap(g=>g.items.map(it=>({id:"app:"+it.u, r:"moi", nom:it.n, u:b+it.u, d:it.d, e:it.e, grp:g.grp, l:"", acc:""})));
  }catch(e){ return []; } }

/* catalogue + apps + ses liens, ramenés à une seule forme */
function kioTous(){
  const E={}; kioSites().forEach(s=>{ if(s.ref) E[s.ref]=s; });
  const marque=x=>({...x, fav:!!(E[x.id]&&E[x.id].fav), vu:(E[x.id]||{}).vu||"", n:(E[x.id]||{}).n||0});
  const cat=[...kioMesApps(),...KIO_SITES].map(marque);
  const miens=kioMiens().map(s=>({id:s.id, mien:1, r:s.r||"perso", nom:s.nom||kioHost(s.url), u:s.url,
    d:s.note||"", l:"", acc:"", fav:!!s.fav, vu:s.vu||"", n:s.n||0}));
  return cat.concat(miens);
}
let kioR="", kioQtxt="";
function kioNorm(s){ return String(s==null?"":s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,""); }
function kioFiltres(){
  const mots=kioNorm(kioQtxt).trim().split(/\s+/).filter(Boolean);
  const ordre={}; KIO_RAYONS.forEach((r,i)=>ordre[r.id]=i);
  return kioTous().filter(x=>{
    if(kioR&&x.r!==kioR) return false;
    if(!mots.length) return true;
    const h=kioNorm(x.nom+" "+x.d+" "+kioHost(x.u)+" "+(x.grp||""));
    return mots.every(m=>h.indexOf(m)>=0); })
    .sort((a,b)=>(b.fav?1:0)-(a.fav?1:0)||(ordre[a.r]||0)-(ordre[b.r]||0));
}

/* ---- les gestes ---- */
function kioOuvrir(id){
  const x=kioTous().find(s=>s.id===id); if(!x) return;
  if(x.mien){ const s=kioSites().find(k=>k.id===id); if(s){ s.vu=today(); s.n=(s.n||0)+1; s.mod=Date.now(); } }
  else { const e=kioEtat(id,true); e.vu=today(); e.n=(e.n||0)+1; e.mod=Date.now(); }
  save();
  try{ window.open(x.u,"_blank","noopener"); }catch(e){ location.href=x.u; }
  kioMaj();
}
function kioFav(id,ev){
  if(ev){ ev.preventDefault(); ev.stopPropagation(); }
  const x=kioTous().find(s=>s.id===id); if(!x) return;
  const s=x.mien?kioSites().find(k=>k.id===id):kioEtat(id,true);
  if(!s) return; s.fav=s.fav?0:1; s.mod=Date.now(); save(); kioMaj();
  toast(s.fav?"⭐ Épinglé en haut":"Désépinglé");
}
/* on ne repasse pas par render() : le champ de recherche garderait le focus mais perdrait le curseur */
function kioQ(v){ kioQtxt=v; kioMaj(); }
function kioRay(id){ kioR=kioR===id?"":id; kioMaj(); }
function kioMaj(){
  const el=document.getElementById("kioListe"); if(el) el.innerHTML=kioListeHtml();
  const rb=document.getElementById("kioRays");
  if(rb) Array.prototype.forEach.call(rb.children,c=>c.classList.toggle("on",c.dataset.r===kioR));
  const x=document.getElementById("kioX"); if(x) x.style.display=kioQtxt?"":"none";
}

let kioREdit="perso";
function kioEditer(id){
  const s=id?kioSites().find(k=>k.id===id):null;
  kioREdit=(s&&s.r)||(kioR&&kioR!=="moi"?kioR:"perso");
  sheet(`<h3>${s?"Modifier ce site":"Ajouter un site"}</h3>
    <div class="fld"><label>Lien</label><input id="kiU" type="url" inputmode="url" autocapitalize="off" spellcheck="false"
      value="${esc(s?s.url:"")}" placeholder="https://…"></div>
    <div class="fld"><label>Nom</label><input id="kiN" value="${esc(s?s.nom||"":"")}" placeholder="Ex : Le Grand Continent"></div>
    <div class="fld"><label>Rayon</label>
      <div class="agpills" id="kiR" style="margin-top:0">${KIO_RAYONS.filter(r=>r.id!=="moi").map(r=>
        `<span data-r="${r.id}" class="${kioREdit===r.id?"on":""}">${r.e} ${esc(r.nom)}</span>`).join("")}</div></div>
    <div class="fld"><label>Pourquoi ce site (facultatif)</label><input id="kiD" value="${esc(s?s.note||"":"")}" placeholder="Ex : les chiffres du marché mid cap"></div>
    <button class="btn" onclick="kioSave('${id||""}')">Enregistrer</button>
    ${id?`<button class="btn danger" onclick="kioSuppr('${id}')">Retirer du kiosque</button>`:""}
    <button class="btn ghost" onclick="closeOv();render()">Annuler</button>`);
  const pc=document.getElementById("kiR");
  if(pc) pc.addEventListener("click",ev=>{ const el=ev.target.closest("[data-r]"); if(!el) return;
    kioREdit=el.dataset.r;
    Array.prototype.forEach.call(ev.currentTarget.children,c=>c.classList.remove("on")); el.classList.add("on"); });
}
function kioSave(id){
  let u=(document.getElementById("kiU").value||"").trim();
  if(!u) return toast("Colle le lien du site.");
  if(!/^https?:\/\//i.test(u)) u="https://"+u.replace(/^\/+/,"");
  try{ new URL(u); }catch(e){ return toast("Ce lien n'a pas l'air valide."); }
  const nom=(document.getElementById("kiN").value||"").trim()||kioHost(u);
  const note=(document.getElementById("kiD").value||"").trim();
  let s=id?kioSites().find(k=>k.id===id):null;
  if(!s){ s={id:"k"+Date.now().toString(36)+Math.random().toString(36).slice(2,5), d:today()}; kioSites().push(s); }
  s.url=u; s.nom=nom; s.note=note; s.r=kioREdit||"perso"; s.del=0; s.mod=Date.now();
  save(); closeOv(); kioR=""; render(); toast("📰 "+nom+" est au kiosque");
}
function kioSuppr(id){
  const s=kioSites().find(k=>k.id===id); if(!s) return;
  s.del=1; s.mod=Date.now(); save(); closeOv(); render(); toast("Retiré du kiosque");
}

/* ---- l'affichage ---- */
function kioLigne(x){
  /* la ligne grise du bas : pour une app à lui, son rayon du catalogue (toutes ont le même
     domaine, l'afficher n'apprendrait rien) ; pour une source, le domaine, la langue, l'accès. */
  const tags=[x.l==="fr"?"FR":x.l==="en"?"EN":"", x.acc==="libre"?"accès libre":x.acc==="partiel"?"accès partiel":x.acc==="abonnement"?"abonnement":""]
    .filter(Boolean).join(" · ");
  const pied=x.r==="moi" ? (x.grp||"Mes apps") : kioHost(x.u)+(tags?" · "+tags:"");
  return `<div class="kio-l${x.fav?" fav":""}">
    <button class="kio-go" onclick="kioOuvrir('${esc(x.id)}')">
      <i>${esc(x.e||kioRayon(x.r).e)}</i>
      <span><b>${esc(x.nom)}</b>${x.d?`<em>${esc(x.d)}</em>`:""}
        <small>${esc(pied)}${x.vu?" · ouvert le "+new Date(x.vu+"T12:00:00").toLocaleDateString("fr-FR",{day:"numeric",month:"short"}):""}</small></span></button>
    <div class="kio-b">
      <button onclick="kioFav('${esc(x.id)}',event)" aria-label="Épingler">${x.fav?"⭐":"☆"}</button>
      ${x.mien?`<button onclick="kioEditer('${esc(x.id)}')" aria-label="Modifier">✎</button>`:""}</div></div>`;
}
function kioListeHtml(){
  const F=kioFiltres();
  if(!F.length) return `<div class="cvide">${kioQtxt?"Rien à ce mot-là. Essaie le nom du site, ou son sujet."
    :"Ce rayon est vide. Ajoute-lui un premier site."}</div>`;
  const fav=F.filter(x=>x.fav), reste=F.filter(x=>!x.fav);
  const bloc=(titre,L)=>L.length?`<div class="kio-h">${titre}</div>`+L.map(kioLigne).join(""):"";
  let h=bloc("⭐ Épinglés",fav);
  if(kioR||kioQtxt) h+=reste.map(kioLigne).join("");
  else KIO_RAYONS.forEach(r=>{ h+=bloc(r.e+" "+r.long+" <em>"+r.sous+"</em>", reste.filter(x=>x.r===r.id)); });
  return h;
}
function kiosqueHtml(){
  const T=kioTous(), n=T.length, mes=kioMiens().length;
  return `<div class="cahbloc kio">
    <div class="cahbloc-h"><b>📰 Le kiosque</b><span>${n} lien${n>1?"s":""}${mes?" · "+mes+" à toi":""}</span></div>
    <p>Tes sources, à portée de pouce : tes apps, les sites de science et de philo, ceux de la finance et des banques centrales. Épingle ceux que tu ouvres vraiment — ils remontent en haut.</p>
    <div class="cahq"><input id="kioQ" type="search" autocomplete="off" value="${esc(kioQtxt)}" oninput="kioQ(this.value)"
        placeholder="Chercher un site, un sujet, un domaine…"><button id="kioX" style="display:${kioQtxt?"":"none"}"
        onclick="document.getElementById('kioQ').value='';kioQ('')" aria-label="Effacer">✕</button></div>
    <div class="agpills" id="kioRays">${KIO_RAYONS.map(r=>`<span data-r="${r.id}" class="${kioR===r.id?"on":""}" onclick="kioRay('${r.id}')">${r.e} ${esc(r.nom)}</span>`).join("")}</div>
    <button class="btn ghost" style="margin:0 0 4px" onclick="kioEditer('')">＋ Ajouter un site</button>
    <div class="kio-liste" id="kioListe">${kioListeHtml()}</div>
  </div>
  <p class="bib-pied">Un article précis à garder pour plus tard se range dans « À lire », pas ici : le kiosque, c'est la source ; « À lire », c'est la pile.</p>`;
}
