// ── مپینگ رنگ و متن وضعیت سفارش ────────────────────────────────────────────────
export function getStatusDetails(status) {
  switch (status) {
    case "جدید":
      return { text: "جدید", class: "bg-orange-100 text-orange-700" };
    case "در حال آماده‌سازی":
      return { text: "در حال آماده‌سازی", class: "bg-yellow-100 text-yellow-700" };
    case "آماده تحویل":
      return { text: "آماده تحویل", class: "bg-blue-100 text-blue-700" };
    case "تکمیل شده":
      return { text: "تکمیل شده", class: "bg-green-100 text-green-700" };
    default:
      return { text: status, class: "bg-gray-100 text-gray-700" };
  }
}