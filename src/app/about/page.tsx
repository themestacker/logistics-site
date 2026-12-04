import Link from "next/link";
import { Target, Eye, ArrowRight } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("about");

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F3F5] text-[#0B0D11]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Swiss Industrial Page Header */}
        <section className="bg-[#0B0D11] text-[#FFFFFF] swiss-grid-dark border-b-2 border-[#FF4F00] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest font-bold text-[#FF4F00] mb-4">
                <span className="w-2 h-2 bg-[#FF4F00] inline-block" />
                [ PROFILE // ABOUT {cms.site_name} ]
              </div>
              <h1 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95]">
                {cms.about_title}
              </h1>
              <p className="text-base sm:text-lg text-[#D4D8E0] mt-4 leading-relaxed max-w-3xl">
                {cms.about_subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Story + Mission/Vision Grid */}
        <section className="py-16 bg-[#FFFFFF] border-b border-[#0B0D11]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="font-mono text-xs uppercase tracking-widest font-bold text-[#FF4F00] mb-2">
                  [01] // NETWORK OVERVIEW
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0B0D11]">
                  Our Story
                </h2>
              </div>
              <p className="text-[#525866] leading-relaxed text-base whitespace-pre-line">
                {cms.about_story}
              </p>

              {/* Exposed 4-Cell Stats Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#0B0D11] border border-[#0B0D11] pt-0">
                {(cms.stats_json || []).map((s, idx) => (
                  <div key={idx} className="bg-[#F2F3F5] p-4">
                    <div className="font-mono text-[10px] text-[#FF4F00] font-bold mb-1">
                      [0{idx + 1}]
                    </div>
                    <div className="font-mono text-2xl font-bold text-[#0B0D11] tabular-nums">
                      {s.value}
                      <span className="text-[#FF4F00]">{s.suffix || ""}</span>
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#525866] mt-1">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 border border-[#0B0D11] divide-y divide-[#0B0D11]">
              <div className="p-6 sm:p-7 bg-[#F2F3F5]">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest font-bold text-[#0B0D11] mb-3">
                  <Target className="w-4 h-4 text-[#FF4F00]" />
                  <span>[02] // OUR MISSION</span>
                </div>
                <p className="text-sm text-[#525866] leading-relaxed">{cms.mission}</p>
              </div>
              <div className="p-6 sm:p-7 bg-[#FFFFFF]">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest font-bold text-[#0B0D11] mb-3">
                  <Eye className="w-4 h-4 text-[#FF4F00]" />
                  <span>[03] // OUR VISION</span>
                </div>
                <p className="text-sm text-[#525866] leading-relaxed">{cms.vision}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        {(cms.values_json || []).length > 0 && (
          <section className="py-16 bg-[#F2F3F5] border-b border-[#0B0D11]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="font-mono text-xs uppercase tracking-widest font-bold text-[#FF4F00] mb-2">
                [04] // OPERATING PRINCIPLES
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0B0D11] mb-8">
                Core Values We Live By
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#D4D8E0] border border-[#D4D8E0]">
                {cms.values_json.map((v, i) => (
                  <div
                    key={i}
                    className="bg-[#FFFFFF] p-7 border-t-2 border-t-transparent hover:border-t-[#FF4F00] transition-colors"
                  >
                    <div className="font-mono text-xs font-bold text-[#FF4F00] mb-3">
                      [V0{i + 1}]
                    </div>
                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B0D11]">
                      {v.title}
                    </h3>
                    <p className="text-sm text-[#525866] mt-2.5 leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Leadership Team */}
        {(cms.team_json || []).length > 0 && (
          <section className="py-16 bg-[#FFFFFF]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="font-mono text-xs uppercase tracking-widest font-bold text-[#FF4F00] mb-2">
                [05] // COMMAND LEADERSHIP
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0B0D11] mb-8">
                Meet Our Leadership Team
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#0B0D11] border border-[#0B0D11]">
                {cms.team_json.map((member, idx) => (
                  <div key={idx} className="bg-[#FFFFFF] p-7 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 bg-[#0B0D11] text-[#FF4F00] flex items-center justify-center font-display font-extrabold text-xl tracking-wider">
                          {member.name
                            .split(" ")
                            .map((w) => w[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#525866]">
                          EXEC // 0{idx + 1}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B0D11]">
                        {member.name}
                      </h3>
                      <div className="font-mono text-[11px] uppercase tracking-wider font-bold text-[#FF4F00] mt-1">
                        {member.role}
                      </div>
                      <p className="text-sm text-[#525866] mt-3 leading-relaxed">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#FF4F00] hover:bg-[#E04500] text-[#FFFFFF] font-mono text-xs uppercase tracking-widest font-bold transition-colors"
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
