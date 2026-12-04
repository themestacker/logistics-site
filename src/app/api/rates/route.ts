import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/api";

export async function POST(req: NextRequest) {
  const apiBase = getApiBaseUrl();
  try {
    const body = await req.json();
    const upstream = await fetch(`${apiBase}/api/v1/rates/calculate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });
    const data = await upstream.json().catch(() => ({}));
    return NextResponse.json(data, { status: upstream.status });
  } catch {
    return NextResponse.json(
      {
        error: "Unable to connect to Laravel Rate Calculator API",
        fallback_estimate: true,
      },
      { status: 503 }
    );
  }
}
