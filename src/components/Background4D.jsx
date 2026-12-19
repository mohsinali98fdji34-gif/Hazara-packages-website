import React, { useEffect, useState } from "react";

const LIVE_SPOTS = [
  {
    cls: "hp-live-spot-1 -top-16 -left-16 h-[290px] w-[290px] sm:h-[460px] sm:w-[460px]",
    bg: "radial-gradient(circle, rgba(255,255,255,0.82) 0%, rgba(0,242,234,0.65) 28%, rgba(37,99,235,0.55) 56%, transparent 74%)",
  },
  {
    cls: "hp-live-spot-2 top-[20%] -right-16 h-[300px] w-[300px] sm:h-[480px] sm:w-[480px]",
    bg: "radial-gradient(circle, rgba(224,242,254,0.82) 0%, rgba(56,189,248,0.68) 28%, rgba(29,78,216,0.56) 56%, transparent 74%)",
  },
  {
    cls: "hp-live-spot-3 top-[48%] -left-16 h-[280px] w-[280px] sm:h-[450px] sm:w-[450px]",
    bg: "radial-gradient(circle, rgba(253,224,71,0.56) 0%, rgba(56,189,248,0.52) 34%, rgba(29,78,216,0.54) 60%, transparent 74%)",
  },
  {
    cls: "hp-live-spot-4 bottom-[-40px] right-[4%] h-[300px] w-[300px] sm:h-[470px] sm:w-[470px]",
    bg: "radial-gradient(circle, rgba(125,211,252,0.84) 0%, rgba(37,99,235,0.72) 38%, rgba(14,165,233,0.42) 64%, transparent 76%)",
  },
];

const LASER_BEAMS = [
  {
    cls: "hp-live-laser-a top-[6%]",
    h: "h-[26px] sm:h-[38px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(0,242,234,0.82) 35%, #ffffff 50%, rgba(37,99,235,0.88) 65%, transparent 100%)",
  },
  {
    cls: "hp-live-laser-b top-[27%]",
    h: "h-[22px] sm:h-[34px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.82) 32%, #ffffff 50%, rgba(251,191,36,0.78) 68%, transparent 100%)",
  },
  {
    cls: "hp-live-laser-c top-[44%]",
    h: "h-[28px] sm:h-[42px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(14,165,233,0.86) 34%, #ffffff 50%, rgba(59,130,246,0.85) 66%, transparent 100%)",
  },
  {
    cls: "hp-live-laser-a top-[64%]",
    h: "h-[24px] sm:h-[36px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(251,191,36,0.72) 35%, #ffffff 50%, rgba(0,242,234,0.85) 65%, transparent 100%)",
    delay: "-0.75s",
  },
  {
    cls: "hp-live-laser-b top-[83%]",
    h: "h-[24px] sm:h-[36px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(37,99,235,0.88) 34%, #ffffff 50%, rgba(56,189,248,0.84) 66%, transparent 100%)",
    delay: "-0.9s",
  },
];

const SPARK_BOLTS = [
  { left: "6%", top: "10%", color: "#00f2ea", delay: "0s", dur: "1.5s" },
  { left: "18%", top: "24%", color: "#fbbf24", delay: "0.3s", dur: "1.8s" },
  { left: "34%", top: "15%", color: "#ffffff", delay: "0.6s", dur: "1.4s" },
  { left: "52%", top: "30%", color: "#38bdf8", delay: "0.2s", dur: "1.7s" },
  { left: "68%", top: "12%", color: "#60a5fa", delay: "0.8s", dur: "1.6s" },
  { left: "86%", top: "26%", color: "#fbbf24", delay: "0.4s", dur: "1.9s" },
  { left: "12%", top: "52%", color: "#ffffff", delay: "0.7s", dur: "1.5s" },
  { left: "28%", top: "68%", color: "#00f2ea", delay: "0.1s", dur: "1.7s" },
  { left: "46%", top: "58%", color: "#93c5fd", delay: "0.9s", dur: "1.6s" },
  { left: "64%", top: "74%", color: "#38bdf8", delay: "0.5s", dur: "1.4s" },
  { left: "80%", top: "56%", color: "#00f2ea", delay: "0.25s", dur: "1.8s" },
  { left: "92%", top: "78%", color: "#ffffff", delay: "0.65s", dur: "1.5s" },
];

export default function Background4D({ reducedMotion = false }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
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
      {/* Fast Spinning 5D Royal Blue + Ice Cyan + Gold Aurora Sweep */}
      <div
        className="hp-live-aura pointer-events-none absolute left-1/2 top-1/2 h-[115vmax] w-[115vmax] opacity-70"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(0,242,234,0.68) 0deg, rgba(255,255,255,0.58) 38deg, rgba(37,99,235,0.88) 85deg, transparent 125deg, rgba(56,189,248,0.72) 170deg, rgba(251,191,36,0.54) 210deg, rgba(255,255,255,0.55) 245deg, transparent 280deg, rgba(29,78,216,0.85) 325deg, rgba(0,242,234,0.68) 360deg)",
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
    </div>
  );
}
