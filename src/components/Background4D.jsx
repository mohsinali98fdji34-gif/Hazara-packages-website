import React, { useEffect, useState } from "react";

const LIVE_SPOTS = [
  {
    cls: "hp-live-spot-1 -top-16 -left-16 h-[310px] w-[310px] sm:h-[500px] sm:w-[500px]",
    bg: "radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(0,242,234,0.78) 26%, rgba(37,99,235,0.62) 56%, transparent 74%)",
  },
  {
    cls: "hp-live-spot-2 top-[18%] -right-16 h-[320px] w-[320px] sm:h-[510px] sm:w-[510px]",
    bg: "radial-gradient(circle, rgba(224,242,254,0.9) 0%, rgba(99,102,241,0.72) 28%, rgba(14,165,233,0.58) 56%, transparent 74%)",
  },
  {
    cls: "hp-live-spot-3 top-[46%] -left-16 h-[300px] w-[300px] sm:h-[480px] sm:w-[480px]",
    bg: "radial-gradient(circle, rgba(253,224,71,0.72) 0%, rgba(16,185,129,0.56) 32%, rgba(29,78,216,0.58) 60%, transparent 74%)",
  },
  {
    cls: "hp-live-spot-4 bottom-[-40px] right-[4%] h-[320px] w-[320px] sm:h-[500px] sm:w-[500px]",
    bg: "radial-gradient(circle, rgba(165,243,252,0.9) 0%, rgba(37,99,235,0.76) 36%, rgba(99,102,241,0.48) 64%, transparent 76%)",
  },
];

const LASER_BEAMS = [
  {
    cls: "hp-live-laser-a top-[5%]",
    h: "h-[28px] sm:h-[42px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(0,242,234,0.92) 34%, #ffffff 50%, rgba(37,99,235,0.92) 66%, transparent 100%)",
  },
  {
    cls: "hp-live-laser-b top-[24%]",
    h: "h-[26px] sm:h-[38px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(99,102,241,0.88) 32%, #ffffff 50%, rgba(251,191,36,0.88) 68%, transparent 100%)",
  },
  {
    cls: "hp-live-laser-c top-[43%]",
    h: "h-[32px] sm:h-[48px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(16,185,129,0.86) 32%, #ffffff 50%, rgba(56,189,248,0.92) 68%, transparent 100%)",
  },
  {
    cls: "hp-live-laser-a top-[62%]",
    h: "h-[28px] sm:h-[40px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(251,191,36,0.86) 34%, #ffffff 50%, rgba(0,242,234,0.92) 66%, transparent 100%)",
    delay: "-0.45s",
  },
  {
    cls: "hp-live-laser-b top-[81%]",
    h: "h-[28px] sm:h-[42px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(37,99,235,0.94) 34%, #ffffff 50%, rgba(34,211,238,0.9) 66%, transparent 100%)",
    delay: "-0.6s",
  },
];

const SPARK_BOLTS = [
  { left: "6%", top: "10%", color: "#00f2ea", delay: "0s", dur: "1.0s" },
  { left: "18%", top: "24%", color: "#fbbf24", delay: "0.2s", dur: "1.15s" },
  { left: "34%", top: "15%", color: "#ffffff", delay: "0.4s", dur: "0.95s" },
  { left: "52%", top: "30%", color: "#34d399", delay: "0.15s", dur: "1.1s" },
  { left: "68%", top: "12%", color: "#818cf8", delay: "0.5s", dur: "1.05s" },
  { left: "86%", top: "26%", color: "#fbbf24", delay: "0.25s", dur: "1.2s" },
  { left: "12%", top: "52%", color: "#ffffff", delay: "0.45s", dur: "1.0s" },
  { left: "28%", top: "68%", color: "#00f2ea", delay: "0.1s", dur: "1.1s" },
  { left: "46%", top: "58%", color: "#38bdf8", delay: "0.55s", dur: "1.05s" },
  { left: "64%", top: "74%", color: "#34d399", delay: "0.35s", dur: "0.95s" },
  { left: "80%", top: "56%", color: "#00f2ea", delay: "0.18s", dur: "1.15s" },
  { left: "92%", top: "78%", color: "#ffffff", delay: "0.42s", dur: "1.0s" },
];

