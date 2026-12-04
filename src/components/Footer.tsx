import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Footer({ cms, apiBaseUrl }: { cms: CmsContent; apiBaseUrl: string }) {
  return (
    <footer className="bg-[#0B0D11] text-[#D4D8E0] border-t-2 border-[#FF4F00]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-x border-[#262A34] divide-y lg:divide-y-0 lg:divide-x divide-[#262A34]">
          {/* Col 01 — Brand Blueprint */}
          <div className="p-8 space-y-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 bg-[#FF4F00] text-[#FFFFFF] flex items-center justify-center font-display font-extrabold text-lg tracking-wider shrink-0">
                {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
              </span>
              <div>
                <div className="font-display font-extrabold text-xl uppercase tracking-tight text-[#FFFFFF]">
                  {cms.site_name}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#FF4F00]">
                  FREIGHT_OS // V4
                </div>
              </div>
            </div>
            <p className="text-sm text-[#9AA1B2] leading-relaxed">
              {cms.footer_description || cms.tagline}
            </p>
            <a
              href={`${apiBaseUrl}/website-cms`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-semibold text-[#FFFFFF] border border-[#262A34] hover:border-[#FF4F00] hover:text-[#FF4F00] px-3 py-2 transition-colors"
            >
              Manage Laravel CMS
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Col 02 — Navigation */}
          <div className="p-8">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#FF4F00] mb-5">
              [01] // NAVIGATION
            </div>
            <ul className="space-y-3 font-mono text-xs uppercase tracking-wider">
              <li>
                <Link href="/" className="hover:text-[#FF4F00] transition-colors">
                  &gt; Home
                </Link>
              </li>
              <li>
                <Link href="/#erp-showcase" className="hover:text-[#FF4F00] transition-colors">
                  &gt; {APP_CONFIG.navShowcaseLabel}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#FF4F00] transition-colors">
                  &gt; About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FF4F00] transition-colors">
                  &gt; Contact &amp; Inquiries
                </Link>
              </li>
              <li>
                <a
                  href={apiBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FF4F00] transition-colors inline-flex items-center gap-1"
                >
                  &gt; ERP Admin Portal
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 03 — Legal & Governance */}
          <div className="p-8">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#FF4F00] mb-5">
              [02] // GOVERNANCE
            </div>
            <ul className="space-y-3 font-mono text-xs uppercase tracking-wider">
              <li>
                <Link href="/privacy-policy" className="hover:text-[#FF4F00] transition-colors">
                  &gt; Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="hover:text-[#FF4F00] transition-colors">
                  &gt; Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#FF4F00] transition-colors">
                  &gt; Data &amp; Compliance Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 04 — Dispatch Contact */}
          <div className="p-8">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#FF4F00] mb-5">
              [03] // DISPATCH_DESK
            </div>
            <ul className="space-y-3.5 text-xs text-[#9AA1B2]">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-[#FF4F00] shrink-0" />
                <a
                  href={`mailto:${cms.contact_email}`}
                  className="font-mono hover:text-[#FFFFFF] transition-colors break-all"
                >
                  {cms.contact_email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-[#FF4F00] shrink-0" />
                <span className="font-mono tabular-nums">{cms.contact_phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-[#FF4F00] shrink-0" />
                <span className="leading-relaxed">{cms.contact_address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 mt-0.5 text-[#FF4F00] shrink-0" />
                <span className="leading-relaxed">{cms.business_hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Monospace System Footer Bar */}
      <div className="border-t border-[#262A34]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider text-[#7C8496]">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-[#FF4F00] inline-block" />
            <span>
              &copy; {new Date().getFullYear()} {cms.site_name} // LARAVEL ERP TELEMETRY BACKEND
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#FFFFFF] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#FFFFFF] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
