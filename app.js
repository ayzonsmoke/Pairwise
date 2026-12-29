const $ = (s) => document.querySelector(s);
const main = $("main"),
  modal = $("dialog");
const paths = {
  moon: "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  Builder:
    "M12 8v5m-2 1-5 3m9-3 5 3 M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M22 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  Quiz: "M14 2 4 14h7l-1 8 10-12h-7z",
  "Shape guide": "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
  shuffle:
    "M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3",
  undo: "M9 5 3 11l6 6M3 11h11q7 0 7 8",
  reset: "M3 4v6h6 M3 10a9 9 0 1 1 1 7",
  hint: "M9 18c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 22h4",
  check: "m4 12 5 5 11-11",
  next: "M3 12h17m-7-7 7 7-7 7",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 1-1 2m0 3v.1",
  erase: "m3 14 11-11 8 8-10 10H9zM8 9l8 8m-5 4h11",
  edit: "M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4",
  flame: "M12 22C2 22 2 12 8 8q0 4 2 4Q14 7 11 2c12 7 12 20 1 20Z",
};
function icon(k) {
  return (
    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[k] +
    '"/></svg>'
  );
}
const types = {
  s: "Single",
  w: "Wedge",
  d: "Dash",
  b: "Double",
  l: "Lone pair",
  e: "Eraser",
};
function line(t, r, end = 0) {
  if (t === "w")
    return '<path fill="currentColor" d="M' + end + " 0 L" + r + ' -10v20Z"/>';
  if (t === "d")
    return Array.from(
      { length: 9 },
      (_, i) =>
        '<path stroke="currentColor" stroke-width="4" d="M' +
        (end + ((r - end) * i) / 8) +
        " " +
        (-i - 2) +
        "v" +
        (4 + i * 2) +
        '"/>',
    ).join("");
  return (t === "b" ? [-5, 5] : [0])
    .map(
      (y) =>
        '<path stroke="currentColor" stroke-width="5" stroke-linecap="round" d="M' +
        end +
        " " +
        y +
        "H" +
        r +
        '"/>',
    )
    .join("");
}
let uid = 0;
function diagram(m, slots, active = false) {
  const id = "g" + uid++;
  function ball(x, y, r, title, central = false) {
    return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#${id}${central ? "a" : "b"})" stroke="${central ? "#315bec" : "#bccbe1"}" class="ball"/><text fill="${central ? "white" : "#203052"}" y="2" font-size="${r * 0.93}" font-weight="650" dominant-baseline="central" text-anchor="middle">${title}</text></g>`;
  }
  return `<svg class="model" viewBox="-215 -184 430 368" role="group" aria-label="${m.f} drawing"><defs>
<radialGradient id="${id}a" cx=".32" cy=".22" r=".85"><stop stop-color="#88b8ff"/><stop offset=".52" stop-color="#467afa"/><stop offset="1" stop-color="#234bdd"/></radialGradient>
<radialGradient id="${id}b" cx=".35" cy=".25" r=".8"><stop stop-color="white"/><stop offset=".55" stop-color="#f6faff"/><stop offset="1" stop-color="#d8e3f4"/></radialGradient></defs>
${(active
  ? slots.map((p) => xy(p.a))
  : m.row === 5
    ? [
        [-90, -115],
        [122, 94],
        [-122, 94],
        [90, -115],
      ]
    : layouts[m.n]
)
  .map(([x, y], i) => {
    const t = active ? slots[i].t : slots[i],
      r = Math.hypot(x, y),
      deg = (Math.atan2(y, x) * 180) / Math.PI;
    return `<g>
<g transform="rotate(${deg})"><path d="M40 0H${r}" stroke="transparent" stroke-width="52"/>
${t === "l" ? '<g fill="var(--dots,#7247e7)"><circle cx="61" cy="-9" r="6.5"/><circle cx="61" cy="9" r="6.5"/></g>' : t ? line(t, r - 25, 38) : '<path d="M49 0H' + (r - 33) + '" stroke="#a4b6d5" stroke-dasharray="5 6" stroke-width="2"/>'}</g>
${t === "l" ? "" : t ? ball(x, y, 31, m.x) : `<g transform="translate(${x} ${y})" stroke="#8199c6" stroke-width="2.5"><circle r="25" stroke-dasharray="5 5" fill="#f6f9ff"/><path d="M-9 0h18M0-9V9"/></g>`}</g>`;
  })
  .join("")}${ball(0, 0, 43, m.a, true)}</svg>`;
}
let mode = "Builder",
  streak = 0,
  m = bank.find((x) => x.f === "NH₃"),
  slots,
  tool = "s",
  historyList = [],
  won = false,
  attempt = false;
