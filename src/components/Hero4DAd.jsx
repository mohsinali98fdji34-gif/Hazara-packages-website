import { useState, useEffect, useMemo } from "react";
import { ArrowRight, Box, Plus, Zap } from "lucide-react";
import { PRODUCTS } from "../data/catalog";
import { formatMoney } from "../i18n/translations";
import { ProductPackArt } from "./ArtworkIcons";

const SPOTLIGHT_SCENES = [
  {
    productId: "cleaning-pro-bundle",
    customImg: "/assets/hd/hero-trolley.jpg",
    coverImg: true,
    badge: "MEGA TROLLEY",
    highlight: "18% OFF • 4-PACK DEAL",
    tag: "Commercial Cleaning Fleet",
  },
  {
    productId: "hp-corrugated-box",
    customImg: "/assets/hd/bulk-truck.jpg",
    coverImg: true,
    badge: "BULK FLEET",
    highlight: "UP TO 50% • DISPATCH",
    tag: "35-Min Wholesale Van",
  },
  {
    productId: "hp-corrugated-box",
    badge: "5-PLY KRAFT",
    highlight: "16% OFF • 20 PCS",
    tag: "Heavy Master Cartons",
  },
  {
    productId: "ultra-soft-tissue",
    badge: "ROSE VELVET",
    highlight: "15% OFF • 24 BOXES",
    tag: "2-Ply Luxury Case",
  },
  {
    productId: "food-tubs-50",
    badge: "BISTRO TUBS",
    highlight: "17% OFF • BPA FREE",
    tag: "50 Containers + Lids",
  },
  {
    productId: "thermapole-cooler",
    badge: "COLD CHAIN",
    highlight: "17% OFF • INSULATED",
    tag: "24L High-Density Box",
  },
  {
    productId: "hdpe-poly-bags",
    badge: "POLY CARRIERS",
    highlight: "10% OFF • 5KG PACK",
    tag: "Tear-Resistant Handle",
  },
  {
    productId: "flour-25kg",
    badge: "CHAKI ATTA",
    highlight: "WHOLESALE PACK",
    tag: "Fresh 25kg Wheat Bag",
  },
];

