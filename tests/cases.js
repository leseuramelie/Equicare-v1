/* Tests Ponygest (n°26) : scénarios. Chaque scénario lève une erreur en cas de dysfonctionnement.
   S = statut testé (local, free, beta, owner, aiplus, stable, admin). */
const ok=(c,m)=>{ if(!c) throw new Error(m); };
const CONNECTE=s=>s!=="local";
/* ouvre le calculateur du 1er cheval et calcule les 4 propositions */
async function calcReady(T){ const h=(await T.hid())[0]; await T.ev(x=>PG_calcOpen(x),h); await T.wait(900);
  if(await T.ev(()=>{ const b=document.querySelector('#pg-calc [data-a="calc"]'); return !b||b.disabled; })) return false;
  await T.click('#pg-calc [data-a="calc"]',3000); return T.vis('#pg-calc .pc-acc[data-acc="zero-bal"]'); }

module.exports=[
/* ---------- Démarrage ---------- */
{id:"start", area:"Démarrage", title:"La page se charge, version et onglets affichés", run:async T=>{
  const v=await T.text("#app-version"); ok(/^V\d+/.test(v),"numéro de version absent");
  for(const t of ["tab-horses","tab-foods","tab-home","tab-budget"]) ok(await T.ev(i=>!!document.querySelector('.nav-btn[data-tab="'+i+'"]'),t),"onglet manquant : "+t);
  return v; }},
{id:"sync", area:"Compte", title:"État de la synchronisation conforme au statut", run:async (T,S)=>{
  const u=await T.ev(()=>{ try{ return !!cloudUser; }catch(e){ return null; } });
  ok(u===CONNECTE(S), CONNECTE(S)?"le compte simulé n’est pas reconnu comme connecté":"un compte est connecté alors qu’il ne devrait pas"); }},

/* ---------- Chevaux ---------- */
{id:"horses-list", area:"Chevaux", title:"Liste des chevaux", run:async T=>{
  await T.tab("tab-horses"); const n=await T.ev(()=>document.querySelectorAll("#my-horses-list > .mc-card").length); ok(n>0,"aucune carte de cheval"); return n+" cheval(aux) affichés"; }},
{id:"horse-sheet", area:"Chevaux", title:"Ouvrir chaque fiche cheval", run:async T=>{
  const ids=await T.ev(()=>state.horses.map(h=>h.id)); for(const h of ids){ await T.ev(x=>openHorseSheet(x),h); await T.wait(900);
    const n=await T.ev(()=>document.querySelectorAll("#horse-profile-content details[data-sec]").length); ok(n>3,"fiche vide pour "+h); } return ids.length+" fiches"; }},
{id:"horse-sections", area:"Chevaux", title:"Ouvrir toutes les sections et sous-sections de la fiche", run:async T=>{
  const h=(await T.hid())[0]; await T.ev(x=>openHorseSheet(x),h); await T.wait(900);
  const secs=await T.ev(()=>[...document.querySelectorAll("#horse-profile-content details[data-sec]")].map(d=>d.dataset.sec));
  const empty=[];
  for(const s of [...new Set(secs)]){ await T.ev(([x,s])=>{ const d=document.querySelector('#horse-profile-content details[data-sec="'+s+'"]'); if(!d) return; const par=d.parentElement&&d.parentElement.closest("details[data-sec]"); try{ if(par) pgGoSection(x,par.dataset.sec,s); else pgGoSection(x,s); }catch(e){ d.open=true; } },[h,s]); await T.wait(350);
    const len=await T.ev(s=>{ const d=document.querySelector('#horse-profile-content details[data-sec="'+s+'"]'); if(!d) return -1; const b=[...d.children].filter(c=>c.tagName!=="SUMMARY"); const nx=d.nextElementSibling; if(nx&&nx.classList.contains("pg-profinl")) b.push(nx); /* Profil et Pesée se déplient sous leur titre */ return b.reduce((a,c)=>a+c.innerText.trim().length+c.querySelectorAll("input,select,textarea,button,img,svg").length,0); },s);
    if(len===0) empty.push(s); }
  ok(!empty.length,"section(s) vide(s) une fois ouverte(s) : "+empty.join(", ")); return secs.length+" sections ouvertes"; }},
{id:"horse-add", area:"Chevaux", title:"Ajouter un cheval (limite du plan respectée)", run:async (T,S,ST)=>{
  const before=(await T.hid()).length; const max=(ST.account||{}).max_horses;
  await T.tab("tab-horses"); await T.ev(()=>{ const b=document.querySelector(".pg-v240mcadd")||document.getElementById("btn-add-horse-plus"); b.click(); }); await T.wait(900);
  const d=await T.dlg();
  if(max!=null&&before>=max){ ok(/permet/.test(d),"la limite de "+max+" cheval(aux) du plan n’est pas signalée"); await T.dlgOk(); return "limite "+max+" signalée"; }
  ok(!/permet/.test(d),"limite du plan affichée à tort : "+d.slice(0,120));
  ok(await T.vis("#pg-wz"),"l’assistant « Nouveau cheval » ne s’ouvre pas");
  await T.fill("#pg-wz .wz-in","Cheval test"); let n=0;
  for(;n<30;n++){ if(!(await T.vis("#pg-wz"))) break;
    await T.ev(()=>{ const w=document.getElementById("pg-wz"); if(!/Étape \d/.test(w.innerText)) return w.querySelector(".wz-next").click(); /* récapitulatif final */
      const s=w.querySelector(".wz-skip"); if(s&&s.getClientRects().length) return s.click();
      const ch=[...w.querySelectorAll("button:not([class^=wz])")].filter(b=>b.getClientRects().length); if(ch.length) ch[0].click(); setTimeout(()=>{ const x=w.querySelector(".wz-next"); x&&x.click(); },150); }); await T.wait(600);
    if(await T.dlg()) await T.dlgOk(); }
  ok(!(await T.vis("#pg-wz")),"l’assistant ne se termine pas (bloqué à l’étape "+n+")");
  const after=(await T.hid()).length; ok(after===before+1,"le cheval n’a pas été ajouté ("+before+" → "+after+")"); return before+" → "+after; }},
{id:"horse-archive", area:"Chevaux", title:"Archiver, réintégrer, supprimer de la liste puis restaurer un cheval", run:async T=>{
  const ids=await T.hid(); const h=ids[ids.length-1];
  await T.ev(x=>{ const p=state.horseProfiles[x]; p.archived=true; p.departed=true; p.departureDate="2026-12-01"; saveState(); renderMyHorses(); },h); await T.wait(900);
  await T.tab("tab-horses"); await T.ev(()=>{ const b=document.querySelector(".pg-v240mcarc"); if(b&&!b.classList.contains("on")) b.click(); }); await T.wait(700);
  ok(await T.ev(()=>!!document.querySelector("#my-horses-list .pg-reintdel")),"bouton « Supprimer » absent des chevaux archivés");
  await T.click("#my-horses-list .pg-reintdel",400); ok(/conservées/.test(await T.dlg()),"la confirmation de suppression ne s’affiche pas"); await T.dlgOk();
  ok(await T.ev(x=>!!state.horseProfiles[x].pgHidden&&!!state.horses.find(y=>y.id===x),h),"le cheval n’est pas masqué ou ses données ont disparu");
  await T.ev(()=>{ const b=document.querySelector(".pg-v240mcarc"); if(b&&!b.classList.contains("on")) b.click(); }); await T.wait(500);
  await T.click("#my-horses-list .pg-htog",400); await T.click("#my-horses-list .pg-hrest",900);
  ok(await T.ev(x=>!state.horseProfiles[x].pgHidden,h),"« Restaurer » ne fonctionne pas");
  await T.ev(()=>{ const b=document.querySelector(".pg-v240mcarc"); if(b&&!b.classList.contains("on")) b.click(); }); await T.wait(500);
  await T.click("#my-horses-list .pg-reint",500); await T.dlgOk(); await T.wait(600);
  ok(await T.ev(x=>!state.horseProfiles[x].archived,h),"« Réintégrer » ne fonctionne pas"); }},

/* ---------- Poids ---------- */
{id:"weight", area:"Alimentation", title:"Ajouter une pesée", run:async T=>{
  const h=(await T.hid())[0]; const n0=await T.ev(x=>((state.weightRecords||{})[x]||[]).length,h);
  await T.ev(x=>openHorseSheet(x),h); await T.wait(800);
  await T.ev(x=>pgGoSection(x,"general","alim-weight"),h); await T.wait(900);
  await T.ev(x=>{ state.horseProfiles[x].heightAtWithers=state.horseProfiles[x].heightAtWithers||160; saveState(); },h);
  await T.ev(x=>{ openHorseSheet(x); },h); await T.wait(700); await T.ev(x=>pgGoSection(x,"general","alim-weight"),h); await T.wait(900);
  await T.click("#v8-new-btn",800); ok(await T.vis("#v8-save-btn"),"le formulaire « Nouvelle pesée » ne s’ouvre pas");
  await T.fill("#weight-girth","185"); await T.fill("#weight-nec","3"); await T.fill("#weight-note","Pesée de test"); const done="";
  await T.click("#v8-save-btn",900);
  const dm=await T.dlg(); if(dm) await T.dlgOk();
  const n1=await T.ev(x=>((state.weightRecords||{})[x]||[]).length,h); ok(!dm||n1===n0+1,"message : "+dm.slice(0,120)); ok(n1===n0+1,"la pesée n’est pas enregistrée ("+n0+" → "+n1+")"); }},
{id:"bilan", area:"Alimentation", title:"Bilan nutritionnel IFCE", run:async T=>{
  const h=(await T.hid())[0]; const r=await T.ev(x=>{ try{ const b=pgBilan(state.horses.find(y=>y.id===x)); return b&&Array.isArray(b.rows)?{n:b.rows.length,needs:(b.needs||[]).length}:"résultat vide"; }catch(e){ return "erreur "+e.message; } },h);
  ok(typeof r==="object","bilan non calculé : "+r); return r.n?r.n+" repères":"aucun repère (données à compléter : "+r.needs+")"; }},

/* ---------- Calculateur de ration ---------- */
{id:"calc", area:"Calculateur", title:"Calculer 6 propositions", run:async T=>{
  const h=(await T.hid())[0]; await T.ev(x=>PG_calcOpen(x),h); await T.wait(900);
  ok(await T.vis("#pg-calc"),"le calculateur ne s’ouvre pas");
  const dis=await T.ev(()=>{ const b=document.querySelector('#pg-calc [data-a="calc"]'); return b?b.disabled:null; });
  if(dis){ const m=await T.text("#pg-calc .pc-miss"); return "calcul bloqué (normal si données manquantes) : "+m.slice(0,80); }
  await T.click('#pg-calc [data-a="calc"]',3000); const n=await T.ev(()=>document.querySelectorAll('#pg-calc .pc-acc[data-acc^="cur-"],#pg-calc .pc-acc[data-acc^="zero-"]').length);
  ok(n===6,"propositions affichées : "+n+" au lieu de 6");
  /* V338 : moyennes de l'herbe comptées dans le bilan, sans modifier la fiche */
  const AV=await T.ev(()=>{ const f={id:"pg-herbe-temp",name:"Herbe – test",kind:"fourrage",unit:"kg",nutrition:{msPercent:20,madc:100}}, a=PG_genAvg(f), m=PG_nutAvg(f), br=PG_genAvg({id:"x",name:"Marque inconnue",nutrition:{}}); return {ok:a&&a.v.mg===1.7&&!("na" in a.v)&&m.madc===100&&m.pb===193&&f.nutrition.pb===undefined&&br===null}; });
  if(!AV.ok) throw new Error("moyennes de l'herbe (PG_genAvg) incorrectes");
  const D=await T.ev(()=>[...document.querySelectorAll('#pg-calc .pc-acc[data-acc^="zero-"]')].map(e=>{ const s=e.querySelector(".pc-ah small").textContent, m=s.match(/(≥ )?([\d\s,]+) €\/j/); return {k:e.dataset.acc,o:e.querySelector(".pc-obj").textContent,s,miss:!m||!!m[1]||/sans prix/.test(s),p:m?+m[2].replace(/\s/g,"").replace(",","."):null,rule:e.querySelector(".pc-rule").textContent}; }));
  const mi=D.find(x=>x.k==="zero-min"); ok(mi&&/^La moins chère$/.test(mi.o),"« La moins chère » absente"); ok(D.some(x=>x.k==="zero-cheap"&&/rapport qualité-prix/.test(x.o)),"« Le meilleur rapport qualité-prix » absent");
  const R=await T.ev(()=>PG_calcCheck()); if(!mi.miss&&R["zero-min"]) D.filter(x=>x!==mi&&!x.miss&&R[x.k]).forEach(x=>ok(mi.p<=x.p+.011,"« La moins chère » ("+mi.p+") plus chère que "+x.o+" ("+x.p+")"));
  const info=D.map(x=>x.k+" "+x.p+(x.miss?"+":"")+(R[x.k]?"":"!")).join(", ");
  const g=await T.ev(()=>[...document.querySelectorAll("#pg-calc .pc-ah")].filter(b=>b.classList.contains("pg-addbtn")||b.classList.contains("pg-3dbtn")).map(b=>b.innerText.split("\n")[0]));
  ok(!g.length,"en-tête de proposition affiché comme un bouton vert : "+g.join(", ")); return info; }},
{id:"calc-save", area:"Calculateur", title:"Enregistrer une proposition pour plus tard, puis la rouvrir et la supprimer", run:async T=>{
  if(!(await calcReady(T))) return "sauté (pas de propositions)";
  await T.click('#pg-calc [data-tog="zero-bal"]',300); await T.click('#pg-calc .pc-acc.open [data-save]',500); await T.dlgOk("Ration de test"); await T.wait(600);
  ok(await T.vis('#pg-calc [data-acc="sav"]'),"la liste « Rations enregistrées » n’apparaît pas");
  await T.click('#pg-calc [data-svopen]',900); ok(/Ration de test/.test(await T.text("#pg-calc .pc-sfrom")),"la ration enregistrée ne s’ouvre pas dans le simulateur");
  await T.click('#pg-calc [data-svdel]',400); await T.dlgOk(); ok(!(await T.vis('#pg-calc [data-acc="sav"]')),"la suppression ne fonctionne pas"); }},
{id:"calc-cart", area:"Calculateur", title:"Caddie d’un aliment : revendeurs et ajout à la liste de courses", run:async T=>{
  if(await calcReady(T)){ await T.ev(()=>{ const b=document.querySelector('#pg-calc [data-tog="zero-bal"]'); if(b) b.click(); }); await T.wait(300); }
  if(!(await T.vis("#pg-calc .pc-cart"))) return "sauté (pas d’aliment proposé)";
  const n0=await T.ev(()=>(state.shoppingList||[]).length); await T.click("#pg-calc .pc-cart",500);
  ok(await T.vis("#pg-cartsh"),"la fenêtre « Où acheter » ne s’ouvre pas");
  if(await T.vis("#pg-cartsh .pc-cartgo")){ await T.click("#pg-cartsh .pc-cartgo",300); ok(await T.vis("#pg-cartsh .pc-cartask .pc-cartsup select"),"la fenêtre revendeur + quantité ne s’ouvre pas"); await T.click("#pg-cartsh .pc-cartask .pc-cartadd",400); ok(await T.ev(()=>(state.shoppingList||[]).length)===n0+1,"l’aliment n’est pas ajouté à la liste de courses"); }
  await T.click("#pg-cartsh .pc-cartx",300); }},
{id:"calc-brand", area:"Calculateur", title:"Où acheter : le site de la marque en premier", run:async T=>{
  if(await calcReady(T)){ await T.ev(()=>{ const b=document.querySelector('#pg-calc [data-tog="zero-bal"]'); if(b) b.click(); }); await T.wait(300); }
  if(!(await T.vis("#pg-calc .pc-cart"))) return "sauté (pas d’aliment proposé)";
  /* on donne au catalogue de test trois vendeurs, dont la marque, plus chère */
  await T.ev(()=>{ const O=[{s:"Cher",u:"https://b.example/x",p:30,kg:20},{s:"Marque",u:"https://m.example/x",p:28,kg:20,b:1},{s:"Moins cher",u:"https://a.example/x",p:20,kg:20}]; window.__pgO=(PG_catalog()||[]).map(x=>[x,x.offers,x.price_source]); window.__pgO.forEach(([x])=>{ x.offers=O; x.price_source=""; }); });
  let r=[]; const nb=await T.ev(()=>document.querySelectorAll("#pg-calc .pc-cart").length);
  for(let i=0;i<nb&&!r.length;i++){ await T.ev(i=>document.querySelectorAll("#pg-calc .pc-cart")[i].click(),i); await T.wait(300);
    r=await T.ev(()=>[...document.querySelectorAll("#pg-cartsh .pc-offl li")].map(l=>l.innerText.replace(/\s+/g," ").trim())); if(!r.length) await T.ev(()=>{ const b=document.querySelector("#pg-cartsh .pc-cartx"); if(b) b.click(); }); }
  await T.ev(()=>{ window.__pgO.forEach(([x,o,q])=>{ x.offers=o; x.price_source=q; }); const b=document.querySelector("#pg-cartsh .pc-cartx"); if(b) b.click(); });
  if(!r.length) return "sauté (aliment hors catalogue)";
  ok(r.length===3&&/^Marque.*site de la marque/.test(r[0])&&/^Moins cher.*meilleur prix/.test(r[1])&&/^Cher/.test(r[2]),"ordre des vendeurs inattendu : "+r.join(" | ")); }},
{id:"calc-fr", area:"Calculateur", title:"Où acheter : vendeurs en France uniquement, sauf si le filtre est décoché", run:async T=>{
  if(await calcReady(T)){ await T.ev(()=>{ const b=document.querySelector('#pg-calc [data-tog="zero-bal"]'); if(b) b.click(); }); await T.wait(300); }
  if(!(await T.vis("#pg-calc .pc-cart"))) return "sauté (pas d’aliment proposé)";
  const k=await T.ev(()=>localStorage.getItem("pgFoodMarket")); const def=await T.ev(()=>{ localStorage.removeItem("pgFoodMarket"); return PG_market.frOnly(); });
  await T.ev(()=>{ const O=[{s:"Hartog",u:"https://hartog.eu/x",p:15,kg:20,b:1},{s:"Equus Vitalis",u:"https://www.equusvitalis.fr/x",p:18,kg:20},{s:"DLS",u:"https://www.dls-equitation.com/x",p:25,kg:20}]; window.__pgO=(PG_catalog()||[]).map(x=>[x,x.offers,x.price_source]); window.__pgO.forEach(([x])=>{ x.offers=O; x.price_source=""; }); });
  const read=async()=>{ let r=[]; const nb=await T.ev(()=>document.querySelectorAll("#pg-calc .pc-cart").length);
    for(let i=0;i<nb&&!r.length;i++){ await T.ev(i=>document.querySelectorAll("#pg-calc .pc-cart")[i].click(),i); await T.wait(300); r=await T.ev(()=>[...document.querySelectorAll("#pg-cartsh .pc-offl li")].map(l=>l.innerText.replace(/\s+/g," ").trim())); await T.ev(()=>{ const b=document.querySelector("#pg-cartsh .pc-cartx"); if(b) b.click(); }); } return r; };
  const a=await read(); await T.ev(()=>localStorage.setItem("pgFoodMarket","all")); const b=await read();
  await T.ev(k=>{ window.__pgO.forEach(([x,o,q])=>{ x.offers=o; x.price_source=q; }); if(k==null) localStorage.removeItem("pgFoodMarket"); else localStorage.setItem("pgFoodMarket",k); },k);
  ok(def===true,"le filtre n’est pas coché par défaut"); if(!b.length) return "sauté (aliment hors catalogue)";
  ok(a.length===1&&/^DLS/.test(a[0]),"vendeur étranger proposé : "+a.join(" | ")); ok(b.length===3&&b.filter(l=>/vendeur à l’étranger/.test(l)).length===2,"vendeurs étrangers non signalés : "+b.join(" | ")); }},
{id:"calc-sim", area:"Calculateur", title:"Simuler moi-même : ajouter un aliment et changer une quantité", run:async T=>{
  await calcReady(T); await T.ev(()=>{ const b=document.querySelector('#pg-calc [data-mode="sim"]'); if(b) b.click(); }); await T.wait(900);
  if(!(await T.vis("#pg-calc #pc-sim"))) return "sauté (simulateur indisponible : données manquantes)";
  const n0=await T.ev(()=>document.querySelectorAll("#pg-calc .pc-sl").length);
  await T.ev(()=>{ const s=document.querySelector("#pg-calc select.pc-sadd"); const o=[...s.options].find(o=>o.value); s.value=o.value; s.dispatchEvent(new Event("change",{bubbles:true})); }); await T.wait(900);
  const n1=await T.ev(()=>document.querySelectorAll("#pg-calc .pc-sl").length); ok(n1===n0+1,"l’aliment n’est pas ajouté à la simulation ("+n0+" → "+n1+")");
  await T.ev(()=>{ const b=document.querySelector('#pg-calc [data-sstep="1"]'); if(b) b.click(); }); await T.wait(900);
  await T.closeAll(); }},

/* ---------- Stock ---------- */
{id:"stock", area:"Stock", title:"Afficher le Stock", run:async T=>{ await T.tab("tab-foods"); const n=await T.ev(()=>document.querySelectorAll("#foods-quick-nav .food-nav-btn").length); ok(n>0,"aucun aliment affiché"); return n+" aliments"; }},
{id:"food-add", area:"Stock", title:"Ajouter un aliment", run:async T=>{
  await T.tab("tab-foods"); const n0=await T.ev(()=>state.foods.length);
  await T.ev(()=>{ const f=document.getElementById("add-food-form"); if(f&&f.classList.contains("hidden")) document.getElementById("btn-toggle-add-food").click(); }); await T.wait(500);
  await T.fill("#new-food-name","Aliment de test"); await T.fill("#new-food-bags","2"); await T.fill("#new-food-bag-qty","20"); await T.fill("#new-food-price","30");
  await T.click("#btn-create-food",1000); if(await T.dlg()) await T.dlgOk();
  const n1=await T.ev(()=>state.foods.length); ok(n1===n0+1,"l’aliment n’est pas créé ("+n0+" → "+n1+")"); }},
{id:"food-buy", area:"Stock", title:"Enregistrer un achat et ouvrir un sac", run:async T=>{
  const id=await T.ev(()=>{ const f=state.foods.find(x=>x.name==="Aliment de test")||state.foods[0]; return f.id; });
  const p0=await T.ev(x=>(state.foods.find(f=>f.id===x).purchases||[]).length,id);
  await T.ev(x=>openBuyModal(x),id); await T.wait(500); ok(await T.vis("#buy-modal.open, #buy-modal"),"la fenêtre d’achat ne s’ouvre pas");
  await T.fill("#buy-bags-input","1"); await T.fill("#buy-price-input","15"); await T.click("#btn-confirm-buy",900); if(await T.dlg()) await T.dlgOk();
  const p1=await T.ev(x=>(state.foods.find(f=>f.id===x).purchases||[]).length,id); ok(p1===p0+1,"l’achat n’est pas enregistré");
  const o0=await T.ev(x=>(state.foods.find(f=>f.id===x).openedBags||[]).length,id);
  await T.ev(x=>openBagModal(x),id); await T.wait(500); await T.click("#btn-confirm-open-bag",900); if(await T.dlg()) await T.dlgOk();
  const o1=await T.ev(x=>(state.foods.find(f=>f.id===x).openedBags||[]).length,id); ok(o1===o0+1,"l’ouverture de sac n’est pas enregistrée"); }},
{id:"food-sheet", area:"Stock", title:"Fiche aliment : ouvrir chaque section", run:async T=>{
  const id=await T.ev(()=>state.foods[0].id); await T.tab("tab-foods"); await T.ev(x=>{ if(window.PG_openFood) PG_openFood(x); },id); await T.wait(900);
  const btns=await T.ev(()=>[...document.querySelectorAll(".pg-fsrows button[data-k]")].map(b=>b.dataset.k)); ok(btns.length>0,"la fiche aliment ne s’ouvre pas");
  for(const k of btns){ await T.ev(k=>{ const b=document.querySelector('.pg-fsrows button[data-k="'+k+'"]'); if(b) b.click(); },k); await T.wait(400); await T.ev(k=>{ const b=document.querySelector('.pg-fsrows button[data-k="'+k+'"]'); if(b&&b.getClientRects().length) b.click(); },k); }
  await T.closeAll(); return btns.length+" sections"; }},
{id:"food-archive", area:"Stock", title:"Archiver l’aliment de test", run:async T=>{
  const id=await T.ev(()=>{ const f=state.foods.find(x=>x.name==="Aliment de test"); return f&&f.id; }); if(!id) return "sauté (pas d’aliment de test)";
  await T.tab("tab-foods"); const hit=await T.ev(()=>{ const b=[...document.querySelectorAll("#foods-quick-nav .food-nav-btn")].find(b=>/Aliment de test/.test(b.textContent)); const t=b&&b.querySelector(".pg-ftrash"); if(t){ t.click(); return true; } return false; });
  ok(hit,"corbeille de l’aliment introuvable"); await T.wait(600); ok(await T.vis("#pg-farch-modal"),"la fenêtre « Retirer l’aliment » ne s’ouvre pas"); await T.click('#pg-farch-modal [data-a="arch"]',800); if(await T.dlg()) await T.dlgOk();
  ok(await T.ev(x=>!state.foods.some(f=>f.id===x)||!!(state.foods.find(f=>f.id===x)||{}).archived,id),"l’aliment n’est pas archivé"); }},
{id:"pharma", area:"Stock", title:"Pharmacie : ajouter puis supprimer un produit", run:async T=>{
  const n0=await T.ev(()=>(state.pharmacy||[]).length);
  await T.ev(()=>{ const f=document.getElementById("add-pharma-form"); if(f&&f.classList.contains("hidden")) document.getElementById("btn-toggle-add-pharma").click(); }); await T.wait(400);
  await T.fill("#new-pharma-name","Produit de test"); await T.fill("#new-pharma-qty","1"); await T.fill("#new-pharma-expiry","2027-06-30");
  await T.click("#btn-create-pharma",900); if(await T.dlg()) await T.dlgOk();
  const n1=await T.ev(()=>(state.pharmacy||[]).length); ok(n1===n0+1,"le produit n’est pas ajouté ("+n0+" → "+n1+")");
  const id=await T.ev(()=>state.pharmacy.find(x=>x.name==="Produit de test").id); await T.tab("tab-foods"); await T.ev(x=>{ const b=document.querySelector('button[onclick^="deletePharmaItem(\''+x+'\'"]'); if(b) b.click(); else deletePharmaItem(x); },id); await T.wait(500); await T.dlgOk();
  ok(await T.ev(()=>!(state.pharmacy||[]).some(x=>x.name==="Produit de test")),"le produit n’est pas supprimé"); }},

/* ---------- Liste de courses ---------- */
{id:"shopping", area:"Liste de courses", title:"Ouvrir, ajouter, cocher et supprimer un article", run:async T=>{
  await T.ev(()=>{ const b=document.getElementById("pg-cartbtn")||document.getElementById("btn-shopping-list"); b.click(); }); await T.wait(800);
  ok(await T.vis("#v7-shopping-panel"),"la liste de courses ne s’ouvre pas");
  const n0=await T.ev(()=>(state.shoppingList||[]).length);
  await T.fill("#shopping-item","Article de test"); await T.fill("#shopping-qty","2"); await T.click("#shopping-add",600);
  const it=await T.ev(()=>(state.shoppingList||[]).find(x=>x.name==="Article de test")); ok(it,"l’article n’est pas ajouté");
  await T.ev(x=>toggleShoppingItem(x,true),it.id); ok(await T.ev(x=>state.shoppingList.find(y=>y.id===x).done,it.id),"l’article ne se coche pas");
  await T.ev(x=>{ const b=document.querySelector('#v7-shopping-panel [data-del="'+x+'"], #v7-shopping-panel button[onclick*="'+x+'"]'); if(b) b.click(); else deleteShoppingItem(x); },it.id); await T.wait(500); if(await T.dlg()) await T.dlgOk();
  ok(await T.ev(()=>!(state.shoppingList||[]).some(x=>x.name==="Article de test")),"l’article n’est pas supprimé"); await T.closeAll(); return n0+" article(s) au départ"; }},

/* ---------- Carnet de santé ---------- */
{id:"visit", area:"Carnet de santé", title:"Enregistrer une visite d’intervenant", run:async T=>{
  const h=(await T.hid())[0]; const keys=await T.ev(x=>Object.keys((state.healthVisits||{})[x]||{}),h); if(!keys.length) return "sauté (aucun intervenant)";
  const k=keys[0]; const n0=await T.ev(([x,k])=>((state.healthVisits[x][k]||{}).visits||[]).length,[h,k]);
  await T.ev(([x,k])=>openVisitModal(x,k),[h,k]); await T.wait(600); ok(await T.vis("#visit-modal"),"la fenêtre de visite ne s’ouvre pas");
  await T.fill("#visit-date-input","2026-12-20"); await T.fill("#visit-provider-input","Test"); await T.fill("#visit-notes-input","Visite de test");
  await T.click("#btn-confirm-visit",900); if(await T.dlg()) await T.dlgOk();
  const n1=await T.ev(([x,k])=>((state.healthVisits[x][k]||{}).visits||[]).length,[h,k]); ok(n1===n0+1,"la visite n’est pas enregistrée ("+k+" : "+n0+" → "+n1+")"); return k; }},

/* ---------- Calendrier, Budget ---------- */
{id:"calendar", area:"Calendrier", title:"Afficher le calendrier et changer de vue", run:async T=>{
  await T.tab("tab-home"); const t=(await T.ev(()=>document.getElementById("tab-home").innerText.length)); ok(t>50,"calendrier vide");
  const views=await T.ev(()=>[...document.querySelectorAll("#tab-home button")].filter(b=>b.getClientRects().length&&/^(jour|semaine|mois|liste|année)$/i.test(b.textContent.trim())).map(b=>b.textContent.trim()));
  for(const v of views){ await T.ev(v=>{ const b=[...document.querySelectorAll("#tab-home button")].find(b=>b.textContent.trim()===v); if(b) b.click(); },v); await T.wait(400); }
  return views.length?"vues : "+views.join(", "):"pas de bouton de vue trouvé"; }},
{id:"budget", area:"Budget", title:"Afficher le budget et ses filtres", run:async T=>{
  await T.tab("tab-budget"); const t=await T.ev(()=>document.getElementById("tab-budget").innerText.length); ok(t>50,"budget vide");
  for(const s of ["#budget-year","#budget-month","#budget-horse"]){ await T.ev(s=>{ const e=document.querySelector(s); if(e&&e.options&&e.options.length>1){ e.selectedIndex=1; e.dispatchEvent(new Event("change",{bubbles:true})); } },s); await T.wait(300); } }},

{id:"alertes", area:"Alertes", title:"Onglet Alertes : Aujourd’hui, réglages, raccourcis, résumés", run:async T=>{
  await T.tab("tab-pgal"); await T.wait(900);
  ok(await T.vis("#pg-al .pg-al-kc"),"les résumés de l’onglet Alertes ne s’affichent pas");
  await T.ev(()=>PG_alTdSheet()); await T.wait(400); ok(await T.vis(".pg-als input[data-k=\"coldT1\"]"),"les réglages d’« Aujourd’hui » ne s’ouvrent pas");
  await T.ev(()=>{ const i=document.querySelector('.pg-als input[data-k="weighMaxDays"]'); i.value="45"; i.dispatchEvent(new Event("change",{bubbles:true})); document.querySelector(".pg-als-h button").click(); }); await T.wait(400);
  ok(await T.ev(()=>Number(state.config.weighMaxDays)===45),"le seuil réglé depuis Alertes n’est pas enregistré");
  await T.ev(()=>PG_alScSheet()); await T.wait(300); const n=await T.ev(()=>document.querySelectorAll(".pg-als .sr").length); await T.ev(()=>document.querySelector(".pg-als-h button").click());
  ok(n>=10,"la liste des raccourcis est incomplète"); return n+" raccourcis"; }},
{id:"paturages", area:"Pâtures", title:"Pâtures tournantes : parcelle, recopie, groupe, déplacement, entretien au budget, glossaire", run:async T=>{
  await T.ev(()=>{ const S=PG_pasture(); S.parcels.push({id:"tp1",name:"T1 Pré",ha:1,type:"perm",created:"2026-10-01"}); const h=(state.horses||[]).filter(x=>!((state.horseProfiles||{})[x.id]||{}).archived)[0]; S.groups.push({id:"tg1",name:"Test",horses:[h.id]}); saveState(); });
  await T.ev(()=>PG_patOpen()); await T.wait(900); ok(await T.vis("#pg-pat .pgg .tl"),"la page Pâtures ne s’affiche pas");
  await T.ev(()=>document.querySelector('#pg-pat [data-p="tp1"]').click()); await T.wait(400);
  await T.ev(()=>document.querySelector('#pg-pat [data-a="copy"]').click()); await T.wait(300);
  ok(await T.ev(()=>document.querySelector('.pg-psh [data-f="name"]').value==="T1 Pré (copie)"),"la recopie de parcelle ne reprend pas les paramètres");
  await T.ev(()=>document.querySelector(".pg-psh .sv").click()); await T.wait(300);
  ok(await T.ev(()=>PG_pasture().parcels.filter(p=>p.ha===1&&p.type==="perm").length===2),"la parcelle recopiée n’est pas enregistrée");
  await T.ev(()=>document.querySelector('#pg-pat [data-a="mv"]').click()); await T.wait(300);
  await T.ev(()=>{ const s=document.querySelector('.pg-psh [data-f="p"]'); s.value="tp1"; s.dispatchEvent(new Event("change",{bubbles:true})); document.querySelector(".pg-psh .sv").click(); }); await T.wait(300);
  ok(await T.ev(()=>PG_patWhere("tg1").p==="tp1"),"le déplacement du groupe n’est pas noté");
  await T.ev(()=>{ PG_pasture().log.push({id:"tm1",o:1,date:new Date().toISOString().slice(0,10),t:"maint",p:"tp1",m:"Hersage",st:"done",cost:30,bud:true}); });
  ok(await T.ev(()=>PG_budgetEntries().some(e=>e.kind==="pasture"&&e.price===30)),"le coût d’entretien n’arrive pas dans le budget");
  await T.ev(()=>PG_patRender()); await T.wait(500); await T.ev(()=>window.PG_glPass&&PG_glPass()); await T.wait(200); ok(await T.ev(()=>document.querySelectorAll("#pg-pat .pg-gl").length>0),"aucun terme agricole souligné");
  await T.ev(()=>PG_patWizard()); await T.wait(300); ok(await T.vis(".pg-pwz .q"),"l’assistant écurie active ne s’ouvre pas");
  return "ok"; }},
/* ---------- Réglages ---------- */
{id:"settings", area:"Réglages", title:"Roue crantée : Écurie, Seuils d’alerte, Sources", run:async T=>{
  await T.click("#btn-settings",900);
  for(const id of ["info-structure","info-alert-settings","info-sources"]){ await T.ev(i=>PG_v237openSettings(i),id); await T.wait(500); ok(await T.vis("#"+id),"le panneau "+id+" ne s’ouvre pas"); }
  await T.ev(()=>PG_v237openSettings("info-alert-settings")); await T.wait(300);
  await T.ev(()=>{ const i=document.getElementById("cfg-stock-days"); if(i){ i.value="11"; i.dispatchEvent(new Event("input",{bubbles:true})); i.dispatchEvent(new Event("change",{bubbles:true})); } const b=document.getElementById("btn-save-cfg"); if(b) b.click(); }); await T.wait(700);
  ok(await T.ev(()=>JSON.stringify(state.config||{}).includes("11")),"le seuil modifié n’est pas enregistré"); }},
{id:"search", area:"Recherche", title:"Chaque entrée de la recherche ouvre sa page sans erreur", run:async (T,S,ST,E)=>{
  const items=await T.ev(()=>{ const b=document.getElementById("pg-srchbtn"); if(b) b.click(); return 1; }); await T.wait(500);
  const inp=await T.ev(()=>{ const i=document.querySelector(".pg-srch-h input"); return !!i; }); ok(inp,"la recherche ne s’ouvre pas");
  const words=["courses","budget","prix","écurie","seuils","sources","météo","stock","calendrier","pharmacie"]; const bad=[];
  for(const w of words){ const n0=E.length; await T.ev(w=>{ const b=document.getElementById("pg-srchbtn"); const i=document.querySelector(".pg-srch-h input"); if(!i&&b) b.click(); },w); await T.wait(300);
    const hit=await T.ev(w=>{ const i=document.querySelector(".pg-srch-h input"); if(!i) return false; i.value=w; i.dispatchEvent(new Event("input",{bubbles:true})); return true; },w); await T.wait(400);
    const clicked=await T.ev(()=>{ const r=document.querySelector(".pg-srch .pg-srch-r"); if(r){ r.click(); return r.textContent.trim().slice(0,30); } return ""; }); await T.wait(700);
    if(!hit||!clicked||E.length>n0) bad.push(w+(E.length>n0?" (erreur)":clicked?"":" (aucun résultat)")); await T.closeAll(); }
  ok(!bad.length,"recherches en défaut : "+bad.join(", ")); }},

/* ---------- Données ---------- */
{id:"export", area:"Données", title:"Exporter les données (fichier téléchargé)", run:async T=>{
  const dl=T.p.waitForEvent("download",{timeout:8000}).catch(()=>null);
  await T.ev(()=>document.getElementById("btn-export-json").click()); await T.wait(800); if(await T.dlg()) await T.dlgOk();
  const d=await dl; ok(d,"aucun fichier exporté"); return d.suggestedFilename(); }},
{id:"persist", area:"Données", title:"Les données survivent à un rechargement", run:async T=>{
  await T.ev(()=>{ state.__pgTestMark="ok26"; saveState(); }); await T.p.reload(); await T.wait(3500);
  ok(await T.ev(()=>state.__pgTestMark==="ok26"),"les données ne sont pas conservées après rechargement"); await T.ev(()=>{ delete state.__pgTestMark; saveState(); document.querySelectorAll(".pg-hav-req").forEach(e=>e.remove()); }); }},

/* ---------- Compte, IA ---------- */
{id:"account", area:"Compte", title:"Mon compte : abonnement et section Administration selon le statut", run:async (T,S,ST)=>{
  await T.ev(()=>{ if(window.pgOpenProfile) pgOpenProfile(); }); await T.wait(1200);
  ok(await T.vis("#profile-modal"),"« Mon compte » ne s’ouvre pas");
  await T.ev(()=>{ const d=document.querySelector('#profile-modal details[data-sec="pgplan"]'); if(d) d.open=true; }); await T.wait(900);
  const plan=await T.text('#profile-modal details[data-sec="pgplan"]');
  if(!CONNECTE(S)) ok(/Connectez-vous/.test(plan),"le message « Connectez-vous » manque dans Abonnement");
  else ok(plan.includes(ST.account.plan_label.replace("Structure","Écurie")),"le plan « "+ST.account.plan_label+" » n’est pas affiché ("+plan.slice(0,80).replace(/\s+/g," ")+")");
  const adm=await T.ev(()=>{ const d=document.querySelector('#profile-modal details[data-sec="pgadmin"]'); return !!(d&&d.getClientRects().length); });
  ok(adm===(S==="admin"),adm?"la section Administration est visible pour un compte non administrateur":"la section Administration n’apparaît pas pour l’administrateur");
  await T.closeAll(); return CONNECTE(S)?ST.account.plan_label:"hors connexion"; }},
{id:"assist", area:"IA", title:"Pony Assist : réponse ou refus selon le plan", run:async (T,S)=>{
  const opened=await T.ev(()=>{ const b=document.getElementById("pg-mic"); if(b){ b.click(); return true; } return false; }); await T.wait(900);
  ok(opened,"le bouton Pony Assist est introuvable");
  const want={local:/Connectez-vous|premium/,free:/premium|réservé|n’inclut pas/,beta:/premium|réservé/,owner:/premium|réservé/,aiplus:/Réponse de test/,stable:/Réponse de test/,admin:/Réponse de test/}[S];
  const lock=await T.dlg(); if(lock){ await T.dlgOk(); ok(want.test(lock),"message inattendu à l’ouverture : « "+lock.slice(0,120)+" »"); return "verrouillé : "+lock.slice(0,60); }
  const sent=await T.ev(()=>{ const o=document.querySelector(".pg-vov"); const i=o&&o.querySelector("input"); if(!i) return false; i.value="Combien pèse mon cheval ?"; i.dispatchEvent(new Event("input",{bubbles:true})); o.querySelector("button.s").click(); return true; });
  ok(sent,"le champ de saisie de Pony Assist est introuvable"); await T.wait(1500);
  const last=await T.ev(()=>{ const b=[...document.querySelectorAll(".pg-vb.ai, .pg-vb.err, .pg-vb")].pop(); return b?b.innerText:""; });
  ok(want.test(last),"réponse inattendue : « "+last.slice(0,120)+" »"); await T.closeAll(); return last.slice(0,60); }},

/* ---------- Navigation ---------- */
{id:"back", area:"Navigation", title:"Bouton retour : section → fiche → liste", run:async T=>{
  await T.p.reload(); await T.wait(3500); await T.ev(()=>document.querySelectorAll(".pg-hav-req").forEach(e=>e.remove())); /* page propre : aucune fenêtre laissée ouverte par les scénarios précédents */
  const h=(await T.hid())[0]; await T.tab("tab-horses"); await T.wait(1500); await T.ev(x=>{ const c=[...document.querySelectorAll("#my-horses-list > .mc-card")].find(c=>c.dataset.hid===x||c.innerHTML.includes(x))||document.querySelector("#my-horses-list > .mc-card"); (c.querySelector(".mc-open,.mc-head,.mc-name,button")||c).click(); },h); await T.wait(2500);
  const k0=await T.ev(()=>PG_bk290.key(PG_bk290.cur())); ok(/^h/.test(k0),"la fiche ne s’ouvre pas au clic sur la carte ("+k0+")");
  await T.ev(()=>document.querySelector('#horse-profile-content > details[data-sec="alim"] > summary').click()); await T.wait(2500);
  await T.p.goBack({waitUntil:"commit"}).catch(()=>{}); await T.wait(1500); const k1=await T.ev(()=>window.PG_bk290?PG_bk290.key(PG_bk290.cur()):"");
  await T.p.goBack({waitUntil:"commit"}).catch(()=>{}); await T.wait(1500); const k2=await T.ev(()=>window.PG_bk290?PG_bk290.key(PG_bk290.cur()):"");
  ok(/^h/.test(k1)&&!/alim/.test(k1),"retour depuis Alimentation : « "+k1+" » au lieu de la fiche");
  ok(/^t/.test(k2)||k2==="","second retour : « "+k2+" » au lieu de la liste"); return k1+" → "+k2; }},
];
