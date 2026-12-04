import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "thrumble.logistics — Pan-India Express Courier, Freight & Supply Chain ERP",
  description: "Track any Air Waybill (AWB) live, calculate instant multi-zone shipping rates, and explore our nationwide hubs and warehouses \u2014 directly connected to our thrumble.logistics ERP API.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fontSans.className} bg-white text-slate-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
