const { send, fail, dtzChat } = require("../_lib");
module.exports = async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 200, "ok");
  try {
    const r = await fetch("https://dummyjson.com/quotes/random");
    const j = await r.json();
    send(res, 200, { quote: j.quote, author: j.author });
  } catch (e) { fail(res, 502, "Upstream error: " + e.message); }
};
