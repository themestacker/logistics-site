"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Navbar({
  cms,
  connected,
  apiBaseUrl,
}: {
  cms: CmsContent;
  connected: boolean;
  apiBaseUrl: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home", code: "01" },
    { href: "/#erp-showcase", label: APP_CONFIG.navShowcaseLabel, code: "02" },
    { href: "/about", label: "About", code: "03" },
    { href: "/contact", label: "Contact", code: "04" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF] border-b border-[#0B0D11]">
      {/* Stark Jet-Black Top Telemetry Announcement Ticker */}
      {cms.announcement_active && cms.announcement_bar && (
        <div className="bg-[#0B0D11] text-[#FFFFFF] border-b border-[#262A34]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-wide">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center gap-1.5 text-[#FF4F00] font-semibold uppercase shrink-0">
                <span className="w-2 h-2 bg-[#FF4F00] inline-block animate-pulse" />
                SYS://DISPATCH
              </span>
              <span className="text-[#D4D8E0] truncate sm:whitespace-normal">
                {cms.announcement_bar}
              </span>
            </div>
            <Link
              href="/contact"
              className="shrink-0 text-[#FF4F00] hover:text-[#FFFFFF] uppercase font-semibold tracking-wider transition-colors"
            >
              [INQUIRE_NOW &rarr;]
            </Link>
          </div>
        </div>
      )}

      {/* Main Crisp White Technical Grid Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-stretch justify-between gap-4">
          {/* Brand Block */}
          <Link href="/" className="flex items-center gap-3 pr-4 group shrink-0">
            <span className="w-10 h-10 bg-[#FF4F00] group-hover:bg-[#0B0D11] text-[#FFFFFF] flex items-center justify-center font-display font-extrabold text-lg tracking-wider transition-colors">
              {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
            </span>
            <div className="leading-none">
              <div className="font-display font-extrabold text-xl uppercase tracking-tight text-[#0B0D11]">
                {cms.logo_text || cms.site_name}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#525866] mt-1 hidden sm:block max-w-[230px] truncate">
                {cms.tagline}
              </div>
            </div>
          </Link>

          {/* Exposed Vertical-Divider Navigation */}
          <nav className="hidden md:flex items-stretch border-x border-[#D4D8E0] divide-x divide-[#D4D8E0]">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                    active
                      ? "bg-[#0B0D11] text-[#FFFFFF] font-semibold"
                      : "text-[#0B0D11] hover:bg-[#F2F3F5]"
                  }`}
                >
                  <span className={`text-[10px] ${active ? "text-[#FF4F00]" : "text-[#525866]"}`}>
                    [{item.code}]
                  </span>
                  <span>{item.label}</span>
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#FF4F00]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Telemetry & Actions */}
          <div className="hidden md:flex items-center gap-2.5 pl-2">
            <span
              title={
                connected
                  ? `Connected live to Laravel ERP (${apiBaseUrl})`
                  : `Preview mode — start Laravel ERP at ${apiBaseUrl} for live DB sync`
              }
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1.5 border border-[#D4D8E0] bg-[#F2F3F5] text-[#0B0D11]"
            >
              <span
                className={`w-2 h-2 inline-block ${
                  connected ? "bg-[#FF4F00] animate-pulse" : "bg-[#525866]"
                }`}
              />
              {connected ? "SYS://LIVE" : "SYS://PREVIEW"}
            </span>

            <a
              href="https://logistics.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0B0D11] hover:bg-[#0B0D11] hover:text-[#FFFFFF] px-3 py-2 border border-[#0B0D11] transition-colors"
            >
              ERP Admin
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <Link
              href={cms.hero_cta_link || "/contact"}
              className="inline-flex items-center px-4 py-2 bg-[#FF4F00] hover:bg-[#E04500] text-[#FFFFFF] font-mono text-[11px] uppercase tracking-wider font-bold transition-colors"
            >
              {cms.hero_cta_text || "Contact Us"}
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              className="w-10 h-10 border border-[#0B0D11] flex items-center justify-center text-[#0B0D11] hover:bg-[#0B0D11] hover:text-[#FFFFFF] transition-colors"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden border-t border-[#0B0D11] bg-[#FFFFFF]">
          <div className="divide-y divide-[#D4D8E0]">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between px-4 py-3.5 font-mono text-xs uppercase tracking-wider ${
                    active
                      ? "bg-[#0B0D11] text-[#FFFFFF] font-semibold"
                      : "text-[#0B0D11] hover:bg-[#F2F3F5]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className={active ? "text-[#FF4F00]" : "text-[#525866]"}>
                    [{item.code}]
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="p-4 border-t border-[#0B0D11] bg-[#F2F3F5] space-y-2.5">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#525866] pb-1">
              <span>TELEMETRY STATUS</span>
              <span className="inline-flex items-center gap-1.5 text-[#0B0D11] font-semibold">
                <span
                  className={`w-2 h-2 inline-block ${
                    connected ? "bg-[#FF4F00]" : "bg-[#525866]"
                  }`}
                />
                {connected ? "SYS://LIVE" : "SYS://PREVIEW"}
              </span>
            </div>
            <a
              href="https://logistics.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-4 py-2.5 border border-[#0B0D11] bg-[#FFFFFF] font-mono text-xs uppercase tracking-wider font-semibold text-[#0B0D11]"
            >
              Open Laravel ERP Admin &nearr;
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block w-full text-center px-4 py-2.5 bg-[#FF4F00] hover:bg-[#E04500] text-[#FFFFFF] font-mono text-xs uppercase tracking-wider font-bold"
            >
              {cms.hero_cta_text || "Get Started"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
