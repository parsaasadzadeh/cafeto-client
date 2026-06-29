import { formatDateTime } from "@/lib/admin-format";

// ── تب مشتری‌ها (هدر + جدول) ───────────────────────────────────────────────────
export default function CustomersTab({ customers, loading }) {
  return (
    <>
      <section className="bg-white rounded-[1.8rem] p-5 md:p-6 soft-shadow">
        <h2 className="text-2xl md:text-3xl font-black text-gray-900">مشتری‌ها</h2>
        <p className="text-gray-500 mt-2">لیست مشتری‌های ثبت‌نام‌شده در کافه</p>
      </section>
      <section className="bg-white rounded-[1.8rem] p-4 md:p-6 soft-shadow">
        {loading && <p className="text-gray-500 text-center py-6">در حال بارگذاری...</p>}
        {!loading && customers.length === 0 && (
          <p className="text-gray-500 text-center py-6">مشتری‌ای یافت نشد</p>
        )}
        {!loading && customers.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 border-b border-gray-100">
                  <th className="text-right py-4 px-3 font-bold">نام</th>
                  <th className="text-right py-4 px-3 font-bold">شماره تماس</th>
                  <th className="text-right py-4 px-3 font-bold">تاریخ عضویت</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {customers.map((c) => (
                  <tr key={c._id} className="hover:bg-gray-50 transition">
                    <td className="py-4 px-3 font-bold">{c.name || "—"}</td>
                    <td className="py-4 px-3">{c.phone}</td>
                    <td className="py-4 px-3 text-gray-500">{formatDateTime(c.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
