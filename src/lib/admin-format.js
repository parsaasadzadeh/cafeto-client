// ── ثابت‌ها و توابع فرمت مشترک پنل ادمین ───────────────────────────────────────

export const STATUS_LIST = ["جدید", "در حال آماده‌سازی", "آماده تحویل", "تکمیل شده"];

export const STATUS_STYLE = {
  "جدید": "bg-blue-50 text-blue-700",
  "در حال آماده‌سازی": "bg-yellow-50 text-yellow-700",
  "آماده تحویل": "bg-green-50 text-green-700",
  "تکمیل شده": "bg-gray-200 text-gray-700",
};

export function formatPrice(n) {
  if (n === undefined || n === null) return "۰";
  return n.toLocaleString("fa-IR");
}

export function formatDateTime(d) {
  if (!d) return "-";
  return new Date(d).toLocaleString("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
  });
}
