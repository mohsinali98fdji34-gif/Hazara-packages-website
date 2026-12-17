import React, { useEffect, useRef } from "react";

export default function Background4D({ reducedMotion = false }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || reducedMotion) return;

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
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#dceaff]"
      aria-hidden="true"
    >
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
    </div>
  );
}
