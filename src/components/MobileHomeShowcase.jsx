import React, { memo, useEffect, useState } from "react";
import {
  ArrowRight,
  LayoutGrid,
  BadgePercent,
  ShoppingCart,
  User,
  ChevronLeft,
  ChevronRight,
  Zap,
  Check,
  Box,
  Plus,
} from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/catalog";
import { formatMoney } from "../i18n/translations";
import { CategoryIcon3D, ProductPackArt } from "./ArtworkIcons";

const SPOTLIGHT_IDS = [
  "cleaning-pro-bundle",
  "rice-25kg",
  "hp-corrugated-box",
  "sugar-50kg",
  "flour-25kg",
];

const SPOTLIGHT_PRODUCTS = SPOTLIGHT_IDS.map((id) =>
  PRODUCTS.find((p) => p.id === id)
).filter(Boolean);

const MobileHomeShowcase = memo(function MobileHomeShowcase({
  activeCategory,
  onSelectCategory,
  onOpenDeals,
  onOpenAccount,
  onShopNow,
  onAddProduct,
  onOpen3D,
  currency = "PKR",
}) {
  const [heroSlide, setHeroSlide] = useState(0); // 0 = 4D Live Wholesale Partner Ad, 1 = Fresh Grocery Doorstep
  const [prodIdx, setProdIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setProdIdx((prev) => (prev + 1) % SPOTLIGHT_PRODUCTS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  const currentProd = SPOTLIGHT_PRODUCTS[prodIdx] || SPOTLIGHT_PRODUCTS[0];

  return (
    <div className="md:hidden space-y-2.5 px-2.5 pt-2.5 pb-2">
      {/* 4D Live Crystal Mobile Hero Box (Dual Slide: 4D Product Ad <-> Fresh Grocery Banner) */}
      <section className="hp-hero-hatke relative shadow-xl select-none">
        <div className="hp-hero-prism-bg relative overflow-hidden rounded-[24px] min-h-[214px]">
          {/* Slide 1/2 Pill Control */}
          <div className="absolute top-2.5 right-2.5 z-30 flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-black text-[#072269] shadow border border-blue-100">
            <button
              type="button"
              onClick={() => setHeroSlide((s) => (s === 0 ? 1 : 0))}
              aria-label="Previous Hero Slide"
              className="p-0.5 active:scale-90"
            >
              <ChevronLeft className="h-3 w-3" />
            </button>
            <span>{heroSlide + 1} / 2</span>
            <button
              type="button"
              onClick={() => setHeroSlide((s) => (s === 0 ? 1 : 0))}
              aria-label="Next Hero Slide"
              className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1245b8] text-white active:scale-90"
            >
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          {heroSlide === 0 ? (
            /* Slide 1: 4D Live Wholesale Partner Ad + Auto-Cycling Product Showcase */
            <div className="relative z-10 grid grid-cols-12 items-center gap-1.5 px-3 py-3.5 bg-gradient-to-br from-[#f8fbff] via-[#e6f2ff] to-[#1245b8]/18">
              {/* Diagonal Royal Blue Decorative Sweep at Bottom-Right */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -right-10 h-44 w-56 rounded-tl-[80px] bg-gradient-to-tl from-[#072269] via-[#1245b8] to-[#2563eb]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#2563eb] via-[#fbbf24] to-[#00f2ea]"
              />

              {/* Left Wholesale Copy */}
              <div className="col-span-7 relative z-10 pr-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#072269] to-[#1e40af] px-2.5 py-0.5 text-[9.5px] font-black text-amber-300 shadow-xs">
                  <Zap className="h-2.5 w-2.5 fill-amber-300" />
                  4D LIVE AD • 850+ ITEMS
                </span>

                <h1 className="mt-1.5 text-[20px] min-[390px]:text-[22px] font-black leading-[1.06] tracking-tight text-[#072269]">
                  Your Trusted
                  <span className="block text-[#1245b8]">Wholesale</span>
                  <span className="block text-[#d97706]">Partner</span>
                </h1>

                <p className="mt-1 text-[10px] font-extrabold text-slate-700 leading-tight">
                  Quality Products • Best Prices • Fast Delivery
                </p>

                <div className="mt-1.5 flex flex-wrap gap-1">
                  {["Factory Rates", "360° 3D View", "35-Min Fleet"].map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-0.5 rounded-full border border-blue-200 bg-white/95 px-1.5 py-0.5 text-[8.5px] font-black text-[#072269]"
                    >
                      <Check className="h-2.5 w-2.5 text-[#1245b8] stroke-[3]" />
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onShopNow}
                  className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#2563eb] px-4 py-1.5 text-[11px] font-black text-white shadow-md shadow-blue-900/25 active:scale-95 transition"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-3.5 w-3.5 text-amber-300" />
                </button>
              </div>

              {/* Right Auto-Rotating 3D Product Card */}
              <div className="col-span-5 relative z-10 pt-4 flex flex-col items-center">
                {currentProd && (
                  <div className="w-full rounded-2xl border-2 border-white bg-white/95 p-2 text-center shadow-[0_12px_26px_rgba(7,34,105,0.28)]">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="rounded-full bg-[#072269] px-1.5 py-0.5 text-[8px] font-black text-amber-300">
                        {currentProd.discount ? `-${currentProd.discount}% OFF` : "BESTSELLER"}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpen3D?.(currentProd)}
                        aria-label={`Inspect ${currentProd.name} in 3D`}
                        className="flex h-5 w-5 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-[#1245b8] active:scale-90"
                      >
                        <Box className="h-3 w-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpen3D?.(currentProd)}
                      className="mx-auto flex h-[74px] w-full items-center justify-center rounded-xl bg-[#f8fbff] p-1"
                    >
                      <ProductPackArt
                        product={currentProd}
                        priority
                        className="h-full w-full max-w-[70px] max-h-[70px]"
                      />
                    </button>

                    <div className="mt-1 truncate text-[10.5px] font-black text-[#072269]">
                      {currentProd.name}
                    </div>
                    <div className="truncate text-[8.5px] font-bold text-slate-500">
                      {currentProd.unit}
                    </div>

                    <div className="mt-1.5 flex items-center justify-between gap-1">
                      <span className="text-[11px] font-black text-[#072269]">
                        {formatMoney(currentProd.price, currency)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAddProduct?.(currentProd.id)}
                        className="inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-[#2563eb] to-[#072269] px-2 py-0.5 text-[9.5px] font-black text-white shadow-xs active:scale-95"
                      >
                        <Plus className="h-2.5 w-2.5 stroke-[3]" />
                        Add
                      </button>
                    </div>
                  </div>
                )}

                {/* Product Carousel Indicator Dots */}
                <div className="mt-1.5 flex items-center gap-1">
                  {SPOTLIGHT_PRODUCTS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`Show ${item.name}`}
                      onClick={() => setProdIdx(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === prodIdx ? "w-4 bg-amber-400" : "w-1.5 bg-white/70"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Slide 2: Fresh Grocery Doorstep Basket Banner */
            <div className="relative z-10 min-h-[214px] flex items-center overflow-hidden bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#2563eb]">
              <img
                src="/assets/hd/mobile-hero-basket.webp"
                alt="Fresh & Best Grocery Items At Your Doorstep"
                width={760}
                height={428}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover object-right select-none pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#072269]/95 via-[#1245b8]/78 to-transparent"
              />
              <div className="relative z-10 flex flex-col items-start justify-center px-4 py-5 max-w-[66%]">
                <h2 className="text-[21px] font-black leading-[1.12] text-white drop-shadow">
                  Fresh &amp; Best
                  <br />
                  Grocery Items
                </h2>
                <p className="mt-1 text-xs font-bold text-blue-100">At Your Doorstep</p>
                <button
                  type="button"
                  onClick={onShopNow}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#fbbf24] px-4 py-1.5 text-xs font-black text-[#072269] shadow-md active:scale-95 transition"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-3.5 w-3.5 stroke-[2.8]" />
                </button>
              </div>
            </div>
          )}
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
              className="hp-mirror-glass flex flex-col items-center justify-center rounded-2xl py-2 px-1 text-center active:scale-95 transition"
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-xl ${item.iconCls} shadow-xs`}
              >
                <Icon className="h-4.5 w-4.5" />
              </span>
              <span className="mt-1 text-[10px] font-black text-[#072269] leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </section>

      {/* 4x2 Category Showcase Grid with Royal Blue Item Bars */}
      <section
        id="categoriesSection"
        className="scroll-mt-36 hp-mirror-panel rounded-3xl border border-white/90 p-2.5"
      >
        <div className="mb-2 flex items-center justify-between px-1">
          <h2 className="text-[14px] font-black text-[#072269]">Our Categories</h2>
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className="inline-flex items-center gap-1 text-[11px] font-black text-[#1245b8]"
          >
            <span>See All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(isActive ? "all" : cat.id)}
                className={`group flex flex-col overflow-hidden rounded-2xl bg-white text-left border transition active:scale-95 ${
                  isActive
                    ? "border-amber-400 ring-2 ring-amber-300 shadow-lg"
                    : "border-white/95 shadow-sm"
                }`}
              >
                <div className="flex h-[68px] w-full items-center justify-center bg-white p-1">
                  <CategoryIcon3D
                    id={cat.id}
                    cover
                    className="h-full w-full rounded-lg object-center"
                  />
                </div>
                <div className="flex flex-1 items-center justify-between gap-0.5 bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#1d4ed8] px-1.5 py-1.5 text-white">
                  <div className="min-w-0 leading-[1.08]">
                    <div className="line-clamp-2 text-[8.5px] font-black tracking-tight">
                      {cat.name}
                    </div>
                    <div className="mt-0.5 text-[7.5px] font-bold text-sky-200">
                      {cat.itemCount} Items
                    </div>
                  </div>
                  <span className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-white/80 bg-white/15">
                    <ChevronRight className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
});

export default MobileHomeShowcase;
