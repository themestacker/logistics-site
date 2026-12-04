import { NextRequest, NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/api";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const apiBase = getApiBaseUrl();

    const upstream = await fetch(`${apiBase}/api/public/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await upstream.json().catch(() => ({
      success: false,
      message: "Unexpected response from Laravel backend.",
    }));

    return NextResponse.json(data, { status: upstream.status });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Could not reach the Laravel ERP backend API. Ensure the Laravel server is running and migrations have been executed.",
        detail: error?.message || "Connection refused",
      },
      { status: 503 }
    );
  }
}
