import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, RoundedBox, ContactShadows } from "@react-three/drei";
import { X, RotateCw, Box, Sparkles, Check, QrCode } from "lucide-react";
import { getTierUnitPrice } from "../data/catalog";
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
      {/* Hazara Packages HP Emblem Seal Band */}
      <RoundedBox args={[1.1, 0.38, 0.08]} radius={0.04} smoothness={2} position={[0, 0.2, 0.79]}>
        <meshStandardMaterial color="#1d4ed8" roughness={0.25} metalness={0.4} />
      </RoundedBox>
    </group>
  );
}

export default function Viewer3DModal({ product, currency, onClose, onAddToCart }) {
  const [finish, setFinish] = useState("kraft");
  const [widthScale, setWidthScale] = useState(1);
  const [heightScale, setHeightScale] = useState(1);
  const [qty, setQty] = useState(5);

  if (!product) return null;

  const activeUnitPrice = getTierUnitPrice(product, qty);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-3xl bg-white shadow-2xl border border-orange-100 overflow-hidden grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Interactive 360 Three.js PBR Stage */}
        <div className="relative h-[340px] md:h-[520px] bg-gradient-to-br from-[#0f2447] via-[#133469] to-[#1e4d92]">
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-white/15 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20">
            <RotateCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: "6s" }} />
            Drag to Rotate 360° • Scroll to Zoom
          </div>

          <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-xs text-white/85 bg-slate-950/45 backdrop-blur-md rounded-xl px-3.5 py-2 border border-white/10">
            <span className="flex items-center gap-1.5 font-semibold">
              <QrCode className="w-4 h-4 text-orange-400" />
              SKU: {product.sku}
            </span>
            <span>Warehouse: {product.warehouse}</span>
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

        {/* Right Live Configurator + Tier-Based Wholesale Pricing */}
        <div className="p-6 flex flex-col justify-between gap-4 overflow-y-auto max-h-[88vh]">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full">
                  <Box className="w-3.5 h-3.5" /> 3D Packaging Configurator
                </span>
                <h2 className="text-2xl font-extrabold text-[#0f2447] mt-2">{product.name}</h2>
                <p className="text-sm text-slate-500">{product.subtitle} • {product.unit}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
                aria-label="Close 3D Viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Finish Material Selector */}
            <div className="mt-4">
              <p className="text-xs font-bold uppercase text-slate-500 mb-2">PBR Surface Finish</p>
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
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition ${
                      finish === opt.id
                        ? "bg-orange-500 text-white border-orange-500 shadow-sm"
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:border-orange-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Packaging Size Sliders */}
            <div className="mt-4 grid grid-cols-2 gap-3 bg-slate-50 rounded-2xl p-3 border border-slate-100">
              <label className="text-xs font-semibold text-slate-600">
                Width Scale ({widthScale.toFixed(2)}x)
                <input
                  type="range"
                  min="0.75"
                  max="1.35"
                  step="0.05"
                  value={widthScale}
                  onChange={(e) => setWidthScale(Number(e.target.value))}
                  className="w-full accent-orange-500 mt-1"
                />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Height Scale ({heightScale.toFixed(2)}x)
                <input
                  type="range"
                  min="0.75"
                  max="1.35"
                  step="0.05"
                  value={heightScale}
                  onChange={(e) => setHeightScale(Number(e.target.value))}
                  className="w-full accent-orange-500 mt-1"
                />
              </label>
            </div>

            {/* Tier-Based Wholesale Pricing Matrix */}
            <div className="mt-4">
              <p className="text-xs font-bold uppercase text-slate-500 mb-2 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                Dynamic Wholesale Tier Pricing
              </p>
              <div className="grid grid-cols-3 gap-2">
                {product.tiers.map((tier) => {
                  const active = activeUnitPrice === tier.price;
                  return (
                    <button
                      key={tier.minQty}
                      type="button"
                      onClick={() => setQty(tier.minQty)}
                      className={`p-2.5 rounded-xl border text-left transition ${
                        active
                          ? "bg-orange-50 border-orange-500 ring-2 ring-orange-200"
                          : "bg-white border-slate-200 hover:border-orange-300"
                      }`}
                    >
                      <div className="text-[11px] font-semibold text-slate-500 flex items-center justify-between">
                        {tier.label}
                        {active && <Check className="w-3.5 h-3.5 text-orange-600" />}
                      </div>
                      <div className="text-sm font-extrabold text-[#0f2447] mt-0.5">
                        {formatMoney(tier.price, currency)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg bg-white font-bold shadow-xs"
              >
                −
              </button>
              <span className="w-10 text-center font-bold text-sm">{qty}</span>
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
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-sm shadow-lg shadow-orange-500/30 hover:brightness-105 transition"
            >
              Add {qty}x • {formatMoney(activeUnitPrice * qty, currency)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
