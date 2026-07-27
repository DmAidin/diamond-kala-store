import "./globals.css";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Providers } from "./providers";
import { ThemeProvider } from "./theme-provider";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "600"],
});

export const metadata = {
  title: "دایموند کالا | فروشگاه قطعات کامپیوتر",
  description: "پردازنده، کارت گرافیک، مادربرد و قطعات کامپیوتر با گارانتی معتبر",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" className={`${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className="bg-base text-ink font-body min-h-screen flex flex-col"
        style={{ "--font-body": "'Vazirmatn', var(--font-display), sans-serif" }}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <Providers>
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
