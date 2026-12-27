/* Tests Ponygest (n°26) : outils communs. Navigateur Chromium via Playwright, page servie en local. */
const http=require("http"), fs=require("fs"), path=require("path");
const {chromium}=require("playwright");
const ROOT=path.resolve(__dirname,"..");
const TYPES={".html":"text/html; charset=utf-8",".js":"text/javascript",".json":"application/json",".png":"image/png",".webp":"image/webp",".svg":"image/svg+xml",".css":"text/css"};

function serve(){ return new Promise(ok=>{ const srv=http.createServer((q,r)=>{ let f=decodeURIComponent(q.url.split("?")[0]); if(f==="/") f="/index.html";
    const p=path.join(ROOT,f); if(!p.startsWith(ROOT)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){ r.writeHead(404); return r.end(); }
    r.writeHead(200,{"Content-Type":TYPES[path.extname(p)]||"application/octet-stream"}); fs.createReadStream(p).pipe(r); });
  srv.listen(0,"127.0.0.1",()=>ok(srv)); }); }

/* Statuts de compte testés (valeurs des plans de la base, table plans) */
const STATUTS={
  local:   {label:"Hors connexion (sans compte)"},
  free:    {label:"Découverte (gratuit)", account:{plan_code:"free",plan_label:"Découverte (gratuit)",max_horses:1,ai_calls_limit:0,storage_limit_mb:50}},
  beta:    {label:"Testeur bêta", account:{plan_code:"beta_tester",plan_label:"Testeur bêta",max_horses:3,ai_calls_limit:15,storage_limit_mb:500,is_beta_tester:true,beta_expires_at:"2027-03-31T00:00:00Z"}},
  owner:   {label:"Propriétaire", account:{plan_code:"owner_pro",plan_label:"Propriétaire",max_horses:1,ai_calls_limit:15,storage_limit_mb:1024}},
  aiplus:  {label:"Propriétaire IA+", account:{plan_code:"owner_ai_plus",plan_label:"Propriétaire IA+",max_horses:1,ai_calls_limit:60,storage_limit_mb:5120}},
  stable:  {label:"Écurie / Structure", account:{plan_code:"stable_pro",plan_label:"Écurie / Structure",max_horses:30,ai_calls_limit:200,storage_limit_mb:20480}},
  admin:   {label:"Administrateur", account:{plan_code:"beta_tester",plan_label:"Testeur bêta",max_horses:3,ai_calls_limit:15,storage_limit_mb:500,is_admin:true}},
};

async function open(base,status,opt={}){
  const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:412,height:860},acceptDownloads:true,serviceWorkers:"block"});
  const p=await ctx.newPage(); const errs=[], cons=[];
  p.on("pageerror",e=>errs.push(e.message)); p.on("console",m=>{ if(m.type()==="error"&&!/Failed to load resource|net::ERR|ERR_FAILED|blocked/i.test(m.text())) cons.push(m.text().slice(0,200)); });
  /* aucune requête vers l'extérieur : seuls les fichiers servis en local passent */
  await ctx.route("**/*",r=>{ const u=r.request().url(); if(u.startsWith(base)||u.startsWith("data:")||u.startsWith("blob:")) return r.continue(); return r.abort(); });
  const catalog=JSON.parse(fs.readFileSync(path.join(__dirname,"fixtures/catalogue.json"),"utf8"));
  const cfg={status,account:(STATUTS[status]||{}).account,catalog};
  await p.addInitScript(c=>{ window.__PG_TESTCFG=c; try{ localStorage.setItem("pgFoodCatalog",JSON.stringify({ts:Date.now(),items:c.catalog})); }catch(e){} },cfg);
  await p.addInitScript({path:path.join(__dirname,"fake-supabase.js")});
  await p.goto(base+"/index.html"); await p.waitForTimeout(3500);
  /* avatars choisis d'office (sinon la fenêtre de choix obligatoire bloque l'écran) */
  await p.evaluate(()=>{ state.horseProfiles=state.horseProfiles||{}; (state.horses||[]).forEach(h=>{ const pr=state.horseProfiles[h.id]=state.horseProfiles[h.id]||{}; if(!pr.avatarKey) pr.avatarKey="bai"; });
    /* 1er cheval : profil complet et une pesée, pour que le calculateur de ration puisse travailler */
    const h=(state.horses||[])[0]; if(h){ const pr=state.horseProfiles[h.id]; Object.assign(pr,{format:pr.format||"selle",activityLevel:pr.activityLevel||"light",physiologicalStage:pr.physiologicalStage||"adult",heightAtWithers:pr.heightAtWithers||160});
      state.weightRecords=state.weightRecords||{}; const W=state.weightRecords[h.id]=state.weightRecords[h.id]||[]; if(!W.length) W.push({id:"weight-test",date:"2026-12-01",kg:500,estimatedKg:500,note:"",photoData:"",heightAtWithers:160,girth:185,bodyConditionScore:3}); }
    saveState(); document.querySelectorAll(".pg-hav-req").forEach(e=>e.remove()); });
  await p.addStyleTag({content:"*{animation-duration:0s!important;transition-duration:0s!important}"});
  return {b,ctx,p,errs,cons};
}

