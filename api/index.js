// DTZ API single catch-all router (Vercel Hobby: 1 function)
const { send, fail } = require("./_lib");
const routes = {
  "ai/chat": require("./ai/_chat"),
  "anime/search": require("./anime/_search"),
  "canvas/profile": require("./canvas/_profile"),
  "canvas/quote": require("./canvas/_quote"),
  "canvas/welcome": require("./canvas/_welcome"),
  "d/spotify": require("./d/_spotify"),
  "d/tiktok": require("./d/_tiktok"),
  "d/twitter": require("./d/_twitter"),
  "games/trivia": require("./games/_trivia"),
  "health": require("./_health"),
  "info/country": require("./info/_country"),
  "info/currency": require("./info/_currency"),
  "info/ip": require("./info/_ip"),
  "info/prayer": require("./info/_prayer"),
  "info/weather": require("./info/_weather"),
  "maker/textpro": require("./maker/_textpro"),
  "news/latest": require("./news/_latest"),
  "random/cat": require("./random/_cat"),
  "random/fact": require("./random/_fact"),
  "random/joke": require("./random/_joke"),
  "random/quote": require("./random/_quote"),
  "random/quran": require("./random/_quran"),
  "search/youtube": require("./search/_youtube"),
  "stalk/github": require("./stalk/_github"),
  "stalk/roblox": require("./stalk/_roblox"),
  "tempmail/inbox": require("./tempmail/_inbox"),
  "tempmail/new": require("./tempmail/_new"),
  "tools/screenshot": require("./tools/_screenshot"),
  "tools/translate": require("./tools/_translate"),
};
module.exports = async (req, res) => {
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(204).send("");
  }
  let parts = req.query && (req.query.__path ? String(req.query.__path).split("/").filter(Boolean) : req.query.path);
  if (!Array.isArray(parts)) {
    const u = new URL(req.url, "http://x");
    parts = u.pathname.replace(/^\/api\//, "").split("/").filter(Boolean);
    req.query = Object.assign({}, req.query, Object.fromEntries(u.searchParams));
  }
  const key = parts.join("/");
  const handler = routes[key];
  if (!handler) return fail(res, 404, "Endpoint not found: /api/" + key);
  try { return await handler(req, res); }
  catch (e) { return fail(res, 500, String(e && e.message || e)); }
};
