const { send, fail, dtzChat } = require("../_lib");
module.exports = async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 200, "ok");
  try {
    const r = await fetch("https://api.thecatapi.com/v1/images/search");
    const j = await r.json();
    const c = Array.isArray(j) && j[0];
    if (!c) return fail(res, 502, "Cat upstream failed");
    send(res, 200, { image: c.url, width: c.width, height: c.height });
  } catch (e) { fail(res, 502, "Upstream error: " + e.message); }
};
