"use client";

import { useEffect, useState, use as usePromise } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/cartSlice";
import Link from "next/link";

const categoryLabels = {
  cpu: "پردازنده",
  gpu: "کارت گرافیک",
  motherboard: "مادربرد",
  ram: "رم",
  storage: "حافظه",
  cooling: "خنک‌کننده",
  psu: "پاور",
  case: "کیس",
  other: "سایر",
};

export default function ProductDetailPage({ params }) {
  const { id } = usePromise(params);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("محصول یافت نشد");
        return res.json();
      })
      .then((data) => setProduct(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAdd = () => {
    dispatch(addToCart(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (loading) {
    return <main className="max-w-6xl mx-auto px-4 py-24 text-center text-ink-muted">در حال بارگذاری...</main>;
  }

  if (error || !product) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-24 text-center">
        <p className="text-signal-bad mb-6">{error || "محصول یافت نشد"}</p>
        <Link href="/" className="text-gold underline">بازگشت به فروشگاه</Link>
      </main>
    );
  }

  const specs = product.specs ? Object.entries(product.specs) : [];
  const inStock = (product.stock ?? 0) > 0;

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <nav className="text-xs text-ink-faint mb-8 font-mono">
        <Link href="/" className="hover:text-gold">فروشگاه</Link>
        <span className="mx-2">/</span>
        <Link href={`/?category=${product.category}`} className="hover:text-gold">
          {categoryLabels[product.category] || "محصول"}
        </Link>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-base-panel border border-base-line rounded-sm p-10 flex items-center justify-center">
          <img src={product.image} alt={product.name} className="max-h-96 object-contain" />
        </div>

        <div>
          {product.brand && (
            <p className="text-gold font-mono text-xs tracking-widest mb-2">{product.brand.toUpperCase()}</p>
          )}
          <h1 className="font-display text-3xl text-ink mb-4">{product.name}</h1>
          <p className="text-ink-muted leading-7 mb-6">{product.description}</p>

          <div className="flex items-center gap-4 mb-8">
            <span className="font-mono text-2xl text-gold font-bold">
              {product.price.toLocaleString()} تومان
            </span>
            <span
              className={`text-xs px-3 py-1 rounded-sm border ${
                inStock ? "border-signal-ok text-signal-ok" : "border-signal-bad text-signal-bad"
              }`}
            >
              {inStock ? "موجود در انبار" : "ناموجود"}
            </span>
          </div>

          <button
            onClick={handleAdd}
            disabled={!inStock}
            className="w-full sm:w-auto px-8 py-3 rounded-sm bg-gold text-base font-bold hover:bg-gold-soft transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {added ? "به سبد اضافه شد ✓" : "افزودن به سبد خرید"}
          </button>

          {specs.length > 0 && (
            <div className="mt-10">
              <h2 className="font-display text-lg text-ink mb-3">مشخصات فنی</h2>
              <div className="bg-base-panel border border-base-line rounded-sm px-5">
                {specs.map(([key, value]) => (
                  <div key={key} className="spec-row">
                    <span className="text-ink-muted">{key}</span>
                    <span className="text-ink">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
