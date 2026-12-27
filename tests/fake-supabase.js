/* Tests Ponygest (n°26) : fausse connexion Supabase, injectée avant le chargement de la page.
   Elle simule un compte connecté avec le plan demandé ; aucune requête ne part vers la vraie base. */
(function(cfg){
  window.__pgTest=1;
  if(!cfg||cfg.status==="local"){ return; } /* hors connexion : pas de client Supabase */
  const acc=Object.assign({email:"test@exemple.invalid",display_name:"Test",ai_calls_used:0,storage_used_mb:0,month_key:"2026-12",subscription_status:"active",avatar_id:null,is_beta_tester:false,beta_expires_at:null,is_admin:false},cfg.account||{});
  const log=window.__pgFakeLog=[];
  const user={id:"00000000-0000-4000-8000-000000000026",email:acc.email};
  const res=(data)=>({data,error:null});
  function chain(r){ const f=function(){}; return new Proxy(f,{ get(_,k){ if(k==="then") return (ok,ko)=>Promise.resolve(r).then(ok,ko); if(k==="catch") return ko=>Promise.resolve(r).catch(ko); return ()=>chain(r); }, apply(){ return chain(r); } }); }
  const tables={ foods_catalog:cfg.catalog||[], equicare_user_data:null, plans:[{code:"free",label:"Découverte (gratuit)"},{code:"beta_tester",label:"Testeur bêta"},{code:"owner_pro",label:"Propriétaire"},{code:"owner_ai_plus",label:"Propriétaire IA+"},{code:"stable_pro",label:"Écurie / Structure"}] };
  function fnErr(payload,status){ return {data:null,error:{message:"Edge Function returned a non-2xx status code",context:{status,json:async()=>payload}}}; }
  const client={
    auth:{ getSession:async()=>res({session:{user,access_token:"test"}}), getUser:async()=>res({user}), onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}}),
      signOut:async()=>res(null), signInWithPassword:async()=>res({user,session:{user}}), signUp:async()=>res({user,session:{user}}) },
    rpc:async(name,args)=>{ log.push(["rpc",name]); if(name==="get_my_account") return res(Object.assign({},acc));
      if(name==="admin_list_beta_codes"||name==="admin_list_accounts") return res([]); return res(null); },
    from:(t)=>{ log.push(["from",t]); return chain(res(t in tables?tables[t]:[])); },
    storage:{ from:()=>({ list:async()=>res([]), upload:async()=>res({path:"test"}), remove:async()=>res([]), download:async()=>({data:null,error:{message:"hors test"}}), createSignedUrl:async()=>res({signedUrl:"about:blank"}), getPublicUrl:()=>res({publicUrl:"about:blank"}) }) },
    functions:{ invoke:async(name,o)=>{ const body=(o&&o.body)||{}; log.push(["fn",name,body.task||"",body.mode||""]);
      if(name!=="ponygest-ia") return fnErr({ok:false,error:"Fonction non disponible en test"},500);
      if(body.task==="assistant"&&!(acc.is_admin||acc.plan_code==="stable_pro"||acc.plan_code==="owner_ai_plus")) return fnErr({ok:false,reason:"premium"},403);
      if(!(acc.ai_calls_limit>0)) return fnErr({ok:false,reason:"plan",used:0,limit:0},402);
      if(acc.ai_calls_used>=acc.ai_calls_limit) return fnErr({ok:false,reason:"quota",used:acc.ai_calls_used,limit:acc.ai_calls_limit},402);
      acc.ai_calls_used++;
      return res({ok:true,result:{reply:"Réponse de test.",actions:[],items:[],fields:{}}}); } }
  };
  window.supabase={ createClient:()=>client };
})(window.__PG_TESTCFG);
