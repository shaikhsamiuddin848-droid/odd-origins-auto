# Odd Origins: channel rules

**LENGTH (user, 2026-12-31, stronger than every other length in this file): each video is UNDER 12 minutes; aim for 9–11 minutes.** One strong story, no filler; a fresh question or reveal every 1–2 minutes.

Faceless nature-and-evolution channel, set up 2026-12-11 as the second "Deep Time-style" channel (same format and the same semi-automatic pipeline, `projects/odd-origins-auto/`). Read `profile.json` first.

## Lane
- **Odd Origins = the strangest LIVING animals and how life works**: deep-ocean creatures, bodies that shouldn't work, animals that barely age, minds without brains, migrations, and how evolution built each of them.
- **Not here:** extinct animals and Earth's deep past (Deep Time), strange real places today (Strange Earth), survival stories of people (Last Light). Extinct ancestors appear only as part of a living animal's lineage. Check `channels/deep-time/topics.md` and `channels/strange-earth/topics.md` before starting a topic.

## Format (fixed)
- **Voiceover only.** No AI avatar, presenter, talking head or split-screen host.
- **25–35 min**, script **3,000–5,000 words** (aim ~4,000). Never pad: if the story runs out, add a second animal or discovery thread.
- 1920×1080, calm warm narrator (ai33 **Alec**, see profile), slow premium pace, a cut every **5–7 s**.
- One video a week at most; quality over quantity.

## Script structure
1. **Cold open (0:00–0:30)**: drop straight into the animal's world + one "impossible" true fact + the question. No "Welcome to Odd Origins", no "in this video".
2. **Meet the animal**: where, how big, how deep, how it lives (second person allowed: "If you dropped to 3,000 feet off Monterey…").
3. **How it works**: the body, senses, chemistry, step by step, with simple comparisons.
4. **How evolution built it**: ancestors, its branch of the tree of life, the pressure that shaped it.
5. **How we found out**: first sighting → the people / expedition / lab → footage, genome or experiment → the paper. Real scientists are named and quoted only from their papers/interviews; they are never AI-drawn.
6. **What it means today**: what threatens it, or what medicine/engineering learned from it. End on a quiet, memorable line, then at most one short subscribe line.
- 5–8 chapters, each with a PLATE card. A fresh question or reveal every 2–3 min.
- **Every claim true and sourced** (paper, agency, aquarium, museum). Numbers checked twice. Bust popular myths only with sources ("mantis shrimp see more colours" is false; say so). "Scientists think / the evidence suggests" where it isn't settled.
- AI text via OmniRoute (`npm run llm`) is a draft only; Claude checks every fact and every line against these rules.

## Titles
- Honest curiosity, short (≤ ~60 chars). Formats:
  - "Why the Axolotl Refuses to Grow Up"
  - "The Animal That Can Reverse Its Own Aging"
  - "How Tardigrades Survive Everything"
  - "The Fish With a See-Through Head"
- **Never**: SHOCKING, BREAKING, UNREAL, "terrifying", "scientists are scared", all caps, emoji, claims the video doesn't prove ("immortal" only with the caveat in the video).

## Thumbnails
- One big striking animal image (a real photo whenever possible), lit out of a dark ink background.
- **2–4 words** in **Fraunces** bold, pearl white with one word in biolume cyan; optional tiny JetBrains Mono Latin-name or depth tag.
- No arrows, red circles, news bars, logos, shocked faces, real people. Make 3 options; the user picks (YouTube Test & Compare).

## Visuals
- **At least 40% real material**: the animal itself, its habitat, specimens, ROV/ship/lab material, maps (`npm run archive`, NOAA and other agency libraries; credits in `projects/odd-origins/<video>/footage/credits.json`). Living animals are photographable, so use real photos first.
- **AI renders** (`npm run kaggle`) only for what no camera has filmed well: extinct ancestors, inside-the-body cut-aways, microscopic scale, unfilmed behaviour in the deep. Photoreal, nature-documentary framing. Tag **AI RECONSTRUCTION** when a render could pass for a photo. Never an AI picture of the animal passed off as a real sighting.
- **Never AI-generate real people** (scientists, divers, any named person); people only as anonymous silhouettes / from behind.
- Never a photo or clip of a different species posing as the one named. Stock only when it is the same species.
- No fake news bars, LIVE tags, or broadcaster/agency logos over footage.
- Vary shot types: real photo, render, specimen label, scale/depth strip, big number, timeline, quote; never two of the same in a row for long.

## Look (must stay distinct, see `channels/STYLES.md`)
- Colours: ink (#0a0e14), deep (#111823), tide blue (#2f5d73), pearl white, **biolume cyan** (#63e6e2) accent, specimen amber (#f3b34c) for labels/second highlight, coral (#ff7a59) only for danger/threat.
- Fonts: Fraunces (titles, italic for Latin names), Manrope (text), JetBrains Mono (numbers, data, depth).
- Signature graphics: **specimen label**, **scale/depth strip** with glowing marker, **PLATE I** chapter cards in a hairline frame, cyan count-ups, drifting plankton dots. Kit: `graphics/assets/odd-origins/oo.js`.
- Never reuse another channel's cards: no Deep Time LAYER cards/era strip look, no DOC cards, no Strange Earth pin tags/parchment, no Last Light CHAPTER cards, no Impact Desk paper.

## Audio
- Voice: ai33 Alec (`elevenlabs_Ovio1nb5Thj5cZeW3MPS`), speed 0.95. Check credits before voicing a 4,000-word script.
- Music: own set in `music/odd-origins/` (calm wonder / ambient / low tension), −20 dB under voice, switch per chapter with 4 s crossfades. Licensed only (Kevin MacLeod CC BY with credit, or Epidemic Sound).
- Light SFX only (water, deep hum, wind, forest) under renders; no whooshes on every cut.
- Final loudness −14 LUFS; captions `.srt` delivered with the video.

## Publishing
- Description: 2-line hook (no clickbait), chapters, **sources** (papers with year, agencies, aquariums/museums), photo/footage credits (pinned comment if long), music credit, AI disclosure line + footer from profile.json. Under 5,000 characters.
- Tick YouTube's "altered or synthetic content" box when AI renders are realistic.
