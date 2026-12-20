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
  CheckCircle2,
} from "lucide-react";

import { TRANSLATIONS } from "./i18n/translations";
import {
  fetchHealth,
  fetchCategories,
  fetchProducts,
  getPreviewFallback,
} from "./services/api";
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
const AdminDashboard = lazy(() => import("./components/AdminDashboard"));
const QuoteModal = lazy(() => import("./components/QuoteModal"));
const AccountOrderModal = lazy(() => import("./components/AccountOrderModal"));
const MobileMenuDrawer = lazy(() => import("./components/MobileMenuDrawer"));
const MobileFilterDrawer = lazy(() => import("./components/MobileFilterDrawer"));

function getUnitPrice(product, qty) {
  if (!product) return 0;
  if (Array.isArray(product.tiers) && product.tiers.length > 0) {
    const hit = [...product.tiers].sort((a, b) => b.minQty - a.minQty).find((t) => qty >= t.minQty);
    if (hit) return hit.price;
  }
  return Number(product.price || 0);
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [currency, setCurrency] = useState("PKR");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [view, setView] = useState("store"); // "store" | "admin" | "erp"
  const [activeTab, setActiveTab] = useState("home");
  const [reducedMotion, setReducedMotion] = useState(false);

  // Live MongoDB Inventory & Category State
  const [products, setProducts] = useState(() => getPreviewFallback().products);
  const [categories, setCategories] = useState(() => getPreviewFallback().categories);
  const [dbStatus, setDbStatus] = useState({ connected: false, mode: "checking" });

  // Persistent Shopping Cart
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("hp_cart_v1");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [viewerProduct, setViewerProduct] = useState(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartInitialStep, setCartInitialStep] = useState("cart");
  const [cartToast, setCartToast] = useState("");
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [deliveryCity, setDeliveryCity] = useState("Haripur");
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("hp_wishlist_v1");
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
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

  // Fetch Live Products & Categories from MongoDB Backend
  const loadCatalogFromMongo = useCallback(async () => {
    try {
      const health = await fetchHealth();
      setDbStatus(health.db || { connected: true, mode: "mongodb" });
      const [liveCats, liveProds] = await Promise.all([fetchCategories(), fetchProducts()]);
      if (liveCats.length > 0) setCategories(liveCats);
      if (liveProds.length > 0) setProducts(liveProds);
    } catch {
      setDbStatus({ connected: false, mode: "preview" });
      const fb = getPreviewFallback();
      setCategories(fb.categories);
      setProducts(fb.products);
    }
  }, []);

  useEffect(() => {
    loadCatalogFromMongo();
  }, [loadCatalogFromMongo]);

  useEffect(() => {
    try {
      localStorage.setItem("hp_cart_v1", JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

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
      const item = products.find((p) => p.id === id || p._id === id || p.sku === id);
      if (!item) return sum;
      return sum + getUnitPrice(item, qty) * qty;
    }, 0);
  }, [cart, products]);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = products.filter((item) => {
      if (q) {
        const catMatch =
          activeCategory === "all" ||
          activeCategory === "all-groceries" ||
          item.category === activeCategory;
        const searchMatch =
          item.name?.toLowerCase().includes(q) ||
          item.brand?.toLowerCase().includes(q) ||
          item.sku?.toLowerCase().includes(q) ||
          (item.tags || []).some((tag) => tag.toLowerCase().includes(q));
        if (!(catMatch && searchMatch)) return false;
      } else if (activeCategory !== "all" && activeCategory !== "all-groceries") {
        if (item.category !== activeCategory) return false;
      }

      if (priceRange === "under1000" && item.price >= 1000) return false;
      if (priceRange === "1000to2500" && (item.price < 1000 || item.price > 2500)) return false;
      if (priceRange === "above2500" && item.price <= 2500) return false;
      if (inStockOnly && item.stock <= 0) return false;
      if (dealsOnly && !(item.oldPrice && item.oldPrice > item.price)) return false;
      return true;
    });

    if (sortBy === "price-asc") return [...base].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...base].sort((a, b) => b.price - a.price);
    if (sortBy === "discount") return [...base].sort((a, b) => (b.discount || 0) - (a.discount || 0));
    return base;
  }, [products, activeCategory, search, priceRange, inStockOnly, dealsOnly, sortBy]);

  const activeCategoryName = useMemo(() => {
    if (activeCategory === "all" || activeCategory === "all-groceries") return t.featuredTitle;
    return categories.find((c) => c.slug === activeCategory || c.id === activeCategory)?.name || activeCategory;
  }, [activeCategory, categories, t.featuredTitle]);

  const showToast = useCallback((msg) => {
    setCartToast(msg);
    window.setTimeout(() => setCartToast(""), 2600);
  }, []);

  const handleUpdateQty = useCallback(
    (productId, delta) => {
      setCart((prev) => {
        const nextQty = Math.max(0, (prev[productId] || 0) + delta);
        if (nextQty === 0) {
          const clone = { ...prev };
          delete clone[productId];
          return clone;
        }
        return { ...prev, [productId]: nextQty };
      });
      if (delta > 0) {
        const prod = products.find((p) => p.id === productId || p._id === productId);
        if (prod) showToast(`Added ${prod.name} to cart`);
      }
    },
    [products, showToast]
  );

  const handleAddFromModal = useCallback(
    (productId, qty) => {
      handleUpdateQty(productId, qty);
    },
    [handleUpdateQty]
  );

  const handleBuyNowFromModal = useCallback(
    (productId, qty) => {
      handleUpdateQty(productId, qty);
      setViewerProduct(null);
      setCartInitialStep("details");
      setCartOpen(true);
    },
    [handleUpdateQty]
  );

  const handleSelectCategory = useCallback((categoryId) => {
    setActiveCategory(categoryId);
    setView("store");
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
    setCartInitialStep("cart");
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
    <div className="relative min-h-screen bg-gradient-to-b from-[#051748] via-[#0d38a6] to-[#051748] md:from-[#f8fafc] md:via-[#fef2f2] md:to-[#fef9c3] pb-24 text-[#072469] md:pb-8">
      {/* Desktop-Only Top Scroll Progress Bar */}
      <div aria-hidden="true" className="hidden md:block hp-scroll-progress-track">
        <div ref={progressBarRef} className="hp-scroll-progress-bar" />
      </div>

      {/* Mobile-Only 5D Live Background Lighting */}
      {!reducedMotion && !isDesktop && (
        <Suspense fallback={null}>
          <Background4D reducedMotion={reducedMotion} />
        </Suspense>
      )}

      {/* Instant Cart Confirmation Toast */}
      {cartToast && (
        <div className="fixed top-20 right-4 z-50 flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2.5 text-xs font-black text-white shadow-2xl border border-amber-300">
          <CheckCircle2 className="h-4 w-4 text-amber-300" />
          <span>{cartToast}</span>
        </div>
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
        categories={categories}
        totalItems={totalItems}
        cartSubtotal={cartSubtotal}
        onOpenCart={() => {
          setCartInitialStep("cart");
          setCartOpen(true);
        }}
        onOpenAccount={handleOpenAccount}
        onOpenDeals={handleOpenDeals}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onOpenAI={() => setAiOpen(true)}
        deliveryCity={deliveryCity}
        onChangeCity={setDeliveryCity}
        onSwitchView={(nextView) => setView(nextView)}
        onSelectCategory={handleSelectCategory}
      />

      {view === "admin" || view === "erp" ? (
        <Suspense fallback={null}>
          <AdminDashboard
            products={products}
            categories={categories}
            dbStatus={dbStatus}
            currency={currency}
            onRefreshStore={loadCatalogFromMongo}
            onOpen3D={(product) => setViewerProduct(product)}
            onBackToStore={() => setView("store")}
          />
        </Suspense>
      ) : (
        <main className="relative z-10">
          {/* Desktop Full-Screen 3D Supermarket Shelf + Left Category Panel | Mobile Existing App Showcase */}
          {isDesktop ? (
            <DesktopHomeShowcase
              categories={categories}
              products={filteredProducts}
              allProducts={products}
              activeCategory={activeCategory}
              currency={currency}
              dbStatus={dbStatus}
              onSelectCategory={handleSelectCategory}
              onSelectProduct={handleOpen3D}
              onQuickAdd={(id) => handleUpdateQty(id, 1)}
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
            categories={categories}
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

          {/* Mobile Trust Strip */}
          <section className="md:hidden hp-section-cv mx-auto max-w-6xl px-2.5 pb-8 sm:px-5">
            <div className="hp-mirror-panel grid gap-3 rounded-3xl border-[1.5px] border-white/85 p-4 sm:p-5 sm:grid-cols-3">
              {[
                {
                  title: "3D Packaging & Tier Pricing",
                  desc: "Inspect dimensions in 360° WebGL & unlock bulk discounts.",
                },
                {
                  title: "AI Shopping & Voice Agent",
                  desc: "Ask in English or Urdu to add staples or calculate bulk pallets.",
                },
                {
                  title: "Cash on Delivery & Express Fleet",
                  desc: "Tracked regional dispatch across Hazara Division.",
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

          <Footer
            onSelectCategory={handleSelectCategory}
            onOpenDeals={handleOpenDeals}
            onOpenAccount={handleOpenAccount}
            onOpenQuote={handleOpenBulkQuote}
            onSwitchView={(nextView) => setView(nextView)}
          />
        </main>
      )}

      {/* Mobile Navigation Dock */}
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
              onPress: () => {
                setCartInitialStep("cart");
                setCartOpen(true);
              },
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

      {/* Desktop Back-To-Top */}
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

      {/* Desktop AI Voice Concierge */}
      {showBackTop && (
        <button
          type="button"
          onClick={() => setAiOpen(true)}
          className="hidden md:inline-flex fixed bottom-5 right-6 z-30 items-center gap-2 rounded-full border border-amber-300 bg-gradient-to-r from-[#b91c1c] via-[#dc2626] to-[#16a34a] px-4 py-2.5 text-xs font-black text-white shadow-xl transition-transform hover:scale-105"
        >
          <Bot className="h-4 w-4 text-amber-300" />
          AI Grocery Assistant
        </button>
      )}

      {/* Modals & Drawers */}
      <Suspense fallback={null}>
        {viewerProduct && (
          <Viewer3DModal
            product={viewerProduct}
            products={products}
            currency={currency}
            onClose={() => setViewerProduct(null)}
            onAddToCart={handleAddFromModal}
            onBuyNow={handleBuyNowFromModal}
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
            initialStep={cartInitialStep}
            onClose={() => setCartOpen(false)}
            cart={cart}
            products={products}
            currency={currency}
            onUpdateQty={handleUpdateQty}
            onClearCart={() => setCart({})}
            onOrderConfirmed={() => loadCatalogFromMongo()}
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
