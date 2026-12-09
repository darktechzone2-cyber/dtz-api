const { send, fail, dtzChat } = require("../_lib");
module.exports = async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 200, "ok");
  try {
    const token = (req.query && req.query.token) || "";
    if (!token) return fail(res, 400, "Parameter token is required (from /api/tempmail/new)");
    const r = await fetch("https://temp-mail-ten-self.vercel.app/messages?token=" + encodeURIComponent(token));
    const j = await r.json();
    const msgs = (j.messages || []).map(x => ({ id: x.id, from: x.from, subject: x.subject, received_at: x.received_at }));
    send(res, 200, { count: msgs.length, messages: msgs });
  } catch (e) { fail(res, 502, "Upstream error: " + e.message); }
};
