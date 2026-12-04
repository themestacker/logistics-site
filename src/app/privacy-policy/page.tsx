import { Shield } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("privacy-policy");

  return (
    <div className="min-h-screen flex flex-col bg-[#F2F3F5] text-[#0B0D11]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="bg-[#0B0D11] text-[#FFFFFF] swiss-grid-dark border-b-2 border-[#FF4F00] py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest font-bold text-[#FF4F00] mb-3">
              <Shield className="w-4 h-4" /> [ DOC // LEGAL &amp; PRIVACY GOVERNANCE ]
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight leading-none">
              Privacy Policy
            </h1>
            <p className="font-mono text-xs uppercase tracking-wider text-[#9AA1B2] mt-3">
              {cms.site_name} &middot; Managed via Laravel Website CMS
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#FFFFFF] border border-[#0B0D11] p-6 sm:p-10">
              <MarkdownRenderer content={cms.privacy_policy_content} />
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
