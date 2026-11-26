import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import LenisProvider from "@/components/scroll/LenisProvider";
import { CartProvider } from "@/components/cart/CartContext";
import Preloader from "@/components/loading/Preloader";
import SiteShell from "@/components/layout/SiteShell";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600"],
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: ["400"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Steeped — Performance Cold Brew Coffee | Real Coffee Drink",
  description:
    "Single-origin Colombian cold brew infused with citicoline and adaptogens for clean, sustained focus. Cold steeped, razor sharp.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${instrument.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-paper text-espresso font-sans antialiased"
        suppressHydrationWarning
      >
        <CartProvider>
          <Preloader />
          <LenisProvider>
            <SiteShell>{children}</SiteShell>
          </LenisProvider>
        </CartProvider>
      </body>
    </html>
  );
}
