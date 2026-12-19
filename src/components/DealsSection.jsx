import React, { memo, useMemo, useState } from "react";
import { Tag, ShoppingCart, Eye, Sparkles } from "lucide-react";
import { PRODUCTS } from "../data/catalog";
import { formatMoney } from "../i18n/translations";
import { ProductPackArt } from "./ArtworkIcons";

const DEAL_TABS = [
  { id: "all", label: "All Deals" },
  { id: "grocery", label: "Grocery" },
  { id: "packaging", label: "Packaging" },
  { id: "cleaning", label: "Cleaning" },
  { id: "tissue", label: "Paper & Tissue" },
];

const DealsSection = memo(function DealsSection({ currency, onUpdateQty, onOpen3D }) {
  const [dealTab, setDealTab] = useState("all");

  const discountedProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (p.isSubCatalog) return false;
      const validDiscount = p.oldPrice && p.oldPrice > p.price && p.discount > 0;
      if (!validDiscount) return false;
      if (dealTab === "all") return true;
      if (dealTab === "tissue") return p.category === "tissue" || p.category === "paper";
      return p.category === dealTab;
    }).slice(0, 8);
  }, [dealTab]);

  return (
    <section id="dealsSection" className="hp-section-cv scroll-mt-40 md:scroll-mt-32 mx-auto max-w-6xl px-2.5 pt-2 pb-6 sm:px-5">
      <div className="hp-mirror-panel rounded-3xl border-[1.5px] border-white/85 p-3.5 sm:p-5">
        {/* Header Row */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between mb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0ea5e9] via-[#1245b8] to-[#072269] text-white shadow-md border border-amber-300/80">
              <Tag className="h-4 w-4 text-amber-300" />
            </span>
            <div>
              <h2 className="text-base sm:text-xl font-black text-[#072269] flex items-center gap-1.5">
                Deals &amp; Wholesale Offers
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-black text-[#072269]">
                  <Sparkles className="h-3 w-3" /> Factory Direct
                </span>
              </h2>
              <p className="text-[11px] font-bold text-slate-700">
                Verified retail vs wholesale bundle savings • Limited stock rates
              </p>
            </div>
          </div>

          {/* Deal Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {DEAL_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDealTab(tab.id)}
                className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-black transition ${
                  dealTab === tab.id
                    ? "bg-gradient-to-r from-[#1245b8] to-[#072269] text-white shadow-sm"
                    : "hp-mirror-btn text-[#072269]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Deals Grid: 2 Columns Mobile / 4 Columns Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3.5">
          {discountedProducts.map((item) => {
            const pct = Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100);
            return (
              <div
                key={item.id}
                className="hp-mirror-glass group relative flex flex-col rounded-2xl p-2.5 sm:p-3 transition-all duration-200 hover:-translate-y-1.5 md:hover:shadow-[0_18px_36px_rgba(14,165,233,0.3)]"
              >
                <div className="mb-1.5 flex items-center justify-between gap-1">
                  <span className="rounded-full bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] px-2 py-0.5 text-[9.5px] font-black text-[#072269] shadow-xs">
                    Save {pct}%
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpen3D(item)}
                    aria-label={`View ${item.name}`}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[#1245b8] hover:bg-blue-600 hover:text-white transition"
                  >
                    <Eye className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div
                  onClick={() => onOpen3D(item)}
                  className="mx-auto flex h-24 sm:h-32 w-full cursor-pointer items-center justify-center rounded-xl bg-white/88 p-1.5"
                >
                  <ProductPackArt product={item} className="h-full w-full max-h-[110px]" />
                </div>

                <h3 className="mt-2 line-clamp-1 text-xs sm:text-sm font-black text-[#072269]">
                  {item.name}
                </h3>
                <p className="line-clamp-1 text-[10px] font-bold text-slate-700">
                  {item.unit}
                </p>

                <div className="mt-1.5 flex items-baseline gap-1.5">
                  <span className="text-sm sm:text-base font-black text-[#1245b8]">
                    {formatMoney(item.price, currency)}
                  </span>
                  <span className="text-[10.5px] font-bold text-slate-500 line-through">
                    {formatMoney(item.oldPrice, currency)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onUpdateQty(item.id, 1)}
                  className="mt-2 flex w-full items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#2563eb] to-[#072269] py-1.5 text-[11px] font-black text-white shadow-xs hover:brightness-110 active:scale-95 transition"
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                  Add Deal
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

export default DealsSection;
