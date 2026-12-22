import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", axes: ["opsz"], style: ["normal", "italic"] });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Wayanad Wild — Camping, trekking & exploring in Wayanad, Kerala", template: "%s · Wayanad Wild" },
  description: "Guided camping nights, summit treks, waterfall trails and jungle walks across Wayanad's approved camp sites and base camps.",
  openGraph: { type: "website", siteName: "Wayanad Wild" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
