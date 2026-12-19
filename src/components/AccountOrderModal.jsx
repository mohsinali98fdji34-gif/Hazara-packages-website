import React, { useState, useMemo } from "react";
import {
  X,
  Package,
  Truck,
  CheckCircle2,
  MapPin,
  Heart,
  User,
  RotateCw,
  ShoppingCart,
  LogIn,
} from "lucide-react";
import { PRODUCTS } from "../data/catalog";
import { formatMoney } from "../i18n/translations";
import { ProductPackArt } from "./ArtworkIcons";

const DEMO_SAMPLE_ORDER = {
  id: "HP-2026-841",
  date: "Today • Dispatch Active",
  status: "dispatched", // received | processing | dispatched | delivered
  total: 5650,
  city: "Abbottabad",
  address: "Main Wholesale Bazaar, Shop #14",
  items: [
    { id: "rice-25kg", qty: 1 },
    { id: "hp-corrugated-box", qty: 1 },
  ],
};

function loadOrders() {
  try {
    const raw = localStorage.getItem("hp_orders_v1");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [DEMO_SAMPLE_ORDER];
  } catch {
    return [DEMO_SAMPLE_ORDER];
  }
}

export default function AccountOrderModal({
  open,
  initialTab = "orders",
  onClose,
  currency,
  wishlist = [],
  onToggleWishlist,
  onReorderItems,
  onOpenQuote,
}) {
  const [tab, setTab] = useState(initialTab);
  const [savedAddresses, setSavedAddresses] = useState([
    { id: "addr1", label: "Main Store", detail: "Main Market, Haripur", phone: "0323-1234567" },
    { id: "addr2", label: "Warehouse #2", detail: "Wholesale Mandi, Abbottabad", phone: "0300-9112233" },
  ]);
  const [newAddrLabel, setNewAddrLabel] = useState("");
  const [newAddrDetail, setNewAddrDetail] = useState("");
  const [demoSignedIn, setDemoSignedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState("dealer@hazarapackages.pk");

  const orders = useMemo(() => (open ? loadOrders() : [DEMO_SAMPLE_ORDER]), [open]);

  if (!open) return null;

  const wishlistProducts = wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const stages = ["received", "processing", "dispatched", "delivered"];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 sm:p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="hp-mirror-glass flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#1d4ed8] px-4 py-3.5 sm:px-6 text-white">
          <div>
            <h3 className="text-base sm:text-lg font-black">My Account &amp; Order Tracking</h3>
            <p className="text-[11px] text-blue-100">
              Orders • Live Dispatch Timeline • Wishlist • Saved Addresses
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Account Modal"
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-1.5 overflow-x-auto border-b border-blue-200/70 bg-white/75 px-3 py-2.5 sm:px-5">
          {[
            { id: "orders", label: "Orders & Tracking", icon: Package },
            { id: "wishlist", label: `Wishlist (${wishlistProducts.length})`, icon: Heart },
            { id: "addresses", label: "Addresses", icon: MapPin },
            { id: "profile", label: "Sign In / Profile", icon: User },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-black transition ${
                  tab === item.id
                    ? "bg-[#1245b8] text-white shadow-sm"
                    : "bg-white text-[#072269] border border-blue-200"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {tab === "orders" && (
            <div className="space-y-3">
              {orders.map((ord) => {
                const activeIdx = Math.max(0, stages.indexOf(ord.status || "dispatched"));
                return (
                  <div key={ord.id} className="rounded-2xl border border-blue-200 bg-white/95 p-4 shadow-xs space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-black text-[#1245b8]">Order #{ord.id}</span>
                        <div className="text-[11px] font-semibold text-slate-500">
                          {ord.date || "Recent Order"} • {ord.city}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black text-[#072269]">
                          {formatMoney(ord.total || 0, currency)}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            if (ord.items?.length) onReorderItems(ord.items);
                            onClose();
                          }}
                          className="inline-flex items-center gap-1 rounded-full bg-[#1245b8] px-2.5 py-1 text-[10.5px] font-black text-white hover:brightness-110"
                        >
                          <RotateCw className="h-3 w-3" /> Reorder
                        </button>
                      </div>
                    </div>

                    {/* 4-Step Tracking Timeline */}
                    <div className="grid grid-cols-4 gap-1.5 pt-1">
                      {[
                        { id: "received", label: "Received" },
                        { id: "processing", label: "Processing" },
                        { id: "dispatched", label: "Dispatched" },
                        { id: "delivered", label: "Delivered" },
                      ].map((st, idx) => {
                        const done = idx <= activeIdx;
                        return (
                          <div key={st.id} className="text-center">
                            <div
                              className={`mx-auto mb-1 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-black ${
                                done
                                  ? "bg-emerald-500 text-white shadow-xs"
                                  : "bg-slate-200 text-slate-500"
                              }`}
                            >
                              {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : idx + 1}
                            </div>
                            <div className={`text-[10px] font-extrabold ${done ? "text-emerald-700" : "text-slate-400"}`}>
                              {st.label}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-1.5 text-[11px] font-bold text-[#072269]">
                      <Truck className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                      <span className="truncate">Delivering to: {ord.address || `${ord.city} Hub`}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "wishlist" && (
            <div>
              {wishlistProducts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-blue-200 bg-white/90 p-6 text-center">
                  <Heart className="mx-auto h-8 w-8 text-pink-400 mb-2" />
                  <p className="text-xs font-bold text-slate-600">
                    Your Wishlist is empty. Tap the heart icon on any product to save it for quick reorder!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {wishlistProducts.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 rounded-2xl border border-blue-200 bg-white p-2.5">
                      <div className="h-14 w-14 shrink-0 rounded-xl bg-slate-50 p-1">
                        <ProductPackArt product={item} className="h-full w-full" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-black text-[#072269]">{item.name}</div>
                        <div className="text-xs font-extrabold text-[#1245b8]">{formatMoney(item.price, currency)}</div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onReorderItems([{ id: item.id, qty: 1 }])}
                          className="rounded-full bg-[#1245b8] px-2.5 py-1.5 text-[10.5px] font-black text-white"
                          title="Add to Cart"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleWishlist(item.id)}
                          className="rounded-full bg-rose-50 p-1.5 text-rose-500"
                          title="Remove"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "addresses" && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {savedAddresses.map((addr) => (
                  <div key={addr.id} className="rounded-2xl border border-blue-200 bg-white p-3">
                    <div className="text-xs font-black text-[#1245b8]">{addr.label}</div>
                    <div className="mt-0.5 text-xs font-bold text-[#072269]">{addr.detail}</div>
                    <div className="mt-1 text-[10.5px] font-semibold text-slate-500">{addr.phone}</div>
                  </div>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newAddrLabel.trim() || !newAddrDetail.trim()) return;
                  setSavedAddresses((p) => [
                    ...p,
                    { id: `addr-${Date.now()}`, label: newAddrLabel.trim(), detail: newAddrDetail.trim(), phone: "0323-1234567" },
                  ]);
                  setNewAddrLabel("");
                  setNewAddrDetail("");
                }}
                className="rounded-2xl border border-blue-200 bg-white/90 p-3 space-y-2"
              >
                <div className="text-xs font-black text-[#072269]">Add Delivery Address</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Label (e.g. Retail Counter)"
                    value={newAddrLabel}
                    onChange={(e) => setNewAddrLabel(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold outline-none focus:border-blue-500"
                  />
                  <input
                    type="text"
                    placeholder="Full Street / Market Address"
                    value={newAddrDetail}
                    onChange={(e) => setNewAddrDetail(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold outline-none focus:border-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xl bg-[#1245b8] px-4 py-1.5 text-xs font-black text-white"
                >
                  Save Address
                </button>
              </form>
            </div>
          )}

          {tab === "profile" && (
            <div className="space-y-3 rounded-2xl border border-blue-200 bg-white p-4">
              {demoSignedIn ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-black text-[#072269]">Al-Noor Wholesale Partner</div>
                      <div className="text-xs font-semibold text-slate-500">{loginEmail} • Preview Session</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setDemoSignedIn(false)}
                      className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-black text-slate-600"
                    >
                      Sign Out
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenQuote();
                    }}
                    className="w-full rounded-xl bg-gradient-to-r from-[#2563eb] to-[#072269] py-2.5 text-xs font-black text-white"
                  >
                    Open B2B Bulk RFQ Quote Form
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setDemoSignedIn(true);
                  }}
                  className="space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-black text-[#072269]">Dealer Sign In / Registration (Demo UI)</div>
                    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                      Frontend Preview
                    </span>
                  </div>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="Business Email"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold outline-none focus:border-blue-500"
                  />
                  <input
                    type="password"
                    defaultValue="••••••••"
                    placeholder="Password"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold outline-none focus:border-blue-500"
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1245b8] py-2.5 text-xs font-black text-white"
                    >
                      <LogIn className="h-3.5 w-3.5" /> Sign In (Demo)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenQuote();
                      }}
                      className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-2.5 text-xs font-black text-[#072269]"
                    >
                      B2B Quote
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
