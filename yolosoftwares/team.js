/* A little pointer drift for the light layer.
   The animation itself is CSS; this only nudges the glows toward the cursor.
   Honours prefers-reduced-motion and does nothing on touch-only devices. */

const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const stillMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (finePointer.matches && !stillMotion.matches) {
  const root = document.documentElement;
  let frame = 0;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  const render = () => {
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;
    root.style.setProperty("--px", `${currentX.toFixed(2)}px`);
    root.style.setProperty("--py", `${currentY.toFixed(2)}px`);

    if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
      frame = requestAnimationFrame(render);
    } else {
      frame = 0;
    }
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 36;
      targetY = (event.clientY / window.innerHeight - 0.5) * 26;
      if (!frame) frame = requestAnimationFrame(render);
    },
    { passive: true },
  );
}
