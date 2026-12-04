import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("contact");

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className={`bg-gradient-to-br ${APP_CONFIG.theme.heroBg} text-white py-16`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border mb-3 ${APP_CONFIG.theme.badgeDark}`}>
              Direct ERP Contact Desk
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Contact {cms.site_name}
            </h1>
            <p className="text-white/80 mt-3 max-w-2xl text-base">
              Submit your inquiry below — it is delivered straight to our Laravel ERP Admin Panel with a unique tracking reference.
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
                <h2 className="text-lg font-bold text-slate-900">Reach Us Directly</h2>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className={`w-5 h-5 mt-0.5 shrink-0 ${APP_CONFIG.theme.accentText}`} />
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Email</div>
                      <a href={`mailto:${cms.contact_email}`} className="font-semibold text-slate-900 hover:underline">
                        {cms.contact_email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className={`w-5 h-5 mt-0.5 shrink-0 ${APP_CONFIG.theme.accentText}`} />
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Phone</div>
                      <div className="font-semibold text-slate-900">{cms.contact_phone}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className={`w-5 h-5 mt-0.5 shrink-0 ${APP_CONFIG.theme.accentText}`} />
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Address</div>
                      <div className="text-slate-700">{cms.contact_address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className={`w-5 h-5 mt-0.5 shrink-0 ${APP_CONFIG.theme.accentText}`} />
                    <div>
                      <div className="text-xs font-semibold text-slate-500">Operating Hours</div>
                      <div className="text-slate-700">{cms.business_hours}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Admin Panel Integration
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Messages submitted here POST to <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono">/api/public/contact</code> on the Laravel backend and appear immediately in the <strong>Contact Inquiries</strong> inbox inside the ERP Admin Panel.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense fallback={<div className="bg-white rounded-2xl border border-slate-200 p-8 text-sm text-slate-500">Loading contact form...</div>}>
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
