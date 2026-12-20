import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import {
  Trash2,
  Plus,
  Minus,
  Truck,
  MapPin,
  Phone,
  User,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  FileText,
  BookmarkCheck,
  Wallet,
  Building2,
  Smartphone,
} from "lucide-react";
import confetti from "canvas-confetti";
import { createOrder } from "../services/api";
import { formatMoney } from "../i18n/translations";
import { ProductPackArt } from "./ArtworkIcons";

const SAVED_CUSTOMER_KEY = "hp_saved_customer_v1";

function loadSavedCustomer() {
  try {
    const raw = localStorage.getItem(SAVED_CUSTOMER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function FieldLabel({ icon: Icon, children }) {
  return (
    <label className="mb-1.5 flex items-center gap-2 text-[13px] font-black text-[#072269]">
      <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-b from-[#3b82f6] to-[#1245b8] text-white shadow-sm">
        <Icon className="h-3.5 w-3.5" />
      </span>
      {children}
    </label>
  );
}

export default function CartDrawer({
  open,
  initialStep = "cart",
  onClose,
  cart,
  products = [],
  currency,
  onUpdateQty,
  onClearCart,
  onOrderConfirmed,
}) {
  const initialCustomer = useMemo(() => loadSavedCustomer(), []);
  const [step, setStep] = useState(initialStep); // "cart" | "details" | "confirmed"
  const [customerName, setCustomerName] = useState(initialCustomer?.customerName || "");
  const [phone, setPhone] = useState(initialCustomer?.phone || "");
  const [city, setCity] = useState(initialCustomer?.city || "Abbottabad");
  const [address, setAddress] = useState(initialCustomer?.address || "");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [saveProfile, setSaveProfile] = useState(true);
  const [gpsStatus, setGpsStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [swipeOffsetX, setSwipeOffsetX] = useState(0);

  useEffect(() => {
    if (open) {
      setStep(initialStep || "cart");
      setCheckoutError("");
    }
  }, [open, initialStep]);

  const touchRef = useRef({ active: false, startX: 0, startY: 0, swiping: false, dx: 0 });
  const stepRef = useRef(step);
  stepRef.current = step;

  useEffect(() => {
    if (!saveProfile) return;
    try {
      localStorage.setItem(
        SAVED_CUSTOMER_KEY,
        JSON.stringify({ customerName, phone, city, address })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [customerName, phone, city, address, saveProfile]);

  const closeImmediately = useCallback(() => {
    setOrderPlaced(null);
    setStep("cart");
    setSwipeOffsetX(0);
    onClose();
  }, [onClose]);

  const handleCloseAll = useCallback(() => {
    if (window.history.state?.hpCartOpen) {
      // Clear stacked history states if user exits completely after order confirmation
      const stepsBack = window.history.state?.hpStep === "details" ? -2 : -1;
      window.history.go(stepsBack);
      return;
    }
    closeImmediately();
  }, [closeImmediately]);

  const handleGoBack = useCallback(() => {
    if (stepRef.current === "confirmed") {
      handleCloseAll();
      return;
    }
    if (window.history.state?.hpCartOpen) {
      window.history.back();
      return;
    }
    if (stepRef.current === "details") {
      setStep("cart");
    } else {
      closeImmediately();
    }
  }, [closeImmediately, handleCloseAll]);

  // Sync mobile left/right system edge-swipe & browser Back button via History API
  useEffect(() => {
    if (!open) return;
    if (!window.history.state?.hpCartOpen) {
      window.history.pushState({ hpCartOpen: true, hpStep: "cart" }, "");
    }

    const onPopState = () => {
      if (stepRef.current === "details" && window.history.state?.hpCartOpen) {
        setStep("cart");
        setSwipeOffsetX(0);
      } else {
        closeImmediately();
      }
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [open, closeImmediately]);

  useEffect(() => {
    if (open && step === "details" && window.history.state?.hpStep !== "details") {
      window.history.pushState({ hpCartOpen: true, hpStep: "details" }, "");
    }
  }, [open, step]);

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    const tag = e.target?.tagName;
    const x = e.touches[0].clientX;
    const y = e.touches[0].clientY;
    const fromEdge = x <= 44 || x >= window.innerWidth - 44;
    if ((tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") && !fromEdge) {
      return;
    }
    touchRef.current = { active: true, startX: x, startY: y, swiping: false, dx: 0 };
  };

  const handleTouchMove = (e) => {
    if (!touchRef.current.active || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchRef.current.startX;
    const dy = e.touches[0].clientY - touchRef.current.startY;

    if (!touchRef.current.swiping) {
      if (Math.abs(dy) > 18 && Math.abs(dy) > Math.abs(dx)) {
        touchRef.current.active = false;
        return;
      }
      if (Math.abs(dx) > 16 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        touchRef.current.swiping = true;
      }
    }

    if (touchRef.current.swiping) {
      const clamped = Math.max(-180, Math.min(180, dx));
      touchRef.current.dx = clamped;
      setSwipeOffsetX(clamped);
    }
  };

  const handleTouchEnd = () => {
    if (!touchRef.current.active) return;
    const triggered = touchRef.current.swiping && Math.abs(touchRef.current.dx) >= 72;
    touchRef.current.active = false;
    touchRef.current.swiping = false;
    touchRef.current.dx = 0;
    setSwipeOffsetX(0);
    if (triggered) {
      handleGoBack();
    }
  };

  const lineItems = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const product = products.find((p) => p.id === id || p._id === id || p.sku === id);
        if (!product) return null;
        let unitPrice = product.price;
        if (Array.isArray(product.tiers) && product.tiers.length > 0) {
          const matched = [...product.tiers].sort((a, b) => b.minQty - a.minQty).find((t) => qty >= t.minQty);
          if (matched) unitPrice = matched.price;
        }
        const mrp = product.oldPrice || product.price;
        const retailTotal = mrp * qty;
        const lineTotal = unitPrice * qty;
        return {
          product,
          qty,
          unitPrice,
          lineTotal,
          savedVsMrp: Math.max(0, retailTotal - lineTotal),
          tierSaved: Math.max(0, (product.price - unitPrice) * qty),
        };
      })
      .filter(Boolean);
  }, [cart, products]);

  const subtotal = lineItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const totalSaved = lineItems.reduce((sum, item) => sum + item.savedVsMrp, 0);
  const deliveryFee = subtotal >= 5000 || subtotal === 0 ? 0 : 250;
  const grandTotal = Math.max(0, subtotal + deliveryFee);

  const handleDetectGPS = () => {
    setGpsStatus("Detecting location...");
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setAddress(
            `GPS (${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}) — Near ${city} Supply Hub`
          );
          setGpsStatus("GPS location pinned");
        },
        () => {
          setAddress(`Main Wholesale Bazaar, ${city}`);
          setGpsStatus("City hub selected");
        },
        { timeout: 3500 }
      );
    } else {
      setAddress(`Main Wholesale Bazaar, ${city}`);
      setGpsStatus("City hub selected");
    }
  };

  const handleConfirmSubmit = async (e) => {
    e.preventDefault();
    if (lineItems.length === 0 || submitting) return;
    setCheckoutError("");
    setSubmitting(true);

    try {
      const payload = {
        customerName: customerName.trim(),
        phone: phone.trim(),
        city,
        address: address.trim() || `Main Market, ${city}`,
        notes: notes.trim(),
        paymentMethod: paymentMethod === "bank_transfer" ? "bank_transfer" : "cod",
        items: lineItems.map((i) => ({
          productId: i.product._id || undefined,
          sku: i.product.sku,
          qty: i.qty,
        })),
      };

      const res = await createOrder(payload);
      const savedOrder = res.order;

      try {
        const prev = JSON.parse(localStorage.getItem("hp_orders_v1") || "[]");
        localStorage.setItem(
          "hp_orders_v1",
          JSON.stringify([savedOrder, ...(Array.isArray(prev) ? prev : [])].slice(0, 12))
        );
      } catch {}

      setOrderPlaced({
        id: savedOrder.orderNumber,
        total: savedOrder.totalAmount,
        items: savedOrder.items.reduce((acc, i) => acc + i.qty, 0),
        customerName: savedOrder.customerName,
        phone: savedOrder.phone,
        city: savedOrder.city,
        address: savedOrder.address,
        notes: savedOrder.notes,
        paymentMethod: savedOrder.paymentMethod,
        eta: "Confirmed in MongoDB • Dispatch Ready",
      });
      setStep("confirmed");
      onClearCart();
      onOrderConfirmed?.(savedOrder);
      try {
        confetti({
          particleCount: 70,
          spread: 65,
          origin: { y: 0.7 },
          colors: ["#dc2626", "#facc15", "#16a34a"],
        });
      } catch {
        // Ignore confetti errors
      }
    } catch (err) {
      setCheckoutError(err.message || "Unable to save order to MongoDB backend.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleGoBack();
      }}
    >
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        style={{
          transform: swipeOffsetX ? `translate3d(${swipeOffsetX}px, 0, 0)` : undefined,
          transition: swipeOffsetX ? "none" : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="flex h-full w-full md:max-w-xl flex-col bg-[#f4f8ff] shadow-2xl"
      >
        {/* Header (no X button — swipe left/right or tap Back) */}
        <div className="flex items-center justify-between border-b-2 border-amber-300 bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#1d4ed8] px-4 sm:px-6 py-4 text-white shadow-md">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleGoBack}
              aria-label="Go Back"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 transition"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h2 className="text-lg sm:text-xl font-black tracking-tight">
                {step === "details"
                  ? "Customer & Delivery Details"
                  : step === "confirmed"
                  ? "Order Confirmed"
                  : "Wholesale Order & Cart"}
              </h2>
              <p className="text-xs text-blue-100">
                {step === "details"
                  ? "Swipe left/right edge or tap ← to go back"
                  : "Auto Tiered Pricing • Swipe Left / Right for Back"}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className={`flex-1 overflow-y-auto ${step === "details" ? "p-3 sm:p-5" : "p-4 sm:p-5"}`}>
          {step === "confirmed" && orderPlaced ? (
            <div className="space-y-4 rounded-3xl border-[1.5px] border-emerald-200 bg-white p-5 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div>
                <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-black text-emerald-700">
                  ORDER CONFIRMED
                </span>
                <h3 className="mt-2 text-xl font-black text-[#072269]">{orderPlaced.id}</h3>
                <p className="text-xs font-semibold text-slate-600">
                  {orderPlaced.items} cartons/packs • Total {formatMoney(orderPlaced.total, currency)}
                </p>
              </div>

              {/* Confirmed Customer Details Box */}
              <div className="space-y-1.5 rounded-2xl border border-blue-200 bg-[#f4f8ff] p-4 text-left text-xs font-semibold text-[#072269]">
                <div>
                  <span className="font-black">Name:</span> {orderPlaced.customerName}
                </div>
                <div>
                  <span className="font-black">Phone:</span> {orderPlaced.phone}
                </div>
                <div>
                  <span className="font-black">Location:</span> {orderPlaced.address} ({orderPlaced.city})
                </div>
                <div>
                  <span className="font-black">Payment:</span>{" "}
                  {orderPlaced.paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : orderPlaced.paymentMethod === "bank"
                    ? "Bank Transfer"
                    : "Easypaisa / JazzCash"}
                </div>
                {orderPlaced.notes && (
                  <div>
                    <span className="font-black">Notes:</span> {orderPlaced.notes}
                  </div>
                )}
              </div>

              {/* Live Fleet Tracker Timeline */}
              <div className="space-y-2.5 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 text-left shadow-xs">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#072269]">
                  <Truck className="h-4 w-4 text-blue-600" />
                  <span>{orderPlaced.eta}</span>
                </div>
                <div className="space-y-2 pt-1 text-[11px] font-bold">
                  <div className="flex items-center gap-2 text-emerald-600">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Order Verified &amp; Invoice Generated
                  </div>
                  <div className="flex items-center gap-2 text-[#1245b8]">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-blue-600" /> Picking at Warehouse (QR Scanned)
                  </div>
                  <div className="flex items-center gap-2 text-slate-500">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-300" /> En Route to {orderPlaced.city}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseAll}
                className="btn-sheen w-full rounded-full bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] py-3.5 text-sm font-black text-white shadow-md"
              >
                Continue Shopping
              </button>
            </div>
          ) : step === "details" && lineItems.length > 0 ? (
            /* Step 2: Large 4D Customer Name, Phone, Location & Saved Details Box */
            <form
              id="customer-details-form"
              onSubmit={handleConfirmSubmit}
              className="flex min-h-full flex-col justify-between"
            >
              <div className="hp-box-4d">
                <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-b from-white via-[#f7faff] to-[#e4efff] p-4 sm:p-6 shadow-[inset_0_2px_8px_rgba(255,255,255,0.95)] space-y-3">
                  {/* Soft 4D Top Lighting Highlight */}
                  <div className="pointer-events-none absolute -top-12 right-0 h-32 w-44 rounded-full bg-blue-300/25 blur-2xl" />
                  <div className="pointer-events-none absolute -bottom-12 -left-6 h-32 w-44 rounded-full bg-amber-300/20 blur-2xl" />

                  {/* 4D Header Strip Inside Card */}
                  <div className="relative flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-blue-200/90 bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#1d4ed8] px-4 py-2.5 text-white shadow-lg shadow-blue-900/20">
                    <div>
                      <h3 className="text-sm sm:text-base font-black tracking-tight">
                        Delivery &amp; Contact Box
                      </h3>
                      <p className="text-[11px] font-semibold text-blue-100">
                        {lineItems.reduce((a, b) => a + b.qty, 0)} items • Total {formatMoney(grandTotal, currency)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSaveProfile((v) => !v)}
                      className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-black transition ${
                        saveProfile
                          ? "border-amber-300/90 bg-white text-[#072269] shadow-sm"
                          : "border-white/30 bg-white/15 text-white"
                      }`}
                    >
                      <BookmarkCheck className={`h-3.5 w-3.5 ${saveProfile ? "text-blue-600" : "text-blue-100"}`} />
                      {saveProfile ? "Auto-Saved" : "Save Info"}
                    </button>
                  </div>

                  {/* Full Name / Shop Name */}
                  <div className="relative">
                    <FieldLabel icon={User}>Full Name / Shop Name *</FieldLabel>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Tariq Traders / Mohsin Ali"
                      className="hp-field-3d w-full rounded-2xl border-[1.5px] border-blue-200 bg-white px-4 py-2.5 text-sm font-bold text-[#072269] placeholder:font-medium placeholder:text-slate-400 outline-none focus:border-blue-600"
                    />
                  </div>

                  {/* Phone / WhatsApp */}
                  <div className="relative">
                    <FieldLabel icon={Phone}>Phone / WhatsApp Number *</FieldLabel>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0312-5548920"
                      className="hp-field-3d w-full rounded-2xl border-[1.5px] border-blue-200 bg-white px-4 py-2.5 text-sm font-bold text-[#072269] placeholder:font-medium placeholder:text-slate-400 outline-none focus:border-blue-600"
                    />
                  </div>

                  {/* City / Zone */}
                  <div className="relative">
                    <FieldLabel icon={Truck}>City / Delivery Zone</FieldLabel>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="hp-field-3d w-full rounded-2xl border-[1.5px] border-blue-200 bg-white px-4 py-2.5 text-sm font-extrabold text-[#072269] outline-none focus:border-blue-600"
                    >
                      <option value="Abbottabad">Abbottabad</option>
                      <option value="Mansehra">Mansehra</option>
                      <option value="Haripur">Haripur</option>
                      <option value="Havelian">Havelian</option>
                      <option value="Islamabad / Rawalpindi">Islamabad / Rawalpindi</option>
                    </select>
                  </div>

                  {/* Complete Location / Shop Address + 3D GPS Button */}
                  <div className="relative">
                    <FieldLabel icon={MapPin}>Complete Location / Shop Address *</FieldLabel>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Shop #, Bazar / Street, Landmark..."
                        className="hp-field-3d min-w-0 flex-1 rounded-2xl border-[1.5px] border-blue-200 bg-white px-4 py-2.5 text-sm font-bold text-[#072269] placeholder:font-medium placeholder:text-slate-400 outline-none focus:border-blue-600"
                      />
                      <button
                        type="button"
                        onClick={handleDetectGPS}
                        title="Detect GPS Location"
                        className="btn-sheen flex shrink-0 items-center gap-1.5 rounded-2xl border border-amber-300/80 bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] px-4 py-2.5 text-xs font-black text-white shadow-[0_6px_14px_rgba(18,69,184,0.28)] active:scale-95 transition"
                      >
                        <MapPin className="h-4 w-4 text-amber-300" /> GPS
                      </button>
                    </div>
                    {gpsStatus && <p className="mt-1 text-xs font-bold text-emerald-700">{gpsStatus}</p>}
                  </div>

                  {/* Extra Delivery Details / Notes */}
                  <div className="relative">
                    <FieldLabel icon={FileText}>Order Details / Notes (Optional)</FieldLabel>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Delivery timing, gate instructions, packaging details..."
                      className="hp-field-3d w-full rounded-2xl border-[1.5px] border-blue-200 bg-white px-4 py-2 text-sm font-bold text-[#072269] placeholder:font-medium placeholder:text-slate-400 outline-none focus:border-blue-600"
                    />
                  </div>

                  {/* 4D Payment Method Cards */}
                  <div className="relative pt-0.5">
                    <span className="mb-1.5 block text-[13px] font-black text-[#072269]">Select Payment Method</span>
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-extrabold">
                      {[
                        { id: "cod", label: "Cash on Delivery (Recommended)", Icon: Wallet },
                        { id: "bank_transfer", label: "Bank Transfer on Delivery", Icon: Building2 },
                      ].map(({ id, label, Icon }) => {
                        const active = paymentMethod === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setPaymentMethod(id)}
                            className={`flex flex-col items-center justify-center gap-1 rounded-2xl border-[1.5px] py-2.5 px-1.5 transition active:scale-95 ${
                              active
                                ? "border-amber-300 bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] text-white shadow-[0_8px_18px_rgba(18,69,184,0.32)] -translate-y-0.5"
                                : "border-blue-200 bg-gradient-to-b from-white to-[#eef5ff] text-[#072269] shadow-[0_4px_10px_rgba(18,69,184,0.08)] hover:border-blue-400"
                            }`}
                          >
                            <Icon className={`h-4 w-4 ${active ? "text-amber-300" : "text-blue-600"}`} />
                            <span className="leading-tight text-center">{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </form>
          ) : lineItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-[#1245b8]">
                <Truck className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-black text-[#072269]">Your Wholesale Cart is Empty</h3>
              <p className="mt-1 max-w-xs text-xs font-medium text-slate-500">
                Add bulk cartons or retail packs to unlock tier pricing and automatic B2B discounts.
              </p>
              <button
                type="button"
                onClick={handleCloseAll}
                className="btn-sheen mt-5 rounded-full bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] px-7 py-3 text-sm font-extrabold text-white shadow-md"
              >
                Browse Catalog
              </button>
            </div>
          ) : (
            /* Step 1: Clean Full-Screen Cart Items List */
            <div className="space-y-3">
              {lineItems.map(({ product, qty, unitPrice, lineTotal, tierSaved }) => (
                <div
                  key={product.id}
                  className="flex gap-3 rounded-2xl border-[1.5px] border-blue-200/90 bg-gradient-to-b from-white via-[#f8fbff] to-[#e6f0ff] p-3 shadow-xs"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white p-1 border border-blue-100 shadow-xs">
                    <ProductPackArt product={product} className="h-14 w-14" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="text-sm font-black text-[#072269] truncate">{product.name}</h4>
                        <p className="text-[11px] font-semibold text-slate-600">
                          {formatMoney(unitPrice, currency)} / unit
                          {tierSaved > 0 && (
                            <span className="ml-1.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-black text-emerald-700">
                              Tier Saved {formatMoney(tierSaved, currency)}
                            </span>
                          )}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -qty)}
                        aria-label={`Remove ${product.name}`}
                        className="text-slate-400 hover:text-red-500 p-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-blue-200 bg-white px-2.5 py-1 shadow-2xs">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          className="text-[#072269] hover:text-blue-600"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-black text-[#072269]">{qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          className="text-[#072269] hover:text-blue-600"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-sm font-black text-[#0b3ba8]">{formatMoney(lineTotal, currency)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary Footer */}
        {step !== "confirmed" && lineItems.length > 0 && (
          <div className="border-t border-blue-200 bg-white px-4 sm:px-6 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(18,69,184,0.08)]">
            {step === "cart" ? (
              <>
                <div className="space-y-1 text-xs font-semibold text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-bold text-slate-900">{formatMoney(subtotal, currency)}</span>
                  </div>
                  {totalSaved > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span className="flex items-center gap-1">
                        <Sparkles className="h-3.5 w-3.5" /> Wholesale &amp; MRP Savings
                      </span>
                      <span className="font-black">-{formatMoney(totalSaved, currency)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Fleet Delivery (Free over {formatMoney(5000, currency)})</span>
                    <span className="font-bold text-slate-900">
                      {deliveryFee === 0 ? "FREE" : formatMoney(deliveryFee, currency)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-blue-100 pt-2 text-base font-black text-[#072269]">
                    <span>Total Payable</span>
                    <span className="text-[#0b3ba8]">{formatMoney(grandTotal, currency)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep("details")}
                  className="btn-sheen mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-amber-300/85 bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] py-3.5 text-sm font-black text-white shadow-lg shadow-blue-600/30 hover:brightness-110 active:scale-[0.99] transition"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Confirm Wholesale Order
                  <ArrowRight className="h-4 w-4" />
                </button>
              </>
            ) : (
              <div className="space-y-2">
                {checkoutError && (
                  <div className="rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-xs font-bold text-red-700">
                    {checkoutError}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  form="customer-details-form"
                  className="btn-sheen flex w-full items-center justify-center gap-2 rounded-full border border-amber-300/85 bg-gradient-to-b from-[#16a34a] to-[#15803d] py-3.5 text-sm font-black text-white shadow-lg shadow-emerald-600/30 hover:brightness-110 disabled:opacity-60 active:scale-[0.99] transition"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {submitting
                    ? "Saving Order to MongoDB..."
                    : `Confirm Order (${formatMoney(grandTotal, currency)})`}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
