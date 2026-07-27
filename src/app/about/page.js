export const metadata = {
  title: "درباره ما | دایموند کالا",
};

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <p className="font-mono text-gold text-xs tracking-[0.3em] mb-4">ABOUT / DIAMOND KALA</p>
      <h1 className="font-display text-3xl sm:text-4xl text-ink mb-8">درباره دایموند کالا</h1>

      <div className="trace-line max-w-xs mb-10" />

      <div className="space-y-6 text-ink-muted leading-8">
        <p>
          دایموند کالا یک فروشگاه خانوادگی است که با هدف عرضه‌ی مستقیم قطعات کامپیوتر — از پردازنده و کارت گرافیک گرفته تا مادربرد، حافظه و لوازم جانبی — به کاربران و بیلدرهای علاقه‌مند به ساخت سیستم راه‌اندازی شده است.
        </p>
        <p>
          محصولات پیش از عرضه بررسی می‌شوند و مشخصات فنی هر قطعه به‌طور کامل در صفحه‌ی محصول درج می‌شود، تا خرید بدون ابهام و با اطمینان از تطابق قطعه با نیاز شما انجام شود.
        </p>
        <p>
          پرداخت از طریق درگاه بانکی معتبر و رمزنگاری‌شده انجام می‌شود و سفارش‌ها پس از تایید پرداخت برای ارسال آماده می‌گردند.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5">
        <Pillar title="انتخاب دقیق" text="هر محصول با مشخصات فنی کامل و شفاف عرضه می‌شود." />
        <Pillar title="پرداخت امن" text="تراکنش‌ها از طریق درگاه بانکی رمزنگاری‌شده انجام می‌شود." />
        <Pillar title="پشتیبانی مستقیم" text="برای هر سوال می‌توانید مستقیم با ما در ارتباط باشید." />
      </div>
    </main>
  );
}

function Pillar({ title, text }) {
  return (
    <div className="bg-base-panel border border-base-line rounded-sm p-5">
      <h3 className="text-gold font-display mb-2">{title}</h3>
      <p className="text-ink-muted text-sm leading-6">{text}</p>
    </div>
  );
}
