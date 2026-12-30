export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  const key = process.env.FAL_KEY;
  if (!key) return res.status(503).json({ error: "Music generation is not configured. Add FAL_KEY in Vercel and redeploy." });
  const id = String(req.query.request_id || "");
  if (!/^[a-zA-Z0-9_-]{8,160}$/.test(id)) return res.status(400).json({ error: "Invalid request ID." });
  const base = "https://queue.fal.run/fal-ai/minimax-music/v2.6/requests/" + encodeURIComponent(id);
  try {
    const statusResponse = await fetch(base + "/status", { headers: { "Authorization": `Key ${key}` } });
    const statusData = await statusResponse.json();
    if (!statusResponse.ok) return res.status(statusResponse.status).json({ error: "Unable to retrieve music generation status." });
    if (statusData.status !== "COMPLETED") return res.status(200).json({ status: statusData.status || "IN_PROGRESS" });
    const resultResponse = await fetch(base, { headers: { "Authorization": `Key ${key}` } });
    const resultData = await resultResponse.json();
    if (!resultResponse.ok || !resultData.audio?.url) return res.status(502).json({ error: "The provider completed the job but did not return an audio file." });
    return res.status(200).json({ status: "COMPLETED", audio_url: resultData.audio.url });
  } catch (error) {
    return res.status(500).json({ error: "Unable to check generation status." });
  }
}