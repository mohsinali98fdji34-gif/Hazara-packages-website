import React, { useEffect, useState } from "react";

const LIVE_SPOTS = [
  {
    cls: "hp-live-spot-1 -top-16 -left-16 h-[290px] w-[290px] sm:h-[460px] sm:w-[460px]",
    bg: "radial-gradient(circle, rgba(255,255,255,0.88) 0%, rgba(0,242,234,0.72) 28%, rgba(37,99,235,0.52) 56%, transparent 74%)",
  },
  {
    cls: "hp-live-spot-2 top-[20%] -right-16 h-[300px] w-[300px] sm:h-[480px] sm:w-[480px]",
    bg: "radial-gradient(circle, rgba(255,255,255,0.78) 0%, rgba(255,0,80,0.62) 26%, rgba(56,189,248,0.55) 54%, transparent 74%)",
  },
  {
    cls: "hp-live-spot-3 top-[48%] -left-16 h-[280px] w-[280px] sm:h-[450px] sm:w-[450px]",
    bg: "radial-gradient(circle, rgba(253,224,71,0.76) 0%, rgba(249,115,22,0.58) 30%, rgba(29,78,216,0.52) 58%, transparent 74%)",
  },
  {
    cls: "hp-live-spot-4 bottom-[-40px] right-[4%] h-[300px] w-[300px] sm:h-[470px] sm:w-[470px]",
    bg: "radial-gradient(circle, rgba(125,211,252,0.85) 0%, rgba(37,99,235,0.68) 36%, rgba(255,0,80,0.34) 62%, transparent 76%)",
  },
];

const LASER_BEAMS = [
  {
    cls: "hp-live-laser-a top-[6%]",
    h: "h-[28px] sm:h-[42px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(0,242,234,0.85) 35%, #ffffff 50%, rgba(37,99,235,0.9) 65%, transparent 100%)",
  },
  {
    cls: "hp-live-laser-b top-[27%]",
    h: "h-[24px] sm:h-[36px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(255,0,80,0.78) 32%, #ffffff 50%, rgba(251,191,36,0.85) 68%, transparent 100%)",
  },
  {
    cls: "hp-live-laser-c top-[44%]",
    h: "h-[32px] sm:h-[46px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.88) 34%, #ffffff 50%, rgba(249,115,22,0.82) 66%, transparent 100%)",
  },
  {
    cls: "hp-live-laser-a top-[64%]",
    h: "h-[26px] sm:h-[38px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(251,191,36,0.86) 35%, #ffffff 50%, rgba(0,242,234,0.88) 65%, transparent 100%)",
    delay: "-0.75s",
  },
  {
    cls: "hp-live-laser-b top-[83%]",
    h: "h-[26px] sm:h-[40px]",
    bg: "linear-gradient(90deg, transparent 0%, rgba(37,99,235,0.9) 34%, #ffffff 50%, rgba(255,0,80,0.78) 66%, transparent 100%)",
    delay: "-0.9s",
  },
];

const SPARK_BOLTS = [
  { left: "6%", top: "10%", color: "#00f2ea", delay: "0s", dur: "1.5s" },
  { left: "18%", top: "24%", color: "#fbbf24", delay: "0.3s", dur: "1.8s" },
  { left: "34%", top: "15%", color: "#ffffff", delay: "0.6s", dur: "1.4s" },
  { left: "52%", top: "30%", color: "#ff0050", delay: "0.2s", dur: "1.7s" },
  { left: "68%", top: "12%", color: "#38bdf8", delay: "0.8s", dur: "1.6s" },
  { left: "86%", top: "26%", color: "#fbbf24", delay: "0.4s", dur: "1.9s" },
  { left: "12%", top: "52%", color: "#ffffff", delay: "0.7s", dur: "1.5s" },
  { left: "28%", top: "68%", color: "#00f2ea", delay: "0.1s", dur: "1.7s" },
  { left: "46%", top: "58%", color: "#f97316", delay: "0.9s", dur: "1.6s" },
  { left: "64%", top: "74%", color: "#ff0050", delay: "0.5s", dur: "1.4s" },
  { left: "80%", top: "56%", color: "#38bdf8", delay: "0.25s", dur: "1.8s" },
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
      {/* Fast Spinning 5D TikTok-Energy Mixed Color Aurora Sweep */}
      <div
        className="hp-live-aura pointer-events-none absolute left-1/2 top-1/2 h-[115vmax] w-[115vmax] opacity-75"
        style={{
          background:
            "conic-gradient(from 0deg, rgba(0,242,234,0.72) 0deg, rgba(255,255,255,0.65) 35deg, rgba(37,99,235,0.85) 80deg, transparent 120deg, rgba(255,0,80,0.65) 165deg, rgba(251,191,36,0.72) 205deg, rgba(255,255,255,0.6) 240deg, transparent 275deg, rgba(56,189,248,0.8) 320deg, rgba(0,242,234,0.72) 360deg)",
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
