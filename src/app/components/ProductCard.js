"use client";

import Link from "next/link";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/cartSlice";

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

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const id = product._id || product.id;
  const inStock = (product.stock ?? 1) > 0;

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
