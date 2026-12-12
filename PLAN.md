# Odd Origins Auto: plan

Semi-automatic production for **Odd Origins** (@OddOriginsDocs, `channels/odd-origins`). You pick a topic on the dashboard and
approve twice (script, draft); everything else runs in the cloud or is done by Claude. Same quality bar as Deep Time video #1
(Megalodon, 2026-12-10): 25–35 min, ai33 Alec, real material ≥ 40%, AI renders only for what no camera has
filmed, never an AI real person, every fact sourced, description < 5,000 characters with the full credits as pinned comments.

Copied from projects/deep-time-auto (2026-12-11) and kept fully separate from Deep Time Auto and Strange Earth Auto: own folder, own GitHub repo, own Worker (`odd-origins-studio`), own env names
(`OO_*`), own release tags (`oo-<slug>`). Nothing in `projects/strange-earth-auto/` is used or changed.

## The pipeline (one video)

| # | Stage | Who | Output |
|---|---|---|---|
| 1 | Research | cloud | Wikipedia articles + the open papers / agencies / museum pages they cite (must be on-topic) → `research/*.txt|md`, `sources.json` |
| 2 | Script draft | cloud, free LLM (optional) | `research/draft.md` (never voiced as is). Skipped without a free-LLM key |
| 3 | **Script + fact check** | **Claude** | 16–22 scenes, 3,600–4,600 words, chapters, photo searches, 25–45 AI render prompts, sources, `factcheck.md`. `packet.mjs` rejects answers that break the rules (length, banned words, hype titles, AI prompts naming a real person or showing faces) |
| 4 | **Approve script** | **you** | dashboard. Request changes → back to gate 1 with your note |
| 5 | Voice | cloud | ai33 Alec (speed 0.95) → `vo/sNN.mp3/.srt`, `vo/plan.json` · ~1.25 credits/char ≈ 30k credits for 4,000 words |
| 6 | Real photos | cloud | Wikimedia Commons per scene, CC/PD only, curl, 1280 px, throttle-aware (≤ 80 min, resumable) → `footage/cNNN-*.jpg`, `credits.json`, `index.json` |
| 7 | AI renders | cloud (Kaggle, free) | FLUX stills → `footage/ai/*.png` as aNN + numbered contact sheets of everything. Skipped without Kaggle secrets |
| 8 | **Scene plan** | **Claude** | `edit.json`: picture per sentence, numbers, specimen labels, scale/depth strips, timelines, quotes, music, 3 thumbs. Rejected if real < 40% |
| 9 | Draft render | cloud | scenes (Odd Origins kit `oo.js`), draft mix, frame sheets, 720p preview on the dashboard |
| 10 | **Approve draft** | **you** | dashboard. Request changes → back to gate 2 |
| 11 | Final render | cloud | one GitHub job per scene (render.yml), CRF 17 |
| 12 | Mix | cloud | -14 LUFS, captions, music −20 dB under Alec, no watermark |
| 13 | Description + thumbnails | cloud | `<slug>.description.txt` (< 5,000), `<slug>.credits-comment-N.txt`, `<slug>.thumb-1..3.jpg` |

Your work per video: pick a topic, 2 approvals (+ the two Claude gates in free claude.ai if no Claude Code), upload + "Mark as uploaded".

## Files
```
projects/odd-origins-auto/
  studio.mjs        runner (next / run / approve / status) + local dashboard (serve, port 8789)
  packet.mjs        the two Claude gates: build the prompt, check + apply the answer
  build-scenes.mjs  edit.json → graphics/compositions/<slug>/scene-NN.html (Odd Origins look via oo.js, generic)
  cloud.mjs         GitHub: job (one video in Actions), render/wait/preview, pull, engine, sync
  stages/           research, script, voice, photos, renders, plan (rough fallback), draft, delivery, mix, music-bed, finish
  queue.json        the topic queue (200 topics from channels/odd-origins/topics.md)
  dashboard/        the page (same page locally and online)
  worker/           Cloudflare Worker odd-origins-studio (password, reads state/, writes state/inbox.json, starts pipeline.yml)
  .github/workflows pipeline.yml (whole video, PC off) · render.yml (final render, matrix per scene)
  engine/           copy of what the cloud needs (scripts, kits, profile, rules, music) — refresh: node cloud.mjs engine
  state/            small files the dashboard reads (queue, per-video auto.json, script, packets, thumbs, description)
```
Project files of a cloud video live in the release `oo-<slug>/project.tgz` (not on the PC). `node cloud.mjs pull <slug>` restores them.

## Setup (done once, needs the user's OK; see the session that built it)
1. GitHub repo `odd-origins-auto` (public = unlimited free Actions minutes; only code, state and free-licence photos in it).
2. Fine-grained token for ONLY that repo (Contents, Actions, Workflows: read/write) → `projects/odd-origins-auto/.env` as `OO_GH_TOKEN`.
3. `cloud/config.json` "repo" + `worker/wrangler.toml` REPO = `<owner>/odd-origins-auto`; `git init` here, push.
4. Worker: `wrangler deploy` in `worker/`, secrets `GH_TOKEN` (the same token) and `DASH_PASSWORD` (also in `.env`).
5. Repo secrets the user adds (Settings → Secrets and variables → Actions): `AI33_API_KEY` (voice; needed from stage 5), Until it exists, the PC does the voice: `node cloud.mjs pc-voice <slug>` (or `sync`) uses the root .env key, uploads, and restarts the cloud run; the PC must be on for that step.
   optional `KAGGLE_USERNAME` + `KAGGLE_KEY` (AI renders), optional `GEMINI_API_KEY` / `GROQ_API_KEY` (free draft).

## Commands
```
node projects/odd-origins-auto/studio.mjs serve                 # local dashboard http://localhost:8789
node projects/odd-origins-auto/studio.mjs status [slug]
node projects/odd-origins-auto/packet.mjs build|apply <slug> factcheck|plan [answer.txt]
node projects/odd-origins-auto/build-scenes.mjs <slug>
node projects/odd-origins-auto/cloud.mjs pull <slug> | runs | engine
```

## Limits (v1)
- No real video clips yet (NOAA / Commons animal clips can be added by hand); photos + renders + graphics only. Claude can add clips by hand.
- Kit oo.js has: specimen label, scale/depth strip, timeline, numbers, quotes, PLATE chapter cards, title, end card. No cut-away diagrams yet (use AI renders).
- AI renders need Kaggle secrets; without them the plan gate has only real photos (still fine for most topics, real ≥ 40% is easy).
- Free claude.ai: the gate-1 packet is large (~150k characters of sources); if it is too long for the free plan, Claude Code does it.