export default function Background4D({ reducedMotion = false }) {
  const [hidden, setHidden] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);

    let idleId = null;
    let timerId = null;
    const activate = () => setReady(true);
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(activate, { timeout: 180 });
    } else {
      timerId = window.setTimeout(activate, 140);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVis);
      if (idleId !== null && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, []);

  if (reducedMotion) return null;

  return (
    <div
      className={`fixed inset-0 z-0 pointer-events-none overflow-hidden bg-gradient-to-b from-[#051748] via-[#0d38a6] to-[#051748] ${
        hidden ? "hp-offscreen-paused" : ""
      }`}
      style={{ contain: "strict", transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      {ready && (
        <>
          {/* Fast Spinning 5D Gemstone Dual-Prism Aurora Sweep */}
          <div
            className="hp-live-aura pointer-events-none absolute left-1/2 top-1/2 h-[118vmax] w-[118vmax] opacity-80"
            style={{
              background:
                "conic-gradient(from 0deg, rgba(0,242,234,0.78) 0deg, rgba(255,255,255,0.68) 32deg, rgba(37,99,235,0.92) 78deg, transparent 118deg, rgba(16,185,129,0.68) 158deg, rgba(251,191,36,0.68) 198deg, rgba(255,255,255,0.65) 235deg, transparent 272deg, rgba(99,102,241,0.82) 318deg, rgba(0,242,234,0.78) 360deg)",
            }}
          />

          {/* Counter-Rotating 5D Diamond Prism Cross-Beam Layer (Desktop/Tablet only for 60fps Mobile) */}
          <div
            className="hidden sm:block hp-live-aura-reverse pointer-events-none absolute left-1/2 top-1/2 h-[108vmax] w-[108vmax] opacity-55"
            style={{
              background:
                "conic-gradient(from 90deg, transparent 0deg, rgba(56,189,248,0.72) 28deg, rgba(255,255,255,0.75) 42deg, transparent 72deg, rgba(99,102,241,0.65) 140deg, rgba(0,242,234,0.76) 175deg, transparent 215deg, rgba(251,191,36,0.62) 275deg, rgba(255,255,255,0.7) 295deg, transparent 360deg)",
            }}
          />

      {/* Desktop 5D Spatial Perspective Depth Grid */}
      <div
        className="hidden md:block pointer-events-none absolute inset-x-[-20%] bottom-[-18%] h-[58vh] opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56,189,248,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.4) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          transform: "perspective(680px) rotateX(64deg)",
          maskImage: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)",
        }}
      />

      {/* Fast Moving Neon Plasma Light Spotlights */}
      {LIVE_SPOTS.map((sp, i) => (
        <div
          key={i}
          className={`pointer-events-none absolute rounded-full ${sp.cls}`}
          style={{ background: sp.bg }}
        />
      ))}

      {/* High-Speed Diagonal TikTok / Concert Laser Light Beams Zipping Across Viewport */}
      {LASER_BEAMS.map((beam, i) => (
        <div
          key={i}
          className={`pointer-events-none absolute left-[-40%] w-[180%] ${beam.h} ${beam.cls} ${
            i >= 3 ? "hidden sm:block" : ""
          }`}
          style={{
            background: beam.bg,
            animationDelay: beam.delay || "0s",
          }}
        />
      ))}

      {/* Fast Shooting Luminous Energy Sparks (Zero box-shadow paint cost) */}
      {SPARK_BOLTS.map((sp, i) => (
        <span
          key={i}
          className={`hp-live-spark pointer-events-none absolute h-5 w-5 rounded-full sm:h-6 sm:w-6 ${
            i % 2 === 1 ? "hidden sm:block" : ""
          }`}
          style={{
            left: sp.left,
            top: sp.top,
            animationDelay: sp.delay,
            animationDuration: sp.dur,
            background: `radial-gradient(circle, #ffffff 0%, ${sp.color} 38%, transparent 74%)`,
          }}
        />
      ))}
        </>
      )}
    </div>
  );
}
