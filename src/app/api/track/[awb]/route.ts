import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/api";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ awb: string }> }
) {
  const { awb } = await context.params;
  const apiBase = getApiBaseUrl();

  try {
    const upstream = await fetch(
      `${apiBase}/api/v1/shipments/track/${encodeURIComponent(awb)}`,
      {
        cache: "no-store",
        headers: { Accept: "application/json" },
      }
    );
    const data = await upstream.json().catch(() => ({}));
    return NextResponse.json(data, { status: upstream.status });
  } catch {
    return NextResponse.json(
      {
        error: "Unable to connect to Laravel Logistics API",
        hint: "Start webapps/logistics on port 8008 to query live AWB tracking.",
      },
      { status: 503 }
    );
  }
}
