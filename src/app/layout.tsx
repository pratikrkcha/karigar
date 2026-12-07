import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Oswald,
  DM_Sans,
  Caveat,
} from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-oswald",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-dm-sans",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  title: "Karigar — Celebrating India's Handmade Heritage",
  description:
    "Discover the hands, stories, and living craft traditions behind India's handmade creations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${oswald.variable} ${dmSans.variable} ${caveat.variable}`}
    >
      <body className="bg-[#F9DFA9] font-sans text-[#392A22] antialiased">
        {children}
      </body>
    </html>
  );
}
