import React from "react";
import {
  X,
  MapPin,
  Tag,
  PackageCheck,
  User,
  Headphones,
  Building2,
  Globe,
  ChevronRight,
} from "lucide-react";
import { CATEGORIES } from "../data/catalog";
import { HpLogoMark } from "./ArtworkIcons";

export default function MobileMenuDrawer({
  open,
  onClose,
  lang,
  onToggleLang,
  currency,
  onChangeCurrency,
  deliveryCity,
  onChangeCity,
  onSelectCategory,
  onOpenDeals,
  onOpenAccount,
  onOpenAI,
  onSwitchView,
}) {
  if (!open) return null;

  const cities = ["Haripur", "Abbottabad", "Mansehra", "Islamabad", "Lahore"];

  return (
    <div
      className="fixed inset-0 z-50 flex bg-slate-950/60 backdrop-blur-xs md:hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="hp-mirror-bar flex h-full w-[84%] max-w-xs flex-col overflow-hidden border-r border-white/85">
        {/* Drawer Header */}
        <div className="flex items-center justify-between bg-gradient-to-r from-[#072269] via-[#1245b8] to-[#1d4ed8] px-4 py-3.5 text-white">
          <div className="flex items-center gap-2">
            <HpLogoMark className="h-9 w-11" />
            <div>
              <div className="text-sm font-black tracking-tight">HAZARA PACKAGES</div>
              <div className="text-[10px] font-bold text-amber-200">Mobile Menu • All Pages</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Menu"
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
          {/* Delivery Hub Selector */}
          <div className="hp-mirror-glass rounded-2xl p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-black text-[#072269] mb-1.5">
              <MapPin className="h-3.5 w-3.5 text-blue-600" />
              Delivery Location
            </div>
            <div className="flex flex-wrap gap-1.5">
              {cities.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => onChangeCity(c)}
                  className={`rounded-full px-2.5 py-1 text-[10.5px] font-black transition ${
                    deliveryCity === c
                      ? "bg-[#1245b8] text-white shadow-xs"
                      : "bg-white/80 text-[#072269] border border-blue-200"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Account / Deals / Tracking Routes */}
          <div className="space-y-1.5">
            {[
              { label: "Deals & Wholesale Offers", icon: Tag, onPress: onOpenDeals },
              { label: "My Account & Order Tracking", icon: PackageCheck, onPress: () => onOpenAccount("orders") },
              { label: "Sign In / Saved Addresses", icon: User, onPress: () => onOpenAccount("profile") },
              { label: "AI Shopping & Voice Support", icon: Headphones, onPress: onOpenAI },
              { label: "Enterprise B2B ERP Portal", icon: Building2, onPress: () => onSwitchView("erp") },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    onClose();
                    item.onPress();
                  }}
                  className="hp-mirror-btn flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-xs font-black text-[#072269]"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-[#1245b8]" />
                    {item.label}
                  </span>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </button>
              );
            })}
          </div>

          {/* Departments */}
          <div>
            <p className="mb-2 px-1 text-[10.5px] font-black uppercase tracking-wider text-[#072269]/80">
              Shop By Department
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectCategory("all");
                }}
                className="hp-mirror-btn rounded-xl px-2.5 py-2 text-left text-[11px] font-black text-[#072269]"
              >
                All Products
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectCategory(cat.id);
                  }}
                  className="hp-mirror-btn rounded-xl px-2.5 py-2 text-left text-[11px] font-black text-[#072269] truncate"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Language & Currency */}
          <div className="hp-mirror-glass flex items-center justify-between gap-2 rounded-2xl p-3">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#072269] px-3 py-1.5 text-[11px] font-black text-white"
            >
              <Globe className="h-3.5 w-3.5" />
              {lang === "en" ? "EN / اردو" : "اردو / EN"}
            </button>
            <select
              value={currency}
              onChange={(e) => onChangeCurrency(e.target.value)}
              aria-label="Currency"
              className="rounded-xl border border-blue-200 bg-white px-2.5 py-1.5 text-[11px] font-black text-[#072269] outline-none"
            >
              <option value="PKR">PKR (Rs.)</option>
              <option value="USD">USD ($)</option>
              <option value="AED">AED</option>
            </select>
          </div>
        </div>
      </aside>
    </div>
  );
}
