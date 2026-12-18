// Angles run clockwise from the positive horizontal axis in the drawing.
const wrap = (a) => ((a % 360) + 360) % 360;
const delta = (a, b) => wrap(a - b + 180) - 180;
const xy = (a, r = 140) => [
  Math.cos((a * Math.PI) / 180) * r,
  Math.sin((a * Math.PI) / 180) * r,
];
function reference(x) {
  const points =
    x.row === 5
      ? [
          [-90, -115],
          [122, 94],
          [-122, 94],
          [90, -115],
        ]
      : layouts[x.n];
  return points.map(([u, v], i) => ({
    a: wrap((Math.atan2(v, u) * 180) / Math.PI),
    t: x.solution[i],
  }));
}
function projections(x) {
  const base = reference(x);
  const variants = [base];
  function add(types, angles) {
    variants.push([...types].map((t, i) => ({ t, a: angles[i] })));
  }
  switch (x.row) {
    case 3:
      add("sswd", [0, 110, 205, 265]);
      break;
    case 4:
      add("lswd", [270, 20, 90, 160]);
      break;
    case 5:
      add("ssll", [0, 105, 180, 285]);
      break;

    case 8:
      add("sssll", [0, 90, 180, 235, 305]);
      break;
    case 9:
      add("sslll", [0, 180, 60, 120, 270]);
      break;
    case 10:
      add("sssswd", [0, 90, 180, 270, 45, 225]);
      break;
    case 11:
      add("sssswl", [0, 90, 180, 270, 45, 225]);
      break;
    case 12:
      add("ssssll", [0, 90, 180, 270, 45, 225]);
      break;
  }
  return variants;
}
// Match cyclic neighbours after removing a common rotation. Reflections
// and exchanging front/back are equivalent for these identical ligands.
function fits(actual, target) {
  const sorted = (arr) => arr.slice().sort((p, q) => p.a - q.a);
  const observed = sorted(actual);
  for (const sign of [1, -1]) {
    const ideal = sorted(target.map((p) => ({ ...p, a: wrap(sign * p.a) })));
    for (const flip of [false, true]) {
      for (let start = 0; start < ideal.length; start++) {
        const gaps = [];
        for (let i = 0; i < ideal.length; i++) {
          const q = ideal[(start + i) % ideal.length],
            p = observed[i];
          const t = flip ? { w: "d", d: "w" }[q.t] || q.t : q.t;
          if (t !== p.t) break;
          gaps.push(delta(p.a, q.a));
        }
        if (gaps.length !== ideal.length) continue;
        const residual = gaps.map((a) => delta(a, gaps[0]));
        // A generous tolerance for hand-drawn perspective and electron dots.
        const limit = ideal.length === 2 ? 8 : ideal.length === 3 ? 11 : 15;
        if (
          residual.every((a, i) =>
            residual.every(
              (b, j) =>
                Math.abs(a - b) <=
                (observed[i].t === "l" || observed[j].t === "l"
                  ? 40
                  : 2 * limit),
            ),
          )
        )
          return true;
      }
    }
  }
  return false;
}
function drawingError(x, centre, items) {
  if (!centre) return "Choose the central atom first.";
  if (centre !== x.a) return "Check which element belongs in the centre.";
  const bonds = items.filter((p) => p.t !== "l"),
    dots = items.filter((p) => p.t === "l");
  if (bonds.length !== x.bp)
    return "Check the number of attached atoms against the formula.";
  if (dots.length !== x.lp)
    return "Check the number of lone pairs on the centre.";
  if (bonds.some((p) => (p.t === "b") !== x.double))
    return "Check the bond orders.";
  if (x.shape === "Linear" && Math.abs(delta(bonds[0].a, bonds[1].a)) < 164)
    return "The two bonds need a different angle.";
  if (
    x.row === 5 &&
    Math.abs(Math.abs(delta(bonds[0].a, bonds[1].a)) - 104.5) > 17
  )
    return "Check the angle between the two bonds.";
  if (x.row === 12 && Math.abs(delta(dots[0].a, dots[1].a)) < 155)
    return "Check the separation between the lone pairs.";
  if (!projections(x).some((target) => fits(items, target)))
    return "Check the spacing and which bonds point towards or away from you.";
  return "";
}
