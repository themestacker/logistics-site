import Link from "next/link";
import { Target, Eye, HeartHandshake, Users, ArrowRight } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("about");

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className={`bg-gradient-to-br ${APP_CONFIG.theme.heroBg} text-white py-20`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <span className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border mb-4 ${APP_CONFIG.theme.badgeDark}`}>
              About {cms.site_name}
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              {cms.about_title}
            </h1>
            <p className="text-lg text-white/80 mt-4 leading-relaxed max-w-3xl">
              {cms.about_subtitle}
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Our Story</h2>
              <p className="text-slate-600 leading-relaxed text-base whitespace-pre-line">
                {cms.about_story}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {(cms.stats_json || []).map((s, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 p-4 bg-slate-50">
                    <div className="text-2xl font-extrabold text-slate-900">
                      {s.value}{s.suffix || ""}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-slate-200 p-6 bg-slate-50/70">
                <div className="flex items-center gap-2 font-bold text-slate-900 mb-2">
                  <Target className={`w-5 h-5 ${APP_CONFIG.theme.accentText}`} /> Our Mission
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{cms.mission}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6 bg-slate-50/70">
                <div className="flex items-center gap-2 font-bold text-slate-900 mb-2">
                  <Eye className={`w-5 h-5 ${APP_CONFIG.theme.accentText}`} /> Our Vision
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{cms.vision}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        {(cms.values_json || []).length > 0 && (
          <section className={`py-16 border-y border-slate-200 ${APP_CONFIG.theme.surfaceTint}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                <HeartHandshake className="w-4 h-4" /> Guiding Principles
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">
                Core Values We Live By
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.values_json.map((v, i) => (
                  <div key={i} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                    <h3 className="font-bold text-slate-900 text-lg">{v.title}</h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{v.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Leadership Team */}
        {(cms.team_json || []).length > 0 && (
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                <Users className="w-4 h-4" /> Leadership
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8">
                Meet Our Leadership Team
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.team_json.map((member, idx) => (
                  <div key={idx} className="rounded-2xl border border-slate-200 p-6 bg-white shadow-xs">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold text-base mb-4"
                      style={{ backgroundColor: cms.primary_color || APP_CONFIG.theme.primaryHex }}
                    >
                      {member.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
                    </div>
                    <h3 className="font-bold text-slate-900 text-lg">{member.name}</h3>
                    <div className={`text-xs font-semibold mt-0.5 ${APP_CONFIG.theme.accentText}`}>
                      {member.role}
                    </div>
                    <p className="text-sm text-slate-600 mt-3 leading-relaxed">{member.bio}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12 text-center">
                <Link
                  href="/contact"
                  className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold shadow-sm transition ${APP_CONFIG.theme.accentBg}`}
                >
                  Connect With Our Team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
