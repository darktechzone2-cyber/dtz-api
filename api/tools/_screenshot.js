const { send, fail, dtzChat } = require("../_lib");
module.exports = async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 200, "ok");
  try {
    const url = (req.query && req.query.url) || "";
    if (!/^https?:\/\//.test(url)) return fail(res, 400, "Parameter url is required (full https URL). Example: /api/tools/screenshot?url=https://example.com");
    const r = await fetch("https://api.microlink.io?url=" + encodeURIComponent(url) + "&screenshot=true&meta=false");
    const j = await r.json();
    const shot = j && j.data && j.data.screenshot && j.data.screenshot.url;
    if (!shot) return fail(res, 502, "Screenshot upstream failed");
    send(res, 200, { url, screenshot: shot });
  } catch (e) { fail(res, 502, "Upstream error: " + e.message); }
};
