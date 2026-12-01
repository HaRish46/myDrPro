import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dr. P. Meghana — General & Laparoscopic Surgeon | MyDrPro",
  description:
    "Dr. P. Meghana, MBBS, MS (General Surgery). Laparoscopic surgery, hernia, gallbladder, appendix, piles, fissure, fistula, breast & thyroid lumps, and wound care in Hyderabad. Book an appointment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
