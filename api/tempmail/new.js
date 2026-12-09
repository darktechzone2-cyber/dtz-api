const { send, fail, dtzChat } = require("../_lib");
module.exports = async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 200, "ok");
  try {
    const r = await fetch("https://temp-mail-ten-self.vercel.app/mailbox", { method: "POST" });
    const j = await r.json();
    if (!j.email) return fail(res, 502, "Temp mail upstream failed");
    send(res, 200, { email: j.email, token: j.token, note: "Save the token. Check inbox: /api/tempmail/inbox?token=YOUR_TOKEN" });
  } catch (e) { fail(res, 502, "Upstream error: " + e.message); }
};
