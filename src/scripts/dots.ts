/**
 * Interactive dot field behind the hero. Dots drift on a slow wave and
 * brighten / push away from the pointer. Pauses when off screen.
 */
export function dotField(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const GAP = 26;
  const RADIUS = 180;
  let w = 0;
  let h = 0;
  let dpr = 1;
  let cols = 0;
  let rows = 0;
  let raf = 0;
  let visible = true;
  const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width;
    h = r.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(w / GAP) + 1;
    rows = Math.ceil(h / GAP) + 1;
  };

  const draw = (t: number) => {
    raf = requestAnimationFrame(draw);
    if (!visible) return;
    pointer.x += (pointer.tx - pointer.x) * 0.12;
    pointer.y += (pointer.ty - pointer.y) * 0.12;
    ctx.clearRect(0, 0, w, h);
    const time = t * 0.0006;
    const ox = (w - (cols - 1) * GAP) / 2;

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        let x = ox + i * GAP;
        let y = j * GAP;
        const wave = Math.sin(i * 0.35 + time) * Math.cos(j * 0.3 + time * 0.8);
        let a = 0.1 + wave * 0.05;
        let r = 0.9;

        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const d = Math.hypot(dx, dy);
        if (d < RADIUS) {
          const f = 1 - d / RADIUS;
          const push = f * f * 14;
          x += (dx / (d || 1)) * push;
          y += (dy / (d || 1)) * push;
          a += f * 0.55;
          r += f * 0.9;
        }

        ctx.fillStyle = d < RADIUS * 0.6 ? `rgba(150,168,255,${a})` : `rgba(255,255,255,${a})`;
        ctx.beginPath();
        ctx.arc(x, y + wave * 2, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  const host = canvas.parentElement!;
  host.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.tx = e.clientX - r.left;
    pointer.ty = e.clientY - r.top;
    if (pointer.x < -1000) {
      pointer.x = pointer.tx;
      pointer.y = pointer.ty;
    }
  });
  host.addEventListener('pointerleave', () => {
    pointer.tx = pointer.ty = -9999;
  });

  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  resize();
  raf = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(raf);
}
