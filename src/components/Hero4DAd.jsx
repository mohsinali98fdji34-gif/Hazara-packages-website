import { useState, useEffect, useMemo } from "react";
import { ArrowRight, Box, Plus, Zap } from "lucide-react";
import { PRODUCTS } from "../data/catalog";
import { formatMoney } from "../i18n/translations";
import { ProductPackArt } from "./ArtworkIcons";

const SPOTLIGHT_SCENES = [
  {
    productId: "rice-25kg",
    badge: "SUPER KERNEL",
    highlight: "9% OFF • BULK DEAL",
    tag: "Export Sack 25kg",
  },
  {
    productId: "cleaning-pro-bundle",
    badge: "CLEANING PRO",
    highlight: "18% OFF • 4-PACK",
    tag: "Floor + Glass + Bleach",
  },
  {
    productId: "hp-corrugated-box",
    badge: "5-PLY KRAFT",
    highlight: "16% OFF • 20 PCS",
    tag: "Heavy Master Cartons",
  },
  {
    productId: "sugar-50kg",
    badge: "REFINED WHITE",
    highlight: "7% OFF • MILL RATE",
    tag: "Commercial 50kg Bag",
  },
  {
    productId: "food-tubs-50",
    badge: "BISTRO TUBS",
    highlight: "17% OFF • BPA FREE",
    tag: "50 Containers + Lids",
  },
  {
    productId: "flour-25kg",
    badge: "CHAKI ATTA",
    highlight: "WHOLESALE PACK",
    tag: "Fresh 25kg Wheat Bag",
  },
  {
    productId: "ultra-soft-tissue",
    badge: "ROSE VELVET",
    highlight: "15% OFF • 24 BOXES",
    tag: "2-Ply Luxury Case",
  },
  {
    productId: "thermapole-cooler",
    badge: "COLD CHAIN",
    highlight: "17% OFF • INSULATED",
    tag: "24L High-Density Box",
  },
];

