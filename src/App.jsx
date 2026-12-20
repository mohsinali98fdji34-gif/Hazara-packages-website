import { useState, useEffect, useMemo, useCallback, lazy, Suspense } from "react";
import {
  Home,
  LayoutGrid,
  ShoppingCart,
  User,
  ClipboardList,
  ShieldCheck,
  Bot,
  ArrowUp,
} from "lucide-react";

import { TRANSLATIONS } from "./i18n/translations";
import { CATEGORIES, PRODUCTS, getTierUnitPrice } from "./data/catalog";
import { useDesktopScrollFX } from "./hooks/useDesktopScrollFX";
import Header from "./components/Header";
import MobileHomeShowcase from "./components/MobileHomeShowcase";
import DesktopHomeShowcase from "./components/DesktopHomeShowcase";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";

const Background4D = lazy(() => import("./components/Background4D"));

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

      {/* Mobile-Only 5D Live Background Lighting (Disabled on Laptop for Clean Speed) */}
      {!reducedMotion && !isDesktop && (
        <Suspense fallback={null}>
          <Background4D reducedMotion={reducedMotion} />
        </Suspense>
      )}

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
        activeCategory={activeCategory}
        totalItems={totalItems}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => setCartOpen(true)}
        onOpenAccount={handleOpenAccount}
        onOpenDeals={handleOpenDeals}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onOpenAI={() => setAiOpen(true)}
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
          {/* Two Dedicated Layout Experiences: Laptop Storefront vs Mobile App */}
          {isDesktop ? (
            <DesktopHomeShowcase
              activeCategory={activeCategory}
              onSelectCategory={handleSelectCategory}
              onOpenAI={() => setAiOpen(true)}
              onShopNow={() => {
                document.getElementById("featuredProducts")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              heroParallaxRef={heroParallaxRef}
            />
          ) : (
            <MobileHomeShowcase
              activeCategory={activeCategory}
              onSelectCategory={handleSelectCategory}
              onOpenDeals={handleOpenDeals}
              onOpenAccount={handleOpenAccount}
              onShopNow={() => {
                document.getElementById("featuredProducts")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              onAddProduct={(id) => handleUpdateQty(id, 1)}
              onOpen3D={handleOpen3D}
              currency={currency}
            />
          )}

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

          {/* Enterprise Ecosystem Quick Trust Strip (Mobile Only — Desktop has 4-col strip above) */}
          <section className="md:hidden hp-section-cv mx-auto max-w-6xl px-2.5 pb-8 sm:px-5">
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
              id: "orders",
              label: "Orders",
              icon: ClipboardList,
              onPress: () => handleOpenAccount("orders"),
            },
            {
              id: "account",
              label: t.navAccount,
              icon: User,
              onPress: () => handleOpenAccount("profile"),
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

      {/* Desktop Floating 4D AI Voice & Wholesale Assistant Pill (Appears on Scroll to Keep Above-the-Fold Clean) */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => setAiOpen(true)}
          className="hidden md:inline-flex fixed bottom-5 right-6 z-30 items-center gap-2 rounded-full border border-sky-300 bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#2563eb] px-4 py-2.5 text-xs font-black text-white shadow-xl shadow-blue-600/30 transition-transform hover:scale-105"
        >
          <Bot className="h-4 w-4 text-amber-300" />
          AI Voice Concierge
        </button>
      )}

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
