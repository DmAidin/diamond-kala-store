"use client";

import Link from "next/link";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/cartSlice";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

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

export default function ProductCard({ product, wishlistIds }) {
  const dispatch = useDispatch();
  const { data: session } = useSession();
  const id = product._id || product.id;
  const inStock = (product.stock ?? 1) > 0;
  const [wished, setWished] = useState(false);

  useEffect(() => {
    if (wishlistIds) setWished(wishlistIds.includes(id));
  }, [wishlistIds, id]);

  const toggleWishlist = async (e) => {
    e.preventDefault();
    if (!session) return;
    const res = await fetch("/api/wishlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: id }),
    });
    const data = await res.json();
    setWished(data.added);
  };

  return (
    <div className="group relative bg-base-panel border border-base-line rounded-sm p-5 hover:border-gold/60 transition-colors">
      <Link href={`/product/${id}`} className="block">
        {product.category && (
          <span className="absolute top-4 left-4 text-[10px] font-mono tracking-widest text-ink-faint border border-base-line rounded-sm px-2 py-1">
            {categoryLabels[product.category] || product.category}
          </span>
        )}
        <div className="h-40 flex items-center justify-center mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-40 object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <h3 className="text-ink font-medium mb-1 line-clamp-1">{product.name}</h3>
        {product.brand && (
          <p className="text-ink-faint text-xs font-mono mb-2">{product.brand}</p>
        )}
        <p className="text-gold font-mono font-bold">{product.price.toLocaleString()} تومان</p>
      </Link>

      {session && (
        <button
          onClick={toggleWishlist}
          aria-label="افزودن به علاقه‌مندی‌ها"
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-base border border-base-line flex items-center justify-center hover:border-gold transition-colors"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.9" className={wished ? "text-signal-bad" : "text-ink"}>
            <path d="M12 21s-7.5-4.7-10-9.3C.3 7.9 2.4 4 6.2 4c2 0 3.6 1.1 4.8 2.8C12.2 5.1 13.8 4 15.8 4c3.8 0 5.9 3.9 4.2 7.7C19.5 16.3 12 21 12 21Z" />
          </svg>
        </button>
      )}

      <button
        onClick={(e) => {
          e.preventDefault();
          dispatch(addToCart(product));
        }}
        disabled={!inStock}
        className="mt-4 w-full py-2 rounded-sm border border-gold/60 text-gold text-sm hover:bg-gold hover:text-base transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {inStock ? "افزودن به سبد" : "ناموجود"}
      </button>
    </div>
  );
}
