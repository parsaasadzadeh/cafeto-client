// ── کارت آمار ──────────────────────────────────────────────────────────────────
export default function StatCard({ icon, color, label, value }) {
  const colorMap = {
    blue: "bg-blue-50 text-blue-600",
    yellow: "bg-yellow-50 text-yellow-600",
    green: "bg-green-50 text-green-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };
  return (
    <div className="bg-white rounded-[1.6rem] p-5 soft-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">{label}</p>
          <h3 className="text-3xl font-black mt-2">{value}</h3>
        </div>
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl ${colorMap[color]}`}>
          <i className={`fa-solid ${icon}`} />
        </div>
      </div>
    </div>
  );
}
