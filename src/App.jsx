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
  ArrowUp,
} from "lucide-react";

import { TRANSLATIONS } from "./i18n/translations";
import { CATEGORIES, PRODUCTS, getTierUnitPrice } from "./data/catalog";
import { useDesktopScrollFX } from "./hooks/useDesktopScrollFX";
import Header from "./components/Header";
import Hero4DAd from "./components/Hero4DAd";
import Background4D from "./components/Background4D";
import CategoryGrid from "./components/CategoryGrid";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import DesktopCinematicStage from "./components/DesktopCinematicStage";
import { HpLogoMark } from "./components/ArtworkIcons";

const Viewer3DModal = lazy(() => import("./components/Viewer3DModal"));
const AIAgentDrawer = lazy(() => import("./components/AIAgentDrawer"));
const CartDrawer = lazy(() => import("./components/CartDrawer"));
const EnterpriseERP = lazy(() => import("./components/EnterpriseERP"));
const QuoteModal = lazy(() => import("./components/QuoteModal"));
const AccountOrderModal = lazy(() => import("./components/AccountOrderModal"));
const MobileMenuDrawer = lazy(() => import("./components/MobileMenuDrawer"));
const MobileFilterDrawer = lazy(() => import("./components/MobileFilterDrawer"));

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
  const [deliveryCity, setDeliveryCity] = useState("Haripur");
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("hp_wishlist_v1");
      const parsed = saved ? JSON.parse(saved) : ["rice-25kg", "hp-corrugated-box"];
      return Array.isArray(parsed) ? parsed : ["rice-25kg", "hp-corrugated-box"];
    } catch {
      return ["rice-25kg", "hp-corrugated-box"];
    }
  });
  const [sortBy, setSortBy] = useState("featured");
  const [priceRange, setPriceRange] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [dealsOnly, setDealsOnly] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountTab, setAccountTab] = useState("orders");
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    company: "Al-Noor Superstore",
    contact: "+92 300 9112233",
    volume: "50-200 Cartons / Month",
    notes: "Need monthly pallet pricing on Rice 25kg, Sugar 50kg & Kraft Cartons.",
  });

  const heroTiltRef = useRef(null);
  const heroBoxRef = useRef(null);
  const heroSwipeX = useRef(null);
  const [heroShopOpen, setHeroShopOpen] = useState(false);
  const [heroPaused, setHeroPaused] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 768px)").matches : false
  );
  const t = TRANSLATIONS[lang];

  // Respect prefers-reduced-motion & track Desktop (>= 768px) cleanly
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);

    const dmq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(dmq.matches);
    const dHandler = (e) => setIsDesktop(e.matches);
    dmq.addEventListener("change", dHandler);

    return () => {
      mq.removeEventListener("change", handler);
      dmq.removeEventListener("change", dHandler);
    };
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

  // Auto-sweep between 5D Motion Ad and 4-side Storefront Logo Box without needing manual swipe
  useEffect(() => {
    if (reducedMotion || view !== "store") return;
    const preload = window.setTimeout(() => {
      const img = new Image();
      img.src = "/assets/hd/storefront-shop.jpg";
    }, 1500);
    const delay = heroShopOpen ? 4200 : 5000;
    const id = window.setTimeout(() => {
      if ((window.scrollY || 0) < 340) {
        setHeroShopOpen((prev) => !prev);
      }
    }, delay);
    return () => {
      window.clearTimeout(preload);
      window.clearTimeout(id);
    };
  }, [heroShopOpen, reducedMotion, view]);

  // RTL direction toggle for Urdu
  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [lang, t.dir]);

  const totalItems = useMemo(
    () => Object.values(cart).reduce((acc, qty) => acc + (qty > 0 ? qty : 0), 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      if (!qty || qty <= 0) return sum;
      const item = PRODUCTS.find((p) => p.id === id);
      if (!item) return sum;
      return sum + getTierUnitPrice(item, qty) * qty;
    }, 0);
  }, [cart]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = PRODUCTS.filter((item) => {
      if (q) {
        const catMatch = activeCategory === "all" || item.category === activeCategory;
        const searchMatch =
          item.name.toLowerCase().includes(q) ||
          item.sku.toLowerCase().includes(q) ||
          item.tags.some((tag) => tag.toLowerCase().includes(q));
        if (!(catMatch && searchMatch)) return false;
      } else if (activeCategory === "cleaning") {
        if (!(item.category === "cleaning" && item.isSubCatalog)) return false;
      } else if (activeCategory === "all") {
        if (item.isSubCatalog) return false;
      } else if (item.category !== activeCategory) {
        return false;
      }

      if (priceRange === "under1000" && item.price >= 1000) return false;
      if (priceRange === "1000to2500" && (item.price < 1000 || item.price > 2500)) return false;
      if (priceRange === "above2500" && item.price <= 2500) return false;
      if (inStockOnly && item.stock <= 0) return false;
      if (dealsOnly && !(item.oldPrice && item.oldPrice > item.price && item.discount > 0)) return false;
      return true;
    });

    if (sortBy === "price-asc") {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...base].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "discount") {
      return [...base].sort((a, b) => (b.discount || 0) - (a.discount || 0));
    }
    return base;
  }, [activeCategory, search, priceRange, inStockOnly, dealsOnly, sortBy]);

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
    setPriceRange("all");
    setInStockOnly(false);
    setDealsOnly(false);
    setSortBy("featured");
  }, []);

  const handleToggleWishlist = useCallback((productId) => {
    setWishlist((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [productId, ...prev];
      try {
        localStorage.setItem("hp_wishlist_v1", JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleOpenAccount = useCallback((tab = "orders") => {
    setAccountTab(tab);
    setAccountOpen(true);
  }, []);

  const handleOpenDeals = useCallback(() => {
    setView("store");
    setActiveCategory("all");
    setDealsOnly(true);
    window.setTimeout(() => {
      document.getElementById("featuredProducts")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }, []);

  const handleReorderItems = useCallback((items = []) => {
    setCart((prev) => {
      const next = { ...prev };
      items.forEach(({ id, qty }) => {
        if (id && qty > 0) next[id] = (next[id] || 0) + qty;
      });
      return next;
    });
    setAccountOpen(false);
    setCartOpen(true);
  }, []);

  const handleOpen3D = useCallback((product) => {
    setViewerProduct(product);
  }, []);

  const handleOpenBulkQuote = useCallback(() => {
    setQuoteSubmitted(false);
    setQuoteModalOpen(true);
  }, []);

  const { progressBarRef, heroParallaxRef, showBackTop } = useDesktopScrollFX({
    view,
    revealKey: `${activeCategory}-${filteredProducts.length}-${sortBy}`,
  });

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#051748] via-[#0d38a6] to-[#051748] pb-24 text-[#072469] md:pb-8">
      {/* Desktop-Only Top 5D Glowing Scroll Progress Bar */}
      <div aria-hidden="true" className="hidden md:block hp-scroll-progress-track">
        <div ref={progressBarRef} className="hp-scroll-progress-bar" />
      </div>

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
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={handleOpenAccount}
        onOpenDeals={handleOpenDeals}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        deliveryCity={deliveryCity}
        onChangeCity={setDeliveryCity}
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
          {/* Desktop-Only Halden-Style Cinematic Scroll Stage | Mobile Keeps Exact Original Hero */}
          {isDesktop ? (
            <DesktopCinematicStage
              reducedMotion={reducedMotion}
              onSelectCategory={handleSelectCategory}
              onOpenQuote={handleOpenBulkQuote}
              onExploreCatalog={() => {
                document.getElementById("categoriesSection")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
            >
              <div ref={heroParallaxRef}>
                <div
                  ref={heroBoxRef}
              onTouchStart={(e) => {
                heroSwipeX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (heroSwipeX.current === null) return;
                const dx = e.changedTouches[0].clientX - heroSwipeX.current;
                heroSwipeX.current = null;
                if (dx <= -36) setHeroShopOpen(true);
                else if (dx >= 36) setHeroShopOpen(false);
              }}
              onMouseDown={(e) => {
                heroSwipeX.current = e.clientX;
              }}
              onMouseUp={(e) => {
                if (heroSwipeX.current === null) return;
                const dx = e.clientX - heroSwipeX.current;
                heroSwipeX.current = null;
                if (dx <= -45) setHeroShopOpen(true);
                else if (dx >= 45) setHeroShopOpen(false);
              }}
              onMouseMove={(e) => {
                if (reducedMotion || heroShopOpen || !heroTiltRef.current) return;
                if (window.matchMedia && !window.matchMedia("(pointer: fine)").matches) return;
                const r = e.currentTarget.getBoundingClientRect();
                const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
                const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
                heroTiltRef.current.style.transform = `perspective(950px) rotateX(${(-ny * 4).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;
              }}
              onMouseLeave={() => {
                heroSwipeX.current = null;
                if (heroTiltRef.current) {
                  heroTiltRef.current.style.transform = "";
                }
              }}
              className={`hp-hero-hatke relative shadow-xl select-none ${
                heroPaused ? "hp-offscreen-paused" : ""
              }`}
            >
              <div className="hp-hero-prism-bg relative h-[336px] sm:h-[430px] md:h-[clamp(330px,calc(100vh-235px),425px)] overflow-hidden rounded-[26px] sm:rounded-[29px]">
                {/* Mirror-Glass Swipe Control Pill to Open / Close Full-Fit Storefront */}
                <button
                  type="button"
                  onClick={() => setHeroShopOpen((prev) => !prev)}
                  aria-label={heroShopOpen ? "Swipe back to Motion Ad" : "Swipe open Hazara Storefront"}
                  className="hp-mirror-btn absolute top-2 right-2 z-40 flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-black text-[#072269] transition hover:scale-105 active:scale-95 sm:top-3 sm:right-3 sm:px-2.5 sm:py-1 sm:text-[11px]"
                >
                  {heroShopOpen ? (
                    <>
                      <ChevronLeft className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      <span>5D Ad</span>
                    </>
                  ) : (
                    <>
                      <span>Swipe Shop</span>
                      <ChevronRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </>
                  )}
                </button>

                {/* Horizontal 200% Swipe Track Inside Hero Box */}
                <div
                  className={`flex h-full w-[200%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    heroShopOpen ? "-translate-x-1/2" : "translate-x-0"
                  }`}
                >
                  {/* Panel 1: 5D Multi-Color Prism Motion Ad */}
                  <div className="relative h-full w-1/2 shrink-0 overflow-hidden">
                    {/* 5D Royal Blue + Ice Cyan + Gold Plasma Mixture Inside Box */}
                    <div
                      aria-hidden="true"
                      className="hp-hero-prism-a pointer-events-none absolute -top-24 -left-16 h-[250px] w-[250px] rounded-full sm:h-[380px] sm:w-[380px]"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(0,242,234,0.28) 0%, rgba(37,99,235,0.18) 48%, transparent 74%)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="hp-hero-prism-b pointer-events-none absolute -bottom-20 right-[18%] h-[230px] w-[230px] rounded-full sm:h-[340px] sm:w-[340px]"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(251,191,36,0.28) 0%, rgba(56,189,248,0.22) 48%, transparent 76%)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="hp-hero-beam pointer-events-none absolute -top-[40%] left-[-30%] h-[180%] w-[45%]"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.52) 45%, rgba(56,189,248,0.28) 65%, transparent 100%)",
                      }}
                    />

                    {/* Sweeping Royal Blue, Sky Cyan & Gold 5D Wave Backdrop */}
                    <svg
                      viewBox="0 0 1200 420"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <defs>
                        <linearGradient id="wavePrismRim" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.95" />
                          <stop offset="40%" stopColor="#fbbf24" stopOpacity="0.98" />
                          <stop offset="75%" stopColor="#38bdf8" stopOpacity="0.95" />
                          <stop offset="100%" stopColor="#00f2ea" stopOpacity="0.98" />
                        </linearGradient>
                        <linearGradient id="wavePrismBody" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.62" />
                          <stop offset="48%" stopColor="#1245b8" stopOpacity="0.72" />
                          <stop offset="82%" stopColor="#0b3ba8" stopOpacity="0.82" />
                          <stop offset="100%" stopColor="#072269" stopOpacity="0.9" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0,413 C315,407 535,380 785,263 C975,173 1105,83 1200,13 L1200,32 C1108,100 980,190 790,278 C540,393 320,417 0,420 Z"
                        fill="url(#wavePrismRim)"
                      />
                      <path
                        d="M0,418 C320,414 540,390 790,275 C980,185 1110,95 1200,25 L1200,420 L0,420 Z"
                        fill="url(#wavePrismBody)"
                      />
                    </svg>

                    {/* Decorative floating crystal cyan & gold accents */}
                    <span
                      aria-hidden="true"
                      className="leaf-float pointer-events-none absolute left-[45%] top-5 z-20 h-4 w-7 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-blue-600 opacity-95 shadow-md sm:left-[47%] sm:top-7 sm:h-6 sm:w-10"
                      style={{ borderRadius: "80% 10% 80% 10%" }}
                    />
                    <span
                      aria-hidden="true"
                      className="leaf-float-delay pointer-events-none absolute bottom-3 right-2.5 z-20 h-4 w-6 rounded-full bg-gradient-to-br from-amber-300 via-sky-400 to-blue-700 opacity-90 shadow sm:bottom-5 sm:right-7 sm:h-5 sm:w-8"
                      style={{ borderRadius: "10% 80% 10% 80%" }}
                    />

                    {/* Redesigned Single 5D Multi-Color Animated Ad Showcase */}
                    <Hero4DAd
                      t={t}
                      reducedMotion={reducedMotion}
                      heroTiltRef={heroTiltRef}
                      onSelectCategory={handleSelectCategory}
                      onShopNow={() => {
                        const el = document.getElementById("featuredProducts");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                    />
                  </div>

                  {/* Panel 2: Full-Bleed 4-Side Fitted HAZARA PACKAGES Storefront With Live Motion */}
                  <div className="relative h-full w-1/2 shrink-0 overflow-hidden bg-[#072269]">
                    <img
                      src="/assets/hd/storefront-shop.jpg"
                      alt="HAZARA PACKAGES Wholesale & Retail Store"
                      loading="lazy"
                      decoding="async"
                      className="hp-shop-motion h-full w-full object-cover object-[50%_38%] select-none pointer-events-none"
                    />

                    {/* Diagonal Moving Mirror & Golden Spotlight Sweep Across Shop Signboard */}
                    <div
                      aria-hidden="true"
                      className="hp-hero-beam pointer-events-none absolute -top-[40%] left-[-30%] h-[180%] w-[42%]"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.42) 45%, rgba(251,191,36,0.28) 65%, transparent 100%)",
                      }}
                    />

                    {/* Animated Twinkling Cyan & Gold Sparks Around Storefront Logo */}
                    <span
                      aria-hidden="true"
                      className="hp-live-spark pointer-events-none absolute left-[18%] top-[16%] h-4 w-4 rounded-full"
                      style={{ background: "radial-gradient(circle, #ffffff 0%, #00f2ea 45%, transparent 75%)" }}
                    />
                    <span
                      aria-hidden="true"
                      className="hp-live-spark pointer-events-none absolute right-[20%] top-[22%] h-4 w-4 rounded-full"
                      style={{ animationDelay: "0.45s", background: "radial-gradient(circle, #ffffff 0%, #fbbf24 45%, transparent 75%)" }}
                    />
                    <span
                      aria-hidden="true"
                      className="hp-live-spark pointer-events-none absolute left-[38%] bottom-[24%] h-4 w-4 rounded-full"
                      style={{ animationDelay: "0.85s", background: "radial-gradient(circle, #ffffff 0%, #38bdf8 45%, transparent 75%)" }}
                    />

                    {/* Animated Crystal Mirror Logo Badge Overlay */}
                    <div className="hp-mirror-bar pointer-events-none absolute bottom-2.5 left-2.5 z-20 flex items-center gap-2 rounded-2xl border border-white/85 px-2.5 py-1.5 sm:bottom-4 sm:left-4 sm:px-3.5 sm:py-2">
                      <HpLogoMark className="hp-logo-3d h-7 w-9 shrink-0 sm:h-10 sm:w-12" />
                      <div className="leading-tight">
                        <div className="hp-text-motion-1 text-[10px] font-black tracking-tight sm:text-sm">
                          HAZARA PACKAGES
                        </div>
                        <div className="hp-text-motion-2 text-[8.5px] font-extrabold sm:text-xs">
                          Wholesale &amp; Retail • Live Store
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>
            </DesktopCinematicStage>
          ) : (
            <section className="mx-auto max-w-6xl px-1.5 pt-2 sm:px-5 sm:pt-4">
              <div
                ref={heroBoxRef}
                onTouchStart={(e) => {
                  heroSwipeX.current = e.touches[0].clientX;
                }}
                onTouchEnd={(e) => {
                  if (heroSwipeX.current === null) return;
                  const dx = e.changedTouches[0].clientX - heroSwipeX.current;
                  heroSwipeX.current = null;
                  if (dx <= -36) setHeroShopOpen(true);
                  else if (dx >= 36) setHeroShopOpen(false);
                }}
                className={`hp-hero-hatke relative shadow-xl select-none ${
                  heroPaused ? "hp-offscreen-paused" : ""
                }`}
              >
                <div className="hp-hero-prism-bg relative h-[336px] sm:h-[430px] md:h-[clamp(330px,calc(100vh-235px),425px)] overflow-hidden rounded-[26px] sm:rounded-[29px]">
                  <button
                    type="button"
                    onClick={() => setHeroShopOpen((prev) => !prev)}
                    aria-label={heroShopOpen ? "Swipe back to Motion Ad" : "Swipe open Hazara Storefront"}
                    className="hp-mirror-btn absolute top-2 right-2 z-40 flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-black text-[#072269] transition hover:scale-105 active:scale-95"
                  >
                    {heroShopOpen ? (
                      <>
                        <ChevronLeft className="h-3 w-3" />
                        <span>5D Ad</span>
                      </>
                    ) : (
                      <>
                        <span>Swipe Shop</span>
                        <ChevronRight className="h-3 w-3" />
                      </>
                    )}
                  </button>
                  <div
                    className={`flex h-full w-[200%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      heroShopOpen ? "-translate-x-1/2" : "translate-x-0"
                    }`}
                  >
                    <div className="relative h-full w-1/2 shrink-0 overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="hp-hero-prism-a pointer-events-none absolute -top-24 -left-16 h-[250px] w-[250px] rounded-full"
                        style={{
                          background:
                            "radial-gradient(circle, rgba(0,242,234,0.28) 0%, rgba(37,99,235,0.18) 48%, transparent 74%)",
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="hp-hero-prism-b pointer-events-none absolute -bottom-20 right-[18%] h-[230px] w-[230px] rounded-full"
                        style={{
                          background:
                            "radial-gradient(circle, rgba(251,191,36,0.28) 0%, rgba(56,189,248,0.22) 48%, transparent 76%)",
                        }}
                      />
                      <Hero4DAd
                        t={t}
                        reducedMotion={reducedMotion}
                        heroTiltRef={heroTiltRef}
                        onSelectCategory={handleSelectCategory}
                        onShopNow={() => {
                          const el = document.getElementById("featuredProducts");
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        }}
                      />
                    </div>
                    <div className="relative h-full w-1/2 shrink-0 overflow-hidden bg-[#072269]">
                      <img
                        src="/assets/hd/storefront-shop.jpg"
                        alt="HAZARA PACKAGES Wholesale & Retail Store"
                        loading="lazy"
                        decoding="async"
                        className="hp-shop-motion h-full w-full object-cover object-[50%_38%] select-none pointer-events-none"
                      />
                      <div className="hp-mirror-bar pointer-events-none absolute bottom-2.5 left-2.5 z-20 flex items-center gap-2 rounded-2xl border border-white/85 px-2.5 py-1.5">
                        <HpLogoMark className="hp-logo-3d h-7 w-9 shrink-0" />
                        <div className="leading-tight">
                          <div className="hp-text-motion-1 text-[10px] font-black tracking-tight">
                            HAZARA PACKAGES
                          </div>
                          <div className="hp-text-motion-2 text-[8.5px] font-extrabold">
                            Wholesale &amp; Retail • Live Store
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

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
            activeCategory={activeCategory}
            activeCategoryName={activeCategoryName}
            search={search}
            currency={currency}
            cart={cart}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onSelectCategory={handleSelectCategory}
            sortBy={sortBy}
            onChangeSort={setSortBy}
            priceRange={priceRange}
            onChangePriceRange={setPriceRange}
            inStockOnly={inStockOnly}
            onToggleInStock={() => setInStockOnly((v) => !v)}
            dealsOnly={dealsOnly}
            onToggleDealsOnly={() => setDealsOnly((v) => !v)}
            onOpenMobileFilters={() => setMobileFilterOpen(true)}
            onSearchQuick={(term) => setSearch(term)}
            onUpdateQty={handleUpdateQty}
            onOpen3D={handleOpen3D}
            onResetFilters={handleResetFilters}
          />

          {/* Enterprise Ecosystem Quick Trust Strip (Mirror Glass Panel) */}
          <section className="hp-section-cv mx-auto max-w-6xl px-2.5 pb-8 sm:px-5">
            <div className="hp-mirror-panel grid gap-3 rounded-3xl border-[1.5px] border-white/85 p-4 sm:p-5 sm:grid-cols-3">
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
              ].map((feat, idx) => (
                <div
                  key={feat.title}
                  data-hp-reveal
                  style={{ "--sr-delay": `${idx * 80}ms` }}
                  className="hp-mirror-btn flex items-start gap-3 rounded-2xl p-3"
                >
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
          {/* Responsive Desktop Columns & Mobile Accordion Footer */}
          <Footer
            onSelectCategory={handleSelectCategory}
            onOpenDeals={handleOpenDeals}
            onOpenAccount={handleOpenAccount}
            onOpenQuote={handleOpenBulkQuote}
            onSwitchView={(nextView) => setView(nextView)}
          />
        </main>
      )}

      {/* Persistent Crystal Mirror-Glass Mobile Navigation Dock */}
      <nav
        aria-label="Mobile Navigation"
        className="hp-mirror-dock fixed bottom-0 left-0 right-0 z-40 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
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
              onPress: () => handleOpenAccount("orders"),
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
                    ? "btn-sheen -translate-y-1 bg-gradient-to-b from-[#3b82f6]/92 via-[#1245b8]/92 to-[#072269]/95 text-white font-black border border-white/85 shadow-[0_8px_18px_rgba(18,69,184,0.42),inset_0_1.5px_0_rgba(255,255,255,0.6)]"
                    : "hp-mirror-btn text-[#072269] font-extrabold hover:border-blue-400"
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

      {/* Desktop-Only Scroll Back-To-Top Crystal Orb */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll back to top"
          className="hidden md:inline-flex fixed bottom-[70px] right-6 z-30 h-10 w-10 items-center justify-center rounded-full hp-mirror-btn text-[#072269] shadow-xl transition-transform hover:scale-110 active:scale-95"
        >
          <ArrowUp className="h-4 w-4 stroke-[2.6]" />
        </button>
      )}

      {/* Desktop Floating 4D AI Voice & Wholesale Assistant Pill */}
      <button
        type="button"
        onClick={() => setAiOpen(true)}
        className="hidden md:inline-flex fixed bottom-5 right-6 z-30 items-center gap-2 rounded-full border border-sky-300 bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#2563eb] px-4 py-2.5 text-xs font-black text-white shadow-xl shadow-blue-600/30 transition-transform hover:scale-105"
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
            onSelectProduct={(nextProduct) => setViewerProduct(nextProduct)}
          />
        )}

        {mobileMenuOpen && (
          <MobileMenuDrawer
            open={mobileMenuOpen}
            onClose={() => setMobileMenuOpen(false)}
            lang={lang}
            onToggleLang={() => setLang((prev) => (prev === "en" ? "ur" : "en"))}
            currency={currency}
            onChangeCurrency={setCurrency}
            deliveryCity={deliveryCity}
            onChangeCity={setDeliveryCity}
            onSelectCategory={handleSelectCategory}
            onOpenDeals={handleOpenDeals}
            onOpenAccount={handleOpenAccount}
            onOpenAI={() => setAiOpen(true)}
            onSwitchView={(nextView) => setView(nextView)}
          />
        )}

        {mobileFilterOpen && (
          <MobileFilterDrawer
            open={mobileFilterOpen}
            onClose={() => setMobileFilterOpen(false)}
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
            priceRange={priceRange}
            onChangePriceRange={setPriceRange}
            inStockOnly={inStockOnly}
            onToggleInStock={() => setInStockOnly((v) => !v)}
            dealsOnly={dealsOnly}
            onToggleDealsOnly={() => setDealsOnly((v) => !v)}
            onResetAll={handleResetFilters}
            resultCount={filteredProducts.length}
          />
        )}

        {accountOpen && (
          <AccountOrderModal
            open={accountOpen}
            initialTab={accountTab}
            onClose={() => setAccountOpen(false)}
            currency={currency}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onReorderItems={handleReorderItems}
            onOpenQuote={handleOpenBulkQuote}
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
