# DTZ API Roadmap — Phase 2 and beyond

Goal: grow from 10 endpoints (Phase 1) toward a Siputzx-style hub (200+),
using only free, no-key routes. Rule: every endpoint must be verified live
before it is listed in docs. If an upstream dies, the endpoint returns an
honest error — never fake data.

## Phase 2 — Downloader + Search (highest demand)
- `/api/d/tiktok?url=` — tikwm.com free API (already proven in DTZ workflow; free limit exists, cache results)
- `/api/d/facebook?url=`, `/api/d/instagram?url=` — candidate: public snap/savefrom-style scrapers; must verify live, drop if none works
- `/api/d/twitter?url=` — candidate: vxtwitter / fxtwitter public API (api.vxtwitter.com)
- `/api/search/pinterest?q=` — Pinterest public search scrape
- `/api/search/spotify?q=` — Spotify embed/oEmbed + search scrape candidates
- `/api/search/image?q=` — Bing/DuckDuckGo image search scrape (i.duckduckgo.com token flow)

## Phase 3 — Canvas / Maker (image generation, server-side)
- Welcome/goodbye cards, profile cards, quote cards — generate with @vercel/og (Satori) or sharp; fully ours, no upstream
- `/api/maker/textpro?style=&text=` style text effects — CSS/SVG rendered via @vercel/og
- Brat generator, tweet card, Spotify card — same @vercel/og route

## Phase 4 — Games + Random
- Quiz/trivia: Open Trivia DB (opentdb.com, free no-key)
- Tebak-style guessing games data sets (self-hosted JSON in repo)
- `/api/random/waifu`, `/api/random/neko` — waifu.pics free API
- `/api/random/joke` — jokeapi.dev; `/api/random/fact` — uselessfacts API
- Quran random ayah: api.alquran.cloud (free, fits DTZ audience)

## Phase 5 — Public Profile (public info only, no private data)
- `/api/stalk/github?user=` — api.github.com (free, rate-limited)
- `/api/stalk/youtube?channel=` — YouTube page scrape (public stats)
- `/api/stalk/tiktok?user=` — TikTok public profile scrape (fragile, verify)
- `/api/stalk/roblox?user=` — Roblox public APIs (users.roblox.com)

## Phase 6 — Sticker / Anime / News
- Sticker search: combot / sticker.ly public search candidates (verify)
- Anime search: Jikan API (api.jikan.moe, free no-key, MyAnimeList data)
- News: GNews/RSS-based — parse public RSS feeds (BBC Urdu, Dawn, Geo) server-side; no key needed
- Weather: Open-Meteo (api.open-meteo.com, free no-key) — `/api/info/weather?city=`
- Prayer times: api.aladhan.com (free no-key) — strong fit for DTZ audience
- Currency: open.er-api.com free tier — `/api/info/currency?from=USD&to=PKR`
- IP info: ip-api.com free tier — `/api/info/ip?ip=`

## Infrastructure upgrades (when traffic grows)
- Custom domain (e.g. api.darktechzon.site) via Vercel
- Simple per-IP rate limit + response caching headers to protect free upstreams
- Status page section in docs (endpoint up/down from /api/health checks)
- Usage counter (Firestore, same as toolkit hub) shown on docs page