export default function Hero4DAd({
  t,
  currency,
  reducedMotion,
  heroTilt,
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
    }, 2600);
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
      {/* Main Split Stage: Left Brand Ad Copy + Right Multi-Product 4D Showcase */}
      <div className="grid grid-cols-12 items-center gap-2 px-3.5 pt-4 pb-5 sm:gap-6 sm:px-10 sm:pt-7 sm:pb-8">
        {/* Left Side Ad Copy */}
        <div className="col-span-6 flex flex-col items-start">
          {/* Live 4D Ad Pill */}
          <div className="hero-stagger mb-2 inline-flex items-center gap-1.5 rounded-full border border-amber-300/90 bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#1d4ed8] px-2.5 py-1 text-[9px] font-black tracking-wide text-white shadow-md shadow-blue-900/20 sm:mb-3 sm:px-3.5 sm:py-1.5 sm:text-xs">
            <Zap className="h-3 w-3 text-amber-300 animate-pulse sm:h-3.5 sm:w-3.5" />
            <span>4D LIVE AD • 850+ ITEMS</span>
          </div>

          <h1 className="hero-stagger text-[24px] font-black leading-[1.03] tracking-tight sm:text-[52px]">
            <span className="block text-[#072269]">{t.heroLine1}</span>
            <span className="hp-text-light-navy block">Wholesale</span>
            <span className="relative inline-block text-[#1456d8]">
              Partner
              <span
                aria-hidden="true"
                className="mt-0.5 block h-1 w-full rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-blue-500 sm:h-1.5"
              />
            </span>
          </h1>

          <p className="hero-stagger mt-1.5 text-[10.5px] font-extrabold leading-snug text-[#0f2447] sm:mt-3 sm:text-base">
            {t.heroSub}
          </p>

          {/* Compact Animated Ad Perks Pills (Desktop & Large Mobile) */}
          <div className="hero-stagger mt-2 flex flex-wrap gap-1 sm:mt-3 sm:gap-2">
            {["Factory Rates", "360° 3D View", "35-Min Fleet"].map((perk) => (
              <span
                key={perk}
                className="rounded-lg border border-blue-200/90 bg-white/90 px-1.5 py-0.5 text-[9px] font-extrabold text-[#0b3ba8] shadow-2xs sm:px-2.5 sm:py-1 sm:text-[11px]"
              >
                ✓ {perk}
              </span>
            ))}
          </div>

          {/* Primary Shop CTA + 3D Quick Launch */}
          <div className="hero-stagger mt-3 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-3">
            <button
              type="button"
              onClick={onShopNow}
              className="btn-sheen inline-flex items-center gap-1.5 rounded-full border border-amber-300/80 bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] px-4 py-2 text-[12.5px] font-black text-white shadow-[0_8px_20px_rgba(18,69,184,0.42)] transition-transform hover:scale-[1.03] active:scale-[0.98] sm:gap-2.5 sm:px-7 sm:py-3 sm:text-lg"
            >
              {t.shopNow}
              <ArrowRight className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            </button>
          </div>
        </div>

        {/* Right Side: Balanced Medium 4D Multi-Product Floating Stage */}
        <div
          style={
            heroTilt.rx !== 0 || heroTilt.ry !== 0
              ? {
                  transform: `perspective(950px) rotateX(${heroTilt.rx}deg) rotateY(${heroTilt.ry}deg)`,
                  transition: "transform 200ms ease-out",
                }
              : undefined
          }
          className="col-span-6 relative flex h-[234px] items-center justify-center sm:h-[345px]"
        >
          {/* Rotating 4D Glowing Orbital Halo Rings */}
          <div
            aria-hidden="true"
            className="hp-ad-ring pointer-events-none absolute h-[175px] w-[175px] rounded-full border-2 border-dashed border-amber-300/85 bg-gradient-to-tr from-blue-500/20 via-white/30 to-amber-300/25 shadow-[0_0_32px_rgba(37,99,235,0.28)] sm:h-[300px] sm:w-[300px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[140px] w-[140px] rounded-full border border-blue-400/45 sm:h-[235px] sm:w-[235px]"
            style={{ background: "radial-gradient(circle, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.18) 65%, transparent 100%)" }}
          />

          {/* 4 Orbiting Floating Satellite Products Visible Simultaneously */}
          <button
            type="button"
            onClick={() => onOpen3D(satellites[0])}
            title={satellites[0].name}
            className="hp-ad-sat-a absolute -left-1 top-0 z-10 flex h-11 w-11 flex-col items-center justify-center rounded-2xl border border-blue-200 bg-gradient-to-b from-white to-[#e3efff] p-1 shadow-[0_6px_14px_rgba(7,34,105,0.22)] hover:scale-110 transition sm:left-3 sm:top-2 sm:z-30 sm:h-20 sm:w-20 sm:p-1.5"
          >
            <ProductPackArt product={satellites[0]} priority className="h-8 w-8 sm:h-14 sm:w-14" />
          </button>

          <button
            type="button"
            onClick={() => onOpen3D(satellites[1])}
            title={satellites[1].name}
            className="hp-ad-sat-b absolute -right-1 top-0 z-10 flex h-11 w-11 flex-col items-center justify-center rounded-2xl border border-amber-300/90 bg-gradient-to-b from-white to-[#e3efff] p-1 shadow-[0_6px_14px_rgba(7,34,105,0.22)] hover:scale-110 transition sm:right-4 sm:top-3 sm:z-30 sm:h-20 sm:w-20 sm:p-1.5"
          >
            <ProductPackArt product={satellites[1]} priority className="h-8 w-8 sm:h-14 sm:w-14" />
          </button>

          <button
            type="button"
            onClick={() => onOpen3D(satellites[2])}
            title={satellites[2].name}
            className="hp-ad-sat-b absolute bottom-5 -left-1 z-10 flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-200 bg-gradient-to-b from-white to-[#e3efff] p-1 shadow-[0_6px_14px_rgba(7,34,105,0.22)] hover:scale-110 transition sm:bottom-7 sm:left-4 sm:z-30 sm:h-18 sm:w-18"
          >
            <ProductPackArt product={satellites[2]} priority className="h-8 w-8 sm:h-12 sm:w-12" />
          </button>

          <button
            type="button"
            onClick={() => onOpen3D(satellites[3])}
            title={satellites[3].name}
            className="hp-ad-sat-a absolute bottom-5 -right-1 z-10 flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-300/90 bg-gradient-to-b from-white to-[#e3efff] p-1 shadow-[0_6px_14px_rgba(7,34,105,0.22)] hover:scale-110 transition sm:bottom-7 sm:right-4 sm:z-30 sm:h-18 sm:w-18"
          >
            <ProductPackArt product={satellites[3]} priority className="h-8 w-8 sm:h-12 sm:w-12" />
          </button>

          {/* Central Locked 4D Spotlight Card (Instant Swap — Zero GPU Layer Drop) */}
          <div className="hp-box-4d relative z-20 w-[124px] sm:w-[218px]">
            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-b from-white via-[#f7faff] to-[#dceaff] p-2.5 text-center shadow-[inset_0_2px_6px_rgba(255,255,255,0.95)] sm:p-4">
              {/* Top Discount Ribbon */}
              <div className="flex items-center justify-between gap-1">
                <span className="truncate rounded-full bg-gradient-to-r from-[#072269] to-[#1d4ed8] px-1.5 py-0.5 text-[7.5px] font-black text-white sm:px-2.5 sm:text-[10px]">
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

              {/* Floating HD Product Image */}
              <button
                type="button"
                onClick={() => onOpen3D(activeProduct)}
                className="mx-auto mt-1 flex h-[76px] w-full items-center justify-center focus:outline-none sm:mt-2 sm:h-[142px]"
              >
                <ProductPackArt
                  product={activeProduct}
                  priority
                  className="h-[72px] w-[72px] transition-transform duration-300 hover:scale-105 drop-shadow-md sm:h-[136px] sm:w-[136px]"
                />
              </button>

              {/* Spotlight Name + Price + Quick Add */}
              <h3 className="mt-0.5 truncate text-[11px] font-black text-[#072269] sm:text-sm">
                {activeProduct.name}
              </h3>
              <p className="truncate text-[9px] font-bold text-slate-500 sm:text-[11px]">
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
                  className="flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-full bg-gradient-to-r from-[#2563eb] to-[#072269] px-2 py-0.5 text-[9.5px] font-black text-white hover:brightness-110 active:scale-95 transition sm:px-2.5 sm:py-1 sm:text-[11px]"
                >
                  <Plus className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> Add
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Scene Dots at Bottom of Stage */}
          <div className="absolute -bottom-0.5 z-30 flex items-center gap-1 rounded-full bg-[#072269]/90 px-2 py-1">
            {SPOTLIGHT_SCENES.map((sc, idx) => (
              <button
                key={sc.productId}
                type="button"
                aria-label={`Show ${sc.badge}`}
                onClick={() => setSceneIdx(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === sceneIdx ? "w-4 bg-amber-300" : "w-1.5 bg-white/45"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
