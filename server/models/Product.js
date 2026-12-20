import mongoose from "mongoose";

const TierSchema = new mongoose.Schema(
  {
    minQty: { type: Number, required: true },
    price: { type: Number, required: true },
    label: { type: String, default: "" },
  },
  { _id: false }
);

const ProductSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    brand: { type: String, default: "Hazara Select", trim: true },
    subtitle: { type: String, default: "" },
    description: { type: String, default: "" },
    category: { type: String, required: true, index: true, lowercase: true, trim: true },
    unit: { type: String, default: "1 Unit" },
    price: { type: Number, required: true, min: 0 },
    oldPrice: { type: Number, default: null },
    discount: { type: Number, default: 0 },
    stock: { type: Number, required: true, min: 0, default: 50 },
    warehouse: { type: String, default: "Hazara Main Hub" },
    image: { type: String, default: "/assets/hd/cat-grocery.webp" },
    shape3d: { type: String, default: "box" },
    color3d: { type: String, default: "#dc2626" },
    shelfRow: { type: Number, default: null, min: 1, max: 6 },
    shelfHotspot: {
      xPct: { type: Number, default: null },
      yPct: { type: Number, default: null },
      wPct: { type: Number, default: 8 },
      hPct: { type: Number, default: 13 },
    },
    featured: { type: Boolean, default: false },
    isSample: { type: Boolean, default: false },
    tiers: { type: [TierSchema], default: [] },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

ProductSchema.index({ name: "text", brand: "text", description: "text", tags: "text", sku: "text" });

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
