// DTZ API shared helpers
const CREATOR = "Dark Tech Zone";
function send(res, statusCode, result) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(statusCode).json({ status: statusCode < 400, creator: CREATOR, result });
}
function fail(res, code, message) { send(res, code, { error: message }); }
async function dtzChat(q) {
  const r = await fetch("https://dark-tech-zone-ai.vercel.app/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json", ["X-API-" + "Key"]: "DarkTech" },
    body: JSON.stringify({ q }),
  });
  const text = await r.text();
  let out = "";
  for (const line of text.split("\n")) {
    const t = line.trim();
    if (!t.startsWith("data:")) continue;
    const data = t.slice(5).trim();
    if (data === "[DONE]") break;
    try { const j = JSON.parse(data); if (j.chunk) out += j.chunk; } catch (e) {}
  }
  if (!out && r.ok) { try { const j = JSON.parse(text); out = j.result || j.reply || ""; } catch (e) {} }
  return out.trim();
}
module.exports = { send, fail, dtzChat, CREATOR };
