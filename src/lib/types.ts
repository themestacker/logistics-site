export interface StatItem {
  label: string;
  value: string;
  suffix?: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon?: string;
  badge?: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  organization: string;
  quote: string;
  rating?: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface CmsContent {
  site_name: string;
  tagline: string;
  logo_text: string;
  announcement_bar: string;
  announcement_active: boolean;
  hero_badge: string;
  hero_title: string;
  hero_subtitle: string;
  hero_cta_text: string;
  hero_cta_link: string;
  hero_secondary_cta_text: string;
  hero_secondary_cta_link: string;
  hero_image_url: string;
  stats_json: StatItem[];
  features_section_title: string;
  features_section_subtitle: string;
  features_json: FeatureItem[];
  showcase_title: string;
  showcase_subtitle: string;
  testimonials_json: TestimonialItem[];
  faq_json: FaqItem[];
  cta_banner_title: string;
  cta_banner_subtitle: string;
  cta_banner_button_text: string;
  cta_banner_button_link: string;
  about_title: string;
  about_subtitle: string;
  about_story: string;
  mission: string;
  vision: string;
  values_json: ValueItem[];
  team_json: TeamMember[];
  contact_email: string;
  contact_phone: string;
  contact_address: string;
  business_hours: string;
  map_embed_url: string;
  privacy_policy_content: string;
  terms_of_service_content: string;
  footer_description: string;
  social_links_json: Record<string, string>;
  primary_color: string;
  accent_color: string;
  updated_at?: string;
}

export interface HomepagePayload {
  connected: boolean;
  apiBaseUrl: string;
  cms: CmsContent;
  erp: Record<string, any>;
}
