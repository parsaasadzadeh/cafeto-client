"use client";

import { useState } from "react";
import { authService } from "../services/api";

/**
 * مودال نام کاربر.
 * دو حالت دارد:
 *  - حالت اول (isEdit=false): کاربر اسم ندارد، نمی‌تواند مودال را ببندد.
 *  - حالت ویرایش (isEdit=true): از قبل اسم دارد، می‌خواهد عوض کند، دکمه‌ی انصراف دارد.
 *
 * هر دو حالت همان authService.completeProfile را صدا می‌زنند،
 * چون منطق سرور برای هر دو یکیست.
 */
export default function NameModal({ onComplete, isEdit = false, initialName = "", onCancel }) {
  const [name, setName] = useState(initialName);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");
    if (name.trim().length < 2) {
      setError("نام باید حداقل ۲ کاراکتر باشد.");
      return;
    }
    try {
      setLoading(true);
      const res = await authService.completeProfile(name.trim());
      localStorage.setItem("token", res.token);
      localStorage.setItem("userName", res.user.name);
      onComplete(res.user.name);
    } catch (err) {
      setError(err.message || "خطایی رخ داد، دوباره امتحان کن.");
    } finally {
      setLoading(false);
    }
  };

  return (
    // backdrop — در حالت اول کلیک کاری نمی‌کند (نمی‌تواند رد شود)
    // در حالت ویرایش، کلیک روی backdrop معادل انصراف است
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={isEdit ? onCancel : undefined}
    >
      <div
        className="bg-white w-full sm:max-w-md sm:mx-4 rounded-t-[2rem] sm:rounded-[2rem] p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-16 h-16 rounded-[1.2rem] bg-[#0b7a52]/10 text-[#0b7a52] flex items-center justify-center text-2xl mx-auto mb-5">
          <i className={`fa-solid ${isEdit ? "fa-pen" : "fa-user-pen"}`} />
        </div>

        <h2 className="text-2xl font-black text-gray-900 text-center mb-1">
          {isEdit ? "تغییر نام" : "یه قدم مونده!"}
        </h2>
        <p className="text-gray-500 text-center text-base leading-7 mb-7">
          {isEdit ? (
            "اسم جدیدت رو وارد کن."
          ) : (
            <>
              اسمت رو بنویس تا بتونی وارد پنلت بشی.
              <br />
              <span className="text-sm text-gray-400">فقط یه بار پرسیده میشه.</span>
            </>
          )}
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl text-sm font-bold text-center mb-4">
            {error}
          </div>
        )}

        <div className="bg-[#f8f8f8] border border-gray-200 rounded-[1.4rem] h-16 px-5 flex items-center gap-3 mb-4 focus-within:ring-2 focus-within:ring-[#0b7a52] focus-within:border-[#0b7a52] transition">
          <i className="fa-solid fa-user text-gray-400 text-lg flex-shrink-0" />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !loading && handleSubmit()}
            placeholder="مثلاً: علی رضایی"
            className="w-full bg-transparent outline-none text-lg text-gray-800 placeholder:text-gray-400"
            autoFocus
            maxLength={40}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`w-full h-14 rounded-[1.2rem] text-white text-lg font-black transition-all
            ${loading ? "bg-gray-300 cursor-not-allowed" : "bg-[#0b7a52] hover:bg-[#086743] active:scale-[0.98]"}`}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <i className="fa-solid fa-circle-notch fa-spin" />
              در حال ذخیره...
            </span>
          ) : isEdit ? (
            "ذخیره"
          ) : (
            "ورود به پنل ☕"
          )}
        </button>

        {isEdit && (
          <button
            onClick={onCancel}
            disabled={loading}
            className="w-full h-12 mt-2 rounded-[1.2rem] text-gray-500 font-bold hover:bg-gray-50 transition"
          >
            انصراف
          </button>
        )}
      </div>
    </div>
  );
}