// =====================================================================
// PONY GEST — synchronisation Google Agenda dans les deux sens (Edge Function « ponygest-gcal »)
// Ponygest crée dans le compte Google de l'utilisateur un calendrier à part « Ponygest »
// (autorisation calendar.app.created : l'appli ne voit QUE les calendriers qu'elle a créés).
// Secrets à définir : GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET.
// Table : public.gcal_links (supabase/etape_gcal.sql), lue et écrite seulement par cette fonction.
// À déployer SANS vérification JWT (Google rappelle la fonction sans jeton) : la fonction vérifie elle-même l'utilisateur.
// =====================================================================
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const SB_URL = Deno.env.get("SUPABASE_URL")!;
const FN_URL = SB_URL + "/functions/v1/ponygest-gcal";
const CID = Deno.env.get("GOOGLE_CLIENT_ID") || "";
const CSECRET = Deno.env.get("GOOGLE_CLIENT_SECRET") || "";
const SCOPE = "https://www.googleapis.com/auth/calendar.app.created";
const TZ = "Europe/Paris";
const CAL = "https://www.googleapis.com/calendar/v3";
const admin = () => createClient(SB_URL, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

// ---------- état signé (relie le retour de Google à l'utilisateur) ----------
const b64u = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const ub64u = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));
async function hmac(data: string) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode("pg-gcal|" + CSECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64u(new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(data))));
}
async function signState(o: unknown) { const p = b64u(new TextEncoder().encode(JSON.stringify(o))); return p + "." + (await hmac(p)); }
async function readState(s: string) {
  const [p, sig] = String(s || "").split("."); if (!p || !sig || (await hmac(p)) !== sig) return null;
  try { const o = JSON.parse(new TextDecoder().decode(ub64u(p))); return Date.now() - o.t < 20 * 60 * 1000 ? o : null; } catch { return null; }
}
const okReturn = (u: string) => { try { const x = new URL(u); return x.protocol === "https:" || x.hostname === "localhost" || x.hostname === "127.0.0.1"; } catch { return false; } };