/* outils utilisés par les scénarios */
function tools(p){
  const T={ p,
    wait:ms=>p.waitForTimeout(ms),
    ev:(fn,arg)=>p.evaluate(fn,arg),
    vis:sel=>p.evaluate(s=>{ const e=document.querySelector(s); return !!(e&&e.getClientRects().length); },sel),
    text:sel=>p.evaluate(s=>{ const e=document.querySelector(s); return e?e.innerText:""; },sel),
    click:async(sel,ms=600)=>{ const ok=await p.evaluate(s=>{ const e=document.querySelector(s); if(!e) return false; e.click(); return true; },sel); if(!ok) throw new Error("introuvable : "+sel); await p.waitForTimeout(ms); },
    fill:async(sel,v)=>{ const ok=await p.evaluate(([s,v])=>{ const e=document.querySelector(s); if(!e) return false; e.value=v; e.dispatchEvent(new Event("input",{bubbles:true})); e.dispatchEvent(new Event("change",{bubbles:true})); return true; },[sel,v]); if(!ok) throw new Error("introuvable : "+sel); },
    tab:async id=>{ await p.evaluate(i=>{ const b=document.querySelector('.nav-btn[data-tab="'+i+'"]'); if(b) b.click(); else switchTab(i); },id); await p.waitForTimeout(900); },
    /* fenêtres de l'application (alert / confirm / prompt remplacés par une fenêtre maison) */
    dlg:()=>p.evaluate(()=>{ const d=[...document.querySelectorAll(".pg-dlg,.pg-kdlg")].pop(); return d?d.innerText.replace(/\s+/g," ").trim():""; }),
    dlgOk:async(val)=>{ await p.evaluate(v=>{ const d=[...document.querySelectorAll(".pg-dlg,.pg-kdlg")].pop(); if(!d) return; const i=d.querySelector("input"); if(i&&v!=null) i.value=v; const b=d.querySelector(".pg-dlg-ok,.ok"); if(b) b.click(); },val); await p.waitForTimeout(700); },
    dlgNo:async()=>{ await p.evaluate(()=>{ const d=[...document.querySelectorAll(".pg-dlg,.pg-kdlg")].pop(); if(!d) return; const b=d.querySelector(".pg-dlg-no,.no"); if(b) b.click(); else d.remove(); }); await p.waitForTimeout(400); },
    closeAll:async()=>{ await p.evaluate(()=>{ document.querySelectorAll(".pg-dlg,.pg-kdlg,#pg-cartsh").forEach(e=>e.remove()); document.querySelectorAll(".modal-backdrop.open").forEach(m=>m.classList.remove("open")); const c=document.querySelector('#pg-calc [data-a="close"]'); if(c) c.click(); }); await p.waitForTimeout(300); },
    hid:()=>p.evaluate(()=>(state.horses||[]).filter(h=>!((state.horseProfiles||{})[h.id]||{}).archived).map(h=>h.id)),
  };
  return T;
}
module.exports={serve,open,tools,STATUTS};
