export const metadata = {
  title: "درباره ما | فروشگاه اینترنتی دایموند کالا",
  description: "دایموند کالا، فروشگاه اینترنتی خرید آنلاین انواع کالا با ضمانت اصالت، ارسال سریع و پرداخت امن.",
};

export default function AboutPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <p className="font-mono text-gold text-xs tracking-[0.3em] mb-4">ABOUT / DIAMOND KALA</p>
      <h1 className="font-display text-3xl sm:text-4xl text-ink mb-8">درباره فروشگاه اینترنتی دایموند کالا</h1>

      <div className="trace-line max-w-xs mb-10" />

      <div className="space-y-6 text-ink-muted leading-8">
        <p>
          دایموند کالا یک فروشگاه اینترنتی است که با هدف عرضه‌ی مستقیم و مطمئن انواع کالا به مشتریان راه‌اندازی شده است. محصولات پیش از عرضه بررسی می‌شوند و مشخصات هر کالا به‌طور کامل و شفاف در صفحه‌ی محصول درج می‌شود، تا خرید بدون ابهام و با اطمینان از تطابق کالا با نیاز شما انجام شود.
        </p>
        <p>
          فرآیند خرید در دایموند کالا ساده و امن طراحی شده است: انتخاب کالا، تکمیل اطلاعات ارسال، و پرداخت از طریق درگاه بانکی رمزنگاری‌شده. سفارش‌ها پس از تایید پرداخت برای ارسال آماده می‌شوند و در هر مرحله از طریق پنل کاربری قابل پیگیری هستند.
        </p>
        <p>
          دایموند کالا به‌مرور دسته‌بندی‌های جدیدی از کالا را به فروشگاه اضافه می‌کند و تلاش می‌کند در هر دسته، همان استاندارد کیفیت و شفافیت را حفظ کند.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-5">
        <Pillar title="انتخاب دقیق" text="هر کالا با مشخصات کامل و شفاف عرضه می‌شود." />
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
