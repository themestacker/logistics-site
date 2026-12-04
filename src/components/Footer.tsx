import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Footer({ cms, apiBaseUrl }: { cms: CmsContent; apiBaseUrl: string }) {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-sm"
              style={{ backgroundColor: cms.accent_color || APP_CONFIG.theme.accentHex }}
            >
              {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
            </span>
            <span className="font-bold text-white text-lg tracking-tight">
              {cms.site_name}
            </span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            {cms.footer_description || cms.tagline}
          </p>
          <a
            href={`${apiBaseUrl}/website-cms`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition"
          >
            Manage Content in Laravel CMS <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/" className="hover:text-white transition">Home</Link></li>
            <li><Link href="/#erp-showcase" className="hover:text-white transition">{APP_CONFIG.navShowcaseLabel}</Link></li>
            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact & Inquiries</Link></li>
            <li>
              <a href={apiBaseUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                ERP Admin Portal ↗
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
            Legal & Governance
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link></li>
            <li><Link href="/terms-of-service" className="hover:text-white transition">Terms of Service</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Data & Compliance Desk</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
            Contact Details
          </h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" />
              <a href={`mailto:${cms.contact_email}`} className="hover:text-white transition break-all">
                {cms.contact_email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" />
              <span>{cms.contact_phone}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" />
              <span>{cms.contact_address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" />
              <span>{cms.business_hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} {cms.site_name}. Connected to Laravel ERP Backend.
          </div>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-slate-300 transition">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
