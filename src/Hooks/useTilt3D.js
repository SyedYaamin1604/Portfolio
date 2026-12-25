import { useEffect } from "react";

// Tilts any element marked with data-tilt towards the pointer.
// Uses the CSS `rotate` property, so it does not clash with the reveal animations.
const useTilt3D = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = null;

    // Sections swing up from a tilted position as they scroll into view
    const scroll = () => {
      const h = window.innerHeight;
      document.querySelectorAll("[data-scroll]").forEach((el) => {
        const p = Math.min(Math.max((h - el.getBoundingClientRect().top) / (h * 0.6), 0), 1);
        el.style.transform = p === 1 ? "" : `perspective(1200px) rotateX(${(1 - p) * 35}deg) scale(${0.85 + p * 0.15})`;
        el.style.transformOrigin = "top center";
      });
      const bar = document.querySelector(".scroll-bar");
      const max = document.documentElement.scrollHeight - h;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener("scroll", scroll, { passive: true });

    const reset = () => {
      if (active) active.style.rotate = "";
      active = null;
    };

    const move = (e) => {
      const el = e.target.closest?.("[data-tilt]");
      if (el !== active) reset();
      if (!el) return;
      active = el;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.parentElement.style.perspective = "900px";
      el.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y) * 18}deg`;
    };

    document.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      reset();
      window.removeEventListener("scroll", scroll);
    };
  }, []);
};

export default useTilt3D;
