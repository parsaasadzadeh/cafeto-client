"use client";

import { useState } from "react";

// ── مودال جزئیات محصول ────────────────────────────────────────────────────────
export default function ProductModal({ product, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(
    product.sizes?.[0]?.name || ""
  );
  const [selectedAddOns, setSelectedAddOns] = useState([]);

  const toggleAddOn = (addOn) => {
    setSelectedAddOns((prev) =>
      prev.find((a) => a.name === addOn.name)
        ? prev.filter((a) => a.name !== addOn.name)
        : [...prev, addOn]
    );
  };

  const getSizePrice = () => {
    const size = product.sizes?.find((s) => s.name === selectedSize);
    return size?.priceImpact || 0;
  };

  const getAddOnsTotal = () =>
    selectedAddOns.reduce((acc, a) => acc + a.price, 0);

  const finalPrice = product.basePrice + getSizePrice() + getAddOnsTotal();

  const handleAdd = () => {
    onAddToCart({
      productId: product._id,
      productName: product.name,
      size: selectedSize,
      addOns: selectedAddOns.map((a) => a.name),
      quantity: 1,
      itemTotal: finalPrice,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-lg sm:mx-4 rounded-t-[2rem] sm:rounded-[2rem] p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* هدر مودال */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 transition"
          >
            <i className="fa-solid fa-xmark" />
          </button>
          <h2 className="text-2xl font-black text-gray-900">{product.name}</h2>
          <div className="w-10" />
        </div>

        {/* سایزها */}
        {product.sizes && product.sizes.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-700 mb-3 text-right">
              سایز
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size.name}
                  onClick={() => setSelectedSize(size.name)}
                  className={`py-3 rounded-[1rem] text-base font-bold border-2 transition ${
                    selectedSize === size.name
                      ? "bg-[#0b7a52] text-white border-[#0b7a52]"
                      : "bg-white text-gray-600 border-gray-200 hover:border-[#0b7a52]/40"
                  }`}
                >
                  {size.name}
                  {size.priceImpact > 0 && (
                    <span className="block text-xs mt-0.5 opacity-80">
                      +{size.priceImpact.toLocaleString("fa-IR")}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* افزودنی‌ها */}
        {product.addOns && product.addOns.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-700 mb-3 text-right">
              افزودنی‌ها
            </h3>
            <div className="space-y-2">
              {product.addOns.map((addOn) => {
                const isSelected = selectedAddOns.find(
                  (a) => a.name === addOn.name
                );
                return (
                  <button
                    key={addOn.name}
                    onClick={() => toggleAddOn(addOn)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-[1rem] border-2 transition ${
                      isSelected
                        ? "bg-[#0b7a52]/10 border-[#0b7a52] text-[#0b7a52]"
                        : "bg-white border-gray-200 text-gray-600 hover:border-[#0b7a52]/40"
                    }`}
                  >
                    <span className="font-bold text-base">
                      +{addOn.price.toLocaleString("fa-IR")} تومان
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base">{addOn.name}</span>
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition ${
                          isSelected
                            ? "bg-[#0b7a52] border-[#0b7a52]"
                            : "border-gray-300"
                        }`}
                      >
                        {isSelected && (
                          <i className="fa-solid fa-check text-white text-xs" />
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* قیمت نهایی + دکمه افزودن */}
        <div className="border-t border-gray-100 pt-5">
          <div className="flex items-center justify-between mb-4">
            <span className="text-2xl font-black text-gray-900">
              {finalPrice.toLocaleString("fa-IR")} تومان
            </span>
            <span className="text-gray-500 text-base">قیمت نهایی</span>
          </div>
          <button
            onClick={handleAdd}
            className="w-full h-14 rounded-[1.2rem] bg-[#0b7a52] hover:bg-[#086743] text-white text-lg font-black transition active:scale-[0.98]"
          >
            افزودن به سبد ☕
          </button>
        </div>
      </div>
    </div>
  );
}