const areas = [
  ["reconstruction", "3D Reconstruction"],
  ["geometry", "Geometric Vision"],
  ["medical-imaging", "Medical Imaging"],
  ["machine-learning", "Machine Learning"],
  ["photonics", "Photonics"],
];

const filters = document.querySelector(".filters");
const results = document.querySelector(".results");
const clear = document.querySelector("#clear");
const groups = [...document.querySelectorAll("main > section")].map(section => ({
  section,
  year: section.querySelector("h2").textContent.trim(),
  papers: [...section.querySelectorAll(".publications > li")],
}));
const total = groups.reduce((sum, group) => sum + group.papers.length, 0);

// Map previous filter names to the broader research areas in saved links.
const previousAreas = new Map([
  ["vision", ["reconstruction", "geometry"]],
  ["gaussian-splatting", ["reconstruction"]],
  ["segmentation", ["medical-imaging"]],
  ["semi-supervised", ["machine-learning"]],
  ["representations", ["machine-learning"]],
  ["optimization", ["geometry", "machine-learning"]],
  ["optical-communications", ["photonics"]],
  ["signal-processing", ["photonics"]],
]);
const url = new URL(location.href);
if (url.searchParams.get("by") === "area") {
  url.searchParams.delete("by");
  const oldArea = url.hash.slice(1);
  if (previousAreas.has(oldArea) || areas.some(([id]) => id === oldArea)) {
    url.searchParams.append("area", oldArea);
    url.hash = "";
  }
}

function makeChoices(container, key, options) {
  const selected = new Set();
  const initial = url.searchParams.getAll(key).flatMap(value =>
    key === "area" ? previousAreas.get(value) ?? [value] : [value]);
  const buttons = new Map();

  for (const [value, label] of [["", "All"], ...options]) {
    if (value && initial.includes(value)) selected.add(value);
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", () => {
      if (!value) selected.clear();
      else if (selected.has(value)) selected.delete(value);
      else selected.add(value);
      render();
    });
    container.append(button);
    buttons.set(value, button);
  }

  function sync() {
    url.searchParams.delete(key);
    for (const [value, button] of buttons) {
      const active = value ? selected.has(value) : selected.size === 0;
      button.setAttribute("aria-pressed", String(active));
      if (value && active) url.searchParams.append(key, value);
    }
  }
  return { selected, sync };
}

const years = makeChoices(document.querySelector("#years"), "year",
  groups.map(({ year }) => [year, year]));
const topics = makeChoices(document.querySelector("#areas"), "area", areas);

function render() {
  let count = 0;
  for (const { section, year, papers } of groups) {
    const matchesYear = !years.selected.size || years.selected.has(year);
    let visible = 0;
    for (const paper of papers) {
      const matchesArea = !topics.selected.size ||
        paper.dataset.areas?.split(/\s+/).some(id => topics.selected.has(id));
      paper.hidden = !matchesYear || !matchesArea;
      if (!paper.hidden) visible++;
    }
    section.hidden = visible === 0;
    count += visible;
  }

  const filtered = years.selected.size > 0 || topics.selected.size > 0;
  results.querySelector('[role="status"]').textContent =
    (filtered ? count + " of " : "") + total + " publications";
  clear.hidden = !filtered;
  document.querySelector("#no-results").hidden = count !== 0;
  years.sync();
  topics.sync();
  if (url.href !== location.href) history.replaceState(null, "", url);
}

clear.addEventListener("click", () => {
  years.selected.clear();
  topics.selected.clear();
  render();
  filters.querySelector("button").focus({ preventScroll: true });
});

filters.hidden = false;
results.hidden = false;
render();
