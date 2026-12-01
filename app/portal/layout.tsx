import type { Metadata } from "next";
import { Caveat, Great_Vibes } from "next/font/google";

const script = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-great-vibes" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: { absolute: "Dashboard | MyDrPro Portal" },
  robots: { index: false, follow: false, nocache: true },
};

export default function WishesLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${script.variable} ${hand.variable}`}>{children}</div>;
}
