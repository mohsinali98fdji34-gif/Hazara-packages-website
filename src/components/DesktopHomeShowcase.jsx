import React, { memo } from "react";
import {
  LayoutGrid,
  ShieldCheck,
  Tag,
  Truck,
  Headphones,
  Database,
  CheckCircle2,
} from "lucide-react";
import SupermarketShelf3D from "./SupermarketShelf3D";

const CORE_SUPERMARKET_MENU = [
  { slug: "all", name: "All Groceries" },
  { slug: "snacks", name: "Snacks" },
  { slug: "biscuits", name: "Biscuits" },
  { slug: "beverages", name: "Beverages" },
  { slug: "sauces", name: "Sauces" },
  { slug: "spices", name: "Spices" },
  { slug: "canned-foods", name: "Canned Foods" },
  { slug: "dairy", name: "Dairy Products" },
  { slug: "household", name: "Household" },
];

const DesktopHomeShowcase = memo(function DesktopHomeShowcase({
  categories = [],
  products = [],
  allProducts = [],
  activeCategory = "all",
  currency = "PKR",
  dbStatus = { connected: false, mode: "checking" },
  onSelectCategory,
  onSelectProduct,
  onQuickAdd,
  onOpenAI,
  onShopNow,
  heroParallaxRef,
}) {
  // Merge core 9 grocery groups with any extra categories created by Admin in MongoDB
  const extraCats = categories.filter(
    (c) => !CORE_SUPERMARKET_MENU.some((m) => m.slug === c.slug)
  );
  const leftMenu = [
    ...CORE_SUPERMARKET_MENU,
    ...extraCats.map((c) => ({ slug: c.slug, name: c.name })),
  ];

  const countFor = (slug) => {
    if (slug === "all" || slug === "all-groceries") return allProducts.length;
    return allProducts.filter((p) => p.category === slug).length;
  };

  return (
    <div className="hidden md:block mx-auto max-w-[1440px] px-3 lg:px-5 pt-3 pb-2 space-y-3">
      {/* Main Full-Screen Desktop Layout: Left Vertical Category Panel + Giant 6-Row 3D Supermarket Shelf */}
      <div ref={heroParallaxRef} className="flex items-start gap-3">
        {/* Left Vertical Category Menu */}
        <aside
          aria-label="Grocery Categories"
          className="w-[228px] shrink-0 rounded-3xl border-2 border-red-600/80 bg-white p-3 shadow-xl sticky top-32"
        >
          <div className="mb-2.5 flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#b91c1c] to-[#dc2626] px-3 py-2 text-white shadow-sm">
            <span className="inline-flex items-center gap-1.5 text-xs font-black tracking-wide uppercase">
              <LayoutGrid className="h-4 w-4 text-amber-300" />
              Categories
            </span>
            <span className="rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-black text-[#991b1b]">
              {allProducts.length}
            </span>
          </div>

          <nav className="space-y-1 max-h-[64vh] overflow-y-auto pr-0.5">
            {leftMenu.map((item) => {
              const active =
                activeCategory === item.slug ||
                (item.slug === "all" && activeCategory === "all-groceries");
              const cnt = countFor(item.slug);
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onSelectCategory(item.slug)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-black transition ${
                    active
                      ? "bg-gradient-to-r from-[#16a34a] to-[#15803d] text-white shadow-md ring-2 ring-amber-300"
                      : "bg-red-50/60 text-slate-800 hover:bg-amber-100 hover:text-[#991b1b]"
                  }`}
                >
                  <span className="truncate">{item.name}</span>
                  <span
                    className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                      active ? "bg-white/25 text-white" : "bg-white text-red-700"
                    }`}
                  >
                    {cnt}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Database Connectivity Indicator */}
          <div className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-[10.5px]">
            <div className="flex items-center gap-1.5 font-black text-slate-800">
              <Database
                className={`h-3.5 w-3.5 ${
                  dbStatus.connected ? "text-emerald-600" : "text-amber-600"
                }`}
              />
              <span>
                {dbStatus.connected ? "MongoDB Live Connected" : "Preview Mode (No DB URI)"}
              </span>
            </div>
            <p className="mt-0.5 text-[9.5px] font-semibold text-slate-500">
              {dbStatus.connected
                ? "Prices, stock & orders synced live with MongoDB."
                : "Set MONGODB_URI in .env.local to save live orders & CRUD."}
            </p>
          </div>
        </aside>

        {/* Massive 3D Supermarket Display (All 6 Rows Visible) */}
        <div className="flex-1 min-w-0">
          <SupermarketShelf3D
            products={products.length > 0 ? products : allProducts}
            activeCategory={activeCategory}
            currency={currency}
            onSelectProduct={onSelectProduct}
            onQuickAdd={onQuickAdd}
          />
        </div>
      </div>

      {/* Compact Supermarket Highlight Strip (Red / White / Yellow / Green) */}
      <section id="desktopTrustStrip" className="grid grid-cols-4 gap-3">
        {[
          {
            title: "Fresh 6-Row Stock",
            sub: "Verified Grocery & Pantry",
            icon: ShieldCheck,
            accent: "from-red-600 to-red-700",
            onClick: onShopNow,
          },
          {
            title: "Wholesale & Retail",
            sub: "Factory & Bundle Rates",
            icon: Tag,
            accent: "from-amber-500 to-amber-600",
            onClick: () => onSelectCategory("all"),
          },
          {
            title: "Cash on Delivery",
            sub: "Fast Dispatch Service",
            icon: Truck,
            accent: "from-emerald-600 to-emerald-700",
            onClick: onShopNow,
          },
          {
            title: "Live Order Tracking",
            sub: "24/7 Support Concierge",
            icon: Headphones,
            accent: "from-[#1245b8] to-[#072269]",
            onClick: onOpenAI,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.title}
              type="button"
              onClick={item.onClick}
              className="flex items-center gap-3 rounded-2xl border border-amber-300/80 bg-white px-3.5 py-2.5 text-left shadow-md hover:-translate-y-0.5 transition-transform"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-white shadow`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <div className="leading-tight min-w-0">
                <div className="text-xs font-black text-slate-900 flex items-center gap-1">
                  {item.title}
                  <CheckCircle2 className="h-3 w-3 text-emerald-600 shrink-0" />
                </div>
                <div className="text-[11px] font-bold text-slate-600 truncate">{item.sub}</div>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
});

export default DesktopHomeShowcase;
