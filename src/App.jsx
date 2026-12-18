import { useState, useEffect, useMemo, useRef, useCallback, lazy, Suspense } from "react";
import {
  Home,
  LayoutGrid,
  ShoppingCart,
  User,
  Headphones,
  ShieldCheck,
  Bot,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { TRANSLATIONS } from "./i18n/translations";
import { CATEGORIES, PRODUCTS } from "./data/catalog";
import Header from "./components/Header";
import Hero4DAd from "./components/Hero4DAd";
import Background4D from "./components/Background4D";
import CategoryGrid from "./components/CategoryGrid";
import ProductGrid from "./components/ProductGrid";

const CategoryMotionAd = lazy(() => import("./components/CategoryMotionAd"));
const Viewer3DModal = lazy(() => import("./components/Viewer3DModal"));
const AIAgentDrawer = lazy(() => import("./components/AIAgentDrawer"));
const CartDrawer = lazy(() => import("./components/CartDrawer"));
const EnterpriseERP = lazy(() => import("./components/EnterpriseERP"));
const QuoteModal = lazy(() => import("./components/QuoteModal"));

export default function App() {
  const [lang, setLang] = useState("en");
  const [currency, setCurrency] = useState("PKR");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [view, setView] = useState("store"); // "store" | "erp"
  const [activeTab, setActiveTab] = useState("home");
  const [reducedMotion, setReducedMotion] = useState(false);

  // Initial demo cart badge "2" matching mockup
  const [cart, setCart] = useState({
    "rice-25kg": 1,
    "sugar-50kg": 1,
  });

  const [viewerProduct, setViewerProduct] = useState(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    company: "Al-Noor Superstore",
    contact: "+92 300 9112233",
    volume: "50-200 Cartons / Month",
    notes: "Need monthly pallet pricing on Rice 25kg, Sugar 50kg & Kraft Cartons.",
  });

  const heroTiltRef = useRef(null);
  const heroBoxRef = useRef(null);
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0); // 0: 4D Live Ad | 1: Motion Ad
  const heroTouchX = useRef(null);
  const t = TRANSLATIONS[lang];

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Pause offscreen Hero GPU animations while user scrolls down products
  useEffect(() => {
    const box = heroBoxRef.current;
    if (!box || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setHeroPaused(!entry.isIntersecting),
      { rootMargin: "100px 0px" }
    );
    io.observe(box);
    return () => io.disconnect();
  }, [view]);

  // RTL direction toggle for Urdu
  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [lang, t.dir]);

  // Silently preload Slide 2 Motion Ad during browser idle well after load
  useEffect(() => {
    if (reducedMotion || view !== "store") return;
    let timerId;
    let idleId;
    const preload = () => import("./components/CategoryMotionAd");
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(preload, { timeout: 3200 });
      } else {
        timerId = window.setTimeout(preload, 2800);
      }
    };
    if (document.readyState === "complete") {
      timerId = window.setTimeout(schedule, 1500);
    } else {
      window.addEventListener("load", () => {
        timerId = window.setTimeout(schedule, 1500);
      }, { once: true });
    }
    return () => {
      if (timerId) window.clearTimeout(timerId);
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
    };
  }, [reducedMotion, view]);

  // Auto-advance between Hero Box 1 & Box 2 while Hero is in view
  useEffect(() => {
    if (reducedMotion || view !== "store") return;
    const delay = heroSlide === 0 ? 5500 : 8400;
    const id = window.setTimeout(() => {
      if ((window.scrollY || 0) < 320) {
        setHeroSlide((prev) => (prev === 0 ? 1 : 0));
      }
    }, delay);
    return () => window.clearTimeout(id);
  }, [heroSlide, reducedMotion, view]);

  const totalItems = useMemo(
    () => Object.values(cart).reduce((acc, qty) => acc + (qty > 0 ? qty : 0), 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      if (q) {
        const catMatch = activeCategory === "all" || item.category === activeCategory;
        const searchMatch =
          item.name.toLowerCase().includes(q) ||
          item.sku.toLowerCase().includes(q) ||
          item.tags.some((tag) => tag.toLowerCase().includes(q));
        return catMatch && searchMatch;
      }
      if (activeCategory === "cleaning") {
        return item.category === "cleaning" && item.isSubCatalog;
      }
      if (activeCategory === "all") {
        return !item.isSubCatalog;
      }
      return item.category === activeCategory;
    });
  }, [activeCategory, search]);

  const activeCategoryName = useMemo(() => {
    if (activeCategory === "all") return t.featuredTitle;
    return CATEGORIES.find((c) => c.id === activeCategory)?.name || t.featuredTitle;
  }, [activeCategory, t.featuredTitle]);

  const handleUpdateQty = useCallback((productId, delta) => {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[productId] || 0) + delta);
      if (nextQty === 0) {
        const clone = { ...prev };
        delete clone[productId];
        return clone;
      }
      return { ...prev, [productId]: nextQty };
    });
  }, []);

  const handleAddFromModal = useCallback((productId, qty) => {
    handleUpdateQty(productId, qty);
    setViewerProduct(null);
    setCartOpen(true);
  }, [handleUpdateQty]);

  const handleSelectCategory = useCallback((categoryId) => {
    setActiveCategory(categoryId);
    setView("store");
    const el = document.getElementById("featuredProducts");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleResetFilters = useCallback(() => {
    setActiveCategory("all");
    setSearch("");
  }, []);

  const handleOpen3D = useCallback((product) => {
    setViewerProduct(product);
  }, []);

  const handleOpenBulkQuote = useCallback(() => {
    setQuoteSubmitted(false);
    setQuoteModalOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#051748] via-[#0d38a6] to-[#051748] pb-24 text-[#072469] md:pb-8">
      {/* Full-Page Live Motion Background Video */}
      {!reducedMotion && <Background4D reducedMotion={reducedMotion} />}

      {/* Persistent Header */}
      <Header
        t={t}
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "ur" : "en"))}
        currency={currency}
        onChangeCurrency={setCurrency}
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          if (view !== "store") setView("store");
        }}
        totalItems={totalItems}
        onOpenCart={() => setCartOpen(true)}
        onOpenAI={() => setAiOpen(true)}
        view={view}
        onSwitchView={(nextView) => setView(nextView)}
        onSelectCategory={handleSelectCategory}
      />

      {view === "erp" ? (
        <Suspense fallback={null}>
          <EnterpriseERP
            currency={currency}
            onOpen3D={(product) => setViewerProduct(product)}
            onBackToStore={() => setView("store")}
          />
        </Suspense>
      ) : (
        <main className="relative z-10">
          {/* 4D Liquid-Amber Hero Banner matching HAZARA PACKAGES reference 1:1 */}
          <section className="mx-auto max-w-6xl px-0 pt-0 sm:px-5 sm:pt-4">
            <div
              ref={heroBoxRef}
              onTouchStart={(e) => {
                heroTouchX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (heroTouchX.current === null) return;
                const dx = e.changedTouches[0].clientX - heroTouchX.current;
                heroTouchX.current = null;
                if (Math.abs(dx) >= 48) {
                  setHeroSlide((prev) => (prev === 0 ? 1 : 0));
                }
              }}
              onMouseMove={(e) => {
                if (reducedMotion || heroSlide !== 0 || !heroTiltRef.current) return;
                if (window.matchMedia && !window.matchMedia("(pointer: fine)").matches) return;
                const r = e.currentTarget.getBoundingClientRect();
                const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
                const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
                heroTiltRef.current.style.transform = `perspective(950px) rotateX(${(-ny * 4).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;
              }}
              onMouseLeave={() => {
                if (heroTiltRef.current) {
                  heroTiltRef.current.style.transform = "";
                }
              }}
              className={`hp-liquid-hero relative h-[284px] sm:h-[410px] overflow-hidden rounded-b-[26px] sm:rounded-[28px] border-b sm:border border-blue-200/90 shadow-lg shadow-blue-600/15 ${
                heroPaused ? "hp-offscreen-paused" : ""
              }`}
            >
              {/* Top-Right Compact Next / Prev Box Switcher (1 / 2, 2 / 2) */}
              <div className="absolute top-2 right-2 sm:top-3.5 sm:right-4 z-40 flex items-center gap-1 rounded-full border border-blue-200/90 bg-white/95 px-1.5 py-0.5 sm:px-2 sm:py-1 shadow-md">
                <button
                  type="button"
                  onClick={() => setHeroSlide((prev) => (prev === 0 ? 1 : 0))}
                  aria-label="Previous Hero Box"
                  className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full text-[#072269] hover:bg-blue-100 active:scale-90 transition"
                >
                  <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
                <span className="px-1 text-[9.5px] sm:text-[11px] font-black text-[#072269] select-none">
                  {heroSlide + 1} / 2
                </span>
                <button
                  type="button"
                  onClick={() => setHeroSlide((prev) => (prev === 0 ? 1 : 0))}
                  aria-label="Next Hero Box"
                  className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-[#1245b8] text-white hover:bg-[#072269] active:scale-90 transition"
                >
                  <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
              </div>

              {heroSlide === 0 ? (
                <>
                  {/* Pure White Left Half -> Sweeping Lower-Right Royal Cobalt Blue + Gold Trim */}
                  <svg
                    viewBox="0 0 1200 420"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <defs>
                      <linearGradient id="waveBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.88" />
                        <stop offset="55%" stopColor="#1245b8" stopOpacity="0.96" />
                        <stop offset="100%" stopColor="#072269" stopOpacity="0.99" />
                      </linearGradient>
                      <linearGradient id="waveBlueRim" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#fcd34d" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.95" />
                      </linearGradient>
                    </defs>
                    {/* Thin Golden Swoosh Border Matching Shop Counter */}
                    <path
                      d="M0,414 C315,408 535,382 785,265 C975,175 1105,85 1200,15 L1200,32 C1108,100 980,190 790,278 C540,393 320,417 0,420 Z"
                      fill="url(#waveBlueRim)"
                    />
                    <path
                      d="M0,418 C320,414 540,390 790,275 C980,185 1110,95 1200,25 L1200,420 L0,420 Z"
                      fill="url(#waveBlue)"
                    />
                  </svg>

                  {/* Decorative 4D floating green leaves */}
                  <span
                    aria-hidden="true"
                    className="leaf-float pointer-events-none absolute left-[45%] top-6 z-20 h-4 w-7 rounded-full bg-gradient-to-br from-lime-400 via-emerald-500 to-green-700 opacity-95 shadow-md sm:left-[47%] sm:top-8 sm:h-6 sm:w-10"
                    style={{ borderRadius: "80% 10% 80% 10%" }}
                  />
                  <span
                    aria-hidden="true"
                    className="leaf-float-delay pointer-events-none absolute bottom-3 right-2.5 z-20 h-4 w-6 rounded-full bg-gradient-to-br from-lime-400 to-emerald-700 opacity-90 shadow sm:bottom-5 sm:right-7 sm:h-5 sm:w-8"
                    style={{ borderRadius: "10% 80% 10% 80%" }}
                  />

                  {/* Redesigned 4D Multi-Product Animated Ad Showcase */}
                  <Hero4DAd
                    t={t}
                    currency={currency}
                    reducedMotion={reducedMotion}
                    heroTiltRef={heroTiltRef}
                    onOpen3D={(product) => setViewerProduct(product)}
                    onAddQuick={(productId) => handleUpdateQty(productId, 1)}
                    onShopNow={() => {
                      const el = document.getElementById("featuredProducts");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                  />
                </>
              ) : (
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center bg-white text-xs font-bold text-[#1245b8]">
                      Loading Motion Ad...
                    </div>
                  }
                >
                  <CategoryMotionAd
                    embedded
                    onSelectCategory={handleSelectCategory}
                    onOpenBulkQuote={handleOpenBulkQuote}
                  />
                </Suspense>
              )}
            </div>
          </section>

          {/* 8 Categories + 50% OFF Bulk Banner */}
          <CategoryGrid
            t={t}
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
            onOpenBulkQuote={handleOpenBulkQuote}
          />

          {/* Featured & Filtered Products Grid */}
          <ProductGrid
            t={t}
            products={filteredProducts}
            activeCategoryName={activeCategoryName}
            currency={currency}
            cart={cart}
            onUpdateQty={handleUpdateQty}
            onOpen3D={handleOpen3D}
            onResetFilters={handleResetFilters}
          />

          {/* Enterprise Ecosystem Quick Trust Strip */}
          <section className="mx-auto max-w-6xl px-2.5 pb-8 sm:px-5">
            <div className="grid gap-3 rounded-3xl border-[1.5px] border-blue-300/90 bg-gradient-to-b from-white via-[#f7faff] to-[#dceaff] p-4 sm:p-5 shadow-[0_6px_16px_rgba(18,69,184,0.12)] sm:grid-cols-3">
              {[
                {
                  title: "3D Packaging & Tier Pricing",
                  desc: "Inspect dimensions in 360° WebGL & unlock up to 12% bulk carton discounts.",
                },
                {
                  title: "AI Shopping & Voice Agent",
                  desc: "Ask in English or Urdu to add staples, find cartons, or calculate wholesale pallets.",
                },
                {
                  title: "Multi-Warehouse ERP & Fleet",
                  desc: "Tracked regional dispatch across Hazara Division with instant invoice CSV export.",
                },
              ].map((feat) => (
                <div key={feat.title} className="flex items-start gap-3 rounded-2xl bg-white/90 p-3 border border-blue-200/80 shadow-xs">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-[#072269] text-white shadow-sm">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-[#072269] sm:text-sm">{feat.title}</h4>
                    <p className="mt-0.5 text-[11px] font-medium text-slate-600">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* Persistent 4D Beveled Mobile Navigation Dock (Blue & White Boxes) */}
      <nav
        aria-label="Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t-[1.5px] border-blue-200/95 bg-gradient-to-t from-[#eaf1ff] via-white to-[#f8fbff] px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_22px_rgba(18,69,184,0.14)] md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5 items-stretch gap-1.5">
          {[
            {
              id: "home",
              label: t.navHome,
              icon: Home,
              onPress: () => {
                setView("store");
                window.scrollTo({ top: 0, behavior: "smooth" });
              },
            },
            {
              id: "categories",
              label: t.navCategories,
              icon: LayoutGrid,
              onPress: () => {
                setView("store");
                document.getElementById("categoriesSection")?.scrollIntoView({ behavior: "smooth" });
              },
            },
            {
              id: "cart",
              label: t.navCart,
              icon: ShoppingCart,
              badge: totalItems,
              onPress: () => setCartOpen(true),
            },
            {
              id: "account",
              label: t.navAccount,
              icon: User,
              onPress: () => {
                setQuoteSubmitted(false);
                setQuoteModalOpen(true);
              },
            },
            {
              id: "support",
              label: t.navSupport,
              icon: Headphones,
              onPress: () => setAiOpen(true),
            },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  item.onPress();
                }}
                className={`relative flex flex-col items-center justify-center rounded-2xl py-2 px-1 text-[10.5px] transition-all duration-200 active:scale-95 ${
                  isActive
                    ? "btn-sheen -translate-y-1 bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] text-white font-black border border-amber-300/85 shadow-[0_8px_18px_rgba(18,69,184,0.42),0_0_10px_rgba(56,189,248,0.28)]"
                    : "bg-gradient-to-b from-white via-[#f7faff] to-[#dceaff] text-[#072269] font-extrabold border-[1.5px] border-blue-200/95 shadow-[0_4px_10px_rgba(18,69,184,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] hover:border-blue-400"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-xl transition-transform ${
                    isActive ? "bg-white/20 text-white" : "bg-blue-50/90 text-[#1245b8]"
                  }`}
                >
                  <Icon className="h-4 w-4 stroke-[2.3]" />
                </span>
                <span className="mt-1 leading-none tracking-tight">{item.label}</span>
                {item.badge > 0 && (
                  <span
                    className={`absolute right-1.5 top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-black shadow ${
                      isActive
                        ? "bg-amber-400 text-[#072269]"
                        : "bg-gradient-to-b from-[#2563eb] to-[#072269] text-white border border-white"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Desktop Floating 4D AI Voice & Wholesale Assistant Pill */}
      <button
        type="button"
        onClick={() => setAiOpen(true)}
        className="hidden md:inline-flex fixed bottom-6 right-6 z-30 items-center gap-2 rounded-full border border-sky-300 bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#2563eb] px-4 py-3 text-xs font-black text-white shadow-xl shadow-blue-600/30 transition-transform hover:scale-105"
      >
        <Bot className="h-4 w-4 text-amber-300" />
        AI Voice Concierge
      </button>

      {/* Modals & Slide-Over Drawers (Lazy Loaded) */}
      <Suspense fallback={null}>
        {viewerProduct && (
          <Viewer3DModal
            product={viewerProduct}
            currency={currency}
            onClose={() => setViewerProduct(null)}
            onAddToCart={handleAddFromModal}
          />
        )}

        {aiOpen && (
          <AIAgentDrawer
            open={aiOpen}
            onClose={() => setAiOpen(false)}
            currency={currency}
            onUpdateQty={handleUpdateQty}
            onOpen3D={(product) => {
              setAiOpen(false);
              setViewerProduct(product);
            }}
          />
        )}

        {cartOpen && (
          <CartDrawer
            open={cartOpen}
            onClose={() => setCartOpen(false)}
            cart={cart}
            currency={currency}
            onUpdateQty={handleUpdateQty}
            onClearCart={() => setCart({})}
          />
        )}
        {quoteModalOpen && (
          <QuoteModal
            onClose={() => setQuoteModalOpen(false)}
            quoteSubmitted={quoteSubmitted}
            setQuoteSubmitted={setQuoteSubmitted}
            quoteForm={quoteForm}
            setQuoteForm={setQuoteForm}
          />
        )}
      </Suspense>
    </div>
  );
}
