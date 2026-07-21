"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CheckoutPage() {
  const cart = useSelector((state) => state.cart);
  const { data: session, status } = useSession();
  const router = useRouter();
  const [form, setForm] = useState({ fullName: "", phone: "", address: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim()) {
      setError("لطفاً همه فیلدهای گیرنده را کامل کنید.");
      return;
    }

    setSubmitting(true);
    try {
      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart.items, receiver: form }),
      });
      const order = await orderRes.json();
      if (!orderRes.ok) throw new Error(order.error || "ثبت سفارش ناموفق بود");

      const payRes = await fetch("/api/payment/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: order._id }),
      });
      const pay = await payRes.json();
      if (!payRes.ok) throw new Error(pay.error || "اتصال به درگاه پرداخت ناموفق بود");

      window.location.href = pay.gatewayUrl;
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  if (status === "loading") return null;

  if (status === "unauthenticated") {
    return (
      <main className="max-w-xl mx-auto px-4 py-24 text-center">
        <p className="text-ink-muted mb-6">برای تسویه حساب ابتدا باید وارد حساب کاربری‌تان شوید.</p>
        <button
          onClick={() => router.push("/auth/login?callbackUrl=/checkout")}
          className="px-6 py-3 rounded-sm bg-gold text-base font-semibold"
        >
          ورود به حساب
        </button>
      </main>
    );
  }

  if (cart.items.length === 0) {
    return (
      <main className="max-w-xl mx-auto px-4 py-24 text-center">
        <p className="text-ink-muted mb-6">سبد خرید شما خالی است.</p>
        <Link href="/" className="px-6 py-3 rounded-sm bg-gold text-base font-semibold inline-block">
          بازگشت به فروشگاه
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-display text-3xl text-ink mb-8">تسویه حساب</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-3 bg-base-panel border border-base-line rounded-sm p-6 space-y-5">
          <h2 className="font-display text-lg text-ink mb-2">اطلاعات گیرنده</h2>

          <Field label="نام و نام خانوادگی">
            <input
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="input"
              disabled={submitting}
            />
          </Field>
          <Field label="شماره تماس">
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input"
              disabled={submitting}
            />
          </Field>
          <Field label="آدرس کامل">
            <textarea
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              rows={4}
              className="input"
              disabled={submitting}
            />
          </Field>

          {error && (
            <p className="text-signal-bad text-sm border border-signal-bad/40 bg-signal-bad/10 rounded-sm px-4 py-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-sm bg-gold text-base font-bold hover:bg-gold-soft transition-colors disabled:opacity-50"
          >
            {submitting ? "در حال اتصال به درگاه پرداخت..." : "پرداخت و تکمیل سفارش"}
          </button>
        </form>

        <div className="lg:col-span-2 bg-base-panel border border-base-line rounded-sm p-6 h-fit">
          <h2 className="font-display text-lg text-ink mb-4">خلاصه سفارش</h2>
          <div className="space-y-3 mb-4">
            {cart.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm text-ink-muted">
                <span>{item.title} × {item.quantity}</span>
                <span className="font-mono">{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="spec-row text-ink text-base font-semibold">
            <span>مجموع (تومان)</span>
            <span className="text-gold">{cart.totalPrice.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .input {
          width: 100%;
          background: rgb(var(--color-base));
          border: 1px solid rgb(var(--color-base-line));
          border-radius: 2px;
          padding: 0.7rem 1rem;
          color: rgb(var(--color-ink));
        }
        .input:focus {
          outline: none;
          border-color: rgb(var(--color-gold));
        }
      `}</style>
    </main>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block mb-2 text-sm text-ink-muted">{label}</label>
      {children}
    </div>
  );
}
