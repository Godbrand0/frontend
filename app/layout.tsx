import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SessionBookingModal from "@/components/SessionBookingModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Queenzy Couture | Bespoke Luxury Dresses & Fabrics",
  description: "Experience global luxury bespoke fashion. Queenzy offers custom hand-sewed dresses, ready-to-wear evening gowns, and premium supply fabrics for fashion-conscious clients worldwide.",
  keywords: ["queenzy couture", "bespoke dresses", "custom dresses", "fabrics", "luxury fashion", "lace", "brocade", "evening gown"],
  authors: [{ name: "Queenzy Atelier" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col page-bg text-zinc-900 font-sans selection:bg-gold-600 selection:text-black">
        {/* Navigation */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-grow pt-20">
          {children}
        </main>

        {/* Global Modal Triggerable from anywhere */}
        <SessionBookingModal />

        {/* Footer */}
        <Footer />
      </body>
    </html>
  );
}
