"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { orderService } from "../../../services/api";
import { parseJwt } from "../../../lib/parseJwt";
import { getStatusDetails } from "../../../lib/orderStatus";
import NameModal from "../../../components/NameModal";

export default function Page() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState({ name: "", phone: "" });
  const [loading, setLoading] = useState(true);
  const [needsProfile, setNeedsProfile] = useState(false); // مودال اجباری (بار اول)
  const [showEditName, setShowEditName] = useState(false); // مودال اختیاری (تغییر نام)

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
      return;
    }

    const decoded = parseJwt(token);
    if (!decoded) {
      localStorage.clear();
      router.push("/login");
      return;
    }

    const hasName = decoded.name && decoded.name.trim() !== "";

    if (!hasName) {
      setNeedsProfile(true);
      setLoading(false);
      return;
    }

    setUser({
      name: decoded.name,
      phone: localStorage.getItem("phone") || "",
    });

    fetchOrders();
  }, [router]);

  const fetchOrders = async () => {
    try {
      const data = await orderService.getMyOrders();
      setOrders(data);
    } catch (err) {
      console.error("خطا در واکشی سفارشات:", err);
    } finally {
      setLoading(false);
    }
  };

  // بعد از تکمیل پروفایل (بار اول): مودال رو ببند، پنل رو نشون بده
  const handleProfileComplete = (name) => {
    setUser((prev) => ({ ...prev, name }));
    setNeedsProfile(false);
    setLoading(true);
    fetchOrders();
  };

  // بعد از تغییر نام (دکمه‌ی کنار اسم): فقط اسم رو آپدیت کن، چیز دیگه‌ای عوض نشه
  const handleNameUpdated = (name) => {
    setUser((prev) => ({ ...prev, name }));
    setShowEditName(false);
  };

  const totalOrdersCount = orders.length;
  const totalSpent = orders.reduce((acc, curr) => acc + curr.totalAmount, 0);
  const activeOrdersCount = orders.filter((o) => o.status !== "تکمیل شده").length;

  if (loading && !needsProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-bold text-gray-600">
        در حال بارگذاری اطلاعات پنل... ☕
      </div>
    );
  }

  return (
    <div className="text-gray-800 antialiased">
      {/* مودال تکمیل پروفایل - فقط بار اول، اجباری */}
      {needsProfile && <NameModal onComplete={handleProfileComplete} />}

      {/* مودال تغییر نام - اختیاری، با دکمه‌ی انصراف */}
      {showEditName && (
        <NameModal
          isEdit
          initialName={user.name}
          onComplete={handleNameUpdated}
          onCancel={() => setShowEditName(false)}
        />
      )}

      <main
        className={`min-h-screen px-4 py-6 md:px-6 lg:px-10 transition-all duration-300
          ${needsProfile ? "pointer-events-none select-none blur-sm brightness-75" : ""}`}
      >
        <div className="max-w-7xl mx-auto space-y-6">
          {/* هدر */}
          <section className="bg-[#2a2a2a] rounded-[2rem] p-6 md:p-8 text-white soft-shadow overflow-hidden relative">
            <div className="absolute left-0 top-0 w-56 h-56 bg-[#0b7a52]/20 rounded-full blur-3xl" />
            <div className="absolute right-0 bottom-0 w-48 h-48 bg-white/5 rounded-full blur-3xl" />

            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-[1.5rem] bg-white text-[#0b7a52] flex items-center justify-center text-3xl font-black">
                  {user.name?.[0] || "م"}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <h1 className="text-3xl md:text-4xl font-black">{user.name}</h1>
                    <span className="px-4 py-2 rounded-full bg-[#0b7a52] text-white text-sm font-bold">
                      مشتری کافیتو
                    </span>
                    {/* دکمه‌ی تغییر نام - کنار اسم */}
                    <button
                      onClick={() => setShowEditName(true)}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-200 text-sm font-bold transition"
                    >
                      <i className="fa-solid fa-pen text-xs" />
                      تغییر نام
                    </button>
                  </div>
                  <p className="text-gray-300 text-lg">شماره موبایل: {user.phone || "ثبت نشده"}</p>
                  <p className="text-gray-400 mt-2">
                    خوش برگشتی! این خلاصه‌ای از فعالیت واقعی تو در کافیتوئه.
                  </p>
                </div>
              </div>

              <div className="w-full lg:w-auto grid grid-cols-2 gap-3">
                <div className="glass rounded-[1.4rem] px-5 py-4 text-center border border-white/10 bg-white/5">
                  <p className="text-sm text-gray-200 mb-1">وضعیت حساب</p>
                  <p className="text-xl font-black text-[#98ffbf]">فعال</p>
                </div>
                <button
                  onClick={() => { localStorage.clear(); router.push("/login"); }}
                  className="glass rounded-[1.4rem] px-5 py-4 text-center border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-300 transition"
                >
                  <p className="text-sm mb-1">خروج از حساب</p>
                  <i className="fa-solid fa-arrow-right-from-bracket mt-1" />
                </button>
              </div>
            </div>
          </section>

          {/* کارت‌های آماری */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            <div className="bg-white rounded-[1.8rem] p-5 card-shadow border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-[1rem] bg-[#0b7a52]/10 text-[#0b7a52] flex items-center justify-center text-2xl">
                  <i className="fa-solid fa-mug-saucer" />
                </div>
              </div>
              <p className="text-gray-500 text-sm mb-2">تعداد کل سفارش‌ها</p>
              <h3 className="text-3xl font-black text-gray-900">{totalOrdersCount} سفارش</h3>
              <p className="text-gray-400 text-sm mt-2">ثبت شده در سیستم کافیتو</p>
            </div>

            <div className="bg-white rounded-[1.8rem] p-5 card-shadow border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-[1rem] bg-orange-100 text-orange-500 flex items-center justify-center text-2xl">
                  <i className="fa-solid fa-bag-shopping" />
                </div>
                {activeOrdersCount > 0 && (
                  <span className="text-sm text-orange-500 font-bold">در حال آماده‌سازی</span>
                )}
              </div>
              <p className="text-gray-500 text-sm mb-2">سفارش‌های فعال فعلی</p>
              <h3 className="text-3xl font-black text-gray-900">{activeOrdersCount} سفارش</h3>
              <p className="text-gray-400 text-sm mt-2">در حال پردازش توسط باریستا</p>
            </div>

            <div className="bg-white rounded-[1.8rem] p-5 card-shadow border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 rounded-[1rem] bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl">
                  <i className="fa-solid fa-wallet" />
                </div>
              </div>
              <p className="text-gray-500 text-sm mb-2">مجموع پرداختی شما</p>
              <h3 className="text-3xl font-black text-gray-900">
                {totalSpent.toLocaleString("fa-IR")} تومان
              </h3>
              <p className="text-gray-400 text-sm mt-2">کل مبالغ فاکتورهای شما</p>
            </div>
          </section>

          {/* لیست سفارش‌ها */}
          <section className="grid grid-cols-1 gap-6">
            <div className="bg-white rounded-[2rem] p-6 soft-shadow border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-black text-gray-900">سفارش‌های اخیر شما</h2>
                  <p className="text-gray-500 mt-1">
                    لیست دقیق سفارش‌های ثبت شده به همراه وضعیت لحظه‌ای فاکتورها
                  </p>
                </div>
                <button
                  onClick={() => router.push("/menu")}
                  className="px-5 h-12 rounded-xl bg-[#0b7a52] text-white font-bold hover:bg-[#086743] transition flex items-center gap-2"
                >
                  <i className="fa-solid fa-plus text-sm" />
                  ثبت سفارش جدید
                </button>
              </div>

              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="text-center py-10 text-gray-400 text-lg">
                    هنوز هیچ سفارشی ثبت نکرده‌اید! منو رو باز کن و اولین سفارش رو ثبت کن ☕
                  </div>
                ) : (
                  orders.map((order) => {
                    const statusInfo = getStatusDetails(order.status);
                    const itemsTitle = order.items
                      .map((item) => `${item.productName} (${item.size || "عادی"})`)
                      .join(" + ");
                    const orderDate = new Date(order.createdAt).toLocaleDateString("fa-IR");

                    return (
                      <div
                        key={order._id}
                        className="border border-gray-100 rounded-[1.4rem] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#fcfcfc]"
                      >
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">
                            {itemsTitle || "سفارش کافه"}
                          </h3>
                          <p className="text-gray-500 mt-1">
                            میز شماره {order.tableNumber} • ثبت‌شده در تاریخ {orderDate}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className={`px-4 py-2 rounded-full text-sm font-bold ${statusInfo.class}`}>
                            {statusInfo.text}
                          </span>
                          <span className="text-lg font-black text-gray-900">
                            {order.totalAmount.toLocaleString("fa-IR")} تومان
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}