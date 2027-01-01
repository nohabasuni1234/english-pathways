/* English Pathways — app logic. Content lives in content.js.
   Some ideas (local-only progress, hash routing, VOA practice clips) are adapted
   from EnglishMap by Sharief Abdelmonem (MIT License, see LICENSE-EnglishMap.txt). */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $("#app");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  /* ---------- saved progress (this browser only) ---------- */
  const KEY = "englishPathways.v1";
  const blank = () => ({ name: "", startZone: "", ticks: {}, milestones: {}, notes: {}, cando: {}, activity: [], kit: {} });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = blank(); }
  const save = () => { S.updated = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (window.EPSync) window.EPSync.push(S); };
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  function markActive() { const t = today(); if (!S.activity.includes(t)) { S.activity.push(t); save(); } }
  function streak() {
    const set = new Set(S.activity); let n = 0; const d = new Date();
    if (!set.has(today())) d.setDate(d.getDate() - 1); // streak still alive until tonight
    for (;;) { const k = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); if (set.has(k)) { n++; d.setDate(d.getDate() - 1); } else break; }
    return n;
  }
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600); }

  /* ---------- helpers about weeks ---------- */
  const zone = id => ZONES.find(z => z.id === id);
  const wkey = (z, w) => z + "-" + w;
  const allWeeks = () => ZONES.flatMap(z => z.weeks.map((w, i) => ({ z: z.id, n: i + 1, w })));
  function currentWeek() {
    const list = allWeeks(); const startIdx = Math.max(0, list.findIndex(x => x.z === (S.startZone || "B1")));
    for (let i = startIdx; i < list.length; i++) if (!S.milestones[wkey(list[i].z, list[i].n)]) return list[i];
    return list[list.length - 1];
  }
  const ticksOf = k => S.ticks[k] || [false, false, false, false, false, false, false];
  const zoneDone = id => zone(id).weeks.every((_, i) => S.milestones[wkey(id, i + 1)]);
  const weeksDone = () => Object.values(S.milestones).filter(Boolean).length;
  const tipOfDay = () => { const d = Math.floor(Date.now() / 86400000); return TIPS[d % TIPS.length]; };
  const zonePill = id => `<span class="pill ${id}">${id} · ${esc(zone(id).name)}</span>`;
  const tipBox = (t, label = "Tip from " + SITE.teacher.split(" ")[0]) => `<div class="tip"><div class="eyebrow">${esc(label)}</div><p>${esc(t)}</p></div>`;

  /* ---------- speech + recorder ---------- */
  function say(text, rate = 0.9) {
    if (!("speechSynthesis" in window)) { toast("Your browser can’t play voices. Try Chrome or Safari."); return; }
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = rate;
    const v = speechSynthesis.getVoices().find(v => /en[-_](US|GB)/i.test(v.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  function recorderUI(id) {
    return `<div class="row"><button class="rec" data-rec="${id}">● Record myself</button><button data-recplay="${id}" disabled>▶ Play my recording</button></div><audio id="mine-${id}" controls hidden></audio>`;
  }
  const recs = {};
  async function toggleRec(id, btn) {
    const r = recs[id];
    if (r && r.mr && r.mr.state === "recording") { r.mr.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast("Recording isn’t supported in this browser. Try Chrome."); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream); const chunks = [];
      mr.ondataavailable = e => chunks.push(e.data);
      mr.onstop = () => {
        stream.getTracks().forEach(t => t.stop());
        const url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || "audio/webm" }));
        recs[id].url = url; const a = $("#mine-" + id); if (a) { a.src = url; a.hidden = false; }
        const p = $(`[data-recplay="${id}"]`); if (p) p.disabled = false;
        btn.textContent = "● Record again"; btn.classList.remove("recording"); markActive();
      };
      recs[id] = { mr }; mr.start(); btn.textContent = "■ Stop recording"; btn.classList.add("recording");
    } catch (e) { toast("Please allow the microphone to record yourself."); }
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-rec]"); if (b) toggleRec(b.dataset.rec, b);
    const p = e.target.closest("[data-recplay]"); if (p) { const a = $("#mine-" + p.dataset.recplay); if (a) a.play(); }
    const s = e.target.closest("[data-say]"); if (s) say(s.dataset.say);
  });

  /* =================== PAGES =================== */
  const pages = {};

  pages.home = () => {
    const cw = currentWeek(), k = wkey(cw.z, cw.n), st = streak(), done = weeksDone();
    const hello = S.name ? `Welcome back, ${esc(S.name)}!` : "Welcome!";
    const tc = TEACHER_CORNER;
    return `
    <section class="hero">
      <span class="ring" style="width:340px;height:340px;right:-90px;top:-120px"></span><span class="ring" style="width:200px;height:200px;right:60px;bottom:-110px"></span>
      <div class="eyebrow">B1 · B2 · C1 · CEFR aligned</div>
      <h1>${esc(SITE.heroTitle)}</h1>
      <p>${esc(SITE.heroText)}</p>
      <div class="row">
        ${S.startZone ? `<a class="btn primary" href="#/week/${cw.z}/${cw.n}">Continue: ${cw.z} Week ${cw.n} →</a>` : `<a class="btn primary" href="#/start">Find my starting point →</a>`}
        <a class="btn" href="#/kit">Start today’s 30-minute kit</a>
      </div>
    </section>

    <div class="grid g4 section">
      <div class="card"><div class="stat">${st} 🔥<small>day streak</small></div></div>
      <div class="card"><div class="stat">${done}/24<small>weeks completed</small></div></div>
      <div class="card"><div class="stat">${S.startZone ? cw.z : "?"}<small>your current zone</small></div></div>
      <div class="card"><div class="stat">${ticksOf(k).filter(Boolean).length}/7<small>study days this week</small></div></div>
    </div>

    <div class="grid g2">
      <div>${tipBox(tipOfDay(), "Today’s tip from " + SITE.teacher.split(" ")[0])}</div>
      ${tc.show ? `<div class="card" style="border-left:5px solid var(--gold)"><div class="eyebrow" style="color:#b45309">Teacher corner · ${esc(tc.date)}</div><h3>${esc(tc.title)}</h3><p>${esc(tc.message)}</p></div>` : ""}
    </div>

    <div class="section"><div class="eyebrow">${hello}</div><h2>Your journey at a glance</h2><p class="muted">The whole road, B1 to C1. Study most days, 30–60 minutes. Your effort sets your speed.</p></div>
    <div class="grid g3">${ZONES.map(z => `
      <a class="card top-${z.id.toLowerCase()}" href="#/journey" style="text-decoration:none;color:inherit">
        ${zonePill(z.id)} <span class="muted small">8 weeks</span>
        <h3 style="margin-top:10px">${esc(z.title)}</h3>
        <ul class="clean">${z.outcomes.map(o => `<li>${esc(o)}</li>`).join("")}</ul>
        <div class="bar-track" style="margin-top:10px"><div class="bar-fill" style="width:${z.weeks.filter((_, i) => S.milestones[wkey(z.id, i + 1)]).length / 8 * 100}%"></div></div>
      </a>`).join("")}</div>

    <div class="section"><h2>The learning cycle that powers every week</h2></div>
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">${LEARNING_CYCLE.map((c, i) => `<div class="card"><div class="stat" style="color:var(--brand)">${i + 1}</div><h3 style="margin-top:8px">${esc(c[0])}</h3><p class="muted small">${esc(c[1])}</p></div>`).join("")}
      <div class="tip" style="display:flex;align-items:center"><p><b>Don’t wait to feel ready to speak. You become ready by speaking.</b></p></div></div>

    <div class="section"><h2>Practise right now</h2></div>
    <div class="grid g3">
      ${quick("#/shadow", "🎧", "Shadowing studio", "Play a clip, record yourself, compare.")}
      ${quick("#/sounds", "👄", "Sounds for Arabic speakers", "P/B, V/F, TH and more with listening games.")}
      ${quick("#/prompts", "🤖", "AI prompt library", `${PROMPTS.reduce((n, g) => n + g.items.length, 0)} prompts sorted by skill and level.`)}
      ${quick("#/topics", "🎤", "Speaking topics", "Random topic + timer: 1, 2 or 3 minutes.")}
      ${quick("#/methods", "📘", "Techniques", "How to shadow, read, record and use AI.")}
      ${quick("#/toolkit", "🧰", "Free toolkit", "The best free sites, apps and channels.")}
    </div>
    <div class="section">${tipBox(SITE.goldenRule, "The golden rule")}</div>`;
  };
  const quick = (h, i, t, d) => `<a class="card" href="${h}" style="text-decoration:none;color:inherit"><div style="font-size:30px">${i}</div><h3 style="margin-top:6px">${esc(t)}</h3><p class="muted" style="margin:0">${esc(d)}</p></a>`;

  pages.start = () => `
    <div class="eyebrow">Get oriented</div><h1>Where do I start?</h1>
    ${PLACEMENT_TEST.show ? `<div class="card" style="margin:18px 0;border:2px solid var(--brand)"><div class="eyebrow">Placement test</div><h2>${esc(PLACEMENT_TEST.title)}</h2><p>${esc(PLACEMENT_TEST.text)}</p>
      <div class="row" style="margin-top:14px"><a class="btn primary" href="${esc(PLACEMENT_TEST.url)}" target="_blank" rel="noopener">Take the ${esc(PLACEMENT_TEST.name)} test ↗</a><span class="muted small">Opens in a new tab. Come back here with your result.</span></div>
      <p style="margin:18px 0 8px"><b>Got your result? Choose it to start:</b></p>
      <div class="row">${PLACEMENT_TEST.results.map(r => `<button data-result="${esc(r[1])}">${esc(r[0])} → start at ${esc(r[1])}</button>`).join("")}</div></div>
    <h2>Or check yourself with these lists</h2>` : ""}
    <p class="muted">Read each list honestly and tick what’s true for you today. The zone where you tick most boxes, but not all, is your starting zone.</p>
    <div class="card" style="margin:18px 0"><label><b>Your name</b> <span class="muted small">(optional, used for your greeting and certificates)</span></label>
      <input type="text" id="nameIn" value="${esc(S.name)}" placeholder="e.g. Sara Ahmed" style="margin-top:8px;max-width:420px"></div>
    <div class="grid g3">${ZONES.map(z => `<div class="card top-${z.id.toLowerCase()}"><h3>Start at ${z.id} if you can…</h3>
      ${z.startIf.map((t, i) => `<label class="check"><input type="checkbox" data-start="${z.id}"><span>${esc(t)}</span></label>`).join("")}</div>`).join("")}</div>
    <div class="row" style="margin:22px 0"><button class="primary" id="placeBtn">Show my starting zone</button></div>
    <div id="placeOut"></div>
    ${tipBox("Stuck between two zones? Start at the lower one for two weeks. If it feels too easy, jump up. Reviewing what you half-know is how you make it truly yours.")}`;
  function bindStart() {
    const go = id => { S.startZone = id; save(); markActive(); toast("Your path starts at " + id + ". Let’s go!"); location.hash = "#/week/" + id + "/1"; };
    $$("[data-result]").forEach(b => b.onclick = () => go(b.dataset.result));
    $("#nameIn").addEventListener("input", e => { S.name = e.target.value.trim(); save(); });
    $("#placeBtn").onclick = () => {
      const c = id => $$(`[data-start="${id}"]`).filter(x => x.checked).length;
      const b1 = c("B1"), b2 = c("B2"), c1 = c("C1");
      // the highest zone where you tick most (3+) but not all boxes; if you tick all of a zone, move up
      let zid = "B1";
      if (b1 === 5) zid = "B2";
      if (b1 >= 4 && b2 >= 3) zid = "B2";
      if (b2 === 5) zid = "C1";
      if (b2 >= 4 && c1 >= 3) zid = "C1";
      if (b1 < 3) zid = "B1";
      const z = zone(zid);
      $("#placeOut").innerHTML = `<div class="card" style="margin-bottom:22px;border:2px solid var(--brand)"><div class="eyebrow">Your starting zone</div><h2>${zid} · ${esc(z.name)}: ${esc(z.title)}</h2><p>${esc(z.goal)}</p>
        <div class="row"><button class="primary" id="setZone">Start ${zid} Week 1 →</button>${["B1", "B2", "C1"].filter(x => x !== zid).map(x => `<button data-alt="${x}">Start at ${x} instead</button>`).join("")}</div></div>`;
      $("#setZone").onclick = () => go(zid);
      $$("[data-alt]").forEach(b => b.onclick = () => go(b.dataset.alt));
    };
  }

  pages.journey = () => {
    const cw = currentWeek();
    return `<div class="eyebrow">The plan, week by week</div><h1>Your 24-week journey</h1>
    <p class="muted">Each week is a stop on your path. Tick your study days, reach the milestone, and the next stop becomes “You are here”. ${S.startZone ? "" : `<a href="#/start">Find your starting point first →</a>`}</p>
    <div class="card" style="margin:14px 0"><div class="row between"><b>${weeksDone()} of 24 weeks complete</b><span class="muted small">${streak()} day streak 🔥</span></div><div class="bar-track" style="margin-top:10px"><div class="bar-fill" style="width:${weeksDone() / 24 * 100}%"></div></div></div>
    ${ZONES.map(z => `
      <div class="zoneHead">${zonePill(z.id)}<h2 style="margin:0">${esc(z.title)}</h2>${zoneDone(z.id) ? `<a class="btn" href="#/cert/${z.id}">🎓 Get your certificate</a>` : ""}</div>
      <p class="muted" style="margin-top:-4px">${esc(z.goal)}</p>
      <div class="path">${z.weeks.map((w, i) => { const k = wkey(z.id, i + 1), d = S.milestones[k], cur = S.startZone && cw.z === z.id && cw.n === i + 1 && !d, t = ticksOf(k);
        return `<a class="stop ${d ? "done" : ""} ${cur ? "current" : ""}" href="#/week/${z.id}/${i + 1}"><span class="n">Week ${i + 1}</span><span class="t">${esc(w[0])}</span><span class="dots">${t.map(x => `<i class="${x ? "on" : ""}"></i>`).join("")}</span></a>`; }).join("")}</div>`).join("")}`;
  };

  pages.week = (zid, n) => {
    if (!zid) { const c = currentWeek(); zid = c.z; n = c.n; }
    n = +n; const z = zone(zid); if (!z || !z.weeks[n - 1]) return pages.journey();
    const w = z.weeks[n - 1], k = wkey(zid, n), t = ticksOf(k), notes = S.notes[k] || [];
    const topic = z.topics[(n - 1) % z.topics.length];
    const tasks = [
      ["Warm up (3 min)", "Shadow 30 seconds of a clip in the Shadowing studio.", "#/shadow"],
      ["Input (8 min)", `${w[2]}. Find a short piece on “${w[0]}” and use three passes.`, "#/methods"],
      ["Vocabulary & grammar (7 min)", `Practise: ${w[1]}. Learn 5 new words about ${w[0].toLowerCase()}.`, ""],
      ["AI coach (7 min)", `Run the “Daily Grammar Drill” prompt with [${zid}] and [${w[1]}].`, "#/prompts/grammar"],
      ["Speak (3 min)", `Topic: “${topic}”. Speak for ${zid === "B1" ? "1 minute" : zid === "B2" ? "2 minutes" : "3 minutes"} and record yourself.`, "#/topics"],
      ["Write (2 min)", "Write 2–3 sentences using today’s new words.", ""]
    ];
    const prev = n > 1 ? [zid, n - 1] : (ZONES.indexOf(z) > 0 ? [ZONES[ZONES.indexOf(z) - 1].id, 8] : null);
    const next = n < 8 ? [zid, n + 1] : (ZONES.indexOf(z) < 2 ? [ZONES[ZONES.indexOf(z) + 1].id, 1] : null);
    return `<a href="#/journey" class="small">← Back to journey</a>
    <div class="row" style="margin-top:10px">${zonePill(zid)}<span class="muted">Week ${n} of 8</span></div>
    <h1 style="margin-top:8px">${esc(w[0])}</h1>
    <div class="grid g3" style="margin:16px 0">
      <div class="card"><div class="eyebrow">Grammar & vocabulary</div><h3>${esc(w[1])}</h3><p class="muted small" style="margin:0"><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(w[1] + " English lesson")}" target="_blank" rel="noopener">Find a video lesson ↗</a> · <a href="https://test-english.com/grammar-points/" target="_blank" rel="noopener">Practise on Test-English ↗</a></p></div>
      <div class="card"><div class="eyebrow">Skill focus</div><h3>${esc(w[2])}</h3></div>
      <div class="card" style="border:2px solid var(--gold)"><div class="eyebrow" style="color:#b45309">Milestone</div><h3>${esc(w[3])}</h3></div>
    </div>
    <div class="grid g2">
      <div class="card"><h3>This week’s daily kit</h3><p class="muted small">Do these six blocks each study day (about 30 minutes).</p>
        <ol class="steps">${tasks.map(x => `<li><b>${esc(x[0])}</b><br><span class="muted">${esc(x[1])}</span>${x[2] ? ` <a href="${x[2]}" class="small">Open →</a>` : ""}</li>`).join("")}</ol>
        <a class="btn primary" href="#/kit">Start the guided 30-minute timer</a></div>
      <div>
        <div class="card"><h3>Study days</h3><p class="muted small">Tap each day you studied. Aim for at least 5.</p>
          <div class="days">${DAYS.map((d, i) => `<button class="day ${t[i] ? "on" : ""}" data-day="${i}">${d}</button>`).join("")}</div></div>
        <div class="card" style="margin-top:18px"><h3>Milestone</h3>
          <label class="check ${S.milestones[k] ? "done" : ""}"><input type="checkbox" id="mile" ${S.milestones[k] ? "checked" : ""}><span>${esc(w[3])}</span></label>
          ${n === 8 ? `<p class="small muted">Tip: complete the <a href="#/progress">${zid} can-do checklist</a> first.</p>` : ""}</div>
      </div>
    </div>
    <div class="card" style="margin-top:18px"><h3>Weekly review</h3><p class="muted small">Answer at the weekend. Your notes are saved in this browser.</p>
      <div class="grid g2">${WEEKLY_REVIEW.map((q, i) => `<label><b class="small">${esc(q)}</b><textarea data-note="${i}">${esc(notes[i] || "")}</textarea></label>`).join("")}</div></div>
    <div class="row between" style="margin-top:22px">${prev ? `<a class="btn" href="#/week/${prev[0]}/${prev[1]}">← ${prev[0]} Week ${prev[1]}</a>` : "<span></span>"}${next ? `<a class="btn" href="#/week/${next[0]}/${next[1]}">${next[0]} Week ${next[1]} →</a>` : ""}</div>`;
  };
  function bindWeek(zid, n) {
    if (!zid) { const c = currentWeek(); zid = c.z; n = c.n; }
    const k = wkey(zid, +n);
    $$("[data-day]").forEach(b => b.onclick = () => { const t = ticksOf(k); t[+b.dataset.day] = !t[+b.dataset.day]; S.ticks[k] = t; if (t[+b.dataset.day]) markActive(); save(); b.classList.toggle("on"); });
    const m = $("#mile"); if (m) m.onchange = () => {
      S.milestones[k] = m.checked; save(); m.closest(".check").classList.toggle("done", m.checked);
      if (m.checked) { markActive(); if (zoneDone(zid)) { toast("🎓 You finished the " + zid + " zone! Your certificate is ready."); setTimeout(() => location.hash = "#/cert/" + zid, 1200); } else toast("Milestone reached! On to the next stop."); }
    };
    $$("[data-note]").forEach(t => t.oninput = () => { S.notes[k] = S.notes[k] || []; S.notes[k][+t.dataset.note] = t.value; save(); });
  }

  /* ----- Daily kit timer ----- */
  let kitTimer = null;
  pages.kit = () => {
    const doneToday = S.kit[today()];
    return `<div class="eyebrow">Get oriented</div><h1>Your daily kit</h1>
    <p class="muted">You don’t need hours. You need a repeatable routine. Press start and follow the six blocks: 30 minutes in total. Anchor it to something you already do every day, like your morning coffee.</p>
    ${doneToday ? `<div class="card" style="border:2px solid var(--ok);margin:12px 0">✅ You completed today’s kit. Great work! Come back tomorrow to keep your streak.</div>` : ""}
    <div class="grid g2" style="align-items:start;margin-top:16px">
      <div class="kit">${DAILY_KIT.map((b, i) => `<div class="block" data-block="${i}"><div class="num">${i + 1}</div><div><b>${esc(b.name)}</b> <span class="muted small">· ${b.minutes} min</span><div class="muted small">${esc(b.text)}</div></div><div><a class="btn ghost small" href="${b.link}" target="_blank">Open ↗</a></div></div>`).join("")}</div>
      <div class="card kitTimer" style="text-align:center">
        <div class="eyebrow" id="kitLabel">Ready when you are</div>
        <div class="clock" id="kitClock">30:00</div>
        <p class="muted small" id="kitNext">Six blocks · 30 minutes</p>
        <div class="row" style="justify-content:center"><button class="primary" id="kitGo">▶ Start</button><button id="kitSkip" disabled>Next block ⏭</button><button id="kitReset">Reset</button></div>
        <p class="muted small" style="margin-top:14px">“Open ↗” links open in a new tab, so the timer keeps running here.</p>
      </div>
    </div>
    <div class="grid g2 section">
      <div class="card"><div class="eyebrow">A real example: B2 level</div><p style="margin:0">Shadow 30 seconds of a Rachel’s English clip. Read one graded story. Do a quiz on the passive voice. Run the AI roleplay prompt for a café conversation. Talk for 2 minutes about working from home. Write 3 sentences using three new words. Done: a full day in 30 minutes.</p></div>
      <div class="card"><div class="eyebrow">${esc(SITE.teacher.split(" ")[0])}’s study habits</div><ul class="clean">${STUDY_HABITS.map(h => `<li>${esc(h)}</li>`).join("")}</ul></div>
    </div>`;
  };
  function bindKit() {
    let idx = -1, left = 0, running = false;
    const total = DAILY_KIT.reduce((a, b) => a + b.minutes, 0) * 60;
    const fmt = s => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    const beep = () => { try { const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.connect(g); g.connect(c.destination); o.frequency.value = 880; g.gain.value = .15; o.start(); o.stop(c.currentTime + .35); } catch (e) {} };
    const paint = () => {
      $$("[data-block]").forEach((b, i) => { b.classList.toggle("active", i === idx); b.classList.toggle("fin", i < idx); });
      $("#kitClock").textContent = fmt(idx < 0 ? total : left);
      $("#kitLabel").textContent = idx < 0 ? "Ready when you are" : idx >= DAILY_KIT.length ? "Finished!" : `Block ${idx + 1}: ${DAILY_KIT[idx].name}`;
      $("#kitNext").textContent = idx >= 0 && idx < DAILY_KIT.length - 1 ? "Next: " + DAILY_KIT[idx + 1].name : idx === DAILY_KIT.length - 1 ? "Last block!" : "Six blocks · 30 minutes";
      $("#kitGo").textContent = running ? "⏸ Pause" : idx < 0 ? "▶ Start" : "▶ Resume";
      $("#kitSkip").disabled = idx < 0;
    };
    const nextBlock = () => {
      idx++; beep();
      if (idx >= DAILY_KIT.length) { clearInterval(kitTimer); running = false; S.kit[today()] = true; markActive(); const c = currentWeek(), k = wkey(c.z, c.n), t = ticksOf(k); const di = (new Date().getDay() + 6) % 7; t[di] = true; S.ticks[k] = t; save(); paint(); $("#kitClock").textContent = "🎉"; toast("Daily kit complete! Your study day is ticked."); return; }
      left = DAILY_KIT[idx].minutes * 60; paint();
    };
    $("#kitGo").onclick = () => {
      if (running) { clearInterval(kitTimer); running = false; paint(); return; }
      if (idx < 0 || idx >= DAILY_KIT.length) { idx = -1; nextBlock(); }
      running = true; clearInterval(kitTimer);
      kitTimer = setInterval(() => { left--; if (left <= 0) nextBlock(); else $("#kitClock").textContent = fmt(left); }, 1000); paint();
    };
    $("#kitSkip").onclick = () => nextBlock();
    $("#kitReset").onclick = () => { clearInterval(kitTimer); running = false; idx = -1; paint(); };
    paint();
  }

  /* ----- Shadowing studio ----- */
  pages.shadow = () => {
    const m = METHODS[0];
    return `<div class="eyebrow">Master your technique</div><h1>Shadowing studio</h1>
    <p class="muted">${esc(m.intro)}</p>
    <div class="grid g2" style="align-items:start;margin-top:16px">
      <div class="card"><h3>1 · Choose a clip</h3>
        <select id="clipSel">${CLIPS.map((c, i) => `<option value="${i}">${esc(c[1])}</option>`).join("")}<option value="own">⬆ Use my own audio file…</option></select>
        <input type="file" id="ownFile" accept="audio/*,video/*" hidden>
        <audio id="orig" controls preload="none" src="${esc(CLIPS[0][0])}"></audio>
        <div class="row"><span class="muted small">Speed:</span>${[0.75, 0.9, 1].map(r => `<button class="small" data-rate="${r}">${r}×</button>`).join("")}<span class="muted small" id="clipSrc"></span></div>
        <h3 style="margin-top:20px">2 · Record yourself</h3>
        ${recorderUI("sh")}
        <h3 style="margin-top:20px">3 · Compare</h3>
        <button class="primary" id="both">▶ Play original, then mine</button>
        <p class="muted small" style="margin-top:12px">Notice one difference, fix it, and record again. Small wins compound.</p>
      </div>
      <div><div class="card"><h3>The 7 steps</h3><ol class="steps">${m.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol></div>
        <div class="card" style="margin-top:18px"><div class="eyebrow">Your 4-week progression</div><ul class="clean">${m.extra.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>
        <div class="card" style="margin-top:18px"><div class="eyebrow" style="color:#b91c1c">Avoid these mistakes</div><ul class="clean"><li>Reading silently instead of out loud</li><li>Choosing clips that are too long or too fast</li><li>Copying the words but ignoring the melody</li><li>Skipping the recording and comparison step</li></ul></div></div>
    </div>
    <p class="muted small" style="margin-top:18px">Starter clips: short excerpts from VOA Learning English “Let’s Learn English”. For B2–C1 practice, use “my own audio file” with a clip from Rachel’s English, BBC 6 Minute English or a TED-Ed talk.</p>`;
  };
  function bindShadow() {
    const a = $("#orig"), sel = $("#clipSel");
    const src = i => { $("#clipSrc").innerHTML = CLIPS[i] ? `<a href="${esc(CLIPS[i][2])}" target="_blank" rel="noopener">Source: VOA ↗</a>` : ""; };
    src(0);
    sel.onchange = () => { if (sel.value === "own") { $("#ownFile").click(); return; } a.src = CLIPS[+sel.value][0]; src(+sel.value); };
    $("#ownFile").onchange = e => { const f = e.target.files[0]; if (f) { a.src = URL.createObjectURL(f); $("#clipSrc").textContent = f.name; } };
    $$("[data-rate]").forEach(b => b.onclick = () => { a.playbackRate = +b.dataset.rate; toast("Speed " + b.dataset.rate + "×"); });
    $("#both").onclick = () => {
      const mine = $("#mine-sh"); if (!recs.sh || !recs.sh.url) { toast("Record yourself first."); return; }
      a.currentTime = 0; a.play(); a.onended = () => { a.onended = null; mine.currentTime = 0; mine.play(); };
    };
  }

  /* ----- Sounds ----- */
  pages.sounds = () => `<div class="eyebrow">Pronunciation focus</div><h1>Sounds for Arabic speakers</h1>
    <p class="muted">These are the sounds that most often reveal an Arabic first language. You don’t need to erase your accent. You need to be clear and confident. Tap a word to hear it, then say it out loud.</p>
    <div class="card" style="margin:18px 0;border:2px solid var(--brand)"><div class="row between"><div><div class="eyebrow">Listening game</div><h3 style="margin:0">Which word did you hear?</h3></div><div class="muted" id="qScore">Score: 0/0</div></div>
      <div class="row" style="margin:14px 0"><button class="primary" id="qPlay">🔊 Play a word</button><button id="qAgain" disabled>Hear it again</button></div>
      <div class="row quizopts" id="qOpts"><span class="muted">Press “Play a word” to start.</span></div></div>
    <div class="grid g2">${PRONUNCIATION.map((p, i) => `<div class="card"><h3>${esc(p.title)}</h3><p class="muted">${esc(p.text)}</p>
      <div>${p.pairs.length ? p.pairs.map(x => `<span class="pair"><button data-say="${esc(x[0])}">${esc(x[0])}</button><button data-say="${esc(x[1])}">${esc(x[1])}</button></span>`).join("") : (p.words || []).map(w => `<button class="small" style="margin:4px 6px 4px 0" data-say="${esc(w)}">🔊 ${esc(w)}</button>`).join("")}</div>
      <details style="margin-top:10px"><summary class="small" style="cursor:pointer;color:var(--brand)">Record and check myself</summary><div style="margin-top:8px">${recorderUI("p" + i)}</div></details></div>`).join("")}</div>
    <div class="section">${tipBox("Rachel’s English and Hadar Shemesh (video), ELSA Speak (app feedback), YouGlish (real usage), Forvo (single-word audio). Ten minutes a day, out loud.", "Your pronunciation toolkit")}</div>
    <p class="muted small">Voices come from your device. For the most natural sound, use Chrome, Edge or Safari.</p>`;
  function bindSounds() {
    const pairs = PRONUNCIATION.flatMap(p => p.pairs); let cur = null, right = 0, tries = 0;
    $("#qPlay").onclick = () => {
      const p = pairs[Math.floor(Math.random() * pairs.length)]; const pick = p[Math.random() < .5 ? 0 : 1]; cur = pick;
      const opts = Math.random() < .5 ? [p[0], p[1]] : [p[1], p[0]];
      $("#qOpts").innerHTML = opts.map(o => `<button data-ans="${esc(o)}">${esc(o)}</button>`).join("");
      $("#qAgain").disabled = false; say(pick, .8);
      $$("[data-ans]").forEach(b => b.onclick = () => {
        if (!cur) return; tries++; const ok = b.dataset.ans === cur; if (ok) right++;
        b.classList.add(ok ? "right" : "wrong"); if (!ok) $(`[data-ans="${cur}"]`).classList.add("right");
        $("#qScore").textContent = `Score: ${right}/${tries}`; cur = null; markActive();
      });
    };
    $("#qAgain").onclick = () => { const b = $(".right") ? null : cur; if (b) say(b, .7); else toast("Play a new word!"); };
  }

  /* ----- Prompts ----- */
  const LEVELS = ["A1", "A2", "B1", "B1+", "B2", "C1"];
  const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  let promptLevel = "";
  // "All levels", "A2 to B2", "A2+" (A2 and above) or a single level
  function levelFits(label, level) {
    if (!level || /^all/i.test(label)) return true;
    const at = LEVELS.indexOf(level), [from, to] = label.split(/\s+to\s+/i).map(x => x.trim());
    if (to) return at >= LEVELS.indexOf(from) && at <= LEVELS.indexOf(to);
    return from.endsWith("+") ? at >= LEVELS.indexOf(LEVELS.includes(from) ? from : from.slice(0, -1)) : from === level;
  }
  // Boxes that tell the learner what to write, not ready examples like [B1]
  const isHint = t => /e\.g\.|\/|\bpaste\b|\byour?\b|^word$|^grammar point$/i.test(t);
  const promptBody = t => t.split(/(\[[^\]]+\])/).map(x => /^\[.*\]$/.test(x)
    ? `<span class="fill" contenteditable="true" role="textbox" aria-label="Fill in: ${esc(x.slice(1, -1))}" data-orig="${esc(x.slice(1, -1))}">${esc(x.slice(1, -1))}</span>` : esc(x)).join("");
  const promptCard = p => `<div class="card prompt" id="p-${slug(p.title)}" tabindex="-1">
      <div class="row between phead"><h3>${esc(p.title)}</h3><span class="pill">${esc(p.level)}</span></div>
      ${p.use ? `<p class="muted small">${esc(p.use)}</p>` : ""}
      <div class="ptext">${promptBody(p.text)}</div>
      ${p.after ? `<p class="after"><b>After:</b> ${esc(p.after)}</p>` : ""}
      <div class="row between pfoot"><button class="primary small" data-copy>📋 Copy prompt</button>${p.by ? `<span class="muted small">Prompt by ${esc(p.by)}</span>` : ""}</div></div>`;
  const promptLink = t => PROMPTS.some(g => g.items.some(p => p.title === t)) ? `<button class="linkish" data-goto="${esc(t)}">${esc(t)}</button>` : esc(t);
  pages.prompts = tab => {
    const all = tab === "all", cur = PROMPTS.find(g => slug(g.skill) === tab) || PROMPTS[0];
    const fit = g => g.items.filter(p => levelFits(p.level, promptLevel));
    const groups = (all ? PROMPTS : [cur]).filter(g => fit(g).length);
    const tabBtn = (id, label, n, on) => `<button class="${on ? "on" : ""}" aria-pressed="${on}" data-ptab="${id}">${esc(label)} <small>${n}</small></button>`;
    return `<div class="eyebrow">Practice engine</div><h1>AI prompt library</h1>
    <p class="muted">Choose a skill and your level. Fill in the blue boxes, press Copy, then paste into ChatGPT, Gemini or Claude. Speak your answers out loud first, then type them.</p>
    <div class="row"><a class="btn small" href="https://chatgpt.com" target="_blank" rel="noopener">Open ChatGPT ↗</a><a class="btn small" href="https://gemini.google.com" target="_blank" rel="noopener">Open Gemini ↗</a><a class="btn small" href="https://claude.ai" target="_blank" rel="noopener">Open Claude ↗</a><a class="btn small" href="https://app.sesame.com" target="_blank" rel="noopener">Open Sesame ↗</a></div>
    <div class="filters"><div class="flabel">Skill</div><div class="tabs" role="group" aria-label="Skill">${PROMPTS.map(g => tabBtn(slug(g.skill), g.skill, fit(g).length, !all && g === cur)).join("")}${tabBtn("all", "All skills", PROMPTS.reduce((n, g) => n + fit(g).length, 0), all)}</div>
    <div class="flabel">My level</div><div class="tabs lv" role="group" aria-label="My level">${["", ...LEVELS].map(l => `<button class="${l === promptLevel ? "on" : ""}" aria-pressed="${l === promptLevel}" data-plevel="${l}">${l || "Any level"}</button>`).join("")}</div></div>
    ${groups.map(g => `${all ? `<h2 class="section">${esc(g.skill)}</h2>` : ""}<div class="grid ${fit(g).length > 1 ? "g2" : ""} pgrid">${fit(g).map(promptCard).join("")}</div>`).join("")
      || `<div class="card"><p style="margin:0">No ${esc(cur.skill)} prompts for ${esc(promptLevel)} yet. Try <button class="linkish" data-ptab="all">all skills</button> or <button class="linkish" data-plevel="">any level</button>.</p></div>`}
    ${!all && cur === PROMPTS[0] ? `<div class="grid g2 section pgrid"><div class="card"><h3>The 5 rules</h3><ol class="steps rules">${PROMPT_RULES.map(r => `<li><b>${esc(r[0])}</b> ${esc(r[1])}</li>`).join("")}</ol></div>
      <div class="card"><h3>Which prompts for my level?</h3><p class="muted small">Start with two or three. Add more when they feel easy.</p>
        ${PROMPT_LEVELS.map(l => `<div class="lvrow"><b>${esc(l.level)}</b><p><span class="muted">Start with:</span> ${l.start.map(promptLink).join(", ")}</p><p><span class="muted">Add later:</span> ${l.later.map(promptLink).join(", ")}</p></div>`).join("")}</div></div>
      <p class="muted small">Rules, level guide and marked prompts by ${esc(PROMPT_CREDIT)}.</p>` : ""}
    <div class="section">${tipBox("After any answer, ask: “How would a native say this more naturally?” Collect the upgrade, and turn every correction into a flashcard.", "How to use your AI tutor")}</div>`;
  };
  function openPrompts(tab) { const h = "#/prompts/" + tab; if (location.hash === h) render(); else { try { history.replaceState(null, "", h); render(); } catch (e) { location.hash = h; } } }
  function bindPrompts() {
    $$("[data-ptab]").forEach(b => b.onclick = () => { const id = b.dataset.ptab; openPrompts(id); $(`.tabs [data-ptab="${id}"]`).focus({ preventScroll: true }); });
    $$("[data-plevel]").forEach(b => b.onclick = () => { promptLevel = b.dataset.plevel; render(); $(`.tabs [data-plevel="${promptLevel}"]`).focus({ preventScroll: true }); });
    $$("[data-goto]").forEach(b => b.onclick = () => {
      const t = b.dataset.goto; promptLevel = ""; openPrompts(slug(PROMPTS.find(g => g.items.some(p => p.title === t)).skill));
      const c = $("#p-" + slug(t)); c.scrollIntoView({ block: "center" }); c.focus({ preventScroll: true });
    });
    $$(".fill").forEach(f => {
      f.onfocus = () => setTimeout(() => { if (document.activeElement === f && f.textContent === f.dataset.orig) getSelection().selectAllChildren(f); }, 0);
      f.onblur = () => { if (!f.textContent.trim()) f.textContent = f.dataset.orig; f.classList.toggle("filled", f.textContent !== f.dataset.orig); };
      f.onpaste = e => { e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain")); };
    });
    $$("[data-copy]").forEach(b => b.onclick = async () => {
      const el = b.closest(".prompt").querySelector(".ptext"); let txt = "", left = 0;
      el.childNodes.forEach(n => {
        if (n.nodeType === 3) { txt += n.textContent; return; }
        const v = n.innerText.trim(), hint = (!v || v === n.dataset.orig) && isHint(n.dataset.orig);
        if (hint) left++;
        txt += hint ? `[${n.dataset.orig}]` : v || n.dataset.orig;
      });
      try { await navigator.clipboard.writeText(txt); } catch (e) { const t = document.createElement("textarea"); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
      markActive(); toast(left ? `Copied! Replace the ${left === 1 ? "part" : left + " parts"} in [brackets] before you send it.` : "Copied! Paste it into your AI tutor.");
    });
  }

  /* ----- Speaking topics ----- */
  let topicZone = null, topicTimer = null;
  pages.topics = () => {
    topicZone = topicZone || S.startZone || "B1"; const z = zone(topicZone), mins = { B1: 1, B2: 2, C1: 3 }[topicZone];
    return `<div class="eyebrow">Practice engine</div><h1>Speaking topics</h1>
    <p class="muted">Never sit silent wondering what to say. Pick one topic a day. Speak for one minute at B1, two at B2, three at C1. Record yourself, listen back, note one thing to improve.</p>
    <div class="tabs">${ZONES.map(x => `<button class="${x.id === topicZone ? "on" : ""}" data-tz="${x.id}">${x.id} · ${esc(x.name)}</button>`).join("")}</div>
    <div class="grid g2" style="align-items:start">
      <div class="card" style="border:2px solid var(--brand)"><div class="eyebrow">Your topic</div><div class="bigTopic" id="topicTxt">${esc(z.topics[Math.floor(Math.random() * z.topics.length)])}</div>
        <div class="row" style="margin:10px 0 18px"><button id="newTopic">🎲 New topic</button></div>
        <div class="row between"><div class="clock" id="tClock">${String(mins).padStart(2, "0")}:00</div><button class="primary" id="tGo">▶ Start ${mins}-minute timer</button></div>
        <h3 style="margin-top:20px">Record and listen back</h3>${recorderUI("topic")}
        <p class="muted small">Listen once for fluency (where did you pause?), then once for accuracy (2 grammar slips, 1 pronunciation slip).</p></div>
      <div class="card"><h3>All ${topicZone} topics</h3><ol style="padding-left:20px;margin:0">${z.topics.map(t => `<li style="padding:4px 0"><a href="#" data-topic="${esc(t)}">${esc(t)}</a></li>`).join("")}</ol></div>
    </div>`;
  };
  function bindTopics() {
    const z = zone(topicZone), mins = { B1: 1, B2: 2, C1: 3 }[topicZone];
    $$("[data-tz]").forEach(b => b.onclick = () => { topicZone = b.dataset.tz; clearInterval(topicTimer); render(); });
    $("#newTopic").onclick = () => { $("#topicTxt").textContent = z.topics[Math.floor(Math.random() * z.topics.length)]; };
    $$("[data-topic]").forEach(a => a.onclick = e => { e.preventDefault(); $("#topicTxt").textContent = a.dataset.topic; scrollTo(0, 0); });
    $("#tGo").onclick = () => {
      clearInterval(topicTimer); let left = mins * 60; markActive();
      topicTimer = setInterval(() => { left--; $("#tClock").textContent = String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0"); if (left <= 0) { clearInterval(topicTimer); toast("Time! Well done. Now listen back."); } }, 1000);
    };
  }

  pages.methods = () => `<div class="eyebrow">Master your technique</div><h1>Techniques</h1>
    <p class="muted">Short, proven routines. Open one, follow the steps, and every video, article or chat becomes a real lesson.</p>
    <div class="grid" style="margin-top:16px">${METHODS.map((m, i) => `<details class="card" ${i === 0 ? "open" : ""}><summary>${esc(m.title)}</summary><p class="muted" style="margin-top:10px">${esc(m.intro)}</p>
      <div class="grid g2"><ol class="steps">${m.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>${m.extra.length ? `<div><ul class="clean">${m.extra.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>` : ""}</div></details>`).join("")}</div>
    <div class="section"><h2>What to learn at each level</h2></div>
    <div class="grid g3">${ZONES.map(z => `<div class="card top-${z.id.toLowerCase()}">${zonePill(z.id)}<div class="eyebrow" style="margin-top:12px">Grammar to master</div><p class="small">${esc(z.grammar)}</p><div class="eyebrow">Vocabulary & skills</div><p class="small" style="margin:0">${esc(z.vocab)}</p></div>`).join("")}</div>`;

  pages.toolkit = () => `<div class="eyebrow">Free resources</div><h1>Your free toolkit</h1>
    <p class="muted">Everything here is free. Bookmark 5 sites and install 3 apps today. A crowded phone is a distracted mind: pick a few and use them daily.</p>
    <div class="grid g2" style="margin-top:16px">${TOOLKIT.map(g => `<div class="card"><h3>${esc(g.group)}</h3>${g.items.map(x => `<div class="row between" style="padding:8px 0;border-bottom:1px solid var(--line)"><a href="${esc(x[1])}" target="_blank" rel="noopener"><b>${esc(x[0])}</b> ↗</a><span class="pill">${esc(x[2])}</span></div>`).join("")}</div>`).join("")}</div>
    <div class="section"><h2>Your video library</h2><p class="muted">Watch with English subtitles first, then again with none. Search the name on YouTube and subscribe.</p></div>
    <div class="grid g3">${VIDEO_LIBRARY.map(g => `<div class="card"><div class="eyebrow">${esc(g.group)}</div><ul class="clean">${g.items.map(x => `<li><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(x[0])}" target="_blank" rel="noopener"><b>${esc(x[0])}</b></a>: ${esc(x[1])}</li>`).join("")}</ul></div>`).join("")}</div>`;

  pages.progress = () => {
    const cz = S.startZone ? currentWeek().z : "B1";
    return `<div class="eyebrow">Stay on track</div><h1>Your progress</h1>
    <div class="grid g4" style="margin:16px 0">
      <div class="card"><div class="stat">${streak()} 🔥<small>day streak</small></div></div>
      <div class="card"><div class="stat">${S.activity.length}<small>total study days</small></div></div>
      <div class="card"><div class="stat">${weeksDone()}/24<small>weeks completed</small></div></div>
      <div class="card"><div class="stat">${Object.keys(S.kit).length}<small>daily kits finished</small></div></div>
    </div>
    <div class="card"><div class="row between"><h3 style="margin:0">Habit tracker · ${cz} zone</h3><span class="muted small">If a box stays empty for two weeks, that’s your next focus.</span></div>
      <div style="overflow-x:auto"><table class="table" style="margin-top:10px"><tr><th></th>${DAYS.map(d => `<th>${d}</th>`).join("")}<th>Milestone</th></tr>
      ${zone(cz).weeks.map((w, i) => { const k = wkey(cz, i + 1), t = ticksOf(k); return `<tr><td><a href="#/week/${cz}/${i + 1}">Week ${i + 1}</a></td>${t.map((x, d) => `<td><input type="checkbox" data-hk="${k}" data-hd="${d}" ${x ? "checked" : ""} aria-label="Week ${i + 1} ${DAYS[d]}"></td>`).join("")}<td>${S.milestones[k] ? "✅" : "·"}</td></tr>`; }).join("")}</table></div></div>
    <div class="section"><h2>Self-assessment checklists</h2><p class="muted">Check honestly at the end of each zone. Ticking most boxes means you’re ready to move up.</p></div>
    <div class="grid g3">${ZONES.map(z => `<div class="card top-${z.id.toLowerCase()}"><h3>${z.id} can-do list</h3>${z.canDo.map((c, i) => { const k = z.id + "-" + i; return `<label class="check ${S.cando[k] ? "done" : ""}"><input type="checkbox" data-cd="${k}" ${S.cando[k] ? "checked" : ""}><span>${esc(c)}</span></label>`; }).join("")}
      <div style="margin-top:10px">${zoneDone(z.id) ? `<a class="btn primary" href="#/cert/${z.id}">🎓 My ${z.id} certificate</a>` : `<span class="muted small">Certificate unlocks when all 8 ${z.id} milestones are done.</span>`}</div></div>`).join("")}</div>
    <div class="card section"><h3>Your details & backup</h3>
      <label class="small"><b>Your name</b> (for certificates)</label><input type="text" id="pName" value="${esc(S.name)}" style="max-width:420px;margin:6px 0 14px">
      <div class="row"><button id="exp">⬇ Download my progress</button><label class="btn">⬆ Restore from file<input type="file" id="imp" accept="application/json" hidden></label><a class="btn" href="#/start">Change starting zone</a><button id="rst" style="color:#b91c1c">Reset everything</button></div>
      <p class="muted small" style="margin-top:10px">Progress is stored only in this browser. Download a backup to move it to another phone or computer.</p></div>`;
  };
  function bindProgress() {
    $$("[data-hk]").forEach(c => c.onchange = () => { const t = ticksOf(c.dataset.hk); t[+c.dataset.hd] = c.checked; S.ticks[c.dataset.hk] = t; if (c.checked) markActive(); save(); });
    $$("[data-cd]").forEach(c => c.onchange = () => { S.cando[c.dataset.cd] = c.checked; save(); c.closest(".check").classList.toggle("done", c.checked); });
    $("#pName").oninput = e => { S.name = e.target.value.trim(); save(); };
    $("#exp").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S, null, 1)], { type: "application/json" })); a.download = "english-pathways-progress.json"; a.click(); };
    $("#imp").onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { S = Object.assign(blank(), JSON.parse(t)); save(); toast("Progress restored!"); render(); } catch (x) { toast("That file couldn’t be read."); } }); };
    $("#rst").onclick = () => { if (confirm("Delete all your progress in this browser? This can’t be undone.")) { S = blank(); save(); render(); toast("Progress reset."); } };
  }

  pages.cert = zid => {
    const z = zone(zid); if (!z) return pages.progress();
    if (!zoneDone(zid)) return `<div class="card"><h2>Almost there!</h2><p>Your ${zid} certificate unlocks when you complete all 8 milestones in the ${zid} zone.</p><a class="btn primary" href="#/journey">Back to my journey</a></div>`;
    const d = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    return `<div class="noprint row between" style="margin-bottom:10px"><a href="#/progress">← Back</a><div class="row">${S.name ? "" : `<input type="text" id="cName" placeholder="Type your name" style="width:220px">`}<button class="primary" onclick="window.print()">🖨 Print or save as PDF</button></div></div>
    <div class="cert"><div class="eyebrow">${esc(SITE.name)}</div><h1>Certificate of Achievement</h1><p class="muted">This certifies that</p>
      <div class="who" id="cWho">${esc(S.name || "Your Name")}</div>
      <p style="font-size:18px">has completed the <b>${zid} ${esc(z.name)}</b> zone: <b>${esc(z.title)}</b>,<br>finishing all eight weekly milestones of the English Pathways study plan.</p>
      <p class="muted">“${esc(SITE.commitment)}”</p>
      <div class="sig"><div><b>${esc(SITE.teacher)}</b><br><span class="muted small">Teacher, ${esc(SITE.name)}</span></div><div><b>${d}</b><br><span class="muted small">Date</span></div></div></div>`;
  };
  function bindCert() { const c = $("#cName"); if (c) c.oninput = () => { S.name = c.value.trim(); save(); $("#cWho").textContent = S.name || "Your Name"; }; }

  pages.about = () => `<h1>About ${esc(SITE.name)}</h1>
    <div class="grid g2"><div class="card"><h3>About this site</h3><p>${esc(SITE.name)} is a free self-study path from confident intermediate (B1) to natural advanced (C1) English, prepared by <b>${esc(SITE.teacher)}</b>. It follows the English Pathways B1–C1 Study Plan${SITE.planBy ? ` by <b>${esc(SITE.planBy)}</b>` : ""}: 24 weeks, three zones, and a daily 30-minute routine.</p>${SITE.contact ? `<p>${esc(SITE.contact)}</p>` : ""}
      <h3>Privacy</h3><p>There are no accounts. Your progress, notes and recordings stay in your own browser and are never uploaded. Clearing your browser data deletes your progress, so download a backup from the Progress page.</p></div>
    <div class="card"><h3>Credits</h3>${SITE.planBy ? `<p>Study plan by ${esc(SITE.planBy)}.</p>` : ""}<p>Short practice audio clips are excerpts from <a href="https://learningenglish.voanews.com/" target="_blank" rel="noopener">VOA Learning English</a> “Let’s Learn English” (see <a href="https://learningenglish.voanews.com/p/6861.html" target="_blank" rel="noopener">VOA content use terms</a>).</p>
      <p>Parts of this site are adapted from <a href="https://github.com/shariefabdelmonem/EnglishMap" target="_blank" rel="noopener">EnglishMap</a> by Sharief Abdelmonem and contributors, used under the <a href="LICENSE-EnglishMap.txt" target="_blank">MIT License</a>.</p>
      <p>Prompts by ${esc(PROMPT_CREDIT)}: the AI prompts marked with this name, the 5 rules and the level guide, from the “AI Study Prompt Library”, shared with permission.</p>
      <p>Websites, apps and channels mentioned belong to their owners. This site is independent of them.</p></div></div>`;

  /* ---------- router ---------- */
  const binders = { start: bindStart, week: bindWeek, kit: bindKit, shadow: bindShadow, sounds: bindSounds, prompts: bindPrompts, topics: bindTopics, progress: bindProgress, cert: bindCert };
  function render() {
    clearInterval(kitTimer); if ("speechSynthesis" in window) speechSynthesis.cancel();
    const parts = (location.hash.replace(/^#\/?/, "") || "home").split("/");
    const name = pages[parts[0]] ? parts[0] : "home", args = parts.slice(1);
    app.innerHTML = pages[name](...args);
    if (binders[name]) binders[name](...args);
    $$("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#/" + (name === "home" ? "" : name) || (name === "week" && a.getAttribute("href") === "#/journey") || (name === "cert" && a.getAttribute("href") === "#/progress")));
    $("#nav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false");
  }
  let lastRoute = "";
  window.addEventListener("hashchange", () => { render(); const r = location.hash.split("/")[1] || ""; if (r !== lastRoute) { scrollTo(0, 0); app.focus({ preventScroll: true }); } lastRoute = r; });
  $("#menuBtn").onclick = () => { const o = $("#nav").classList.toggle("open"); $("#menuBtn").setAttribute("aria-expanded", o); };
  $("#brandName").textContent = SITE.name; $("#brandBy").textContent = "by " + SITE.teacher;
  $("#footName").textContent = SITE.name; $("#footTeacher").textContent = SITE.teacher; $("#footTag").textContent = SITE.tagline;
  document.title = SITE.name + " by " + SITE.teacher;
  if ("speechSynthesis" in window) speechSynthesis.getVoices();
  // used by account.js to load progress from the student's account
  window.EP = {
    get: () => S,
    set: data => { S = Object.assign(blank(), data); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} render(); },
    setName: n => { if (n && !S.name) { S.name = n; save(); } },
    toast, render
  };
  render();
})();
