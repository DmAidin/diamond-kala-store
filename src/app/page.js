"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import ProductCard from "./components/ProductCard";

const categories = [
  { slug: "cpu", label: "پردازنده" },
  { slug: "gpu", label: "کارت گرافیک" },
  { slug: "motherboard", label: "مادربرد" },
  { slug: "ram", label: "رم" },
  { slug: "storage", label: "حافظه" },
  { slug: "cooling", label: "خنک‌کننده" },
  { slug: "psu", label: "پاور" },
  { slug: "case", label: "کیس" },
];

function StoreBody() {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setLoading(true);
    const qs = activeCategory ? `?category=${activeCategory}` : "";
    fetch(`/api/products${qs}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [activeCategory]);

  const visible = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <section className="relative overflow-hidden border-b border-base-line">
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
          <CircuitPattern />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <p className="font-mono text-gold text-xs tracking-[0.3em] mb-4">DIAMOND KALA / COMPONENTS</p>
          <h1 className="font-display text-4xl sm:text-5xl text-ink max-w-2xl leading-tight mb-6">
            هر قطعه که برای ساخت سیستم‌ات لازم داری
          </h1>
          <p className="text-ink-muted max-w-xl leading-7 mb-8">
            پردازنده، کارت گرافیک، مادربرد و لوازم جانبی، انتخاب‌شده و تست‌شده، با مشخصات فنی دقیق و قیمت مصرف‌کننده.
          </p>
          <div className="trace-line max-w-xs mb-8" />
          <a
            href="#catalog"
            className="inline-block px-7 py-3 rounded-sm bg-gold text-base font-bold hover:bg-gold-soft transition-colors"
          >
            مشاهده محصولات
          </a>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 overflow-x-auto">
        <div className="flex gap-3 min-w-max">
          <Link
            href="/"
            className={`px-4 py-2 rounded-sm text-sm border transition-colors ${
              !activeCategory
                ? "border-gold text-gold bg-gold/10"
                : "border-base-line text-ink-muted hover:border-gold/50"
            }`}
          >
            همه محصولات
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/?category=${c.slug}`}
              className={`px-4 py-2 rounded-sm text-sm border transition-colors ${
                activeCategory === c.slug
                  ? "border-gold text-gold bg-gold/10"
                  : "border-base-line text-ink-muted hover:border-gold/50"
              }`}
            >
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl text-ink">
            {activeCategory
              ? categories.find((c) => c.slug === activeCategory)?.label
              : "همه محصولات"}
          </h2>
          <input
            type="text"
            placeholder="جستجوی محصول..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-base-panel border border-base-line rounded-sm px-4 py-2 text-sm text-ink w-full sm:w-64 focus:outline-none focus:border-gold"
          />
        </div>

        {loading ? (
          <p className="text-ink-muted text-center py-16">در حال بارگذاری محصولات...</p>
        ) : visible.length === 0 ? (
          <p className="text-ink-muted text-center py-16">محصولی یافت نشد.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {visible.map((product) => (
              <ProductCard key={product._id || product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

function CircuitPattern() {
  return (
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="circuit" width="120" height="120" patternUnits="userSpaceOnUse">
          <path
            d="M10 10 H60 V60 H110 M60 10 V60 M10 60 V110 H60"
            fill="none"
            stroke="#D4A24C"
            strokeWidth="1"
          />
          <circle cx="10" cy="10" r="2.5" fill="#D4A24C" />
          <circle cx="60" cy="60" r="2.5" fill="#D4A24C" />
          <circle cx="110" cy="10" r="2.5" fill="#D4A24C" />
          <circle cx="60" cy="110" r="2.5" fill="#D4A24C" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit)" />
    </svg>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <StoreBody />
    </Suspense>
  );
}
