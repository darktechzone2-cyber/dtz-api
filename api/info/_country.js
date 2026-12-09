const { send, fail, dtzChat } = require("../_lib");
module.exports = async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 200, "ok");
  try {
    const name = (req.query && req.query.name) || "";
    if (!name) return fail(res, 400, "Parameter name is required. Example: /api/info/country?name=pakistan");
    const r = await fetch("https://countries.dev/name/" + encodeURIComponent(name));
    if (!r.ok) return fail(res, 404, "Country not found");
    const arr = await r.json();
    const c = Array.isArray(arr) ? arr[0] : arr;
    if (!c) return fail(res, 404, "Country not found");
    send(res, 200, {
      name: c.name, capital: c.capital, region: c.region, subregion: c.subregion,
      population: c.population, area: c.area, flag: c.flag,
      flagImage: c.flags && c.flags.png,
      languages: (c.languages || []).map(l => l.name),
      currencies: (c.currencies || []).map(x => x.code + " - " + x.name),
      callingCodes: c.callingCodes, timezones: c.timezones, borders: c.borders,
    });
  } catch (e) { fail(res, 502, "Upstream error: " + e.message); }
};
