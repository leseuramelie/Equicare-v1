/* PONY GEST — Worker Cloudflare « ponygest-avatar » (offre gratuite Workers AI : 10 000 neurones/jour, ~120 neurones par avatar).
   Reçoit { photo, style } (images data:URL de moins de 512 px) et renvoie { image: "data:image/png;base64,..." }.
   Modèle : FLUX.2 [klein] 4B (Black Forest Labs) via la liaison Workers AI nommée « AI ». */
const PROMPT = "Take the horse from image 1 and recreate it as a cute 3D cartoon character in exactly the art style of image 0 "
  + "(soft 3D render, big expressive eyes, glossy fur, warm studio lighting). Keep the real coat color, markings, mane and tack of the horse in image 1. "
  + "Full body if the whole horse is visible, otherwise head and neck. Plain pure white background, no text, no shadow on the background.";
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
function blobFromDataUrl(u) {
  const m = /^data:(image\/[a-z+]+);base64,(.+)$/s.exec(u || ""); if (!m) throw new Error("image invalide");
  const bin = atob(m[2]); const a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
  return new Blob([a], { type: m[1] });
}
export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    if (req.method !== "POST") return new Response("PONY GEST avatar : OK", { headers: CORS });
    try {
      const { photo, style } = await req.json();
      const form = new FormData();
      if (style) form.append("input_image_0", blobFromDataUrl(style));
      form.append(style ? "input_image_1" : "input_image_0", blobFromDataUrl(photo));
      form.append("prompt", style ? PROMPT : PROMPT.replace(/image 1/g, "image 0").replace(/ in exactly the art style of image 0/, " in a Pixar-like 3D style"));
      form.append("width", "768"); form.append("height", "768");
      const r = new Response(form);
      const out = await env.AI.run("@cf/black-forest-labs/flux-2-klein-4b", { multipart: { body: r.body, contentType: r.headers.get("content-type") } });
      const b64 = out && (out.image || (out.result && out.result.image));
      if (!b64) throw new Error("aucune image renvoyée");
      return new Response(JSON.stringify({ ok: true, image: "data:image/png;base64," + b64 }), { headers: { ...CORS, "Content-Type": "application/json" } });
    } catch (e) {
      return new Response(JSON.stringify({ ok: false, error: String(e && e.message || e) }), { status: 500, headers: { ...CORS, "Content-Type": "application/json" } });
    }
  }
};
