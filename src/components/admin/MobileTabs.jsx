// ── تب‌های موبایل ──────────────────────────────────────────────────────────────
export default function MobileTabs({ activeTab, setActiveTab }) {
  return (
    <div className="lg:hidden flex gap-2 overflow-x-auto pb-1">
      {["orders", "menu", "customers"].map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-4 py-2 rounded-xl whitespace-nowrap font-bold ${
            activeTab === tab ? "bg-[#0b7a52] text-white" : "bg-gray-100 text-gray-700"
          }`}
        >
          {tab === "orders" ? "سفارش‌ها" : tab === "menu" ? "منوی کافه" : "مشتری‌ها"}
        </button>
      ))}
    </div>
  );
}
