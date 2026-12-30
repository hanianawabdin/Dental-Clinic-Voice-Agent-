import { config, storage, db } from "hatchable";

export const access = "public";
export const methods = ["POST"];

const MODELS = ["gemini-3.8-flash-lite-tts", "gemini-3.8-flash-tts"];

function wav(pcm, rate) {
  const out = new Uint8Array(44 + pcm.length), v = new DataView(out.buffer);
  const tag = (o, s) => [...s].forEach((c, i) => (out[o + i] = c.charCodeAt(0)));
  tag(0, "RIFF"); v.setUint32(4, 36 + pcm.length, true); tag(8, "WAVEfmt ");
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  tag(36, "data"); v.setUint32(40, pcm.length, true); out.set(pcm, 44);
  return out;
}

export default async function (req, res) {
  const text = String((req.body || {}).text || "").trim().slice(0, 500);
  if (!text) return res.status(400).json({ error: "No text" });
  let key = null;
  try { key = await config.get("GEMINI_API_KEY"); } catch (e) { key = null; }
  if (!key) return res.status(503).json({ error: "Voice service not set up" });
  const dig = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("gemini|" + text));
  const ck = "tts/" + [...new Uint8Array(dig)].map(x => x.toString(16).padStart(2, "0")).join("").slice(0, 40) + ".wav";
  try { const c = await storage.get(ck); if (c && c.buffer) { res.setHeader("Content-Type", "audio/wav"); return res.send(c.buffer); } } catch (e) { /* not cached */ }
  await db.query("CREATE TABLE IF NOT EXISTS tts_log (ts BIGINT NOT NULL)");
  if ((await db.query("SELECT count(*)::int AS n FROM tts_log WHERE ts > $1", [Date.now() - 3600e3])).rows[0].n >= 300) return res.status(429).json({ error: "Voice limit reached" });
  await db.query("INSERT INTO tts_log (ts) VALUES ($1)", [Date.now()]);
  let status = 0;
  for (const m of MODELS) {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + m + ":generateContent", {
      method: "POST",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text }] }], generationConfig: { responseModalities: ["AUDIO"], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } } } })
    });
    if (!r.ok) { status = r.status; console.log("tts", m, r.status, (await r.text()).slice(0, 300)); continue; }
    const part = (await r.json()).candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData;
    if (!part) { console.log("tts", m, "no audio"); continue; }
    const raw = Uint8Array.from(atob(part.data), c => c.charCodeAt(0));
    const buf = /wav/.test(part.mimeType) ? raw : wav(raw, +(/rate=(\d+)/.exec(part.mimeType) || [0, 24000])[1]);
    try { await storage.put(ck, buf, "audio/wav"); } catch (e) { /* cache is optional */ }
    res.setHeader("Content-Type", "audio/wav");
    return res.send(buf);
  }
  return res.status(502).json({ error: "Voice provider error " + status });
}
