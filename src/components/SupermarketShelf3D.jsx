import React, { memo, useState } from "react";
import { ShoppingBag, Plus } from "lucide-react";
import { formatMoney } from "../i18n/translations";

const SupermarketShelf3D = memo(function SupermarketShelf3D({
  products = [],
  activeCategory = "all",
  currency = "PKR",
  onSelectProduct,
  onQuickAdd,
}) {
  const [hoveredId, setHoveredId] = useState(null);

  const shelfItems = products.filter(
    (p) => p.shelfHotspot && p.shelfHotspot.xPct !== null && p.shelfHotspot.yPct !== null
  );

  return (
    <section
      aria-label="3D Supermarket Shelf Display"
      className="relative overflow-hidden rounded-2xl border-[3px] border-red-600 bg-gradient-to-b from-[#dc2626] via-[#ffffff] to-[#fef9c3] p-1 lg:p-1.5 shadow-[0_24px_60px_rgba(127,29,29,0.28)]"
    >
      <h1 className="sr-only">HAZARA PACKAGES — 7-Row 3D Supermarket Shelf</h1>

      {/* Full-Width 1920x1280 Ultra-HD 7-Row Supermarket Shelf Display */}
      <div className="relative w-full">
        <div className="relative w-full h-[clamp(540px,calc(100vh-132px),890px)] rounded-xl border-2 border-amber-300/90 bg-white shadow-[0_18px_40px_rgba(0,0,0,0.22)]">
          <img
            src="/assets/hd/supermarket-shelf.webp"
            alt="Hazara Packages 7-Row Grocery Supermarket Shelf"
            width={1920}
            height={1280}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            style={{ imageRendering: "-webkit-optimize-contrast" }}
            className="block h-full w-full rounded-[10px] object-fill select-none"
          />

          {/* Clean Transparent Interactive Product & Buy-Button Hotspots Across All 7 Rows */}
          <div className="absolute inset-0">
            {shelfItems.map((prod) => {
              const hs = prod.shelfHotspot;
              const isCategoryMatch =
                activeCategory === "all" ||
                activeCategory === "all-groceries" ||
                prod.category === activeCategory;
              const isHovered = hoveredId === prod.id;
              const isBottomRows = Number(prod.shelfRow || 1) >= 6;

              return (
                <div
                  key={prod.id}
                  style={{
                    left: `${hs.xPct}%`,
                    top: `${hs.yPct}%`,
                    width: `${hs.wPct || 10}%`,
                    height: `${hs.hPct || 12}%`,
                  }}
                  className={`group absolute cursor-pointer transition-all duration-150 rounded-lg ${
                    isCategoryMatch
                      ? "opacity-100"
                      : "opacity-25 bg-slate-950/55 pointer-events-none"
                  }`}
                  onMouseEnter={() => setHoveredId(prod.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => onSelectProduct(prod)}
                >
                  {/* Subtle Glow Outline on Hover Only (Zero Clutter Over Product Labels) */}
                  <div
                    className={`h-full w-full rounded-lg border-2 transition-all duration-150 ${
                      isHovered
                        ? "border-amber-300 bg-amber-300/15 shadow-[0_0_24px_rgba(250,204,21,0.9)]"
                        : activeCategory !== "all" && activeCategory !== "all-groceries" && isCategoryMatch
                        ? "border-emerald-400 bg-emerald-400/10 shadow-[0_0_16px_rgba(22,163,74,0.65)]"
                        : "border-transparent"
                    }`}
                  />

                  {/* Crisp Floating Product Card on Hover */}
                  {isHovered && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className={`absolute left-1/2 -translate-x-1/2 z-40 w-48 rounded-xl border-2 border-amber-400 bg-white p-2.5 text-left shadow-2xl ${
                        isBottomRows ? "bottom-full mb-1.5" : "top-full mt-1.5"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="rounded bg-red-100 px-1.5 py-0.5 text-[8.5px] font-black uppercase text-red-700">
                          {prod.brand}
                        </span>
                        <span className="text-[9px] font-bold text-emerald-700">
                          Stock: {prod.stock}
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-black text-slate-900 leading-tight line-clamp-1">
                        {prod.name}
                      </div>
                      <div className="text-[10px] font-semibold text-slate-500 line-clamp-1">
                        {prod.unit}
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-1">
                        <span className="text-xs font-black text-red-700">
                          {formatMoney(prod.price, currency)}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onQuickAdd?.(prod.id)}
                            className="inline-flex items-center gap-0.5 rounded-full bg-emerald-600 px-2 py-0.5 text-[9.5px] font-black text-white hover:bg-emerald-700"
                          >
                            <Plus className="h-2.5 w-2.5" /> Add
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectProduct(prod)}
                            className="inline-flex items-center gap-0.5 rounded-full bg-red-600 px-2 py-0.5 text-[9.5px] font-black text-white hover:bg-red-700"
                          >
                            <ShoppingBag className="h-2.5 w-2.5" /> View
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Glossy Supermarket Floor Reflection Strip */}
        <div
          aria-hidden="true"
          className="mx-6 h-2.5 rounded-b-full bg-gradient-to-b from-red-200/70 to-transparent"
        />
      </div>
    </section>
  );
});

export default SupermarketShelf3D;
