import type { Metadata } from "next";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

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
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans bg-[#F2F3F5] text-[#0B0D11] antialiased selection:bg-[#FF4F00] selection:text-white">
        {children}
      </body>
    </html>
  );
}
