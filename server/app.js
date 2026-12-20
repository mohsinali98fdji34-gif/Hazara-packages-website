import express from "express";
import cors from "cors";
import { connectDB, getDbInfo } from "./db.js";
import Category from "./models/Category.js";
import Product from "./models/Product.js";
import Order from "./models/Order.js";
import { ensureSampleSeed, SAMPLE_CATEGORIES, SAMPLE_PRODUCTS } from "./seed.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "6mb" }));

// Ensure DB connection + initial sample seed for API calls
async function requireDb(req, res, next) {
  try {
    await connectDB();
    await ensureSampleSeed();
    next();
  } catch (err) {
    res.status(503).json({
      ok: false,
      error: "MongoDB connection unavailable",
      details: err.message,
      db: getDbInfo(),
    });
  }
}

app.get("/api/health", async (req, res) => {
  try {
    await connectDB();
    await ensureSampleSeed();
    const [productCount, categoryCount, orderCount] = await Promise.all([
      Product.countDocuments(),
      Category.countDocuments(),
      Order.countDocuments(),
    ]);
    res.json({
      ok: true,
      db: getDbInfo(),
      counts: { products: productCount, categories: categoryCount, orders: orderCount },
    });
  } catch (err) {
    res.status(503).json({
      ok: false,
      db: getDbInfo(),
      error: err.message,
    });
  }
});

