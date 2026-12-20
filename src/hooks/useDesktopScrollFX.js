import { useEffect, useRef, useState } from "react";

/**
 * Desktop-only (>= 768px) scroll animations:
 * - Top 5D scroll progress bar (rAF GPU scaleX, zero React re-renders)
 * - Subtle Hero 3D parallax glide while scrolling past hero
 * - Back-to-top button visibility state
 * - IntersectionObserver 3D scroll-reveal for [data-hp-reveal] elements
 *
 * Mobile (< 768px) returns immediately with zero listeners and zero DOM changes.
 */
export function useDesktopScrollFX({ view, revealKey }) {
  const progressBarRef = useRef(null);
  const heroParallaxRef = useRef(null);
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || view !== "store") return;
    const desktopMq = window.matchMedia("(min-width: 768px)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!desktopMq.matches || reduceMq.matches) {
      setShowBackTop(false);
      return;
    }

    let rafId = 0;
    let lastTopState = false;

    const updateScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollY / maxScroll));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (heroParallaxRef.current) {
        const clamped = Math.min(460, scrollY);
        const shiftY = (clamped * 0.08).toFixed(1);
        const tilt = Math.min(4.5, clamped * 0.01).toFixed(2);
        heroParallaxRef.current.style.transform =
          clamped > 4
            ? `perspective(1200px) translate3d(0, ${shiftY}px, 0) rotateX(${tilt}deg)`
            : "";
      }

      const nextShowTop = scrollY > 460;
      if (nextShowTop !== lastTopState) {
        lastTopState = nextShowTop;
        setShowBackTop(nextShowTop);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (heroParallaxRef.current) heroParallaxRef.current.style.transform = "";
    };
  }, [view]);

  useEffect(() => {
    if (typeof window === "undefined" || view !== "store") return;
    const desktopMq = window.matchMedia("(min-width: 768px)");
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const nodes = Array.from(document.querySelectorAll("[data-hp-reveal]"));
    if (!desktopMq.matches || reduceMq.matches || typeof IntersectionObserver === "undefined") {
      nodes.forEach((el) => el.classList.add("hp-in-view"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("hp-in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -36px 0px", threshold: 0.05 }
    );

    const vh = window.innerHeight || 820;
    const attachReveal = (el) => {
      if (el.classList.contains("hp-in-view")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add("hp-in-view");
      } else {
        io.observe(el);
      }
    };

    nodes.forEach(attachReveal);

    let mo;
    if (typeof MutationObserver !== "undefined") {
      mo = new MutationObserver(() => {
        document.querySelectorAll("[data-hp-reveal]:not(.hp-in-view)").forEach(attachReveal);
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      io.disconnect();
      if (mo) mo.disconnect();
    };
  }, [view, revealKey]);

  return { progressBarRef, heroParallaxRef, showBackTop };
}
