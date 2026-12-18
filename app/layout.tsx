import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "PixelDZ — متجر ألعاب أندرويد", template: "%s" },
  description: "حمّل ألعاب أندرويد مجانية بتصميم شبابي وتأثيرات ثلاثية الأبعاد.",
  openGraph: { siteName: "PixelDZ", locale: "ar_DZ", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
