import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("contact");

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F3F5] text-[#0B0D11]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Swiss Industrial Header */}
        <section className="bg-[#0B0D11] text-[#FFFFFF] swiss-grid-dark border-b-2 border-[#FF4F00] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest font-bold text-[#FF4F00] mb-3">
              <span className="w-2 h-2 bg-[#FF4F00] inline-block" />
              [ DIRECT ERP CONTACT DESK ]
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight leading-[0.95]">
              Contact {cms.site_name}
            </h1>
            <p className="text-[#D4D8E0] mt-3 max-w-2xl text-base">
              Submit your inquiry below — it is delivered straight to our Laravel ERP Admin Panel with a unique tracking reference.
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Direct Channels & Integration Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#FFFFFF] border border-[#0B0D11]">
                <div className="bg-[#0B0D11] text-[#FFFFFF] px-6 py-3.5 font-mono text-xs uppercase tracking-wider">
                  <span className="text-[#FF4F00] font-bold">[CH-01]</span> // DIRECT_CHANNELS
                </div>
                <div className="divide-y divide-[#D4D8E0]">
                  <div className="p-5 flex items-start gap-3.5">
                    <Mail className="w-5 h-5 mt-0.5 shrink-0 text-[#FF4F00]" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#525866]">
                        EMAIL_DESK
                      </div>
                      <a
                        href={`mailto:${cms.contact_email}`}
                        className="font-mono text-sm font-semibold text-[#0B0D11] hover:text-[#FF4F00] transition-colors break-all"
                      >
                        {cms.contact_email}
                      </a>
                    </div>
                  </div>
                  <div className="p-5 flex items-start gap-3.5">
                    <Phone className="w-5 h-5 mt-0.5 shrink-0 text-[#FF4F00]" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#525866]">
                        TELEPHONE
                      </div>
                      <div className="font-mono text-sm font-semibold text-[#0B0D11] tabular-nums">
                        {cms.contact_phone}
                      </div>
                    </div>
                  </div>
                  <div className="p-5 flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-[#FF4F00]" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#525866]">
                        HUB_HEADQUARTERS
                      </div>
                      <div className="text-sm text-[#0B0D11] mt-0.5 leading-relaxed">
                        {cms.contact_address}
                      </div>
                    </div>
                  </div>
                  <div className="p-5 flex items-start gap-3.5">
                    <Clock className="w-5 h-5 mt-0.5 shrink-0 text-[#FF4F00]" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-[#525866]">
                        OPERATING_HOURS
                      </div>
                      <div className="text-sm text-[#0B0D11] mt-0.5 leading-relaxed">
                        {cms.business_hours}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#0B0D11] text-[#FFFFFF] border border-[#0B0D11] p-6 space-y-2.5">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider font-bold text-[#FF4F00]">
                  <ShieldCheck className="w-4 h-4" /> ADMIN PANEL INTEGRATION
                </div>
                <p className="text-xs text-[#D4D8E0] leading-relaxed">
                  Messages submitted here POST to{" "}
                  <code className="bg-[#1B1F29] text-[#FF4F00] px-1.5 py-0.5 font-mono">
                    /api/public/contact
                  </code>{" "}
                  on the Laravel backend and appear immediately in the{" "}
                  <strong className="text-[#FFFFFF]">Contact Inquiries</strong> inbox inside the ERP Admin Panel.
                </p>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-[#FFFFFF] border border-[#0B0D11] p-8 font-mono text-xs uppercase tracking-wider text-[#525866]">
                    LOADING_DISPATCH_FORM...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
