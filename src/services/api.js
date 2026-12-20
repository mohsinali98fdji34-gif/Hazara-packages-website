import { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS } from "../data/shelfCatalog";

const PRODUCTS_KEY = "hp_store_products_v2";
const CATEGORIES_KEY = "hp_store_categories_v2";
const ORDERS_KEY = "hp_orders_v1";

export function normalizeProduct(p) {
  if (!p) return null;
  const id = p._id || p.id || p.sku;
  return {
    ...p,
    id,
    _id: id,
    stock: Number(p.stock ?? 50),
    price: Number(p.price ?? 0),
    oldPrice: p.oldPrice ? Number(p.oldPrice) : null,
  };
}

export function normalizeCategory(c) {
  if (!c) return null;
  const slug = c.slug || c.id;
  return {
    ...c,
    id: slug,
    _id: c._id || slug,
    slug,
  };
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

export function getStoreCategories() {
  const saved = readStorage(CATEGORIES_KEY, null);
  const list = saved && saved.length > 0 ? saved : SAMPLE_CATEGORIES;
  return list.map(normalizeCategory);
}

export function getStoreProducts() {
  const saved = readStorage(PRODUCTS_KEY, null);
  const list = saved && saved.length > 0 ? saved : SAMPLE_PRODUCTS;
  return list.map(normalizeProduct);
}

export function createCategory(payload) {
  const current = getStoreCategories();
  const slug = String(payload.name || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  if (!slug) throw new Error("Category name is required");
  if (current.some((c) => c.slug === slug)) {
    throw new Error("Category already exists");
  }
  const created = normalizeCategory({
    slug,
    name: String(payload.name).trim(),
    description: String(payload.description || "").trim(),
    accentColor: payload.accentColor || "#dc2626",
    isSupermarketGroup: true,
    isSample: false,
  });
  const next = [...current, created];
  writeStorage(CATEGORIES_KEY, next);
  return created;
}

export function deleteCategory(id) {
  const next = getStoreCategories().filter((c) => c._id !== id && c.slug !== id && c.id !== id);
  writeStorage(CATEGORIES_KEY, next);
  return { ok: true };
}

export function createProduct(body) {
  const current = getStoreProducts();
  const sku =
    body.sku?.trim() ||
    `HP-${String(body.category || "GRC").slice(0, 3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const price = Number(body.price);
  const oldPrice = body.oldPrice ? Number(body.oldPrice) : null;
  const discount =
    oldPrice && oldPrice > price ? Math.round(((oldPrice - price) / oldPrice) * 100) : Number(body.discount || 0);

  const created = normalizeProduct({
    _id: `prod-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    sku,
    name: String(body.name || "").trim(),
    brand: String(body.brand || "Hazara Packages").trim(),
    subtitle: String(body.subtitle || "").trim(),
    description: String(body.description || "").trim(),
    category: String(body.category || "grocery").toLowerCase().trim(),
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
    featured: Boolean(body.featured),
    isSample: false,
    tags: [],
  });

  const next = [created, ...current];
  writeStorage(PRODUCTS_KEY, next);
  return created;
}

export function updateProduct(id, updates) {
  const current = getStoreProducts();
  let updatedItem = null;
  const next = current.map((p) => {
    if (p._id !== id && p.id !== id && p.sku !== id) return p;
    const price = updates.price !== undefined ? Number(updates.price) : p.price;
    const oldPrice = updates.oldPrice !== undefined ? (updates.oldPrice ? Number(updates.oldPrice) : null) : p.oldPrice;
    updatedItem = normalizeProduct({
      ...p,
      ...updates,
      price,
      oldPrice,
      stock: updates.stock !== undefined ? Math.max(0, Number(updates.stock)) : p.stock,
      isSample: false,
    });
    return updatedItem;
  });
  writeStorage(PRODUCTS_KEY, next);
  return updatedItem;
}

export function deleteProduct(id) {
  const next = getStoreProducts().filter((p) => p._id !== id && p.id !== id && p.sku !== id);
  writeStorage(PRODUCTS_KEY, next);
  return { ok: true };
}

export function fetchOrders() {
  return readStorage(ORDERS_KEY, []) || [];
}

export function createOrder(payload) {
  const products = getStoreProducts();
  const orderItems = [];
  let subtotal = 0;

  for (const reqItem of payload.items || []) {
    const qty = Math.max(1, Number(reqItem.qty || 1));
    const prod = products.find(
      (p) => p._id === reqItem.productId || p.id === reqItem.productId || p.sku === reqItem.sku
    );
    if (!prod) throw new Error("Product not found in store inventory");

    let unitPrice = prod.price;
    if (Array.isArray(prod.tiers) && prod.tiers.length > 0) {
      const matched = [...prod.tiers].sort((a, b) => b.minQty - a.minQty).find((t) => qty >= t.minQty);
      if (matched) unitPrice = matched.price;
    }

    const lineTotal = unitPrice * qty;
    subtotal += lineTotal;
    orderItems.push({
      productId: prod.id,
      sku: prod.sku,
      name: prod.name,
      image: prod.image,
      qty,
      unitPrice,
      lineTotal,
    });
  }

  // Update local stock counts
  const nextProducts = products.map((p) => {
    const bought = orderItems.find((i) => i.productId === p.id || i.sku === p.sku);
    if (!bought) return p;
    return { ...p, stock: Math.max(0, p.stock - bought.qty) };
  });
  writeStorage(PRODUCTS_KEY, nextProducts);

  const deliveryFee = subtotal >= 5000 ? 0 : 250;
  const totalAmount = subtotal + deliveryFee;
  const orderNumber = `HP-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;

  const order = {
    _id: orderNumber,
    id: orderNumber,
    orderNumber,
    customerName: payload.customerName,
    phone: payload.phone,
    city: payload.city,
    address: payload.address,
    notes: payload.notes || "",
    paymentMethod: payload.paymentMethod || "cod",
    status: "pending",
    date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " • Order Active",
    items: orderItems,
    subtotal,
    deliveryFee,
    totalAmount,
    createdAt: new Date().toISOString(),
  };

  const prevOrders = fetchOrders();
  writeStorage(ORDERS_KEY, [order, ...prevOrders].slice(0, 50));
  return { ok: true, order };
}

export function updateOrderStatus(orderId, status) {
  const prev = fetchOrders();
  const next = prev.map((o) =>
    o._id === orderId || o.id === orderId || o.orderNumber === orderId
      ? { ...o, status }
      : o
  );
  writeStorage(ORDERS_KEY, next);
  return { ok: true };
}

export function clearSampleProducts() {
  const next = getStoreProducts().filter((p) => !p.isSample);
  writeStorage(PRODUCTS_KEY, next);
  return { ok: true };
}

export function resetSampleProducts() {
  writeStorage(CATEGORIES_KEY, SAMPLE_CATEGORIES);
  writeStorage(PRODUCTS_KEY, SAMPLE_PRODUCTS);
  return { ok: true };
}
