import React, { useEffect, useRef, useState } from "react";

const LIGHT_ORBS = [
  {
    className: "hp-5d-orb-a -top-24 -left-20 h-[360px] w-[360px] sm:h-[600px] sm:w-[600px]",
    bg: "radial-gradient(circle, rgba(255,255,255,0.62) 0%, rgba(56,189,248,0.65) 30%, rgba(37,99,235,0.48) 58%, transparent 76%)",
  },
  {
    className: "hp-5d-orb-b top-[16%] -right-24 h-[380px] w-[380px] sm:h-[640px] sm:w-[640px]",
    bg: "radial-gradient(circle, rgba(253,224,71,0.45) 0%, rgba(249,115,22,0.34) 26%, rgba(37,99,235,0.58) 54%, rgba(18,69,184,0.22) 72%, transparent 80%)",
  },
  {
    className: "hp-5d-orb-a bottom-[12%] -left-16 h-[350px] w-[350px] sm:h-[580px] sm:w-[580px]",
    bg: "radial-gradient(circle, rgba(224,242,254,0.58) 0%, rgba(34,211,238,0.56) 34%, rgba(29,78,216,0.45) 62%, transparent 76%)",
  },
  {
    className: "hp-5d-orb-b -bottom-24 right-[6%] h-[360px] w-[360px] sm:h-[560px] sm:w-[560px]",
    bg: "radial-gradient(circle, rgba(251,191,36,0.48) 0%, rgba(59,130,246,0.62) 38%, rgba(56,189,248,0.34) 60%, transparent 78%)",
  },
];

const SPARK_NODES = [
  { left: "8%", top: "14%", size: 9, delay: "0s", dur: "4.6s", gold: false },
  { left: "22%", top: "32%", size: 11, delay: "0.7s", dur: "5.2s", gold: true },
  { left: "38%", top: "18%", size: 8, delay: "1.4s", dur: "4.1s", gold: false },
  { left: "54%", top: "42%", size: 11, delay: "0.3s", dur: "5.6s", gold: true },
  { left: "72%", top: "24%", size: 9, delay: "1.9s", dur: "4.8s", gold: false },
  { left: "88%", top: "36%", size: 9, delay: "1.1s", dur: "5.0s", gold: true },
  { left: "14%", top: "64%", size: 10, delay: "0.5s", dur: "4.9s", gold: false },
  { left: "31%", top: "78%", size: 8, delay: "1.6s", dur: "4.3s", gold: true },
  { left: "63%", top: "68%", size: 10, delay: "0.9s", dur: "5.4s", gold: false },
  { left: "84%", top: "74%", size: 11, delay: "2.1s", dur: "4.7s", gold: true },
];

export default function Background4D({ reducedMotion = false }) {
  const videoRef = useRef(null);
  const [streamReady, setStreamReady] = useState(false);

  // Start streaming background video during idle time well after hero/category images settle
  useEffect(() => {
    if (reducedMotion) return;
    let timerId;
    let idleId;
    const arm = () => {
      const trigger = () => setStreamReady(true);
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(trigger, { timeout: 1400 });
      } else {
        timerId = window.setTimeout(trigger, 900);
      }
    };
    if (document.readyState === "complete") {
      timerId = window.setTimeout(arm, 450);
    } else {
      window.addEventListener("load", () => {
        timerId = window.setTimeout(arm, 450);
      }, { once: true });
    }
    return () => {
      if (timerId) window.clearTimeout(timerId);
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
    };
  }, [reducedMotion]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !streamReady || reducedMotion) return;

    const onVisibility = () => {
      if (document.hidden) {
        vid.pause();
      } else {
        vid.play().catch(() => {});
      }
    };

    vid.play().catch(() => {});
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [streamReady, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-gradient-to-b from-[#0b2b7a] via-[#1245b8] to-[#082266]"
      style={{ contain: "strict", transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      {/* Underlying Motion Video Blended Into Brand Royal-Blue, White & Gold 5D Depth */}
      {streamReady && (
        <video
          ref={videoRef}
          src="/assets/bg-motion.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover opacity-50 mix-blend-screen"
        />
      )}

      {/* 5D Heavy Mixed-Color Plasma Orbs (Royal Blue + Ice White + Gold + Orange) */}
      {LIGHT_ORBS.map((orb, i) => (
        <div
          key={i}
          className={`pointer-events-none absolute rounded-full ${orb.className}`}
          style={{ background: orb.bg }}
        />
      ))}

      {/* 5D Sweeping Diagonal White-Cyan-Blue & Gold-Orange Laser Beams */}
      <div
        className="hp-5d-beam-a pointer-events-none absolute -top-[35%] left-[-15%] h-[170%] w-[44%]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(56,189,248,0.28) 32%, rgba(255,255,255,0.48) 50%, rgba(37,99,235,0.3) 68%, transparent 100%)",
        }}
      />
      <div
        className="hp-5d-beam-b pointer-events-none absolute -top-[35%] right-[-10%] h-[170%] w-[40%]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(251,191,36,0.24) 30%, rgba(255,255,255,0.36) 48%, rgba(249,115,22,0.22) 62%, rgba(37,99,235,0.24) 76%, transparent 100%)",
        }}
      />

      {/* 5D Spinning Mixed-Color Perspective Halo (Blue + White + Gold + Orange) */}
      <div
        className="hp-5d-ring pointer-events-none absolute left-1/2 top-1/2 h-[115vmax] w-[115vmax] rounded-full opacity-65"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.52) 32deg, rgba(56,189,248,0.55) 68deg, transparent 105deg, rgba(251,191,36,0.55) 148deg, rgba(249,115,22,0.42) 182deg, transparent 225deg, rgba(96,165,250,0.58) 275deg, rgba(255,255,255,0.45) 315deg, transparent 360deg)",
          maskImage: "radial-gradient(circle, transparent 35%, black 52%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(circle, transparent 35%, black 52%, transparent 72%)",
        }}
      />

      {/* 5D Perspective Cyan-Blue & White-Gold Horizon Grid */}
      <div
        className="hp-5d-grid pointer-events-none absolute inset-x-[-20%] bottom-[-12%] h-[58%] opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(147,197,253,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(253,224,71,0.28) 1px, transparent 1px)",
          backgroundSize: "46px 46px",
          maskImage: "linear-gradient(to top, black 0%, rgba(0,0,0,0.58) 45%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to top, black 0%, rgba(0,0,0,0.58) 45%, transparent 100%)",
        }}
      />

      {/* Luminous 5D Mixed Blue, White & Golden-Orange Floating Sparks */}
      {SPARK_NODES.map((sp, i) => (
        <span
          key={i}
          className="hp-5d-spark pointer-events-none absolute rounded-full"
          style={{
            left: sp.left,
            top: sp.top,
            width: `${sp.size}px`,
            height: `${sp.size}px`,
            animationDelay: sp.delay,
            animationDuration: sp.dur,
            background: sp.gold
              ? "radial-gradient(circle, #ffffff 0%, #fde047 38%, rgba(249,115,22,0.65) 72%, transparent 100%)"
              : "radial-gradient(circle, #ffffff 0%, #7dd3fc 38%, rgba(37,99,235,0.62) 72%, transparent 100%)",
            boxShadow: sp.gold
              ? "0 0 14px 3px rgba(251, 191, 36, 0.72)"
              : "0 0 14px 3px rgba(56, 189, 248, 0.75)",
          }}
        />
      ))}
    </div>
  );
}