// ---------- Google ----------
async function token(params: Record<string, string>) {
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ client_id: CID, client_secret: CSECRET, ...params }) });
  const j = await r.json(); if (!r.ok) throw new Error(j.error_description || j.error || "token"); return j;
}
async function g(at: string, method: string, path: string, body?: unknown) {
  const r = await fetch(CAL + path, { method, headers: { Authorization: "Bearer " + at, "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
  if (r.status === 204) return {}; const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e: any = new Error(j?.error?.message || ("Google " + r.status)); e.status = r.status; throw e; } return j;
}
async function ensureCalendar(at: string, id: string | null) {
  if (id) { try { await g(at, "GET", "/calendars/" + encodeURIComponent(id)); return id; } catch (e: any) { if (e.status !== 404 && e.status !== 403) throw e; } }
  const c = await g(at, "POST", "/calendars", { summary: "Ponygest", description: "Rendez-vous et rappels de l'application Pony Gest", timeZone: TZ });
  return c.id as string;
}

// ---------- dates ----------
const addDay = (d: string) => { const x = new Date(d + "T12:00:00Z"); x.setUTCDate(x.getUTCDate() + 1); return x.toISOString().slice(0, 10); };
function localOf(iso: string) { // "2027-01-08T14:30:00+01:00" → "2027-01-08T14:30" (heure de Paris)
  const p = Object.fromEntries(new Intl.DateTimeFormat("fr-FR", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .formatToParts(new Date(iso)).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
const startOf = (ev: any) => ev?.start?.date || (ev?.start?.dateTime ? localOf(ev.start.dateTime) : "");
function body(e: any) {
  const s = String(e.start); const timed = /T\d{2}:\d{2}$/.test(s);
  let end = ""; if (timed) { const [d, t] = s.split("T"); const [h, m] = t.split(":").map(Number); const tot = h * 60 + m + 60; end = tot >= 1440 ? addDay(d) + "T23:59" : d + "T" + String(Math.floor(tot / 60)).padStart(2, "0") + ":" + String(tot % 60).padStart(2, "0"); }
  return { summary: String(e.title || "Ponygest").slice(0, 200), description: String(e.notes || "").slice(0, 2000),
    start: timed ? { dateTime: s + ":00", timeZone: TZ } : { date: s }, end: timed ? { dateTime: end + ":00", timeZone: TZ } : { date: addDay(s) },
    extendedProperties: { private: { pgId: String(e.id) } }, reminders: { useDefault: true } };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const u = new URL(req.url);

  // 1. Retour de Google après l'autorisation
  if (req.method === "GET") {
    const st = await readState(u.searchParams.get("state") || "");
    const back = (r: string) => Response.redirect((st?.r && okReturn(st.r) ? st.r.split("#")[0] : "https://www.google.com") + "#pg-gcal=" + r, 302);
    if (!st) return new Response("Lien expiré : relance la synchronisation depuis Pony Gest.", { status: 400 });
    if (u.searchParams.get("error")) return back("refus");
    try {
      const t = await token({ grant_type: "authorization_code", code: u.searchParams.get("code") || "", redirect_uri: FN_URL });
      const db = admin(); const old = (await db.from("gcal_links").select("*").eq("user_id", st.u).maybeSingle()).data;
      const rt = t.refresh_token || old?.refresh_token; if (!rt) return back("erreur");
      const cal = await ensureCalendar(t.access_token, old?.calendar_id || null);
      const up = await db.from("gcal_links").upsert({ user_id: st.u, refresh_token: rt, calendar_id: cal, last_sync: null, updated_at: new Date().toISOString() });
      if (up.error) return back("erreur");
      return back("ok");
    } catch (_) { return back("erreur"); }
  }
  if (req.method !== "POST") return json({ ok: false, error: "Méthode non autorisée." }, 405);
  if (!CID || !CSECRET) return json({ ok: false, reason: "config", error: "La synchronisation Google n'est pas encore configurée sur le serveur." }, 500);

  // 2. Utilisateur connecté
  const sbUser = createClient(SB_URL, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") || "" } } });
  const { data: { user } } = await sbUser.auth.getUser();
  if (!user) return json({ ok: false, reason: "auth", error: "Connecte-toi à ton compte Pony Gest." }, 401);
  let b: any; try { b = await req.json(); } catch { return json({ ok: false, error: "Requête illisible." }, 400); }
  const db = admin();
  const link = (await db.from("gcal_links").select("*").eq("user_id", user.id).maybeSingle()).data;

  if (b.action === "start") {
    if (!okReturn(b.return || "")) return json({ ok: false, error: "Adresse de retour non valide." }, 400);
    const state = await signState({ u: user.id, r: b.return, t: Date.now() });
    const url = "https://accounts.google.com/o/oauth2/v2/auth?" + new URLSearchParams({ client_id: CID, redirect_uri: FN_URL, response_type: "code", scope: SCOPE,
      access_type: "offline", prompt: "consent", include_granted_scopes: "true", state });
    return json({ ok: true, url });
  }
  if (b.action === "status") return json({ ok: true, connected: !!link, last_sync: link?.last_sync || null });
  if (b.action === "disconnect") {
    if (link) { try { await fetch("https://oauth2.googleapis.com/revoke?token=" + encodeURIComponent(link.refresh_token), { method: "POST" }); } catch (_) {} await db.from("gcal_links").delete().eq("user_id", user.id); }
    return json({ ok: true });
  }
  if (b.action !== "sync") return json({ ok: false, error: "Action inconnue." }, 400);
  if (!link) return json({ ok: false, reason: "not_connected" }, 400);

  // 3. Synchronisation
  const events: any[] = (Array.isArray(b.events) ? b.events : []).filter((e) => e && e.id && /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(String(e.start))).slice(0, 1500);
  let at: string;
  try { at = (await token({ grant_type: "refresh_token", refresh_token: link.refresh_token })).access_token; }
  catch (_) { await db.from("gcal_links").delete().eq("user_id", user.id); return json({ ok: false, reason: "reconnect", error: "Google demande de te reconnecter." }, 401); }
  try {
    const cal = await ensureCalendar(at, link.calendar_id);
    const since = link.last_sync ? Date.parse(link.last_sync) : 0; const syncStart = new Date().toISOString();
    const tmin = new Date(Date.now() - 400 * 86400000).toISOString();
    const G: any[] = []; let pt = "";
    do { const r = await g(at, "GET", "/calendars/" + encodeURIComponent(cal) + "/events?" + new URLSearchParams({ showDeleted: "true", singleEvents: "true", maxResults: "2500", timeMin: tmin, ...(pt ? { pageToken: pt } : {}) }));
      G.push(...(r.items || [])); pt = r.nextPageToken || ""; } while (pt && G.length < 6000);
    const byPg = new Map<string, any>(); for (const ev of G) { const id = ev.extendedProperties?.private?.pgId; if (id) byPg.set(id, ev); }
    const app = new Map(events.map((e) => [String(e.id), e]));
    const changes: any[] = []; const phoneTouched = new Set<string>(); let ins = 0, upd = 0, del = 0;
    // a. ce qui a changé sur le téléphone depuis la dernière synchro
    for (const ev of G) {
      const id = ev.extendedProperties?.private?.pgId; const changed = Date.parse(ev.updated || "") > since + 1500;
      if (!id) { // créé dans l'agenda : il devient un événement Pony Gest
        if (ev.status === "cancelled" || ev.recurringEventId) continue; const nid = "ce:g" + ev.id;
        await g(at, "PATCH", "/calendars/" + encodeURIComponent(cal) + "/events/" + encodeURIComponent(ev.id), { extendedProperties: { private: { pgId: nid } } });
        changes.push({ id: nid, isNew: true, title: ev.summary || "Événement", start: startOf(ev), notes: ev.description || "" }); phoneTouched.add(nid); continue; }
      if (!since || !changed) continue;
      if (ev.status === "cancelled") { if (app.has(id)) { changes.push({ id, deleted: true }); phoneTouched.add(id); } continue; }
      const a = app.get(id); const s = startOf(ev);
      if (a && (s !== String(a.start) || (ev.summary || "") !== String(a.title || ""))) { changes.push({ id, start: s, title: ev.summary || "" }); phoneTouched.add(id); }
    }
    // b. ce que l'appli envoie
    for (const e of events) {
      const id = String(e.id); if (phoneTouched.has(id)) continue; const ev = byPg.get(id); const want = body(e);
      if (!ev || ev.status === "cancelled") { if (ev && since && Date.parse(ev.updated || "") > since + 1500) continue;
        if (ev) await g(at, "PUT", "/calendars/" + encodeURIComponent(cal) + "/events/" + encodeURIComponent(ev.id), { ...want, status: "confirmed" });
        else await g(at, "POST", "/calendars/" + encodeURIComponent(cal) + "/events", want); ins++; continue; }
      if (startOf(ev) !== String(e.start) || (ev.summary || "") !== want.summary || (ev.description || "") !== want.description) {
        await g(at, "PATCH", "/calendars/" + encodeURIComponent(cal) + "/events/" + encodeURIComponent(ev.id), { summary: want.summary, description: want.description, start: want.start, end: want.end }); upd++; }
    }
    // c. supprimé dans l'appli → supprimé de l'agenda
    for (const [id, ev] of byPg) {
      if (ev.status === "cancelled" || app.has(id) || phoneTouched.has(id)) continue;
      if (b.full !== true) continue; // seulement quand l'appli envoie la liste complète
      await g(at, "DELETE", "/calendars/" + encodeURIComponent(cal) + "/events/" + encodeURIComponent(ev.id)); del++; }
    await db.from("gcal_links").update({ calendar_id: cal, last_sync: syncStart, updated_at: syncStart }).eq("user_id", user.id);
    return json({ ok: true, changes, counts: { ajoutes: ins, modifies: upd, supprimes: del, du_telephone: changes.length }, last_sync: syncStart });
  } catch (e: any) { return json({ ok: false, error: "Google : " + (e?.message || "erreur") }, 502); }
});