function score() {
  $("#streak").innerHTML = icon("flame") + streak + " streak";
}
let savedBuilder;
function nav(page) {
  if (page === mode && main.innerHTML) return;
  if (mode === "Builder" && main.childElementCount)
    savedBuilder = Array.from(main.children);
  mode = page;
  $("nav").innerHTML = ["Builder", "Quiz", "Shape guide"]
    .map(
      (k) =>
        `<button class="${mode === k ? "selected" : ""}" onclick="nav('${k}')">${icon(k)}${k}</button>`,
    )
    .join("");
  if (mode === "Builder" && savedBuilder) main.replaceChildren(...savedBuilder);
  else if (mode === "Builder") builder();
  else if (mode === "Quiz") quiz();
  else guide();
}
function heading(title, sub, extra = "") {
  return `<div class="intro"><div><div class="eyebrow">AQA A-LEVEL CHEMISTRY <span>·</span> VSEPR</div><h1>${title}</h1><p>${sub}</p></div>${extra}</div>`;
}
function popup(html) {
  modal.innerHTML =
    '<button class="close" aria-label="Close" onclick="modal.close()">×</button>' +
    html;
  modal.showModal();
}
function instructions() {
  popup(
    `<h2>How to build</h2><p>Choose the central atom. Select a tool and tap anywhere around the centre, or drag out from it. Tap a bond to change it and drag to move it. Clear to choose a different centre.</p><p>Use a line for a bond in the page, a solid wedge towards you and a dashed wedge away. Rotate the whole arrangement however you like. Keep the angles close to a standard sketch. With the canvas focused, use left and right arrows to aim and Enter to place.</p><p>Put two dots beside the central atom for each lone pair. Count a double bond as one bonding region for shape. Only central lone pairs are shown.</p><button class="primary" onclick="modal.close();nav('Shape guide')">See the shape guide</button>`,
  );
}
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
function nextMol() {
  builder(
    pick(
      (Math.random() < 0.65 ? examples.slice(0, 13) : core).filter(
        (x) => x !== m,
      ),
    ),
  );
}
function options(list) {
  return list.map((v) => "<option>" + v + "</option>").join("");
}
function counter(id, label) {
  return `<div class="count"><span>${label}</span><div class="step"><button aria-label="Decrease ${label}" onclick="step('${id}',-1)">−</button><output id="${id}">0</output><button aria-label="Increase ${label}" onclick="step('${id}',1)">+</button></div></div>`;
}
function step(id, d) {
  if (!won) {
    let el = $("#" + id);
    el.value = Math.min(6, Math.max(0, +el.value + d));
    clearFeedback();
  }
}
function builder(newM) {
  if (newM || !slots) {
    m = newM || m;
    slots = [];
    centre = "";
    historyList = [];
    won = attempt = false;
    tool = "s";
  }
  main.innerHTML =
    heading(
      "Molecule builder",
      "Arrange the bonds and lone pairs, then predict the molecular shape.",
      `<button class="outline" aria-label="New molecule" onclick="nextMol()">${icon("shuffle")}New molecule</button>`,
    ) +
    `
<div class="workspace"><section class="board">
<div class="top"><button class="species" onclick="chooser()" title="Choose a molecule">${m.f}<svg width="15" height="10" viewBox="0 0 16 10"><path d="m2 2 6 6 6-6" stroke="currentColor" fill="none" stroke-width="2"/></svg></button>
<div class="actions"><button id="undo" title="Undo" onclick="undo()">${icon("undo")}</button><button title="Clear drawing" onclick="setCentre('')">${icon("reset")}</button></div></div>
<div id="drawing" aria-label="Drawing area. Use arrow keys to aim and Enter to draw."></div><div class="palette">${Object.keys(
      types,
    )
      .map(
        (k) =>
          `<button data-tool="${k}" onclick="choose('${k}')">${k === "e" ? icon("erase") : '<svg viewBox="0 0 60 32">' + (k === "l" ? '<g fill="currentColor"><circle cx="23" cy="16" r="5"/><circle cx="37" cy="16" r="5"/></g>' : '<g transform="translate(10 26) rotate(-27)">' + line(k, 44, 0) + "</g>") + "</svg>"}${types[k]}</button>`,
      )
      .join("")}</div>
<div id="tip"></div></section>
<section class="panel"><h2>${icon("edit")}Your prediction</h2>
${counter("bp", "Bonding regions")}${counter("lp", "Lone pairs")}

<hr><label>Molecular shape<select id="shape" onchange="clearFeedback()"><option value="">Select shape</option>${options(shapes)}</select></label>
<label>Bond angle<select id="angle" onchange="clearFeedback()"><option value="">Select angle</option>${options(angles)}</select></label>
<div id="feedback" aria-live="polite"></div><button class="primary" id="check" onclick="check()">${icon("check")}Check answer</button>
<button class="hint" onclick="hint()">${icon("hint")}Get a hint</button></section></div>
<div class="foot"><button onclick="instructions()">${icon("help")}How to use the builder</button><span>Drag a bond or lone pair to move it</span></div>`;
  choose(tool);
  draw();
  if (won) {
    $("#bp").value = m.bp;
    $("#lp").value = m.lp;
    $("#angle").value = m.angle;
    $("#shape").value = m.shape;
    success();
  }
}
function chooser() {
  popup(
    '<h2>Choose a molecule or ion</h2><div class="choices">' +
      core
        .map(
          (x) =>
            `<button onclick="modal.close();builder(bank[${bank.indexOf(x)}])">${x.f}</button>`,
        )
        .join("") +
      "</div>",
  );
}
function choose(k) {
  tool = k;
  document
    .querySelectorAll("[data-tool]")
    .forEach((el) => el.classList.toggle("selected", el.dataset.tool === k));
  $("#tip").textContent = {
    s: "Tap around the centre to add a single bond",
    w: "Draw a bond pointing towards you",
    d: "Draw a bond pointing away from you",
    l: "Tap around the centre to add a lone pair",
    b: "Tap around the centre to add a double bond",
    e: "Tap a bond or lone pair to remove it",
  }[k];
}
function clearFeedback() {
  if (!won) $("#feedback").innerHTML = "";
}
function reason(x) {
  const extra =
    x.row === 5
      ? " The two lone pairs squeeze the angle below 109.5°."
      : x.n === 5 && x.lp
        ? " Lone pairs take equatorial positions to minimise 90° interactions."
        : x.n === 6 && x.lp >= 2
          ? " Opposite lone pairs minimise repulsion where possible."
          : x.lp
            ? " Lone pairs repel bonding pairs more strongly than bonding pairs repel each other."
            : " The bonding regions spread as far apart as possible.";
  return `${x.bp} bonding regions + ${x.lp} lone pairs give a ${families[x.n]} electron arrangement.${extra} Counting only atoms gives ${x.shape.toLowerCase()} (${x.angle}).`;
}
function sixRegionHint(pairs) {
  if (pairs === 0) return "Use all six directions for bonds. There are no lone pairs on the centre.";
  if (pairs === 1) return "Place one lone pair opposite the apical bond, above or below the square base.";
  if (pairs === 3) return "Place two lone pairs opposite each other and a third perpendicular to them.";
  if (pairs === 4) return "Put four lone pairs in a square plane with the bonds opposite each other.";
  return "Keep two lone pairs opposite each other.";
}
function hint() {
  const val = {
    Be: 2,
    B: 3,
    C: 4,
    Si: 4,
    N: 5,
    P: 5,
    As: 5,
    O: 6,
    S: 6,
    Se: 6,
    Br: 7,
    Cl: 7,
    I: 7,
    Xe: 8,
  }[m.a];
  let charge = m.f.endsWith("⁺")
    ? " − 1"
    : m.f.endsWith("²⁻")
      ? " + 2"
      : m.f.endsWith("⁻")
        ? " + 1"
        : "";
  popup(
    `<h2>Working out ${m.f}</h2><p>${m.a} has ${val} outer electrons. ${m.double ? "Use the double-bond model. Each double bond uses two electrons from the centre but counts as one direction." : "Allow one electron per single bond. Add electrons for a negative charge or subtract for a positive charge."}</p><p>Lone pairs = (${val}${charge} − ${m.bp * (m.double ? 2 : 1)}) ÷ 2</p><p>${m.row === 5 ? "Keep the lone pairs on the other side of the centre from the two bonds." : m.n === 5 ? "Put lone pairs around the equator first." : m.n === 6 ? sixRegionHint(m.lp) : "Name the shape using just the atoms. Lone pairs can squeeze the bonds closer together."}</p><details><summary>Show worked answer</summary>${diagram(m, m.solution)}<p>${reason(m)}</p></details>`,
  );
}
function artwork() {
  return `<img class="pairwise-art" src="pairwise-900.webp"
    srcset="pairwise-900.webp 900w, pairwise-1800.webp 1800w"
    sizes="(max-width: 760px) 92vw, (max-width: 1150px) 46vw, 540px"
    width="900" height="300" decoding="async"
    alt="Pairwise molecular shapes. Ammonia with three bonds and a lone pair shown in violet.">`;
}
function success() {
  draw();
  $("#feedback").innerHTML =
    '<div class="good"><b>Correct!</b> ' + reason(m) + "</div>";
  $("#check").innerHTML = "Next molecule " + icon("next");
  document
    .querySelectorAll(".step button,select,.palette button,.actions button")
    .forEach((b) => (b.disabled = true));
  $("#tip").textContent = "Drawing complete";
  if (!$(".guide-link")) main.insertAdjacentHTML("beforeend",
    `<button class="guide-link" onclick="nav('Shape guide');window.scrollTo(0,0)">
      ${artwork()}<span>Explore all 15 arrangements ${icon("next")}</span>
    </button>`);
}
function check() {
  if (won) return nextMol();
  let wrong = [];
  const error = drawingError(m, centre, slots);
  if (error) wrong.push(error);
  if (+$("#bp").value !== m.bp || +$("#lp").value !== m.lp)
    wrong.push("Recount the bonding regions and lone pairs.");
  if ($("#shape").value !== m.shape) wrong.push("Check the shape.");
  if ($("#angle").value !== m.angle) wrong.push("Check the angle.");
  if (wrong.length) {
    attempt = true;
    streak = 0;
    $("#feedback").innerHTML =
      '<button class="bad" onclick="review(drawingError(m,centre,slots))">Review your answer</button>';
    review(error);
  } else {
    won = true;
    if (!attempt) streak++;
    success();
  }
  score();
}
let model = examples[4];
function explore(db = 0, dl = 0) {
  let x = examples.find(
    (v) => v.bp === model.bp + db && v.lp === model.lp + dl,
  );
  if (!x) return;
  model = x;
  $("#explore").innerHTML =
    `<div><h2>Change the pairs</h2>${["Bonding regions", "Lone pairs"].map((label, i) => `<div class="count">${label}<div class="step">${[-1, 1].map((d) => `${d === 1 ? "<output>" + (i ? x.lp : x.bp) + "</output>" : ""}<button aria-label="${d === 1 ? "Increase" : "Decrease"} ${label}" ${(x.n === 6 && d === 1) || (d === -1 && (i ? x.lp === 0 : x.bp === 2)) ? "disabled" : ""} onclick="explore(${i ? 0 : d},${i ? d : 0})">${d === 1 ? "+" : "−"}</button>`).join("")}</div></div>`).join("")}</div>${diagram(x, x.solution)}<div aria-live="polite"><h2>${x.f} · ${x.shape}</h2><p>${reason(x)}</p></div>`;
}
function guide() {
  main.innerHTML =
    '<div class="guide-intro">' +
    heading(
      "Shape guide",
      "Count directions around the central atom. A multiple bond counts as one direction.",
    ) + artwork() + '</div>' +
    `
<section class="notes" id="explore"></section><section class="notes"><b>Repulsion</b> Lone–lone &gt; lone–bonding &gt; bonding–bonding. Lone pairs compress adjacent bond angles. Name the shape using the atoms alone.<br><b>Drawing</b> A wedge points towards you, a dash points away and a line lies in the page. Purple dots are lone pairs. See-saw is also called sawhorse. Angles below are idealised or approximate values for the examples. Opposite bonds can also be 180°.</section>
${families
  .slice(2)
  .map(
    (fam, i) =>
      `<h2 class="group">${i + 2} regions · ${fam}</h2><div class="cards">${examples
        .filter((x) => x.n === i + 2)
        .map(
          (x) =>
            `<article><b>${x.f}</b>${diagram(x, x.solution)}<h3>${x.shape}</h3><strong>${x.angle}</strong><p>${x.bp} bonding · ${x.lp} lone</p>${x.a === "A" ? "Model only" : `<button onclick="builderFromGuide(${bank.indexOf(x)})">Practise ${icon("next")}</button>`}</article>`,
        )
        .join("")}</div>`,
  )
  .join("")}`;
  explore();
}
function builderFromGuide(i) {
  nav("Builder");
  builder(bank[i]);
  window.scrollTo(0, 0);
}
const shuffled = (a) => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const pair = (x) => x.bp + " bonding, " + x.lp + " lone";
let qNo = 0,
  right = 0,
  last;
