import { SAMPLE_CATEGORIES, SAMPLE_PRODUCTS } from "../data/shelfCatalog";

const API_BASE = "/api";

export function normalizeProduct(p) {
  if (!p) return null;
  return {
    ...p,
    id: p._id || p.id || p.sku,
    _id: p._id || p.id || p.sku,
    stock: Number(p.stock ?? 50),
    price: Number(p.price ?? 0),
    oldPrice: p.oldPrice ? Number(p.oldPrice) : null,
  };
}

export function normalizeCategory(c) {
  if (!c) return null;
  return {
    ...c,
    id: c.slug || c._id || c.id,
    _id: c._id || c.id || c.slug,
    slug: c.slug || c.id,
  };
}

async function requestJson(url, options = {}) {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || data.details || `Request failed (${res.status})`);
    err.status = res.status;
    err.payload = data;
    throw err;
  }
  return data;
}

export async function fetchHealth() {
  return requestJson("/health");
}

export async function fetchCategories() {
  const data = await requestJson("/categories");
  return (data.categories || []).map(normalizeCategory);
}

export async function createCategory(payload) {
  const data = await requestJson("/categories", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return normalizeCategory(data.category);
}

export async function deleteCategory(id) {
  return requestJson(`/categories/${id}`, { method: "DELETE" });
}

export async function fetchProducts(params = {}) {
  const qs = new URLSearchParams();
  if (params.category && params.category !== "all" && params.category !== "all-groceries") {
    qs.set("category", params.category);
  }
  if (params.search?.trim()) qs.set("search", params.search.trim());
  if (params.shelfRow) qs.set("shelfRow", String(params.shelfRow));
  const query = qs.toString() ? `?${qs.toString()}` : "";
  const data = await requestJson(`/products${query}`);
  return (data.products || []).map(normalizeProduct);
}

export async function createProduct(payload) {
  const data = await requestJson("/products", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return normalizeProduct(data.product);
}

export async function updateProduct(id, payload) {
  const data = await requestJson(`/products/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
  return normalizeProduct(data.product);
}

export async function deleteProduct(id) {
  return requestJson(`/products/${id}`, { method: "DELETE" });
}

export async function fetchOrders() {
  const data = await requestJson("/orders");
  return data.orders || [];
}

export async function createOrder(payload) {
  return requestJson("/orders", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateOrderStatus(id, status) {
  return requestJson(`/orders/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

export async function clearSampleProducts() {
  return requestJson("/admin/clear-samples", { method: "DELETE" });
}

export async function resetSampleProducts() {
  return requestJson("/admin/reset-samples", { method: "POST" });
}

// Offline preview fallback ONLY when MongoDB URI is not yet connected
export function getPreviewFallback() {
  return {
    categories: SAMPLE_CATEGORIES.map(normalizeCategory),
    products: SAMPLE_PRODUCTS.map(normalizeProduct),
  };
}
