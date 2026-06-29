"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation"; // برای ریدایرکت در نکست 16
import { authService } from "../../../services/api"; // آدرس ایمپورت رو چک کن

export default function Page() {
  const router = useRouter();
  
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [showCode, setShowCode] = useState(false);
  const [sent, setSent] = useState(false);
  const [shake, setShake] = useState(false);
  
  // استیت‌های جدید برای مدیریت API
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const phoneInputRef = useRef(null);

  // تابع ارسال کد تایید
  const handleRequestOtp = async () => {
    setError(""); // پاک کردن خطاهای قبلی
    
    // ولیدیشن ساده شماره موبایل
    if (phone.trim() === "" || phone.length < 10) {
      phoneInputRef.current?.focus();
      setShake(true);
      setTimeout(() => setShake(false), 1500);
      setError("لطفاً یک شماره موبایل معتبر وارد کنید.");
      return;
    }

    try {
      setLoading(true);
      // فراخوانی API ارسال کد
      await authService.sendOtp(phone);
      
      setShowCode(true);
      setSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // تابع تایید کد و ورود
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (code.trim() === "") {
      setError("لطفاً کد تایید را وارد کنید.");
      return;
    }

    try {
      setLoading(true);
      // فراخوانی API تایید کد
// در handleSubmit، بعد از verifyOtp:
const response = await authService.verifyOtp(phone, code);

localStorage.setItem("token", response.token);
localStorage.setItem("userRole", response.user.role);
// ذخیره name از سرور، نه از کاربر
if (response.user.name) {
  localStorage.setItem("userName", response.user.name);
}

if (response.user.role === "admin") {
  router.push("/admin/dashboard");
} else {
  // چه اسم داشته باشه چه نه، همیشه به paneluser بره
  // خود paneluser تصمیم می‌گیره
  router.push("/paneluser");
}
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* بخش معرفی (بدون تغییر) */}
        <section className="bg-[#2a2a2a] rounded-[2.2rem] p-8 md:p-10 text-white hero-shadow flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-white text-[#0b7a52] flex items-center justify-center text-2xl">
                <i className="fa-solid fa-mug-hot" />
              </div>
              <div>
                <h1 className="text-3xl font-black">کافیتو</h1>
                <p className="text-gray-300">ورود به حساب کاربری</p>
              </div>
            </div>
            <h2 className="text-3xl md:text-4xl font-black leading-relaxed mb-4">
              طعم آرامش، فقط چند قدم تا ورود
            </h2>
            <p className="text-lg text-gray-200 leading-9">
              برای ورود به حساب کاربری، شماره موبایل خود را وارد کنید.
              کد تأیید برای شما ارسال می‌شود و می‌توانید خیلی سریع وارد کافیتو شوید.
            </p>
          </div>
          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-3 text-gray-200">
              <i className="fa-solid fa-circle-check text-[#7CFFB2]" />
              <span>ورود سریع و امن</span>
            </div>
            <div className="flex items-center gap-3 text-gray-200">
              <i className="fa-solid fa-circle-check text-[#7CFFB2]" />
              <span>ثبت سفارش آسان</span>
            </div>
            <div className="flex items-center gap-3 text-gray-200">
              <i className="fa-solid fa-circle-check text-[#7CFFB2]" />
              <span>هماهنگ با فضای کافیتو</span>
            </div>
          </div>
        </section>

        {/* فرم ورود */}
        <section className="bg-white rounded-[2.2rem] p-6 md:p-8 soft-shadow flex flex-col justify-center">
          <div className="mb-8 text-center md:text-right">
            <h3 className="text-3xl font-black text-gray-900">ورود / ثبت‌نام</h3>
            <p className="text-gray-500 mt-3 text-lg leading-8">
              شماره موبایل خود را وارد کنید تا کد تأیید برایتان ارسال شود.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* نمایش ارور */}
            {error && (
              <div className="bg-red-50 text-red-500 p-3 rounded-xl text-sm font-bold text-center">
                {error}
              </div>
            )}

            {/* شماره موبایل */}
            <div>
              <label className="block text-gray-700 font-bold mb-3 text-lg">
                شماره موبایل
              </label>
              <div
                className={`bg-[#f8f8f8] border rounded-[1.4rem] h-16 px-4 flex items-center gap-3 transition focus-within:ring-2 focus-within:ring-[#0b7a52] ${
                  shake ? "ring-2 ring-red-400 border-red-300" : "border-gray-200"
                }`}
              >
                <i className="fa-solid fa-phone text-gray-400 text-lg" />
                <input
                  ref={phoneInputRef}
                  id="phoneInput"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  disabled={showCode} // اگر کد اومد، موبایل قفل بشه
                  placeholder="مثلاً 09123456789"
                  className="w-full bg-transparent outline-none text-lg text-gray-800 placeholder:text-gray-400 disabled:opacity-50"
                />
              </div>
            </div>

            {/* دکمه تایید */}
            {!showCode && (
              <button
                type="button"
                onClick={handleRequestOtp}
                disabled={loading}
                className={`w-full h-16 rounded-[1.2rem] text-white text-xl font-bold transition ${
                  loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#0b7a52] hover:bg-[#086743]"
                }`}
              >
                {loading ? "درحال ارسال..." : "دریافت کد تایید"}
              </button>
            )}

            {/* باکس کد تایید */}
            <div
              className={`code-box overflow-hidden transition-all duration-300 ${
                showCode
                  ? "max-h-[400px] opacity-100"
                  : "max-h-0 opacity-0 pointer-events-none"
              }`}
            >
              <div className="pt-2 space-y-5">
                <div>
                  <label className="block text-gray-700 font-bold mb-3 text-lg">
                    کد ارسال‌شده
                  </label>
                  <div className="bg-[#f8f8f8] border border-gray-200 rounded-[1.4rem] h-16 px-4 flex items-center gap-3 focus-within:ring-2 focus-within:ring-[#0b7a52] transition">
                    <i className="fa-solid fa-shield-halved text-gray-400 text-lg" />
                    <input
                      id="codeInput"
                      type="text"
                      inputMode="numeric"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="کد تأیید را وارد کنید"
                      className="w-full bg-transparent outline-none text-lg text-gray-800 placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>کد برای شماره شما ارسال شد</span>
                  <button
                    type="button"
                    onClick={() => {
                        setShowCode(false);
                        setCode("");
                    }}
                    className="text-[#0b7a52] font-bold hover:underline"
                  >
                    ویرایش شماره
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full h-16 rounded-[1.2rem] text-white text-xl font-bold transition ${
                     loading ? "bg-gray-400 cursor-not-allowed" : "bg-[#2a2a2a] hover:bg-[#1f1f1f]"
                  }`}
                >
                  {loading ? "درحال بررسی..." : "ورود به کافیتو"}
                </button>
              </div>
            </div>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-100 text-center text-gray-500 leading-8">
            با ورود به کافیتو، شما شرایط و قوانین استفاده از خدمات را می‌پذیرید.
          </div>
        </section>
      </div>
    </main>
  );
}