import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, ArrowRight, Sparkles } from "lucide-react";

const T_END = 10;
const IMG_AR = 16 / 9;

// Keyframes [t, opacity, scale, panX, panY]
const LAYER_KEYS = {
  1: [
    [1.1, 0, 1.18, 0, 0.08],
    [1.8, 1, 1.06, 0, 0],
    [3.1, 1, 1.24, -0.02, -0.04],
    [3.7, 0, 1.38, -0.03, -0.08],
  ],
  2: [
    [3.2, 0, 1.04, 0.02, 0],
    [3.8, 1, 1.02, 0, 0],
    [5.3, 1, 1.16, 0, -0.02],
    [5.9, 0, 1.32, 0.02, 0.06],
  ],
  3: [
    [5.35, 0, 1.22, -0.02, -0.06],
    [6.0, 1, 1.08, 0, 0],
    [7.2, 1, 1.18, 0.02, 0.02],
    [7.75, 0, 1.34, 0.03, 0.08],
  ],
  4: [
    [7.2, 0, 1.12, 0, 0.04],
    [7.8, 1, 1.04, 0, 0],
    [8.75, 1, 1.14, -0.02, -0.02],
    [9.15, 0, 1.26, 0, -0.04],
  ],
  5: [
    [8.65, 0, 1.14, 0, 0],
    [9.15, 1, 1.05, 0, 0],
    [10, 1, 1.0, 0, 0],
  ],
};

const SCENES = [
  {
    k: 1,
    img: "/assets/hd/storefront-shop.jpg",
    alt: "HAZARA PACKAGES Main Wholesale & Retail Storefront",
  },
  {
    k: 2,
    img: "/assets/hero-ads/banner-grocery.jpg",
    alt: "Bulk Grocery, Flour, Sugar & Cooking Oil Wholesale",
  },
  {
    k: 3,
    img: "/assets/hd/cat-packaging.jpg",
    alt: "Master Corrugated Cartons & Commercial Packaging",
  },
  {
    k: 4,
    img: "/assets/hero-ads/banner-wholesale.jpg",
    alt: "Cleaning, Tissue, Paper & Polythene Wholesale Hub",
  },
  {
    k: 5,
    img: "/assets/hd/storefront-shop.jpg",
    alt: "HAZARA PACKAGES Regional Dispatch Hub",
  },
];

const SCENE_TAGS = [
  { k: 1, u: 0.28, v: 0.44, inT: 1.85, outT: 3.15, label: "MAIN STOREFRONT • LAHORE & HAZARA", cat: "all" },
  { k: 1, u: 0.58, v: 0.64, inT: 2.05, outT: 3.25, label: "35-MIN REGIONAL DISPATCH", cat: "all" },
  { k: 2, u: 0.26, v: 0.62, inT: 3.85, outT: 5.35, label: "561+ GROCERY ESSENTIALS", cat: "grocery" },
  { k: 2, u: 0.6, v: 0.36, inT: 4.05, outT: 5.4, label: "EXPORT SACKS & BULK OIL", cat: "grocery" },
  { k: 3, u: 0.34, v: 0.48, inT: 6.05, outT: 7.25, label: "106+ MASTER CARTONS", cat: "packaging" },
  { k: 3, u: 0.6, v: 0.56, inT: 6.2, outT: 7.3, label: "FACTORY DIRECT PACKAGING", cat: "packaging" },
  { k: 4, u: 0.3, v: 0.46, inT: 7.85, outT: 8.75, label: "CLEANING & TISSUE RANGE", cat: "cleaning" },
  { k: 4, u: 0.58, v: 0.62, inT: 7.95, outT: 8.8, label: "360° 3D TIER PRICING", cat: "tissue" },
];

const CHAPTER_T = [0, 2.2, 4.3, 6.4, 8.1, 9.5];

