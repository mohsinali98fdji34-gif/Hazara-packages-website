import React, { memo, useEffect, useRef, useState } from "react";
import { ChevronRight } from "lucide-react";
import { CATEGORIES } from "../data/catalog";
import { CategoryIcon3D } from "./ArtworkIcons";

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
  const sectionRef = useRef(null);
  const [paused, setPaused] = useState(false);

  // Pause category border LED animations when scrolled out of view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setPaused(!entry.isIntersecting),
      { rootMargin: "120px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="categoriesSection"
      className={`scroll-mt-40 md:scroll-mt-32 max-w-7xl mx-auto px-1.5 sm:px-5 pt-4 pb-2.5 ${paused ? "hp-offscreen-paused" : ""}`}
    >
      {/* Clean 4x2 Category Boxes with Different Multi-Color Animated LED Border Lighting */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-5">
        {CATEGORIES.map((cat, idx) => {
          const isActive = activeCategory === cat.id;
          const pal = BORDER_PALETTES[cat.id] || BORDER_PALETTES.cleaning;
          return (
            <button
              key={cat.id}
              type="button"
              data-hp-reveal
              onClick={() => onSelectCategory(isActive ? "all" : cat.id)}
              style={{
                "--c1": pal.c1,
                "--c2": pal.c2,
                "--c3": pal.c3,
                "--c4": pal.c4,
                "--glow": pal.glow,
                "--delay": `${(idx * 0.25).toFixed(2)}s`,
                "--sr-delay": `${(idx % 4) * 55}ms`,
              }}
              className={`hp-multi-border group text-left active:scale-[0.98] ${
                isActive ? "ring-2 ring-amber-400" : ""
              }`}
            >
              <div className="hp-mirror-glass flex h-full w-full flex-col justify-between overflow-hidden rounded-[15px] sm:rounded-[21px]">
                {/* Full-Fit Product Media Stage */}
                <div className="relative h-[108px] sm:h-44 w-full overflow-hidden bg-white/75">
                  <CategoryIcon3D
                    id={cat.id}
                    cover
                    className="w-full h-full object-center"
                  />
                </div>

                {/* Crystal Mirror-Glass Royal Blue & Gold Signboard Footer Ribbon */}
                <div className="flex w-full items-center justify-between gap-0.5 sm:gap-1 border-t border-white/65 bg-gradient-to-r from-[#072269]/88 via-[#1245b8]/82 to-[#1d4ed8]/88 px-1.5 py-2 sm:px-4 sm:py-3.5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]">
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[8.8px] min-[390px]:text-[9.5px] sm:text-lg font-black tracking-tight text-white leading-[1.1] line-clamp-2 sm:line-clamp-1">
                      {cat.name}
                    </h3>
                    <p className="text-[8px] min-[390px]:text-[8.5px] sm:text-xs font-extrabold text-amber-200 leading-none mt-1">
                      {cat.itemCount} Items
                    </p>
                  </div>

                  {/* Gold-Rimmed Royal Blue Arrow Orb */}
                  <span
                    className={`shrink-0 w-4 h-4 min-[390px]:w-5 min-[390px]:h-5 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border border-amber-300/90 shadow-xs ${
                      isActive
                        ? "bg-amber-400 text-[#072269]"
                        : "bg-gradient-to-b from-[#60a5fa] to-[#0b3ba8] text-white"
                    }`}
                  >
                    <ChevronRight className="w-2.5 h-2.5 min-[390px]:w-3 min-[390px]:h-3 sm:w-4.5 sm:h-4.5 stroke-[3]" />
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
