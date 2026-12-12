/* Odd Origins kit: night-dive naturalist overlays for strange-animal / evolution documentaries.
   Used ONLY by the Odd Origins channel. Sits on top of the shot engine in ../explainer/kit.js (KIT.scene).
   Every function returns an HTML string for a KIT.scene item ({ html, x, y, w, at, anim, ... }) or a shot `over`.
   Same function names as the Deep Time kit on purpose (projects/odd-origins-auto/build-scenes.mjs calls them), own look.
   Fonts (load in the scene <head>): Fraunces (titles; italic for Latin names), Manrope (text), JetBrains Mono (numbers, data).
   Look: ink #0a0e14, deep #111823, tide #2f5d73, pearl #eef1ea, biolume cyan #63e6e2, specimen amber #f3b34c, coral #ff7a59 (danger only).
   Never Deep Time LAYER cards / strata, DOC cards, Strange Earth pin tags / parchment, Last Light CHAPTER cards, Impact Desk paper.

   OO.layer(n, title)          chapter card: "PLATE IV" (Mono) + Fraunces title in a hairline specimen-plate frame (item, full width at x 0)
   OO.page(o)                  ink page with soft tide glow + drifting plankton dots (shot.over) for numbers / diagrams
   OO.num(big, unit, o)        big JetBrains Mono count-up in biolume cyan (wrap digits in <span class="num">), pearl unit
   OO.note(text, o)            caption lower-left; "Common name · Latin name" → specimen label (Latin part italic)
   OO.label(common, latin, data) specimen label card: common name, italic Latin name, one Mono data line
   OO.era(label, pos, o)       scale / depth strip: gradient ribbon surface→abyss (or lineage), glowing marker at pos (0..1) → item at x 0
   OO.credit(text)             small photo credit (top-right)
   OO.recon(text)              "AI RECONSTRUCTION" tag
   OO.title(text, sub)         big Fraunces title, centred (title / end cards)
   OO.timeline(items, o)       horizontal timeline: [[year, text], ...], o.hi (item, 1500 wide)
   OO.frame(img, cap, o)       framed specimen print (pearl mat, amber caption) for small / old images
   OO.mark(o)                  channel mark: nautilus-spiral eye in a hairline ring + ODD ORIGINS wordmark ({size,text:false,fill})
   OO.gradeCSS(id)             CSS for the scene root: ink-blue blacks + soft vignette
*/
(function () {
  const C = { ink: "#0a0e14", deep: "#111823", deep2: "#17212e", tide: "#2f5d73", pearl: "#eef1ea", pearl2: "#9aa7b3", bio: "#63e6e2", amber: "#f3b34c", coral: "#ff7a59" };
  const FR = "font-family:'Fraunces',Georgia,serif;", MN = "font-family:'Manrope',Arial,sans-serif;", JM = "font-family:'JetBrains Mono',monospace;";
  const OO = { C };
  let uidN = 0; const uid = (p) => p + "_" + (++uidN);
  const full = (svg) => `<svg style="position:absolute;inset:0" width="1920" height="1080" viewBox="0 0 1920 1080">${svg}</svg>`;
  const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  const glow = (c, r = 18) => `0 0 ${r}px ${c}`;

  OO.layer = (n, title, o = {}) => `<div style="width:1920px;display:flex;justify-content:center">
    <div style="position:relative;padding:54px 110px 50px;border:1px solid rgba(238,241,234,.35);text-align:center;background:radial-gradient(ellipse at center,rgba(17,24,35,.85),rgba(10,14,20,.55))">
      <div style="position:absolute;inset:10px;border:1px solid rgba(99,230,226,.25)"></div>
      <div style="${JM}font-size:28px;letter-spacing:.5em;padding-left:.5em;color:${C.bio};text-shadow:${glow("rgba(99,230,226,.5)")}">PLATE ${ROMAN[n] || n}</div>
      <div style="${FR}font-weight:600;font-size:${o.size || 100}px;letter-spacing:.02em;color:${C.pearl};margin-top:16px;line-height:1.05;text-shadow:0 4px 30px rgba(0,0,0,.8)">${title}</div>
      <div style="width:90px;height:2px;margin:30px auto 0;background:${C.amber}"></div></div></div>`;

  OO.page = (o = {}) => { const g = uid("pg");
    let dots = ""; let sd = o.seed || 5; const rnd = () => ((sd = (sd * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 70; i++) { const r = 1 + rnd() * 2.6; dots += `<circle cx="${(rnd() * 1920).toFixed(0)}" cy="${(rnd() * 1080).toFixed(0)}" r="${r.toFixed(1)}" fill="${C.bio}" opacity="${(0.08 + rnd() * 0.3).toFixed(2)}"/>`; }
    return full(`<defs><radialGradient id="${g}" cx="50%" cy="35%" r="80%"><stop offset="0%" stop-color="#16324a"/><stop offset="55%" stop-color="${C.deep}"/><stop offset="100%" stop-color="${C.ink}"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#${g})"/>${dots}`);
  };

  OO.num = (big, unit, o = {}) => `<div style="text-align:${o.align || "center"}">
      <div style="${JM}font-weight:500;font-size:${o.size || 230}px;line-height:.95;color:${o.color || C.bio};letter-spacing:-.03em;text-shadow:0 0 70px rgba(99,230,226,.25);white-space:nowrap">${big}</div>
      ${unit ? `<div style="${FR}font-weight:600;font-size:${o.unit || 50}px;letter-spacing:.04em;color:${C.pearl};margin-top:18px;white-space:nowrap">${unit}</div>` : ""}
      ${o.note ? `<div style="${MN}font-size:30px;color:${C.pearl2};margin-top:14px">${o.note}</div>` : ""}</div>`;

  OO.label = (common, latin, data, o = {}) => `<div style="display:inline-block;position:relative;padding:16px 28px 16px 26px;background:rgba(10,14,20,.72);border:1px solid rgba(99,230,226,.55);box-shadow:0 0 24px rgba(99,230,226,.12)">
      <div style="position:absolute;left:-1px;top:-1px;width:16px;height:16px;border-left:3px solid ${C.amber};border-top:3px solid ${C.amber}"></div>
      <div style="${FR}font-weight:600;font-size:${o.size || 40}px;line-height:1.1;color:${C.pearl};white-space:nowrap">${common}</div>
      ${latin ? `<div style="${FR}font-style:italic;font-weight:500;font-size:${Math.round((o.size || 40) * .7)}px;color:${C.bio};margin-top:4px;white-space:nowrap">${latin}</div>` : ""}
      ${data ? `<div style="${JM}font-size:20px;letter-spacing:.16em;color:${C.amber};margin-top:10px;white-space:nowrap">${data}</div>` : ""}</div>`;

  OO.note = (text, o = {}) => {
    const parts = String(text).split(/\s+·\s+/);
    // "COMMON · Latin name · DATA": a second part with lower-case letters is treated as the Latin name
    if (parts.length >= 2 && /[a-z]/.test(parts[1]) && /^[A-Z][a-z]+ [a-z]+/.test(parts[1])) return OO.label(parts[0], parts[1], parts.slice(2).join(" · "), o);
    return `<div style="display:inline-block;${o.w ? `width:${o.w}px;` : "white-space:nowrap;"}border-left:3px solid ${o.color || C.bio};padding:6px 0 8px 22px;background:linear-gradient(90deg,rgba(10,14,20,.8),rgba(10,14,20,0))">
      <div style="${MN}font-weight:600;font-size:${o.size || 36}px;line-height:1.25;color:${C.pearl};letter-spacing:.01em;text-shadow:0 2px 10px rgba(0,0,0,.8)">${text}</div></div>`;
  };

  OO.era = (label, pos = 0.5, o = {}) => {
    const w = 1600, x0 = 160, mx = x0 + Math.max(0, Math.min(1, pos)) * w, g = uid("st");
    return `<div style="position:relative;width:1920px;height:130px">
      <svg style="position:absolute;left:${x0}px;top:62px" width="${w}" height="12"><defs><linearGradient id="${g}"><stop offset="0" stop-color="#7fd6e8"/><stop offset=".35" stop-color="${C.tide}"/><stop offset=".7" stop-color="#14263a"/><stop offset="1" stop-color="#05070b"/></linearGradient></defs><rect width="${w}" height="12" rx="6" fill="url(#${g})" stroke="rgba(238,241,234,.25)"/></svg>
      <div style="position:absolute;left:${x0}px;top:88px;${JM}font-size:20px;color:${C.pearl2};letter-spacing:.2em">${o.left || "SURFACE"}</div>
      <div style="position:absolute;right:${1920 - x0 - w}px;top:88px;${JM}font-size:20px;color:${C.pearl2};letter-spacing:.2em">${o.right || "ABYSS"}</div>
      <div class="oo-era-mark" style="position:absolute;left:${mx - 11}px;top:57px;width:22px;height:22px;border-radius:50%;background:${C.bio};box-shadow:0 0 22px ${C.bio},0 0 50px rgba(99,230,226,.6)"></div>
      <div style="position:absolute;left:${Math.min(Math.max(mx - 400, 40), 1080)}px;width:800px;top:0;text-align:center;${JM}font-weight:500;font-size:30px;letter-spacing:.18em;color:${C.bio};text-shadow:0 2px 10px #000">${label}</div></div>`;
  };

  OO.credit = (text) => `<div style="${JM}font-size:19px;color:${C.pearl};opacity:.7;text-shadow:0 1px 4px #000;white-space:nowrap;letter-spacing:.04em">${text}</div>`;
  OO.recon = (text) => `<div style="${JM}font-size:19px;letter-spacing:.2em;color:${C.amber};opacity:.9;border:1px solid rgba(243,179,76,.6);padding:4px 12px;white-space:nowrap;background:rgba(10,14,20,.4)">${text || "AI RECONSTRUCTION"}</div>`;

  OO.title = (text, sub, o = {}) => `<div style="width:1920px;text-align:center">
      <div style="${FR}font-weight:700;font-size:${o.size || 104}px;letter-spacing:.01em;color:${C.pearl};line-height:1.08;text-shadow:0 6px 40px rgba(0,0,0,.9)">${text}</div>
      ${sub ? `<div style="${JM}font-size:30px;letter-spacing:.34em;padding-left:.34em;color:${C.bio};margin-top:26px;text-shadow:${glow("rgba(99,230,226,.45)")}">${sub}</div>` : ""}</div>`;

  OO.timeline = (items, o = {}) => {
    const w = o.w || 1500, n = items.length, step = w / (n - 1 || 1);
    return `<div style="position:relative;width:${w}px;height:280px">
      <div style="position:absolute;left:0;right:0;top:113px;height:2px;background:linear-gradient(90deg,rgba(99,230,226,.2),${C.bio},rgba(99,230,226,.2))"></div>
      ${items.map(([l, txt], i) => `<div style="position:absolute;left:${i * step - 150}px;top:0;width:300px;text-align:center">
        <div style="${JM}font-weight:500;font-size:50px;line-height:1;color:${i === o.hi ? C.bio : C.pearl}">${l}</div>
        <div style="margin:${i === o.hi ? 30 : 34}px auto 0;width:${i === o.hi ? 26 : 16}px;height:${i === o.hi ? 26 : 16}px;border-radius:50%;background:${i === o.hi ? C.bio : C.pearl2};${i === o.hi ? `box-shadow:0 0 20px ${C.bio}` : ""}"></div>
        <div style="${MN}font-size:28px;line-height:1.25;color:${C.pearl2};margin-top:22px">${txt}</div></div>`).join("")}</div>`;
  };

  OO.frame = (img, cap, o = {}) => {
    const r = document.querySelector("[data-video]"), base = r ? `/assets/${r.dataset.video}/` : "/assets/";
    return `<div style="display:inline-block;background:${C.pearl};padding:14px 14px ${cap ? 8 : 14}px;box-shadow:0 20px 50px rgba(0,0,0,.75)">
      <img src="${base}${img}" style="display:block;width:${o.w || 560}px;${o.h ? `height:${o.h}px;object-fit:${o.fit || "cover"};` : ""}"/>
      ${cap ? `<div style="${JM}font-size:19px;color:#7a5410;margin-top:8px;text-align:center;letter-spacing:.06em">${cap}</div>` : ""}</div>`;
  };

  OO.mark = (o = {}) => { const s = o.size || 1;
    // nautilus spiral turning into an eye: log spiral + chamber lines, cyan glowing pupil, pearl hairline ring
    const K = 0.17, R0 = 4.2, T = 3.05 * Math.PI * 2, P = (r, t) => `${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
    const pts = []; for (let t = 0; t <= T; t += 0.05) pts.push(P(R0 * Math.exp(K * t), t));
    let ch = ""; for (let t = 2.6; t <= T; t += 0.55) { const [a, b] = [P(R0 * Math.exp(K * (t - 2 * Math.PI)), t), P(R0 * Math.exp(K * t), t)].map((v) => v.split(" "));
      ch += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${C.pearl}" stroke-width="2.2" opacity=".5"/>`; }
    const gid = uid("gl");
    return `<div style="display:inline-flex;flex-direction:column;align-items:center;gap:${24 * s}px">
      <svg width="${300 * s}" height="${300 * s}" viewBox="-150 -150 300 300"><defs><radialGradient id="${gid}"><stop offset="0" stop-color="${C.bio}" stop-opacity=".9"/><stop offset="1" stop-color="${C.bio}" stop-opacity="0"/></radialGradient></defs>
        <circle r="140" fill="${o.fill || "none"}" stroke="${C.pearl}" stroke-width="5"/><circle r="128" fill="none" stroke="${C.bio}" stroke-width="1.5" opacity=".45"/>
        <g transform="rotate(-20)">${ch}<path d="M${pts.join(" L")}" fill="none" stroke="${C.pearl}" stroke-width="6.5" stroke-linecap="round"/></g>
        <circle r="26" fill="url(#${gid})"/><circle r="9" fill="${C.bio}"/></svg>
      ${o.text === false ? "" : `<div style="${FR}font-weight:600;font-size:${74 * s}px;letter-spacing:.12em;padding-left:.12em;color:${C.pearl};white-space:nowrap">ODD ORIGINS</div>`}</div>`;
  };

  OO.gradeCSS = (id) => `#${id} .photo{filter:saturate(1.06) contrast(1.06) brightness(.97) hue-rotate(-2deg)}
    #${id} .vig{background:radial-gradient(ellipse at center,rgba(0,0,0,0) 56%,rgba(10,14,20,.5) 100%)}`;

  window.OO = OO;
})();
