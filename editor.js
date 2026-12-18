let centre = "",
  cursorAngle = 270;
function setCentre(symbol) {
  if (won) return;
  centre = symbol;
  slots = [];
  historyList = [];
  draw();
}
function change(next) {
  if (won || JSON.stringify(slots) === JSON.stringify(next)) return;
  historyList.push(slots);
  slots = next;
  draw();
}
function undo() {
  if (!won && historyList.length) {
    slots = historyList.pop();
    draw();
  }
}
function editAt(a, index, drag) {
  let next = slots.slice();
  if (index >= 0 && tool === "e" && !drag) next.splice(index, 1);
  else {
    if (tool === "e" && index < 0) return;
    const point = {
      a: index >= 0 && !drag ? slots[index].a : a,
      t: drag && index >= 0 ? slots[index].t : tool,
    };
    if (
      slots.some(
        (p, i) =>
          i !== index &&
          Math.abs(delta(p.a, point.a)) <
            (p.t === "l" || point.t === "l" ? 32 : 28),
      )
    ) {
      $("#tip").textContent = "Leave more space between directions.";
      return;
    }
    if (index < 0) {
      if (slots.length >= 6) {
        $("#tip").textContent = "The builder supports up to six regions.";
        return;
      }
      next.push(point);
    } else next[index] = point;
  }
  change(next);
}
function draw() {
  clearFeedback();
  $("#undo").disabled = !historyList.length || won;
  $(".actions button:last-child").disabled = !centre || won;
  document
    .querySelectorAll("[data-tool]")
    .forEach((el) => (el.disabled = !centre || won));
  const stage = $("#drawing");
  stage.onpointerdown =
    stage.onpointermove =
    stage.onpointerup =
    stage.onpointercancel =
    stage.onkeydown =
      null;
  stage.tabIndex = centre && !won ? 0 : -1;
  if (!centre) {
    stage.innerHTML =
      '<div class="start"><h2>Choose the central atom</h2><div>' +
      [...new Set(m.f.match(/[A-Z][a-z]?/g))]
        .map((v) => `<button onclick="setCentre('${v}')">${v}</button>`)
        .join("") +
      "</div></div>";
    $("#tip").textContent = "Start with the formula above";
    return;
  }
  choose(tool);
  const x = { ...m, a: centre, x: centre === m.a ? m.x : m.a };
  function render(items) {
    stage.innerHTML = diagram(x, items, true);
  }
  render(slots);
  if (won) return;
  const locate = (e) => {
    const rect = stage.querySelector("svg").getBoundingClientRect();
    const dx = e.clientX - rect.left - rect.width / 2,
      dy = e.clientY - rect.top - rect.height / 2;
    return {
      a: wrap(Math.round((Math.atan2(dy, dx) * 36) / Math.PI) * 5),
      r: (Math.hypot(dx, dy) * 430) / rect.width,
    };
  };
  let gesture;
  stage.onpointerdown = (e) => {
    if (e.button !== 0 || gesture) return;
    e.preventDefault();
    const { a, r } = locate(e);
    const index =
      r < 42
        ? -1
        : slots.findIndex(
            (p) => Math.abs(delta(p.a, a)) < (p.t === "l" ? 15 : 13),
          );
    gesture = {
      index,
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      drag: false,
    };
    stage.setPointerCapture(e.pointerId);
  };
  stage.onpointermove = (e) => {
    if (!gesture || e.pointerId !== gesture.id) return;
    const { index, x, y } = gesture;
    if (Math.hypot(x - e.clientX, y - e.clientY) < 6 && !gesture.drag) return;
    gesture.drag = true;
    const { a } = locate(e);
    const next = slots.slice();
    if (index >= 0) next[index] = { ...next[index], a };
    else if (tool !== "e") next.push({ a, t: tool });
    render(next);
  };
  stage.onpointercancel = () => {
    gesture = null;
    render(slots);
  };
  stage.onpointerup = (e) => {
    if (!gesture || e.pointerId !== gesture.id) return;
    const { a, r } = locate(e),
      { index, drag } = gesture;
    gesture = null;
    render(slots);
    if (r < 42) return;
    editAt(a, index, drag);
  };
  stage.onkeydown = (e) => {
    if (!["ArrowLeft", "ArrowRight", "Enter", " "].includes(e.key)) return;
    e.preventDefault();
    if (e.key.startsWith("Arrow")) {
      cursorAngle = wrap(cursorAngle + (e.key === "ArrowLeft" ? -5 : 5));
      render(slots);
      const [u, v] = xy(cursorAngle, 165);
      stage
        .querySelector("svg")
        .insertAdjacentHTML(
          "beforeend",
          `<circle cx="${u}" cy="${v}" r="8" fill="var(--blue)"/>`,
        );
    } else
      editAt(
        cursorAngle,
        slots.findIndex((p) => Math.abs(delta(p.a, cursorAngle)) < 13),
        false,
      );
  };
}
function applyTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  const el = $("#theme");
  el.title = dark ? "Switch to light mode" : "Switch to dark mode";
  el.setAttribute("aria-label", el.title);
  el.innerHTML = icon(dark ? "sun" : "moon");
}
function toggleTheme() {
  applyTheme(document.documentElement.dataset.theme !== "dark");
  try {
    localStorage.setItem(
      "pairwise.theme",
      document.documentElement.dataset.theme,
    );
  } catch {}
}
function initTheme() {
  let pref;
  try {
    pref = localStorage.getItem("pairwise.theme");
  } catch {}
  applyTheme(
    pref ? pref === "dark" : matchMedia("(prefers-color-scheme: dark)").matches,
  );
}
