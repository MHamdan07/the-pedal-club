import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { siteConfig } from "@/lib/site-config";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "The Padel Range | Official Championship Padel Club Faisalabad",
  description: "Faisalabad's premier championship padel club. Create and join open matches, share WhatsApp cards, climb the official ladder, and enjoy world-class padel on Canal Road.",
  keywords: [
    "The Padel Range",
    "Padel in Faisalabad",
    "Padel matches Faisalabad",
    "Padel club Faisalabad",
    "Padel Ladder Faisalabad",
  ],
  authors: [{ name: "The Padel Range" }],
  creator: "The Padel Range",
  openGraph: {
    title: "The Padel Range | PLAY. COMPETE. CLIMB.",
    description: "Faisalabad's premier championship padel club. Create matches, invite players with instant WhatsApp cards, and join competitive fixtures on Canal Road.",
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
        <AuthProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <CartDrawer />
          <SiteFooter />
        </AuthProvider>
      </body>
    </html>
  );
}
