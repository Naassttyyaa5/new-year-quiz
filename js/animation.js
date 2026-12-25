"use strict";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const introFrames = document.querySelector("#intro-frames");

function playIntro(canvas) {
  const block = canvas.parentElement;
  const sprite = window.matchMedia("(min-width: 768px)").matches
    ? introSprites.desktop : introSprites.mobile;
  const context = canvas.getContext("2d");
  if (!context) return;

  let sheets;
  let current = 0;
  let startTime;

  function draw() {
    const bounds = canvas.getBoundingClientRect();
    const density = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(bounds.width * density));
    const height = Math.max(1, Math.round(bounds.height * density));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    context.clearRect(0, 0, width, height);

    const [, sx, sy, frameWidth, frameHeight, frameX, frameY, sheetIndex] = sprite.frames[current];
    if (!frameWidth) return;

    const scale = Math.min(width / sprite.width, height / sprite.height);
    const drawnWidth = frameWidth * scale;
    const left = frameX / Math.max(1, sprite.width - frameWidth) * (width - drawnWidth);
    const top = (height - sprite.height * scale) / 2 + frameY * scale;
    context.drawImage(sheets[sheetIndex], sx, sy, frameWidth, frameHeight,
      left, top, drawnWidth, frameHeight * scale);
  }

  function tick(now) {
    startTime ??= now;
    const elapsed = now - startTime;
    while (current + 1 < sprite.frames.length && sprite.frames[current + 1][0] <= elapsed) {
      current++;
    }
    draw();
    if (elapsed < sprite.duration) window.requestAnimationFrame(tick);
  }

  block.classList.add("intro__animation--pending");
  const loads = sprite.sources.map(source => new Promise((resolve, reject) => {
    const sheet = new Image();
    sheet.addEventListener("load", () => resolve(sheet), { once: true });
    sheet.addEventListener("error", reject, { once: true });
    sheet.src = source;
  }));

  Promise.all(loads).then(loadedSheets => {
    sheets = loadedSheets;
    canvas.hidden = false;
    block.classList.remove("intro__animation--pending");
    block.classList.add("intro__animation--playing");
    window.addEventListener("resize", draw);
    window.requestAnimationFrame(tick);
  }).catch(() => {
    block.classList.remove("intro__animation--pending");
  });
}

if (introFrames && !reducedMotion) playIntro(introFrames);

const resultCard = document.querySelector('#result[data-ready="true"]');
if (resultCard) {
  const transition = document.querySelector("#result-transition");
  const frames = document.querySelector("#result-frames");
  const footer = document.querySelector("#result-footer");
  let revealed = false;
  let timeout;

  function revealResult() {
    if (revealed) return;
    revealed = true;
    window.clearTimeout(timeout);
    transition.hidden = true;
    footer.hidden = false;
    resultCard.hidden = false;
    document.querySelector("#role-title").focus({ preventScroll: true });
  }

  if (reducedMotion) {
    revealResult();
  } else {
    transition.hidden = false;
    frames.addEventListener("load", () => {
      if (revealed) return;
      window.clearTimeout(timeout);
      timeout = window.setTimeout(revealResult, Number(frames.dataset.duration));
    }, { once: true });
    frames.addEventListener("error", revealResult, { once: true });
    timeout = window.setTimeout(revealResult, 4500);
    frames.src = frames.dataset.src;
  }
}
