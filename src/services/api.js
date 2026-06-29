// services/api.js

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ;

const getToken = () => localStorage.getItem("token");

// ── Auth ──────────────────────────────────────────────────────────────────────
export const authService = {
  sendOtp: async (phone) => {
    const response = await fetch(`${BASE_URL}/auth/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "خطا در ارسال کد");
    return data;
  },

  verifyOtp: async (phone, otp) => {
    const response = await fetch(`${BASE_URL}/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, otp }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "کد نامعتبر است");
    return data;
  },

  // ثبت نام — ارسال name به سرور و دریافت توکن جدید
  completeProfile: async (name) => {
    const response = await fetch(`${BASE_URL}/auth/complete-profile`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify({ name }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "خطا در ذخیره اطلاعات");
    return data;
  },
};

// ── Menu ──────────────────────────────────────────────────────────────────────
export const menuService = {
  // دریافت لیست محصولات — بدون نیاز به توکن (عمومی)
  getMenu: async () => {
    const response = await fetch(`${BASE_URL}/menu`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "خطا در دریافت منو");
    return data;
  },

  // افزودن محصول جدید — فقط ادمین
  addMenuItem: async (product) => {
    const response = await fetch(`${BASE_URL}/menu`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(product),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "خطا در افزودن محصول");
    return data;
  },

  // ویرایش محصول — فقط ادمین
  updateMenuItem: async (id, product) => {
    const response = await fetch(`${BASE_URL}/menu/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify(product),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "خطا در ویرایش محصول");
    return data;
  },

  // حذف محصول — فقط ادمین
  deleteMenuItem: async (id) => {
    const response = await fetch(`${BASE_URL}/menu/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "خطا در حذف محصول");
    return data;
  },
};

// ── Orders ────────────────────────────────────────────────────────────────────
export const orderService = {
  // ثبت سفارش جدید
  createOrder: async ({ tableNumber, items, totalAmount }) => {
    const response = await fetch(`${BASE_URL}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify({ tableNumber, items, totalAmount }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "خطا در ثبت سفارش");
    return data;
  },

  // دریافت سفارشات کاربر جاری
  getMyOrders: async () => {
    const response = await fetch(`${BASE_URL}/orders`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "خطا در دریافت سفارشات");
    return data;
  },
};

// ── Admin ──────────────────────────────────────────────────────────────────────
export const adminService = {
  // اطلاعات داشبورد امروز (تعداد سفارش، فروش، لیست سفارش‌ها)
  getDashboard: async () => {
    const response = await fetch(`${BASE_URL}/admin/dashboard`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "خطا در دریافت اطلاعات داشبورد");
    return data;
  },

  // لیست مشتری‌ها
  getCustomers: async () => {
    const response = await fetch(`${BASE_URL}/admin/customers`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "خطا در دریافت مشتری‌ها");
    return data;
  },

  // تغییر وضعیت سفارش
  updateOrderStatus: async (orderId, status) => {
    const response = await fetch(`${BASE_URL}/admin/orders/${orderId}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getToken()}`,
      },
      body: JSON.stringify({ status }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "خطا در تغییر وضعیت سفارش");
    return data;
  },
};