// ==================== CATEGORIES ====================
app.get("/api/categories", requireDb, async (req, res) => {
  try {
    const categories = await Category.find().sort({ displayOrder: 1, name: 1 }).lean();
    res.json({ ok: true, categories });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post("/api/categories", requireDb, async (req, res) => {
  try {
    const { name, slug, description, accentColor, isSupermarketGroup } = req.body || {};
    if (!name || !String(name).trim()) {
      return res.status(400).json({ ok: false, error: "Category name is required" });
    }
    const cleanSlug = (slug || name)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const created = await Category.create({
      slug: cleanSlug,
      name: String(name).trim(),
      description: String(description || "").trim(),
      accentColor: accentColor || "#dc2626",
      isSupermarketGroup: isSupermarketGroup !== false,
      isSample: false,
    });
    res.status(201).json({ ok: true, category: created });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.delete("/api/categories/:id", requireDb, async (req, res) => {
  try {
    const deleted = await Category.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ ok: false, error: "Category not found" });
    res.json({ ok: true, deletedId: req.params.id });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

// ==================== PRODUCTS ====================
app.get("/api/products", requireDb, async (req, res) => {
  try {
    const { category, search, shelfRow } = req.query;
    const filter = {};
    if (category && category !== "all" && category !== "all-groceries") {
      filter.category = String(category).toLowerCase();
    }
    if (shelfRow) {
      filter.shelfRow = Number(shelfRow);
    }
    if (search && String(search).trim()) {
      const q = String(search).trim();
      filter.$or = [
        { name: { $regex: q, $options: "i" } },
        { brand: { $regex: q, $options: "i" } },
        { sku: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
        { tags: { $regex: q, $options: "i" } },
      ];
    }
    const products = await Product.find(filter).sort({ shelfRow: 1, featured: -1, createdAt: -1 }).lean();
    res.json({ ok: true, products });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post("/api/products", requireDb, async (req, res) => {
  try {
    const body = req.body || {};
    if (!body.name || body.price === undefined || !body.category) {
      return res.status(400).json({ ok: false, error: "name, price, and category are required" });
    }
    const sku =
      body.sku?.trim() ||
      `HP-${String(body.category).slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const price = Number(body.price);
    const oldPrice = body.oldPrice ? Number(body.oldPrice) : null;
    const discount =
      oldPrice && oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : Number(body.discount || 0);

    const created = await Product.create({
      sku,
      name: String(body.name).trim(),
      brand: String(body.brand || "Hazara Packages").trim(),
      subtitle: String(body.subtitle || "").trim(),
      description: String(body.description || "").trim(),
      category: String(body.category).toLowerCase().trim(),
      unit: String(body.unit || "1 Unit").trim(),
      price,
      oldPrice,
      discount,
      stock: Math.max(0, Number(body.stock ?? 50)),
      warehouse: String(body.warehouse || "Hazara Main Hub"),
      image: body.image || "/assets/hd/cat-grocery.webp",
      shape3d: body.shape3d || "box",
      color3d: body.color3d || "#dc2626",
      shelfRow: body.shelfRow ? Number(body.shelfRow) : null,
      shelfHotspot: body.shelfHotspot || undefined,
      featured: Boolean(body.featured),
      isSample: false,
      tags: Array.isArray(body.tags)
        ? body.tags
        : String(body.tags || "")
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean),
    });
    res.status(201).json({ ok: true, product: created });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.put("/api/products/:id", requireDb, async (req, res) => {
  try {
    const updates = { ...req.body, isSample: false };
    if (updates.price !== undefined) updates.price = Number(updates.price);
    if (updates.stock !== undefined) updates.stock = Math.max(0, Number(updates.stock));
    if (updates.oldPrice !== undefined && updates.oldPrice !== null) {
      updates.oldPrice = Number(updates.oldPrice);
    }
    const updated = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ ok: false, error: "Product not found" });
    res.json({ ok: true, product: updated });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.delete("/api/products/:id", requireDb, async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ ok: false, error: "Product not found" });
    res.json({ ok: true, deletedId: req.params.id });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

// ==================== ORDERS & CHECKOUT ====================
app.get("/api/orders", requireDb, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    res.json({ ok: true, orders });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post("/api/orders", requireDb, async (req, res) => {
  try {
    const { customerName, phone, city, address, notes, paymentMethod, items } = req.body || {};
    if (!customerName?.trim() || !phone?.trim() || !address?.trim() || !city?.trim()) {
      return res.status(400).json({
        ok: false,
        error: "Full name, mobile number, city, and delivery address are required.",
      });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ ok: false, error: "Cart items cannot be empty." });
    }

    const orderItems = [];
    let subtotal = 0;

    // Resolve prices & verify available stock directly from MongoDB
    for (const reqItem of items) {
      const qty = Math.max(1, Number(reqItem.qty || 1));
      const query = reqItem.productId
        ? { _id: reqItem.productId }
        : { sku: reqItem.sku };
      const prod = await Product.findOne(query);
      if (!prod) {
        return res.status(404).json({
          ok: false,
          error: `Product not found in database (${reqItem.sku || reqItem.productId})`,
        });
      }
      if (prod.stock < qty) {
        return res.status(400).json({
          ok: false,
          error: `Insufficient stock for ${prod.name}. Available: ${prod.stock}`,
        });
      }

      // Compute tier unit price if bulk tiers exist
      let unitPrice = prod.price;
      if (Array.isArray(prod.tiers) && prod.tiers.length > 0) {
        const sortedTiers = [...prod.tiers].sort((a, b) => b.minQty - a.minQty);
        const matched = sortedTiers.find((t) => qty >= t.minQty);
        if (matched) unitPrice = matched.price;
      }

      const lineTotal = unitPrice * qty;
      subtotal += lineTotal;
      orderItems.push({
        productId: prod._id,
        sku: prod.sku,
        name: prod.name,
        image: prod.image,
        qty,
        unitPrice,
        lineTotal,
      });
    }

    // Decrement product stock in MongoDB
    for (const item of orderItems) {
      await Product.findByIdAndUpdate(item.productId, { $inc: { stock: -item.qty } });
    }

    const deliveryFee = subtotal >= 5000 ? 0 : 250;
    const totalAmount = subtotal + deliveryFee;
    const orderNumber = `HP-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

    const order = await Order.create({
      orderNumber,
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
      notes: String(notes || "").trim(),
      paymentMethod: paymentMethod === "bank_transfer" ? "bank_transfer" : "cod",
      status: "pending",
      items: orderItems,
      subtotal,
      deliveryFee,
      totalAmount,
    });

    res.status(201).json({ ok: true, order });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

app.patch("/api/orders/:id", requireDb, async (req, res) => {
  try {
    const { status } = req.body || {};
    const allowed = ["pending", "processing", "dispatched", "delivered", "cancelled"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ ok: false, error: "Invalid order status" });
    }
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ ok: false, error: "Order not found" });
    res.json({ ok: true, order: updated });
  } catch (err) {
    res.status(400).json({ ok: false, error: err.message });
  }
});

// ==================== ADMIN SAMPLE UTILITIES ====================
app.post("/api/admin/reset-samples", requireDb, async (req, res) => {
  try {
    await Product.deleteMany({ isSample: true });
    await Category.deleteMany({ isSample: true });
    await Category.insertMany(SAMPLE_CATEGORIES);
    await Product.insertMany(SAMPLE_PRODUCTS);
    res.json({ ok: true, message: "Sample supermarket inventory restored" });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.delete("/api/admin/clear-samples", requireDb, async (req, res) => {
  try {
    const prodRes = await Product.deleteMany({ isSample: true });
    res.json({ ok: true, deletedProducts: prodRes.deletedCount });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

export default app;
