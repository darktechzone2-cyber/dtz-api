const { send, fail, dtzChat } = require("../_lib");
module.exports = async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 200, "ok");
  try {
    const text = (req.query && req.query.text) || "";
    const to = ((req.query && req.query.to) || "ur").toLowerCase();
    const from = ((req.query && req.query.from) || "auto").toLowerCase();
    if (!text) return fail(res, 400, "Parameter text is required. Example: /api/tools/translate?text=hello&to=ur");
    // Primary: MyMemory (free, no key). Fallback: DTZ AI.
    let translated = "", engine = "mymemory";
    try {
      const pair = (from === "auto" ? "en" : from) + "|" + to;
      const r = await fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text) + "&langpair=" + encodeURIComponent(pair));
      const j = await r.json();
      const t = j && j.responseData && j.responseData.translatedText;
      if (t && !/MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID/.test(t)) translated = t;
    } catch (e) {}
    if (!translated) {
      engine = "dtz-ai";
      translated = await dtzChat("Translate the following text to language code \"" + to + "\". Reply with ONLY the translation, nothing else:\n\n" + text);
    }
    if (!translated) return fail(res, 502, "Translation failed on all engines");
    send(res, 200, { text, from, to, translated, engine });
  } catch (e) { fail(res, 502, "Upstream error: " + e.message); }
};
