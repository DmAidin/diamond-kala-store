"use client";

import { useSession } from "next-auth/react";

export default function ProfilePage() {
  const { data: session } = useSession();

  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-display text-3xl text-ink mb-8">پروفایل من</h1>
      <div className="bg-base-panel border border-base-line rounded-sm px-5">
        <div className="spec-row">
          <span className="text-ink-muted">نام</span>
          <span className="text-ink">{session?.user?.name || "—"}</span>
        </div>
        <div className="spec-row">
          <span className="text-ink-muted">ایمیل</span>
          <span className="text-ink">{session?.user?.email || "—"}</span>
        </div>
        <div className="spec-row">
          <span className="text-ink-muted">نقش کاربری</span>
          <span className="text-ink">{session?.user?.role === "admin" ? "مدیر" : "کاربر"}</span>
        </div>
      </div>
    </main>
  );
}
