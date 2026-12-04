import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { fetchHomepageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErpShowcase } from "@/components/ErpShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { cms, erp, connected, apiBaseUrl } = await fetchHomepageData();

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F3F5] text-[#0B0D11]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Architectural Swiss-Grid Split Hero on Crisp Concrete */}
        <section className="bg-[#F2F3F5] swiss-grid-bg border-b border-[#0B0D11]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left: Oversized Display Headline & Industrial CTAs */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-7 bg-[#FFFFFF]/90 border border-[#0B0D11] p-7 sm:p-10">
                <div className="space-y-5">
                  {cms.hero_badge && (
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest font-bold text-[#FF4F00]">
                      <span className="w-2 h-2 bg-[#FF4F00] inline-block" />
                      <span>[ {cms.hero_badge} ]</span>
                    </div>
                  )}

                  <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.25rem] font-extrabold uppercase tracking-tight leading-[0.95] text-[#0B0D11]">
                    {cms.hero_title}
                  </h1>

                  <p className="text-base sm:text-lg text-[#525866] max-w-2xl leading-relaxed">
                    {cms.hero_subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={cms.hero_cta_link || "/contact"}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FF4F00] hover:bg-[#E04500] text-[#FFFFFF] font-mono text-xs uppercase tracking-widest font-bold transition-colors"
                    >
                      {cms.hero_cta_text || "Get Started"}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    {cms.hero_secondary_cta_text && (
                      <Link
                        href={cms.hero_secondary_cta_link || "#erp-showcase"}
                        className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FFFFFF] hover:bg-[#0B0D11] text-[#0B0D11] hover:text-[#FFFFFF] border border-[#0B0D11] font-mono text-xs uppercase tracking-widest font-bold transition-colors"
                      >
                        {cms.hero_secondary_cta_text}
                      </Link>
                    )}
                  </div>
                </div>

                {/* Technical System Specs Strip */}
                <div className="pt-5 border-t border-[#D4D8E0] grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-[11px] uppercase tracking-wider text-[#525866]">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF4F00] inline-block shrink-0" />
                    Laravel ERP Backend
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF4F00] inline-block shrink-0" />
                    Admin-Editable CMS
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#FF4F00] inline-block shrink-0" />
                    Live Contact Inbox Sync
                  </span>
                </div>
              </div>

              {/* Right: Stark Jet-Black LIVE TELEMETRY MATRIX Terminal Panel */}
              <div className="lg:col-span-5 bg-[#0B0D11] text-[#FFFFFF] border border-[#0B0D11] flex flex-col justify-between">
                {/* Matrix Header */}
                <div className="px-6 py-4 border-b border-[#262A34] flex items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#FF4F00] font-bold">
                      LIVE TELEMETRY MATRIX
                    </div>
                    <div className="font-display text-xl font-bold uppercase tracking-wide text-[#FFFFFF] mt-0.5">
                      {cms.site_name}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border border-[#262A34] bg-[#14171F] text-[#FFFFFF]">
                    <span
                      className={`w-2 h-2 inline-block ${
                        connected ? "bg-[#FF4F00] animate-pulse" : "bg-[#525866]"
                      }`}
                    />
                    {connected ? "SYS://LIVE" : "SYS://READY"}
                  </span>
                </div>

                {cms.hero_image_url ? (
                  <div className="border-b border-[#262A34]">
                    <img
                      src={cms.hero_image_url}
                      alt={cms.site_name}
                      className="w-full h-44 object-cover"
                    />
                  </div>
                ) : null}

                {/* Exposed Inner Hairline 2x2 Stats Grid */}
                <div className="grid grid-cols-2 gap-px bg-[#262A34] flex-1">
                  {(cms.stats_json || []).slice(0, 4).map((st, idx) => (
                    <div
                      key={idx}
                      className="bg-[#0B0D11] p-5 sm:p-6 flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#525866]">
                        <span>[0{idx + 1}]</span>
                        <span className="text-[#FF4F00]">ACTIVE</span>
                      </div>
                      <div>
                        <div className="font-mono text-3xl sm:text-4xl font-bold text-[#FFFFFF] tabular-nums tracking-tight">
                          {st.value}
                          <span className="text-[#FF4F00]">{st.suffix || ""}</span>
                        </div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-[#9AA1B2] mt-1.5">
                          {st.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Matrix Footer CMS Link */}
                <div className="px-6 py-4 border-t border-[#262A34] bg-[#101319] flex items-center justify-between gap-3 font-mono text-[11px]">
                  <div className="text-[#9AA1B2]">
                    EDIT COPY IN LARAVEL ADMIN &rarr; WEBSITE CMS
                  </div>
                  <a
                    href={`${apiBaseUrl}/website-cms`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[#FF4F00] hover:text-[#FFFFFF] transition-colors"
                  >
                    EDIT_CMS
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities / Modules Grid (Zero-Gap Exposed Swiss Grid) */}
        <section className="py-20 bg-[#FFFFFF] border-b border-[#0B0D11]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-3xl">
                <div className="font-mono text-xs uppercase tracking-widest font-bold text-[#FF4F00] mb-2">
                  [01] // INTEGRATED ERP MODULES
                </div>
                <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-none text-[#0B0D11]">
                  {cms.features_section_title}
                </h2>
                <p className="text-base text-[#525866] mt-3 leading-relaxed">
                  {cms.features_section_subtitle}
                </p>
              </div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#525866] border border-[#D4D8E0] bg-[#F2F3F5] px-3 py-2 shrink-0">
                MODULES_LOADED //{" "}
                <strong className="text-[#0B0D11] tabular-nums">
                  {String((cms.features_json || []).length).padStart(2, "0")}
                </strong>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#D4D8E0] border border-[#D4D8E0]">
              {(cms.features_json || []).map((feat, idx) => (
                <div
                  key={idx}
                  className="group bg-[#FFFFFF] p-7 border-t-2 border-t-transparent hover:border-t-[#FF4F00] hover:bg-[#F2F3F5]/50 transition-colors flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="font-mono text-xs font-bold text-[#0B0D11] group-hover:text-[#FF4F00] transition-colors tabular-nums">
                        [{String(idx + 1).padStart(2, "0")}]
                      </span>
                      {feat.badge && (
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 border border-[#D4D8E0] bg-[#F2F3F5] text-[#0B0D11]">
                          {feat.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B0D11]">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#525866] mt-2.5 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#D4D8E0] font-mono text-[10px] uppercase tracking-widest text-[#525866] flex items-center justify-between">
                    <span>STATUS // OPERATIONAL</span>
                    <span className="w-2 h-2 bg-[#0B0D11] group-hover:bg-[#FF4F00] transition-colors inline-block" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live ERP Interactive Showcase Section */}
        <section id="erp-showcase" className="py-20 bg-[#F2F3F5] border-b border-[#0B0D11]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-3xl">
                <div className="font-mono text-xs uppercase tracking-widest font-bold text-[#FF4F00] mb-2">
                  [02] // CONNECTED LARAVEL ERP TELEMETRY
                </div>
                <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-none text-[#0B0D11]">
                  {cms.showcase_title}
                </h2>
                <p className="text-base text-[#525866] mt-3 leading-relaxed">
                  {cms.showcase_subtitle}
                </p>
              </div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#525866] shrink-0">
                <span className="mr-2">ENDPOINT:</span>
                <code className="bg-[#0B0D11] text-[#FF4F00] px-2.5 py-1.5 font-mono font-semibold">
                  GET /api/public/erp-data
                </code>
              </div>
            </div>

            <ErpShowcase erp={erp} />
          </div>
        </section>

        {/* Workflow Steps — Horizontal 4-Cell Exposed Industrial Pipeline Strip */}
        <section className="py-20 bg-[#FFFFFF] border-b border-[#0B0D11]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <div className="font-mono text-xs uppercase tracking-widest font-bold text-[#FF4F00] mb-2">
                [03] // OPERATIONAL PIPELINE
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-none text-[#0B0D11]">
                How We Deliver Seamless Results
              </h2>
              <p className="text-[#525866] mt-3 text-base">
                Every stage connects cleanly between this storefront and our {cms.site_name} backend operations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#0B0D11] divide-y sm:divide-y-0 sm:divide-x divide-[#0B0D11] bg-[#FFFFFF]">
              {APP_CONFIG.workflowSteps.map((ws) => (
                <div key={ws.step} className="p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#FF4F00] pb-3 mb-4 border-b border-[#D4D8E0] w-full">
                      <span className="w-2 h-2 bg-[#FF4F00] inline-block" />
                      STEP // {ws.step}
                    </div>
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B0D11]">
                      {ws.title}
                    </h3>
                    <p className="text-sm text-[#525866] mt-2.5 leading-relaxed">
                      {ws.desc}
                    </p>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#525866]">
                    STAGE_{ws.step} // VERIFIED
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimonials — Stark Jet-Black Dispatch-Log Style */}
        {(cms.testimonials_json || []).length > 0 && (
          <section className="py-20 bg-[#0B0D11] text-[#FFFFFF] swiss-grid-dark border-b border-[#262A34]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                <div className="max-w-2xl">
                  <div className="font-mono text-xs uppercase tracking-widest font-bold text-[#FF4F00] mb-2">
                    [04] // VERIFIED DISPATCH LOGS
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-none text-[#FFFFFF]">
                    Trusted by Clients &amp; Stakeholders
                  </h2>
                </div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#9AA1B2] border border-[#262A34] bg-[#14171F] px-3 py-2">
                  AUDIT_STATUS // VERIFIED_PARTNERS
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#262A34] border border-[#262A34]">
                {cms.testimonials_json.map((t, idx) => (
                  <div
                    key={idx}
                    className="bg-[#0B0D11] p-7 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#262A34]">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#9AA1B2]">
                          LOG_VERIFIED // 0{idx + 1}
                        </span>
                        <div className="flex gap-1 text-[#FF4F00]">
                          {Array.from({ length: t.rating || 5 }).map((_, s) => (
                            <Star key={s} className="w-3.5 h-3.5 fill-[#FF4F00]" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-[#D4D8E0] leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#262A34]">
                      <div className="font-display text-lg font-bold uppercase tracking-wide text-[#FFFFFF]">
                        {t.name}
                      </div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#FF4F00] mt-0.5">
                        {t.role} &middot; {t.organization}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Accordion */}
        <section className="py-20 bg-[#F2F3F5]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <div className="font-mono text-xs uppercase tracking-widest font-bold text-[#FF4F00] mb-2">
                [05] // SYSTEM DOCUMENTATION &amp; FAQ
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-none text-[#0B0D11]">
                Frequently Asked Questions
              </h2>
              <p className="text-[#525866] mt-2.5 text-sm sm:text-base">
                Answers managed directly from our Laravel Website CMS.
              </p>
            </div>
            <FaqAccordion items={cms.faq_json || []} />
          </div>
        </section>

        {/* Bottom CTA Banner — Full-Bleed High-Visibility Safety Orange Industrial Dispatch Band */}
        <section className="bg-[#FF4F00] text-[#FFFFFF] border-t border-[#0B0D11]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest font-bold text-[#0B0D11] bg-[#FFFFFF]/20 px-2.5 py-1">
                <span className="w-2 h-2 bg-[#0B0D11] inline-block" />
                DISPATCH_PRIORITY // ENTERPRISE_DESK
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-[0.95] text-[#FFFFFF]">
                {cms.cta_banner_title}
              </h2>
              <p className="text-[#FFFFFF]/90 text-sm sm:text-base max-w-xl">
                {cms.cta_banner_subtitle}
              </p>
            </div>
            <Link
              href={cms.cta_banner_button_link || "/contact"}
              className="shrink-0 inline-flex items-center gap-3 px-8 py-4 bg-[#0B0D11] hover:bg-[#1E222B] text-[#FFFFFF] font-mono text-xs uppercase tracking-widest font-bold transition-colors border border-[#0B0D11]"
            >
              {cms.cta_banner_button_text || "Contact Us"}
              <ArrowRight className="w-4 h-4 text-[#FF4F00]" />
            </Link>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
