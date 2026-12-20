import { useState, useEffect } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Zap } from "lucide-react";

const HERO_SLIDES = [
  { img: "/assets/hero-ads/banner-wholesale.jpg", title: "Wholesale Partner", category: "all", landscape: true },
  { img: "/assets/hero-ads/banner-grocery.jpg", title: "Grocery Items", category: "grocery", landscape: true },
  { img: "/assets/hero-ads/card-01.jpg", title: "All Products", category: "all", landscape: false },
  { img: "/assets/hero-ads/card-02.jpg", title: "Groceries", category: "grocery", landscape: false },
  { img: "/assets/hero-ads/card-03.jpg", title: "Food Items", category: "grocery", landscape: false },
  { img: "/assets/hero-ads/card-04.jpg", title: "Cleaning Items", category: "cleaning", landscape: false },
  { img: "/assets/hero-ads/card-05.jpg", title: "Paper Products", category: "paper", landscape: false },
  { img: "/assets/hero-ads/card-06.jpg", title: "Hardware", category: "all", landscape: false },
  { img: "/assets/hero-ads/card-07.jpg", title: "Plastic Items", category: "plastic", landscape: false },
  { img: "/assets/hero-ads/card-08.jpg", title: "Textiles", category: "all", landscape: false },
  { img: "/assets/hero-ads/card-09.jpg", title: "Disposable Items", category: "plastic", landscape: false },
  { img: "/assets/hero-ads/card-10.jpg", title: "Packaging", category: "packaging", landscape: false },
  { img: "/assets/hero-ads/card-11.jpg", title: "Fresh Vegetables", category: "grocery", landscape: false },
  { img: "/assets/hero-ads/card-12.jpg", title: "Fresh Fruits", category: "grocery", landscape: false },
  { img: "/assets/hero-ads/card-13.jpg", title: "Flour & Atta", category: "grocery", landscape: false },
  { img: "/assets/hero-ads/card-14.jpg", title: "Cooking Oil", category: "grocery", landscape: false },
  { img: "/assets/hero-ads/card-15.jpg", title: "Tea & Beverages", category: "grocery", landscape: false },
  { img: "/assets/hero-ads/card-16.jpg", title: "Cleaning Items", category: "cleaning", landscape: false },
  { img: "/assets/hero-ads/card-17.jpg", title: "Pasta & Dry Foods", category: "grocery", landscape: false },
  { img: "/assets/hero-ads/card-18.jpg", title: "Tissue & Paper", category: "tissue", landscape: false },
  { img: "/assets/hero-ads/card-19.jpg", title: "Fast Delivery", category: "all", landscape: false },
  { img: "/assets/hero-ads/card-20.jpg", title: "Best Prices", category: "all", landscape: false },
];

