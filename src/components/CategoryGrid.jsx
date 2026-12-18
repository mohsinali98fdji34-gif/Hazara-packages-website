import React, { memo, useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { CATEGORIES } from "../data/catalog";
import { CategoryIcon3D } from "./ArtworkIcons";

const CATEGORY_VIDEOS = {
  cleaning: {
    src: "/assets/cat-cleaning.mp4",
    poster: "/assets/hd/cat-cleaning.jpg",
    wrapperClass: "bg-[#eaf5fd]",
    className: "absolute left-0 -top-[25%] h-[128%] w-full object-cover object-[50%_52%]",
    startAt: 3,
  },
  packaging: {
    src: "/assets/cat-packaging.mp4",
    poster: "/assets/hd/cat-packaging.jpg",
    wrapperClass: "bg-[#061224]",
    className: "h-full w-full object-cover object-center",
    startAt: 0,
  },
};

function CategoryBoxVideo({ src, poster, className, wrapperClass = "", startAt = 0 }) {
  const containerRef = useRef(null);
  const ref = useRef(null);
  const [streamReady, setStreamReady] = useState(false);

  // Show fast JPG poster immediately; stream heavy MP4s cleanly after hero & category posters load
  useEffect(() => {
    let id;
    const arm = () => {
      id = window.setTimeout(() => setStreamReady(true), 850);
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
  }, []);

  // Pause offscreen category videos to free mobile GPU during scrolling
  useEffect(() => {
    const vid = ref.current;
    const box = containerRef.current;
    if (!vid || !box || !streamReady) return;
    vid.muted = true;
    vid.play().catch(() => {});

    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(box);
    return () => io.disconnect();
  }, [streamReady]);

  return (
    <div ref={containerRef} className={`relative h-full w-full overflow-hidden ${wrapperClass}`}>
      {!streamReady ? (
        <img
          src={poster}
          alt=""
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center select-none"
        />
      ) : (
        <video
          ref={ref}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedMetadata={(e) => {
            if (startAt > 0 && e.currentTarget.duration > startAt + 1) {
              e.currentTarget.currentTime = startAt;
            }
          }}
          onCanPlay={(e) => {
            e.currentTarget.muted = true;
            e.currentTarget.play().catch(() => {});
          }}
          className={className}
        />
      )}
    </div>
  );
}

const BORDER_PALETTES = {
  cleaning: { c1: "#38bdf8", c2: "#4ade80", c3: "#60a5fa", c4: "#fde047", glow: "rgba(56, 189, 248, 0.2)" },
  grocery: { c1: "#fb923c", c2: "#fde047", c3: "#f87171", c4: "#4ade80", glow: "rgba(251, 146, 60, 0.2)" },
  packaging: { c1: "#fbbf24", c2: "#fda4af", c3: "#60a5fa", c4: "#7dd3fc", glow: "rgba(251, 191, 36, 0.2)" },
  paper: { c1: "#a78bfa", c2: "#7dd3fc", c3: "#f472b6", c4: "#fde047", glow: "rgba(167, 139, 250, 0.2)" },
  plastic: { c1: "#f472b6", c2: "#22d3ee", c3: "#fcd34d", c4: "#60a5fa", glow: "rgba(244, 114, 182, 0.2)" },
  polythene: { c1: "#60a5fa", c2: "#34d399", c3: "#67e8f9", c4: "#c084fc", glow: "rgba(52, 211, 153, 0.2)" },
  thermapole: { c1: "#c084fc", c2: "#fde047", c3: "#fb7185", c4: "#38bdf8", glow: "rgba(192, 132, 252, 0.2)" },
  tissue: { c1: "#2dd4bf", c2: "#a3e635", c3: "#60a5fa", c4: "#fb923c", glow: "rgba(45, 212, 191, 0.2)" },
};

const CategoryGrid = memo(function CategoryGrid({
  t,
  activeCategory,
  onSelectCategory,
  onOpenBulkQuote,
}) {
  return (
    <section id="categoriesSection" className="max-w-7xl mx-auto px-1.5 sm:px-5 pt-4 pb-2.5">
      {/* Clean 4x2 Category Boxes with Different Multi-Color Animated LED Border Lighting */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-5">
        {CATEGORIES.map((cat, idx) => {
          const isActive = activeCategory === cat.id;
          const pal = BORDER_PALETTES[cat.id] || BORDER_PALETTES.cleaning;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(isActive ? "all" : cat.id)}
              style={{
                "--c1": pal.c1,
                "--c2": pal.c2,
                "--c3": pal.c3,
                "--c4": pal.c4,
                "--glow": pal.glow,
                "--delay": `${(idx * 0.25).toFixed(2)}s`,
              }}
              className={`hp-multi-border group text-left active:scale-[0.98] ${
                isActive ? "ring-2 ring-amber-400" : ""
              }`}
            >
              <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-[15px] sm:rounded-[21px] bg-white">
                {/* Full-Fit Product Media Stage */}
                <div className="relative h-[108px] sm:h-44 w-full overflow-hidden bg-white">
                  {CATEGORY_VIDEOS[cat.id] ? (
                    <CategoryBoxVideo {...CATEGORY_VIDEOS[cat.id]} />
                  ) : (
                    <CategoryIcon3D
                      id={cat.id}
                      cover
                      className="w-full h-full object-center"
                    />
                  )}
                </div>

                {/* Glossy Royal Blue & Gold Signboard Footer Ribbon */}
                <div className="flex w-full items-center justify-between gap-1 border-t border-amber-300/80 bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#1d4ed8] px-1.5 py-2 sm:px-4 sm:py-3.5 text-white">
                  <div className="min-w-0">
                    <h3 className="text-[9.5px] sm:text-lg font-black tracking-tight text-white leading-[1.1] line-clamp-2 sm:line-clamp-1">
                      {cat.name}
                    </h3>
                    <p className="text-[8.5px] sm:text-xs font-extrabold text-amber-200 leading-none mt-1">
                      {cat.itemCount} Items
                    </p>
                  </div>

                  {/* Gold-Rimmed Royal Blue Arrow Orb */}
                  <span
                    className={`shrink-0 w-5 h-5 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border border-amber-300/90 shadow-xs ${
                      isActive
                        ? "bg-amber-400 text-[#072269]"
                        : "bg-gradient-to-b from-[#60a5fa] to-[#0b3ba8] text-white"
                    }`}
                  >
                    <ChevronRight className="w-3 h-3 sm:w-4.5 sm:h-4.5 stroke-[3]" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

    </section>
  );
});

export default CategoryGrid;
