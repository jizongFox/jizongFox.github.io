// The year sections in index.html are the single source for both views.
const areas = [
  ["vision", "3D Vision & Reconstruction"],
  ["gaussian-splatting", "Gaussian Splatting"],
  ["segmentation", "Medical Image Segmentation"],
  ["semi-supervised", "Semi-Supervised Learning"],
  ["representations", "Representation Learning & Clustering"],
  ["optimization", "Optimization & Constraints"],
  ["photonics", "Silicon Photonics"],
  ["optical-communications", "Optical Communications"],
  ["signal-processing", "Signal Processing"],
];

function groupByArea() {
  const jumpList = document.querySelector(".jump-list");
  const years = document.querySelectorAll("main > section");
  const papers = document.querySelectorAll("main .publications > li");
  const links = document.createDocumentFragment();
  const sections = document.createDocumentFragment();

  for (const [id, label] of areas) {
    const list = document.createElement("ul");
    list.className = "publications";

    for (const paper of papers) {
      if (!paper.dataset.areas?.split(" ").includes(id)) continue;

      const copy = paper.cloneNode(true);
      const year = document.createElement("time");
      year.textContent = paper.closest("section").querySelector("h2").textContent;
      copy.prepend(year);
      list.append(copy);
    }

    if (!list.childElementCount) continue;

    const link = document.createElement("a");
    link.href = "#" + id;
    link.textContent = label;
    links.append(link);

    const section = document.createElement("section");
    section.id = id;
    const heading = document.createElement("h2");
    heading.id = "area-" + id;
    heading.textContent = label;
    section.setAttribute("aria-labelledby", heading.id);
    section.append(heading, list);
    sections.append(section);
  }

  jumpList.setAttribute("aria-label", "Jump to research area");
  jumpList.replaceChildren(links);
  years[0].before(sections);
  years.forEach(section => section.remove());
  document.body.classList.add("by-area");
}

const grouping = document.querySelector(".grouping");
if (new URLSearchParams(location.search).get("by") === "area") {
  groupByArea();
  grouping.querySelector("[aria-current]").removeAttribute("aria-current");
  grouping.querySelector('a[href="?by=area"]').setAttribute("aria-current", "page");
}
grouping.hidden = false;
