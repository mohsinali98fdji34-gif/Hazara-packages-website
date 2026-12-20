import React, { useState, useMemo, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, RoundedBox, ContactShadows } from "@react-three/drei";
import {
  X,
  RotateCw,
  Box,
  Sparkles,
  Check,
  QrCode,
  Truck,
  ShieldCheck,
  ShoppingCart,
  Zap,
  Image as ImageIcon,
} from "lucide-react";
import { formatMoney } from "../i18n/translations";

function InteractiveMesh3D({ shape, color, finish, widthScale, heightScale }) {
  const matProps = {
    kraft: { roughness: 0.62, metalness: 0.08 },
    glossy: { roughness: 0.16, metalness: 0.42 },
    crystal: { roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.85 },
  }[finish] || { roughness: 0.35, metalness: 0.2 };

  return (
    <group scale={[widthScale, heightScale, widthScale]}>
      {shape === "bottle" || shape === "tub" || shape === "roll" || shape === "can" || shape === "jar" ? (
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry
            args={[
              shape === "tub" ? 1.15 : shape === "jar" ? 0.85 : 0.72,
              shape === "tub" ? 0.95 : shape === "jar" ? 0.85 : 0.72,
              shape === "can" ? 1.3 : 1.55,
              36,
            ]}
          />
          <meshStandardMaterial color={color || "#dc2626"} {...matProps} />
        </mesh>
      ) : (
        <RoundedBox
          args={[1.95, 1.55, 1.55]}
          radius={shape === "sack" ? 0.28 : 0.09}
          smoothness={5}
          position={[0, 0.15, 0]}
          castShadow
        >
          <meshStandardMaterial color={color || "#dc2626"} {...matProps} />
        </RoundedBox>
      )}
      <RoundedBox args={[1.1, 0.38, 0.08]} radius={0.04} smoothness={2} position={[0, 0.2, 0.79]}>
        <meshStandardMaterial color="#facc15" roughness={0.25} metalness={0.35} />
      </RoundedBox>
    </group>
  );
}

function resolveTierPrice(product, qty) {
  if (!product) return 0;
  if (Array.isArray(product.tiers) && product.tiers.length > 0) {
    const sorted = [...product.tiers].sort((a, b) => b.minQty - a.minQty);
    const hit = sorted.find((t) => qty >= t.minQty);
    if (hit) return hit.price;
  }
  return product.price;
}

