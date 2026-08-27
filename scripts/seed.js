// Seeds the store with sample computer-parts products.
// Usage:  node -r dotenv/config scripts/seed.js dotenv_config_path=.env.local
// (or just `npm run seed` once DATABASE_URL is set in .env.local)
require("dotenv").config({ path: ".env.local" });
const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    image: String,
    description: String,
    category: String,
    brand: String,
    stock: Number,
    specs: { type: Map, of: String },
  },
  { timestamps: true }
);
const Product = mongoose.models.Product || mongoose.model("Product", ProductSchema);

const products = [
  {
    name: "پردازنده Core i7-14700K",
    price: 24500000,
    image: "https://placehold.co/400x400/191F1B/D4A24C?text=CPU",
    category: "پردازنده",
    brand: "Intel",
    stock: 12,
    description: "پردازنده نسل ۱۴ اینتل با ۲۰ هسته، مناسب گیمینگ و رندرینگ سنگین.",
    specs: { "هسته": "20", "ترد": "28", "فرکانس بوست": "5.6GHz", "سوکت": "LGA1700" },
  },
  {
    name: "کارت گرافیک RTX 4070 Super",
    price: 42000000,
    image: "https://placehold.co/400x400/191F1B/D4A24C?text=GPU",
    category: "کارت گرافیک",
    brand: "NVIDIA",
    stock: 6,
    description: "کارت گرافیک نسل ۴۰ برای گیمینگ ۱۴۴۰p و رندر با ری‌تریسینگ.",
    specs: { "حافظه": "12GB GDDR6X", "باس حافظه": "192bit", "توان مصرفی": "220W" },
  },
  {
    name: "مادربرد ASUS ROG STRIX B760-F",
    price: 11800000,
    image: "https://placehold.co/400x400/191F1B/D4A24C?text=MB",
    category: "مادربرد",
    brand: "ASUS",
    stock: 9,
    description: "مادربرد سری B760 با پشتیبانی از DDR5 و WiFi 6E داخلی.",
    specs: { "سوکت": "LGA1700", "چیپ‌ست": "B760", "رم": "DDR5 تا 128GB" },
  },
  {
    name: "رم Corsair Vengeance 32GB DDR5",
    price: 6900000,
    image: "https://placehold.co/400x400/191F1B/D4A24C?text=RAM",
    category: "رم",
    brand: "Corsair",
    stock: 20,
    description: "کیت دو کاناله ۳۲ گیگابایت با فرکانس بالا برای گیمینگ و ورک‌استیشن.",
    specs: { "ظرفیت": "32GB (2×16GB)", "فرکانس": "6000MHz", "لیتنسی": "CL36" },
  },
  {
    name: "حافظه SSD Samsung 990 Pro 2TB",
    price: 9200000,
    image: "https://placehold.co/400x400/191F1B/D4A24C?text=SSD",
    category: "حافظه",
    brand: "Samsung",
    stock: 15,
    description: "SSD نسل چهارم با سرعت خواندن فوق‌العاده برای بارگذاری سریع بازی‌ها.",
    specs: { "ظرفیت": "2TB", "رابط": "NVMe PCIe 4.0", "سرعت خواندن": "7450MB/s" },
  },
  {
    name: "خنک‌کننده مایع NZXT Kraken 280",
    price: 8500000,
    image: "https://placehold.co/400x400/191F1B/D4A24C?text=Cooler",
    category: "خنک‌کننده",
    brand: "NZXT",
    stock: 10,
    description: "واترکولینگ آل‌این‌وان ۲۸۰ میلی‌متری با نمایشگر LCD روی پمپ.",
    specs: { "سایز رادیاتور": "280mm", "فن": "2×140mm", "سوکت‌ها": "LGA1700 / AM5" },
  },
  {
    name: "پاور Corsair RM850x",
    price: 7300000,
    image: "https://placehold.co/400x400/191F1B/D4A24C?text=PSU",
    category: "پاور",
    brand: "Corsair",
    stock: 14,
    description: "پاور فول ماژولار ۸۵۰ وات با گواهی ۸۰Plus Gold.",
    specs: { "توان": "850W", "گواهی": "80Plus Gold", "ماژولار": "Full" },
  },
  {
    name: "کیس Lian Li O11 Dynamic",
    price: 9800000,
    image: "https://placehold.co/400x400/191F1B/D4A24C?text=Case",
    category: "کیس",
    brand: "Lian Li",
    stock: 8,
    description: "کیس شیشه‌ای دو طرفه با ایرفلو بالا، محبوب بین بیلدرهای سفارشی.",
    specs: { "فرم فاکتور": "Mid Tower", "پشتیبانی مادربرد": "ATX / E-ATX", "جنس": "آلومینیوم و شیشه" },
  },
  {
    name: "کوله‌پشتی چرمی مدل کلاسیک",
    price: 1850000,
    image: "https://placehold.co/400x400/191F1B/D4A24C?text=Bag",
    category: "کیف و چرم",
    brand: "دیاموند",
    stock: 18,
    description: "کوله‌پشتی چرم طبیعی با طراحی کلاسیک، مناسب استفاده روزمره و سفر.",
    specs: { "جنس": "چرم طبیعی", "رنگ": "قهوه‌ای", "ظرفیت": "۲۰ لیتر" },
  },
  {
    name: "قهوه‌ساز اتوماتیک رومیزی",
    price: 3200000,
    image: "https://placehold.co/400x400/191F1B/D4A24C?text=Coffee",
    category: "لوازم خانگی",
    brand: "هوم‌لاین",
    stock: 11,
    description: "قهوه‌ساز اتوماتیک با مخزن آب ۱.۵ لیتری، مناسب تهیه‌ی سریع قهوه در منزل و محل کار.",
    specs: { "توان": "1000W", "ظرفیت مخزن": "1.5L" },
  },
];

async function run() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set. Add it to .env.local first.");
    process.exit(1);
  }
  await mongoose.connect(process.env.DATABASE_URL);
  console.log("Connected. Seeding products...");
  for (const p of products) {
    await Product.findOneAndUpdate({ name: p.name }, p, { upsert: true, new: true });
    console.log("  +", p.name);
  }
  console.log(`Done — ${products.length} products upserted.`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
