"use client";

import { useState } from "react";
import { Radar, Calculator, Truck, Loader2, CheckCircle2, MapPin, AlertTriangle } from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const [awb, setAwb] = useState("");
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackResult, setTrackResult] = useState<any>(null);
  const [trackError, setTrackError] = useState<string | null>(null);

  const [weight, setWeight] = useState("2.5");
  const [serviceType, setServiceType] = useState("express");
  const [rateLoading, setRateLoading] = useState(false);
  const [rateResult, setRateResult] = useState<any>(null);

  const hubs: any[] = erp.hubs || [];
  const zones: any[] = erp.service_zones || [];
  const sampleAwbs: any[] = erp.sample_awbs || [];

  async function handleTrack(e: React.FormEvent) {
    e.preventDefault();
    if (!awb.trim()) return;
    setTrackLoading(true);
    setTrackError(null);
    setTrackResult(null);
    try {
      const res = await fetch(`/api/track/${encodeURIComponent(awb.trim())}`);
      const json = await res.json();
      if (!res.ok) {
        setTrackError(json.message || json.error || "AWB not found in live ERP database.");
      } else {
        setTrackResult(json);
      }
    } catch {
      setTrackError("Failed to contact tracking API.");
    } finally {
      setTrackLoading(false);
    }
  }

  async function handleCalcRate(e: React.FormEvent) {
    e.preventDefault();
    setRateLoading(true);
    setRateResult(null);
    try {
      const res = await fetch("/api/rates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ weight: Number(weight), service_type: serviceType }),
      });
      const json = await res.json();
      if (res.ok && !json.error) {
        setRateResult({ live: true, ...json });
      } else {
        // Transparent indicative fallback when backend isn't started yet (USD)
        const w = Math.max(0.5, Number(weight) || 1);
        const base = serviceType === "express" ? 18.5 : 9.75;
        const perUnit = serviceType === "express" ? 3.25 : 1.65;
        const freight = Number((base + Math.max(0, w - 0.5) * perUnit).toFixed(2));
        const surcharge = Number((freight * 0.085).toFixed(2));
        setRateResult({
          live: false,
          freight_charge: freight,
          tax: surcharge,
          total_amount: Number((freight + surcharge).toFixed(2)),
          service_type: serviceType,
        });
      }
    } catch {
      setRateResult(null);
    } finally {
      setRateLoading(false);
    }
  }

  return (
    <div className="space-y-10">
      {/* Dual Command Terminal Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#0B0D11] border border-[#0B0D11]">
        {/* Panel 01: Live AWB Shipment Tracker */}
        <div className="bg-[#FFFFFF] flex flex-col">
          {/* Dark Terminal Header Bar */}
          <div className="bg-[#0B0D11] text-[#FFFFFF] px-6 py-4 border-b border-[#262A34] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider">
              <Radar className="w-4 h-4 text-[#FF4F00]" />
              <span className="text-[#FF4F00] font-bold">[TRK-01]</span>
              <span>AWB_TELEMETRY_TRACKER</span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#D4D8E0] border border-[#262A34] px-2 py-0.5">
              <span className="w-1.5 h-1.5 bg-[#FF4F00] inline-block animate-pulse" />
              SYS://TRACK
            </span>
          </div>

          {/* Crisp White Command Body */}
          <div className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col">
            <div>
              <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B0D11]">
                Track Your Parcel Across Hubs
              </h3>
              <p className="text-xs text-[#525866] font-mono mt-1">
                QUERY LIVE HUB SCANS, MANIFEST TRANSIT &amp; LAST-MILE POD STATUS
              </p>
            </div>

            <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-0 border border-[#0B0D11]">
              <input
                type="text"
                value={awb}
                onChange={(e) => setAwb(e.target.value)}
                placeholder="ENTER AWB NUMBER (E.G., TRM100001)"
                className="flex-1 bg-[#F2F3F5] px-4 py-3 font-mono text-xs uppercase tracking-wider text-[#0B0D11] placeholder:text-[#525866] focus:outline-none focus:bg-[#FFFFFF]"
              />
              <button
                type="submit"
                disabled={trackLoading}
                className="px-6 py-3 bg-[#FF4F00] hover:bg-[#E04500] text-[#FFFFFF] font-mono text-xs uppercase tracking-widest font-bold transition-colors inline-flex items-center justify-center gap-2 border-t sm:border-t-0 sm:border-l border-[#0B0D11] disabled:opacity-60"
              >
                {trackLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    SCANNING
                  </>
                ) : (
                  "TRACK AWB"
                )}
              </button>
            </form>

            {sampleAwbs.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#525866]">
                <span className="uppercase tracking-wider">LIVE_AWBS:</span>
                {sampleAwbs.map((s) => (
                  <button
                    key={s.awb_number}
                    type="button"
                    onClick={() => setAwb(s.awb_number)}
                    className="px-2 py-1 border border-[#D4D8E0] bg-[#F2F3F5] hover:border-[#FF4F00] hover:text-[#FF4F00] text-[#0B0D11] font-semibold transition-colors"
                  >
                    {s.awb_number}
                  </button>
                ))}
              </div>
            )}

            {trackError && (
              <div className="border border-[#0B0D11] bg-[#0B0D11] text-[#FFFFFF] p-4 flex items-start gap-3 font-mono text-xs">
                <AlertTriangle className="w-4 h-4 text-[#FF4F00] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[#FF4F00] font-bold uppercase tracking-wider text-[10px]">
                    ERR://TRACK_LOOKUP_FAILED
                  </div>
                  <div className="mt-1 text-[#D4D8E0]">{trackError}</div>
                </div>
              </div>
            )}

            {trackResult && (
              <div className="border border-[#0B0D11] bg-[#0B0D11] text-[#FFFFFF] flex-1">
                <div className="px-4 py-2.5 border-b border-[#262A34] flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-bold text-[#FF4F00] tabular-nums">
                    AWB // {trackResult.awb_number || trackResult.shipment?.awb_number || awb}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#FF4F00] text-[#FFFFFF] font-bold uppercase text-[10px] tracking-wider">
                    <CheckCircle2 className="w-3 h-3" />
                    {trackResult.status || trackResult.shipment?.status || "Tracked"}
                  </span>
                </div>
                <pre className="p-4 font-mono text-[11px] text-[#D4D8E0] overflow-x-auto max-h-48 leading-relaxed">
                  {JSON.stringify(trackResult, null, 2)}
                </pre>
              </div>
            )}

            {!trackResult && !trackError && (
              <div className="mt-auto border border-dashed border-[#D4D8E0] bg-[#F2F3F5] p-4 font-mono text-[11px] text-[#525866] flex items-center justify-between">
                <span>ENDPOINT: /api/track/[awb]</span>
                <span className="text-[#0B0D11] font-semibold">STANDBY</span>
              </div>
            )}
          </div>
        </div>

        {/* Panel 02: Live Shipping Rate Calculator */}
        <div className="bg-[#FFFFFF] flex flex-col">
          {/* Dark Terminal Header Bar */}
          <div className="bg-[#0B0D11] text-[#FFFFFF] px-6 py-4 border-b border-[#262A34] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider">
              <Calculator className="w-4 h-4 text-[#FF4F00]" />
              <span className="text-[#FF4F00] font-bold">[RTE-02]</span>
              <span>FREIGHT_RATE_ENGINE</span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#D4D8E0] border border-[#262A34] px-2 py-0.5">
              POST /api/rates
            </span>
          </div>

          {/* Crisp White Command Body */}
          <div className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col">
            <div>
              <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B0D11]">
                Estimate Shipping Cost
              </h3>
              <p className="text-xs text-[#525866] font-mono mt-1">
                INSTANT MULTI-ZONE USD FREIGHT SLABS + FUEL &amp; DOT SURCHARGE
              </p>
            </div>

            <form onSubmit={handleCalcRate} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider font-semibold text-[#525866] mb-1.5">
                  Weight (LBS)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full border border-[#0B0D11] bg-[#F2F3F5] focus:bg-[#FFFFFF] focus:border-[#FF4F00] px-3 py-2.5 font-mono text-sm font-semibold tabular-nums text-[#0B0D11] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase tracking-wider font-semibold text-[#525866] mb-1.5">
                  Service Tier
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full border border-[#0B0D11] bg-[#F2F3F5] focus:bg-[#FFFFFF] focus:border-[#FF4F00] px-3 py-2.5 font-mono text-xs uppercase font-semibold text-[#0B0D11] focus:outline-none"
                >
                  <option value="express">Express Air</option>
                  <option value="standard">Standard Surface</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  disabled={rateLoading}
                  className="w-full py-2.5 px-4 bg-[#0B0D11] hover:bg-[#FF4F00] text-[#FFFFFF] font-mono text-xs uppercase tracking-widest font-bold transition-colors border border-[#0B0D11] disabled:opacity-60"
                >
                  {rateLoading ? "COMPUTING..." : "CALCULATE"}
                </button>
              </div>
            </form>

            {rateResult && (
              <div className="border-2 border-[#0B0D11] bg-[#F2F3F5] p-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest font-bold text-[#FF4F00]">
                    <span className="w-1.5 h-1.5 bg-[#FF4F00] inline-block" />
                    {rateResult.live
                      ? "LIVE ERP RATE CARD RESULT"
                      : "INDICATIVE ESTIMATE (START LARAVEL API FOR LIVE SLABS)"}
                  </div>
                  <div className="font-mono text-xs text-[#525866] mt-1 tabular-nums">
                    FREIGHT: ${Number(rateResult.freight_charge ?? rateResult.base_rate ?? 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} &nbsp;|&nbsp; FUEL/TAX: $
                    {Number(rateResult.tax ?? rateResult.gst ?? 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>
                <div className="font-mono text-3xl font-bold text-[#0B0D11] tabular-nums">
                  ${Number(rateResult.total_amount ?? rateResult.total ?? 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>
            )}

            {/* Service Zones Exposed Sub-Grid */}
            <div className="mt-auto pt-2">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#525866] mb-2">
                ACTIVE_SERVICE_ZONES ({zones.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#D4D8E0] border border-[#D4D8E0]">
                {zones.slice(0, 4).map((z) => (
                  <div key={z.id} className="bg-[#F2F3F5] px-3.5 py-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold text-[#0B0D11] truncate">
                        {z.name}
                      </span>
                      {z.code && (
                        <span className="font-mono text-[10px] text-[#FF4F00] font-semibold shrink-0">
                          {z.code}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#525866] mt-0.5 leading-snug">
                      {z.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hub Network Directory */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#0B0D11]">
          <div className="flex items-center gap-2.5">
            <Truck className="w-5 h-5 text-[#FF4F00]" />
            <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#0B0D11]">
              Active Sortation Hubs &amp; Fulfillment Network
            </h3>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#525866]">
            NODES_ONLINE // <strong className="text-[#0B0D11] tabular-nums">{hubs.length}</strong>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#D4D8E0] border border-[#D4D8E0]">
          {hubs.map((h, idx) => (
            <div
              key={h.id}
              className="bg-[#FFFFFF] p-5 hover:bg-[#F2F3F5] border-t-2 border-t-transparent hover:border-t-[#FF4F00] transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[11px] font-bold bg-[#0B0D11] text-[#FF4F00] px-2 py-0.5 tracking-wider">
                    {h.code}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#525866]">
                    {h.hub_type}
                  </span>
                </div>
                <div className="font-display text-lg font-bold uppercase tracking-tight text-[#0B0D11]">
                  {h.name}
                </div>
              </div>
              <div className="pt-3 border-t border-[#D4D8E0] flex items-center justify-between gap-2 text-xs text-[#525866]">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-[#FF4F00] shrink-0" />
                  {h.city}, {h.state} {h.postal_code}
                </span>
                <span className="font-mono text-[10px] text-[#525866] tabular-nums">
                  [0{idx + 1}]
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
