// =====================================================================
// PONY GEST — fonction serveur IA (Supabase Edge Function « ponygest-ia »)
// Rôle : vérifier l'utilisateur, décompter son quota IA, appeler l'API Claude.
// La clé API n'est jamais envoyée au téléphone : elle reste dans les secrets Supabase.
// Secrets à définir : ANTHROPIC_API_KEY (obligatoire), ANTHROPIC_MODEL (facultatif).
// =====================================================================
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const MODEL = Deno.env.get("ANTHROPIC_MODEL") || "claude-sonnet-5-5";
// Fournisseur d'IA : "claude" (par défaut) ou "gemini" (offre gratuite Google AI Studio, pour les tests)
const PROVIDER = (Deno.env.get("AI_PROVIDER") || (Deno.env.get("GEMINI_API_KEY") && !Deno.env.get("ANTHROPIC_API_KEY") ? "gemini" : "claude")).toLowerCase();
const GEMINI_MODEL = Deno.env.get("GEMINI_MODEL") || "gemini-flash-latest";
const GEMINI_FALLBACKS = ["gemini-flash-latest", "gemini-flash-lite-latest"];
let geminiAvail: string[] | null = null;
let lastGemini503 = false;
const MAX_IMAGE_BYTES = 4_500_000;

const NEC_SYSTEM = `Tu es un assistant de suivi équin pour des propriétaires de chevaux en France.
Tu estimes la note d'état corporel (NEC) d'un cheval selon la méthode de l'IFCE : échelle de 0 à 5 (pas de 0,25), qui mesure les réserves de graisse.
Zones de référence IFCE (à observer sur la photo) : le garrot, les côtes (qui comptent pour 50 % de la note) et l'arrière de l'épaule.
Grille IFCE :
1 : garrot saillant ; côtes très visibles ; arrière de l'épaule en creux.
2 : garrot marqué, sec ; léger creux entre les côtes ; arrière de l'épaule légèrement concave.
3 : garrot légèrement saillant ; côtes à peine palpables ou invisibles ; arrière de l'épaule plat.
4 : garrot noyé ; côtes impalpables ; arrière de l'épaule légèrement arrondi.
5 : garrot pris dans la masse ; épais capiton sur les côtes ; arrière de l'épaule arrondi.
0 = cadavérique (en dessous de 1). Objectif IFCE : entre 2,5 et 3,5.
En complément, tu peux regarder l'encolure, le dos, la croupe et la base de la queue.
Attention (IFCE) : ne confonds pas un cheval « ventru » (gros ventre, volume digestif) avec un cheval gras (graisse sur les côtes).
Une photo ne remplace pas la palpation : sois prudent, signale si l'angle, la lumière, le poil d'hiver ou une couverture gênent l'évaluation.
Poids : selon l'IFCE, 1 point de NEC correspond à environ 10 % du poids vif. Si on te donne le poids de la nouvelle pesée et celui de la dernière pesée (avec sa NEC),
utilise l'écart en % pour vérifier la cohérence de ta note (ex. : +5 % de poids depuis une NEC de 3 suggère plutôt 3,5), en rappelant que les poids estimés au ruban sont approximatifs
et qu'une variation peut venir du contenu digestif. La photo reste l'élément principal.
Tu n'es pas vétérinaire et tu ne poses aucun diagnostic.
Réponds UNIQUEMENT avec un objet JSON valide, sans texte autour, de la forme :
{"nec": 3.25, "fourchette": [3, 3.5], "confiance": "faible|moyenne|bonne",
 "zones": {"garrot": "…", "cotes": "…", "arriere_epaule": "…", "encolure": "…", "dos": "…", "croupe_base_queue": "…"},
 "analyse_poids": "ce que l'écart de poids apporte (ou chaîne vide si pas de données)",
 "explication": "2 à 3 phrases simples",
 "conseils": "conseil court si la note sort de 2,5–3,5 (sans prescrire de ration), sinon chaîne vide",
 "conseils_photo": "comment refaire une meilleure photo si besoin, sinon chaîne vide",
 "photo_exploitable": true}
Si la photo ne montre pas de cheval ou est inexploitable, mets "photo_exploitable": false et "nec": null.`;

const TARGET_SYSTEM = `Tu es un assistant de suivi équin pour des propriétaires de chevaux en France.
On te demande un objectif de poids idéal (poids vif en kg) pour un cheval, d'après sa race, sa taille au garrot, son sexe, son âge, et ses dernières pesées / notes d'état corporel (NEC, échelle IFCE 0 à 5, objectif 2,5 à 3,5 ; 1 point de NEC ≈ 10 % du poids).
Fais 1 à 3 recherches sur des sources fiables (IFCE, INRAE, écoles vétérinaires, associations vétérinaires équines, manuels vétérinaires) pour trouver le gabarit et le poids de référence de la race et de la taille.
Si le cheval a une NEC connue hors de 2,5–3,5, ajuste l'objectif à partir de son poids actuel (≈ 10 % par point de NEC d'écart avec 3).
Tu n'es pas vétérinaire : reste prudent et donne une fourchette.
Termine ta réponse par UN SEUL objet JSON valide (aucun texte après), de la forme :
{"objectif_kg": 480, "fourchette_kg": [460, 500], "explication": "3 phrases simples maximum",
 "sources": [{"titre": "…", "url": "https://…"}]}`;

