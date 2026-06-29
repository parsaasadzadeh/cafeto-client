"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminService, menuService } from "@/services/api"; // اگه الیاس @ ست نشده، به مسیر نسبی درست تغییر بده

import Sidebar from "@/components/admin/Sidebar";
import MobileTabs from "@/components/admin/MobileTabs";
import OrdersTab from "@/components/admin/OrdersTab";
import MenuTab from "@/components/admin/MenuTab";
import CustomersTab from "@/components/admin/CustomersTab";
import ProductFormModal from "@/components/admin/ProductFormModal";

export default function AdminPanel() {
  const router = useRouter();

  // ── همه hook‌ها اینجا، قبل از هر return ──────────────────────────────────
  const [authorized, setAuthorized] = useState(false);
  const [activeTab, setActiveTab] = useState("orders");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [orders, setOrders] = useState([]);
  const [totalSales, setTotalSales] = useState(0);
  const [customers, setCustomers] = useState([]);
  const [menu, setMenu] = useState([]);
  const [statusFilter, setStatusFilter] = useState("همه");
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: "",
    basePrice: "",
    category: "",
    sizes: [],
    addOns: [],
  });
  const [saving, setSaving] = useState(false);

  // ── چک دسترسی ادمین ──────────────────────────────────────────────────────
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("userRole");
    if (!token || role !== "admin") {
      router.replace("/login");
      return;
    }
    setAuthorized(true);
  }, []);

  // ── بارگذاری داده بر اساس تب ─────────────────────────────────────────────
  useEffect(() => {
    if (!authorized) return;
    if (activeTab === "orders") loadDashboard();
    if (activeTab === "customers") loadCustomers();
    if (activeTab === "menu") loadMenu();
  }, [activeTab, authorized]);

  // ── تا تأیید نشده، هیچی نشون نده ────────────────────────────────────────
  if (!authorized) return null;

  // ── توابع بارگذاری ────────────────────────────────────────────────────────
  async function loadDashboard() {
    setLoading(true);
    setError("");
    try {
      const data = await adminService.getDashboard();
      setOrders(data.orders || []);
      setTotalSales(data.totalSales || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadCustomers() {
    setLoading(true);
    setError("");
    try {
      const data = await adminService.getCustomers();
      setCustomers(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function loadMenu() {
    setLoading(true);
    setError("");
    try {
      const data = await menuService.getMenu();
      setMenu(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // ── تغییر وضعیت سفارش ────────────────────────────────────────────────────
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await adminService.updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (err) {
      alert(err.message);
    }
  };

  // ── مدیریت مودال محصول ───────────────────────────────────────────────────
  const openAddProduct = () => {
    setEditingProduct(null);
    setProductForm({ name: "", basePrice: "", category: "", sizes: [], addOns: [] });
    setProductModalOpen(true);
  };

  const openEditProduct = (product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name || "",
      basePrice: product.basePrice ?? "",
      category: product.category || "",
      sizes: product.sizes || [],
      addOns: product.addOns || [],
    });
    setProductModalOpen(true);
  };

  const closeProductModal = () => {
    setProductModalOpen(false);
    setEditingProduct(null);
  };

  const handleProductFieldChange = (field, value) => {
    setProductForm((prev) => ({ ...prev, [field]: value }));
  };

  const addSizeRow = () =>
    setProductForm((prev) => ({
      ...prev,
      sizes: [...prev.sizes, { name: "", priceImpact: "" }],
    }));

  const updateSizeRow = (index, field, value) =>
    setProductForm((prev) => {
      const sizes = [...prev.sizes];
      sizes[index] = { ...sizes[index], [field]: value };
      return { ...prev, sizes };
    });

  const removeSizeRow = (index) =>
    setProductForm((prev) => ({
      ...prev,
      sizes: prev.sizes.filter((_, i) => i !== index),
    }));

  const addAddOnRow = () =>
    setProductForm((prev) => ({
      ...prev,
      addOns: [...prev.addOns, { name: "", price: "" }],
    }));

  const updateAddOnRow = (index, field, value) =>
    setProductForm((prev) => {
      const addOns = [...prev.addOns];
      addOns[index] = { ...addOns[index], [field]: value };
      return { ...prev, addOns };
    });

  const removeAddOnRow = (index) =>
    setProductForm((prev) => ({
      ...prev,
      addOns: prev.addOns.filter((_, i) => i !== index),
    }));

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!productForm.name.trim() || productForm.basePrice === "") {
      alert("نام و قیمت پایه الزامی است");
      return;
    }
    const payload = {
      name: productForm.name.trim(),
      basePrice: Number(productForm.basePrice),
      category: productForm.category.trim(),
      sizes: productForm.sizes
        .filter((s) => s.name)
        .map((s) => ({ name: s.name, priceImpact: Number(s.priceImpact) || 0 })),
      addOns: productForm.addOns
        .filter((a) => a.name)
        .map((a) => ({ name: a.name, price: Number(a.price) || 0 })),
    };
    setSaving(true);
    try {
      if (editingProduct) {
        const updated = await menuService.updateMenuItem(editingProduct._id, payload);
        setMenu((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
      } else {
        const created = await menuService.addMenuItem(payload);
        setMenu((prev) => [...prev, created]);
      }
      closeProductModal();
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (product) => {
    if (!confirm(`آیا از حذف "${product.name}" مطمئن هستید؟`)) return;
    try {
      await menuService.deleteMenuItem(product._id);
      setMenu((prev) => prev.filter((p) => p._id !== product._id));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="text-gray-800 antialiased">
      <div className="min-h-screen flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* محتوای اصلی */}
        <main className="flex-1 p-4 md:p-8 space-y-6">
          <MobileTabs activeTab={activeTab} setActiveTab={setActiveTab} />

          {error && (
            <div className="bg-red-50 text-red-700 px-4 py-3 rounded-2xl font-bold">{error}</div>
          )}

          {activeTab === "orders" && (
            <OrdersTab
              orders={orders}
              totalSales={totalSales}
              loading={loading}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              onRefresh={loadDashboard}
              onStatusChange={handleStatusChange}
            />
          )}

          {activeTab === "menu" && (
            <MenuTab
              menu={menu}
              loading={loading}
              onAddProduct={openAddProduct}
              onEditProduct={openEditProduct}
              onDeleteProduct={handleDeleteProduct}
            />
          )}

          {activeTab === "customers" && (
            <CustomersTab customers={customers} loading={loading} />
          )}
        </main>
      </div>

      <ProductFormModal
        open={productModalOpen}
        editingProduct={editingProduct}
        productForm={productForm}
        onFieldChange={handleProductFieldChange}
        addSizeRow={addSizeRow}
        updateSizeRow={updateSizeRow}
        removeSizeRow={removeSizeRow}
        addAddOnRow={addAddOnRow}
        updateAddOnRow={updateAddOnRow}
        removeAddOnRow={removeAddOnRow}
        onSave={handleSaveProduct}
        onClose={closeProductModal}
        saving={saving}
      />
    </div>
  );
}