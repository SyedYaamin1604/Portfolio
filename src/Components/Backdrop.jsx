import { useEffect, useRef } from "react";

// Rotating 3D particle network: turns with scroll, leans toward the pointer
const Backdrop = () => {
  const canvas = useRef(null);
  const glow = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = canvas.current;
    const ctx = c.getContext("2d");
    const count = window.innerWidth < 640 ? 70 : 150;
    const points = Array.from({ length: count }, () => [
      Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1,
    ]);
    let frame, mx = 0, my = 0;

    const resize = () => {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    };
    const move = (e) => {
      mx = e.clientX / c.width - 0.5;
      my = e.clientY / c.height - 0.5;
      glow.current.style.translate = `${e.clientX}px ${e.clientY}px`;
    };

    const draw = (time) => {
      const { width: w, height: h } = c;
      const a = time * 0.00006 + window.scrollY * 0.0012 + mx * 0.6;
      const b = my * 0.5;
      ctx.clearRect(0, 0, w, h);
      const flat = points.map(([x, y, z]) => {
        const x1 = x * Math.cos(a) - z * Math.sin(a);
        const z1 = x * Math.sin(a) + z * Math.cos(a);
        const y1 = y * Math.cos(b) - z1 * Math.sin(b);
        const z2 = y * Math.sin(b) + z1 * Math.cos(b);
        const s = 2.4 / (2.8 + z2);
        return [w / 2 + x1 * w * 0.6 * s, h / 2 + y1 * h * 0.6 * s, s];
      });
      flat.forEach(([x, y, s], i) => {
        ctx.fillStyle = `rgba(59,178,246,${Math.min(s * 0.6, 1)})`;
        ctx.beginPath();
        ctx.arc(x, y, s * 1.8, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < flat.length; j++) {
          const d = Math.hypot(x - flat[j][0], y - flat[j][1]);
          if (d < 110) {
            ctx.strokeStyle = `rgba(59,178,246,${(1 - d / 110) * 0.35})`;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(flat[j][0], flat[j][1]);
            ctx.stroke();
          }
        }
      });
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <div className="backdrop" aria-hidden="true">
      <canvas ref={canvas} />
      <div className="cursor-glow" ref={glow} />
    </div>
  );
};

export default Backdrop;
