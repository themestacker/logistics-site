import { FileText } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export const dynamic = "force-dynamic";

export default async function TermsOfServicePage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("terms-of-service");

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className={`bg-gradient-to-br ${APP_CONFIG.theme.heroBg} text-white py-14`}>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/80 mb-3">
              <FileText className="w-4 h-4" /> Service Agreement
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold">Terms of Service</h1>
            <p className="text-white/80 mt-2 text-sm">
              {cms.site_name} · Managed via Laravel Website CMS
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs">
              <MarkdownRenderer content={cms.terms_of_service_content} />
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
