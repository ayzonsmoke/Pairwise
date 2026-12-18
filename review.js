// Choose a nearby equivalent view so the learner can compare directions.
function nearestView(x, items) {
  if (!items.length) return reference(x);
  let best,
    score = Infinity;
  const distance = (p, q) =>
    Math.abs(delta(p.a, q.a)) +
    (p.t === q.t ? 0 : p.t === "l" || q.t === "l" ? 50 : 20);
  function cost(a, b) {
    return a.reduce(
      (sum, p) => sum + Math.min(...b.map((q) => distance(p, q))),
      0,
    );
  }
  for (const view of projections(x))
    for (const sign of [1, -1])
      for (const flip of [true, false]) {
        for (let angle = 0; angle < 360; angle += 5) {
          const points = view.map(({ a, t }) => ({
            a: wrap(a * sign + angle),
            t: flip ? { w: "d", d: "w" }[t] || t : t,
          }));
          const value = cost(points, items) + cost(items, points);
          if (value < score) {
            score = value;
            best = points;
          }
        }
      }
  return best;
}
function direction(a) {
  return [
    "right",
    "lower right",
    "bottom",
    "lower left",
    "left",
    "upper left",
    "top",
    "upper right",
  ][Math.round(wrap(a) / 45) % 8];
}
function review(error) {
  const correct = error ? nearestView(m, slots) : slots;
  const yourModel = { ...m, a: centre, x: centre === m.a ? m.x : m.a };
  const notes = [];
  const bonds = slots.filter((p) => p.t !== "l"),
    pairs = slots.length - bonds.length;
  if (!centre) notes.push("Start by choosing " + m.a + " as the centre.");
  else if (centre !== m.a)
    notes.push(
      "You chose " +
        centre +
        " as the centre. Clear the drawing and choose " +
        m.a +
        " so the " +
        m.x +
        " atoms surround it.",
    );
  if (bonds.length !== m.bp)
    notes.push(
      "You attached " +
        bonds.length +
        " atoms. " +
        m.f +
        " needs " +
        m.bp +
        " around " +
        m.a +
        ".",
    );
  if (pairs !== m.lp)
    notes.push(
      "You drew " +
        pairs +
        " lone " +
        (pairs === 1 ? "pair" : "pairs") +
        ". " +
        m.a +
        " needs " +
        m.lp +
        ". " +
        (pairs < m.lp ? "Add" : "Remove") +
        " " +
        Math.abs(pairs - m.lp) +
        " pair" +
        (Math.abs(pairs - m.lp) === 1 ? "" : "s") +
        " of dots.",
    );
  const orders = bonds.filter((p) => (p.t === "b") !== m.double);
  if (orders.length)
    notes.push(
      "Change the " +
        orders.map((p) => direction(p.a)).join(" and ") +
        " bond" +
        (orders.length === 1 ? "" : "s") +
        " to " +
        (m.double ? "double" : "single") +
        " bond" +
        (orders.length === 1 ? "" : "s") +
        ". Each bond direction counts once.",
    );
  if (error && centre === m.a) {
    const remaining = correct.slice();
    const edits = [];
    for (const p of slots
      .slice()
      .sort(
        (a, b) =>
          Math.min(...correct.map((q) => Math.abs(delta(a.a, q.a)))) -
          Math.min(...correct.map((q) => Math.abs(delta(b.a, q.a)))),
      )) {
      remaining.sort(
        (a, b) => Math.abs(delta(p.a, a.a)) - Math.abs(delta(p.a, b.a)),
      );
      const q = remaining.shift();
      if (!q) {
        edits.push(
          "Remove the extra " +
            types[p.t].toLowerCase() +
            " at the " +
            direction(p.a) +
            ".",
        );
        continue;
      }
      if (q.t !== p.t && !orders.includes(p))
        edits.push(
          "At the " +
            direction(p.a) +
            ", change the " +
            types[p.t].toLowerCase() +
            " to " +
            {
              s: "a line in the page",
              w: "a solid wedge towards you",
              d: "a dashed wedge away from you",
              l: "a lone pair",
              b: "a double bond",
            }[q.t] +
            ".",
        );
      else if (Math.abs(delta(p.a, q.a)) >= 10)
        edits.push(
          "Move the " +
            direction(p.a) +
            " " +
            types[p.t].toLowerCase() +
            " about " +
            Math.round(Math.abs(delta(p.a, q.a))) +
            "° " +
            (delta(q.a, p.a) > 0 ? "clockwise" : "anticlockwise") +
            " on the page.",
        );
    }
    for (const q of remaining)
      edits.push(
        "Add " +
          {
            s: "a line",
            b: "a double bond",
            w: "a wedge",
            d: "a dashed bond",
            l: "a lone pair",
          }[q.t] +
          " at the " +
          direction(q.a) +
          ".",
      );
    notes.push(...edits);
    if (!notes.length) notes.push(error);
  }
  const fields = [
    ["bp", "Bonding regions", m.bp],
    ["lp", "Lone pairs", m.lp],
    ["shape", "Shape", m.shape],
    ["angle", "Bond angle", m.angle],
  ];
  const changes = fields.filter(
    ([id, label, v]) => $("#" + id).value !== String(v),
  );
  const yours = centre
    ? diagram(yourModel, slots, true)
    : "<div>No drawing yet</div>";
  popup(`<section class="review"><h2>Review ${m.f}</h2><div class="comparison"><figure><figcaption>Your drawing</figcaption>${yours}</figure><figure><figcaption>Correct drawing</figcaption>${diagram(m, correct, true)}</figure></div>
 <h3>${error ? "What to change" : "Your drawing is correct"}</h3>
 ${notes.length ? "<ul>" + notes.map((n) => "<li>" + n + "</li>").join("") + "</ul>" : ""}
 ${changes.map(([id, label, v]) => `<div class="correction"><b>${label}</b><span>${$("#" + id).value || "Unanswered"}</span> → <strong>${v}</strong></div>`).join("")}
 <p>${reason(m)}</p><button class="primary" id="retry" onclick="retry()">Try again</button></section>`);
  modal.scrollTop = 0;
}
function retry() {
  modal.close();
  const target = drawingError(m, centre, slots) ? $("#drawing") : $(".panel");
  target.scrollIntoView({ block: "center" });
}
let zoom = 1;
function tableZoom(change) {
  const area = $(".tableArea");
  const next = change === 0 ? 1 : Math.max(1, Math.min(5, zoom + change));
  const ratio = next / zoom;
  const left =
    (area.scrollLeft + area.clientWidth / 2) * ratio - area.clientWidth / 2;
  const top =
    (area.scrollTop + area.clientHeight / 2) * ratio - area.clientHeight / 2;
  zoom = next;
  $("#sheet").style.width = zoom * 100 + "%";
  area.scrollTo(left, top);
  $("#fit").textContent = zoom === 1 ? "Fit" : Math.round(zoom * 100) + "%";
  $("#minus").disabled = zoom === 1;
  $("#plus").disabled = zoom === 5;
}
function toggleTable(open = $("#tablePanel").hidden) {
  $("#tablePanel").hidden = !open;
  $("#tableButton").setAttribute("aria-expanded", String(open));
  if (open) $("#dismiss").focus();
  else $("#tableButton").focus({ preventScroll: true });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.open && !$("#tablePanel").hidden)
    toggleTable(false);
});
