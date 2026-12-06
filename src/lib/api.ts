import { APP_CONFIG, BRAND_LOGO_TEXT, DEFAULT_CMS, FALLBACK_ERP } from "./defaults";
import type { CmsContent, HomepagePayload } from "./types";

export function getApiBaseUrl(): string {
  return (
    process.env.LARAVEL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    APP_CONFIG.defaultApiUrl
  ).replace(/\/+$/, "");
}


function replaceBrandText(value: unknown): unknown {
  if (typeof value === "string") {
    return value.replace(/thrumble\.logistics/gi, BRAND_LOGO_TEXT);
  }
  if (Array.isArray(value)) {
    return value.map(replaceBrandText);
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = replaceBrandText(v);
    }
    return out;
  }
  return value;
}

function applyBrandOverrides(cms: CmsContent): CmsContent {
  const cleaned = replaceBrandText(cms) as CmsContent;
  return {
    ...cleaned,
    site_name: BRAND_LOGO_TEXT,
    logo_text: BRAND_LOGO_TEXT,
  };
}

function mergeErpData(liveErp: Record<string, any> | undefined): Record<string, any> {
  if (!liveErp || typeof liveErp !== "object") {
    return FALLBACK_ERP;
  }
  const merged: Record<string, any> = { ...FALLBACK_ERP, ...liveErp };
  // Keep rich preview records if the Laravel DB tables are empty before seeding
  for (const key of Object.keys(FALLBACK_ERP)) {
    const val = liveErp[key];
    if (Array.isArray(FALLBACK_ERP[key]) && (!Array.isArray(val) || val.length === 0)) {
      merged[key] = FALLBACK_ERP[key];
      merged[`_${key}_preview`] = true;
    }
  }
  return merged;
}

export async function fetchHomepageData(): Promise<HomepagePayload> {
  const apiBaseUrl = getApiBaseUrl();
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${apiBaseUrl}/api/public/homepage`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const json = await res.json();
    const cms: CmsContent = applyBrandOverrides({ ...DEFAULT_CMS, ...(json.cms || {}) });
    return {
      connected: true,
      apiBaseUrl,
      cms,
      erp: mergeErpData(json.erp),
    };
  } catch {
    return {
      connected: false,
      apiBaseUrl,
      cms: DEFAULT_CMS,
      erp: FALLBACK_ERP,
    };
  }
}

export async function fetchPageData(
  slug: "about" | "contact" | "privacy-policy" | "terms-of-service"
): Promise<HomepagePayload & { page: Record<string, any> }> {
  const apiBaseUrl = getApiBaseUrl();
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${apiBaseUrl}/api/public/pages/${slug}`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const json = await res.json();
    const cms: CmsContent = applyBrandOverrides({ ...DEFAULT_CMS, ...(json.cms || {}) });
    return {
      connected: true,
      apiBaseUrl,
      cms,
      page: json.page || {},
      erp: mergeErpData(json.erp),
    };
  } catch {
    return {
      connected: false,
      apiBaseUrl,
      cms: DEFAULT_CMS,
      page: {},
      erp: FALLBACK_ERP,
    };
  }
}
