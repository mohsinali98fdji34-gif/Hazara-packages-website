import React, { memo, useState } from "react";
import {
  Search,
  Globe,
  Menu,
  ShoppingCart,
  User,
  MapPin,
  ChevronDown,
  Home,
  LayoutGrid,
  Tag,
  Phone,
  HelpCircle,
  Bell,
  Building2,
  PackageCheck,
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
  activeCategory = "all",
  categories = [],
  totalItems = 0,
  cartSubtotal = 0,
  onOpenCart,
  onOpenAccount,
  onOpenDeals,
  onOpenMobileMenu,
  onOpenAI,
  deliveryCity = "Haripur",
  onChangeCity,
  onSwitchView,
  onSelectCategory,
}) {
  const [deptMenuOpen, setDeptMenuOpen] = useState(false);
  const categoryList = categories.length > 0 ? categories : CATEGORIES;

  const scrollToSection = (id) => {
    onSwitchView("store");
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* ==================== DESKTOP / LAPTOP HEADER (>= 768px) ==================== */}
      <div className="hidden md:block bg-white/[0.97]">
        {/* Top Dark Navy Utility Strip */}
        <div className="bg-[#071f54] text-white text-[11.5px] py-1.5 px-5 border-b border-blue-900/60">
          <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-semibold text-blue-100">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Welcome to Hazara Packages – Your Trusted Wholesale Partner
              </span>
              <span className="hidden lg:inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold">
                <MapPin className="w-3 h-3 text-amber-300" />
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

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenAccount("orders")}
                className="inline-flex items-center gap-1 font-semibold hover:text-amber-300 transition"
              >
                <PackageCheck className="w-3.5 h-3.5 text-amber-300" />
                Track Order
              </button>
              <button
                type="button"
                onClick={onOpenAI}
                className="inline-flex items-center gap-1 font-semibold hover:text-amber-300 transition"
              >
                <HelpCircle className="w-3.5 h-3.5 text-sky-300" />
                Support
              </button>
              <a
                href="tel:+923231234567"
                className="inline-flex items-center gap-1 font-bold text-amber-200 hover:text-white transition"
              >
                <Phone className="w-3 h-3" />
                +92 323 1234567
              </a>
              <button
                type="button"
                onClick={onToggleLang}
                className="inline-flex items-center gap-1 hover:text-amber-300 font-semibold"
                title="Switch Language EN / Urdu"
              >
                <Globe className="w-3 h-3" />
                {lang === "en" ? "EN" : "اردو"}
              </button>
              <select
                value={currency}
                onChange={(e) => onChangeCurrency(e.target.value)}
                aria-label="Currency"
                className="bg-white/10 text-white rounded px-1.5 py-0.5 text-[11px] font-bold border border-white/20 outline-none cursor-pointer"
              >
                <option value="PKR" className="text-slate-900">PKR</option>
                <option value="USD" className="text-slate-900">USD</option>
                <option value="AED" className="text-slate-900">AED</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Brand + Wide Search with Category Select + Account + Cart */}
        <div className="max-w-[1360px] mx-auto px-5 py-2.5 flex items-center justify-between gap-5">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => {
              onSwitchView("store");
              onSelectCategory("all");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2.5 text-left shrink-0 group"
          >
            <HpLogoMark className="w-16 h-11 transition-transform group-hover:scale-105" />
            <div>
              <div className="text-[22px] lg:text-[25px] font-black tracking-tight leading-none flex items-center gap-1">
                <span className="text-[#072269]">HAZARA</span>
                <span className="text-[#f59e0b]">PACKAGES</span>
              </div>
              <div className="text-[11px] font-bold text-[#1245b8] mt-0.5">
                {t.brandSub}
              </div>
            </div>
          </button>

          {/* Wide Pill Search Bar + Inline Category Selector */}
          <div className="flex-1 max-w-2xl">
            <div className="flex items-center rounded-full border border-slate-200 bg-slate-50/90 pl-4 pr-1 py-1 shadow-xs focus-within:border-[#1245b8] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100 transition">
              <input
                type="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search for products..."
                className="flex-1 min-w-0 bg-transparent pr-3 text-sm font-semibold text-[#072269] placeholder:text-slate-400 outline-none"
              />
              <span className="h-5 w-px bg-slate-200 mx-1" aria-hidden="true" />
              <select
                value={activeCategory}
                onChange={(e) => onSelectCategory(e.target.value)}
                aria-label="Filter Search Category"
                className="bg-transparent px-2.5 py-1 text-xs font-bold text-slate-700 outline-none cursor-pointer"
              >
                <option value="all">All Categories</option>
                {categoryList.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() =>
                  document.getElementById("featuredProducts")?.scrollIntoView({ behavior: "smooth" })
                }
                className="ml-1 flex h-9 w-11 items-center justify-center rounded-full bg-gradient-to-b from-[#dc2626] to-[#991b1b] text-white shadow-sm hover:brightness-110 active:scale-95 transition"
                aria-label="Search Products"
              >
                <Search className="w-4 h-4 stroke-[2.6]" />
              </button>
            </div>
          </div>

          {/* Right Account & Cart Controls */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onOpenAccount("profile")}
              className="flex items-center gap-2 text-left text-[#072269] hover:text-red-700 transition"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-700">
                <User className="h-4 w-4" />
              </span>
              <div className="leading-tight">
                <div className="text-xs font-black">My Account</div>
                <div className="text-[11px] font-semibold text-slate-500">Orders / Profile</div>
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="flex items-center gap-2.5 text-left text-[#072269] hover:text-emerald-700 transition"
            >
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
                <ShoppingCart className="h-4 w-4" />
                {totalItems > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#dc2626] px-1 text-[9px] font-black text-white shadow">
                    {totalItems}
                  </span>
                )}
              </span>
              <div className="leading-tight">
                <div className="text-xs font-black">Shopping Cart</div>
                <div className="text-[11px] font-bold text-emerald-700">
                  {formatMoney(cartSubtotal, currency)}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Full Red & Green Supermarket Navigation Bar */}
        <nav
          aria-label="Desktop Navigation"
          className="bg-gradient-to-r from-[#991b1b] via-[#dc2626] to-[#16a34a] text-white px-5 shadow-md"
        >
          <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4 py-2 text-xs font-bold">
            <div className="flex items-center gap-5 relative">
              <button
                type="button"
                onClick={() => {
                  onSwitchView("store");
                  onSelectCategory("all");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1.5 hover:text-amber-300 transition"
              >
                <Home className="h-3.5 w-3.5" />
                <span>Home</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onSwitchView("store");
                  onSelectCategory("all");
                  scrollToSection("featuredProducts");
                }}
                className="hover:text-amber-300 transition"
              >
                All Products
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setDeptMenuOpen((p) => !p)}
                  className="inline-flex items-center gap-1.5 hover:text-amber-300 transition"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>Categories</span>
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {deptMenuOpen && (
                  <div
                    onMouseLeave={() => setDeptMenuOpen(false)}
                    className="hp-mirror-bar absolute left-0 top-8 z-50 grid w-72 grid-cols-2 gap-1.5 rounded-2xl border border-amber-300 p-2.5 shadow-2xl"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setDeptMenuOpen(false);
                        onSelectCategory("all");
                      }}
                      className="rounded-xl bg-white px-2.5 py-1.5 text-left text-xs font-black text-red-700 hover:bg-red-600 hover:text-white transition"
                    >
                      All Groceries
                    </button>
                    {categoryList.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setDeptMenuOpen(false);
                          onSelectCategory(cat.id);
                        }}
                        className="rounded-xl bg-white px-2.5 py-1.5 text-left text-xs font-black text-slate-800 hover:bg-emerald-600 hover:text-white transition truncate"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={onOpenDeals}
                className="inline-flex items-center gap-1.5 hover:text-amber-300 transition"
              >
                <Tag className="h-3.5 w-3.5 text-amber-300" />
                <span>Offers</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("footerSection")}
                className="hover:text-amber-300 transition"
              >
                About Us
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("footerSection")}
                className="hover:text-amber-300 transition"
              >
                Contact
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onSwitchView("admin")}
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1 text-[11px] font-black text-[#991b1b] shadow hover:bg-amber-300 transition"
              >
                <Building2 className="h-3.5 w-3.5" />
                Admin Dashboard
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* ==================== MOBILE APP HEADER (< 768px) ==================== */}
      <div className="md:hidden bg-white/[0.97] shadow-md">
        {/* Top Row: Menu + Prominent HP Brand + Order Alerts */}
        <div className="px-3 pt-2 pb-1.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open Navigation Menu"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-slate-50 text-[#072269] active:scale-95 transition"
          >
            <Menu className="h-4.5 w-4.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              onSwitchView("store");
              onSelectCategory("all");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center justify-center gap-2 text-left min-w-0"
          >
            <HpLogoMark className="w-[46px] h-[34px] shrink-0" />
            <div className="min-w-0">
              <div className="text-[17px] min-[390px]:text-[19px] font-black tracking-tight leading-none flex items-center gap-1">
                <span className="text-[#072269]">HAZARA</span>
                <span className="text-[#f59e0b]">PACKAGES</span>
              </div>
              <div className="text-[10.5px] font-bold text-[#1245b8] mt-0.5 truncate">
                {t.brandSub}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenAccount("orders")}
            aria-label="Order Notifications"
            className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-blue-100 bg-slate-50 text-[#072269] active:scale-95 transition"
          >
            <Bell className="h-4.5 w-4.5 fill-[#072269]" />
            {totalItems > 0 && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-amber-400 ring-2 ring-white" />
            )}
          </button>
        </div>

        {/* Crystal Pill Search Bar + Royal Blue Search Button */}
        <div className="px-3 pb-2">
          <div className="flex items-center rounded-full border-2 border-sky-200/90 bg-white pl-3.5 pr-1 py-1 shadow-[0_4px_14px_rgba(18,69,184,0.12)] focus-within:border-[#1245b8] transition">
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search for products, SKU, or ask AI..."
              className="flex-1 min-w-0 bg-transparent pr-2 text-xs font-bold text-[#072269] placeholder:text-slate-400 outline-none"
            />
            <button
              type="button"
              onClick={() =>
                document.getElementById("featuredProducts")?.scrollIntoView({ behavior: "smooth" })
              }
              aria-label="Search Products"
              className="flex h-8 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#2563eb] via-[#1245b8] to-[#072269] text-white shadow-sm active:scale-95 transition"
            >
              <Search className="h-4 w-4 stroke-[2.6]" />
            </button>
          </div>
        </div>

        {/* Cobalt Blue Urdu Awning Ribbon */}
        <div className="bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#072269] text-white py-1 px-3 flex items-center justify-center gap-2.5 text-[11px] font-bold border-t border-white/40">
          <span className="h-[1.5px] w-10 bg-gradient-to-r from-transparent to-amber-300" />
          <span className="tracking-wide text-amber-50">ہزارہ پیکجز • Your Packing Partner</span>
          <span className="h-[1.5px] w-10 bg-gradient-to-l from-transparent to-amber-300" />
        </div>
      </div>
    </header>
  );
});

export default Header;
