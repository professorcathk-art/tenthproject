import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: {
    default: "Tenthproject — Ideas, capital, and execution",
    template: "%s · Tenthproject",
  },
  description:
    "Hong Kong–based platform for project roadshows, investor-ready workflows, secure data rooms, AI automation advisory, webinars, and courses.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};

export const dynamic = "force-dynamic";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body className={`${geistSans.variable} font-sans antialiased`}>
        <SiteHeader />
        <main className="mx-auto min-h-[calc(100vh-8rem)] max-w-6xl px-4 py-10 sm:px-6 lg:py-12">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
