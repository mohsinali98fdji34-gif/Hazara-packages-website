import React, { useState } from "react";
import { Bot, X, Send, Sparkles, Box, Plus } from "lucide-react";
import { PRODUCTS, getTierUnitPrice } from "../data/catalog";
import { formatMoney } from "../i18n/translations";

export default function AIAgentDrawer({ open, onClose, currency, onUpdateQty, onOpen3D }) {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Salam! I am the Hazara Packages AI Shopping & Wholesale Agent. Ask for bulk quotes (e.g., '20 Rice 25kg bags'), packaging recommendations, or budget matches.",
      recs: PRODUCTS.slice(0, 3),
    },
  ]);

  if (!open) return null;

  const handleSend = (textInput) => {
    const q = (textInput ?? query).trim();
    if (!q) return;
    setQuery("");

    const lower = q.toLowerCase();
    const numMatch = lower.match(/\b(\d+)\b/);
    const reqQty = numMatch ? Math.min(200, Math.max(1, Number(numMatch[1]))) : 5;

    // Vector/keyword scoring across catalog tags, category, and names
    const scored = PRODUCTS.map((p) => {
      let score = 0;
      const hay = `${p.name} ${p.subtitle} ${p.category} ${(p.tags || []).join(" ")}`.toLowerCase();
      for (const word of lower.split(/\s+/)) {
        if (word.length > 2 && hay.includes(word)) score += 3;
      }
      if (lower.includes("cheap") || lower.includes("budget") || lower.includes("save")) {
        score += p.discount * 0.2;
      }
      return { p, score };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.p);

    const best = scored[0];
    const tierPrice = getTierUnitPrice(best, reqQty);
    const totalEstimate = tierPrice * reqQty;

    const reply = {
      role: "assistant",
      text: `Smart Wholesale Quote for ${reqQty}x ${best.name}: ${formatMoney(tierPrice, currency)}/unit (${formatMoney(totalEstimate, currency)} total) — stocked at ${best.warehouse}.`,
      recs: scored,
      suggestedQty: reqQty,
    };

    setMessages((prev) => [...prev, { role: "user", text: q }, reply]);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs" onClick={onClose}>
      <aside
        className="w-full max-w-md h-full bg-white shadow-2xl flex flex-col border-l border-orange-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 bg-gradient-to-r from-[#0f2447] to-[#1a3e78] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center shadow">
              <Bot className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-extrabold text-sm">Hazara AI Shopping Agent</h3>
              <p className="text-[11px] text-orange-200">RAG Catalog Search • Smart Bulk Quotations</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
            aria-label="Close AI Agent"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick AI Prompts */}
        <div className="px-4 py-2.5 bg-orange-50/60 border-b border-orange-100 flex gap-2 overflow-x-auto">
          {[
            "20 Rice 25kg bulk quote",
            "Packaging cartons HP",
            "Cold chain thermapole box",
          ].map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => handleSend(chip)}
              className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full bg-white border border-orange-200 text-orange-700 hover:bg-orange-100"
            >
              <Sparkles className="w-3 h-3 inline mr-1" />
              {chip}
            </button>
          ))}
        </div>

        {/* Chat Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/70">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
              <div
                className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed shadow-xs ${
                  m.role === "user"
                    ? "bg-[#0f2447] text-white rounded-br-xs"
                    : "bg-white border border-slate-200 text-slate-800 rounded-bl-xs"
                }`}
              >
                {m.text}
              </div>

              {m.recs && (
                <div className="mt-2 w-full space-y-1.5">
                  {m.recs.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 bg-white border border-orange-100 rounded-xl p-2 shadow-2xs"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-[#0f2447] truncate">{item.name}</div>
                        <div className="text-[11px] text-slate-500">
                          {formatMoney(getTierUnitPrice(item, m.suggestedQty || 1), currency)} • {item.sku}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            onOpen3D(item);
                            onClose();
                          }}
                          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-[#0f2447]"
                          title="3D View"
                        >
                          <Box className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, m.suggestedQty || 1)}
                          className="px-2.5 py-1 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-[11px] font-bold flex items-center gap-0.5"
                        >
                          <Plus className="w-3 h-3" /> Add {m.suggestedQty || 1}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask AI for bulk prices, SKUs, packaging..."
            className="flex-1 bg-slate-100 rounded-full px-4 py-2 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-orange-300"
          />
          <button
            type="submit"
            className="w-9 h-9 rounded-full bg-orange-500 hover:bg-orange-600 text-white flex items-center justify-center shadow"
            aria-label="Send"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </aside>
    </div>
  );
}
