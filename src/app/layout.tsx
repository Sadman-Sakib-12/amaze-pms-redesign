import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import ScrollToTop from "@/components/layout/ScrollToTop";
import CookieConsent from "@/components/ui/CookieConsent";
import CursorFollower from "@/components/ui/CursorFollower";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amaze Property Management Solutions | Premium Property Services",
  description:
    "Amaze PMS - A one stop solutions for all your property management needs. Security, Housekeeping, Technical Services & more.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="min-h-full flex flex-col">
        <SmoothScrollProvider>
          <CursorFollower />
          <Navbar />
          <main className="flex-1 pt-16 lg:pt-20">{children}</main>
          <CookieConsent />
          <ScrollToTop />
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
