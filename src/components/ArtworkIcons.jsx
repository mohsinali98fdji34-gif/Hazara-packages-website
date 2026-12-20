import React, { useId } from "react";

export function HpLogoMark({ className = "w-20 h-14" }) {
  const uid = useId().replace(/:/g, "");
  const blueId = `hpShopBlue-${uid}`;
  const goldId = `hpShopGold-${uid}`;
  const sweepId = `hpSweepLight-${uid}`;

  return (
    <svg viewBox="0 0 120 82" className={`${className} drop-shadow-[0_4px_12px_rgba(18,69,184,0.4)]`} aria-hidden="true">
      <defs>
        <linearGradient id={blueId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="50%" stopColor="#1245b8" />
          <stop offset="100%" stopColor="#072269" />
        </linearGradient>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id={sweepId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="45%" stopColor="rgba(186,230,253,0.75)" />
          <stop offset="55%" stopColor="rgba(255,255,255,0.88)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>

      {/* Shopping Bag Top Arch Matching Real Shop Signboard */}
      <path
        d="M36 22 C36 6, 62 4, 66 20 M52 17 C55 8, 76 8, 79 22"
        fill="none"
        stroke={`url(#${blueId})`}
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M27 28 C33 17, 74 14, 88 26"
        fill="none"
        stroke={`url(#${blueId})`}
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Bold HP Monogram in Shop Royal Blue */}
      <g transform="translate(8, 8)">
        <path
          d="M16 14h13v20h15V14h13v48H44V44H29v18H16z"
          fill={`url(#${blueId})`}
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M16 14h13v20h15V14h13v48H44V44H29v18H16z" fill={`url(#${sweepId})`} opacity="0.55" />

        <path
          d="M52 14h24c12 0 20 6.5 20 17.5S88 49 76 49H64v13H52V14zm12 11v13h11c5 0 8-2.4 8-6.5s-3-6.5-8-6.5H64z"
          fill={`url(#${blueId})`}
          stroke="#ffffff"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M52 14h24c12 0 20 6.5 20 17.5S88 49 76 49H64v13H52V14zm12 11v13h11c5 0 8-2.4 8-6.5s-3-6.5-8-6.5H64z"
          fill={`url(#${sweepId})`}
          opacity="0.55"
        />

        {/* Golden Curved Swoosh Across H Matching Real Shop Logo */}
        <path
          d="M6 52 C14 34, 34 26, 62 31 C40 31, 22 39, 13 56 Z"
          fill={`url(#${goldId})`}
        />
      </g>
    </svg>
  );
}

const CATEGORY_HD_MAP = {
  cleaning: "/assets/hd/cat-cleaning.webp",
  grocery: "/assets/hd/cat-grocery.webp",
  packaging: "/assets/hd/cat-packaging.webp",
  paper: "/assets/hd/cat-paper.webp",
  plastic: "/assets/hd/cat-plastic.webp",
  polythene: "/assets/hd/cat-polythene.webp",
  thermapole: "/assets/hd/cat-thermapole.webp",
  tissue: "/assets/hd/cat-tissue.webp",
};

const PRODUCT_HD_MAP = {
  "rice-25kg": "/assets/hd/prod-rice.webp",
  "sugar-50kg": "/assets/hd/prod-sugar.webp",
  "flour-25kg": "/assets/hd/prod-flour.webp",
};

export function CategoryIcon3D({ id, className = "w-24 h-20", cover = false }) {
  const src = CATEGORY_HD_MAP[id] || "/assets/hd/cat-packaging.webp";
  return (
    <img
      src={src}
      alt=""
      width={280}
      height={280}
      loading="lazy"
      fetchPriority="low"
      decoding="async"
      className={`${className} ${
        cover ? "w-full h-full object-cover" : "object-contain mix-blend-multiply"
      } select-none`}
    />
  );
}

export function ProductPackArt({ product, className = "w-28 h-28", priority = false }) {
  const src =
    product?.image ||
    PRODUCT_HD_MAP[product?.id] ||
    CATEGORY_HD_MAP[product?.category] ||
    "/assets/hd/cat-grocery.webp";

  return (
    <img
      src={src}
      alt={product?.name || "Product packaging"}
      width={280}
      height={280}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "low"}
      decoding="async"
      className={`${className} object-contain select-none`}
    />
  );
}
