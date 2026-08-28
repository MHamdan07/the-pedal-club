import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "The Padel Range | Official Championship Padel Club Faisalabad",
  description: "Faisalabad's premier championship padel club. Book panoramic courts, join the official Padel Ladder, master technique with Coach Sajjad, and enter tournaments on East Canal Road.",
  keywords: [
    "The Padel Range",
    "Padel in Faisalabad",
    "Padel courts Faisalabad",
    "Padel club Faisalabad",
    "Coach Sajjad padel",
    "Padel Ladder Faisalabad",
    "Padel tournament Faisalabad",
    "Book padel court Faisalabad",
  ],
  authors: [{ name: "The Padel Range" }],
  creator: "The Padel Range",
  openGraph: {
    title: "The Padel Range | PLAY. COMPETE. CLIMB.",
    description: "Faisalabad's premier championship padel club with panoramic courts, official ladder leagues, and pro coaching on East Canal Road.",
    url: "https://thepadelrange.com",
    siteName: "The Padel Range",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0B0B0B] text-[#F6F6F6] min-h-screen flex flex-col antialiased selection:bg-[#CDFF04] selection:text-black">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <CartDrawer />
        <SiteFooter />
      </body>
    </html>
  );
}
