const hero = document.querySelector(".hero");
const motion = matchMedia("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)");

function moveTerrain(event) {
  const frame = hero.getBoundingClientRect();
  const x = (event.clientX - frame.left) / frame.width - 0.5;
  const y = (event.clientY - frame.top) / frame.height - 0.5;
  hero.style.setProperty("--offset-x", (x * 18).toFixed(1) + "px");
  hero.style.setProperty("--offset-y", (y * 12).toFixed(1) + "px");
}

function resetTerrain() {
  hero.style.removeProperty("--offset-x");
  hero.style.removeProperty("--offset-y");
}

function syncMotion() {
  if (motion.matches) {
    hero.addEventListener("pointermove", moveTerrain);
    hero.addEventListener("pointerleave", resetTerrain);
  } else {
    hero.removeEventListener("pointermove", moveTerrain);
    hero.removeEventListener("pointerleave", resetTerrain);
    resetTerrain();
  }
}

syncMotion();
motion.addEventListener("change", syncMotion);
