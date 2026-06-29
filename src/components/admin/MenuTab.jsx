import { formatPrice } from "@/lib/admin-format";

// ── تب منو (هدر + لیست محصولات) ────────────────────────────────────────────────
export default function MenuTab({ menu, loading, onAddProduct, onEditProduct, onDeleteProduct }) {
  return (
    <>
      <section className="bg-white rounded-[1.8rem] p-5 md:p-6 soft-shadow flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-gray-900">مدیریت منو</h2>
          <p className="text-gray-500 mt-2">افزودن، ویرایش و حذف محصولات کافه</p>
        </div>
        <button
          onClick={onAddProduct}
          className="bg-[#0b7a52] hover:bg-[#086743] text-white px-5 py-3 rounded-2xl font-bold transition flex items-center gap-2"
        >
          <i className="fa-solid fa-plus" />
          افزودن محصول
        </button>
      </section>

      <section className="bg-white rounded-[1.8rem] p-4 md:p-6 soft-shadow">
        {loading && <p className="text-gray-500 text-center py-6">در حال بارگذاری...</p>}
        {!loading && menu.length === 0 && (
          <p className="text-gray-500 text-center py-6">هنوز محصولی ثبت نشده است</p>
        )}
        {!loading && menu.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {menu.map((product) => (
              <div key={product._id} className="border border-gray-200 rounded-2xl p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-black text-lg">{product.name}</h4>
                  {product.category && (
                    <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-lg">
                      {product.category}
                    </span>
                  )}
                </div>
                <p className="text-[#0b7a52] font-bold mb-3">{formatPrice(product.basePrice)} تومان</p>
                {product.sizes?.length > 0 && (
                  <div className="text-xs text-gray-500 mb-1">
                    سایزها: {product.sizes.map((s) => `${s.name} (+${formatPrice(s.priceImpact)})`).join("، ")}
                  </div>
                )}
                {product.addOns?.length > 0 && (
                  <div className="text-xs text-gray-500 mb-3">
                    افزودنی‌ها: {product.addOns.map((a) => `${a.name} (${formatPrice(a.price)})`).join("، ")}
                  </div>
                )}
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => onEditProduct(product)}
                    className="flex-1 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold transition"
                  >
                    ویرایش
                  </button>
                  <button
                    onClick={() => onDeleteProduct(product)}
                    className="flex-1 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 font-bold transition"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
