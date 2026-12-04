import type { CmsContent } from "./types";

export const APP_CONFIG = {
  slug: "logistics",
  brand: "thrumble.logistics",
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
    "label": "AWB Shipment Support / Claim"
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
    "label": "Primary Pickup City / Pincode",
    "placeholder": "e.g., Gurugram 122015 / Bhiwandi"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "API Booking & AWB Generation",
    "desc": "Book shipments via Merchant Portal or REST API with instant thermal barcode labels."
  },
  {
    "step": "02",
    "title": "First-Mile Pickup & Hub Scan",
    "desc": "Scheduled pickups bag and scan cargo directly into our automated regional sort hubs."
  },
  {
    "step": "03",
    "title": "Line-Haul Transit Telemetry",
    "desc": "Real-time manifest tracking across air and surface corridors with live customer alerts."
  },
  {
    "step": "04",
    "title": "Last-Mile POD & COD Settlement",
    "desc": "OTP/signature proof-of-delivery and rapid COD payouts reconciled in your ledger."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": "thrumble.logistics",
  "tagline": "Pan-India Express Courier, Freight & Supply Chain ERP",
  "logo_text": "thrumble.logistics",
  "announcement_bar": "Live AWB Tracking & Instant Freight Rate Calculator Active \u2022 99.2% On-Time Express SLA Across Hubs",
  "announcement_active": true,
  "hero_badge": "Real-Time AWB & Hub Network \u2022 Live Logistics ERP",
  "hero_title": "Precision Freight, Express Parcels & Real-Time Supply Chain Visibility",
  "hero_subtitle": "Track any Air Waybill (AWB) live, calculate instant multi-zone shipping rates, and explore our nationwide hubs and warehouses \u2014 directly connected to our thrumble.logistics ERP API.",
  "hero_cta_text": "Open Merchant Account / Contact",
  "hero_cta_link": "/contact",
  "hero_secondary_cta_text": "Track AWB & Calculate Rates",
  "hero_secondary_cta_link": "#erp-showcase",
  "hero_image_url": "",
  "stats_json": [
    {
      "label": "Pincodes Serviceable",
      "value": "19,500",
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
  "features_section_subtitle": "From first-mile doorstep pickups and line-haul manifests to COD settlements and proof-of-delivery.",
  "features_json": [
    {
      "title": "Real-Time AWB Tracking",
      "description": "Milestone-by-milestone hub scan telemetry from pickup through transit to doorstep POD.",
      "icon": "radar",
      "badge": "Live Telemetry"
    },
    {
      "title": "Instant Rate Card Engine",
      "description": "Transparent slab-based freight calculation across Express, Standard, and Heavy Cargo zones.",
      "icon": "calculator",
      "badge": "Smart Pricing"
    },
    {
      "title": "COD Collection & Fast Remittance",
      "description": "Automated Cash-on-Delivery reconciliation with predictable merchant payout settlements.",
      "icon": "banknote",
      "badge": "E-Commerce"
    },
    {
      "title": "Hub & Line-Haul Manifests",
      "description": "Barcode-scanned bags, fleet manifests, and route optimization across regional sort centers.",
      "icon": "truck",
      "badge": "Network"
    },
    {
      "title": "Fulfillment Warehousing",
      "description": "Strategically located multi-sqft fulfillment warehouses for rapid regional dispatch.",
      "icon": "warehouse",
      "badge": "Storage"
    },
    {
      "title": "Smart RTO & Reverse Pickups",
      "description": "Automated delivery re-attempts, NDR verification, and streamlined reverse logistics.",
      "icon": "rotate-ccw",
      "badge": "Reverse"
    }
  ],
  "showcase_title": "Live AWB Shipment Tracker, Rate Calculator & Hub Network",
  "showcase_subtitle": "Connected straight to our thrumble.logistics Laravel API (`/api/v1/shipments/track/{awb}` & `/api/v1/rates/calculate`) plus live hubs, warehouses, and service zones.",
  "testimonials_json": [
    {
      "name": "Karanjit Singh",
      "role": "Head of Supply Chain",
      "organization": "UrbanCart D2C Brands",
      "quote": "Real-time AWB webhooks and dependable 48-hour COD remittances transformed our working capital cycle.",
      "rating": 5
    },
    {
      "name": "Deepika Rao",
      "role": "Operations Manager",
      "organization": "MedLine Pharma Distributors",
      "quote": "Every line-haul hub scan and delivery proof is crystal clear. Our express SLA hit 99.4% last quarter.",
      "rating": 5
    },
    {
      "name": "Tushar Agarwal",
      "role": "Founder",
      "organization": "CraftBazaar Exports",
      "quote": "Integrating our storefront with the thrumble.logistics rate calculator and booking API took less than an afternoon.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Does the AWB tracker on this page connect to live shipment scans?",
      "answer": "Yes! Entering any AWB number queries our live thrumble.logistics ERP endpoint (`/api/v1/shipments/track/{awb}`) and displays real hub scans and delivery status."
    },
    {
      "question": "How does the shipping rate calculator work?",
      "answer": "It calls our live Laravel ERP rate engine (`/api/v1/rates/calculate`) using actual weight, service type, and active rate slabs."
    },
    {
      "question": "How can businesses onboard for bulk e-commerce or B2B freight?",
      "answer": "Submit your monthly shipment volume and origin city on our Contact page; our Enterprise Logistics Desk receives it directly in the Admin Panel."
    },
    {
      "question": "Do you support Cash-on-Delivery (COD) and reverse pickups?",
      "answer": "Yes, we support pan-India COD collection, automated settlement cycles, and seamless reverse logistics."
    }
  ],
  "cta_banner_title": "Ship Faster Across Every Corridor",
  "cta_banner_subtitle": "Partner with thrumble.logistics for contracted B2B freight rates, D2C e-commerce shipping, and API integration.",
  "cta_banner_button_text": "Request Enterprise Rates",
  "cta_banner_button_link": "/contact",
  "about_title": "About thrumble.logistics",
  "about_subtitle": "Technology-first express courier, warehousing, and B2B freight network.",
  "about_story": "thrumble.logistics powers high-velocity commerce by combining physical sortation hubs, dedicated line-haul fleets, and a real-time Logistics ERP platform. Every parcel, manifest, hub scan, rider delivery run, COD collection, and commercial invoice is tracked with millisecond precision so merchants and consignees always know exactly where their cargo stands.",
  "mission": "To move parcels and commercial freight with unmatched predictability, speed, and end-to-end telemetry.",
  "vision": "To build the most reliable, API-native logistics backbone empowering businesses of every size across India.",
  "values_json": [
    {
      "title": "On-Time Obsession",
      "description": "Every hub cutoff, manifest dispatch, and last-mile attempt is engineered around strict SLAs."
    },
    {
      "title": "Total Visibility",
      "description": "Open tracking APIs, barcode-verified scans, and digital proof of delivery."
    },
    {
      "title": "Merchant Success",
      "description": "Fast COD settlements, low RTO rates, and transparent freight billing."
    }
  ],
  "team_json": [
    {
      "name": "Col. Rajeev Nair (Retd.)",
      "role": "Chief Operating Officer",
      "bio": "Architects pan-India hub operations, line-haul routing, and fleet safety."
    },
    {
      "name": "Shruti Bansal",
      "role": "VP \u2014 Enterprise & E-Commerce",
      "bio": "Leads D2C shipping partnerships, SLA governance, and key merchant onboarding."
    },
    {
      "name": "Pranav Kulkarni",
      "role": "Head of Logistics Engineering",
      "bio": "Directs real-time tracking APIs, barcode automation, and ERP telemetry."
    }
  ],
  "contact_email": "dispatch@thrumble-logistics.com",
  "contact_phone": "+91 124 456 7800",
  "contact_address": "Plot 42, Sector 18 Logistics Park, NH-48, Gurugram, Haryana 122015",
  "business_hours": "Hub Operations: 24\u00d77 | Merchant Support: Mon \u2013 Sat, 8:00 AM \u2013 9:00 PM IST",
  "map_embed_url": "",
  "privacy_policy_content": "## 1. Shipment & Contact Data Collected\nWhen you track a parcel, calculate freight rates, or submit a business inquiry on thrumble.logistics, we collect sender/consignee contact information, delivery addresses, shipment metadata, and inquiry details.\n\n## 2. Operational Purpose\nInformation is used strictly to execute pickups, route shipments through hubs, provide real-time AWB tracking, process COD settlements, and respond to merchant support inquiries.\n\n## 3. Data Security & Access Controls\nAWB records, customer manifests, POD signatures, and contact inquiries are protected inside our role-based Logistics ERP.\n\n## 4. Disclosure to Delivery Partners\nConsignee name, address, and phone number are shared only with authorized delivery personnel, line-haul carriers, or customs/regulatory authorities as required to complete delivery.\n\n## 5. Privacy Contact\nFor data inquiries, email dispatch@thrumble-logistics.com.",
  "terms_of_service_content": "## 1. Freight Rates & Volumetric Weight\nRates returned by our online rate calculator are estimates based on declared weight and service type. Final charges are computed on the higher of actual dead weight or volumetric weight upon hub weighing.\n\n## 2. Prohibited & Restricted Goods\nShippers must not tender hazardous materials, illegal items, cash, or undeclared high-value bullion without prior written authorization and transit insurance.\n\n## 3. Liability & Claims\nStandard carrier liability applies unless optional transit protection is booked. Damage or shortage claims must be raised within 48 hours of delivery with unboxing proof.\n\n## 4. COD Settlements & RTO\nCash-on-Delivery remittances and Return-to-Origin charges follow contracted merchant rate cards and settlement schedules.\n\n## 5. Governing Law\nThese terms are governed by the laws of India, under the jurisdiction of courts in Gurugram, Haryana.",
  "footer_description": "Express courier, warehousing & B2B freight network powered by thrumble.logistics ERP.",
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
      "name": "Delhi NCR Mother Sort Hub",
      "code": "DEL-MH1",
      "hub_type": "Mother Hub",
      "city": "Gurugram",
      "state": "Haryana",
      "postal_code": "122015",
      "phone": "+91 124 456 7801",
      "status": "active"
    },
    {
      "id": 2,
      "name": "Mumbai Bhiwandi Gateway",
      "code": "BOM-GW1",
      "hub_type": "Regional Hub",
      "city": "Mumbai",
      "state": "Maharashtra",
      "postal_code": "421302",
      "phone": "+91 22 4567 8901",
      "status": "active"
    },
    {
      "id": 3,
      "name": "Bengaluru Nelamangala Hub",
      "code": "BLR-RH1",
      "hub_type": "Regional Hub",
      "city": "Bengaluru",
      "state": "Karnataka",
      "postal_code": "562123",
      "phone": "+91 80 4567 8902",
      "status": "active"
    },
    {
      "id": 4,
      "name": "Hyderabad Shamshabad Air Hub",
      "code": "HYD-AH1",
      "hub_type": "Air Cargo Hub",
      "city": "Hyderabad",
      "state": "Telangana",
      "postal_code": "501218",
      "phone": "+91 40 4567 8903",
      "status": "active"
    }
  ],
  "warehouses": [
    {
      "id": 1,
      "name": "NCR Fulfillment Center A",
      "code": "WH-NCR-01",
      "capacity_sqft": 120000,
      "city": "Gurugram",
      "status": "active"
    },
    {
      "id": 2,
      "name": "West Coast E-Com Hub",
      "code": "WH-BOM-01",
      "capacity_sqft": 95000,
      "city": "Bhiwandi",
      "status": "active"
    }
  ],
  "service_zones": [
    {
      "id": 1,
      "name": "Zone A \u2014 Intra-City Same Day",
      "code": "Z-LOCAL",
      "description": "Within metropolitan municipal limits"
    },
    {
      "id": 2,
      "name": "Zone B \u2014 Regional Corridor (24-48h)",
      "code": "Z-REG",
      "description": "Adjacent state express surface & air"
    },
    {
      "id": 3,
      "name": "Zone C \u2014 Metro-to-Metro Air (24-36h)",
      "code": "Z-METRO",
      "description": "Priority air freight between Tier-1 hubs"
    },
    {
      "id": 4,
      "name": "Zone D \u2014 Rest of India (3-5 Days)",
      "code": "Z-ROI",
      "description": "Pan-India 19,500+ pincode coverage"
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
      "name": "Standard Surface Economy",
      "code": "RC-STD",
      "service_type": "standard",
      "is_default": false,
      "status": "active"
    }
  ],
  "sample_awbs": []
};
