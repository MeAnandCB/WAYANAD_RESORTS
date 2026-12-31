import type { Metadata } from "next";
import { Anek_Malayalam, Bricolage_Grotesque, Fraunces, Manrope } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", axes: ["opsz"] });
const accent = Fraunces({ subsets: ["latin"], variable: "--font-accent", axes: ["opsz"], style: ["italic"] });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans" });
const malayalam = Anek_Malayalam({ subsets: ["malayalam"], variable: "--font-ml" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "മുക്കുറ്റി · Mukkutti, Wayanad", template: "%s · Mukkutti" },
  description: "A get-together in Wayanad with trekking, campfire, music and stories. Coming soon.",
  openGraph: { type: "website", siteName: "Mukkutti" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${accent.variable} ${sans.variable} ${malayalam.variable}`} suppressHydrationWarning>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
