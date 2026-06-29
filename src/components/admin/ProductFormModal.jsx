// ── مودال افزودن / ویرایش محصول ────────────────────────────────────────────────
export default function ProductFormModal({
  open,
  editingProduct,
  productForm,
  onFieldChange,
  addSizeRow,
  updateSizeRow,
  removeSizeRow,
  addAddOnRow,
  updateAddOnRow,
  removeAddOnRow,
  onSave,
  onClose,
  saving,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-[1.8rem] p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-black">
            {editingProduct ? "ویرایش محصول" : "افزودن محصول جدید"}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <i className="fa-solid fa-xmark text-xl" />
          </button>
        </div>

        <form onSubmit={onSave} className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-1">نام محصول</label>
            <input
              type="text"
              value={productForm.name}
              onChange={(e) => onFieldChange("name", e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 px-3 outline-none focus:ring-2 focus:ring-[#0b7a52]"
              placeholder="مثلا لاته"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-bold mb-1">قیمت پایه (تومان)</label>
              <input
                type="number"
                value={productForm.basePrice}
                onChange={(e) => onFieldChange("basePrice", e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 px-3 outline-none focus:ring-2 focus:ring-[#0b7a52]"
                placeholder="۱۹۰۰۰۰"
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-1">دسته‌بندی</label>
              <input
                type="text"
                value={productForm.category}
                onChange={(e) => onFieldChange("category", e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2 px-3 outline-none focus:ring-2 focus:ring-[#0b7a52]"
                placeholder="مثلا نوشیدنی گرم"
              />
            </div>
          </div>

          {/* سایزها */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold">سایزها (اختیاری)</label>
              <button type="button" onClick={addSizeRow} className="text-[#0b7a52] text-sm font-bold">
                + افزودن سایز
              </button>
            </div>
            <div className="space-y-2">
              {productForm.sizes.map((size, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    value={size.name}
                    onChange={(e) => updateSizeRow(i, "name", e.target.value)}
                    placeholder="نام سایز (مثلا Large)"
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl py-2 px-3 outline-none focus:ring-2 focus:ring-[#0b7a52]"
                  />
                  <input
                    type="number"
                    value={size.priceImpact}
                    onChange={(e) => updateSizeRow(i, "priceImpact", e.target.value)}
                    placeholder="افزایش قیمت"
                    className="w-32 bg-gray-50 border border-gray-200 rounded-xl py-2 px-3 outline-none focus:ring-2 focus:ring-[#0b7a52]"
                  />
                  <button type="button" onClick={() => removeSizeRow(i)} className="text-red-500 px-2">
                    <i className="fa-solid fa-trash" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* افزودنی‌ها */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-bold">افزودنی‌ها (اختیاری)</label>
              <button type="button" onClick={addAddOnRow} className="text-[#0b7a52] text-sm font-bold">
                + افزودن مورد
              </button>
            </div>
            <div className="space-y-2">
              {productForm.addOns.map((addOn, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    type="text"
                    value={addOn.name}
                    onChange={(e) => updateAddOnRow(i, "name", e.target.value)}
                    placeholder="نام افزودنی (مثلا سیروپ وانیل)"
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl py-2 px-3 outline-none focus:ring-2 focus:ring-[#0b7a52]"
                  />
                  <input
                    type="number"
                    value={addOn.price}
                    onChange={(e) => updateAddOnRow(i, "price", e.target.value)}
                    placeholder="قیمت"
                    className="w-32 bg-gray-50 border border-gray-200 rounded-xl py-2 px-3 outline-none focus:ring-2 focus:ring-[#0b7a52]"
                  />
                  <button type="button" onClick={() => removeAddOnRow(i)} className="text-red-500 px-2">
                    <i className="fa-solid fa-trash" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold transition"
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 py-3 rounded-2xl bg-[#0b7a52] hover:bg-[#086743] text-white font-bold transition disabled:opacity-60"
            >
              {saving ? "در حال ذخیره..." : "ذخیره محصول"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
