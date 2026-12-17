export const CURRENCIES = {
  PKR: { symbol: "Rs.", rate: 1, decimals: 0 },
  USD: { symbol: "$", rate: 0.0036, decimals: 2 },
  AED: { symbol: "AED", rate: 0.0132, decimals: 2 },
};

export function formatMoney(pkrAmount, currency = "PKR") {
  const cfg = CURRENCIES[currency] || CURRENCIES.PKR;
  const converted = pkrAmount * cfg.rate;
  if (cfg.decimals === 0) {
    return `${cfg.symbol} ${Math.round(converted).toLocaleString("en-US")}`;
  }
  return `${cfg.symbol} ${converted.toFixed(cfg.decimals)}`;
}

export const TRANSLATIONS = {
  en: {
    brandSub: "Wholesale & Retail Store",
    searchPlaceholder: "Search for products, SKU, or ask AI...",
    heroLine1: "Your Trusted",
    heroLine2: "Wholesale Partner",
    heroSub: "Quality Products • Best Prices • Fast Delivery",
    shopNow: "Shop Now",
    view3d: "3D Packaging Studio",
    bulkTag: "UP TO 50% OFF",
    bulkTitle: "Special Bulk Discounts",
    bulkSub: "Order More, Save More!",
    featuredTitle: "Featured Products",
    addToCart: "Add to Cart",
    inspect3d: "3D View",
    navHome: "Home",
    navCategories: "Categories",
    navCart: "Cart",
    navAccount: "Account",
    navSupport: "Support",
  },
  ur: {
    brandSub: "ہول سیل اور ریٹیل اسٹور",
    searchPlaceholder: "پروڈکٹس تلاش کریں یا AI سے پوچھیں...",
    heroLine1: "آپ کا قابلِ اعتماد",
    heroLine2: "ہول سیل پارٹنر",
    heroSub: "معیاری مصنوعات • بہترین قیمتیں • تیز ترین ڈلیوری",
    shopNow: "ابھی خریداری کریں",
    view3d: "3D پیکجنگ ویو",
    bulkTag: "50% تک رعایت",
    bulkTitle: "خصوصی بلک ڈسکاؤنٹ",
    bulkSub: "زیادہ آرڈر کریں، زیادہ بچت کریں!",
    featuredTitle: "نمایاں مصنوعات",
    addToCart: "کارٹ میں ڈالیں",
    inspect3d: "3D دیکھیں",
    navHome: "ہوم",
    navCategories: "کیٹیگریز",
    navCart: "کارٹ",
    navAccount: "اکاؤنٹ",
    navSupport: "سپورٹ",
  },
};
