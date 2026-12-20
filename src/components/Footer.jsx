import React, { useState } from "react";
import { ChevronDown, MapPin, Phone, ShieldCheck, Truck, Mail } from "lucide-react";
import { HpLogoMark } from "./ArtworkIcons";

export default function Footer({
  onSelectCategory,
  onOpenDeals,
  onOpenAccount,
  onOpenQuote,
  onSwitchView,
}) {
  const [openAcc, setOpenAcc] = useState("about");

  const columns = [
    {
      id: "departments",
      title: "Departments",
      links: [
        { label: "Grocery & Staples", onClick: () => onSelectCategory("grocery") },
        { label: "Cleaning Items", onClick: () => onSelectCategory("cleaning") },
        { label: "Packaging & Cartons", onClick: () => onSelectCategory("packaging") },
        { label: "Paper & Tissue", onClick: () => onSelectCategory("tissue") },
        { label: "Plastic & Thermapole", onClick: () => onSelectCategory("plastic") },
      ],
    },
    {
      id: "support",
      title: "Customer Support",
      links: [
        { label: "Track My Order", onClick: () => onOpenAccount("orders") },
        { label: "Deals & Bulk Offers", onClick: onOpenDeals },
        { label: "B2B Wholesale RFQ", onClick: onOpenQuote },
        { label: "Saved Addresses & Wishlist", onClick: () => onOpenAccount("wishlist") },
        { label: "Enterprise ERP Portal", onClick: () => onSwitchView("erp") },
      ],
    },
    {
      id: "policies",
      title: "Policies & Company",
      links: [
        { label: "About Hazara Packages", onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
        { label: "Cash on Delivery & Bank Transfer", onClick: () => onOpenAccount("orders") },
        { label: "35-Min Regional Dispatch Policy", onClick: onOpenQuote },
        { label: "Bulk Return & Quality Guarantee", onClick: onOpenQuote },
      ],
    },
  ];

  return (
    <footer id="footerSection" data-hp-reveal className="hp-section-cv mx-auto max-w-6xl px-2.5 pb-10 sm:px-5">
      <div className="hp-mirror-panel overflow-hidden rounded-3xl border-[1.5px] border-white/85 p-4 sm:p-6">
        {/* Desktop Multi-Column Layout */}
        <div className="hidden md:grid md:grid-cols-4 gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <HpLogoMark className="h-10 w-12" />
              <div>
                <div className="text-base font-black text-[#072269] leading-none">HAZARA PACKAGES</div>
                <div className="text-[11px] font-bold text-[#1245b8]">Wholesale &amp; Retail Store</div>
              </div>
            </div>
            <p className="text-xs font-semibold text-slate-700 leading-relaxed">
              Factory-direct packaging cartons, bulk groceries, cleaning supplies, and tissue solutions across Hazara Division.
            </p>
            <div className="mt-3 space-y-1 text-xs font-bold text-[#072269]">
              <div className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-blue-600" /> 0323-1234567
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-blue-600" /> Main Market, Lahore / Hazara Hub
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-blue-600" /> orders@hazarapackages.pk
              </div>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.id}>
              <h4 className="mb-2.5 text-sm font-black text-[#072269]">{col.title}</h4>
              <ul className="space-y-1.5">
                {col.links.map((lk) => (
                  <li key={lk.label}>
                    <button
                      type="button"
                      onClick={lk.onClick}
                      className="text-left text-xs font-bold text-slate-700 hover:text-[#1245b8] transition"
                    >
                      {lk.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile Collapsible Accordion Groups */}
        <div className="md:hidden space-y-2">
          <div className="flex items-center justify-between pb-2 border-b border-blue-200/70">
            <div className="flex items-center gap-2">
              <HpLogoMark className="h-8 w-10" />
              <div>
                <div className="text-xs font-black text-[#072269]">HAZARA PACKAGES</div>
                <div className="text-[10px] font-bold text-[#1245b8]">0323-1234567 • Hazara Hub</div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-2 py-0.5 text-[9.5px] font-black text-white">
              <Truck className="h-3 w-3" /> 35-Min Fleet
            </span>
          </div>

          {columns.map((col) => {
            const isOpen = openAcc === col.id;
            return (
              <div key={col.id} className="rounded-2xl bg-white/80 border border-white/90 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenAcc(isOpen ? "" : col.id)}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-black text-[#072269]"
                >
                  <span>{col.title}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                {isOpen && (
                  <div className="border-t border-blue-100 px-3.5 py-2 space-y-1.5">
                    {col.links.map((lk) => (
                      <button
                        key={lk.label}
                        type="button"
                        onClick={lk.onClick}
                        className="block w-full py-1 text-left text-[11.5px] font-bold text-slate-600 active:text-[#1245b8]"
                      >
                        {lk.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Copyright & Trust Strip */}
        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-blue-200/70 pt-3 text-[11px] font-bold text-slate-600">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            © {new Date().getFullYear()} HAZARA PACKAGES • Wholesale &amp; Retail Store
          </span>
          <span>Cash on Delivery • Bank Transfer • Bulk Invoices</span>
        </div>
      </div>
    </footer>
  );
}
