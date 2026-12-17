import { useState } from "react";
import {
  Activity,
  BarChart3,
  QrCode,
  Download,
  Warehouse,
  Shield,
  TrendingUp,
  AlertTriangle,
  Truck,
  Cpu,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { PRODUCTS, WAREHOUSE_METRICS } from "../data/catalog";
import { formatMoney } from "../i18n/translations";

const MONTHLY_REVENUE = [
  { month: "Jul", b2b: 4.1, b2c: 1.8 },
  { month: "Aug", b2b: 4.8, b2c: 2.1 },
  { month: "Sep", b2b: 5.3, b2c: 2.4 },
  { month: "Oct", b2b: 6.2, b2c: 2.7 },
  { month: "Nov", b2b: 7.4, b2c: 3.1 },
  { month: "Dec", b2b: 8.9, b2c: 3.6 },
];

const SECURITY_STACK = [
  { title: "Zero-Trust API & OAuth 2.0", badge: "Active", desc: "RBAC role isolation for buyers, dispatchers & ERP admins." },
  { title: "Multi-Warehouse ERP + POS", badge: "Synced", desc: "3 regional depots synced with sub-second Redis inventory lock." },
  { title: "AI Demand Forecasting", badge: "96.4% Acc", desc: "Predictive restock triggers before staple stocks hit threshold." },
  { title: "Edge CDN + PWA Offline", badge: "60 FPS WebGL", desc: "Service Worker cache & GPU-accelerated 4D product viewport." },
];

export default function EnterpriseERP({ currency, onOpen3D, onBackToStore }) {
  const [scanInput, setScanInput] = useState("HP-GRC-101");
  const [selectedHub, setSelectedHub] = useState(WAREHOUSE_METRICS[0].name);

  const scannedProduct =
    PRODUCTS.find(
      (p) => p.sku.toLowerCase() === scanInput.trim().toLowerCase() || p.name.toLowerCase().includes(scanInput.trim().toLowerCase())
    ) || PRODUCTS[0];

  const handleExportCSV = () => {
    const header = "SKU,Product,Category,WholesalePricePKR,StockUnits,Warehouse\n";
    const rows = PRODUCTS.map(
      (p) => `${p.sku},"${p.name}",${p.category},${p.price},${p.stock},"${p.warehouse}"`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "hazara-packages-erp-inventory.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-3 py-6 sm:px-5">
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#103b7a] via-[#174d9d] to-[#ff6a00] p-6 text-white shadow-xl">
        <div>
          <div className="mb-1 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-black uppercase tracking-wider">
            <Cpu className="h-3.5 w-3.5 text-amber-300" /> Enterprise ERP & BI Control Tower
          </div>
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            HAZARA PACKAGES — Supply Chain & AI Analytics
          </h2>
          <p className="mt-1 text-xs font-medium text-blue-100 sm:text-sm">
            Real-time Multi-Warehouse WMS, Barcode/QR Verification, Predictive Restocking & Sales Forecasting
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCSV}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-black text-[#103b7a] shadow-md hover:bg-orange-50"
          >
            <Download className="h-4 w-4 text-orange-600" /> Export ERP CSV
          </button>
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-black text-white hover:bg-white/20"
          >
            <ArrowLeft className="h-4 w-4" /> Storefront
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total Catalog SKUs", value: "854", sub: "+38 this month", icon: Activity, tone: "text-blue-600 bg-blue-50" },
          { label: "Monthly B2B Volume", value: formatMoney(12500000, currency), sub: "+24.8% YoY", icon: TrendingUp, tone: "text-emerald-600 bg-emerald-50" },
          { label: "Active Fleet Trucks", value: "14 / 16", sub: "98.6% On-Time", icon: Truck, tone: "text-orange-600 bg-orange-50" },
          { label: "Predictive Restocks", value: "3 Alerts", sub: "AI Demand Trigger", icon: AlertTriangle, tone: "text-amber-600 bg-amber-50" },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">{kpi.label}</span>
                <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${kpi.tone}`}>
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className="mt-2 text-lg font-black text-[#103b7a] sm:text-xl">{kpi.value}</div>
              <div className="mt-0.5 text-[11px] font-bold text-emerald-600">{kpi.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Main Analytics + Barcode Scanner */}
      <div className="grid gap-5 lg:grid-cols-3">
        {/* SVG Revenue Forecast Chart */}
        <div className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="flex items-center gap-2 text-base font-black text-[#103b7a]">
                <BarChart3 className="h-5 w-5 text-orange-600" /> B2B Wholesale vs B2C Retail Forecasting (PKR Millions)
              </h3>
              <p className="text-xs font-medium text-slate-500">6-month realized volume + AI demand trajectory</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="flex items-center gap-1 text-[#103b7a]">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#103b7a]" /> B2B Wholesale
              </span>
              <span className="flex items-center gap-1 text-orange-600">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#ff6a00]" /> B2C Retail
              </span>
            </div>
          </div>

          <div className="grid grid-cols-6 items-end gap-3 rounded-2xl bg-slate-50/80 px-4 pb-4 pt-8" style={{ height: "230px" }}>
            {MONTHLY_REVENUE.map((row) => (
              <div key={row.month} className="flex h-full flex-col items-center justify-end gap-1.5">
                <div className="flex w-full items-end justify-center gap-1.5" style={{ height: "155px" }}>
                  <div
                    className="w-4 rounded-t-lg bg-gradient-to-t from-[#103b7a] to-[#2c6ed5] transition-all sm:w-6"
                    style={{ height: `${(row.b2b / 10) * 100}%` }}
                    title={`B2B: ${row.b2b}M PKR`}
                  />
                  <div
                    className="w-4 rounded-t-lg bg-gradient-to-t from-[#ea5400] to-[#ffa126] transition-all sm:w-6"
                    style={{ height: `${(row.b2c / 10) * 100}%` }}
                    title={`B2C: ${row.b2c}M PKR`}
                  />
                </div>
                <span className="text-xs font-black text-slate-700">{row.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Barcode / QR Inventory Lookup */}
        <div className="flex flex-col justify-between rounded-3xl border border-orange-100 bg-white p-5 shadow-sm">
          <div>
            <h3 className="flex items-center gap-2 text-base font-black text-[#103b7a]">
              <QrCode className="h-5 w-5 text-orange-600" /> QR & Barcode SKU Verifier
            </h3>
            <p className="mt-1 text-xs font-medium text-slate-500">
              Enter SKU (e.g. HP-GRC-101, HP-PKG-204) to inspect warehouse bin & 3D model.
            </p>

            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={scanInput}
                onChange={(e) => setScanInput(e.target.value)}
                placeholder="Scan or type SKU..."
                className="flex-1 rounded-xl border border-orange-200 px-3 py-2 text-xs font-bold uppercase text-[#103b7a] outline-none focus:border-orange-500"
              />
            </div>

            <div className="mt-2 flex flex-wrap gap-1.5">
              {["HP-GRC-101", "HP-PKG-204", "HP-CLN-301", "HP-PLS-401"].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setScanInput(code)}
                  className={`rounded-lg px-2 py-1 text-[10px] font-black ${
                    scanInput.toUpperCase() === code
                      ? "bg-[#103b7a] text-white"
                      : "bg-orange-50 text-orange-700 hover:bg-orange-100"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black text-[#103b7a]">{scannedProduct.sku}</span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-black text-emerald-700">
                Stock: {scannedProduct.stock} units
              </span>
            </div>
            <div className="mt-1 text-sm font-black text-slate-900">{scannedProduct.name}</div>
            <div className="mt-0.5 text-[11px] font-semibold text-slate-600">Depot: {scannedProduct.warehouse}</div>
            <button
              type="button"
              onClick={() => onOpen3D(scannedProduct)}
              className="mt-3 w-full rounded-xl bg-gradient-to-r from-[#ff8800] to-[#ea5400] py-2 text-xs font-black text-white shadow-sm hover:brightness-105"
            >
              Launch 3D Packaging Twin →
            </button>
          </div>
        </div>
      </div>

      {/* Multi-Warehouse & Security Architecture Grid */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm">
          <h3 className="mb-3 flex items-center gap-2 text-base font-black text-[#103b7a]">
            <Warehouse className="h-5 w-5 text-orange-600" /> Multi-Warehouse Live Telemetry
          </h3>
          <div className="space-y-3">
            {WAREHOUSE_METRICS.map((w) => (
              <button
                key={w.name}
                type="button"
                onClick={() => setSelectedHub(w.name)}
                className={`w-full rounded-2xl border p-3.5 text-left transition-all ${
                  selectedHub === w.name
                    ? "border-orange-400 bg-orange-50/70 shadow-sm"
                    : "border-slate-200 hover:border-orange-200"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-black text-[#103b7a]">
                  <span>{w.name}</span>
                  <span className="text-orange-600">{w.utilization}% Capacity</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#103b7a] to-[#ff6a00]"
                    style={{ width: `${w.utilization}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-[11px] font-semibold text-slate-500">
                  <span>{w.activeSkus} Active SKUs • {w.fleetActive} Trucks</span>
                  <span className={w.status === "Restock Alert" ? "font-bold text-amber-600" : "font-bold text-emerald-600"}>
                    {w.status}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm">
          <h3 className="mb-3 flex items-center gap-2 text-base font-black text-[#103b7a]">
            <Shield className="h-5 w-5 text-emerald-600" /> Enterprise Cloud, AI & Security Stack
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {SECURITY_STACK.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-black text-[#103b7a]">
                    {item.badge}
                  </span>
                </div>
                <h4 className="mt-2 text-xs font-black text-[#103b7a]">{item.title}</h4>
                <p className="mt-1 text-[11px] font-medium leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
