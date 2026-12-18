import React, { memo } from "react";
import { Search, Globe } from "lucide-react";
import { HpLogoMark } from "./ArtworkIcons";

const Header = memo(function Header({
  t,
  lang,
  onToggleLang,
  currency,
  onChangeCurrency,
  search,
  onSearchChange,
  onSwitchView,
  onSelectCategory,
}) {

  return (
    <header className="sticky top-0 z-40 hp-mirror-bar border-b-2 border-white/80">
      {/* Slim Enterprise Top Bar (Desktop) */}
      <div className="hidden md:block bg-[#0f2447]/88 text-white text-xs py-1.5 px-4 border-b border-white/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 flex-wrap">
          <span className="font-medium text-orange-200">
            🚚 Bulk &amp; Retail Supply • Multi-Warehouse Live Dispatch • 4D Configurator Ready
          </span>
          <div className="flex items-center gap-3">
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

      {/* Main Sticky Brand + Search Bar */}
      <div className="max-w-7xl mx-auto px-2 sm:px-5 py-2.5 sm:py-3 flex items-center justify-center md:justify-between gap-1.5 sm:gap-3">
        <button
          type="button"
          onClick={() => {
            onSwitchView("store");
            onSelectCategory("all");
          }}
          className="flex items-center gap-1.5 sm:gap-3 text-left shrink-0 group relative"
        >
          {/* Soft Ambient Royal-Blue & Champagne Halo Behind Logo */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-2 top-1/2 -translate-y-1/2 h-14 w-20 sm:h-16 sm:w-28 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(147,197,253,0.22) 0%, rgba(186,230,253,0.12) 55%, transparent 100%)" }}
          />

          <div className="relative shrink-0">
            <HpLogoMark className="hp-logo-3d w-[58px] h-[42px] min-[390px]:w-[68px] min-[390px]:h-[48px] sm:w-24 sm:h-16 transition-transform group-hover:scale-110" />
          </div>

          <div className="relative min-w-0">
            <div className="text-[19px] min-[390px]:text-[21px] sm:text-[34px] font-black tracking-tight leading-none flex items-center gap-1.5">
              <span className="hp-text-light-navy">HAZARA</span>
              <span className="hp-text-light-orange">PACKAGES</span>
            </div>

            <div className="hp-subline-light text-[11.5px] min-[390px]:text-[12.5px] sm:text-base font-black tracking-tight mt-0.5">
              {t.brandSub}
            </div>
          </div>
        </button>

        {/* Desktop 4D Electric-Lit Search Bar */}
        <div className="hidden md:block flex-1 max-w-xl">
          <div className="hp-search-4d">
            <div className="flex items-center bg-white/85 rounded-full pl-4 pr-1.5 py-1.5 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.95)]">
              <input
                type="search"
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="flex-1 bg-transparent pr-2 text-[15px] font-bold outline-none text-[#072269] placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => document.getElementById("featuredProducts")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-sheen px-6 py-2.5 rounded-full border border-amber-300/90 bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] text-white text-sm font-black flex items-center justify-center gap-1.5 shadow-[0_5px_18px_rgba(18,69,184,0.45)] hover:brightness-110 active:scale-95 transition"
                aria-label="Search Products"
              >
                <Search className="w-4 h-4 stroke-[2.6]" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile 4D Electric-Lit Search Bar */}
      <div className="md:hidden px-3 pb-3">
        <div className="hp-search-4d">
          <div className="flex items-center bg-white/85 rounded-full pl-4 pr-1 py-1.5 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.95)]">
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="flex-1 min-w-0 bg-transparent pr-2 text-[15px] font-bold text-[#072269] placeholder:text-slate-400 outline-none"
            />
            <button
              type="button"
              onClick={() => document.getElementById("featuredProducts")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-sheen px-5 py-2.5 rounded-full border border-amber-300/90 bg-gradient-to-b from-[#3b82f6] via-[#1245b8] to-[#072269] text-white flex items-center justify-center shadow-[0_5px_16px_rgba(18,69,184,0.48)] active:scale-95 transition"
              aria-label="Search"
            >
              <Search className="w-5 h-5 stroke-[2.6]" />
            </button>
          </div>
        </div>
      </div>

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
