// Positions are numbered clockwise around each fixed projection.
const layouts = {
  2: [
    [-150, 0],
    [150, 0],
  ],
  3: [
    [0, -128],
    [126, 73],
    [-126, 73],
  ],
  4: [
    [0, -130],
    [143, 54],
    [-32, 119],
    [-137, 36],
  ],
  5: [
    [0, -135],
    [122, -52],
    [122, 56],
    [0, 135],
    [-155, 0],
  ],
  6: [
    [0, -135],
    [133, -55],
    [133, 55],
    [0, 135],
    [-133, 55],
    [-133, -55],
  ],
};
const styles = { 2: "ss", 3: "sss", 4: "sswd", 5: "sdwss", 6: "sdwswd" };
const families = [
  "",
  "",
  "linear",
  "trigonal planar",
  "tetrahedral",
  "trigonal bipyramidal",
  "octahedral",
];
// total regions, lone pair positions, molecular shape, characteristic angles, examples
const rows = [
  [2, [], "Linear", "180°", "BeCl₂ CO₂ CS₂ BeF₂"],
  [3, [], "Trigonal planar", "120°", "BF₃ BCl₃ SO₃ BH₃"],
  [3, [0], "Bent", "≈119°", "SO₂"],
  [4, [], "Tetrahedral", "109.5°", "CH₄ NH₄⁺ CCl₄ SiCl₄ BF₄⁻ SiH₄ CF₄"],
  [4, [0], "Trigonal pyramidal", "107°", "NH₃ H₃O⁺ NF₃ PCl₃"],
  [4, [0, 3], "Bent", "104.5°", "H₂O OF₂ H₂S"],
  [5, [], "Trigonal bipyramidal", "90°, 120°", "PCl₅ PF₅ AsF₅"],
  [5, [4], "See-saw", "<90°, <120°", "SF₄ SeF₄"],
  [5, [1, 2], "T-shaped", "<90°", "BrF₃ ClF₃"],
  [5, [1, 2, 4], "Linear", "180°", "XeF₂ I₃⁻ ICl₂⁻"],
  [6, [], "Octahedral", "90°", "SF₆ PF₆⁻ SiF₆²⁻ SeF₆"],
  [6, [3], "Square pyramidal", "90°", "BrF₅ IF₅ ClF₅"],
  [6, [0, 3], "Square planar", "90°", "XeF₄ ICl₄⁻ BrF₄⁻"],
  [6, [0, 3, 4], "T-shaped", "90°", "AX₃E₃"],
  [6, [1, 2, 4, 5], "Linear", "180°", "AX₂E₄"],
];
const names =
  "Beryllium chloride|Carbon dioxide|Carbon disulfide|Beryllium fluoride|Boron trifluoride|Boron trichloride|Sulfur trioxide|Borane|Sulfur dioxide|Methane|Ammonium|Carbon tetrachloride|Silicon tetrachloride|Tetrafluoroborate|Silane|Carbon tetrafluoride|Ammonia|Hydronium|Nitrogen trifluoride|Phosphorus trichloride|Water|Oxygen difluoride|Hydrogen sulfide|Phosphorus pentachloride|Phosphorus pentafluoride|Arsenic pentafluoride|Sulfur tetrafluoride|Selenium tetrafluoride|Bromine trifluoride|Chlorine trifluoride|Xenon difluoride|Triiodide|Dichloroiodate(I)|Sulfur hexafluoride|Hexafluorophosphate|Hexafluorosilicate|Selenium hexafluoride|Bromine pentafluoride|Iodine pentafluoride|Chlorine pentafluoride|Xenon tetrafluoride|Tetrachloroiodate(III)|Tetrafluorobromate(III)|Model only|Model only".split(
    "|",
  );
const specific = {
  "H₃O⁺": "≈113°",
  "NF₃": "≈102°",
  "PCl₃": "≈100°",
  "OF₂": "≈103°",
  "H₂S": "≈92°",
};
let serial = 0;
const bank = rows.flatMap(([n, lp, shape, angle, list], row) =>
  list.split(" ").map((f) => {
    let [a, x] = f.match(/[A-Z][a-z]?/g);
    if (f === "H₂O" || f === "H₃O⁺" || f === "H₂S") [a, x] = [x, a];
    const double = ["SO₂", "CO₂", "CS₂", "SO₃"].includes(f);
    const solution = [...styles[n]].map((s, i) =>
      lp.includes(i) ? "l" : row === 5 ? "s" : double ? "b" : s,
    );
    return {
      f,
      a,
      x: x || a,
      n,
      row,
      name: names[serial++],
      lp: lp.length,
      bp: n - lp.length,
      shape,
      angle: specific[f] || angle,
      solution,
      double,
    };
  }),
);
const examples = rows.map((_, i) => bank.find((m) => m.row === i));
const core = bank.filter((m) => m.a !== "A" && !specific[m.f]);
const shapes = [...new Set(bank.map((m) => m.shape))];
const angles = [...new Set(core.map((m) => m.angle))];
