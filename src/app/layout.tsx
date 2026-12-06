import type { Metadata } from "next";
import { Barlow_Condensed, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: `${BRAND_LOGO_TEXT} — US Nationwide Express Courier, Freight & Supply Chain ERP`,
  description:
    `Track any Air Waybill (AWB) or Bill of Lading live, calculate instant USD multi-zone shipping rates across US ZIP codes, and explore our nationwide hubs and warehouses — directly connected to our ${BRAND_LOGO_TEXT} ERP API.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="font-sans bg-[#F2F3F5] text-[#0B0D11] antialiased selection:bg-[#FF4F00] selection:text-white">
        {children}
      </body>
    </html>
  );
}
