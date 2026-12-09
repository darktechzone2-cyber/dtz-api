const { send, fail, dtzChat } = require("../_lib");
module.exports = async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 200, "ok");
  try {
    const q = (req.query && req.query.q) || "";
    if (!q) return fail(res, 400, "Parameter q is required. Example: /api/search/youtube?q=pakistan");
    const r = await fetch("https://www.youtube.com/results?search_query=" + encodeURIComponent(q), {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36", "Accept-Language": "en-US,en;q=0.9" },
    });
    const html = await r.text();
    const m = html.match(/var ytInitialData = (\{.*?\});<\/script>/s);
    if (!m) return fail(res, 502, "YouTube page parse failed");
    const data = JSON.parse(m[1]);
    const sections = data.contents?.twoColumnSearchResultsRenderer?.primaryContents?.sectionListRenderer?.contents || [];
    const results = [];
    for (const s of sections) {
      for (const item of (s.itemSectionRenderer?.contents || [])) {
        const v = item.videoRenderer;
        if (!v || !v.videoId) continue;
        results.push({
          id: v.videoId,
          title: v.title?.runs?.map(x => x.text).join("") || "",
          channel: v.ownerText?.runs?.[0]?.text || "",
          duration: v.lengthText?.simpleText || "",
          views: v.viewCountText?.simpleText || "",
          published: v.publishedTimeText?.simpleText || "",
          thumbnail: "https://i.ytimg.com/vi/" + v.videoId + "/hqdefault.jpg",
          url: "https://www.youtube.com/watch?v=" + v.videoId,
        });
        if (results.length >= 15) break;
      }
      if (results.length >= 15) break;
    }
    if (!results.length) return fail(res, 404, "No results found");
    send(res, 200, results);
  } catch (e) { fail(res, 502, "Upstream error: " + e.message); }
};