function ease(x) {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function sampleKeys(keys, t) {
  if (t <= keys[0][0]) {
    return keys[0].slice(1).map((v, i) => (i === 0 ? (keys[0][0] === 0 ? v : 0) : v));
  }
  const last = keys[keys.length - 1];
  if (t >= last[0]) {
    return last.slice(1).map((v, i) => (i === 0 ? (last[0] >= T_END ? v : 0) : v));
  }
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (t >= a[0] && t <= b[0]) {
      const e = ease((t - a[0]) / (b[0] - a[0]));
      return a.slice(1).map((v, j) => v + (b[j + 1] - v) * e);
    }
  }
  return [0, 1, 0, 0];
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

function stageIndexAt(t) {
  if (t < 1.55) return 0;
  if (t < 3.55) return 1;
  if (t < 5.7) return 2;
  if (t < 7.55) return 3;
  if (t < 8.95) return 4;
  return 5;
}

const STAGE_META = [
  { rail: "5D SHOWCASE", stat: "850+", statSub: "TOTAL SKUs", floor: "GROUND HUB", info: "SCROLL TO TOUR STORE", idx: "01" },
  { rail: "STOREFRONT", stat: "35 MIN", statSub: "FLEET DISPATCH", floor: "ARRIVAL", info: "WHOLESALE & RETAIL", idx: "02" },
  { rail: "GROCERY", stat: "561+", statSub: "ESSENTIAL SKUs", floor: "LEVEL", info: "RICE • FLOUR • OIL", idx: "03" },
  { rail: "PACKAGING", stat: "106+", statSub: "CARTON LINES", floor: "LEVEL", info: "DIRECT FACTORY RATES", idx: "04" },
  { rail: "COMMERCIAL", stat: "180+", statSub: "CLEAN & TISSUE", floor: "LEVEL", info: "BULK TIER DISCOUNTS", idx: "05" },
  { rail: "CATALOG", stat: "LIVE", statSub: "ORDER READY", floor: "SUMMIT", info: "CASH ON DELIVERY & ERP", idx: "06" },
];

export default function DesktopCinematicStage({
  reducedMotion,
  onSelectCategory,
  onOpenQuote,
  onExploreCatalog,
  children,
}) {
  const scrollerRef = useRef(null);
  const heroWrapRef = useRef(null);
  const layerRefs = useRef({});
  const tagRefs = useRef([]);
  const traceRef = useRef(null);
  const scrubRef = useRef(null);
  const nowRef = useRef(null);
  const dashRefs = useRef([]);
  const finRef = useRef(null);

  const [stageIdx, setStageIdx] = useState(0);
  const [headerH, setHeaderH] = useState(182);

  useEffect(() => {
    const syncHeader = () => {
      const h = document.querySelector("header")?.getBoundingClientRect().height;
      if (h && h > 80) setHeaderH(Math.round(h));
    };
    syncHeader();
    window.addEventListener("resize", syncHeader, { passive: true });
    return () => window.removeEventListener("resize", syncHeader);
  }, []);

  const jumpToChapter = (idx) => {
    const el = scrollerRef.current;
    if (!el) return;
    const top = el.offsetTop;
    const span = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetScroll = top + (CHAPTER_T[idx] / T_END) * span;
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const desktopMq = window.matchMedia("(min-width: 768px)");
    if (!desktopMq.matches) return;

    let target = 0;
    let cur = 0;
    let rafId = 0;
    let lastUiIdx = -1;
    let running = true;

    const getRange = () => {
      const el = scrollerRef.current;
      if (!el) return { top: 0, span: 1 };
      return {
        top: el.offsetTop,
        span: Math.max(1, el.offsetHeight - window.innerHeight),
      };
    };

    const readTarget = () => {
      const { top, span } = getRange();
      const raw = ((window.scrollY || 0) - top) / span;
      target = Math.min(T_END, Math.max(0, raw * T_END));
      if (!rafId && running) rafId = window.requestAnimationFrame(tick);
    };

    const renderAt = (t) => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const stateMap = {};

      // Scene 0: Heavy Beveled Glass Hero Box fade/blur/zoom out as scroll starts
      if (heroWrapRef.current) {
        const hk = Math.min(1, Math.max(0, (t - 0.55) / 1.05));
        heroWrapRef.current.style.opacity = (1 - hk).toFixed(3);
        heroWrapRef.current.style.filter = hk > 0.02 ? `blur(${(8 * hk).toFixed(2)}px)` : "none";
        heroWrapRef.current.style.transform = `translate3d(0, ${(-38 * hk).toFixed(1)}px, 0) scale(${(1 + hk * 0.05).toFixed(4)})`;
        heroWrapRef.current.style.pointerEvents = hk > 0.45 ? "none" : "auto";
      }

      // Background zooming scenes (1..5)
      SCENES.forEach(({ k }) => {
        const node = layerRefs.current[k];
        if (!node) return;
        const [o, sc, px, py] = sampleKeys(LAYER_KEYS[k], t);
        stateMap[k] = { o, sc, px, py };
        node.style.opacity = o.toFixed(3);
        node.style.transform = `translate3d(${(px * W).toFixed(1)}px, ${(py * H).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
        node.style.visibility = o > 0.005 ? "visible" : "hidden";
      });

      // Pinned scene tags tracking zoomed scene coordinates
      let iw;
      let ih;
      if (W / H > IMG_AR) {
        iw = W;
        ih = W / IMG_AR;
      } else {
        ih = H;
        iw = H * IMG_AR;
      }

      SCENE_TAGS.forEach((cfg, idx) => {
        const el = tagRefs.current[idx];
        const s = stateMap[cfg.k];
        if (!el || !s) return;
        const x0 = (W - iw) / 2 + cfg.u * iw;
        const y0 = (H - ih) / 2 + cfg.v * ih;
        const sx = W / 2 + (x0 - W / 2) * s.sc + s.px * W;
        const sy = H / 2 + (y0 - H / 2) * s.sc + s.py * H;
        const clampedX = Math.min(W - 230, Math.max(150, sx));
        el.style.left = `${clampedX.toFixed(1)}px`;
        el.style.top = `${Math.min(H - 130, Math.max(120, sy)).toFixed(1)}px`;
        const show = t >= cfg.inT && t <= cfg.outT && s.o > 0.45;
        el.classList.toggle("hp-dc-show", show);
      });

      // Progress dashes
      const sIdx = stageIndexAt(t);
      if (sIdx !== lastUiIdx) {
        lastUiIdx = sIdx;
        setStageIdx(sIdx);
      }
      dashRefs.current.forEach((d, idx) => {
        if (d) d.classList.toggle("hp-dc-dash-on", idx === sIdx);
      });

      // Dispatch timeline scrubber
      const f = Math.min(1, Math.max(0, (t - 1.4) / 8.2));
      if (scrubRef.current) scrubRef.current.style.left = `${(f * 100).toFixed(2)}%`;
      if (nowRef.current) {
        nowRef.current.style.left = `${(f * 100).toFixed(2)}%`;
        const mins = 9 * 60 + Math.round(f * 720);
        const label =
          t < 3.6 ? "MORNING ARRIVAL" : t < 6.4 ? "WHOLESALE PICKING" : t < 8.8 ? "FLEET LOADING" : "DISPATCH ACTIVE";
        nowRef.current.textContent = `${Math.floor(mins / 60)}:${pad2(mins % 60)} • ${label}`;
      }

      // Finale blur-to-sharp reveal + rising light trace
      if (finRef.current) {
        finRef.current.classList.toggle("hp-dc-fin-on", t >= 8.3);
      }
      if (traceRef.current) {
        const tk = Math.min(1, Math.max(0, (t - 8.4) / 1.1));
        traceRef.current.style.transform = `scaleY(${ease(tk).toFixed(4)})`;
        traceRef.current.style.opacity = tk > 0 ? Math.min(1, tk * 2.4).toFixed(3) : "0";
      }
    };

    const tick = () => {
      rafId = 0;
      const factor = reducedMotion ? 1 : 0.09;
      cur += (target - cur) * factor;
      if (Math.abs(target - cur) < 0.0008) cur = target;
      renderAt(cur);

      // Keep running only while still interpolating or near/inside the tour
      const el = scrollerRef.current;
      const pastTour = el ? (window.scrollY || 0) > el.offsetTop + el.offsetHeight + 120 : false;
      if (!pastTour && (Math.abs(target - cur) >= 0.0008)) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    readTarget();
    renderAt(cur);

    window.addEventListener("scroll", readTarget, { passive: true });
    window.addEventListener("resize", readTarget, { passive: true });

    return () => {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", readTarget);
      window.removeEventListener("resize", readTarget);
    };
  }, [reducedMotion]);

  const meta = STAGE_META[stageIdx] || STAGE_META[0];

  return (
    <div ref={scrollerRef} id="hp-desktop-tour" className="hidden md:block relative h-[350vh]">
      <div
        className="sticky pb-16 pt-2 overflow-hidden"
        style={{ top: `${headerH}px`, height: `calc(100vh - ${headerH}px)` }}
      >
        {/* Background Damped Zoom & Crossfade Visual Stage (Scenes 1..5) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {SCENES.map((sc) => (
            <div
              key={sc.k}
              ref={(el) => {
                layerRefs.current[sc.k] = el;
              }}
              className="hp-dc-layer"
            >
              <img
                src={sc.img}
                alt={sc.alt}
                loading={sc.k <= 2 ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-full object-cover object-center select-none"
              />
            </div>
          ))}
          <div className="hp-dc-shade" />
          <div ref={traceRef} className="hp-dc-trace" />
        </div>

        {/* Scene 0: Existing Heavy Crystal Glass Hero Box */}
        <div
          ref={heroWrapRef}
          className="relative z-20 mx-auto flex h-full w-full max-w-[1160px] items-center justify-center pl-6 pr-36"
        >
          <div className="w-full">{children}</div>
        </div>

        {/* Pinned Frosted Glass Scene Callout Tags */}
        <div className="pointer-events-none absolute inset-0 z-25">
          {SCENE_TAGS.map((tg, idx) => (
            <button
              key={`${tg.k}-${tg.label}`}
              type="button"
              ref={(el) => {
                tagRefs.current[idx] = el;
              }}
              onClick={() => onSelectCategory(tg.cat)}
              className="hp-dc-tag pointer-events-auto"
            >
              <span className="hp-dc-tag-pill">{tg.label}</span>
              <i className="hp-dc-tag-line" />
              <b className="hp-dc-tag-dot" />
            </button>
          ))}
        </div>

        {/* Right-Side Vertical Level & Stat Rail (Responsive height between Header and Bottom Controls) */}
        <aside className="pointer-events-none absolute right-7 top-4 bottom-[78px] z-30 w-0">
          <div className="absolute left-0 top-0 -translate-x-1/2 text-sm font-black tracking-wider text-white drop-shadow">
            {meta.idx}
          </div>
          <div className="absolute left-0 top-7 bottom-0 w-[1.5px] bg-white/75 shadow-[0_0_8px_rgba(56,189,248,0.65)]" />
          <div className="absolute left-0 top-[28%] -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap rounded-full bg-[#072269]/85 px-2.5 py-0.5 text-[10px] font-black tracking-[0.22em] text-cyan-200 border border-white/35">
            HAZARA HUB
          </div>
          <div className="absolute left-0 top-[56%] h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_0_5px_rgba(56,189,248,0.45),0_0_18px_rgba(255,255,255,0.95)]" />
          <div className="absolute right-5 top-[56%] -translate-y-1/2 text-right whitespace-nowrap">
            <div className="text-xs font-black tracking-[0.18em] text-white drop-shadow">
              {meta.rail}
            </div>
          </div>
          <div className="absolute right-5 top-[72%] text-right whitespace-nowrap">
            <div className="text-lg font-black text-amber-300 drop-shadow leading-none">
              {meta.stat}
            </div>
            <div className="mt-1 text-[9px] font-extrabold tracking-[0.2em] text-cyan-100">
              {meta.statSub}
            </div>
          </div>
        </aside>

        {/* Bottom-Left Rolling Stage Counter */}
        <div className="pointer-events-none absolute bottom-5 left-7 z-30 leading-none text-white">
          <div className="text-[10.5px] font-black tracking-[0.22em] text-cyan-200">
            {meta.info}
          </div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xl font-light tracking-[0.08em] text-white drop-shadow">
              {meta.floor}
            </span>
            <span className="text-2xl font-black text-amber-300 drop-shadow">
              {pad2(stageIdx + 1)}
            </span>
          </div>
        </div>

        {/* Bottom Center Interactive Chapter Dashes & Timeline Scrubber (visible during tour scroll) */}
        <div
          className={`absolute bottom-5 left-1/2 z-30 -translate-x-1/2 flex flex-col items-center gap-2.5 w-[380px] transition-opacity duration-300 ${
            stageIdx === 0 ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="relative h-7 w-full">
            <div className="absolute left-0 right-0 top-2.5 h-[1px] bg-white/55" />
            {["09:00", "13:00", "17:00", "21:00"].map((tm, i) => (
              <div
                key={tm}
                style={{ left: `${(i / 3) * 100}%` }}
                className="absolute top-1.5 -translate-x-1/2 flex flex-col items-center"
              >
                <span className="h-2 w-[1px] bg-white/75" />
                <span className="mt-1 text-[9.5px] font-bold tracking-wider text-white/80">
                  {tm}
                </span>
              </div>
            ))}
            <div
              ref={scrubRef}
              className="absolute top-2.5 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.95)]"
            />
            <div
              ref={nowRef}
              className="absolute bottom-5 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#072269]/80 px-2.5 py-0.5 text-[9.5px] font-black tracking-[0.14em] text-white border border-white/25"
            >
              09:00 • MORNING ARRIVAL
            </div>
          </div>

          <div className="flex items-center gap-2">
            {STAGE_META.map((st, idx) => (
              <button
                key={st.idx}
                type="button"
                ref={(el) => {
                  dashRefs.current[idx] = el;
                }}
                onClick={() => jumpToChapter(idx)}
                aria-label={`Jump to ${st.rail}`}
                className="hp-dc-dash"
              />
            ))}
          </div>
        </div>

        {/* Scene 5 Finale Glass Overlay */}
        <div ref={finRef} className="hp-dc-fin pointer-events-none absolute inset-0 z-30">
          <div className="absolute left-12 top-8 max-w-lg rounded-3xl border border-white/60 bg-[#072269]/65 p-7 backdrop-blur-md shadow-2xl">
            <div className="hp-dc-fx inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-black tracking-[0.2em] text-[#072269]">
              <Sparkles className="h-3 w-3" /> SUMMIT WHOLESALE HUB
            </div>
            <h2 className="hp-dc-fx mt-3 text-4xl font-black leading-[1.03] text-white drop-shadow">
              FACTORY RATES.
              <br />
              <span className="text-amber-300">CRYSTAL CLARITY.</span>
            </h2>
            <p className="hp-dc-fx mt-3 text-sm font-semibold text-sky-100 leading-relaxed">
              850+ wholesale &amp; retail products across Grocery, Packaging, Cleaning, Paper &amp; Tissue — ready for 35-minute Hazara dispatch.
            </p>
            <div className="hp-dc-fx mt-5 flex items-center gap-3 pointer-events-auto">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#38bdf8] via-[#2563eb] to-[#072269] border border-white/80 px-5 py-2.5 text-xs font-black tracking-wider text-white shadow-lg hover:scale-105 transition"
              >
                EXPLORE CATALOG <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onOpenQuote}
                className="rounded-full border border-amber-300/90 bg-white/15 px-4 py-2.5 text-xs font-black tracking-wider text-amber-200 hover:bg-amber-400 hover:text-[#072269] transition"
              >
                BULK B2B QUOTE
              </button>
            </div>
          </div>
        </div>

        {/* Always-Visible Skip/Explore Catalog Glass Pill Left of AI Concierge */}
        <button
          type="button"
          onClick={onExploreCatalog}
          className="hp-mirror-btn absolute bottom-5 right-[212px] z-35 inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-black text-[#072269] shadow-xl hover:scale-105 active:scale-95 transition"
        >
          <span>Shop Catalog</span>
          <ChevronDown className="h-4 w-4 text-[#1245b8]" />
        </button>
      </div>
    </div>
  );
}
