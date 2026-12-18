import React from "react";
import { Award, CheckCircle2, Send, X } from "lucide-react";
import { CURRENCIES } from "../i18n/translations";

export default function QuoteModal({
  onClose,
  quoteSubmitted,
  setQuoteSubmitted,
  quoteForm,
  setQuoteForm,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-gradient-to-r from-[#103b7a] to-[#ff6a00] px-5 py-4 text-white">
          <div>
            <h3 className="text-base font-black">B2B Account & Smart Bulk Quote</h3>
            <p className="text-[11px] text-orange-50">
              Loyalty Tier: Gold Wholesale Partner • {Object.keys(CURRENCIES).join("/")}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          {/* Advanced Gold Loyalty Partner Strip */}
          <div className="mb-4 grid grid-cols-3 gap-2 rounded-2xl border border-amber-200 bg-amber-50/70 p-3 text-center">
            <div>
              <div className="flex items-center justify-center gap-1 text-[10px] font-black text-amber-700">
                <Award className="h-3.5 w-3.5" /> LOYALTY
              </div>
              <div className="text-sm font-black text-[#103b7a]">4,250 Pts</div>
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-500">CREDIT LIMIT</div>
              <div className="text-sm font-black text-emerald-700">Rs. 500K</div>
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-500">ACTIVE TIER</div>
              <div className="text-sm font-black text-orange-600">VIP Gold</div>
            </div>
          </div>

          {quoteSubmitted ? (
            <div className="space-y-3 py-4 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
              <h4 className="text-lg font-black text-[#103b7a]">Wholesale RFQ Sent!</h4>
              <p className="text-xs font-medium text-slate-600">
                Reference <span className="font-black text-orange-600">#HP-RFQ-904</span> generated for{" "}
                {quoteForm.company}. Dispatch rate sheet arrives within 15 minutes.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-xl bg-[#103b7a] py-2.5 text-xs font-black text-white"
              >
                Done
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setQuoteSubmitted(true);
              }}
              className="space-y-3"
            >
              <div>
                <label className="text-[11px] font-black text-[#103b7a]">Business / Store Name</label>
                <input
                  type="text"
                  required
                  value={quoteForm.company}
                  onChange={(e) => setQuoteForm((p) => ({ ...p, company: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold outline-none focus:border-orange-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-black text-[#103b7a]">WhatsApp / Phone</label>
                  <input
                    type="tel"
                    required
                    value={quoteForm.contact}
                    onChange={(e) => setQuoteForm((p) => ({ ...p, contact: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-black text-[#103b7a]">Monthly Volume</label>
                  <select
                    value={quoteForm.volume}
                    onChange={(e) => setQuoteForm((p) => ({ ...p, volume: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold outline-none focus:border-orange-500"
                  >
                    <option>10-50 Cartons / Month</option>
                    <option>50-200 Cartons / Month</option>
                    <option>200+ Container / Pallet</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-black text-[#103b7a]">Requested Items & Custom Print</label>
                <textarea
                  rows={3}
                  value={quoteForm.notes}
                  onChange={(e) => setQuoteForm((p) => ({ ...p, notes: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold outline-none focus:border-orange-500"
                />
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff8800] to-[#ea5400] py-3 text-xs font-black text-white shadow-md hover:brightness-105"
              >
                <Send className="h-3.5 w-3.5" /> Request Up To 50% Bulk Quotation
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
