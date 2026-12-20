import React, { memo, useState, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { Sparkles, Box, Layers, ShoppingBag, Plus } from "lucide-react";
import { formatMoney } from "../i18n/translations";

const SupermarketThreeJS = lazy(() => import("./SupermarketThreeJS"));

const SupermarketShelf3D = memo(function SupermarketShelf3D({
  products = [],
  activeCategory = "all",
  currency = "PKR",
  onSelectProduct,
  onQuickAdd,
}) {
  const [viewMode, setViewMode] = useState("shelf"); // "shelf" | "3d-aisle"
  const [hoveredId, setHoveredId] = useState(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const shelfItems = products.filter(
    (p) => p.shelfHotspot && p.shelfHotspot.xPct !== null && p.shelfHotspot.yPct !== null
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 3.2, ry: nx * 3.2 });
  };

  return (
    <section
      aria-label="3D Supermarket Shelf Display"
      className="relative overflow-hidden rounded-3xl border-[3px] border-red-600 bg-gradient-to-b from-[#dc2626] via-[#ffffff] to-[#fef9c3] p-2.5 lg:p-3.5 shadow-[0_24px_60px_rgba(127,29,29,0.28)]"
    >
      {/* Top Supermarket Header Strip (Red / White / Yellow / Green) */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-gradient-to-r from-[#b91c1c] via-[#dc2626] to-[#16a34a] px-4 py-2 text-white shadow-md">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-amber-400 text-[#991b1b] shadow">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h1 className="text-sm lg:text-base font-black tracking-tight leading-none">
              HAZARA PACKAGES — 6-ROW 3D SUPERMARKET AISLE
            </h1>
            <p className="text-[11px] font-bold text-amber-100 mt-0.5">
              Click any product directly on the 6 shelves for 360° 3D View, Stock &amp; Instant Cart
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-full bg-white/15 p-1 border border-white/30">
          <button
            type="button"
            onClick={() => setViewMode("shelf")}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-black transition ${
              viewMode === "shelf"
                ? "bg-amber-400 text-[#991b1b] shadow"
                : "text-white hover:bg-white/15"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            6-Row Shelf
          </button>
          <button
            type="button"
            onClick={() => setViewMode("3d-aisle")}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-black transition ${
              viewMode === "3d-aisle"
                ? "bg-amber-400 text-[#991b1b] shadow"
                : "text-white hover:bg-white/15"
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            3D Three.js Mode
          </button>
        </div>
      </div>

      {viewMode === "3d-aisle" ? (
        <Suspense
          fallback={
            <div className="flex h-[540px] items-center justify-center rounded-2xl bg-red-50 text-sm font-black text-red-700">
              Loading 3D Three.js Supermarket Aisle...
            </div>
          }
        >
          <SupermarketThreeJS
            products={products}
            activeCategory={activeCategory}
            onSelectProduct={onSelectProduct}
          />
        </Suspense>
      ) : (
        /* Uncropped 6-Row Supermarket Shelf Display with 3D Depth & Interactive Hotspots */
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          style={{ perspective: "1400px" }}
          className="relative"
        >
          {/* Ceiling Spotlight Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 inset-x-10 h-6 rounded-full bg-amber-300/35 blur-md z-10"
          />

          <motion.div
            animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            className="relative mx-auto w-full max-w-[calc((100vh-235px)*1.5)] aspect-[3/2] rounded-2xl border-2 border-amber-300/90 bg-white shadow-[0_18px_40px_rgba(0,0,0,0.22)]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Full Uncropped 6-Row Shelf Reference Image (Exact 3:2 Frame = Zero Side Gaps & Exact Hotspots) */}
            <img
              src="/assets/hd/supermarket-shelf.webp"
              alt="Hazara Packages 6-Row Grocery Supermarket Shelf"
              width={1536}
              height={1024}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="block h-full w-full rounded-[14px] object-fill select-none"
            />

            {/* Interactive Product Hotspots Across All 6 Rows */}
            <div className="absolute inset-0">
              {shelfItems.map((prod) => {
                const hs = prod.shelfHotspot;
                const isCategoryMatch =
                  activeCategory === "all" ||
                  activeCategory === "all-groceries" ||
                  prod.category === activeCategory;
                const isHovered = hoveredId === prod.id;

                return (
                  <div
                    key={prod.id}
                    style={{
                      left: `${hs.xPct}%`,
                      top: `${hs.yPct}%`,
                      width: `${hs.wPct || 8}%`,
                      height: `${hs.hPct || 13}%`,
                    }}
                    className={`group absolute cursor-pointer transition-all duration-200 rounded-lg ${
                      isCategoryMatch
                        ? "opacity-100"
                        : "opacity-20 bg-slate-900/45 pointer-events-none"
                    }`}
                    onMouseEnter={() => setHoveredId(prod.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => onSelectProduct(prod)}
                  >
                    {/* Glowing Interactive Border Ring */}
                    <div
                      className={`h-full w-full rounded-lg border-2 transition-all duration-200 ${
                        isHovered
                          ? "border-amber-300 bg-amber-400/20 shadow-[0_0_22px_rgba(250,204,21,0.95)] scale-[1.03]"
                          : activeCategory !== "all" && activeCategory !== "all-groceries" && isCategoryMatch
                          ? "border-emerald-400 bg-emerald-400/15 shadow-[0_0_16px_rgba(22,163,74,0.75)]"
                          : "border-white/0 hover:border-amber-300"
                      }`}
                    />

                    {/* Always-Visible Compact Price Pill */}
                    {isCategoryMatch && (
                      <span
                        className={`pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-1.5 py-0.5 text-[9.5px] font-black shadow-md transition-transform ${
                          isHovered
                            ? "scale-110 bg-[#16a34a] text-white ring-2 ring-amber-300 z-30"
                            : "bg-white/95 text-[#b91c1c] border border-red-300 z-20"
                        }`}
                      >
                        {formatMoney(prod.price, currency)}
                      </span>
                    )}

                    {/* Floating Hover Action Card */}
                    {isHovered && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="absolute left-1/2 top-full mt-1.5 -translate-x-1/2 z-40 w-44 rounded-xl border-2 border-amber-400 bg-white p-2 text-left shadow-2xl"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="rounded bg-red-100 px-1.5 py-0.5 text-[8.5px] font-black uppercase text-red-700">
                            Row {prod.shelfRow}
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
          </motion.div>

          {/* Glossy Supermarket Floor Reflection Strip */}
          <div
            aria-hidden="true"
            className="mx-6 h-3 rounded-b-full bg-gradient-to-b from-red-200/70 to-transparent"
          />
        </div>
      )}
    </section>
  );
});

export default SupermarketShelf3D;
