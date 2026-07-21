"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const statusMap = {
  paid: { label: "پرداخت‌شده", cls: "text-signal-ok border-signal-ok" },
  pending: { label: "در انتظار", cls: "text-signal-warn border-signal-warn" },
  failed: { label: "ناموفق", cls: "text-signal-bad border-signal-bad" },
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/orders")
      .then((res) => res.json())
      .then((data) => setOrders(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl text-ink">سفارش‌های فروشگاه</h1>
        <Link href="/admin" className="text-sm text-ink-muted hover:text-gold">بازگشت به پنل مدیریت</Link>
      </div>

      {loading ? (
        <p className="text-ink-muted">در حال بارگذاری...</p>
      ) : orders.length === 0 ? (
        <p className="text-ink-muted">هنوز سفارشی ثبت نشده است.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-base-panel border border-base-line rounded-sm text-sm">
            <thead>
              <tr className="text-ink-muted text-right border-b border-base-line">
                <th className="py-3 px-4">شناسه</th>
                <th className="py-3 px-4">گیرنده</th>
                <th className="py-3 px-4">مبلغ</th>
                <th className="py-3 px-4">وضعیت</th>
                <th className="py-3 px-4">تاریخ</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => {
                const s = statusMap[o.status] || statusMap.pending;
                return (
                  <tr key={o._id} className="border-b border-base-line last:border-0">
                    <td className="py-3 px-4 font-mono text-ink-faint">#{o._id.slice(-6)}</td>
                    <td className="py-3 px-4 text-ink">{o.receiver?.fullName || "—"}</td>
                    <td className="py-3 px-4 font-mono text-gold">{o.totalPrice.toLocaleString()}</td>
                    <td className="py-3 px-4"><span className={`text-xs px-2 py-1 rounded-sm border ${s.cls}`}>{s.label}</span></td>
                    <td className="py-3 px-4 text-ink-muted font-mono text-xs">{new Date(o.createdAt).toLocaleDateString("fa-IR")}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
