// ── بخش معرفی (سمت راست/چپ، بدون منطق) ────────────────────────────────────────
export default function LoginHero() {
  return (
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
  );
}