export default function Hero4DAd({
  t,
  currency,
  reducedMotion,
  heroTiltRef,
  onOpen3D,
  onAddQuick,
  onShopNow,
}) {
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      if ((window.scrollY || 0) < 320) {
        setSceneIdx((prev) => (prev + 1) % SPOTLIGHT_SCENES.length);
      }
    }, 2300);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  const activeScene = SPOTLIGHT_SCENES[sceneIdx];
  const activeProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === activeScene.productId) || PRODUCTS[0],
    [activeScene.productId]
  );

  // Pick 4 surrounding orbiting satellite products distinct from active spotlight
  const satellites = useMemo(() => {
    const others = PRODUCTS.filter((p) => !p.isSubCatalog && p.id !== activeProduct.id);
    const offset = (sceneIdx * 2) % others.length;
    return [0, 1, 2, 3].map((i) => others[(offset + i) % others.length]);
  }, [activeProduct.id, sceneIdx]);

  return (
    <div className="relative z-20 flex flex-col justify-between">
      {/* Main Split Stage: Animated Color-Lit Copy + Dynamic 5D Motion Product Stage */}
      <div className="grid grid-cols-12 items-center gap-2 px-3.5 pt-4 pb-5 sm:gap-6 sm:px-10 sm:pt-7 sm:pb-8">
        {/* Left Side Animated Color-Motion & Lit Typography */}
        <div className="col-span-6 flex flex-col items-start">
          {/* Glowing Multi-Color 5D Live Ad Pill */}
          <div className="hp-pill-lit hero-stagger mb-2 inline-flex items-center gap-1.5 rounded-full border border-cyan-300/90 px-2.5 py-1 text-[9px] font-black tracking-wide text-white shadow-[0_0_16px_rgba(56,189,248,0.45)] sm:mb-3 sm:px-3.5 sm:py-1.5 sm:text-xs">
            <Zap className="h-3 w-3 text-amber-300 animate-pulse sm:h-3.5 sm:w-3.5" />
            <span>5D MOTION AD • HAZARA</span>
          </div>

          <h1 className="hero-stagger text-[24px] font-black leading-[1.03] tracking-tight sm:text-[52px]">
            <span className="hp-text-motion-1 block drop-shadow-[0_2px_10px_rgba(37,99,235,0.22)]">
              {t.heroLine1}
            </span>
            <span className="hp-text-motion-2 block drop-shadow-[0_2px_12px_rgba(236,72,153,0.24)]">
              Wholesale
            </span>
            <span className="relative inline-block">
              <span className="hp-text-motion-3 drop-shadow-[0_2px_12px_rgba(245,158,11,0.26)]">
                Partner
              </span>
              <span
                aria-hidden="true"
                className="hp-bar-flow mt-0.5 block h-1 w-full rounded-full sm:h-1.5"
              />
            </span>
          </h1>

          <p className="hp-sub-lit hero-stagger mt-1.5 text-[10.5px] font-black leading-snug sm:mt-3 sm:text-base">
            {t.heroSub}
          </p>

          {/* Compact Animated Neon-Rimmed Perks Pills */}
          <div className="hero-stagger mt-2 flex flex-wrap gap-1 sm:mt-3 sm:gap-2">
            {[
              { label: "Factory Rates", ring: "border-cyan-300 text-[#072269]" },
              { label: "360° 3D View", ring: "border-pink-300 text-[#6b1152]" },
              { label: "35-Min Fleet", ring: "border-amber-300 text-[#92400e]" },
            ].map((perk) => (
              <span
                key={perk.label}
                className={`rounded-lg border ${perk.ring} bg-white/95 px-1.5 py-0.5 text-[9px] font-extrabold shadow-2xs sm:px-2.5 sm:py-1 sm:text-[11px]`}
              >
                ✓ {perk.label}
              </span>
            ))}
          </div>

          {/* Primary Shop CTA With Animated Multi-Color Glow */}
          <div className="hero-stagger mt-3 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-3">
            <button
              type="button"
              onClick={onShopNow}
              className="btn-sheen inline-flex items-center gap-1.5 rounded-full border border-cyan-200/90 bg-gradient-to-r from-[#0ea5e9] via-[#2563eb] to-[#9333ea] px-4 py-2 text-[12.5px] font-black text-white shadow-[0_8px_22px_rgba(79,70,229,0.45),0_0_16px_rgba(0,242,234,0.3)] transition-transform hover:scale-[1.03] active:scale-[0.98] sm:gap-2.5 sm:px-7 sm:py-3 sm:text-lg"
            >
              {t.shopNow}
              <ArrowRight className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            </button>
          </div>
        </div>

        {/* Right Side: Hatke 5D Multi-Color Motion Product Stage */}
        <div
          ref={heroTiltRef}
          className="col-span-6 relative flex h-[240px] items-center justify-center transition-transform duration-200 ease-out sm:h-[350px]"
        >
          {/* Rotating Mixed-Color Neon Orbital Halo */}
          <div
            aria-hidden="true"
            className="hp-ad-ring hp-hero-neon-ring pointer-events-none absolute h-[182px] w-[182px] rounded-full sm:h-[312px] sm:w-[312px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[142px] w-[142px] rounded-full border border-cyan-300/60 sm:h-[240px] sm:w-[240px]"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.75) 0%, rgba(56,189,248,0.22) 52%, transparent 100%)",
            }}
          />

          {/* 4 Orbiting Floating Satellite Products With Distinct Color Borders */}
          <button
            type="button"
            onClick={() => onOpen3D(satellites[0])}
            title={satellites[0].name}
            className="hp-ad-sat-a absolute -left-1 top-0 z-10 flex h-11 w-11 flex-col items-center justify-center rounded-2xl border-2 border-cyan-400/90 bg-gradient-to-b from-white to-[#e0f7ff] p-1 shadow-[0_6px_16px_rgba(6,182,212,0.28)] hover:scale-110 transition sm:left-3 sm:top-2 sm:z-30 sm:h-20 sm:w-20 sm:p-1.5"
          >
            <ProductPackArt product={satellites[0]} priority className="h-8 w-8 sm:h-14 sm:w-14" />
          </button>

          <button
            type="button"
            onClick={() => onOpen3D(satellites[1])}
            title={satellites[1].name}
            className="hp-ad-sat-b absolute -right-1 top-0 z-10 flex h-11 w-11 flex-col items-center justify-center rounded-2xl border-2 border-pink-400/90 bg-gradient-to-b from-white to-[#fdf2f8] p-1 shadow-[0_6px_16px_rgba(236,72,153,0.26)] hover:scale-110 transition sm:right-4 sm:top-3 sm:z-30 sm:h-20 sm:w-20 sm:p-1.5"
          >
            <ProductPackArt product={satellites[1]} priority className="h-8 w-8 sm:h-14 sm:w-14" />
          </button>

          <button
            type="button"
            onClick={() => onOpen3D(satellites[2])}
            title={satellites[2].name}
            className="hp-ad-sat-b absolute bottom-5 -left-1 z-10 flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-emerald-400/90 bg-gradient-to-b from-white to-[#ecfdf5] p-1 shadow-[0_6px_16px_rgba(16,185,129,0.26)] hover:scale-110 transition sm:bottom-7 sm:left-4 sm:z-30 sm:h-18 sm:w-18"
          >
            <ProductPackArt product={satellites[2]} priority className="h-8 w-8 sm:h-12 sm:w-12" />
          </button>

          <button
            type="button"
            onClick={() => onOpen3D(satellites[3])}
            title={satellites[3].name}
            className="hp-ad-sat-a absolute bottom-5 -right-1 z-10 flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-amber-400/90 bg-gradient-to-b from-white to-[#fffbeb] p-1 shadow-[0_6px_16px_rgba(245,158,11,0.28)] hover:scale-110 transition sm:bottom-7 sm:right-4 sm:z-30 sm:h-18 sm:w-18"
          >
            <ProductPackArt product={satellites[3]} priority className="h-8 w-8 sm:h-12 sm:w-12" />
          </button>

          {/* Central Motion Spotlight Card With Rainbow Prism LED Border */}
          <div className="hp-prism-card relative z-20 w-[132px] sm:w-[228px]">
            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-b from-white via-[#f7faff] to-[#e0ecff] p-2.5 text-center shadow-[inset_0_2px_6px_rgba(255,255,255,0.95)] sm:p-4">
              {/* Top Multi-Color Discount Ribbon */}
              <div className="flex items-center justify-between gap-1">
                <span className="truncate rounded-full bg-gradient-to-r from-[#0ea5e9] via-[#7c3aed] to-[#ec4899] px-1.5 py-0.5 text-[7.5px] font-black text-white shadow-xs sm:px-2.5 sm:text-[10px]">
                  {activeScene.highlight}
                </span>
                <button
                  type="button"
                  onClick={() => onOpen3D(activeProduct)}
                  aria-label="Inspect in 3D"
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-100 text-[#0b3ba8] hover:bg-blue-600 hover:text-white transition sm:h-6 sm:w-6"
                >
                  <Box className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" />
                </button>
              </div>

              {/* Dynamic Motion Showcase Picture (Live 3D Float + Glow Sweep) */}
              <button
                type="button"
                onClick={() => onOpen3D(activeProduct)}
                className="btn-sheen mx-auto mt-1.5 flex h-[78px] w-full items-center justify-center overflow-hidden rounded-xl bg-white p-1 focus:outline-none sm:mt-2 sm:h-[144px]"
              >
                {activeScene.customImg ? (
                  <img
                    key={activeScene.customImg}
                    src={activeScene.customImg}
                    alt={activeScene.badge}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className={`hp-hero-pic-motion h-full w-full ${
                      activeScene.coverImg ? "object-cover rounded-lg" : "object-contain"
                    } select-none`}
                  />
                ) : (
                  <ProductPackArt
                    product={activeProduct}
                    priority
                    className="hp-hero-pic-motion h-[72px] w-[72px] drop-shadow-md sm:h-[134px] sm:w-[134px]"
                  />
                )}
              </button>

              {/* Animated Lit Spotlight Title + Tag + Quick Add */}
              <h3 className="hp-text-motion-1 mt-1 truncate text-[11px] font-black sm:text-sm">
                {activeScene.customImg ? activeScene.badge : activeProduct.name}
              </h3>
              <p className="truncate text-[9px] font-bold text-slate-600 sm:text-[11px]">
                {activeScene.tag}
              </p>

              <div className="mt-1.5 flex items-center justify-between gap-1 rounded-xl bg-white/95 px-2 py-1 border border-blue-200/80 shadow-2xs sm:mt-2 sm:px-2.5 sm:py-1.5">
                <span className="whitespace-nowrap text-[11px] font-black text-[#1245b8] sm:text-sm">
                  {formatMoney(activeProduct.price, currency)}
                </span>
                <button
                  type="button"
                  onClick={() => onAddQuick(activeProduct.id)}
                  aria-label={`Add ${activeProduct.name}`}
                  className="flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#ec4899] px-2 py-0.5 text-[9.5px] font-black text-white hover:brightness-110 active:scale-95 transition sm:px-2.5 sm:py-1 sm:text-[11px]"
                >
                  <Plus className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Add
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Motion Scene Dots */}
          <div className="absolute -bottom-0.5 z-30 flex items-center gap-1 rounded-full bg-[#072269]/90 px-2 py-1 border border-cyan-300/40">
            {SPOTLIGHT_SCENES.map((sc, idx) => (
              <button
                key={`${sc.productId}-${idx}`}
                type="button"
                aria-label={`Show ${sc.badge}`}
                onClick={() => setSceneIdx(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === sceneIdx ? "w-4 bg-gradient-to-r from-cyan-300 via-amber-300 to-pink-400" : "w-1.5 bg-white/45"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
