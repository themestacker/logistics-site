import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  Layers,
  Sparkles,
  ShieldCheck,
  Database,
} from "lucide-react";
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
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Hero Section (Backend-modifiable via Laravel Website CMS) */}
        <section
          className={`relative overflow-hidden bg-gradient-to-br ${APP_CONFIG.theme.heroBg} text-white`}
        >
          <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.35),transparent_55%)]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              {cms.hero_badge && (
                <div
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border ${APP_CONFIG.theme.badgeDark}`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {cms.hero_badge}
                </div>
              )}

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                {cms.hero_title}
              </h1>

              <p className="text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
                {cms.hero_subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={cms.hero_cta_link || "/contact"}
                  className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold shadow-lg transition ${APP_CONFIG.theme.accentBg}`}
                >
                  {cms.hero_cta_text || "Get Started"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {cms.hero_secondary_cta_text && (
                  <Link
                    href={cms.hero_secondary_cta_link || "#erp-showcase"}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/20 backdrop-blur transition"
                  >
                    {cms.hero_secondary_cta_text}
                  </Link>
                )}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/75">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Powered by Laravel ERP Backend
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Admin-Editable CMS
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Real-Time Contact Inbox Sync
                </span>
              </div>
            </div>

            {/* Live ERP Snapshot Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white/10 border border-white/15 backdrop-blur-md p-6 sm:p-8 shadow-2xl space-y-6">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Connected ERP Snapshot
                    </div>
                    <div className="text-lg font-bold text-white mt-0.5">{cms.site_name}</div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full bg-white/15 text-white">
                    <Database className="w-3.5 h-3.5" />
                    {connected ? "Live API" : "Ready"}
                  </span>
                </div>

                {cms.hero_image_url ? (
                  <img
                    src={cms.hero_image_url}
                    alt={cms.site_name}
                    className="w-full h-44 object-cover rounded-2xl border border-white/15"
                  />
                ) : null}

                <div className="grid grid-cols-2 gap-3">
                  {(cms.stats_json || []).slice(0, 4).map((st, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-black/20 border border-white/10 p-4"
                    >
                      <div className="text-2xl sm:text-3xl font-extrabold text-white">
                        {st.value}
                        <span className="opacity-80">{st.suffix || ""}</span>
                      </div>
                      <div className="text-xs text-white/70 mt-1">{st.label}</div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl bg-black/20 border border-white/10 p-4 flex items-center justify-between gap-3 text-xs">
                  <div className="text-white/80">
                    Need to update this homepage copy? Edit directly in Laravel Admin &rarr; Website CMS.
                  </div>
                  <a
                    href={`${apiBaseUrl}/website-cms`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-bold text-white underline underline-offset-4"
                  >
                    Edit CMS
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities / Modules Grid (Backend-modifiable) */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border mb-3 ${APP_CONFIG.theme.accentSoft}`}
              >
                <Layers className="w-3.5 h-3.5" /> Integrated ERP Modules
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {cms.features_section_title}
              </h2>
              <p className="text-base text-slate-600 mt-3 leading-relaxed">
                {cms.features_section_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(cms.features_json || []).map((feat, idx) => (
                <div
                  key={idx}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-xs hover:shadow-md hover:border-slate-300 transition flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                        style={{ backgroundColor: cms.primary_color || APP_CONFIG.theme.primaryHex }}
                      >
                        0{idx + 1}
                      </span>
                      {feat.badge && (
                        <span
                          className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${APP_CONFIG.theme.accentSoft}`}
                        >
                          {feat.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{feat.title}</h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live ERP Interactive Showcase Section */}
        <section id="erp-showcase" className={`py-20 border-y border-slate-200/80 ${APP_CONFIG.theme.surfaceTint}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-3xl">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border mb-3 ${APP_CONFIG.theme.accentSoft}`}
                >
                  <Database className="w-3.5 h-3.5" /> Connected Laravel ERP Data
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {cms.showcase_title}
                </h2>
                <p className="text-base text-slate-600 mt-2.5 leading-relaxed">
                  {cms.showcase_subtitle}
                </p>
              </div>
              <div className="text-xs text-slate-500">
                API Endpoint:{" "}
                <code className="bg-white border border-slate-200 px-2 py-1 rounded-md font-mono text-slate-700">
                  GET /api/public/erp-data
                </code>
              </div>
            </div>

            <ErpShowcase erp={erp} />
          </div>
        </section>

        {/* How Our ERP Workflow Delivers */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                How We Deliver Seamless Results
              </h2>
              <p className="text-slate-600 mt-2.5">
                Every stage connects cleanly between this storefront and our {cms.site_name} backend operations.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {APP_CONFIG.workflowSteps.map((ws) => (
                <div key={ws.step} className="rounded-2xl border border-slate-200 p-6 bg-slate-50/50">
                  <div className={`text-3xl font-black opacity-30 ${APP_CONFIG.theme.accentText}`}>
                    {ws.step}
                  </div>
                  <h3 className="font-bold text-slate-900 text-base mt-3">{ws.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{ws.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimonials (Backend-modifiable) */}
        {(cms.testimonials_json || []).length > 0 && (
          <section className="py-20 bg-slate-950 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 mb-2">
                  <ShieldCheck className="w-4 h-4" /> Verified Feedback
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Trusted by Clients & Stakeholders
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.testimonials_json.map((t, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <div className="flex gap-1 text-amber-400">
                        {Array.from({ length: t.rating || 5 }).map((_, s) => (
                          <Star key={s} className="w-4 h-4 fill-amber-400" />
                        ))}
                      </div>
                      <p className="text-sm text-slate-200 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <div className="font-bold text-white text-sm">{t.name}</div>
                      <div className="text-xs text-slate-400">
                        {t.role} · {t.organization}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Accordion (Backend-modifiable) */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
              <p className="text-slate-600 mt-2">
                Answers managed directly from our Laravel Website CMS.
              </p>
            </div>
            <FaqAccordion items={cms.faq_json || []} />
          </div>
        </section>

        {/* Bottom CTA Banner (Backend-modifiable) */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className={`rounded-3xl bg-gradient-to-r ${APP_CONFIG.theme.heroBg} text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl`}
            >
              <div className="max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {cms.cta_banner_title}
                </h2>
                <p className="text-white/80 mt-2 text-sm sm:text-base">
                  {cms.cta_banner_subtitle}
                </p>
              </div>
              <Link
                href={cms.cta_banner_button_link || "/contact"}
                className={`shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold shadow-lg transition ${APP_CONFIG.theme.accentBg}`}
              >
                {cms.cta_banner_button_text || "Contact Us"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
