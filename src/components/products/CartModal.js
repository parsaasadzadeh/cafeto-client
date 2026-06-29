"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// ── مودال سبد خرید ────────────────────────────────────────────────────────────
export default function CartModal({ cart, onClose, onRemove, onSubmit, isLoggedIn }) {
  const [tableNumber, setTableNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const total = cart.reduce((acc, item) => acc + item.itemTotal, 0);

  const handleSubmit = async () => {
    setError("");
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }
    if (!tableNumber.trim()) {
      setError("لطفاً شماره میز را وارد کنید.");
      return;
    }
    try {
      setLoading(true);
      await onSubmit(tableNumber);
    } catch (err) {
      setError(err.message || "خطا در ثبت سفارش");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-[80] overflow-y-auto">
      <div className="max-w-3xl mx-auto min-h-screen bg-white">
        {/* هدر */}
        <div className="flex items-center justify-between px-4 py-5 border-b border-gray-200 sticky top-0 bg-white z-10">
          <button
            onClick={onClose}
            className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 text-2xl text-gray-700 flex items-center justify-center transition"
          >
            <i className="fa-solid fa-xmark" />
          </button>
          <h2 className="text-3xl font-black">سبد خرید</h2>
          <div className="w-12" />
        </div>

        <div className="p-4 md:p-6">
          {/* آیتم‌های سبد */}
          {cart.length === 0 ? (
            <div className="text-center py-16 text-gray-400 text-xl">
              سبد خالیه! یه چیزی انتخاب کن ☕
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-[#f8f8f8] rounded-[1.2rem] p-4"
                >
                  <button
                    onClick={() => onRemove(index)}
                    className="w-9 h-9 rounded-full bg-red-100 text-red-500 hover:bg-red-200 flex items-center justify-center transition"
                  >
                    <i className="fa-solid fa-trash-can text-sm" />
                  </button>
                  <div className="text-right flex-1 mx-4">
                    <p className="font-bold text-gray-900 text-lg">
                      {item.productName}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      {item.size && `سایز: ${item.size}`}
                      {item.addOns?.length > 0 &&
                        ` • ${item.addOns.join("، ")}`}
                    </p>
                  </div>
                  <span className="font-black text-gray-900 text-lg whitespace-nowrap">
                    {item.itemTotal.toLocaleString("fa-IR")} تومان
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* فوتر سبد */}
          <div className="border-t border-gray-200 mt-6 pt-6 text-center">
            <p className="text-3xl font-black mb-6">
              قیمت نهایی سفارش:{" "}
              <span className="text-[#0b7a52]">
                {total.toLocaleString("fa-IR")} تومان
              </span>
            </p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl text-sm font-bold mb-4">
                {error}
              </div>
            )}

            {!isLoggedIn && (
              <div className="bg-amber-50 border border-amber-200 text-amber-700 p-3 rounded-xl text-sm font-bold mb-4">
                برای ثبت سفارش ابتدا وارد حساب کاربری شو
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
              <input
                type="number"
                inputMode="numeric"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                placeholder="شماره میز"
                className="h-14 rounded-xl bg-gray-100 px-4 text-lg outline-none text-right focus:ring-2 focus:ring-[#0b7a52] transition"
              />
              <button
                onClick={handleSubmit}
                disabled={loading || cart.length === 0}
                className={`h-14 rounded-xl text-xl font-bold transition ${
                  loading || cart.length === 0
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-[#0b7a52] text-white hover:bg-[#086743] active:scale-[0.98]"
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <i className="fa-solid fa-circle-notch fa-spin" />
                    در حال ثبت...
                  </span>
                ) : isLoggedIn ? (
                  "فراخوان گارسون 🔔"
                ) : (
                  "ورود و ثبت سفارش"
                )}
              </button>
            </div>

            <p className="text-gray-500 text-base mt-4">
              ابتدا شماره میز را وارد کنید.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}