import type { Metadata } from "next";
import { Inter, Noto_Sans_TC } from "next/font/google";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSansTC = Noto_Sans_TC({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-noto-tc",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tenthproject — 連結靈感、資本與執行",
    template: "%s · Tenthproject",
  },
  description:
    "香港出發的路演與機遇平台：項目發佈、投資人流程、安全資料室、AI 自動化顧問、Webinar 與課程。",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};

export const dynamic = "force-dynamic";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant" className="scroll-smooth">
      <body className={`${inter.variable} ${notoSansTC.variable} font-sans antialiased`}>
        <SiteHeader />
        <main className="mx-auto min-h-[calc(100vh-8rem)] w-full min-w-0 max-w-6xl px-3 py-8 sm:px-6 sm:py-10 lg:py-12">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
