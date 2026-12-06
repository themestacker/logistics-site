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

  const inputClass =
    "w-full border border-[#D4D8E0] bg-[#F2F3F5] px-3.5 py-2.5 text-sm text-[#0B0D11] placeholder:text-[#525866]/70 focus:bg-[#FFFFFF] focus:border-[#0B0D11] focus:outline-none transition-colors";
  const labelClass =
    "block font-mono text-[11px] uppercase tracking-wider font-semibold text-[#525866] mb-1.5";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FFFFFF] border border-[#0B0D11]"
    >
      {/* Terminal Header Bar */}
      <div className="bg-[#0B0D11] text-[#FFFFFF] px-6 py-4 border-b border-[#262A34] flex items-center justify-between gap-3">
        <div className="font-mono text-xs uppercase tracking-wider">
          <span className="text-[#FF4F00] font-bold">[INQ-01]</span> // DISPATCH_INQUIRY_FORM
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#D4D8E0] border border-[#262A34] px-2 py-0.5">
          POST /api/contact
        </span>
      </div>

      <div className="p-6 sm:p-8 space-y-5">
        <div className="pb-4 border-b border-[#D4D8E0]">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#0B0D11]">
            Send Us an Inquiry
          </h2>
          <p className="text-sm text-[#525866] mt-1">
            Every submission is logged immediately in the {APP_CONFIG.brand} Laravel Admin Panel under Contact Inquiries.
          </p>
        </div>

        {result && (
          <div
            className={`p-4 border-2 flex items-start gap-3 text-sm ${
              result.type === "success"
                ? "bg-[#0B0D11] border-[#0B0D11] text-[#FFFFFF]"
                : "bg-[#FFF5F2] border-[#FF4F00] text-[#0B0D11]"
            }`}
          >
            {result.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 text-[#FF4F00] shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-[#FF4F00] shrink-0 mt-0.5" />
            )}
            <div>
              <div className="font-semibold">{result.message}</div>
              {result.ref && (
                <div className="font-mono text-xs mt-2 bg-[#FF4F00] text-[#FFFFFF] inline-block px-2.5 py-1 font-bold tracking-wider">
                  REFERENCE_ID // {result.ref}
                </div>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Full Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Email Address *</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (312) 555-0182"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Organization / Affiliation</label>
            <input
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Company, family, or institute name"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelClass}>Inquiry Category</label>
            <select
              value={inquiryType}
              onChange={(e) => setInquiryType(e.target.value)}
              className={inputClass}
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
              <label className={labelClass}>{field.label}</label>
              <input
                type="text"
                value={extra[field.key] || ""}
                onChange={(e) =>
                  setExtra((prev) => ({ ...prev, [field.key]: e.target.value }))
                }
                placeholder={field.placeholder}
                className={inputClass}
              />
            </div>
          ))}
        </div>

        <div>
          <label className={labelClass}>Subject *</label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="How can our team assist you?"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Message *</label>
          <textarea
            required
            rows={5}
            minLength={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share relevant details, preferred dates, or questions..."
            className={inputClass}
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#FF4F00] hover:bg-[#E04500] text-[#FFFFFF] font-mono text-xs uppercase tracking-widest font-bold transition-colors disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> TRANSMITTING TO ERP...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" /> SUBMIT INQUIRY
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
