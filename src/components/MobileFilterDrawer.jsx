import React from "react";
import { X, SlidersHorizontal, RotateCcw } from "lucide-react";
import { CATEGORIES } from "../data/catalog";

export default function MobileFilterDrawer({
  open,
  onClose,
  activeCategory,
  onSelectCategory,
  priceRange,
  onChangePriceRange,
  inStockOnly,
  onToggleInStock,
  dealsOnly,
  onToggleDealsOnly,
  onResetAll,
  resultCount,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs lg:hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="hp-mirror-bar flex h-full w-[86%] max-w-xs flex-col overflow-hidden border-l border-white/85">
        <div className="flex items-center justify-between bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#1d4ed8] px-4 py-3.5 text-white">
          <div className="flex items-center gap-2 text-sm font-black">
            <SlidersHorizontal className="h-4 w-4 text-amber-300" />
            Filter Products ({resultCount})
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Filters"
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Department */}
          <div className="hp-mirror-glass rounded-2xl p-3">
            <h4 className="mb-2 text-xs font-black uppercase text-[#072269]">Department</h4>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onSelectCategory("all")}
                className={`rounded-full px-3 py-1 text-[11px] font-black transition ${
                  activeCategory === "all"
                    ? "bg-[#1245b8] text-white"
                    : "bg-white/85 text-[#072269] border border-blue-200"
                }`}
              >
                All
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCategory(c.id)}
                  className={`rounded-full px-3 py-1 text-[11px] font-black transition ${
                    activeCategory === c.id
                      ? "bg-[#1245b8] text-white"
                      : "bg-white/85 text-[#072269] border border-blue-200"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="hp-mirror-glass rounded-2xl p-3">
            <h4 className="mb-2 text-xs font-black uppercase text-[#072269]">Price Range</h4>
            <div className="space-y-1.5">
              {[
                { id: "all", label: "All Prices" },
                { id: "under1000", label: "Under Rs. 1,000" },
                { id: "1000to2500", label: "Rs. 1,000 – Rs. 2,500" },
                { id: "above2500", label: "Rs. 2,500 & Above" },
              ].map((pr) => (
                <button
                  key={pr.id}
                  type="button"
                  onClick={() => onChangePriceRange(pr.id)}
                  className={`w-full rounded-xl px-3 py-2 text-left text-xs font-black transition ${
                    priceRange === pr.id
                      ? "bg-[#1245b8] text-white"
                      : "bg-white/85 text-[#072269] border border-blue-200"
                  }`}
                >
                  {pr.label}
                </button>
              ))}
            </div>
          </div>

          {/* Availability & Deals */}
          <div className="hp-mirror-glass rounded-2xl p-3 space-y-2">
            <h4 className="text-xs font-black uppercase text-[#072269]">Availability &amp; Offers</h4>
            <label className="flex items-center justify-between rounded-xl bg-white/85 px-3 py-2 text-xs font-black text-[#072269]">
              <span>In Stock Only</span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={onToggleInStock}
                className="h-4 w-4 accent-[#1245b8]"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl bg-white/85 px-3 py-2 text-xs font-black text-[#072269]">
              <span>Discounted Deals Only</span>
              <input
                type="checkbox"
                checked={dealsOnly}
                onChange={onToggleDealsOnly}
                className="h-4 w-4 accent-[#1245b8]"
              />
            </label>
          </div>
        </div>

        <div className="flex gap-2 border-t border-white/70 bg-white/75 p-3">
          <button
            type="button"
            onClick={onResetAll}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-xs font-black text-[#072269]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#072269] py-2.5 text-xs font-black text-white shadow-md"
          >
            Show {resultCount} Results
          </button>
        </div>
      </div>
    </div>
  );
}
