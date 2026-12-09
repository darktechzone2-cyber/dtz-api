const { send, fail, dtzChat } = require("../_lib");
module.exports = async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 200, "ok");
  try {
    const q = (req.query && req.query.q) || "";
    if (!q) return fail(res, 400, "Parameter q is required. Example: /api/ai/chat?q=hello");
    const answer = await dtzChat(q);
    if (!answer) return fail(res, 502, "AI upstream returned an empty answer");
    send(res, 200, answer);
  } catch (e) { fail(res, 502, "Upstream error: " + e.message); }
};
