import React, { useEffect, useRef, useState } from "react";

export default function Background4D({ reducedMotion = false }) {
  const videoRef = useRef(null);
  const [streamReady, setStreamReady] = useState(false);

  // Start streaming 2.55MB background video during idle time well after hero/category images settle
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
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-gradient-to-b from-[#e8f1ff] via-[#d7e8ff] to-[#ebf3ff]"
      style={{ contain: "strict", transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      {streamReady && (
        <video
          ref={videoRef}
          src="/assets/bg-motion.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
