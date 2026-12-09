# DTZ API — Free Public API by Dark Tech Zone

Phase 1 of Dark Tech Zone's own free API hub (like Siputzx, but ours).
**No API key. No signup. JSON responses. CORS open.**

Response format for every endpoint:

```json
{ "status": true, "creator": "Dark Tech Zone", "result": ... }
```

## Endpoints (Phase 1 — 10 endpoints, all tested live 2026-12-09)

| Endpoint | Description |
|---|---|
| `GET /api/health` | API status |
| `GET /api/ai/chat?q=hello` | Chat with Dark Tech Zone AI |
| `GET /api/tempmail/new` | Create free temp email (save the token) |
| `GET /api/tempmail/inbox?token=...` | Check temp mail inbox |
| `GET /api/search/youtube?q=pakistan` | YouTube video search |
| `GET /api/tools/translate?text=hello&to=ur` | Translate text (any language code) |
| `GET /api/tools/screenshot?url=https://example.com` | Website screenshot |
| `GET /api/info/country?name=pakistan` | Country information |
| `GET /api/random/quote` | Random quote |
| `GET /api/random/cat` | Random cat image |

Docs page: `/` (index.html) with Try-it links for every endpoint.

## Deploy steps (Hassnain Ali)

1. Create a new **public GitHub repo** named `dtz-api` (github.com → New repository).
2. Upload all files from this folder to the repo (keep the `api/` folder structure exactly).
3. Go to **vercel.com** → Add New Project → Import the `dtz-api` repo.
4. Framework preset: **Other**. No build command, no env variables needed. Click **Deploy**.
5. Your API will be live at `https://dtz-api-<something>.vercel.app` — open it, docs page shows, click any **Try it**.
6. Optional later: add a custom domain/subdomain in Vercel project settings.

No secrets in this code. The AI endpoint uses the public DTZ AI demo key already used by the DTZ web page.

## Notes / honest limits

- Translate uses MyMemory first (free daily quota per IP), falls back to DTZ AI automatically.
- Screenshot uses Microlink free tier (rate-limited per IP).
- YouTube search parses YouTube's public results page; if YouTube changes layout, this endpoint needs a fix.
- Country data from countries.dev (restcountries v3.1 was deprecated in Dec 2026).
- Vercel free tier: 100 GB bandwidth/month, function duration capped — fine for Phase 1 traffic.

## Roadmap

See `ROADMAP.md` for Phase 2+ categories (downloader, canvas/maker, games, public-profile, sticker, anime, news) and candidate free routes.