export default function Viewer3DModal({
  product,
  products = [],
  currency,
  onClose,
  onAddToCart,
  onBuyNow,
  onSelectProduct,
}) {
  const [finish, setFinish] = useState("glossy");
  const [widthScale, setWidthScale] = useState(1);
  const [heightScale, setHeightScale] = useState(1);
  const [qty, setQty] = useState(1);
  const [stageMode, setStageMode] = useState("image"); // "image" | "3d"
  const [detailTab, setDetailTab] = useState("details"); // "details" | "specs" | "delivery" | "similar"
  const [addedToast, setAddedToast] = useState("");

  useEffect(() => {
    setQty(1);
    setAddedToast("");
    setStageMode("image");
    setDetailTab("details");
  }, [product?.id]);

  const similarProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id && p.category === product.category)
      .slice(0, 4);
  }, [product, products]);

  if (!product) return null;

  const maxStock = Math.max(0, Number(product.stock ?? 0));
  const activeUnitPrice = resolveTierPrice(product, qty);
  const tiers = Array.isArray(product.tiers) ? product.tiers : [];

  const handleAddClick = () => {
    if (maxStock <= 0) return;
    onAddToCart(product.id, qty);
    setAddedToast(`Added ${qty} x ${product.name} to cart!`);
    window.setTimeout(() => setAddedToast(""), 2600);
  };

  const handleBuyNowClick = () => {
    if (maxStock <= 0) return;
    if (onBuyNow) {
      onBuyNow(product.id, qty);
    } else {
      onAddToCart(product.id, qty);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-3xl bg-white shadow-2xl border-2 border-red-500/80 overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Interactive Product Picture + Three.js 360° 3D Stage */}
        <div className="relative h-[260px] sm:h-[340px] md:h-[550px] bg-gradient-to-br from-[#991b1b] via-[#dc2626] to-[#166534] flex flex-col">
          {/* Switcher: Product Photo vs Interactive Three.js 3D */}
          <div className="absolute top-3 left-3 z-20 flex items-center gap-1 rounded-full bg-slate-950/60 p-1 backdrop-blur-md border border-white/25">
            <button
              type="button"
              onClick={() => setStageMode("image")}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-black transition ${
                stageMode === "image" ? "bg-amber-400 text-[#991b1b]" : "text-white"
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              Photo
            </button>
            <button
              type="button"
              onClick={() => setStageMode("3d")}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-black transition ${
                stageMode === "3d" ? "bg-amber-400 text-[#991b1b]" : "text-white"
              }`}
            >
              <RotateCw className="w-3.5 h-3.5" />
              3D Spin
            </button>
          </div>

          <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between text-[11px] text-white bg-slate-950/65 backdrop-blur-md rounded-xl px-3 py-1.5 border border-white/15">
            <span className="flex items-center gap-1.5 font-bold">
              <QrCode className="w-3.5 h-3.5 text-amber-400" />
              SKU: {product.sku}
            </span>
            <span className={`font-black ${maxStock > 0 ? "text-emerald-300" : "text-rose-300"}`}>
              Available Qty: {maxStock} units
            </span>
          </div>

          {stageMode === "image" ? (
            <div className="relative flex-1 flex items-center justify-center p-8 bg-gradient-to-br from-white via-[#fefce8] to-[#fee2e2]">
              <img
                src={product.image || "/assets/hd/cat-grocery.webp"}
                alt={product.name}
                className="max-h-[210px] md:max-h-[340px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:scale-105"
              />
            </div>
          ) : (
            <div className="relative flex-1">
              <Canvas camera={{ position: [2.8, 1.9, 3.6], fov: 42 }} shadows>
                <ambientLight intensity={0.9} />
                <directionalLight position={[4, 6, 5]} intensity={1.7} castShadow />
                <pointLight position={[-3, 2, -2]} intensity={0.9} color="#facc15" />
                <InteractiveMesh3D
                  shape={product.shape3d}
                  color={product.color3d}
                  finish={finish}
                  widthScale={widthScale}
                  heightScale={heightScale}
                />
                <ContactShadows position={[0, -0.82, 0]} opacity={0.45} scale={8} blur={2.4} />
                <OrbitControls enablePan={false} autoRotate autoRotateSpeed={1.6} />
              </Canvas>
            </div>
          )}
        </div>

        {/* Right Product Detail, DB Price, Description, Stock, Add to Cart & Buy Now */}
        <div className="p-4 sm:p-6 flex flex-col justify-between gap-3 overflow-y-auto max-h-[60vh] md:max-h-[550px]">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-red-700 bg-red-50 px-2.5 py-0.5 rounded-full border border-red-200">
                    <Box className="w-3 h-3" /> {product.category}
                  </span>
                  {product.isSample ? (
                    <span className="text-[10px] font-black text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                      Sample Product
                    </span>
                  ) : (
                    <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                      Store Inventory
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-1.5 leading-tight">
                  {product.name}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-slate-500">
                  {product.brand || "Hazara Packages"} • {product.unit}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 shrink-0 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
                aria-label="Close Product Details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Actual Database Price Row */}
            <div className="mt-3 flex items-baseline gap-2.5 rounded-2xl bg-gradient-to-r from-red-50 via-amber-50 to-emerald-50 px-3.5 py-2.5 border border-amber-200">
              <span className="text-2xl font-black text-[#b91c1c]">
                {formatMoney(activeUnitPrice, currency)}
              </span>
              {product.oldPrice && product.oldPrice > activeUnitPrice && (
                <>
                  <span className="text-sm font-bold text-slate-400 line-through">
                    {formatMoney(product.oldPrice, currency)}
                  </span>
                  <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-black text-white">
                    Save {Math.round(((product.oldPrice - activeUnitPrice) / product.oldPrice) * 100)}%
                  </span>
                </>
              )}
              <span className="ml-auto text-xs font-black text-emerald-700">
                {maxStock > 0 ? `${maxStock} in stock` : "Out of stock"}
              </span>
            </div>

            {/* Detail Tabs */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                { id: "details", label: "Description & Pricing" },
                { id: "specs", label: "3D Controls" },
                { id: "delivery", label: "Delivery" },
                { id: "similar", label: "Related Items" },
              ].map((tb) => (
                <button
                  key={tb.id}
                  type="button"
                  onClick={() => setDetailTab(tb.id)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-black transition ${
                    detailTab === tb.id
                      ? "bg-[#b91c1c] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-red-50"
                  }`}
                >
                  {tb.label}
                </button>
              ))}
            </div>

            {detailTab === "details" && (
              <div className="mt-3 space-y-2.5">
                <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
                  {product.description || product.subtitle || "Fresh quality grocery item supplied by Hazara Packages."}
                </p>

                {tiers.length > 0 && (
                  <div>
                    <p className="mb-1.5 text-[11px] font-black uppercase text-slate-500 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Bulk Wholesale Tiers
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {tiers.map((tier) => {
                        const active = activeUnitPrice === tier.price;
                        return (
                          <button
                            key={tier.minQty}
                            type="button"
                            onClick={() => setQty(Math.min(maxStock || tier.minQty, tier.minQty))}
                            className={`p-2 rounded-xl border text-left transition ${
                              active
                                ? "bg-amber-50 border-amber-500 ring-2 ring-amber-200"
                                : "bg-white border-slate-200 hover:border-amber-300"
                            }`}
                          >
                            <div className="text-[10px] font-semibold text-slate-500 flex items-center justify-between">
                              {tier.label || `${tier.minQty}+ qty`}
                              {active && <Check className="w-3 h-3 text-emerald-600" />}
                            </div>
                            <div className="text-xs font-black text-slate-900 mt-0.5">
                              {formatMoney(tier.price, currency)}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {detailTab === "specs" && (
              <div className="mt-3 space-y-2.5">
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "kraft", label: "Matte" },
                    { id: "glossy", label: "Supermarket Gloss" },
                    { id: "crystal", label: "Glass Pack" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setStageMode("3d");
                        setFinish(opt.id);
                      }}
                      className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition ${
                        finish === opt.id
                          ? "bg-red-600 text-white border-red-600"
                          : "bg-slate-50 text-slate-700 border-slate-200"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2.5 bg-slate-50 rounded-2xl p-2.5 border border-slate-100">
                  <label className="text-[11px] font-semibold text-slate-600">
                    Width ({widthScale.toFixed(2)}x)
                    <input
                      type="range"
                      min="0.75"
                      max="1.35"
                      step="0.05"
                      value={widthScale}
                      onChange={(e) => {
                        setStageMode("3d");
                        setWidthScale(Number(e.target.value));
                      }}
                      className="w-full accent-red-600 mt-1"
                    />
                  </label>
                  <label className="text-[11px] font-semibold text-slate-600">
                    Height ({heightScale.toFixed(2)}x)
                    <input
                      type="range"
                      min="0.75"
                      max="1.35"
                      step="0.05"
                      value={heightScale}
                      onChange={(e) => {
                        setStageMode("3d");
                        setHeightScale(Number(e.target.value));
                      }}
                      className="w-full accent-red-600 mt-1"
                    />
                  </label>
                </div>
              </div>
            )}

            {detailTab === "delivery" && (
              <div className="mt-3 space-y-2 text-xs text-slate-600">
                <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-2.5 text-slate-900">
                  <Truck className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-black">Express Dispatch</div>
                    <div className="text-[11px]">Free delivery on orders Rs. 5,000+ across Hazara Division &amp; major cities.</div>
                  </div>
                </div>
                <div className="flex items-start gap-2 rounded-xl bg-emerald-50 p-2.5 text-emerald-900">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-black">Cash on Delivery Available</div>
                    <div className="text-[11px]">Pay cash at doorstep upon inspecting your groceries.</div>
                  </div>
                </div>
              </div>
            )}

            {detailTab === "similar" && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                {similarProducts.length === 0 ? (
                  <p className="col-span-2 text-xs text-slate-500">Browse all items in the category panel.</p>
                ) : (
                  similarProducts.map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => onSelectProduct && onSelectProduct(sp)}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-2 text-left hover:bg-red-50 transition"
                    >
                      <div className="truncate text-xs font-black text-slate-900">{sp.name}</div>
                      <div className="text-[11px] font-bold text-red-700">{formatMoney(sp.price, currency)}</div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="space-y-2 pt-2.5 border-t border-slate-100 sticky bottom-0 bg-white">
            {addedToast && (
              <div className="flex items-center justify-between rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-black text-white shadow">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  {addedToast}
                </span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-lg bg-white font-black shadow-xs hover:bg-slate-50"
                >
                  −
                </button>
                <span className="w-9 text-center font-black text-sm">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(Math.max(1, maxStock), q + 1))}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-lg bg-white font-black shadow-xs hover:bg-slate-50"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                disabled={maxStock <= 0}
                onClick={handleAddClick}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#16a34a] to-[#15803d] text-white font-black text-xs sm:text-sm shadow-md hover:brightness-110 disabled:opacity-50 transition"
              >
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </button>

              <button
                type="button"
                disabled={maxStock <= 0}
                onClick={handleBuyNowClick}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#dc2626] via-[#b91c1c] to-[#ea580c] text-white font-black text-xs sm:text-sm shadow-md hover:brightness-110 disabled:opacity-50 transition"
              >
                <Zap className="w-4 h-4 text-amber-300" />
                Buy Now • {formatMoney(activeUnitPrice * qty, currency)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
