// ── سایدبار دسکتاپ ─────────────────────────────────────────────────────────────
export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="hidden lg:flex lg:w-72 bg-[#242424] text-white flex-col justify-between p-6">
      <div>
        <div className="flex items-center gap-3 mb-10">
          <div className="w-12 h-12 rounded-2xl bg-[#0b7a52] flex items-center justify-center text-xl">
            <i className="fa-solid fa-mug-hot" />
          </div>
          <div>
            <h1 className="text-xl font-black">کافیتو</h1>
            <p className="text-sm text-gray-400">پنل مدیریت کافه</p>
          </div>
        </div>
        <nav className="space-y-3">
          <button
            onClick={() => setActiveTab("orders")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-right transition ${
              activeTab === "orders" ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/10"
            }`}
          >
            <i className="fa-solid fa-table-list" />
            <span className="font-medium">سفارش‌ها</span>
          </button>
          <button
            onClick={() => setActiveTab("menu")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-right transition ${
              activeTab === "menu" ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/10"
            }`}
          >
            <i className="fa-solid fa-mug-saucer" />
            <span>منوی کافه</span>
          </button>
          <button
            onClick={() => setActiveTab("customers")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-right transition ${
              activeTab === "customers" ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/10"
            }`}
          >
            <i className="fa-solid fa-users" />
            <span>مشتری‌ها</span>
          </button>
        </nav>
      </div>
      <div className="border-t border-white/10 pt-6">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#0b7a52] flex items-center justify-center font-bold">م</div>
          <div>
            <p className="font-bold">مدیر کافه</p>
            <p className="text-xs text-gray-400"></p>
          </div>
        </div>
      </div>
    </aside>
  );
}
