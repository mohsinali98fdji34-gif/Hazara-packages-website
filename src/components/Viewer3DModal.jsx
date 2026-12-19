import React, { useState, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, RoundedBox, ContactShadows } from "@react-three/drei";
import { X, RotateCw, Box, Sparkles, Check, QrCode, Truck, Star, ShieldCheck } from "lucide-react";
import { PRODUCTS, getTierUnitPrice } from "../data/catalog";
import { formatMoney } from "../i18n/translations";

function InteractiveMesh3D({ shape, color, finish, widthScale, heightScale }) {
  const matProps = {
    kraft: { roughness: 0.62, metalness: 0.08 },
    glossy: { roughness: 0.16, metalness: 0.42 },
    crystal: { roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.85 },
  }[finish] || { roughness: 0.35, metalness: 0.2 };

  return (
    <group scale={[widthScale, heightScale, widthScale]}>
      {shape === "bottle" || shape === "tub" || shape === "roll" ? (
        <mesh position={[0, 0.15, 0]} castShadow>
          <cylinderGeometry args={[shape === "tub" ? 1.15 : 0.72, shape === "tub" ? 0.95 : 0.72, 1.55, 36]} />
          <meshStandardMaterial color={color} {...matProps} />
        </mesh>
      ) : (
        <RoundedBox args={[1.95, 1.55, 1.55]} radius={shape === "sack" ? 0.28 : 0.09} smoothness={5} position={[0, 0.15, 0]} castShadow>
          <meshStandardMaterial color={color} {...matProps} />
        </RoundedBox>
      )}
      <RoundedBox args={[1.1, 0.38, 0.08]} radius={0.04} smoothness={2} position={[0, 0.2, 0.79]}>
        <meshStandardMaterial color="#1d4ed8" roughness={0.25} metalness={0.4} />
      </RoundedBox>
    </group>
  );
}

