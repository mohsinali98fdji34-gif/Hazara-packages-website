import React, { memo } from "react";
import {
  ArrowRight,
  ShieldCheck,
  Tag,
  Truck,
  Headphones,
} from "lucide-react";
import { CATEGORIES } from "../data/catalog";
import { CategoryIcon3D } from "./ArtworkIcons";

const DesktopHomeShowcase = memo(function DesktopHomeShowcase({
  activeCategory,
  onSelectCategory,
  onOpenAI,
  onShopNow,
  heroParallaxRef,
}) {
  return (
    <div className="hidden md:block mx-auto max-w-[1360px] px-5 pt-4 pb-2 space-y-5">
      {/* Laptop Hero Banner (Trolley + Modern Storefront + Clean Left Typography) */}
      <section ref={heroParallaxRef} className="relative">
        <div className="hp-laptop-heavy-border rounded-3xl overflow-hidden shadow-2xl">
          <div className="relative min-h-[340px] lg:min-h-[385px] overflow-hidden rounded-[22px] bg-[#eaf4ff] flex items-center">
            <img
              src="/assets/hd/laptop-hero-bg.webp"
              alt="HAZARA PACKAGES Wholesale & Retail Store Banner"
              width={1200}
              height={675}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-right select-none pointer-events-none"
            />
            {/* Clean Left Readability Frost Gradient */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#f4f9ff]/95 via-[#eaf4ff]/82 to-transparent"
              style={{ maxWidth: "66%" }}
            />

            {/* Left Brand & CTA Copy */}
            <div className="relative z-10 max-w-xl px-8 lg:px-12 py-8">
              <h1 className="font-black tracking-tight leading-[0.98]">
                <span className="block text-4xl lg:text-5xl text-[#1245b8] drop-shadow-xs">
                  HAZARA
                </span>
                <span className="block text-4xl lg:text-5xl text-[#f59e0b] drop-shadow-xs mt-1">
                  PACKAGES
                </span>
              </h1>
              <div className="mt-2.5 text-lg lg:text-xl font-black text-[#072269]">
                Wholesale &amp; Retail Store
              </div>
              <p className="mt-1 text-sm lg:text-base font-bold italic text-[#1245b8]">
                Shop Smart... Live Better...
              </p>

              <button
                type="button"
                onClick={onShopNow}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#fbbf24] hover:bg-amber-300 px-6 py-2.5 text-sm font-black text-[#072269] shadow-lg shadow-amber-500/25 transition-transform hover:scale-105 active:scale-95"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4 stroke-[2.8]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Trust Feature Strip */}
      <section
        id="desktopTrustStrip"
        className="grid grid-cols-4 gap-3.5"
      >
        {[
          {
            title: "Best Quality",
            sub: "Products",
            icon: ShieldCheck,
            onClick: onShopNow,
          },
          {
            title: "Affordable",
            sub: "Prices",
            icon: Tag,
            onClick: () => onSelectCategory("all"),
          },
          {
            title: "Fast Delivery",
            sub: "Service",
            icon: Truck,
            onClick: onShopNow,
          },
          {
            title: "24/7 Support",
            sub: "Live Help",
            icon: Headphones,
            onClick: onOpenAI,
          },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={item.title}
              type="button"
              data-hp-reveal
              style={{ "--sr-delay": `${idx * 65}ms` }}
              onClick={item.onClick}
              className="hp-mirror-panel flex items-center gap-3.5 rounded-2xl border border-white/95 px-4 py-3 text-left transition-transform hover:-translate-y-1"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#072269] text-white shadow-sm">
                <Icon className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <div className="text-sm font-black text-[#072269]">{item.title}</div>
                <div className="text-xs font-bold text-[#1245b8]">{item.sub}</div>
              </div>
            </button>
          );
        })}
      </section>

      {/* Centered "Our Categories" Strip + View All Button */}
      <section
        id="categoriesSection"
        className="scroll-mt-40 hp-mirror-panel rounded-3xl border border-white/90 p-5"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="hidden lg:block flex-1 h-[1.5px] bg-gradient-to-r from-transparent to-blue-200" />
          <h2 className="text-xl font-black text-[#072269] tracking-tight whitespace-nowrap">
            Our Categories
          </h2>
          <div className="flex-1 h-[1.5px] bg-gradient-to-r from-blue-200 to-transparent" />
          <button
            type="button"
            onClick={() => {
              onSelectCategory("all");
              onShopNow();
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563eb] to-[#072269] px-4 py-1.5 text-xs font-black text-white shadow-md hover:brightness-110 transition"
          >
            <span>View All</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-4 lg:grid-cols-8 gap-3">
          {CATEGORIES.map((cat, idx) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                data-hp-reveal
                style={{ "--sr-delay": `${idx * 45}ms` }}
                onClick={() => onSelectCategory(isActive ? "all" : cat.id)}
                className={`group flex flex-col items-center rounded-2xl bg-white p-2 text-center border transition-all duration-200 hover:-translate-y-1.5 ${
                  isActive
                    ? "border-[#1245b8] ring-2 ring-blue-300 shadow-lg"
                    : "border-blue-100 shadow-sm hover:shadow-md"
                }`}
              >
                <div className="flex h-24 w-full items-center justify-center overflow-hidden rounded-xl bg-[#f8fbff]">
                  <CategoryIcon3D
                    id={cat.id}
                    cover
                    className="h-full w-full object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span className="mt-2 line-clamp-1 text-xs font-black text-[#072269]">
                  {cat.name}
                </span>
                <span className="text-[10px] font-bold text-[#1245b8]">
                  {cat.itemCount} Items
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
});

export default DesktopHomeShowcase;
