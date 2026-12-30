// Rectified cameras, focal length 400 px, source column 320 px.
const plot = document.querySelector(".parallax");
const depth = plot.querySelector("#point-depth");
const baseline = plot.querySelector("#baseline");
const pixels = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1 });

function updateProjection() {
  const z = depth.valueAsNumber;
  const cm = baseline.valueAsNumber;
  const disparity = 400 * (cm / 100) / z;
  plot.querySelector("#z-value").value = z.toFixed(1) + " m";
  plot.querySelector("#b-value").value = cm + " cm";
  plot.querySelector("#pixel").textContent = pixels.format(320 - disparity);
  plot.querySelector("#disparity").textContent = pixels.format(disparity);
  // The ruler spans columns 160 to 320.
  plot.style.setProperty("--shift", (100 * disparity / 160) + "%");
}

plot.querySelector(".adjust").hidden = false;
plot.querySelector(".hint span").hidden = false;
plot.addEventListener("input", updateProjection);
updateProjection();