export default function Viewer3DModal({ product, currency, onClose, onAddToCart, onSelectProduct }) {
  const [finish, setFinish] = useState("kraft");
  const [widthScale, setWidthScale] = useState(1);
  const [heightScale, setHeightScale] = useState(1);
  const [qty, setQty] = useState(5);
  const [detailTab, setDetailTab] = useState("tiers"); // "tiers" | "specs" | "delivery" | "similar"

  const similarProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter(
      (p) => !p.isSubCatalog && p.id !== product.id && p.category === product.category
    ).slice(0, 4);
  }, [product]);

  if (!product) return null;

  const activeUnitPrice = getTierUnitPrice(product, qty);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-3xl bg-white shadow-2xl border border-blue-200 overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Interactive 360 Three.js PBR Stage */}
        <div className="relative h-[240px] sm:h-[320px] md:h-[540px] bg-gradient-to-br from-[#0f2447] via-[#133469] to-[#1e4d92]">
          <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-white/15 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1 rounded-full border border-white/20">
            <RotateCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "6s" }} />
            Drag to Rotate 360° • Zoom
          </div>

          <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-[11px] text-white/85 bg-slate-950/45 backdrop-blur-md rounded-xl px-3 py-1.5 border border-white/10">
            <span className="flex items-center gap-1.5 font-semibold">
              <QrCode className="w-3.5 h-3.5 text-orange-400" />
              SKU: {product.sku}
            </span>
            <span>Stock: {product.stock ?? 120}+ units</span>
          </div>

          <Canvas camera={{ position: [2.8, 1.9, 3.6], fov: 42 }} shadows>
            <ambientLight intensity={0.9} />
            <directionalLight position={[4, 6, 5]} intensity={1.7} castShadow />
            <pointLight position={[-3, 2, -2]} intensity={0.9} color="#fb923c" />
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

        {/* Right Product Detail, Tabs, Specs, Delivery & Wholesale Tiers */}
        <div className="p-4 sm:p-6 flex flex-col justify-between gap-3 overflow-y-auto max-h-[60vh] md:max-h-[540px]">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">
                    <Box className="w-3 h-3" /> Hazara Packages • 3D View
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-500" /> 4.9 (120+ Reviews)
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f2447] mt-1.5">{product.name}</h2>
                <p className="text-xs sm:text-sm text-slate-500">{product.subtitle} • {product.unit}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 shrink-0 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
                aria-label="Close 3D Viewer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Product Detail Tabs */}
            <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
              {[
                { id: "tiers", label: "Wholesale Tiers" },
                { id: "specs", label: "Specs & 3D" },
                { id: "delivery", label: "Delivery & Returns" },
                { id: "similar", label: "Similar Items" },
              ].map((tb) => (
                <button
                  key={tb.id}
                  type="button"
                  onClick={() => setDetailTab(tb.id)}
                  className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-black transition ${
                    detailTab === tb.id
                      ? "bg-[#1245b8] text-white"
                      : "bg-slate-100 text-[#072269] hover:bg-blue-50"
                  }`}
                >
                  {tb.label}
                </button>
              ))}
            </div>

            {detailTab === "tiers" && (
              <div className="mt-3 space-y-3">
                <p className="text-xs font-bold uppercase text-slate-500 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                  Dynamic Quantity Tier Pricing
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {product.tiers.map((tier) => {
                    const active = activeUnitPrice === tier.price;
                    return (
                      <button
                        key={tier.minQty}
                        type="button"
                        onClick={() => setQty(tier.minQty)}
                        className={`p-2 rounded-xl border text-left transition ${
                          active
                            ? "bg-blue-50 border-[#1245b8] ring-2 ring-blue-200"
                            : "bg-white border-slate-200 hover:border-blue-300"
                        }`}
                      >
                        <div className="text-[10.5px] font-semibold text-slate-500 flex items-center justify-between">
                          {tier.label}
                          {active && <Check className="w-3 h-3 text-[#1245b8]" />}
                        </div>
                        <div className="text-sm font-extrabold text-[#0f2447] mt-0.5">
                          {formatMoney(tier.price, currency)}
                        </div>
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Direct factory supply from <span className="font-bold text-[#072269]">{product.warehouse || "Hazara Central Hub"}</span>. Select wholesale quantities to unlock instant bulk tier savings.
                </p>
              </div>
            )}

            {detailTab === "specs" && (
              <div className="mt-3 space-y-3">
                <div>
                  <p className="text-[11px] font-bold uppercase text-slate-500 mb-1.5">PBR Surface Finish</p>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "kraft", label: "Matte Kraft" },
                      { id: "glossy", label: "Export Gloss" },
                      { id: "crystal", label: "Poly Crystal" },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFinish(opt.id)}
                        className={`py-1.5 px-2 rounded-xl text-xs font-bold border transition ${
                          finish === opt.id
                            ? "bg-[#1245b8] text-white border-[#1245b8]"
                            : "bg-slate-50 text-slate-700 border-slate-200"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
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
                      onChange={(e) => setWidthScale(Number(e.target.value))}
                      className="w-full accent-[#1245b8] mt-1"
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
                      onChange={(e) => setHeightScale(Number(e.target.value))}
                      className="w-full accent-[#1245b8] mt-1"
                    />
                  </label>
                </div>
              </div>
            )}

            {detailTab === "delivery" && (
              <div className="mt-3 space-y-2 text-xs text-slate-600">
                <div className="flex items-start gap-2 rounded-xl bg-blue-50 p-2.5 text-[#072269]">
                  <Truck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-black">35-Min Regional Dispatch</div>
                    <div className="text-[11px]">Free wholesale fleet delivery on orders Rs. 5,000+ across Haripur, Abbottabad &amp; Mansehra.</div>
                  </div>
                </div>
                <div className="flex items-start gap-2 rounded-xl bg-emerald-50 p-2.5 text-emerald-900">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-black">Cash on Delivery &amp; Easy Returns</div>
                    <div className="text-[11px]">Pay via Cash on Delivery, JazzCash/EasyPaisa, or Bank Transfer. Damaged cartons replaced within 24 hours.</div>
                  </div>
                </div>
              </div>
            )}

            {detailTab === "similar" && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                {similarProducts.length === 0 ? (
                  <p className="col-span-2 text-xs text-slate-500">Explore more items in this department from the main grid.</p>
                ) : (
                  similarProducts.map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => onSelectProduct && onSelectProduct(sp)}
                      className="rounded-xl border border-blue-200 bg-slate-50 p-2 text-left hover:bg-blue-50 transition"
                    >
                      <div className="truncate text-xs font-black text-[#072269]">{sp.name}</div>
                      <div className="text-[11px] font-bold text-[#1245b8]">{formatMoney(sp.price, currency)}</div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2.5 sticky bottom-0 bg-white">
            <div className="flex items-center gap-1.5 bg-slate-100 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg bg-white font-bold shadow-xs"
              >
                −
              </button>
              <span className="w-9 text-center font-bold text-sm">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="w-8 h-8 rounded-lg bg-white font-bold shadow-xs"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product.id, qty);
                onClose();
              }}
              className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#072269] text-white font-black text-xs sm:text-sm shadow-lg hover:brightness-110 transition"
            >
              Add {qty}x • {formatMoney(activeUnitPrice * qty, currency)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
