import React, { useState, useEffect, useCallback } from "react";
import {
  Plus,
  Trash2,
  Edit3,
  Package,
  ClipboardList,
  LayoutGrid,
  ArrowLeft,
  Upload,
  Check,
  RefreshCw,
  BarChart3,
  CheckCircle2,
} from "lucide-react";
import {
  createProduct,
  updateProduct,
  deleteProduct,
  createCategory,
  deleteCategory,
  fetchOrders,
  updateOrderStatus,
  clearSampleProducts,
  resetSampleProducts,
} from "../services/api";
import { formatMoney } from "../i18n/translations";
import EnterpriseERP from "./EnterpriseERP";

function resizeImageToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 480;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/webp", 0.82));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function AdminDashboard({
  products = [],
  categories = [],
  currency = "PKR",
  onRefreshStore,
  onOpen3D,
  onBackToStore,
}) {
  const [tab, setTab] = useState("products"); // "products" | "orders" | "categories" | "erp"
  const [orders, setOrders] = useState([]);
  const [statusMsg, setStatusMsg] = useState("");
  const [errMsg, setErrMsg] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    brand: "Hazara Packages",
    sku: "",
    category: "snacks",
    unit: "1 Pack",
    price: "",
    oldPrice: "",
    stock: "50",
    shelfRow: "",
    description: "",
    image: "/assets/hd/cat-grocery.webp",
    shape3d: "box",
    color3d: "#dc2626",
  });

  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");

  const notify = (msg) => {
    setErrMsg("");
    setStatusMsg(msg);
    window.setTimeout(() => setStatusMsg(""), 3500);
  };

  const loadOrdersList = useCallback(() => {
    setOrders(fetchOrders());
  }, []);

  useEffect(() => {
    if (tab === "orders") {
      loadOrdersList();
    }
  }, [tab, loadOrdersList]);

  const handleImageFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setForm((f) => ({ ...f, image: dataUrl }));
      notify("Product image ready.");
    } catch {
      setErrMsg("Failed to read selected image file.");
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: "",
      brand: "Hazara Packages",
      sku: "",
      category: categories[0]?.slug || "snacks",
      unit: "1 Pack",
      price: "",
      oldPrice: "",
      stock: "50",
      shelfRow: "",
      description: "",
      image: "/assets/hd/cat-grocery.webp",
      shape3d: "box",
      color3d: "#dc2626",
    });
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    setErrMsg("");
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
        stock: Number(form.stock),
        shelfRow: form.shelfRow ? Number(form.shelfRow) : null,
      };
      if (editingId) {
        updateProduct(editingId, payload);
        notify(`Updated "${form.name}"!`);
      } else {
        createProduct(payload);
        notify(`Added "${form.name}"!`);
      }
      resetForm();
      onRefreshStore?.();
    } catch (err) {
      setErrMsg(err.message);
    }
  };

  const handleEditClick = (prod) => {
    setEditingId(prod._id || prod.id);
    setForm({
      name: prod.name || "",
      brand: prod.brand || "",
      sku: prod.sku || "",
      category: prod.category || "snacks",
      unit: prod.unit || "1 Unit",
      price: String(prod.price ?? ""),
      oldPrice: prod.oldPrice ? String(prod.oldPrice) : "",
      stock: String(prod.stock ?? 0),
      shelfRow: prod.shelfRow ? String(prod.shelfRow) : "",
      description: prod.description || "",
      image: prod.image || "/assets/hd/cat-grocery.webp",
      shape3d: prod.shape3d || "box",
      color3d: prod.color3d || "#dc2626",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteProd = (prod) => {
    if (!window.confirm(`Delete "${prod.name}"?`)) return;
    deleteProduct(prod._id || prod.id);
    notify(`Deleted "${prod.name}".`);
    onRefreshStore?.();
  };

  const handleOrderStatusChange = (orderId, nextStatus) => {
    updateOrderStatus(orderId, nextStatus);
    setOrders((prev) =>
      prev.map((o) => (o._id === orderId || o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    notify(`Order status updated to "${nextStatus}".`);
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    try {
      createCategory({ name: newCatName.trim(), description: newCatDesc.trim() });
      setNewCatName("");
      setNewCatDesc("");
      notify("Category created.");
      onRefreshStore?.();
    } catch (err) {
      setErrMsg(err.message);
    }
  };

  const handleDeleteCategory = (cat) => {
    deleteCategory(cat._id || cat.id);
    notify(`Category "${cat.name}" removed.`);
    onRefreshStore?.();
  };

  return (
    <section className="mx-auto max-w-[1400px] px-3 sm:px-5 py-5 space-y-5">
      {/* Top Admin Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-[#991b1b] via-[#dc2626] to-[#16a34a] p-5 text-white shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-black uppercase">
            <CheckCircle2 className="h-3.5 w-3.5 text-amber-300" />
            Store Control Panel Ready
          </div>
          <h2 className="mt-1.5 text-2xl font-black tracking-tight">
            HAZARA PACKAGES — Store Admin Dashboard
          </h2>
          <p className="text-xs font-semibold text-amber-100">
            Add/edit products, upload pictures, update prices &amp; stock, and manage customer orders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onRefreshStore?.()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 border border-white/30 px-3.5 py-2 text-xs font-black hover:bg-white/25"
          >
            <RefreshCw className="h-4 w-4" /> Refresh
          </button>
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-black text-[#991b1b] shadow hover:bg-amber-300"
          >
            <ArrowLeft className="h-4 w-4" /> Back to 3D Storefront
          </button>
        </div>
      </div>

      {(statusMsg || errMsg) && (
        <div
          className={`rounded-2xl px-4 py-2.5 text-xs font-black shadow ${
            errMsg
              ? "bg-red-100 border border-red-300 text-red-800"
              : "bg-emerald-100 border border-emerald-300 text-emerald-800"
          }`}
        >
          {errMsg || statusMsg}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "products", label: `Products (${products.length})`, icon: Package },
          { id: "orders", label: "Customer Orders", icon: ClipboardList },
          { id: "categories", label: `Categories (${categories.length})`, icon: LayoutGrid },
          { id: "erp", label: "Enterprise ERP Analytics", icon: BarChart3 },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black transition shadow-sm ${
              tab === id
                ? "bg-[#dc2626] text-white"
                : "bg-white text-slate-800 border border-slate-200 hover:bg-red-50"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {tab === "erp" && (
        <EnterpriseERP
          currency={currency}
          onOpen3D={onOpen3D}
          onBackToStore={onBackToStore}
        />
      )}

      {tab === "products" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <form
            onSubmit={handleSaveProduct}
            className="lg:col-span-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900">
                {editingId ? "Edit Product" : "Add New Product"}
              </h3>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-bold text-red-600 underline"
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="col-span-2 text-xs font-bold text-slate-700">
                Product Name *
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Heinz Tomato Ketchup"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold"
                />
              </label>

              <label className="text-xs font-bold text-slate-700">
                Brand
                <input
                  value={form.brand}
                  onChange={(e) => setForm((f) => ({ ...f, brand: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold"
                />
              </label>

              <label className="text-xs font-bold text-slate-700">
                Category *
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-bold bg-white"
                >
                  {categories.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-xs font-bold text-slate-700">
                Price (PKR) *
                <input
                  required
                  type="number"
                  min="1"
                  value={form.price}
                  onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                  placeholder="450"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold"
                />
              </label>

              <label className="text-xs font-bold text-slate-700">
                Stock Quantity *
                <input
                  required
                  type="number"
                  min="0"
                  value={form.stock}
                  onChange={(e) => setForm((f) => ({ ...f, stock: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold"
                />
              </label>

              <label className="text-xs font-bold text-slate-700">
                Unit / Pack Size
                <input
                  value={form.unit}
                  onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))}
                  placeholder="500g Jar"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold"
                />
              </label>

              <label className="text-xs font-bold text-slate-700">
                Shelf Row (1-6)
                <select
                  value={form.shelfRow}
                  onChange={(e) => setForm((f) => ({ ...f, shelfRow: e.target.value }))}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-bold bg-white"
                >
                  <option value="">Catalog Only</option>
                  {[1, 2, 3, 4, 5, 6].map((r) => (
                    <option key={r} value={String(r)}>
                      Shelf Row {r}
                    </option>
                  ))}
                </select>
              </label>

              <label className="col-span-2 text-xs font-bold text-slate-700">
                Description
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Product quality & packaging details..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold"
                />
              </label>

              <div className="col-span-2 space-y-1.5">
                <span className="block text-xs font-bold text-slate-700">Product Picture Upload or URL</span>
                <div className="flex items-center gap-2">
                  <img
                    src={form.image || "/assets/hd/cat-grocery.webp"}
                    alt="Preview"
                    className="h-12 w-12 rounded-xl border border-slate-200 object-contain bg-slate-50"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-100 border border-slate-300 px-3 py-2 text-xs font-black text-slate-800 hover:bg-slate-200">
                    <Upload className="h-3.5 w-3.5" />
                    Upload Photo
                    <input type="file" accept="image/*" onChange={handleImageFile} className="hidden" />
                  </label>
                </div>
                <input
                  value={form.image}
                  onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                  placeholder="/assets/hd/cat-grocery.webp or https://..."
                  className="w-full rounded-xl border border-slate-300 px-3 py-1.5 text-[11px] font-semibold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#16a34a] to-[#15803d] py-2.5 text-xs font-black text-white shadow hover:brightness-110"
            >
              <Check className="h-4 w-4" />
              {editingId ? "Update Product" : "Save New Product"}
            </button>
          </form>

          <div className="lg:col-span-8 rounded-3xl border border-slate-200 bg-white p-4 shadow-lg space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-black text-slate-900">Store Inventory Table</h3>
                <p className="text-[11px] font-semibold text-slate-500">
                  Manage active shelf and catalog items.
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    clearSampleProducts();
                    notify("Cleared sample items.");
                    onRefreshStore?.();
                  }}
                  className="rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 text-[11px] font-black text-red-700 hover:bg-red-100"
                >
                  Clear Sample Data
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetSampleProducts();
                    notify("Sample 6-row shelf products restored.");
                    onRefreshStore?.();
                  }}
                  className="rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-[11px] font-black text-blue-700 hover:bg-blue-100"
                >
                  Restore Sample Shelf
                </button>
              </div>
            </div>

            <div className="overflow-x-auto max-h-[600px]">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-[11px] font-black uppercase text-slate-600 sticky top-0">
                  <tr>
                    <th className="p-2.5">Product</th>
                    <th className="p-2.5">Category</th>
                    <th className="p-2.5">Price</th>
                    <th className="p-2.5">Stock</th>
                    <th className="p-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="p-2.5 flex items-center gap-2">
                        <img
                          src={p.image || "/assets/hd/cat-grocery.webp"}
                          alt={p.name}
                          className="h-9 w-9 rounded-lg border border-slate-200 object-contain bg-white shrink-0"
                        />
                        <div>
                          <div className="font-black text-slate-900">{p.name}</div>
                          <div className="text-[10px] text-slate-500">{p.sku} • {p.unit}</div>
                        </div>
                      </td>
                      <td className="p-2.5 font-bold capitalize">{p.category}</td>
                      <td className="p-2.5 font-black text-red-700">{formatMoney(p.price, currency)}</td>
                      <td className="p-2.5 font-black">{p.stock}</td>
                      <td className="p-2.5 text-right space-x-1 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => handleEditClick(p)}
                          className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2 py-1 text-[11px] font-black text-blue-700 hover:bg-blue-100"
                        >
                          <Edit3 className="h-3 w-3" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProd(p)}
                          className="inline-flex items-center gap-1 rounded-lg bg-red-50 px-2 py-1 text-[11px] font-black text-red-700 hover:bg-red-100"
                        >
                          <Trash2 className="h-3 w-3" /> Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tab === "orders" && (
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-black text-slate-900">Customer Orders</h3>
            <button
              type="button"
              onClick={loadOrdersList}
              className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-black text-slate-800 hover:bg-slate-200"
            >
              Refresh Orders
            </button>
          </div>

          {orders.length === 0 ? (
            <p className="text-xs font-bold text-slate-500">No customer orders placed yet.</p>
          ) : (
            <div className="space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord._id || ord.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-sm text-red-700">{ord.orderNumber || ord.id}</span>
                      <span className="rounded-full bg-white border border-slate-200 px-2 py-0.5 text-[10px] font-black uppercase">
                        {ord.paymentMethod || "cod"}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-bold text-slate-900">
                      {ord.customerName} • {ord.phone} • {ord.city}
                    </div>
                    <div className="text-[11px] font-medium text-slate-600">{ord.address}</div>
                    <div className="mt-1 text-[11px] font-semibold text-slate-700">
                      Items: {(ord.items || []).map((i) => `${i.name || i.id} (${i.qty}x)`).join(", ")}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-[10px] font-bold text-slate-500">Total</div>
                      <div className="text-base font-black text-emerald-700">
                        {formatMoney(ord.totalAmount || ord.total || 0, currency)}
                      </div>
                    </div>
                    <select
                      value={ord.status || "pending"}
                      onChange={(e) => handleOrderStatusChange(ord._id || ord.id, e.target.value)}
                      className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-black text-slate-900"
                    >
                      {["pending", "processing", "dispatched", "delivered", "cancelled"].map((st) => (
                        <option key={st} value={st}>
                          {st.toUpperCase()}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "categories" && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <form
            onSubmit={handleAddCategory}
            className="md:col-span-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg space-y-3"
          >
            <h3 className="text-base font-black text-slate-900">Add Product Category</h3>
            <label className="block text-xs font-bold text-slate-700">
              Category Name *
              <input
                required
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="e.g. Organic Honey & Oils"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold"
              />
            </label>
            <label className="block text-xs font-bold text-slate-700">
              Description
              <input
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                placeholder="Short category summary..."
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold"
              />
            </label>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#dc2626] py-2.5 text-xs font-black text-white shadow hover:brightness-110"
            >
              <Plus className="h-4 w-4" /> Create Category
            </button>
          </form>

          <div className="md:col-span-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg grid grid-cols-1 sm:grid-cols-2 gap-3">
            {categories.map((cat) => (
              <div
                key={cat.slug}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5"
              >
                <div>
                  <div className="text-xs font-black text-slate-900">{cat.name}</div>
                  <div className="text-[10px] font-semibold text-slate-500">Slug: {cat.slug}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteCategory(cat)}
                  className="rounded-lg bg-red-50 px-2.5 py-1 text-[11px] font-black text-red-700 hover:bg-red-100"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