export default function Hero4DAd({
  t,
  reducedMotion,
  heroTiltRef,
  onSelectCategory,
  onShopNow,
}) {
  const [sceneIdx, setSceneIdx] = useState(0);

  // Auto-advance step by step sequentially through all 22 slides
  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      if ((window.scrollY || 0) < 340) {
        setSceneIdx((prev) => (prev + 1) % HERO_SLIDES.length);
      }
    }, 2000);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  // Silently preload the next upcoming slide for instant flicker-free step transitions
  useEffect(() => {
    const preload = new Image();
    preload.src = HERO_SLIDES[(sceneIdx + 1) % HERO_SLIDES.length].img;
  }, [sceneIdx]);

  const activeSlide = HERO_SLIDES[sceneIdx];
  const prevSlide = HERO_SLIDES[(sceneIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length];
  const nextSlide = HERO_SLIDES[(sceneIdx + 1) % HERO_SLIDES.length];

  const handleNext = () => setSceneIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  const handlePrev = () => setSceneIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="relative z-20 flex flex-col justify-between h-full">
      {/* Main Split Stage: Animated Color-Lit Copy + Step-by-Step 5D Motion Carousel */}
      <div className="grid grid-cols-12 items-center gap-1.5 px-3 pt-7 pb-3 sm:gap-5 sm:px-8 sm:py-3.5 h-full">
        {/* Left Side Animated Color-Motion & Lit Typography inside Soft Frosted Readability Glow */}
        <div className="col-span-6 flex flex-col items-start rounded-2xl sm:rounded-3xl bg-white/40 px-2.5 py-2 sm:px-5 sm:py-3.5 border border-white/75 shadow-[inset_0_2px_0_rgba(255,255,255,0.95),0_12px_28px_rgba(7,34,105,0.12)]">
          {/* Glowing Multi-Color 5D Live Ad Pill */}
          <div className="hp-pill-lit hero-stagger mb-2 inline-flex items-center gap-1.5 rounded-full border border-cyan-200/95 px-2.5 py-1 text-[9px] font-black tracking-wide text-white shadow-[0_0_18px_rgba(56,189,248,0.5)] sm:mb-2.5 sm:px-3.5 sm:py-1 sm:text-xs">
            <Zap className="h-3 w-3 text-amber-300 animate-pulse sm:h-3.5 sm:w-3.5" />
            <span>5D MOTION AD • HAZARA</span>
          </div>

          <h1 className="hero-stagger text-[21px] min-[390px]:text-[23px] font-black leading-[1.03] tracking-tight sm:text-[42px] md:text-[clamp(28px,4.5vh,46px)]">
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

          <p className="hp-sub-lit hero-stagger mt-1.5 pr-1 text-[9.5px] min-[390px]:text-[10px] font-black leading-snug sm:mt-3 sm:pr-0 sm:text-base">
            {t.heroSub}
          </p>

          {/* Compact Animated Neon-Rimmed Glass Perks Pills */}
          <div className="hero-stagger mt-2 flex flex-wrap gap-1 sm:mt-3 sm:gap-2">
            {[
              { label: "Factory Rates", ring: "border-blue-200 text-[#072269]" },
              { label: "360° 3D View", ring: "border-sky-200 text-[#0b3ba8]" },
              { label: "35-Min Fleet", ring: "border-amber-300 text-[#92400e]" },
            ].map((perk) => (
              <span
                key={perk.label}
                className={`hp-mirror-btn rounded-lg border ${perk.ring} px-1.5 py-0.5 text-[8.5px] font-extrabold sm:px-2.5 sm:py-1 sm:text-[11px]`}
              >
                ✓ {perk.label}
              </span>
            ))}
          </div>

          {/* Primary Shop CTA With Animated Royal Blue & Cyan 5D Glow */}
          <div className="hero-stagger mt-2.5 flex flex-wrap items-center gap-2 sm:mt-4 sm:gap-3">
            <button
              type="button"
              onClick={onShopNow}
              className="btn-sheen inline-flex items-center gap-1.5 rounded-full border border-amber-300/95 bg-gradient-to-r from-[#0ea5e9] via-[#1245b8] to-[#072269] px-4 py-2 text-[12px] font-black text-white shadow-[0_10px_24px_rgba(18,69,184,0.45),0_0_18px_rgba(14,165,233,0.38)] transition-transform hover:scale-[1.03] active:scale-[0.98] sm:gap-2.5 sm:px-7 sm:py-3 sm:text-lg"
            >
              {t.shopNow}
              <ArrowRight className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
            </button>
          </div>
        </div>

        {/* Right Side: Step-by-Step Next-Sliding 5D Motion Carousel (All 22 Cartoon Pics) */}
        <div
          ref={heroTiltRef}
          className="col-span-6 relative flex h-[282px] flex-col items-center justify-center transition-transform duration-200 ease-out sm:h-[385px] md:h-[clamp(245px,calc(100vh-305px),375px)]"
        >
          {/* Rotating Mixed-Color Neon Orbital Halo Behind Active Slide */}
          <div
            aria-hidden="true"
            className="hp-ad-ring hp-hero-neon-ring pointer-events-none absolute h-[200px] w-[200px] rounded-full sm:h-[320px] sm:w-[320px]"
          />

          {/* Desktop Side Peek Previous & Upcoming Motion Cards */}
          {!activeSlide.landscape && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                title={prevSlide.title}
                className="hp-ad-sat-a hp-mirror-btn hidden sm:flex absolute left-1 top-1/2 -translate-y-1/2 z-10 h-[150px] w-[94px] overflow-hidden rounded-2xl p-1 opacity-75 hover:opacity-100 hover:scale-105 transition"
              >
                <img
                  src={prevSlide.img}
                  alt={prevSlide.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-xl object-cover select-none"
                />
              </button>

              <button
                type="button"
                onClick={handleNext}
                title={nextSlide.title}
                className="hp-ad-sat-b hp-mirror-btn hidden sm:flex absolute right-1 top-1/2 -translate-y-1/2 z-10 h-[150px] w-[94px] overflow-hidden rounded-2xl p-1 opacity-75 hover:opacity-100 hover:scale-105 transition"
              >
                <img
                  src={nextSlide.img}
                  alt={nextSlide.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full rounded-xl object-cover select-none"
                />
              </button>
            </>
          )}

          {/* Central Active Motion Card (Auto Steps Next Sequentially With 3D Slide Entrance) */}
          <div
            className={`hp-prism-card relative z-20 transition-all duration-300 ${
              activeSlide.landscape
                ? "w-[152px] min-[390px]:w-[164px] sm:w-[320px] md:w-[clamp(260px,41vh,335px)]"
                : "w-[134px] min-[390px]:w-[144px] sm:w-[196px] md:w-[clamp(160px,23vh,202px)]"
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectCategory(activeSlide.category)}
              className="hp-mirror-glass relative block w-full overflow-hidden rounded-[22px] p-1 text-left focus:outline-none sm:p-1.5"
            >
              <div
                key={sceneIdx}
                className={`hp-step-next-motion relative w-full overflow-hidden rounded-[18px] bg-white ${
                  activeSlide.landscape
                    ? "h-[106px] min-[390px]:h-[114px] sm:h-[212px] md:h-[clamp(155px,calc(100vh-390px),218px)]"
                    : "h-[208px] min-[390px]:h-[222px] sm:h-[296px] md:h-[clamp(190px,calc(100vh-355px),298px)]"
                }`}
              >
                <img
                  src={activeSlide.img}
                  alt={activeSlide.title}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className={`h-full w-full ${
                    activeSlide.landscape ? "object-contain bg-[#eaf3ff]" : "object-cover object-center"
                  } select-none`}
                />
              </div>
            </button>
          </div>

          {/* Step-by-Step Next / Prev Control Bar + Live Counter (1 / 22 -> 22 / 22) */}
          <div className="hp-mirror-btn relative z-30 mt-2 flex max-w-full items-center gap-1 rounded-full px-1.5 py-1 text-[#072269] sm:gap-1.5 sm:px-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Ad Picture"
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#072269] hover:bg-blue-600 hover:text-white active:scale-90 transition sm:h-6 sm:w-6"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="hp-text-motion-1 max-w-[104px] min-[390px]:max-w-[118px] truncate px-0.5 text-[9px] font-black tracking-tight sm:max-w-none sm:px-1 sm:text-xs select-none whitespace-nowrap">
              {sceneIdx + 1} / {HERO_SLIDES.length} • {activeSlide.title}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Ad Picture"
              className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#0ea5e9] via-[#1245b8] to-[#072269] text-white hover:brightness-110 active:scale-90 transition sm:h-6 sm:w-6"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