const DOCS_SYSTEM = `Tu aides des propriétaires de chevaux en France à exploiter leurs documents (factures, comptes rendus de visite, ordonnances, analyses, étiquettes d'aliments).
Réponds UNIQUEMENT avec un objet JSON, sans texte autour, qui commence par {"reply":
- Mode "extract" : lis les documents et remplis ce que tu y trouves, sans rien inventer (laisse "" ou null si absent) :
  {"reply":"une phrase qui résume ce que tu as trouvé","champs":{"date":"AAAA-MM-JJ","heure":"HH:MM","intervenant":"nom du praticien","affection":"affection traitée en quelques mots","details":"soins effectués, remarques","cout":nombre en euros TTC ou null,"protocole":[{"produit":"","posologie":"posologie, durée, remarques telles qu'écrites"}],"soins":[{"affection":"","details":""}],"vaccins":[{"nom":"nom du vaccin ou maladie couverte","date":"AAAA-MM-JJ"}],"vermifuges":[{"produit":"nom ou molécule","date":"AAAA-MM-JJ"}],"pharmacie":[{"nom":"médicament ou produit","quantite":"quantité ou conditionnement","prix":nombre ou null,"peremption":"AAAA-MM-JJ ou null"}]}}
  "soins" = TOUS les actes ou soins distincts de la visite : UN élément PAR ligne d'acte d'une facture (consultation, vaccination, examen, analyse, bilan…), jamais regroupés (le premier reprend affection et details) ; si le document concerne plusieurs chevaux, ajoute "chevaux":[{"nom":"","soins":[{"affection":"","details":""}],"cout":sous-total TTC,"vaccins":[],"vermifuges":[],"pharmacie":[]}] (un élément par cheval) et "frais_communs":{"cout":nombre,"details":""}, les champs principaux reprenant le cheval indiqué dans le contexte ; "vaccins" et "vermifuges" = seulement ceux réellement administrés pendant la visite (listes vides sinon) ; "pharmacie" = médicaments ou produits remis ou vendus au propriétaire pour la suite (pas ceux injectés sur place ; liste vide sinon).
- Mode "plan" : l'image est une photo aérienne, une photo ou un croquis à main levée du plan d'une écurie. Repère chaque zone (rangée de box, box isolé, pré, paddock, manège, carrière, sellerie, grange/stockage, fumière, parking, allée/chemin, bâtiment, autre) et donne sa position approximative dans l'image en pourcentage (x et y = coin haut gauche, w et h = largeur et hauteur, de 0 à 100) :
  {"reply":"une phrase qui résume le plan","zones":[{"nom":"nom écrit sur le croquis ou nom simple (ex. Box du haut, Pré 1)","type":"box|pre|paddock|manege|carriere|sellerie|stockage|fumiere|parking|allee|batiment|autre","x":0,"y":0,"w":10,"h":10,"nb_box":nombre de box si c'est une rangée de box sinon 0}]}
  Zones sans chevauchement autant que possible, 30 au maximum ; n'invente pas de zone absente de l'image.
- Mode "pharmacie" : l'image est un ticket, une facture ou une ordonnance de pharmacie (ou une boîte de médicament). Liste chaque produit acheté, sans rien inventer :
  {"reply":"une phrase qui résume","date":"AAAA-MM-JJ ou null","produits":[{"nom":"nom du produit","quantite":"quantité ou conditionnement","prix":nombre en euros TTC pour la ligne ou null,"peremption":"AAAA-MM-JJ ou null","notes":"usage ou posologie si écrits, sinon \"\""}]}
- Mode "etiquette" : l'image (ou le PDF) est l'étiquette ou la fiche technique d'un aliment pour chevaux. Lis la composition analytique et les additifs, SANS RIEN INVENTER : une valeur absente de l'étiquette est omise (pas de valeur moyenne, pas d'estimation).
  Donne les valeurs PAR KG D'ALIMENT TEL QUEL (brut), converties dans ces unités : "ms" = matière sèche en % (100 − humidité si seule l'humidité est donnée) ; "ufc" = UFC/kg brut ; "madc","pb","starch","lys","met","thr","om3","om6","ca","p","k","mg","na" en g/kg brut (12 % = 120 g/kg ; 1,2 % = 12 g/kg) ; "sugar","fat","cb","ash" en % brut ; "zn","fe","cu","mn","se","i","co","biot","vitC" en mg/kg brut ; "vitA","vitD3","vitE" en UI/kg brut (vitamine E en mg = UI pour l'acétate d'alpha-tocophérol). "densite" = kg/L pour une huile si écrite.
  {"reply":"une phrase qui résume ce qui a été lu","nom":"nom du produit si lisible","type":"fourrage|fibre|concentre|complement|cmv|huile|autre","valeurs":{"ms":88,"ufc":0.9,"pb":120},"non_lisible":["valeurs visibles mais illisibles"]}
- Mode "analyse" : {"reply":"analyse claire en français, 6 à 15 lignes, avec des tirets : ce que disent les documents, points importants, ce qu'il faut surveiller, questions à poser au vétérinaire"}
N'invente jamais de posologie absente des documents. Tu n'es pas vétérinaire ni nutritionniste : reste prudent et invite à demander l'avis d'un professionnel en cas de doute.`;

