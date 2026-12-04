"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";

export function ContactForm() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [inquiryType, setInquiryType] = useState<string>(
    APP_CONFIG.inquiryTypes[0]?.value || "general"
  );
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [extra, setExtra] = useState<Record<string, string>>({});

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "error";
    message: string;
    ref?: string;
  } | null>(null);

  useEffect(() => {
    const qType = searchParams.get("type");
    const qSubject = searchParams.get("subject");
    if (qType) setInquiryType(qType);
    if (qSubject) setSubject(qSubject);
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    const cleanMetadata: Record<string, string> = {};
    for (const [k, v] of Object.entries(extra)) {
      if (v.trim()) cleanMetadata[k] = v.trim();
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          organization,
          inquiry_type: inquiryType,
          subject,
          message,
          metadata: Object.keys(cleanMetadata).length > 0 ? cleanMetadata : undefined,
        }),
      });
      const json = await res.json();

      if (res.ok && json.success) {
        setResult({
          type: "success",
          message:
            json.message ||
            "Your message has been delivered to our Laravel ERP Admin Panel!",
          ref: json.data?.reference_code,
        });
        setName("");
        setEmail("");
        setPhone("");
        setOrganization("");
        setSubject("");
        setMessage("");
        setExtra({});
      } else {
        setResult({
          type: "error",
          message:
            json.message ||
            "Please check your form details or verify the Laravel backend server is running.",
        });
      }
    } catch {
      setResult({
        type: "error",
        message: "Network error while sending inquiry to the ERP backend.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div>
        <h2 className="text-xl font-bold text-slate-900">Send Us an Inquiry</h2>
        <p className="text-sm text-slate-500 mt-1">
          Every submission is logged immediately in the {APP_CONFIG.brand} Laravel Admin Panel under Contact Inquiries.
        </p>
      </div>

      {result && (
        <div
          className={`rounded-xl p-4 border flex items-start gap-3 text-sm ${
            result.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-900"
              : "bg-rose-50 border-rose-200 text-rose-900"
          }`}
        >
          {result.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          )}
          <div>
            <div className="font-semibold">{result.message}</div>
            {result.ref && (
              <div className="text-xs mt-1 font-mono bg-white/80 inline-block px-2 py-0.5 rounded border border-emerald-200">
                Reference ID: {result.ref}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Organization / Affiliation
          </label>
          <input
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Company, family, or institute name"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            Inquiry Category
          </label>
          <select
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
          >
            {APP_CONFIG.inquiryTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {APP_CONFIG.extraFields.map((field) => (
          <div key={field.key}>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {field.label}
            </label>
            <input
              type="text"
              value={extra[field.key] || ""}
              onChange={(e) =>
                setExtra((prev) => ({ ...prev, [field.key]: e.target.value }))
              }
              placeholder={field.placeholder}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
            />
          </div>
        ))}
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
          Subject *
        </label>
        <input
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="How can our team assist you?"
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
          Message *
        </label>
        <textarea
          required
          rows={5}
          minLength={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share relevant details, preferred dates, or questions..."
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-500"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold shadow-sm transition disabled:opacity-60 ${APP_CONFIG.theme.accentBg}`}
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Submitting to ERP...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" /> Submit Inquiry
          </>
        )}
      </button>
    </form>
  );
}
