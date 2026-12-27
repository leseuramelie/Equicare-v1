/* Tests Ponygest (n°26) : lanceur.
   node tests/run.js                → tous les statuts, tous les scénarios
   node tests/run.js free,admin     → seulement ces statuts
   node tests/run.js all calc,stock → seulement ces scénarios (préfixes d'id)
   Rapport écrit dans tests/rapport.md */
const fs=require("fs"), path=require("path");
const {serve,open,tools,STATUTS}=require("./lib.js");
const CASES=require("./cases.js");
(async()=>{
  const wantS=(process.argv[2]&&process.argv[2]!=="all")?process.argv[2].split(","):Object.keys(STATUTS);
  const wantC=process.argv[3]?process.argv[3].split(","):null;
  const cases=CASES.filter(c=>!wantC||wantC.some(w=>c.id.startsWith(w)));
  const srv=await serve(); const base="http://127.0.0.1:"+srv.address().port;
  const res={}; let version="";
  for(const s of wantS){ const ST=STATUTS[s]; res[s]=[];
    const {b,p,errs,cons}=await open(base,s); const T=tools(p);
    for(const c of cases){ const e0=errs.length; let r={id:c.id,ok:true,note:""};
      try{ const n=await Promise.race([c.run(T,s,ST,errs),new Promise((_,ko)=>setTimeout(()=>ko(new Error("délai dépassé (60 s)")),60000))]); if(n) r.note=String(n); if(c.id==="start") version=String(n); }
      catch(e){ r.ok=false; r.note=String(e.message||e).split("\n")[0].slice(0,220); }
      if(errs.length>e0){ r.ok=false; r.note=(r.note?r.note+" ; ":"")+"erreur JavaScript : "+errs.slice(e0).join(" | ").slice(0,200); }
      if(/^sauté/.test(r.note)) r.skip=true;
      res[s].push(r); process.stdout.write((r.ok?(r.skip?"·":"✓"):"✗")+" "+s+" "+c.id+(r.ok?"":" — "+r.note)+"\n");
      try{ await T.closeAll(); }catch(e){} }
    await b.close(); }
  srv.close();
  /* rapport */
  const L=["# Rapport des tests Ponygest","",`Version testée : ${version} — ${new Date().toISOString().slice(0,16).replace("T"," ")} UTC`,"",
    "Légende : ✅ fonctionne · ❌ ne fonctionne pas · ⏭️ sauté (situation non applicable)","",
    "| Partie | Fonction | "+wantS.map(s=>STATUTS[s].label).join(" | ")+" |","|---|---|"+wantS.map(()=>":-:").join("|")+"|"];
  for(const c of cases) L.push("| "+c.area+" | "+c.title+" | "+wantS.map(s=>{ const r=res[s].find(x=>x.id===c.id); return r.ok?(r.skip?"⏭️":"✅"):"❌"; }).join(" | ")+" |");
  const bad=[]; for(const s of wantS) for(const r of res[s]) if(!r.ok) bad.push(`- **${STATUTS[s].label}** · ${cases.find(c=>c.id===r.id).title} : ${r.note}`);
  L.push("","## Anomalies",""); L.push(...(bad.length?bad:["Aucune."]));
  const tot=wantS.length*cases.length, ko=bad.length; L.push("",`**${tot-ko}/${tot}** vérifications réussies.`);
  fs.writeFileSync(path.join(__dirname,"rapport.md"),L.join("\n")+"\n");
  console.log("\n"+(tot-ko)+"/"+tot+" réussies — rapport : tests/rapport.md"); process.exit(ko?1:0);
})();
