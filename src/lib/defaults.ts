import type { CmsContent } from "./types";

export const BRAND_LOGO_TEXT =
  process.env.NEXT_PUBLIC_LOGO_TEXT?.trim() || "ThemeStacker Logistics";

export const FOOTER_CREDITS =
  process.env.NEXT_PUBLIC_FOOTER_CREDITS?.trim() || "Copyright ThemeStacker";

export const APP_CONFIG = {
  slug: "logistics",
  brand: BRAND_LOGO_TEXT,
  footerCredits: FOOTER_CREDITS,
  defaultApiUrl: "http://127.0.0.1:8008",
  frontendPort: 3008,
  navShowcaseLabel: "Track & Rate Calc",
  theme: {
  "heroBg": "from-[#020617] via-[#0F172A] to-[#1E293B]",
  "accentBg": "bg-orange-600 hover:bg-orange-700 text-white",
  "accentText": "text-orange-600",
  "accentSoft": "bg-orange-50 text-orange-900 border-orange-200",
  "badgeDark": "bg-orange-500/15 text-orange-300 border-orange-400/30",
  "surfaceTint": "bg-slate-50",
  "primaryHex": "#0F172A",
  "accentHex": "#EA580C"
},
  inquiryTypes: [
  {
    "value": "merchant_onboarding",
    "label": "E-Commerce / D2C Merchant Account"
  },
  {
    "value": "b2b_freight",
    "label": "B2B Surface & Air Freight Contract"
  },
  {
    "value": "warehousing",
    "label": "Fulfillment & Warehousing Space"
  },
  {
    "value": "shipment_support",
    "label": "AWB / BOL Shipment Support & Claim"
  },
  {
    "value": "general",
    "label": "General Logistics Inquiry"
  }
],
  extraFields: [
  {
    "key": "monthly_volume",
    "label": "Estimated Monthly Shipments",
    "placeholder": "e.g., 2,500 Parcels / Month"
  },
  {
    "key": "origin_city",
    "label": "Primary Pickup City / ZIP Code",
    "placeholder": "e.g., Chicago, IL 60601 / Newark, NJ 07102"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "API Booking & BOL / AWB Generation",
    "desc": "Book shipments via Merchant Portal or REST API with instant thermal barcode labels and digital Bill of Lading (BOL)."
  },
  {
    "step": "02",
    "title": "First-Mile Pickup & Hub Scan",
    "desc": "Scheduled pickups bag and scan cargo directly into our automated US regional sort hubs."
  },
  {
    "step": "03",
    "title": "Line-Haul Transit Telemetry",
    "desc": "Real-time manifest tracking across air and interstate DOT-compliant surface corridors with live customer alerts."
  },
  {
    "step": "04",
    "title": "Last-Mile POD & Settlement",
    "desc": "Photo/signature proof-of-delivery and rapid USD merchant billing reconciled in your ledger."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": BRAND_LOGO_TEXT,
  "tagline": "US Nationwide Express Courier, Freight & Supply Chain ERP",
  "logo_text": BRAND_LOGO_TEXT,
  "announcement_bar": "Live AWB Tracking & Instant USD Freight Rate Calculator Active \u2022 99.2% On-Time Express SLA Across US Hubs",
  "announcement_active": true,
  "hero_badge": "Real-Time AWB & Hub Network \u2022 Live US Logistics ERP",
  "hero_title": "Precision Freight, Express Parcels & Real-Time Supply Chain Visibility",
  "hero_subtitle": `Track any Air Waybill (AWB) or BOL live, calculate instant USD multi-zone shipping rates across 41,000+ US ZIP codes, and explore our nationwide hubs and warehouses \u2014 directly connected to our ${BRAND_LOGO_TEXT} ERP API.`,
  "hero_cta_text": "Open Merchant Account / Contact",
  "hero_cta_link": "/contact",
  "hero_secondary_cta_text": "Track AWB & Calculate Rates",
  "hero_secondary_cta_link": "#erp-showcase",
  "hero_image_url": "",
  "stats_json": [
    {
      "label": "US ZIP Codes Covered",
      "value": "41,000",
      "suffix": "+"
    },
    {
      "label": "On-Time Delivery SLA",
      "value": "99.2",
      "suffix": "%"
    },
    {
      "label": "Automated Sort Hubs",
      "value": "48",
      "suffix": "+"
    },
    {
      "label": "Daily Shipments Handled",
      "value": "65K",
      "suffix": "+"
    }
  ],
  "features_section_title": "End-to-End Logistics Infrastructure Built for Scale",
  "features_section_subtitle": "From first-mile dock pickups and interstate line-haul manifests to DOT compliance and digital proof-of-delivery.",
  "features_json": [
    {
      "title": "Real-Time AWB Tracking",
      "description": "Milestone-by-milestone hub scan telemetry from pickup through transit to doorstep POD.",
      "icon": "radar",
      "badge": "Live Telemetry"
    },
    {
      "title": "Instant USD Rate Card Engine",
      "description": "Transparent slab-based USD freight calculation across Express Air, Ground, and Heavy LTL Cargo zones.",
      "icon": "calculator",
      "badge": "Smart Pricing"
    },
    {
      "title": "Bill of Lading & US Customs / DOT",
      "description": "Automated digital Bill of Lading (BOL), DOT safety compliance, and US Customs brokerage clearance.",
      "icon": "banknote",
      "badge": "Compliance"
    },
    {
      "title": "Hub & Line-Haul Manifests",
      "description": "Barcode-scanned containers, fleet manifests, and route optimization across US regional sort centers.",
      "icon": "truck",
      "badge": "Network"
    },
    {
      "title": "Fulfillment Warehousing",
      "description": "Strategically located multi-sqft US fulfillment warehouses for rapid regional 1-2 day dispatch.",
      "icon": "warehouse",
      "badge": "Storage"
    },
    {
      "title": "Smart Returns & Reverse Pickups",
      "description": "Automated delivery re-attempts, exception resolution, and streamlined nationwide reverse logistics.",
      "icon": "rotate-ccw",
      "badge": "Reverse"
    }
  ],
  "showcase_title": "Live AWB Shipment Tracker, Rate Calculator & Hub Network",
  "showcase_subtitle": `Connected straight to our ${BRAND_LOGO_TEXT} Laravel API (\`/api/v1/shipments/track/{awb}\` & \`/api/v1/rates/calculate\`) plus live US hubs, warehouses, and service zones.`,
  "testimonials_json": [
    {
      "name": "Derek Dawson",
      "role": "VP of Supply Chain",
      "organization": "NorthStar D2C Commerce (Chicago, IL)",
      "quote": "Real-time AWB webhooks and predictable coast-to-coast 2-day transit SLAs transformed our fulfillment reliability.",
      "rating": 5
    },
    {
      "name": "Rachel Sandoval",
      "role": "Operations Director",
      "organization": "Apex BioMed Distributors (Memphis, TN)",
      "quote": "Every line-haul hub scan, digital BOL, and delivery proof is crystal clear. Our express SLA hit 99.4% last quarter.",
      "rating": 5
    },
    {
      "name": "Travis Jenkins",
      "role": "Founder",
      "organization": "PacificCraft Wholesale (Los Angeles, CA)",
      "quote": `Integrating our storefront with the ${BRAND_LOGO_TEXT} USD rate calculator and booking API took less than an afternoon.`,
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Does the AWB tracker on this page connect to live shipment scans?",
      "answer": `Yes! Entering any AWB number queries our live ${BRAND_LOGO_TEXT} ERP endpoint (\`/api/v1/shipments/track/{awb}\`) and displays real hub scans and delivery status.`
    },
    {
      "question": "How does the shipping rate calculator work?",
      "answer": "It calls our live Laravel ERP rate engine (`/api/v1/rates/calculate`) using actual weight, service tier, and active USD rate slabs."
    },
    {
      "question": "How can businesses onboard for bulk e-commerce or B2B freight?",
      "answer": "Submit your monthly shipment volume and origin ZIP code on our Contact page; our Enterprise Logistics Desk receives it directly in the Admin Panel."
    },
    {
      "question": "Do you support digital Bill of Lading (BOL), DOT compliance, and reverse pickups?",
      "answer": "Yes, we support nationwide US parcel and LTL freight with automated digital BOLs, US Customs & DOT compliance, and seamless reverse logistics."
    }
  ],
  "cta_banner_title": "Ship Faster Across Every US Corridor",
  "cta_banner_subtitle": `Partner with ${BRAND_LOGO_TEXT} for contracted B2B freight rates, D2C e-commerce shipping, and API integration.`,
  "cta_banner_button_text": "Request Enterprise Rates",
  "cta_banner_button_link": "/contact",
  "about_title": `About ${BRAND_LOGO_TEXT}`,
  "about_subtitle": "Technology-first US express courier, warehousing, and B2B freight network.",
  "about_story": `${BRAND_LOGO_TEXT} powers high-velocity US commerce by combining automated sortation hubs, dedicated interstate line-haul fleets, and a real-time Logistics ERP platform. Every parcel, digital Bill of Lading (BOL), hub scan, driver delivery run, and commercial invoice is tracked with millisecond precision so merchants and consignees always know exactly where their cargo stands.`,
  "mission": "To move parcels and commercial freight across the United States with unmatched predictability, speed, and end-to-end telemetry.",
  "vision": "To build the most reliable, API-native logistics backbone empowering businesses of every size across the United States.",
  "values_json": [
    {
      "title": "On-Time Obsession",
      "description": "Every hub cutoff, manifest dispatch, and last-mile attempt is engineered around strict US transit SLAs."
    },
    {
      "title": "Total Visibility",
      "description": "Open tracking APIs, barcode-verified scans, digital BOLs, and photo proof of delivery."
    },
    {
      "title": "Merchant Success",
      "description": "Transparent USD freight billing, low exception rates, and seamless API integrations."
    }
  ],
  "team_json": [
    {
      "name": "Col. Gregory Walsh (Ret.)",
      "role": "Chief Operating Officer",
      "bio": "Architects nationwide US hub operations, interstate line-haul routing, and DOT fleet safety."
    },
    {
      "name": "Hannah Albright",
      "role": "VP \u2014 Enterprise & E-Commerce",
      "bio": "Leads US D2C shipping partnerships, SLA governance, and key merchant onboarding."
    },
    {
      "name": "Kevin O'Brien",
      "role": "Head of Logistics Engineering",
      "bio": "Directs real-time tracking APIs, automated sortation scanners, and ERP telemetry."
    }
  ],
  "contact_email": "dispatch@thrumble-logistics.com",
  "contact_phone": "+1 (312) 555-0182",
  "contact_address": "Midwest Logistics Campus, 1450 W Fulton Market, Suite 600, Chicago, IL 60607",
  "business_hours": "Hub Operations: 24\u00d77 | Merchant Support: Mon \u2013 Sat, 7:00 AM \u2013 8:00 PM CST",
  "map_embed_url": "",
  "privacy_policy_content": `## 1. Shipment & Contact Data Collected\nWhen you track a parcel, calculate USD freight rates, or submit a business inquiry on ${BRAND_LOGO_TEXT}, we collect sender/consignee contact information, US delivery addresses and ZIP codes, shipment metadata, and inquiry details.\n\n## 2. Operational Purpose\nInformation is used strictly to execute pickups, route shipments through hubs, provide real-time AWB tracking, generate Bills of Lading (BOL), and respond to merchant support inquiries.\n\n## 3. Data Security & Access Controls\nAWB records, customer manifests, POD signatures, and contact inquiries are protected inside our role-based Logistics ERP in accordance with applicable US data privacy laws, including the CCPA.\n\n## 4. Disclosure to Delivery Partners\nConsignee name, address, and phone number are shared only with authorized delivery personnel, line-haul carriers, or US Customs and DOT regulatory authorities as required to complete delivery.\n\n## 5. Privacy Contact\nFor data inquiries, email dispatch@thrumble-logistics.com.`,
  "terms_of_service_content": "## 1. Freight Rates & Dimensional Weight\nUSD rates returned by our online rate calculator are estimates based on declared weight and service tier. Final charges are computed on the higher of actual scale weight or dimensional (DIM) weight upon hub weighing.\n\n## 2. Prohibited & Restricted Goods\nShippers must not tender undeclared hazardous materials (DOT HazMat), illegal items, currency, or high-value bullion without prior written authorization and transit coverage.\n\n## 3. Liability & Claims\nStandard interstate carrier liability applies under applicable US federal transportation regulations unless optional declared-value protection is booked. Damage or shortage claims must be filed within 48 hours of delivery with packaging photos.\n\n## 4. Bills of Lading & Return Freight\nDigital Bills of Lading (BOL), accessorial fees, and return-to-sender charges follow contracted merchant USD rate cards.\n\n## 5. Governing Law\nThese terms are governed by the laws of the State of Illinois, USA, and applicable US federal law, under the jurisdiction of courts in Cook County, Chicago, IL.",
  "footer_description": `US nationwide express courier, warehousing & B2B freight network powered by ${BRAND_LOGO_TEXT} ERP.`,
  "social_links_json": {
    "linkedin": "https://linkedin.com/company/logistics-erp",
    "twitter": "https://x.com/logistics_erp",
    "instagram": "https://instagram.com/logistics.erp"
  },
  "primary_color": "#0F172A",
  "accent_color": "#EA580C"
};

export const FALLBACK_ERP: Record<string, any> = {
  "domain": "logistics",
  "stats": {
    "hubs_count": 48,
    "warehouses_count": 19,
    "shipments_count": 248500,
    "service_zones_count": 8,
    "vehicles_count": 310
  },
  "hubs": [
    {
      "id": 1,
      "name": "Chicago Midwest Mother Sort Hub",
      "code": "ORD-MH1",
      "hub_type": "Mother Hub",
      "city": "Chicago",
      "state": "IL",
      "postal_code": "60601",
      "phone": "+1 (312) 555-0181",
      "status": "active"
    },
    {
      "id": 2,
      "name": "Newark Northeast Gateway",
      "code": "EWR-GW1",
      "hub_type": "Regional Hub",
      "city": "Newark",
      "state": "NJ",
      "postal_code": "07102",
      "phone": "+1 (973) 555-0142",
      "status": "active"
    },
    {
      "id": 3,
      "name": "Memphis Super Air Cargo Hub",
      "code": "MEM-AH1",
      "hub_type": "Air Cargo Hub",
      "city": "Memphis",
      "state": "TN",
      "postal_code": "38118",
      "phone": "+1 (901) 555-0163",
      "status": "active"
    },
    {
      "id": 4,
      "name": "Dallas-Fort Worth Central Hub",
      "code": "DFW-RH1",
      "hub_type": "Regional Hub",
      "city": "Dallas",
      "state": "TX",
      "postal_code": "75201",
      "phone": "+1 (214) 555-0194",
      "status": "active"
    },
    {
      "id": 5,
      "name": "Los Angeles Pacific Gateway",
      "code": "LAX-GW1",
      "hub_type": "Regional Hub",
      "city": "Los Angeles",
      "state": "CA",
      "postal_code": "90001",
      "phone": "+1 (310) 555-0175",
      "status": "active"
    }
  ],
  "warehouses": [
    {
      "id": 1,
      "name": "Midwest Fulfillment Center A",
      "code": "WH-ORD-01",
      "capacity_sqft": 120000,
      "city": "Chicago, IL",
      "status": "active"
    },
    {
      "id": 2,
      "name": "Pacific Coast E-Com Hub",
      "code": "WH-LAX-01",
      "capacity_sqft": 95000,
      "city": "Los Angeles, CA",
      "status": "active"
    }
  ],
  "service_zones": [
    {
      "id": 1,
      "name": "Zone 1 \u2014 Metro Same Day",
      "code": "Z-LOCAL",
      "description": "Within metropolitan US ZIP code limits"
    },
    {
      "id": 2,
      "name": "Zone 2 \u2014 Regional Interstate (1-2 Days)",
      "code": "Z-REG",
      "description": "Adjacent state DOT-compliant ground & air"
    },
    {
      "id": 3,
      "name": "Zone 3 \u2014 Coast-to-Coast Air (24-36h)",
      "code": "Z-AIR",
      "description": "Priority overnight air between Tier-1 US hubs"
    },
    {
      "id": 4,
      "name": "Zone 4 \u2014 Nationwide Ground (3-5 Days)",
      "code": "Z-US48",
      "description": "Contiguous US 41,000+ ZIP code coverage"
    }
  ],
  "rate_cards": [
    {
      "id": 1,
      "name": "Express Air Priority",
      "code": "RC-EXP",
      "service_type": "express",
      "is_default": true,
      "status": "active"
    },
    {
      "id": 2,
      "name": "Standard Ground Economy",
      "code": "RC-STD",
      "service_type": "standard",
      "is_default": false,
      "status": "active"
    }
  ],
  "sample_awbs": []
};
