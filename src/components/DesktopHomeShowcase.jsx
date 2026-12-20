import React, { memo } from "react";
import {
  ShieldCheck,
  Tag,
  Truck,
  Headphones,
  CheckCircle2,
} from "lucide-react";
import SupermarketShelf3D from "./SupermarketShelf3D";

const DesktopHomeShowcase = memo(function DesktopHomeShowcase({
  products = [],
  allProducts = [],
  activeCategory = "all",
  currency = "PKR",
  onSelectCategory,
  onSelectProduct,
  onQuickAdd,
  onOpenAI,
  onShopNow,
  heroParallaxRef,
}) {
  return (
    <div className="hidden md:block mx-auto max-w-[1440px] px-3 lg:px-5 pt-3 pb-2 space-y-3">
      {/* Full-Width 6-Row 3D Supermarket Shelf Display */}
      <div ref={heroParallaxRef} className="w-full">
        <SupermarketShelf3D
          products={products.length > 0 ? products : allProducts}
          activeCategory={activeCategory}
          currency={currency}
          onSelectProduct={onSelectProduct}
          onQuickAdd={onQuickAdd}
        />
      </div>

      {/* Compact Supermarket Highlight Strip (Red / White / Yellow / Green) */}
      <section id="desktopTrustStrip" className="grid grid-cols-4 gap-3">
        {[
          {
            title: "Fresh 6-Row Stock",
            sub: "Verified Grocery & Pantry",
            icon: ShieldCheck,
            accent: "from-red-600 to-red-700",
            onClick: onShopNow,
          },
          {
            title: "Wholesale & Retail",
            sub: "Factory & Bundle Rates",
            icon: Tag,
            accent: "from-amber-500 to-amber-600",
            onClick: () => onSelectCategory("all"),
          },
          {
            title: "Cash on Delivery",
            sub: "Fast Dispatch Service",
            icon: Truck,
            accent: "from-emerald-600 to-emerald-700",
            onClick: onShopNow,
          },
          {
            title: "Live Order Tracking",
            sub: "24/7 Support Concierge",
            icon: Headphones,
            accent: "from-[#1245b8] to-[#072269]",
            onClick: onOpenAI,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.title}
              type="button"
              onClick={item.onClick}
              className="flex items-center gap-3 rounded-2xl border border-amber-300/80 bg-white px-3.5 py-2.5 text-left shadow-md hover:-translate-y-0.5 transition-transform"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-white shadow`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <div className="leading-tight min-w-0">
                <div className="text-xs font-black text-slate-900 flex items-center gap-1">
                  {item.title}
                  <CheckCircle2 className="h-3 w-3 text-emerald-600 shrink-0" />
                </div>
                <div className="text-[11px] font-bold text-slate-600 truncate">{item.sub}</div>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
});

export default DesktopHomeShowcase;