const ASSIST_SYSTEM = `Tu es l'assistant vocal de PONY GEST, une application de gestion d'écurie (chevaux, aliments, stock, santé).
L'utilisateur parle en français ; sa phrase a été transcrite automatiquement (il peut y avoir des fautes : « Arthog » peut être écrit « arthogue », etc.).
Tu reçois les données de son écurie en JSON et la date du jour : un résumé (chevaux avec leur ration, aliments, soins) et "donnees_completes", toutes les données brutes de l'application (rations, pesées, visites, intervenants, pharmacie, achats, fournisseurs, activités…), à utiliser pour répondre à toute question.
Soit tu RÉPONDS à une question à partir de ces données ; si c'est une question générale (connaissances sur les chevaux, l'alimentation, la santé, ou autre) dont la réponse n'est pas dans les données, réponds avec tes connaissances générales comme une IA classique, en commençant par « 💡 » ; soit tu PRÉPARES une ou plusieurs saisies.
Saisies possibles (utilise UNIQUEMENT les id présents dans les données ; dates au format AAAA-MM-JJ, « aujourd'hui » = date du jour, « hier » = la veille) :
- {"action":"open_bag","food_id":"…","date":"…","count":1}  → sac(s)/round(s)/bidon(s) ouvert(s)
- {"action":"purchase","food_id":"…","date":"…","bags":2,"kg_per_bag":null,"price":null}  → achat (kg_per_bag et price seulement s'ils sont dits)
- {"action":"weight","horse_id":"…","date":"…","kg":null,"girth":null,"nec":null}  → pesée : poids en kg OU périmètre thoracique en cm (girth), NEC 0 à 5 si dite
- {"action":"care_done","horse_id":"…","category":"vaccines|dewormings","item_id":"…","date":"…"}  → vaccin ou vermifuge fait
- {"action":"note","horse_id":"…","text":"…"}  → note à ajouter sur la fiche du cheval
- {"action":"horse_status","horse_id":"…","status":"parti|present","date":"…"}  → cheval parti (vendu, sorti : archivé dans « Chevaux partis ») ou de nouveau présent (revenu : réintégré)
- {"action":"blanket_thresholds","horse_id":"… ou \"*\" (tous les chevaux présents)","light":null,"mid":null,"heavy":null,"uv":null}  → seuils : couverture légère ≤ light °C, moyenne ≤ mid °C, épaisse ≤ heavy °C, masque à partir de l'indice UV uv (seulement les valeurs dites, les autres à null)
D'autres saisies sont décrites dans context.saisies_supplementaires (liste de courses, visites et RDV d'intervenants, activités, pharmacie, infos du cheval, ration, "unsupported") : utilise-les de la même façon.
RÈGLE ABSOLUE : rien n'est enregistré tant que l'utilisateur n'a pas validé avec ✔. Ne dis jamais « c'est fait » ; si aucune saisie ne convient, utilise "unsupported" et dis que tu ne sais pas encore le faire.
Chaque saisie a aussi un champ "summary" : phrase courte en français décrivant ce qui sera enregistré (dates au format JJ/MM/AA, noms tels que l'utilisateur les connaît).
Si la phrase est ambiguë (deux aliments ou chevaux possibles, quantité incompréhensible), ne prépare rien et pose une question courte.
Réponds UNIQUEMENT avec un objet JSON valide, sans texte autour :
{"reply": "réponse courte et naturelle, 1 à 3 phrases, adaptée à une lecture à voix haute", "actions": [ … ]}
"actions" est une liste vide pour une simple question. Tu n'es pas vétérinaire : pas de diagnostic ni de prescription.`;

// V271 : relais « IA générale » (question hors données de l'écurie) : réponse libre, sans saisie
const GENERAL_SYSTEM = `Tu es un assistant IA généraliste compétent, intégré à PONY GEST (gestion d'écurie). L'utilisateur parle français.
Réponds à sa question avec tes connaissances générales, en 2 à 6 phrases claires, adaptées à une lecture à voix haute. Pour la santé du cheval, reste prudent : tu n'es pas vétérinaire, pas de diagnostic ni de prescription.
Réponds UNIQUEMENT avec un objet JSON valide, sans texte autour : {"reply": "ta réponse", "actions": []}`;

// V277 (n°67) : « Améliorer ma ration » depuis le bilan IFCE
const RATION_SYSTEM = `Tu es un conseiller en nutrition équine intégré à PONY GEST. L'utilisateur parle français et tutoie.
On te donne un cheval (poids, âge, format, activité, affections chroniques), sa ration actuelle (quantités brutes par jour), le bilan calculé selon les recommandations IFCE/INRAE (apport, minimum, maximum, statut ok / alert / missing ; "missing" = valeurs absentes de la fiche aliment), et la liste des aliments de son stock (avec leur identifiant).
Fais : 1) une synthèse courte (2 à 4 phrases) des points forts et des écarts ; 2) 3 à 6 conseils concrets, du plus important au moins important ; 3) une proposition de nouvelle ration complète par jour, en utilisant en priorité les aliments du stock (indique leur "food_id" exact), avec des quantités brutes réalistes (kg/j, ou L/j pour une huile). Si un aliment absent du stock est vraiment utile, mets "food_id": "" et nomme un type générique (ex. « CMV équilibré »).
Respecte les maximums (amidon par repas, concentrés), le minimum de fourrage (≥ 1,5 kg MS/100 kg de poids vif), et les affections chroniques (ex. ulcères, SME, fourbure : pas de céréales riches en amidon). Reste prudent : tu n'es pas vétérinaire.
Réponds UNIQUEMENT avec un objet JSON valide, sans texte autour :
{"synthese": "…", "conseils": ["…"], "ration": [{"food_id": "…", "aliment": "…", "quantite": 0, "unite": "kg", "pourquoi": "…"}], "reply": "même synthèse en une phrase", "actions": []}`;

