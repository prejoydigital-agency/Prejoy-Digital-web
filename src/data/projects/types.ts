export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  niche: string;
  filterCategory:
    | "google-ads"
    | "facebook-ads"
    | "instagram-ads"
    | "youtube-ads"
    | "seo"
    | "automation"
    | "landing-page"
    | "website";
  metrics: ProjectMetric[];
  description: string;
  image: string;
  deliverables: string[];
  tags?: string[];
}

/** Single badge label shown on each project card, derived from its filter category. */
export const FILTER_CATEGORY_LABELS: Record<ProjectItem["filterCategory"], string> = {
  "google-ads": "Google Ads",
  "facebook-ads": "Meta Ads",
  "instagram-ads": "Meta Ads",
  "youtube-ads": "YouTube Ads",
  seo: "SEO",
  automation: "Automation",
  "landing-page": "Landing Page",
  website: "Website",
};

export const META_DELIVERABLES = [
  "Facebook Ads Management",
  "Conversions API Tracking",
  "Creative Testing",
];

export const YOUTUBE_DELIVERABLES = [
  "YouTube Ads Management",
  "Video Campaign Setup",
  "View & Conversion Tracking",
];

export const GOOGLE_DELIVERABLES = [
  "Google Ads Management",
  "Search & Performance Max",
  "Conversion Tracking",
];

export const SEO_DELIVERABLES = [
  "Technical SEO Audit",
  "Keyword & Content Strategy",
  "Search Console Reporting",
];

export const AUTOMATION_DELIVERABLES = [
  "n8n Workflow Automation",
  "AI Lead Qualification",
  "Slack & WhatsApp Alerts",
];

export const WEBSITE_DELIVERABLES = [
  "Website Design & Development",
  "Booking & Lead Flow",
  "Performance Optimization",
];
