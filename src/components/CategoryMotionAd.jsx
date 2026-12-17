import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Package,
  Tag,
  Truck,
  Sparkles,
  ArrowRight,
  Pause,
  Play,
  Zap,
} from "lucide-react";
import { CATEGORIES } from "../data/catalog";
import { CategoryIcon3D, HpLogoMark } from "./ArtworkIcons";

const MEGA_PRODUCTS = [
  { id: "grocery", title: "Rice 25kg", price: "Rs. 2,450", img: "/assets/hd/prod-rice.jpg", ring: "border-blue-300" },
  { id: "grocery", title: "Sugar 50kg", price: "Rs. 6,950", img: "/assets/hd/prod-sugar.png", ring: "border-cyan-300" },
  { id: "grocery", title: "Flour 25kg", price: "Rs. 1,850", img: "/assets/hd/prod-flour.jpg", ring: "border-amber-300" },
  { id: "cleaning", title: "Cleaning 4x", price: "Rs. 1,350", img: "/assets/hd/cat-cleaning.jpg", ring: "border-emerald-300" },
  { id: "packaging", title: "5-Ply Cartons", price: "Rs. 2,850", img: "/assets/hd/cat-packaging.jpg", ring: "border-orange-300" },
  { id: "tissue", title: "Tissue Case", price: "Rs. 2,190", img: "/assets/hd/cat-tissue.jpg", ring: "border-sky-300" },
  { id: "plastic", title: "Food Tubs 50x", price: "Rs. 1,290", img: "/assets/hd/cat-plastic.jpg", ring: "border-violet-300" },
  { id: "paper", title: "Paper Rolls", price: "Rs. 1,450", img: "/assets/hd/cat-paper.jpg", ring: "border-slate-300" },
  { id: "polythene", title: "Poly Bags", price: "Rs. 690", img: "/assets/hd/cat-polythene.jpg", ring: "border-blue-400" },
  { id: "thermapole", title: "Cooler Box", price: "Rs. 1,590", img: "/assets/hd/cat-thermapole.jpg", ring: "border-teal-300" },
  { id: "cleaning", title: "Dish Wash", price: "Rs. 340", img: "/assets/cleaning/clean-01.jpg", ring: "border-pink-300" },
  { id: "cleaning", title: "Glass Cleaner", price: "Rs. 290", img: "/assets/cleaning/clean-02.jpg", ring: "border-indigo-300" },
  { id: "cleaning", title: "Hand Wash", price: "Rs. 320", img: "/assets/cleaning/clean-04.jpg", ring: "border-lime-400" },
  { id: "cleaning", title: "Floor Fresh", price: "Rs. 410", img: "/assets/cleaning/clean-05.jpg", ring: "border-purple-300" },
  { id: "cleaning", title: "Bleach Pro", price: "Rs. 380", img: "/assets/cleaning/clean-06.jpg", ring: "border-rose-300" },
  { id: "grocery", title: "Grocery Packs", price: "Rs. 990", img: "/assets/hd/cat-grocery.jpg", ring: "border-amber-400" },
];

const LETTER_PALETTE = [
  "#1d4ed8", // Royal Blue
  "#0ea5e9", // Sky Cyan
  "#7c3aed", // Violet
  "#e11d48", // Rose Red
  "#f59e0b", // Gold Amber
  "#10b981", // Emerald Green
  "#2563eb", // Cobalt
  "#ec4899", // Magenta
  "#0284c7", // Ocean Blue
  "#ea580c", // Vibrant Orange
  "#8b5cf6", // Purple
  "#16a34a", // Fresh Green
  "#d97706", // Warm Gold
  "#4f46e5", // Indigo
  "#06b6d4", // Aqua
];

const BRAND_WORD = "HAZARA PACKAGES";

