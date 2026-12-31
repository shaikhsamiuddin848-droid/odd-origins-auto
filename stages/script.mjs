// Stage "script": free-LLM FIRST DRAFT only (outline + one call per scene) → research/draft.md + research/draft-outline.json.
// It is never voiced as is: the Claude gate (packet.mjs factcheck) rewrites it from the raw sources in the channel's format
// and only then are script.md / voiceover-ai.txt / publish.json written. Without a free LLM this stage is skipped.
import { writeFileSync, readFileSync } from "node:fs";
import path from "node:path";
import { dirOf, topicOf, ask, logTo, writeJson, llmAvailable, words } from "../lib.mjs";

const RULES = `Channel: ODD ORIGINS (@OddOriginsDocs), faceless voiceover documentaries about the strangest living animals and the evolution that built them. US audience, American spelling, miles/feet/°F first with metric after, "million years ago" spelled out; common name first, Latin name once.
Voice: calm, warm nature-documentary narrator; second person allowed ("If you dropped to 3,000 feet off Monterey..."). Short spoken sentences. No lists, headings, emojis or stage directions inside the narration.
Every claim must come from the research facts (never invent numbers, names, dates or quotes); "scientists think" / "the evidence suggests" where it is not settled; give both sides of a debate.
Never: "Welcome to Odd Origins", "in this video", "smash that like button", hype words (insane, mind-blowing, terrifying), NASA CONFIRMED / SHOCKING / BREAKING.
Structure: cold open (the animal's world + one impossible true fact + the question, first 30 s) → meet the animal → how it works (body, senses, chemistry) → how it evolved (ancestors, the branch of the tree of life) → how we found out (first sighting → people/expedition/lab → footage/genome/experiment → the paper) → what it means for us / what threatens it today → a quiet memorable last line. A fresh question or reveal every 1–2 minutes.`;

const jsonOf = (t) => { const m = t.match(/\{[\s\S]*\}/); if (!m) throw new Error("no JSON in answer"); return JSON.parse(m[0]); };

export default async function script(slug) {
  const t = topicOf(slug), dir = dirOf(slug), log = logTo(slug, "script");
  if (!llmAvailable()) { log("no free LLM here: Claude writes the script from the sources (dashboard → free-Claude packet)"); return { byClaude: true }; }
  const facts = readFileSync(path.join(dir, "research/facts.md"), "utf8");
  const n = 11, target = 1500 /* every video under 12 minutes (user, 31 Dec 2026) */, perScene = Math.round(target / (n - 0.6));
  const outline = jsonOf(await ask(`${RULES}\n\nTOPIC: ${t.topic}\nANGLE: ${t.angle || "the discovery story first"}\n\nRESEARCH FACTS:\n${facts.slice(0, 32000)}\n\n---\nPlan a ${n}-scene, 9–11 minute documentary (~${target} words) following the structure. The last scene is short (~70 words). Group the scenes into 4–6 chapters.
Return ONLY JSON: {"title": "<under 60 chars, honest curiosity: Why the ___ ___ / The Animal That ___ / We Were Wrong About ___ / How the ___ Survives ___ / The ___ That Shouldn't Exist>", "hook": "<2 sentences>", "scenes": [{"n": 1, "title": "<3-5 words>", "chapter": "<chapter name if a new chapter starts here, else empty>", "beats": "<what this scene tells, in order>", "facts": ["<facts it uses, with [S#]>"]}]}`, { json: true, maxTokens: 9000 }));
  if (!outline.scenes || outline.scenes.length < n - 4) throw new Error(`outline has ${outline.scenes?.length} scenes`);
  outline.scenes = outline.scenes.filter((x) => x && x.title).slice(0, n).map((x, i) => ({ ...x, n: i + 1 }));
  writeJson(path.join(dir, "research/draft-outline.json"), outline);
  log(`✓ outline: "${outline.title}" · ${outline.scenes.length} scenes`);
  const factLines = facts.split("\n").filter((l) => /^\s*-\s*\[S\d+\]/.test(l));
  const relevant = (s) => { const w = new Set(`${s.title} ${s.beats} ${(s.facts || []).join(" ")}`.toLowerCase().match(/[a-z0-9]{4,}/g) || []);
    return factLines.map((l) => [l, (l.toLowerCase().match(/[a-z0-9]{4,}/g) || []).filter((x) => w.has(x)).length]).filter((x) => x[1] > 1).sort((a, b) => b[1] - a[1]).slice(0, 30).map((x) => x[0]).join("\n"); };
  const vo = [];
  for (const s of outline.scenes) {
    const want = s.n === outline.scenes.length ? 90 : perScene;
    let text = "";
    for (let k = 0; k < 3; k++) {
      text = (await ask(`${RULES}\n\nTOPIC: ${t.topic}\nTITLE: ${outline.title}\nOUTLINE: ${outline.scenes.map((x) => `${x.n}. ${x.title}`).join(" | ")}\n\nFACTS FOR THIS SCENE:\n${relevant(s)}\n\nPREVIOUS SCENE ENDED WITH: ${vo.length ? vo.at(-1).slice(-400) : "(this is the cold open)"}\n\n---\nWrite the narration for scene ${s.n} "${s.title}": ${s.beats}\nUse: ${(s.facts || []).join(" ; ")}\nLength ${want - 20}–${want + 25} words, ONE paragraph of spoken narration only. Output only the narration.`, { maxTokens: 1800 }))
        .replace(/^\s*(\*\*)?(Scene|Narration)[^\n]*\n/i, "").replace(/[*#_]/g, "").replace(/\s*\n+\s*/g, " ").trim();
      if (words(text) >= want * 0.75 && words(text) <= want * 1.5) break;
    }
    vo.push(text); log(`✓ scene ${s.n}: ${words(text)} words`);
  }
  const total = vo.reduce((a, v) => a + words(v), 0);
  writeFileSync(path.join(dir, "research/draft.md"), `# FREE-LLM DRAFT (not checked): ${outline.title}\n\n${outline.scenes.map((s, i) => `## Scene ${s.n}: ${s.title}${s.chapter ? ` [chapter: ${s.chapter}]` : ""}\n${vo[i]}\n`).join("\n")}`);
  log(`draft: ${total} words (~${(total / 155).toFixed(0)} min) → Claude rewrites + checks it next`);
  return { words: total, draft: true };
}
