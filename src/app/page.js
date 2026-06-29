"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Feature from "@/components/ui/Feature";
import Search from "@/components/ui/Search";
import { menuService, orderService } from "../services/api";
import { parseJwt } from "@/lib/parseJwt";
import ProductCard from "@/components/products/ProductCard";
import ProductModal from "@/components/products/ProductModal";
import CartModal from "@/components/products/CartModal";

// ── صفحه اصلی ────────────────────────────────────────────────────────────────
export default function Home() {
  const router = useRouter();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [products, setProducts] = useState([]);
  const [loadingMenu, setLoadingMenu] = useState(true);

  const [selectedProduct, setSelectedProduct] = useState(null); // مودال جزئیات
  const [showCart, setShowCart] = useState(false); // مودال سبد
  const [cart, setCart] = useState([]); // آیتم‌های سبد
  const [orderSuccess, setOrderSuccess] = useState(false);

  // بررسی لاگین و دریافت منو
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const decoded = parseJwt(token);
      setIsLoggedIn(!!decoded);
    }

    menuService
      .getMenu()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoadingMenu(false));
  }, []);

  // افزودن به سبد
  const handleAddToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };

  // حذف از سبد
  const handleRemoveFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  // ثبت سفارش
  const handleSubmitOrder = async (tableNumber) => {
    const total = cart.reduce((acc, item) => acc + item.itemTotal, 0);
    await orderService.createOrder({
      tableNumber: Number(tableNumber),
      items: cart,
      totalAmount: total,
    });
    setCart([]);
    setShowCart(false);
    setOrderSuccess(true);
    setTimeout(() => setOrderSuccess(false), 4000);
  };

  const cartCount = cart.length;

  return (
    <div className="text-gray-800 antialiased">

      {/* ── دکمه ورود / پنل من ─────────────────────────────────────────────── */}
      {isLoggedIn ? (
        <button
          onClick={() => router.push("/paneluser")}
          className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-[#0b7a52] hover:bg-[#086743] text-white px-6 h-14 rounded-full text-lg font-bold border-2 border-white/30 transition"
        >
          <i className="fa-solid fa-user" />
          <span>پنل من</span>
        </button>
      ) : (
        <Link
          href="/login"
          className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-[#3a3a3a] hover:bg-[#2d2d2d] text-white px-6 h-14 rounded-full text-lg font-bold border-2 border-white/50 transition"
        >
          <i className="fa-solid fa-right-to-bracket" />
          <span>ورود</span>
        </Link>
      )}

      <main className="max-w-5xl mx-auto px-4 md:px-6 py-10 md:py-14 space-y-14">
        {/* HERO */}
        <Hero />

        {/* MENU + SEARCH */}
        <section className="space-y-6">
          <Search />

          {/* محصولات */}
          {loadingMenu ? (
            <div className="text-center py-16 text-gray-400 text-xl">
              <i className="fa-solid fa-circle-notch fa-spin ml-2" />
              در حال بارگذاری منو...
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-16 text-gray-400 text-xl">
              هنوز محصولی اضافه نشده ☕
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onShowDetail={setSelectedProduct}
                />
              ))}
            </div>
          )}
        </section>

        {/* FEATURES */}
        <section className="relative">
          <Feature />
        </section>
        <Footer />
      </main>

      {/* ── دکمه سبد خرید ──────────────────────────────────────────────────── */}
      <div className="fixed bottom-6 left-6 z-50">
        <button
          onClick={() => setShowCart(true)}
          className="relative w-16 h-16 rounded-full bg-[#3a3a3a] hover:bg-[#2d2d2d] text-white text-2xl round-btn border-2 border-white/50 transition flex items-center justify-center"
        >
          <i className="fa-solid fa-list-check" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#0b7a52] text-white text-xs font-black flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* ── نوتیف موفقیت ───────────────────────────────────────────────────── */}
      {orderSuccess && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] bg-[#0b7a52] text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl flex items-center gap-3 animate-bounce">
          <i className="fa-solid fa-circle-check" />
          سفارش ثبت شد! گارسون در راهه 🔔
        </div>
      )}

      {/* ── مودال جزئیات محصول ─────────────────────────────────────────────── */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* ── مودال سبد خرید ─────────────────────────────────────────────────── */}
      {showCart && (
        <CartModal
          cart={cart}
          onClose={() => setShowCart(false)}
          onRemove={handleRemoveFromCart}
          onSubmit={handleSubmitOrder}
          isLoggedIn={isLoggedIn}
        />
      )}
    </div>
  );
}