import React, { memo, useState } from "react";
import {
  Search,
  Globe,
  Menu,
  ShoppingCart,
  User,
  MapPin,
  ChevronDown,
  Tag,
  PackageCheck,
  Building2,
} from "lucide-react";
import { CATEGORIES } from "../data/catalog";
import { formatMoney } from "../i18n/translations";
import { HpLogoMark } from "./ArtworkIcons";

const DELIVERY_CITIES = ["Haripur", "Abbottabad", "Mansehra", "Islamabad", "Lahore"];

const Header = memo(function Header({
  t,
  lang,
  onToggleLang,
  currency,
  onChangeCurrency,
  search,
  onSearchChange,
  totalItems = 0,
  cartSubtotal = 0,
  onOpenCart,
  onOpenAccount,
  onOpenDeals,
  onOpenMobileMenu,
  deliveryCity = "Haripur",
  onChangeCity,
  onSwitchView,
  onSelectCategory,
}) {
  const [deptMenuOpen, setDeptMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 hp-mirror-bar border-b-2 border-white/80">
      {/* Desktop Top Announcement, Delivery Hub & Utility Strip */}
      <div className="hidden md:block bg-[#0f2447]/90 text-white text-xs py-1.5 px-4 border-b border-white/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-orange-200">
              🚚 Bulk &amp; Retail Supply • 35-Min Regional Dispatch
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold">
              <MapPin className="w-3 h-3 text-amber-300" />
              Hub:
              <select
                value={deliveryCity}
                onChange={(e) => onChangeCity(e.target.value)}
                aria-label="Delivery Hub"
                className="bg-transparent text-amber-200 font-black outline-none cursor-pointer"
              >
                {DELIVERY_CITIES.map((c) => (
                  <option key={c} value={c} className="text-slate-900">
                    {c}
                  </option>
                ))}
              </select>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAccount("orders")}
              className="hover:text-amber-300 font-bold"
            >
              Reorder &amp; Track
            </button>
            <button
              type="button"
              onClick={() => onOpenAccount("wishlist")}
              className="hover:text-amber-300 font-bold"
            >
              My Items
            </button>
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1 hover:text-orange-300 font-semibold"
              title="Switch Language EN / Urdu"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === "en" ? "EN / اردو" : "اردو / EN"}
            </button>
            <select
              value={currency}
              onChange={(e) => onChangeCurrency(e.target.value)}
              aria-label="Currency"
              className="bg-white/10 text-white rounded px-1.5 py-0.5 text-[11px] font-bold border border-white/20 outline-none"
            >
              <option value="PKR" className="text-slate-900">PKR (Rs.)</option>
              <option value="USD" className="text-slate-900">USD ($)</option>
              <option value="AED" className="text-slate-900">AED</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Sticky Brand + Search + Desktop Account & Cart Row */}
      <div className="max-w-7xl mx-auto px-2 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between gap-1.5 sm:gap-3">
        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open Navigation Menu"
          className="md:hidden hp-mirror-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#072269] active:scale-95 transition"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => {
            onSwitchView("store");
            onSelectCategory("all");
          }}
          className="flex items-center gap-1.5 sm:gap-3 text-left shrink-0 group relative"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 top-1/2 -translate-y-1/2 h-14 w-20 sm:h-16 sm:w-28 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(147,197,253,0.22) 0%, rgba(186,230,253,0.12) 55%, transparent 100%)",
            }}
          />

          <div className="relative shrink-0">
            <HpLogoMark className="hp-logo-3d w-[50px] h-[36px] min-[390px]:w-[58px] min-[390px]:h-[42px] sm:w-20 sm:h-14 transition-transform group-hover:scale-110" />
          </div>

          <div className="relative min-w-0">
            <div className="text-[17px] min-[390px]:text-[19px] sm:text-[30px] font-black tracking-tight leading-none flex items-center gap-1 sm:gap-1.5">
              <span className="hp-text-light-navy">HAZARA</span>
              <span className="hp-text-light-orange">PACKAGES</span>
            </div>
            <div className="hp-subline-light text-[10.5px] min-[390px]:text-[11.5px] sm:text-sm font-black tracking-tight mt-0.5">
              {t.brandSub}
            </div>
          </div>
        </button>

        {/* Desktop Wide Search Bar */}
        <div className="hidden md:block flex-1 max-w-xl">
          <div className="hp-search-4d">
            <div className="flex items-center bg-white/88 rounded-full pl-4 pr-1.5 py-1 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.95)]">
              <input
                type="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="flex-1 bg-transparent pr-2 text-sm font-bold outline-none text-[#072269] placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => document.getElementById("featuredProducts")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-sheen px-5 py-2 rounded-full border border-amber-300/90 bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] text-white text-xs font-black flex items-center justify-center gap-1.5 shadow-[0_5px_18px_rgba(18,69,184,0.45)] hover:brightness-110 active:scale-95 transition"
                aria-label="Search Products"
              >
                <Search className="w-4 h-4 stroke-[2.6]" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Account + Cart Controls */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onOpenAccount("orders")}
            className="hp-mirror-btn flex items-center gap-2 rounded-2xl px-3 py-1.5 text-left text-[#072269] hover:border-blue-400 transition"
          >
            <User className="h-4 w-4 text-[#1245b8]" />
            <div className="leading-tight">
              <div className="text-[10px] font-bold text-slate-500">Sign In / Track</div>
              <div className="text-xs font-black">Account</div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="btn-sheen relative flex items-center gap-2 rounded-2xl border border-amber-300/85 bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] px-3.5 py-1.5 text-white shadow-md hover:brightness-110 active:scale-95 transition"
          >
            <ShoppingCart className="h-4 w-4" />
            <div className="text-left leading-tight">
              <div className="text-[10px] font-bold text-amber-200">{totalItems} items</div>
              <div className="text-xs font-black">{formatMoney(cartSubtotal, currency)}</div>
            </div>
          </button>
        </div>

        {/* Mobile Compact Account & Cart Icons */}
        <div className="flex md:hidden items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onOpenAccount("orders")}
            aria-label="Account & Track"
            className="hp-mirror-btn flex h-9 w-9 items-center justify-center rounded-xl text-[#072269]"
          >
            <User className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open Cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-b from-[#3b82f6] to-[#072269] text-white shadow-sm"
          >
            <ShoppingCart className="h-4 w-4" />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[9px] font-black text-[#072269]">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Compact Search Bar + Location Line */}
      <div className="md:hidden px-2.5 pb-2 space-y-1.5">
        <div className="hp-search-4d">
          <div className="flex items-center bg-white/85 rounded-full pl-3.5 pr-1 py-1 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.95)]">
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="flex-1 min-w-0 bg-transparent pr-2 text-sm font-bold text-[#072269] placeholder:text-slate-400 outline-none"
            />
            <button
              type="button"
              onClick={() => document.getElementById("featuredProducts")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-sheen px-4 py-2 rounded-full border border-amber-300/90 bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] text-white flex items-center justify-center shadow-[0_5px_16px_rgba(18,69,184,0.48)] active:scale-95 transition"
              aria-label="Search"
            >
              <Search className="w-4 h-4 stroke-[2.6]" />
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between px-1 text-[10.5px] font-extrabold text-[#072269]">
          <button type="button" onClick={onOpenMobileMenu} className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3 text-[#1245b8]" />
            <span>Delivering to: <span className="text-[#1245b8] underline">{deliveryCity}</span></span>
          </button>
          <button type="button" onClick={onOpenDeals} className="inline-flex items-center gap-1 text-[#b45309]">
            <Tag className="h-3 w-3" /> Deals
          </button>
        </div>
      </div>

      {/* Desktop Full Horizontal Navigation Bar */}
      <nav aria-label="Desktop Navigation" className="hidden md:block border-t border-blue-100 bg-white/90 px-4 py-1.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs font-black text-[#072269]">
          <div className="flex items-center gap-1.5 flex-wrap relative">
            <div className="relative">
              <button
                type="button"
                onClick={() => setDeptMenuOpen((p) => !p)}
                className="inline-flex items-center gap-1 rounded-full bg-[#072269] px-3 py-1 text-white hover:bg-[#1245b8] transition"
              >
                <span>All Departments</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              {deptMenuOpen && (
                <div
                  onMouseLeave={() => setDeptMenuOpen(false)}
                  className="hp-mirror-bar absolute left-0 top-9 z-50 grid w-72 grid-cols-2 gap-1.5 rounded-2xl border border-white/90 p-2.5 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setDeptMenuOpen(false);
                      onSelectCategory("all");
                    }}
                    className="rounded-xl bg-white/90 px-2.5 py-1.5 text-left text-xs font-black text-[#072269] hover:bg-blue-600 hover:text-white transition"
                  >
                    All Products
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setDeptMenuOpen(false);
                        onSelectCategory(cat.id);
                      }}
                      className="rounded-xl bg-white/90 px-2.5 py-1.5 text-left text-xs font-black text-[#072269] hover:bg-blue-600 hover:text-white transition truncate"
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {[
              { label: "Grocery", id: "grocery" },
              { label: "Cleaning", id: "cleaning" },
              { label: "Packaging", id: "packaging" },
              { label: "Tissue & Paper", id: "tissue" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectCategory(item.id)}
                className="rounded-full px-3 py-1 hover:bg-white/80 hover:text-[#1245b8] transition"
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={onOpenDeals}
              className="inline-flex items-center gap-1 rounded-full bg-amber-400/85 px-3 py-1 text-[#072269] hover:bg-amber-300 transition"
            >
              <Tag className="h-3.5 w-3.5" /> Deals &amp; Offers
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAccount("orders")}
              className="inline-flex items-center gap-1 hover:text-[#1245b8] transition"
            >
              <PackageCheck className="h-3.5 w-3.5 text-[#1245b8]" /> Order Tracking
            </button>
            <button
              type="button"
              onClick={() => onSwitchView("erp")}
              className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-white/80 px-2.5 py-1 hover:bg-blue-600 hover:text-white transition"
            >
              <Building2 className="h-3.5 w-3.5" /> Admin ERP
            </button>
          </div>
        </div>
      </nav>

      {/* Royal Cobalt Blue Urdu Awning Strip Matching Shop Signboard ("ہزارہ پیکجز") */}
      <div className="bg-gradient-to-r from-[#072269]/90 via-[#1245b8]/84 to-[#072269]/90 text-white py-1 px-3 flex items-center justify-center gap-3 text-xs sm:text-sm font-bold border-t border-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.38)]">
        <span className="h-[1.5px] w-10 sm:w-20 bg-gradient-to-r from-transparent to-amber-300" />
        <span className="tracking-wide text-amber-50 drop-shadow">ہزارہ پیکجز • Your Packing Partner</span>
        <span className="h-[1.5px] w-10 sm:w-20 bg-gradient-to-l from-transparent to-amber-300" />
      </div>
    </header>
  );
});

export default Header;
