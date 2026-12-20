import React, { memo, useState } from "react";
import {
  ShoppingCart,
  SlidersHorizontal,
  Heart,
  ChevronRight,
  RotateCcw,
  ArrowUpDown,
} from "lucide-react";
import { CATEGORIES as DEFAULT_CATEGORIES } from "../data/catalog";
import { formatMoney } from "../i18n/translations";
import { ProductPackArt } from "./ArtworkIcons";

function resolveUnitPrice(product, qty) {
  if (!product) return 0;
  if (Array.isArray(product.tiers) && product.tiers.length > 0) {
    const matched = [...product.tiers].sort((a, b) => b.minQty - a.minQty).find((t) => qty >= t.minQty);
    if (matched) return matched.price;
  }
  return Number(product.price || 0);
}

const ProductGrid = memo(function ProductGrid({
  t,
  products,
  categories = [],
  activeCategory,
  activeCategoryName,
  search,
  currency,
  cart,
  wishlist = [],
  onToggleWishlist,
  onSelectCategory,
  sortBy,
  onChangeSort,
  priceRange,
  onChangePriceRange,
  inStockOnly,
  onToggleInStock,
  dealsOnly,
  onToggleDealsOnly,
  onOpenMobileFilters,
  onSearchQuick,
  onUpdateQty,
  onOpen3D,
  onResetFilters,
}) {
  const [visibleLimit, setVisibleLimit] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 640 ? 12 : 20
  );

  const triggerCartAdd = (e, id) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ox = (rect.left + rect.width / 2) / window.innerWidth;
    const oy = (rect.top + rect.height / 2) / window.innerHeight;
    import("canvas-confetti")
      .then(({ default: confetti }) => {
        confetti({
          particleCount: 24,
          spread: 52,
          origin: { x: ox, y: oy },
          colors: ["#f97316", "#facc15", "#2563eb", "#16a34a"],
          disableForReducedMotion: true,
        });
      })
      .catch(() => {});
    onUpdateQty(id, 1);
  };

  const activeFilterCount =
    (activeCategory !== "all" ? 1 : 0) +
    (priceRange !== "all" ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (dealsOnly ? 1 : 0);

  const visibleProducts = products.slice(0, visibleLimit);
  const hasMore = products.length > visibleLimit;
  const catList = categories.length > 0 ? categories : DEFAULT_CATEGORIES;

  return (
    <section id="featuredProducts" className="hp-section-cv scroll-mt-40 md:scroll-mt-32 max-w-[1440px] mx-auto px-2.5 sm:px-5 pt-2 pb-10">
      {/* Breadcrumbs + Results Summary + Desktop Sort & Filter Controls (Removed on Mobile for clean app grid) */}
      <div className="hidden md:block hp-mirror-panel mb-3.5 rounded-2xl border border-white/85 px-3.5 py-2.5 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Short Scrollable Breadcrumbs */}
          <div className="flex items-center gap-1 overflow-x-auto text-[11px] font-black text-[#072269] whitespace-nowrap">
            <button
              type="button"
              onClick={onResetFilters}
              className="hover:text-[#1245b8] underline"
            >
              Home
            </button>
            <ChevronRight className="h-3 w-3 text-slate-400 shrink-0" />
            <span>Departments</span>
            <ChevronRight className="h-3 w-3 text-slate-400 shrink-0" />
            <span className="text-[#1245b8]">{activeCategoryName}</span>
            <span className="ml-1.5 rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-black text-[#072269]">
              {products.length} items
            </span>
          </div>

          {/* Sort Dropdown + Mobile Filter Drawer Trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenMobileFilters}
              className="lg:hidden hp-mirror-btn inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-black text-[#072269]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#1245b8]" />
              Filters
              {activeFilterCount > 0 && (
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#1245b8] px-1 text-[9px] text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <label className="inline-flex items-center gap-1 rounded-full border border-white/90 bg-white/85 px-2.5 py-1 text-[11px] font-black text-[#072269]">
              <ArrowUpDown className="h-3 w-3 text-[#1245b8]" />
              <select
                value={sortBy}
                onChange={(e) => onChangeSort(e.target.value)}
                aria-label="Sort products"
                className="bg-transparent outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </label>
          </div>
        </div>

        {/* Mobile Quick Filter Chips */}
        <div className="mt-2 flex lg:hidden items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={onToggleDealsOnly}
            className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-black transition ${
              dealsOnly ? "bg-[#1245b8] text-white" : "bg-white/85 text-[#072269] border border-blue-200"
            }`}
          >
            Deals Only
          </button>
          <button
            type="button"
            onClick={onToggleInStock}
            className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-black transition ${
              inStockOnly ? "bg-[#1245b8] text-white" : "bg-white/85 text-[#072269] border border-blue-200"
            }`}
          >
            In Stock
          </button>
          <button
            type="button"
            onClick={() => onChangePriceRange(priceRange === "under1000" ? "all" : "under1000")}
            className={`shrink-0 rounded-full px-2.5 py-1 text-[10.5px] font-black transition ${
              priceRange === "under1000" ? "bg-[#1245b8] text-white" : "bg-white/85 text-[#072269] border border-blue-200"
            }`}
          >
            Under Rs. 1,000
          </button>
          {(activeFilterCount > 0 || search) && (
            <button
              type="button"
              onClick={onResetFilters}
              className="shrink-0 inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-[10.5px] font-black text-rose-700 border border-rose-200"
            >
              <RotateCcw className="h-3 w-3" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Desktop Left FilterSidebar + Main Product Grid */}
      <div className="lg:grid lg:grid-cols-12 lg:gap-4 items-start">
        {/* Desktop Sidebar */}
        <aside data-hp-reveal className="hidden lg:block lg:col-span-3 hp-mirror-panel rounded-3xl border border-white/85 p-4 space-y-4 sticky top-36">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-[#072269] flex items-center gap-1.5">
              <SlidersHorizontal className="h-4 w-4 text-[#1245b8]" />
              Filters
            </h3>
            {(activeFilterCount > 0 || search) && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-[11px] font-black text-[#1245b8] hover:underline"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Departments */}
          <div>
            <p className="mb-1.5 text-[11px] font-black uppercase text-slate-500">Departments</p>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => onSelectCategory("all")}
                className={`flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-black transition ${
                  activeCategory === "all"
                    ? "bg-[#1245b8] text-white"
                    : "bg-white/75 text-[#072269] hover:bg-white"
                }`}
              >
                <span>All Groceries</span>
                <span className="text-[10px] opacity-80">{products.length}</span>
              </button>
              {catList.map((cat) => (
                <button
                  key={cat.id || cat.slug}
                  type="button"
                  onClick={() => onSelectCategory(cat.id || cat.slug)}
                  className={`flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-xs font-black transition ${
                    activeCategory === (cat.id || cat.slug)
                      ? "bg-[#1245b8] text-white"
                      : "bg-white/75 text-[#072269] hover:bg-white"
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="text-[10px] opacity-80">{cat.itemCount || ""}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <p className="mb-1.5 text-[11px] font-black uppercase text-slate-500">Price Range</p>
            <div className="space-y-1">
              {[
                { id: "all", label: "All Prices" },
                { id: "under1000", label: "Under Rs. 1,000" },
                { id: "1000to2500", label: "Rs. 1,000 – Rs. 2,500" },
                { id: "above2500", label: "Rs. 2,500+" },
              ].map((pr) => (
                <button
                  key={pr.id}
                  type="button"
                  onClick={() => onChangePriceRange(pr.id)}
                  className={`w-full rounded-xl px-2.5 py-1.5 text-left text-xs font-bold transition ${
                    priceRange === pr.id
                      ? "bg-[#1245b8] text-white"
                      : "bg-white/75 text-[#072269] hover:bg-white"
                  }`}
                >
                  {pr.label}
                </button>
              ))}
            </div>
          </div>

          {/* Availability & Deals */}
          <div className="space-y-1.5 pt-1 border-t border-blue-200/70">
            <label className="flex items-center justify-between rounded-xl bg-white/75 px-2.5 py-2 text-xs font-black text-[#072269] cursor-pointer">
              <span>In Stock Only</span>
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={onToggleInStock}
                className="h-4 w-4 accent-[#1245b8]"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl bg-white/75 px-2.5 py-2 text-xs font-black text-[#072269] cursor-pointer">
              <span>Discounted Deals</span>
              <input
                type="checkbox"
                checked={dealsOnly}
                onChange={onToggleDealsOnly}
                className="h-4 w-4 accent-[#1245b8]"
              />
            </label>
          </div>
        </aside>

        {/* Main Products Grid */}
        <div className="lg:col-span-9">
          {products.length === 0 ? (
            <div className="hp-mirror-glass rounded-3xl p-8 text-center">
              <p className="text-[#072269] font-black text-base">
                No products matched {search ? `"${search}"` : "your current filters"}.
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-600">
                Try a related search or reset filters below:
              </p>
              <div className="mt-3 flex flex-wrap justify-center gap-2">
                {["Rice", "Carton", "Cleaning", "Flour"].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => onSearchQuick(term)}
                    className="hp-mirror-btn rounded-full px-3 py-1 text-xs font-black text-[#1245b8]"
                  >
                    {term}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-4 px-6 py-2.5 rounded-full bg-gradient-to-b from-[#3b82f6] to-[#072269] text-white text-sm font-black shadow-md"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-3.5">
                {visibleProducts.map((product, idx) => {
                  const qty = cart[product.id] || 0;
                  const livePrice = resolveUnitPrice(product, Math.max(1, qty));
                  const isSaved = wishlist.includes(product.id);
                  const hasDiscount = product.oldPrice && product.oldPrice > livePrice;

                  return (
                    <article
                      key={product.id}
                      data-hp-reveal
                      style={{ "--sr-delay": `${(idx % 4) * 55}ms` }}
                      className="hp-product-card hp-mirror-glass group relative overflow-hidden rounded-2xl sm:rounded-3xl p-2.5 sm:p-3.5 flex flex-col items-center text-center hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-xl transition-transform duration-200"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-3 top-0.5 h-1 rounded-full bg-white/90"
                      />

                      {/* Top Discount & Wishlist Row */}
                      <div className="mb-1 flex w-full items-center justify-between gap-1 z-10">
                        {hasDiscount ? (
                          <span className="rounded-full bg-gradient-to-r from-[#0ea5e9] to-[#1245b8] px-2 py-0.5 text-[9px] font-black text-white">
                            -{product.discount}%
                          </span>
                        ) : (
                          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-black text-emerald-700">
                            In Stock
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(product.id)}
                          aria-label={isSaved ? "Remove from Wishlist" : "Save to Wishlist"}
                          className={`flex h-6 w-6 items-center justify-center rounded-full border transition ${
                            isSaved
                              ? "bg-rose-500 border-rose-400 text-white"
                              : "bg-white/90 border-blue-200 text-slate-400 hover:text-rose-500"
                          }`}
                        >
                          <Heart className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`} />
                        </button>
                      </div>

                      <div
                        onClick={() => onOpen3D(product)}
                        className="w-full h-32 sm:h-40 flex items-center justify-center rounded-xl bg-white/85 border border-white/90 p-1.5 cursor-pointer group-hover:scale-105 transition-transform duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.98)]"
                      >
                        <ProductPackArt
                          product={product}
                          className="w-full h-full max-w-[132px] max-h-[132px] sm:max-w-[152px] sm:max-h-[152px]"
                        />
                      </div>

                      <h3
                        onClick={() => onOpen3D(product)}
                        className="mt-1.5 cursor-pointer text-[12.5px] sm:text-sm font-black text-[#072269] leading-tight line-clamp-1 hover:text-red-700"
                      >
                        {product.name}
                      </h3>
                      <p className="text-[10px] font-bold text-slate-700 line-clamp-1">
                        {product.unit}
                      </p>

                      <div className="mt-1 mb-2 flex items-baseline justify-center gap-1.5">
                        <span className="text-[14.5px] sm:text-base font-black text-[#0b3ba8]">
                          {formatMoney(livePrice, currency)}
                        </span>
                        {hasDiscount && (
                          <span className="text-[10px] font-bold text-slate-400 line-through">
                            {formatMoney(product.oldPrice, currency)}
                          </span>
                        )}
                      </div>

                      {qty > 0 ? (
                        <div className="mt-auto w-full flex items-center justify-between bg-[#0f2447] text-white rounded-full px-1.5 py-0.5 shadow-sm">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 active:scale-95 text-sm font-black"
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span className="text-xs font-black">{qty}</span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            className="w-7 h-7 rounded-full bg-blue-500 hover:bg-blue-400 active:scale-95 text-sm font-black"
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => triggerCartAdd(e, product.id)}
                          className="mt-auto w-full py-2 px-2.5 rounded-full bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] text-white text-[11px] sm:text-xs font-black flex items-center justify-center gap-1.5 shadow-sm shadow-blue-600/30 hover:brightness-110 active:scale-95 transition"
                        >
                          <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{t.addToCart}</span>
                        </button>
                      )}
                    </article>
                  );
                })}
              </div>

              {hasMore && (
                <div className="mt-5 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((n) => n + 20)}
                    className="hp-mirror-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-black text-[#072269] hover:scale-105 transition"
                  >
                    Load More Products ({products.length - visibleLimit} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
});

export default ProductGrid;
