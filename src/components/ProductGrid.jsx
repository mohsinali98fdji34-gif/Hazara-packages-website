import React, { memo } from "react";
import { ShoppingCart } from "lucide-react";
import { getTierUnitPrice } from "../data/catalog";
import { formatMoney } from "../i18n/translations";
import { ProductPackArt } from "./ArtworkIcons";

const ProductGrid = memo(function ProductGrid({
  t,
  products,
  currency,
  cart,
  onUpdateQty,
  onOpen3D,
  onResetFilters,
}) {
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

  return (
    <section id="featuredProducts" className="max-w-6xl mx-auto px-2.5 sm:px-5 pt-2 pb-20">
      {products.length === 0 ? (
        <div className="rounded-3xl bg-white border border-dashed border-blue-200 p-8 text-center">
          <p className="text-slate-600 font-semibold text-sm">No products matched your search.</p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-3 px-6 py-2.5 rounded-full bg-gradient-to-b from-[#3b82f6] to-[#072269] text-white text-sm font-black"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4">
          {products.map((product) => {
            const qty = cart[product.id] || 0;
            const livePrice = getTierUnitPrice(product, Math.max(1, qty));
            return (
              <article
                key={product.id}
                className="hp-product-card group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-b from-white via-[#f8fbff] to-[#dceaff] border-[1.5px] border-blue-300/95 p-2.5 sm:p-3.5 flex flex-col items-center text-center shadow-[0_6px_18px_rgba(18,69,184,0.13)] hover:-translate-y-1.5 hover:scale-[1.02] hover:shadow-xl hover:border-blue-500 transition-transform duration-200"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 top-0.5 h-1 rounded-full bg-white/85"
                />

                <div
                  onClick={() => onOpen3D(product)}
                  className="w-full h-36 sm:h-44 flex items-center justify-center rounded-xl bg-white p-1.5 cursor-pointer group-hover:scale-105 transition-transform duration-300"
                >
                  <ProductPackArt
                    product={product}
                    className="w-full h-full max-w-[144px] max-h-[144px] sm:max-w-[168px] sm:max-h-[168px]"
                  />
                </div>

                <h3 className="text-[13px] sm:text-base font-black text-[#0f2447] leading-tight line-clamp-1">
                  {product.name}
                </h3>

                <div className="mt-1 mb-2.5 flex items-baseline justify-center">
                  <span className="text-[15px] sm:text-lg font-black text-[#0b3ba8]">
                    {formatMoney(livePrice, currency)}
                  </span>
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
      )}

    </section>
  );
});

export default ProductGrid;