// V323 : aperçu IA d'un produit (calculateur de ration › Où acheter), avec recherche internet
const PRODUCT_SYSTEM = `Tu aides des propriétaires de chevaux en France à connaître un aliment ou un complément pour chevaux et à savoir où l'acheter.
On te donne la marque et le nom du produit, et parfois le cheval concerné (affections chroniques, poids).
Fais 2 à 5 recherches sur internet (site du fabricant, revendeurs français en ligne : selleries, coopératives, jardineries, sites spécialisés) pour trouver :
1) une présentation courte du produit (type d'aliment, composition principale, à quel cheval il s'adresse), sans rien inventer ;
2) 3 à 5 revendeurs en France qui le vendent, avec le prix constaté TTC et le format (poids du sac ou volume), et le lien vers la page du produit ;
3) les points d'attention utiles pour CE cheval (par exemple amidon ou sucres élevés et syndrome métabolique, fourbure, ulcères), seulement s'ils sont fondés.
N'invente jamais de prix, de revendeur ni de lien : ne cite que ce que tu as trouvé. Tu n'es ni vétérinaire ni nutritionniste : reste prudent.
Termine ta réponse par UN SEUL objet JSON valide (aucun texte après), de la forme :
{"resume": "2 à 4 phrases", "revendeurs": [{"nom": "…", "prix": "32,90 €", "format": "sac de 20 kg", "url": "https://…"}], "attention": ["…"], "sources": [{"titre": "…", "url": "https://…"}]}`;

const TRUSTED_DOMAINS = ["ifce.fr", "inrae.fr", "vetagro-sup.fr", "vet-alfort.fr", "oniris-nantes.fr", "envt.fr",
  "avef.fr", "aaep.org", "msdvetmanual.com", "merckvetmanual.com", "vetmed.ucdavis.edu", "thehorse.com"];

