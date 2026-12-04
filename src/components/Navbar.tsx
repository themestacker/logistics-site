"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ExternalLink, Radio } from "lucide-react";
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
    { href: "/", label: "Home" },
    { href: "/#erp-showcase", label: APP_CONFIG.navShowcaseLabel },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200/80">
      {cms.announcement_active && cms.announcement_bar && (
        <div
          className="text-white text-xs sm:text-sm py-2 px-4 text-center font-medium"
          style={{ backgroundColor: cms.primary_color || APP_CONFIG.theme.primaryHex }}
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2">
            <span>{cms.announcement_bar}</span>
            <Link
              href="/contact"
              className="underline underline-offset-4 font-semibold opacity-95 hover:opacity-100"
            >
              Inquire Now &rarr;
            </Link>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span
            className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-sm transition group-hover:scale-105"
            style={{ backgroundColor: cms.primary_color || APP_CONFIG.theme.primaryHex }}
          >
            {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
          </span>
          <div className="leading-tight">
            <div className="font-bold text-slate-900 tracking-tight text-base">
              {cms.logo_text || cms.site_name}
            </div>
            <div className="text-[11px] text-slate-500 hidden sm:block max-w-[230px] truncate">
              {cms.tagline}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition ${
                  active
                    ? "bg-slate-100 text-slate-950 font-semibold"
                    : "text-slate-600 hover:text-slate-950 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <span
            title={
              connected
                ? `Connected live to Laravel ERP (${apiBaseUrl})`
                : `Preview mode — start Laravel ERP at ${apiBaseUrl} for live DB sync`
            }
            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
              connected
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-slate-100 text-slate-600 border-slate-200"
            }`}
          >
            <Radio className={`w-3 h-3 ${connected ? "text-emerald-500 animate-pulse" : "text-slate-400"}`} />
            {connected ? "ERP Live" : "ERP Preview"}
          </span>

          <a
            href={apiBaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-950 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition"
          >
            ERP Admin <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <Link
            href={cms.hero_cta_link || "/contact"}
            className={`px-4 py-2 rounded-lg text-xs font-semibold shadow-sm transition ${APP_CONFIG.theme.accentBg}`}
          >
            {cms.hero_cta_text || "Contact Us"}
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <a
              href={apiBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-4 py-2 rounded-lg text-xs font-semibold border border-slate-200 text-slate-700"
            >
              Open Laravel ERP Admin
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className={`w-full text-center px-4 py-2.5 rounded-lg text-xs font-semibold ${APP_CONFIG.theme.accentBg}`}
            >
              {cms.hero_cta_text || "Get Started"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