function quiz() {
  const x = pick(
    (Math.random() < 0.6 ? examples.slice(0, 13) : core).filter(
      (x) => x !== last,
    ),
  );
  last = x;
  const [title, prompt, answer, pool] = pick([
    [x.f, "What is the molecular shape?", x.shape, shapes],
    [
      x.f,
      "Which best describes the characteristic bond angle(s)?",
      x.angle,
      angles,
    ],
    [
      x.f,
      "How many bonding regions and lone pairs surround " + x.a + "?",
      pair(x),
      examples.map(pair),
    ],
    [pair(x), "Which molecular shape do these pairs give?", x.shape, shapes],
    [
      x.f,
      "What is the electron arrangement, including lone pairs?",
      families[x.n],
      families.slice(2),
    ],
    ["", "Name the molecular shape shown below.", x.shape, shapes],
  ]);
  const choices = shuffled([
    answer,
    ...shuffled(pool.filter((t) => t !== answer)).slice(0, 3),
  ]);
  main.innerHTML =
    heading(
      "Quick quiz",
      "Practise as many questions as you like. Each answer includes a worked explanation.",
    ) +
    `
<section class="quiz"><div class="top"><b>Question ${qNo + 1}</b><span>${right} / ${qNo} correct</span></div><h1>${title}</h1><h2>${prompt}</h2>${title ? "" : diagram(x, x.solution)}<div class="answers">${choices.map((t) => "<button>" + t + "</button>").join("")}</div><div id="feedback" aria-live="polite"></div></section>`;
  const buttons = document.querySelectorAll(".answers button");
  buttons.forEach(
    (btn, i) =>
      (btn.onclick = () => {
        let ok = choices[i] === answer;
        qNo++;
        if (ok) {
          right++;
          streak++;
        } else streak = 0;
        score();
        $(".quiz .top span").textContent = right + " / " + qNo + " correct";
        buttons.forEach((b, j) => {
          b.disabled = true;
          if (choices[j] === answer) b.className = "good";
          else if (j === i) b.className = "bad";
        });
        $("#feedback").innerHTML =
          `<p><b>${ok ? "Correct!" : "Answer — " + answer} · ${x.f}</b> ${reason(x)}</p><button class="primary" onclick="quiz()">Next question ${icon("next")}</button>`;
      }),
  );
}
initTheme();
score();
nav(mode);
