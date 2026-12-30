export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const key = process.env.FAL_KEY;
  if (!key) return res.status(503).json({ error: "Music generation is not configured yet. Add FAL_KEY in Vercel Project Settings → Environment Variables, then redeploy." });
  try {
    const { poetry, genre="Jazz", style="", voice="Deep male", language="Auto-detect", mood="Melancholic", tempo="Slow" } = req.body || {};
    if (typeof poetry !== "string" || !poetry.trim()) return res.status(400).json({ error: "Please provide your lyrics." });
    if (poetry.length > 3500) return res.status(400).json({ error: "Lyrics must be 3,500 characters or fewer." });
    const instrumental = voice === "Instrumental only";
    const cleanStyle = typeof style === "string" ? style.trim().slice(0, 1800) : "";
    const prompt = `Original ${genre} song. ${cleanStyle ? `Detailed style direction: ${cleanStyle}. ` : ""}${mood} mood, ${voice} vocal, ${language} language, ${tempo} tempo. Create a complete, polished song with a memorable original melody and genre-appropriate instruments. Clear expressive diction; preserve the supplied lyrics exactly without adding, translating, or paraphrasing words. Use tasteful instrumental introduction, musical interludes and outro. Do not imitate any named artist or existing recording.`;
    const payload = {
      prompt,
      lyrics: instrumental ? "" : poetry.trim(),
      is_instrumental: instrumental,
      lyrics_optimizer: false,
      enable_safety_checker: true,
      audio_setting: { format: "mp3", sample_rate: 44100, bitrate: 256000 }
    };
    const response = await fetch("https://queue.fal.run/fal-ai/minimax-music/v2.6", {
      method: "POST",
      headers: { "Authorization": `Key ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data.detail || data.message || "Music provider rejected the request." });
    return res.status(202).json({ request_id: data.request_id, status: data.status || "IN_QUEUE" });
  } catch (error) {
    return res.status(500).json({ error: "Unable to start music generation. Please try again." });
  }
}