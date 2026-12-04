"use client";

import { useState } from "react";
import { Radar, Calculator, Truck, Warehouse, Loader2, CheckCircle2, MapPin } from "lucide-react";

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
        // Transparent indicative fallback when backend isn't started yet
        const w = Math.max(0.5, Number(weight) || 1);
        const base = serviceType === "express" ? 95 : 55;
        const perKg = serviceType === "express" ? 42 : 24;
        const freight = Math.round(base + Math.max(0, w - 0.5) * perKg);
        const gst = Math.round(freight * 0.18);
        setRateResult({
          live: false,
          freight_charge: freight,
          tax: gst,
          total_amount: freight + gst,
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
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live AWB Shipment Tracker */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-7 shadow-lg space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400">
            <Radar className="w-4 h-4" /> Real-Time AWB Shipment Tracker
          </div>
          <h3 className="text-xl font-bold">Track Your Parcel Across Hubs</h3>
          <form onSubmit={handleTrack} className="flex gap-2">
            <input
              type="text"
              value={awb}
              onChange={(e) => setAwb(e.target.value)}
              placeholder="Enter AWB number (e.g., TRM100001)"
              className="flex-1 rounded-xl bg-slate-800 border border-slate-700 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-orange-500"
            />
            <button
              type="submit"
              disabled={trackLoading}
              className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-500 text-white text-sm font-semibold transition inline-flex items-center gap-1.5"
            >
              {trackLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Track"}
            </button>
          </form>

          {sampleAwbs.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>Live AWBs in ERP:</span>
              {sampleAwbs.map((s) => (
                <button
                  key={s.awb_number}
                  type="button"
                  onClick={() => setAwb(s.awb_number)}
                  className="font-mono px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-orange-300"
                >
                  {s.awb_number}
                </button>
              ))}
            </div>
          )}

          {trackError && (
            <div className="rounded-xl bg-rose-500/15 border border-rose-500/30 p-3.5 text-xs text-rose-200">
              {trackError}
            </div>
          )}

          {trackResult && (
            <div className="rounded-xl bg-slate-800/90 border border-slate-700 p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold text-orange-300">
                  {trackResult.awb_number || trackResult.shipment?.awb_number || awb}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold uppercase">
                  <CheckCircle2 className="w-3 h-3" /> {trackResult.status || trackResult.shipment?.status || "Tracked"}
                </span>
              </div>
              <pre className="text-[11px] text-slate-300 overflow-x-auto max-h-40">
                {JSON.stringify(trackResult, null, 2)}
              </pre>
            </div>
          )}
        </div>

        {/* Live Shipping Rate Calculator */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
            <Calculator className="w-4 h-4" /> Instant Freight Rate Calculator
          </div>
          <h3 className="text-xl font-bold text-slate-900">Estimate Shipping Cost</h3>
          <form onSubmit={handleCalcRate} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Weight (kg)</label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Service Tier</label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="express">Express Air</option>
                <option value="standard">Standard Surface</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={rateLoading}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition"
              >
                {rateLoading ? "Calculating..." : "Calculate"}
              </button>
            </div>
          </form>

          {rateResult && (
            <div className="rounded-xl bg-orange-50 border border-orange-200 p-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold text-orange-800">
                  {rateResult.live ? "Live ERP Rate Card Result" : "Indicative Estimate (Start Laravel API for live slabs)"}
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  Freight: ₹{rateResult.freight_charge ?? rateResult.base_rate ?? "—"} · GST: ₹{rateResult.tax ?? rateResult.gst ?? "—"}
                </div>
              </div>
              <div className="text-2xl font-extrabold text-slate-950">
                ₹{Number(rateResult.total_amount ?? rateResult.total ?? 0).toLocaleString("en-IN")}
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
            {zones.slice(0, 4).map((z) => (
              <div key={z.id} className="rounded-lg bg-slate-50 px-3 py-2">
                <div className="font-bold text-slate-800">{z.name}</div>
                <div className="text-slate-500 text-[11px]">{z.description}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hub Network */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
          <Truck className="w-5 h-5 text-orange-600" /> Active Sortation Hubs & Fulfillment Network
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {hubs.map((h) => (
            <div key={h.id} className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
              <div className="flex items-center justify-between text-[11px] mb-2">
                <span className="font-mono font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded">{h.code}</span>
                <span className="text-slate-500">{h.hub_type}</span>
              </div>
              <div className="font-bold text-slate-900 text-sm">{h.name}</div>
              <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" /> {h.city}, {h.state} {h.postal_code}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
