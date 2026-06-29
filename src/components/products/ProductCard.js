"use client";

// ── کامپوننت آیتم محصول ──────────────────────────────────────────────────────
export default function ProductCard({ product, onShowDetail }) {
  return (
    <div className="bg-white border border-gray-200 rounded-[1.8rem] p-4 soft-shadow">
      <div className="flex flex-row-reverse items-start gap-4">
        <div className="w-32 h-32 rounded-[1rem] bg-gray-100 border border-gray-200 flex items-center justify-center shrink-0 overflow-hidden relative">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <i className="fa-solid fa-mug-hot text-4xl text-gray-300" />
          )}
        </div>
        <div className="flex-1 text-right">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            {product.name}
          </h3>
          {product.category && (
            <span className="inline-block px-3 py-1 rounded-full bg-gray-100 text-gray-500 text-sm mb-2">
              {product.category}
            </span>
          )}
          <p className="text-gray-600 text-xl mt-1">
            از{" "}
            <span className="font-medium">
              {product.basePrice.toLocaleString("fa-IR")} تومان
            </span>
          </p>
        </div>
      </div>
      <button
        onClick={() => onShowDetail(product)}
        className="mt-4 w-full h-14 rounded-[1rem] bg-gray-100 text-gray-600 text-xl hover:bg-gray-200 transition font-bold"
      >
        مشاهده جزئیات و افزودنی‌ها
      </button>
    </div>
  );
}