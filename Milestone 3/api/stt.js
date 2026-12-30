import { config, db } from "hatchable";

export const access = "public";
export const methods = ["POST"];

export default async function (req, res) {
  try {
    const b = req.body || {}, audio = String(b.audio || "");
    if (!audio || audio.length > 1500000) return res.status(400).json({ error: "No audio" });
    let key = null;
    try { key = await config.get("GEMINI_API_KEY"); } catch (e) { key = null; }
    if (!key) return res.status(503).json({ error: "Not set up" });
    await db.query("CREATE TABLE IF NOT EXISTS stt_log (ts BIGINT NOT NULL)");
    if ((await db.query("SELECT count(*)::int AS n FROM stt_log WHERE ts > $1", [Date.now() - 3600e3])).rows[0].n >= 200) return res.status(429).json({ error: "Limit reached" });
    await db.query("INSERT INTO stt_log (ts) VALUES ($1)", [Date.now()]);
    const type = /^audio\/(webm|mp4|ogg|mpeg|wav)/.test(b.type || "") ? b.type.split(";")[0] : "audio/webm";
    const ask = "Transcribe this caller at a dental clinic word for word. They speak English, Urdu (always write Urdu words in Urdu Arabic script, for example کل, never in Roman letters or Hindi; keep English words and digits in Latin) or a mix" + (b.lang === "ur" ? "; this call is in Urdu" : "") + ". Reply with the transcript only. If there is no speech, reply with nothing.";
    let r;
    for (const m of ["gemini-flash-lite-latest", "gemini-flash-latest", "gemini-flash-lite-latest"]) {
      r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + m + ":generateContent", {
        method: "POST",
        headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: ask }, { inlineData: { mimeType: type, data: audio } }] }] })
      });
      if (r.ok || (r.status < 500 && r.status !== 429 && r.status !== 404)) break;
      console.log("stt retry", m, r.status);
    }
    if (!r.ok) { console.log("stt", r.status, (await r.text()).slice(0, 300)); return res.status(502).json({ error: "Speech provider error " + r.status }); }
    const parts = (await r.json()).candidates?.[0]?.content?.parts || [];
    let text = parts.filter(p => p.text && !p.thought).map(p => p.text).join("").trim();
    if (/[\u0900-\u097F]/.test(text)) {
      const c = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent", {
        method: "POST",
        headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: "Rewrite this in Urdu Arabic script (Pakistani Urdu). Reply with the rewritten text only:\n" + text }] }] })
      });
      if (c.ok) text = ((await c.json()).candidates?.[0]?.content?.parts || []).filter(p => p.text && !p.thought).map(p => p.text).join("").trim() || text;
    }
    return res.json({ text });
  } catch (e) { console.log("stt failed", e.message); return res.status(500).json({ error: "Server error" }); }
}