export default function CategoryMotionAd({
  onSelectCategory,
  onOpenBulkQuote,
  embedded = false,
}) {
  const [scene, setScene] = useState(0); // 0: All 8 Categories + Tree | 1: 16 Products Motion Stream | 2: Express Fleet + Trolley | 3: Multi-Color Ring Finale
  const [paused, setPaused] = useState(false);

  // Fast 2.0s cycle per scene
  useEffect(() => {
    if (paused) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const id = setInterval(() => {
      setScene((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div
      className={
        embedded
          ? "relative flex h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#ffffff] via-[#f5f9ff] to-[#e8f0ff]"
          : "mt-3.5 sm:mt-5 relative overflow-hidden rounded-[24px] sm:rounded-[30px] border-[1.5px] border-blue-200/95 bg-gradient-to-br from-[#ffffff] via-[#f5f9ff] to-[#e8f0ff] shadow-[0_12px_32px_rgba(18,69,184,0.12)]"
      }
    >
      {/* Multi-Color Soft Radial Accents (Zero blur filter cost) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-10 top-4 h-32 w-32 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(103,232,249,0.22) 0%, transparent 70%)" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-2 h-36 w-36 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(252,211,77,0.22) 0%, transparent 70%)" }}
      />

      {/* Top Strip Controls */}
      <div
        className={`relative z-20 flex items-center justify-between px-3 pt-2 sm:px-6 sm:pt-3 ${
          embedded ? "pr-24 sm:pr-36" : ""
        }`}
      >
        <button
          type="button"
          onClick={onOpenBulkQuote}
          className="inline-flex items-center gap-1 rounded-full border border-amber-300/90 bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#7c3aed] px-2.5 py-0.5 text-[9px] sm:px-3.5 sm:py-1 sm:text-xs font-black text-white shadow-sm hover:brightness-110 transition"
        >
          <Zap className="h-3 w-3 text-amber-300 animate-pulse" />
          <span>850+ ITEMS • UP TO 50% OFF</span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play Ad" : "Pause Ad"}
            className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full border border-blue-200 bg-white text-[#072269] shadow-2xs hover:bg-blue-50 transition"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          </button>
          <button
            type="button"
            onClick={() => setScene((prev) => (prev + 1) % 4)}
            aria-label="Next Ad Scene"
            className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full border border-blue-200 bg-white text-[#072269] shadow-2xs hover:bg-blue-50 transition"
          >
            <ChevronDown className="h-3.5 w-3.5 -rotate-90" />
          </button>
        </div>
      </div>

      {/* CONTINUOUS START-TO-END BIG MULTI-COLOR ANIMATED "HAZARA PACKAGES" DESIGN */}
      <div className="relative z-20 mx-auto mt-0.5 flex flex-col items-center justify-center px-2">
        <div className="flex items-center justify-center gap-1.5 sm:gap-3 rounded-2xl border border-blue-200/80 bg-white/95 px-2.5 py-0.5 sm:px-5 sm:py-1.5 shadow-sm">
          <motion.div
            animate={{ rotate: [0, -6, 6, 0], scale: [1, 1.07, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="shrink-0"
          >
            <HpLogoMark className="w-8 h-6 sm:w-11 sm:h-8" />
          </motion.div>

          <h2
            aria-label="HAZARA PACKAGES"
            className="flex flex-wrap items-center justify-center font-black tracking-tight text-lg sm:text-3xl md:text-4xl leading-none select-none"
          >
            {BRAND_WORD.split("").map((ch, idx) =>
              ch === " " ? (
                <span key={`sp-${idx}`} className="w-1.5 sm:w-3" />
              ) : (
                <motion.span
                  key={`${ch}-${idx}`}
                  animate={{
                    y: [0, -4, 0],
                    scale: [1, 1.1, 1],
                    rotate: [0, idx % 2 === 0 ? 2 : -2, 0],
                  }}
                  transition={{
                    duration: 1.15,
                    delay: idx * 0.055,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{
                    color: LETTER_PALETTE[idx % LETTER_PALETTE.length],
                    textShadow: "0 2px 8px rgba(18,69,184,0.16)",
                  }}
                  className="inline-block"
                >
                  {ch}
                </motion.span>
              )
            )}
          </h2>
        </div>
        {/* Multi-Color Gradient Animated Underline Bar */}
        <motion.div
          animate={{ scaleX: [0.85, 1.05, 0.85] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="mt-1 h-1 w-44 sm:w-80 rounded-full bg-gradient-to-r from-blue-600 via-pink-500 via-amber-400 to-emerald-500 shadow-xs"
        />
      </div>

      {/* Main High-Speed Multi-Product Motion Stage */}
      <div
        className={`relative z-10 flex ${
          embedded ? "h-[176px] sm:h-[268px]" : "h-[180px] sm:h-[245px]"
        } w-full items-center justify-center px-2.5 sm:px-7`}
      >
        <AnimatePresence mode="wait">
          {scene === 0 && (
            /* Scene 0: Curved Multi-Color Fan Rays + ALL 8 Big HD Categories */
            <motion.div
              key="scene-all-cats"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.2 }}
              className="flex h-full w-full max-w-5xl flex-col items-center justify-center"
            >
              <svg
                viewBox="0 0 600 32"
                className="h-5 sm:h-7 w-full max-w-2xl overflow-visible shrink-0"
                aria-hidden="true"
              >
                {[65, 138, 212, 286, 360, 434, 508, 550].map((targetX, i) => (
                  <motion.path
                    key={targetX}
                    d={`M 300 0 C 300 16, ${targetX} 12, ${targetX} 30`}
                    fill="none"
                    stroke={LETTER_PALETTE[i % LETTER_PALETTE.length]}
                    strokeOpacity="0.45"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.26, delay: i * 0.02 }}
                  />
                ))}
              </svg>

              <div className="grid w-full grid-cols-4 gap-1.5 sm:gap-2.5 sm:grid-cols-8">
                {CATEGORIES.map((cat, i) => (
                  <motion.button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    initial={{ scale: 0.72, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.02 + i * 0.03,
                      type: "spring",
                      stiffness: 440,
                      damping: 19,
                    }}
                    className="group flex flex-col items-center overflow-hidden rounded-xl sm:rounded-2xl border-2 border-blue-200/90 bg-white shadow-sm hover:scale-105 active:scale-95 transition"
                  >
                    <div className="relative h-10 sm:h-20 w-full bg-white overflow-hidden">
                      <CategoryIcon3D id={cat.id} cover className="w-full h-full object-cover" />
                      <span className="absolute top-0.5 right-0.5 rounded-full bg-[#072269]/90 px-1.5 text-[7px] sm:text-[9px] font-black text-amber-300">
                        {cat.itemCount}+
                      </span>
                    </div>
                    <div
                      style={{ backgroundColor: LETTER_PALETTE[i % LETTER_PALETTE.length] }}
                      className="w-full px-1 py-0.5 sm:py-1 text-center"
                    >
                      <span className="block truncate text-[8px] sm:text-[10.5px] font-black text-white">
                        {cat.name.replace(" Containers", "").replace(" Bags", "").replace(" Items", "")}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {scene === 1 && (
            /* Scene 1: KAAFI SAARE PRODUCTS (16 Live Products Moving Fast in Dual Animated Rows!) */
            <motion.div
              key="scene-mega-stream"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden"
            >
              {/* Row 1: Fast Left-Gliding Big Products */}
              <motion.div
                animate={{ x: ["0%", "-18%", "0%"] }}
                transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center gap-2 sm:gap-3"
              >
                {MEGA_PRODUCTS.slice(0, 8).map((item, idx) => (
                  <button
                    key={`${item.title}-${idx}`}
                    type="button"
                    onClick={() => onSelectCategory(item.id)}
                    className={`flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl border-2 ${item.ring} bg-white px-2 py-1.5 sm:px-3 sm:py-2 shadow-sm hover:scale-105 transition`}
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="h-10 w-10 sm:h-14 sm:w-14 rounded-lg object-contain bg-white"
                    />
                    <div className="text-left">
                      <div className="text-[9.5px] sm:text-xs font-black text-[#072269] whitespace-nowrap">
                        {item.title}
                      </div>
                      <div className="text-[8.5px] sm:text-[11px] font-extrabold text-emerald-600 whitespace-nowrap">
                        {item.price}
                      </div>
                    </div>
                  </button>
                ))}
              </motion.div>

              {/* Row 2: Fast Opposite Right-Gliding Products */}
              <motion.div
                animate={{ x: ["-18%", "0%", "-18%"] }}
                transition={{ duration: 2.0, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center gap-2 sm:gap-3"
              >
                {MEGA_PRODUCTS.slice(8, 16).map((item, idx) => (
                  <button
                    key={`${item.title}-${idx}`}
                    type="button"
                    onClick={() => onSelectCategory(item.id)}
                    className={`flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-xl sm:rounded-2xl border-2 ${item.ring} bg-white px-2 py-1.5 sm:px-3 sm:py-2 shadow-sm hover:scale-105 transition`}
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="h-10 w-10 sm:h-14 sm:w-14 rounded-lg object-contain bg-white"
                    />
                    <div className="text-left">
                      <div className="text-[9.5px] sm:text-xs font-black text-[#072269] whitespace-nowrap">
                        {item.title}
                      </div>
                      <div className="text-[8.5px] sm:text-[11px] font-extrabold text-blue-600 whitespace-nowrap">
                        {item.price}
                      </div>
                    </div>
                  </button>
                ))}
              </motion.div>
            </motion.div>
          )}

          {scene === 2 && (
            /* Scene 2: Big Express Truck + Loaded Trolley + Colorful High-Speed Steps */
            <motion.div
              key="scene-fleet-trolley"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid w-full max-w-5xl grid-cols-12 items-center gap-2 sm:gap-4"
            >
              <motion.div
                initial={{ x: -24, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 20 }}
                className="col-span-5 flex items-center justify-center gap-1 rounded-2xl border-2 border-blue-200 bg-white p-2 sm:p-3 shadow-md"
              >
                <img
                  src="/assets/hd/hero-trolley.jpg"
                  alt="Loaded Bulk Cart"
                  className="h-20 sm:h-32 w-1/2 object-contain"
                />
                <img
                  src="/assets/hd/bulk-truck.jpg"
                  alt="Express Fleet"
                  className="h-20 sm:h-32 w-1/2 object-contain"
                />
              </motion.div>

              <div className="col-span-7 flex flex-col gap-1.5 sm:gap-2">
                {[
                  {
                    pill: "850+ Items Ready",
                    text: "Rice • Sugar • Cartons • Cleaning • Tissue",
                    Icon: Tag,
                    tone: "from-blue-600 to-cyan-500 text-white",
                  },
                  {
                    pill: "Up to 50% OFF",
                    text: "Factory Direct Wholesale Tier Rates",
                    Icon: Package,
                    tone: "from-amber-500 to-orange-500 text-white",
                  },
                  {
                    pill: "35-Min Fleet",
                    text: "Super-Fast Delivery Across Hazara",
                    Icon: Truck,
                    tone: "from-emerald-600 to-teal-500 text-white",
                  },
                ].map((step, i) => (
                  <motion.div
                    key={step.pill}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.2 }}
                    className="flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-2.5 py-1.5 sm:px-4 sm:py-2 shadow-sm"
                  >
                    <span
                      className={`inline-flex items-center gap-1 rounded-lg bg-gradient-to-r ${step.tone} px-2 py-1 text-[9px] sm:text-xs font-black shrink-0 shadow-2xs`}
                    >
                      <step.Icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      {step.pill}
                    </span>
                    <span className="truncate text-[9.5px] sm:text-xs font-bold text-[#072269]">
                      {step.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {scene === 3 && (
            /* Scene 3: Multi-Product Showcase Grid Flanking Rotating Multi-Color Rings + Big CTA */
            <motion.div
              key="scene-mega-finale"
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex w-full max-w-5xl items-center justify-between gap-2 sm:gap-4"
            >
              {/* Left 4 Big Products */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                {MEGA_PRODUCTS.slice(0, 4).map((p, idx) => (
                  <motion.button
                    key={p.title}
                    type="button"
                    onClick={() => onSelectCategory(p.id)}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: idx * 0.04, type: "spring", stiffness: 400 }}
                    className={`rounded-xl border-2 ${p.ring} bg-white p-1 sm:p-1.5 shadow-sm hover:scale-105 transition`}
                  >
                    <img src={p.img} alt={p.title} className="h-10 w-10 sm:h-14 sm:w-14 object-contain" />
                  </motion.button>
                ))}
              </div>

              {/* Center Spinning Multi-Color Rings + Big Quote CTA */}
              <div className="relative flex flex-col items-center justify-center text-center">
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute h-24 w-24 sm:h-32 sm:w-32 rounded-full border-2 border-dashed border-cyan-500/80"
                />
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute h-28 w-28 sm:h-36 sm:w-36 rounded-full border-2 border-dotted border-amber-500/80"
                />
                <div className="relative z-10 rounded-2xl border border-blue-200 bg-white/95 px-3 py-2 sm:px-5 sm:py-3 shadow-md">
                  <div className="text-[10px] sm:text-xs font-black text-[#1245b8]">
                    WHOLESALE &amp; RETAIL HUB
                  </div>
                  <div className="text-sm sm:text-xl font-black text-emerald-600">
                    SAVE UP TO 50%
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenBulkQuote}
                  className="btn-sheen relative z-20 mt-2 inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-gradient-to-r from-[#2563eb] via-[#7c3aed] to-[#db2777] px-3.5 py-1.5 sm:px-6 sm:py-2 text-[10px] sm:text-sm font-black text-white shadow-lg hover:brightness-110 active:scale-95 transition"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  <span>Calculate Bulk Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Right 4 Big Products */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                {MEGA_PRODUCTS.slice(4, 8).map((p, idx) => (
                  <motion.button
                    key={p.title}
                    type="button"
                    onClick={() => onSelectCategory(p.id)}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: idx * 0.04, type: "spring", stiffness: 400 }}
                    className={`rounded-xl border-2 ${p.ring} bg-white p-1 sm:p-1.5 shadow-sm hover:scale-105 transition`}
                  >
                    <img src={p.img} alt={p.title} className="h-10 w-10 sm:h-14 sm:w-14 object-contain" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Interactive Multi-Color Scene Dots */}
      <div className="relative z-20 flex items-center justify-center gap-1.5 pb-2 sm:pb-2.5">
        {["Categories", "16 Products", "Fleet", "Mega Deal"].map((name, idx) => (
          <button
            key={name}
            type="button"
            aria-label={`Scene ${name}`}
            onClick={() => setScene(idx)}
            className={`h-1.5 sm:h-2 rounded-full transition-all ${
              scene === idx
                ? "w-7 bg-gradient-to-r from-blue-600 via-purple-600 to-amber-500"
                : "w-2 bg-slate-300 hover:bg-blue-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
