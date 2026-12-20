import { useEffect } from "react";

const SELECTOR =
  ".reveal-left, .reveal-right, .reveal-top, .reveal-bottom, .fade-reveal";

const useScrollReveal = (active, pathname, trigger, stagger = 80) => {
  useEffect(() => {
    if (!active) return;

    const targets = document.querySelectorAll(SELECTOR);

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const siblings = Array.from(
              el.parentElement?.querySelectorAll(SELECTOR) ?? []
            );
            const index = siblings.indexOf(el);
            el.style.animationDelay = `${Math.max(index, 0) * stagger}ms`;
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [active, pathname, trigger, stagger]);
};

export default useScrollReveal;