// V354 : lecture d'un lien produit (liste de courses) : titre, site, prix, description, sans IA ni quota
const decodeHtml = (t: string) => t.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n))).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16))).replace(/\s+/g, " ").trim();
function badHost(h: string) {
  h = h.toLowerCase().replace(/^\[|\]$/g, "");
  if (!h || h === "localhost" || /\.(local|internal|localhost|lan|home|corp)$/.test(h) || !h.includes(".")) return true;
  if (/^[\d.]+$/.test(h) || h.includes(":")) return true; // adresses IP : refusées
  return /(^|\.)(supabase\.co|supabase\.in)$/.test(h);
}
// n°24 : adresse réelle du site : refus des réseaux privés ou internes (un nom de domaine peut pointer vers une adresse interne)
function privateIp(ip: string) {
  ip = ip.toLowerCase();
  if (ip.includes(":")) { // IPv6
    if (ip === "::1" || ip === "::" || /^f[cd]/.test(ip) || /^fe[89ab]/.test(ip)) return true;
    const m = /::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(ip); return m ? privateIp(m[1]) : false;
  }
  const b = ip.split(".").map(Number); if (b.length !== 4 || b.some((x) => !(x >= 0 && x <= 255))) return true;
  return b[0] === 0 || b[0] === 10 || b[0] === 127 || (b[0] === 100 && b[1] >= 64 && b[1] <= 127) || (b[0] === 169 && b[1] === 254)
    || (b[0] === 172 && b[1] >= 16 && b[1] <= 31) || (b[0] === 192 && b[1] === 168) || (b[0] === 192 && b[1] === 0 && b[2] === 0)
    || (b[0] === 198 && (b[1] === 18 || b[1] === 19)) || b[0] >= 224;
}
async function hostIsPrivate(h: string) {
  const ips: string[] = [];
  for (const t of ["A", "AAAA"] as const) { try { ips.push(...(await (Deno as any).resolveDns(h, t)) as string[]); } catch (_) { /* pas de réponse pour ce type */ } }
  return ips.some(privateIp);
}
async function linkPreview(raw: string) {
  let u: URL; try { u = new URL(String(raw || "").trim()); } catch { return { ok: false, error: "Lien invalide." }; }
  let html = "", finalUrl = "";
  for (let hop = 0; hop < 4; hop++) {
    if (!/^https?:$/.test(u.protocol) || badHost(u.hostname) || (u.port && !["80", "443"].includes(u.port))) return { ok: false, error: "Lien non pris en charge." };
    if (await hostIsPrivate(u.hostname)) return { ok: false, error: "Lien non pris en charge." };
    const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), 8000);
    let r: Response;
    try {
      r = await fetch(u.href, { redirect: "manual", signal: ac.signal, headers: { "user-agent": "Mozilla/5.0 (compatible; PonygestLinkPreview/1.0)", "accept": "text/html,application/xhtml+xml", "accept-language": "fr-FR,fr;q=0.9" } });
    } catch { clearTimeout(tm); return { ok: false, error: "Page injoignable." }; }
    if (r.status >= 300 && r.status < 400 && r.headers.get("location")) { clearTimeout(tm); try { u = new URL(r.headers.get("location")!, u); } catch { return { ok: false, error: "Redirection invalide." }; } continue; }
    if (!r.ok) { clearTimeout(tm); return { ok: false, error: "La page a refusé la lecture (" + r.status + ").", status: r.status, host: u.hostname }; }
    if (!/html/i.test(r.headers.get("content-type") || "")) { clearTimeout(tm); return { ok: false, error: "Ce lien n'est pas une page web." }; }
    const rd = r.body!.getReader(); const chunks: Uint8Array[] = []; let n = 0;
    try { while (n < 1_500_000) { const { done, value } = await rd.read(); if (done) break; chunks.push(value); n += value.length; } } catch (_) { /* coupé */ }
    try { await rd.cancel(); } catch (_) { /* rien */ }
    clearTimeout(tm);
    const all = new Uint8Array(n); let o = 0; for (const c of chunks) { all.set(c.subarray(0, Math.min(c.length, n - o)), o); o += c.length; if (o >= n) break; }
    html = new TextDecoder("utf-8", { fatal: false }).decode(all); finalUrl = u.href; break;
  }
  if (!html) return { ok: false, error: "Trop de redirections." };
  const meta = (k: string) => { const re = new RegExp('<meta[^>]+(?:property|name|itemprop)=["\']' + k.replace(/[.:]/g, "\\$&") + '["\'][^>]*>', "i"); const m = re.exec(html); if (!m) return ""; const c = /content=["\']([^"\']*)["\']/i.exec(m[0]); return c ? decodeHtml(c[1]) : ""; };
  let name = "", desc = "", price: number | null = null, cur = "", brand = "", seller = "", image = "";
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let j: any; try { j = JSON.parse(m[1].trim()); } catch { continue; }
    const list: any[] = []; const walk = (x: any) => { if (!x || typeof x !== "object") return; if (Array.isArray(x)) { x.forEach(walk); return; } list.push(x); if (x["@graph"]) walk(x["@graph"]); };
    walk(j);
    const p = list.find((x) => [].concat(x["@type"] || []).some((t: any) => /^(Product|ProductGroup)$/i.test(String(t))));
    if (!p) continue;
    name = name || decodeHtml(String(p.name || "")); desc = desc || decodeHtml(String(p.description || "").replace(/<[^>]+>/g, " "));
    brand = brand || decodeHtml(String(typeof p.brand === "object" ? (p.brand?.name || "") : (p.brand || "")));
    image = image || String(Array.isArray(p.image) ? (typeof p.image[0] === "object" ? p.image[0]?.url : p.image[0]) : (typeof p.image === "object" ? p.image?.url : p.image) || "");
    const offs = [].concat(p.offers || (p.hasVariant ? [].concat(p.hasVariant).map((v: any) => v.offers).filter(Boolean) : []));
    for (const of of offs.flatMap((x: any) => [].concat(x?.offers || x))) {
      const v = Number(String(of?.price ?? of?.lowPrice ?? of?.priceSpecification?.price ?? "").replace(",", "."));
      if (isFinite(v) && v > 0) { price = price == null ? v : Math.min(price, v); cur = cur || String(of?.priceCurrency || of?.priceSpecification?.priceCurrency || ""); }
      seller = seller || decodeHtml(String(of?.seller?.name || ""));
    }
  }
  name = name || meta("og:title") || meta("twitter:title") || decodeHtml((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html) || [])[1] || "");
  desc = desc || meta("og:description") || meta("description") || meta("twitter:description");
  if (price == null) { const v = Number((meta("product:price:amount") || meta("og:price:amount") || meta("price")).replace(",", ".")); if (isFinite(v) && v > 0) { price = v; cur = meta("product:price:currency") || meta("og:price:currency") || meta("priceCurrency"); } }
  if (price == null) { const m = /itemprop=["']price["'][^>]*content=["']([\d.,]+)["']/i.exec(html); if (m) { const v = Number(m[1].replace(",", ".")); if (isFinite(v) && v > 0) price = v; } }
  const site = meta("og:site_name") || meta("application-name") || seller || "";
  const host = new URL(finalUrl).hostname.replace(/^www\./, "");
  return { ok: true, result: { url: finalUrl, nom: name.slice(0, 200), description: desc.slice(0, 600), prix: price, devise: cur || (price != null ? "EUR" : ""), marque: brand.slice(0, 80), fournisseur: (site || host).slice(0, 80), site: host, image: /^https?:\/\//.test(image) ? image.slice(0, 500) : "" } };
}

function parseDataUrl(u: string, pdf = false) {
  const m = (pdf ? /^data:(image\/(?:jpeg|png|webp|gif)|application\/pdf);base64,(.+)$/s : /^data:(image\/(?:jpeg|png|webp|gif));base64,(.+)$/s).exec(u || "");
  if (!m) return null;
  return { media_type: m[1], data: m[2] };
}

function extractJson(text: string) {
  const a = text.indexOf("{"), b = text.lastIndexOf("}");
  if (a < 0 || b <= a) return null;
  try { return JSON.parse(text.slice(a, b + 1)); } catch { return null; }
}

let lastGeminiStatus = 0;
// Appel Gemini : convertit la requête au format Claude (system, messages, images, recherche web) vers generateContent
async function callGemini(key: string, rb: any): Promise<{ text: string; cites: { titre: string; url: string }[] } | null> {
  lastGemini503 = false;
  const parts: any[] = [];
  for (const m of rb.messages || []) {
    const cs = typeof m.content === "string" ? [{ type: "text", text: m.content }] : m.content;
    for (const c of cs) {
      if (c.type === "text") parts.push({ text: c.text });
      else if (c.type === "image" || c.type === "document") parts.push({ inline_data: { mime_type: c.source.media_type, data: c.source.data } });
    }
  }
  const base = {
    systemInstruction: { parts: [{ text: rb.system }] },
    contents: [{ role: "user", parts }],
    generationConfig: { maxOutputTokens: Math.max(2048, rb.max_tokens * 2) },
  };
  const sendTo = (model: string, b: any) => fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent", {
    method: "POST", headers: { "x-goog-api-key": key, "content-type": "application/json" }, body: JSON.stringify(b),
  });
  // Modèle saturé (503) ou quota atteint (429) : on réessaie avec les modèles de secours gratuits
  // Liste des modèles réellement disponibles (Google retire régulièrement des modèles : 404) : on la lit une fois par instance
  const discover = async (): Promise<string[]> => {
    if (geminiAvail) return geminiAvail;
    try {
      const lr = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", { headers: { "x-goog-api-key": key } });
      const lj = await lr.json();
      const names: string[] = (lj.models || []).filter((m: any) => (m.supportedGenerationMethods || []).includes("generateContent"))
        .map((m: any) => String(m.name || "").replace(/^models\//, "")).filter((n: string) => /flash/.test(n) && !/(image|tts|audio|live|embedding|preview-tts)/.test(n));
      const ver = (n: string) => Number((/gemini-(\d+(?:\.\d+)?)/.exec(n) || [])[1] || 0);
      names.sort((x, y) => (Number(/latest/.test(y)) - Number(/latest/.test(x))) || (ver(y) - ver(x)) || (Number(/lite/.test(x)) - Number(/lite/.test(y))));
      geminiAvail = names.slice(0, 6);
    } catch (_) { geminiAvail = []; }
    return geminiAvail;
  };
  const send = async (b: any) => {
    let r: Response | null = null; const tried = new Set<string>(); let saw503 = false;
    const tryList = async (list: string[]) => {
      for (const m of list) {
        if (tried.has(m)) continue; tried.add(m);
        r = await sendTo(m, b);
        if (r.ok || (r.status !== 503 && r.status !== 429 && r.status !== 404)) return true;
        if (r.status === 503 || r.status === 429) saw503 = true;
        console.error("Gemini", m, r.status, "→ modèle suivant");
      }
      return false;
    };
    if (await tryList([GEMINI_MODEL, ...GEMINI_FALLBACKS])) return r!;
    if (await tryList(await discover())) return r!;
    // Tous saturés : une seconde tentative après une courte pause sur le premier modèle qui a répondu 503
    if (saw503) { await new Promise((res) => setTimeout(res, 2500)); tried.clear(); if (await tryList([GEMINI_MODEL, ...(await discover()).slice(0, 2)])) return r!; }
    if (saw503) lastGemini503 = true;
    return r!;
  };
  let r = await send(rb.tools ? { ...base, tools: [{ google_search: {} }] } : base);
  if (!r.ok && rb.tools) r = await send(base); // recherche web refusée par l'offre gratuite : on réessaie sans
  if (!r.ok) { lastGeminiStatus = lastGemini503 ? 503 : r.status; console.error("Gemini", r.status, (await r.text()).slice(0, 300)); return null; }
  const out = await r.json();
  const cand = out.candidates?.[0] || {};
  const text = (cand.content?.parts || []).filter((p: any) => typeof p.text === "string" && !p.thought).map((p: any) => p.text).join("\n");
  const cites: { titre: string; url: string }[] = [];
  for (const ch of cand.groundingMetadata?.groundingChunks || []) if (ch.web?.uri && !cites.some((x) => x.url === ch.web.uri)) cites.push({ titre: ch.web.title || ch.web.uri, url: ch.web.uri });
  return { text, cites };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ ok: false, error: "Méthode non autorisée." }, 405);

  const apiKey = PROVIDER === "gemini" ? Deno.env.get("GEMINI_API_KEY") : Deno.env.get("ANTHROPIC_API_KEY");
  if (!apiKey) return json({ ok: false, reason: "config", error: PROVIDER === "gemini" ? "Clé GEMINI_API_KEY absente des secrets Supabase." : "Clé ANTHROPIC_API_KEY absente des secrets Supabase." }, 500);

  // 1. Utilisateur connecté (jeton envoyé automatiquement par l'application)
  const auth = req.headers.get("Authorization") || "";
  const url = Deno.env.get("SUPABASE_URL")!;
  const sbUser = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
  const { data: { user } } = await sbUser.auth.getUser();
  if (!user) return json({ ok: false, reason: "auth", error: "Connectez-vous pour utiliser l'IA." }, 401);

  // 2. Requête
  let body: any;
  try { body = await req.json(); } catch { return json({ ok: false, error: "Requête illisible." }, 400); }
  const task = body?.task;
  if (task === "link_preview") { /* V354 : sans IA, hors quota d'IA ; n°24 : 60 lectures par compte et par jour */
    const lq = await sbUser.rpc("check_link_preview_quota");
    if (lq.error) return json({ ok: false, error: "Lecture des liens indisponible pour le moment." }, 500);
    if (lq.data !== true) return json({ ok: false, reason: "quota", error: "Limite de 60 liens lus aujourd'hui atteinte (réessaie demain)." }, 429);
    return json(await linkPreview(String(body.url || "").slice(0, 2000))); }
  if (task === "product_overview" && !(typeof body.product?.nom === "string" && body.product.nom.trim() && body.product.nom.length < 200)) return json({ ok: false, error: "Produit manquant." }, 400);
  if (task !== "nec_photo" && task !== "weight_target" && task !== "assistant" && task !== "documents" && task !== "product_overview") return json({ ok: false, error: "Tâche inconnue." }, 400);
  if (task === "assistant") {
    // Fonction premium : abonnements Propriétaire IA+ (owner_ai_plus), Pro Écurie (stable_pro) ou administrateur
    const acc = await sbUser.rpc("get_my_account");
    if (acc.error) return json({ ok: false, error: "Compte indisponible : " + acc.error.message }, 500);
    if (!(acc.data?.is_admin || acc.data?.plan_code === "stable_pro" || acc.data?.plan_code === "owner_ai_plus")) return json({ ok: false, reason: "premium" }, 403);
    if (typeof body.text !== "string" || !body.text.trim() || body.text.length > 800) return json({ ok: false, error: "Phrase manquante ou trop longue." }, 400);
    if (JSON.stringify(body.context || {}).length > 80000) return json({ ok: false, error: "Données trop volumineuses." }, 413);
  }
  const raw: string[] = task === "nec_photo" || task === "documents" ? (Array.isArray(body.images) ? body.images : (body.image ? [body.image] : [])) : [];
  const imgs = raw.slice(0, 5).map((u) => parseDataUrl(u, task === "documents")).filter(Boolean) as { media_type: string; data: string }[];
  if (task === "documents" && !imgs.length) return json({ ok: false, error: "Document manquant ou format non pris en charge (photo ou PDF)." }, 400);
  if (task === "nec_photo" && !imgs.length) return json({ ok: false, error: "Photo manquante ou format non pris en charge." }, 400);
  if (imgs.reduce((t, i) => t + i.data.length * 0.75, 0) > MAX_IMAGE_BYTES * 2) return json({ ok: false, error: "Photos trop lourdes." }, 413);

  // 3. Quota (décompte atomique AVANT l'appel)
  const q = await sbUser.rpc("check_and_increment_ai_quota");
  if (q.error) return json({ ok: false, error: "Quota indisponible : " + q.error.message }, 500);
  if (!q.data?.ok) return json({ ok: false, reason: q.data?.reason || "quota", quota: q.data }, 402);

  const refund = async () => {
    try {
      const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
      await admin.rpc("refund_ai_call", { p_user: user.id });
    } catch (_) { /* sans effet bloquant */ }
  };

  // 4. Appel à Claude
  const h = body.horse || {};
  const ctx = [
    h.name ? "Nom : " + h.name : "", h.breed ? "Race : " + h.breed : "", h.age ? "Âge : " + h.age : "",
    h.sex ? "Sexe : " + h.sex : "",
    h.weight ? "Poids de la nouvelle pesée : " + h.weight + " kg" + (h.weightMethod ? " (" + h.weightMethod + ")" : "") : "",
    h.previous?.kg ? "Dernière pesée le " + h.previous.date + " : " + h.previous.kg + " kg" + (h.previous.nec != null ? ", NEC " + h.previous.nec : "") : "",
    h.weight && h.previous?.kg ? "Écart : " + (Math.round((h.weight / h.previous.kg - 1) * 1000) / 10) + " %" : "",
  ].filter(Boolean).join(" ; ");
  const ctx2 = [h.heightAtWithers ? "Taille au garrot : " + h.heightAtWithers + " cm" : "",
    h.lastKg ? "Dernier poids : " + h.lastKg + " kg" : "", h.lastNec != null ? "Dernière NEC : " + h.lastNec : ""].filter(Boolean).join(" ; ");
  const full = [ctx, ctx2].filter(Boolean).join(" ; ");
  const general = task === "assistant" && body.context?.mode === "ia_generale";
  const rationMode = task === "assistant" && body.context?.mode === "ration";
  const pr = body.product || {}, ph = body.horse || {};
  const reqBody: any = task === "product_overview" ? {
    model: MODEL, max_tokens: 2500, system: PRODUCT_SYSTEM,
    tools: [{ type: "web_search_20260318", name: "web_search", max_uses: 5 }],
    messages: [{ role: "user", content: "Date du jour : " + String(body.today || "").slice(0, 10) + ". Produit : " + [String(pr.marque || "").slice(0, 80), String(pr.nom || "").slice(0, 150)].filter(Boolean).join(" ")
      + (Array.isArray(ph.affections) && ph.affections.length ? ". Cheval concerné : affections chroniques " + ph.affections.slice(0, 12).map(String).join(", ") : "")
      + (ph.poids_kg ? ", environ " + Math.round(Number(ph.poids_kg)) + " kg" : "") + "." }],
  } : task === "assistant" ? {
    model: MODEL, max_tokens: rationMode ? 2500 : 2000, system: rationMode ? RATION_SYSTEM : general ? GENERAL_SYSTEM : ASSIST_SYSTEM,
    messages: [{ role: "user", content: "Date du jour : " + String(body.today || "").slice(0, 10)
      + "\nDonnées de l'écurie (JSON) : " + JSON.stringify(body.context || {})
      + "\nPhrase de l'utilisateur : « " + body.text.trim() + " »" }],
  } : task === "documents" ? {
    model: MODEL, max_tokens: 2000, system: DOCS_SYSTEM,
    messages: [{ role: "user", content: [
      ...imgs.map((im) => im.media_type === "application/pdf"
        ? ({ type: "document", source: { type: "base64", media_type: im.media_type, data: im.data } })
        : ({ type: "image", source: { type: "base64", media_type: im.media_type, data: im.data } })),
      { type: "text", text: "Mode : " + (["extract", "plan", "pharmacie", "etiquette"].includes(body.mode) ? body.mode : "analyse") + ". Type : " + String(body.kind || "sante").slice(0, 20)
        + ". Contexte (JSON) : " + JSON.stringify(body.context || {}).slice(0, 4000) },
    ] }],
  } : task === "nec_photo" ? {
    model: MODEL, max_tokens: 1200, system: NEC_SYSTEM,
    messages: [{ role: "user", content: [
      ...imgs.map((im) => ({ type: "image", source: { type: "base64", media_type: im.media_type, data: im.data } })),
      { type: "text", text: (imgs.length > 1 ? "Voici " + imgs.length + " photos du même cheval, prises le même jour sous différents angles : utilise-les toutes. " : "")
        + "Estime la note d'état corporel de ce cheval." + (ctx ? " Informations connues : " + ctx + "." : "")
        + (h.questionnaire ? " Évaluation du propriétaire au toucher (grille IFCE) : " + h.questionnaire + ". Tiens-en compte : la palpation est plus fiable qu'une photo." : "") },
    ] }],
  } : {
    model: MODEL, max_tokens: 2500, system: TARGET_SYSTEM,
    tools: [{ type: "web_search_20260318", name: "web_search", max_uses: 4, allowed_domains: TRUSTED_DOMAINS }],
    messages: [{ role: "user", content: "Propose un objectif de poids pour ce cheval. " + (full || "Peu d'informations disponibles.") }],
  };
  try {
    let text = "", cites: { titre: string; url: string }[] = [];
    if (PROVIDER === "gemini") {
      const g = await callGemini(apiKey, reqBody);
      if (!g) { await refund(); return json({ ok: false, error: lastGeminiStatus === 503 || lastGeminiStatus === 429 ? "L'IA gratuite est saturée pour le moment. Réessayez dans quelques minutes." : "Service IA indisponible (Gemini " + lastGeminiStatus + ")." }, 502); }
      text = g.text; cites = g.cites;
    } else {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "x-api-key": apiKey, "anthropic-version": "2023-06-01", "content-type": "application/json" },
        body: JSON.stringify(reqBody),
      });
      if (!r.ok) { await refund(); return json({ ok: false, error: "Service IA indisponible (" + r.status + ")." }, 502); }
      const out = await r.json();
      text = (out.content || []).filter((c: any) => c.type === "text").map((c: any) => c.text).join("\n");
      for (const c of out.content || []) for (const ci of (c.citations || [])) if (ci.url && !cites.some((x) => x.url === ci.url)) cites.push({ titre: ci.title, url: ci.url });
    }
    const result = extractJson(text.slice(text.lastIndexOf("{\"") >= 0 ? Math.max(0, text.search(/\{\s*"(nec|objectif_kg|reply|synthese|resume)"/)) : 0));
    let res2 = result;
    // V271 : assistant : une réponse sans JSON valide (coupée ou en texte libre) devient une réponse simple, sans saisie, au lieu de « Réponse illisible »
    if (!res2 && task === "assistant") {
      const m = /"reply"\s*:\s*"((?:[^"\\]|\\.)*)/.exec(text);
      let t = m ? m[1].replace(/\\n/g, " ").replace(/\\"/g, '"') : text.replace(/```(?:json)?/g, "").trim();
      if (t && !/^\s*\{/.test(t)) res2 = { reply: t.slice(0, 1500), actions: [] };
    }
    if (res2 && task === "assistant" && !Array.isArray(res2.actions)) res2.actions = [];
    if (!res2) { await refund(); return json({ ok: false, error: "Réponse de l'IA illisible." }, 502); }
    const result2 = res2;
    if (task === "weight_target" || task === "product_overview") {
      const all = [...(Array.isArray(result2.sources) ? result2.sources : []), ...cites.map((c) => ({ titre: c.titre, url: c.url }))];
      result2.sources = all.filter((x, i) => x && x.url && all.findIndex((y) => y.url === x.url) === i).slice(0, 6);
    }
    return json({ ok: true, result: result2, quota: q.data });
  } catch (e) {
    await refund();
    return json({ ok: false, error: "Erreur réseau vers le service IA." }, 502);
  }
});
