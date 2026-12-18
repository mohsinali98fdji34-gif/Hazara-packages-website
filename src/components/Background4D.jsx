import React, { useEffect, useRef, useState } from "react";

export default function Background4D({ reducedMotion = false }) {
  const videoRef = useRef(null);
  const [streamReady, setStreamReady] = useState(false);

  // Start streaming 2.55MB background video right after initial UI & images finish loading
  useEffect(() => {
    if (reducedMotion) return;
    let id;
    const arm = () => {
      id = window.setTimeout(() => setStreamReady(true), 220);
    };
    if (document.readyState === "complete") {
      arm();
    } else {
      window.addEventListener("load", arm, { once: true });
    }
    return () => {
      window.removeEventListener("load", arm);
      if (id) window.clearTimeout(id);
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
