/* Home hero: cubes shift with the pointer (two depth layers) and a soft spotlight follows it.
   Mouse/pen only, skipped for "reduce motion". Runs one rAF loop that stops once everything settles. */
(function () {
  const hero = document.querySelector('.hero-diffusion');
  const far = hero && hero.querySelector('.cube-layer-far');
  const near = hero && hero.querySelector('.cube-layer-near');
  const spot = hero && hero.querySelector('.hero-spot');
  if (!hero || !far || !near || !spot) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const FAR = 12, NEAR = 26;       // max px each layer travels; opposite directions read as depth
  const EASE = 0.08;               // lower = floatier

  let tx = 0, ty = 0;              // target, -1..1 across the viewport
  let cx = 0, cy = 0;              // current (eased)
  let sx = 0, sy = 0;              // spotlight position in px, relative to hero
  let px = 0, py = 0;              // last pointer position (viewport)
  let raf = 0;

  function frame() {
    raf = 0;
    cx += (tx - cx) * EASE;
    cy += (ty - cy) * EASE;

    const r = hero.getBoundingClientRect();
    const gx = px - r.left, gy = py - r.top;
    sx += (gx - sx) * 0.18;
    sy += (gy - sy) * 0.18;

    far.style.transform = 'translate3d(' + (cx * -FAR).toFixed(2) + 'px,' + (cy * -FAR).toFixed(2) + 'px,0)';
    near.style.transform = 'translate3d(' + (cx * NEAR).toFixed(2) + 'px,' + (cy * NEAR).toFixed(2) + 'px,0)';
    spot.style.transform = 'translate3d(' + sx.toFixed(1) + 'px,' + sy.toFixed(1) + 'px,0)';

    const moving = Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001 ||
                   Math.abs(gx - sx) > 0.5 || Math.abs(gy - sy) > 0.5;
    if (moving) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  hero.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch' || reduce.matches) return;
    const first = !spot.classList.contains('on');
    px = e.clientX; py = e.clientY;
    tx = (px / window.innerWidth) * 2 - 1;
    ty = (py / window.innerHeight) * 2 - 1;
    if (first) {                    // jump the spotlight to the cursor instead of sliding in from the corner
      const r = hero.getBoundingClientRect();
      sx = px - r.left; sy = py - r.top;
      spot.classList.add('on');
    }
    kick();
  }, { passive: true });

  hero.addEventListener('pointerleave', function () {
    tx = 0; ty = 0;
    spot.classList.remove('on');
    kick();
  });
})();
