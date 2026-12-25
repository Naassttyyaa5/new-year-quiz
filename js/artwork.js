"use strict";

const desktopArtwork = window.matchMedia("(min-width: 768px)");
const currentArtwork = new WeakMap();

function loadArtwork(container, sources = [container.dataset.asset]) {
  const img = new Image();
  img.className = "art-file";
  img.alt = "";
  currentArtwork.set(container, img);
  let sourceIndex = 0;

  img.addEventListener("load", () => {
    if (currentArtwork.get(container) !== img) return;
    container.querySelector(".art-file")?.remove();
    container.classList.add("art--has-file");
    container.classList.toggle("art--desktop-file", sources[sourceIndex] === "ballsD.png");
    container.append(img);
  }, { once: true });
  img.addEventListener("error", () => {
    if (currentArtwork.get(container) !== img) return;
    sourceIndex++;
    if (sourceIndex < sources.length) img.src = `img/${sources[sourceIndex]}`;
  });
  img.src = `img/${sources[0]}`;
}

for (const container of document.querySelectorAll("[data-asset]")) {
  if (!container.classList.contains("garland")) {
    loadArtwork(container);
    continue;
  }

  const updateGarland = () => {
    container.querySelector(".art-file")?.remove();
    container.classList.remove("art--has-file", "art--desktop-file");
    const sources = desktopArtwork.matches
      ? ["ballsD.png", "balls.png", "шары.png"]
      : ["balls.png", "шары.png"];
    loadArtwork(container, sources);
  };
  desktopArtwork.addEventListener("change", updateGarland);
  updateGarland();
}
