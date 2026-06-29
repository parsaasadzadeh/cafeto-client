import { STATUS_LIST, STATUS_STYLE, formatPrice, formatDateTime } from "@/lib/admin-format";

// ── کارت یک سفارش ──────────────────────────────────────────────────────────────
export default function OrderCard({ order, onStatusChange }) {
  const itemsLabel = order.items?.map((it) => `${it.productName} ×${it.quantity}`).join("، ");
  return (
    <div className="border border-gray-200 rounded-2xl p-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-3">
        <div>
          <h4 className="font-black text-lg">{order.user?.name || "بدون نام"}</h4>
          <p className="text-sm text-gray-500">
            {order.user?.phone} — میز {order.tableNumber} — {formatDateTime(order.createdAt)}
          </p>
        </div>
        <span className={`${STATUS_STYLE[order.status]} px-3 py-1 rounded-full text-xs font-bold self-start`}>
          {order.status}
        </span>
      </div>
      <div className="bg-gray-50 rounded-xl p-3 text-sm mb-3">
        <p className="text-gray-500 mb-1">آیتم‌ها</p>
        <p className="font-bold">{itemsLabel || "—"}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-black text-[#0b7a52]">{formatPrice(order.totalAmount)} تومان</p>
        <div className="flex flex-wrap gap-2">
          {STATUS_LIST.map((s) => (
            <button
              key={s}
              onClick={() => onStatusChange(order._id, s)}
              disabled={order.status === s}
              className={`px-3 py-2 rounded-xl text-sm font-bold transition ${
                order.status === s
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
