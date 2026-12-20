import React, { memo } from "react";
import {
  ArrowRight,
  LayoutGrid,
  BadgePercent,
  ShoppingCart,
  User,
} from "lucide-react";
import { CATEGORIES } from "../data/catalog";
import { CategoryIcon3D } from "./ArtworkIcons";

const MobileHomeShowcase = memo(function MobileHomeShowcase({
  activeCategory,
  onSelectCategory,
  onOpenDeals,
  onOpenAccount,
  onShopNow,
}) {
  return (
    <div className="md:hidden space-y-3 px-2.5 pt-2.5 pb-2">
      {/* Mobile App Hero Banner Card */}
      <section className="relative overflow-hidden rounded-2xl border border-blue-300/60 bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#2563eb] shadow-[0_12px_28px_rgba(7,34,105,0.38)]">
        <img
          src="/assets/hd/mobile-hero-basket.webp"
          alt="Fresh & Best Grocery Items At Your Doorstep"
          width={760}
          height={428}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-right select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#072269]/95 via-[#1245b8]/78 to-transparent"
        />
        <div className="relative z-10 flex min-h-[154px] flex-col items-start justify-center px-4 py-4 max-w-[66%]">
          <h1 className="text-[20px] min-[390px]:text-[22px] font-black leading-[1.12] text-white drop-shadow">
            Fresh &amp; Best
            <br />
            Grocery Items
          </h1>
          <p className="mt-1 text-xs font-bold text-blue-100">
            At Your Doorstep
          </p>
          <button
            type="button"
            onClick={onShopNow}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#fbbf24] px-4 py-1.5 text-xs font-black text-[#072269] shadow-md active:scale-95 transition"
          >
            <span>Shop Now</span>
            <ArrowRight className="h-3.5 w-3.5 stroke-[2.8]" />
          </button>
        </div>
      </section>

      {/* 4 Quick Action Cards Row */}
      <section aria-label="Quick Actions" className="grid grid-cols-4 gap-2">
        {[
          {
            label: "Categories",
            icon: LayoutGrid,
            iconCls: "bg-blue-100 text-[#1245b8]",
            onClick: () =>
              document.getElementById("categoriesSection")?.scrollIntoView({ behavior: "smooth" }),
          },
          {
            label: "Offers",
            icon: BadgePercent,
            iconCls: "bg-amber-100 text-amber-600",
            onClick: onOpenDeals,
          },
          {
            label: "My Orders",
            icon: ShoppingCart,
            iconCls: "bg-sky-100 text-[#072269]",
            onClick: () => onOpenAccount("orders"),
          },
          {
            label: "Account",
            icon: User,
            iconCls: "bg-indigo-100 text-[#1245b8]",
            onClick: () => onOpenAccount("profile"),
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className="hp-mirror-glass flex flex-col items-center justify-center rounded-2xl py-2.5 px-1 text-center active:scale-95 transition"
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.iconCls} shadow-xs`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="mt-1.5 text-[10.5px] font-black text-[#072269] leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </section>

      {/* Our Categories + See All App Panel */}
      <section
        id="categoriesSection"
        className="scroll-mt-32 hp-mirror-panel rounded-3xl border border-white/90 p-3"
      >
        <div className="mb-2.5 flex items-center justify-between px-0.5">
          <h2 className="text-[15px] font-black text-[#072269]">Our Categories</h2>
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className="inline-flex items-center gap-1 text-xs font-black text-[#1245b8]"
          >
            <span>See All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(isActive ? "all" : cat.id)}
                className={`flex flex-col items-center rounded-2xl bg-white p-1.5 text-center border transition active:scale-95 ${
                  isActive
                    ? "border-[#1245b8] ring-2 ring-blue-300 shadow-md"
                    : "border-blue-100/90 shadow-xs"
                }`}
              >
                <div className="flex h-14 w-full items-center justify-center overflow-hidden rounded-xl bg-[#f8fbff]">
                  <CategoryIcon3D
                    id={cat.id}
                    cover
                    className="h-full w-full object-center"
                  />
                </div>
                <span className="mt-1.5 line-clamp-2 text-[9.5px] font-black leading-[1.15] text-[#072269]">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
});

export default MobileHomeShowcase;
