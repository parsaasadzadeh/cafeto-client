import { STATUS_LIST, formatPrice } from "@/lib/admin-format";
import StatCard from "./StatCard";
import OrderCard from "./OrderCard";

// ── تب سفارش‌ها (هدر + آمار + فیلتر + لیست) ────────────────────────────────────
export default function OrdersTab({
  orders,
  totalSales,
  loading,
  statusFilter,
  setStatusFilter,
  onRefresh,
  onStatusChange,
}) {
  const filteredOrders =
    statusFilter === "همه" ? orders : orders.filter((o) => o.status === statusFilter);

  const counts = {
    "جدید": orders.filter((o) => o.status === "جدید").length,
    "در حال آماده‌سازی": orders.filter((o) => o.status === "در حال آماده‌سازی").length,
    "آماده تحویل": orders.filter((o) => o.status === "آماده تحویل").length,
  };

  return (
    <>
      <section className="bg-white rounded-[1.8rem] p-5 md:p-6 soft-shadow flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-gray-900">مدیریت سفارش‌ها</h2>
          <p className="text-gray-500 mt-2">در این بخش می‌توانید سفارش‌های امروز را مدیریت کنید.</p>
        </div>
        <button
          onClick={onRefresh}
          className="bg-[#0b7a52] hover:bg-[#086743] text-white px-5 py-3 rounded-2xl font-bold transition"
        >
          بروزرسانی سفارش‌ها
        </button>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon="fa-basket-shopping" color="blue" label="کل سفارش‌های امروز" value={orders.length} />
        <StatCard icon="fa-mug-hot" color="yellow" label="در حال آماده‌سازی" value={counts["در حال آماده‌سازی"]} />
        <StatCard icon="fa-circle-check" color="green" label="آماده تحویل" value={counts["آماده تحویل"]} />
        <StatCard icon="fa-wallet" color="emerald" label="فروش امروز" value={`${formatPrice(totalSales)} تومان`} />
      </section>

      <section className="bg-white rounded-[1.8rem] p-4 md:p-6 soft-shadow">
        <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between mb-5">
          <h3 className="text-xl font-black text-gray-900">لیست سفارش‌ها</h3>
          <div className="flex flex-wrap gap-2">
            {["همه", ...STATUS_LIST].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-4 py-2 rounded-xl font-bold transition ${
                  statusFilter === s
                    ? "bg-[#0b7a52] text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {loading && <p className="text-gray-500 text-center py-6">در حال بارگذاری...</p>}
        {!loading && filteredOrders.length === 0 && (
          <p className="text-gray-500 text-center py-6">سفارشی یافت نشد</p>
        )}
        {!loading && filteredOrders.length > 0 && (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <OrderCard key={order._id} order={order} onStatusChange={onStatusChange} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
