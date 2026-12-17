import { AUTOMATION_DELIVERABLES, type ProjectItem } from "./types";

/** Real AI automation client results — 5 n8n workflows. */
export const AUTOMATION_PROJECTS: ProjectItem[] = [
  {
    id: "automation-quiz-leads-slack",
    title:
      "From Inbox to Slack Alerts: Auto-Capturing Quiz Leads into Google Sheets with n8n Automation",
    category: "Automation",
    categoryLabel: "Automation",
    niche: "Lead Capture",
    filterCategory: "automation",
    metrics: [
      { label: "Trigger", value: "Quiz Form" },
      { label: "Output", value: "Sheets + Slack" },
    ],
    description:
      "n8n workflow that captures quiz leads automatically, stores them in Google Sheets, and pushes instant Slack alerts to the sales team.",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797353062/1Auto_mation.webp",
    deliverables: AUTOMATION_DELIVERABLES,
  },
  {
    id: "automation-hubspot-lead-routing",
    title:
      "From HubSpot Form to Instant Routing: Smart Lead Distribution to Slack with n8n Automation",
    category: "Automation",
    categoryLabel: "Automation",
    niche: "Lead Routing",
    filterCategory: "automation",
    metrics: [
      { label: "Trigger", value: "HubSpot Form" },
      { label: "Output", value: "Slack Routing" },
    ],
    description:
      "n8n automation that takes HubSpot form submissions and routes each lead to the right Slack channel the moment it arrives.",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797353062/2Auto_mation.webp",
    deliverables: AUTOMATION_DELIVERABLES,
  },
  {
    id: "automation-facebook-lead-ai-qualification",
    title:
      "From Facebook Lead Ads to Verified Leads: AI Qualification with WhatsApp and Slack Alerts using n8n Automation",
    category: "Automation",
    categoryLabel: "Automation",
    niche: "AI Qualification",
    filterCategory: "automation",
    metrics: [
      { label: "Trigger", value: "Facebook Lead Ads" },
      { label: "Output", value: "AI + WhatsApp + Slack" },
    ],
    description:
      "n8n workflow that qualifies Facebook Lead Ads submissions with AI, verifies each lead, then fires WhatsApp follow-ups and Slack alerts.",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797353064/3Auto_mation.webp",
    deliverables: AUTOMATION_DELIVERABLES,
  },
  {
    id: "automation-facebook-lead-sheets-whatsapp",
    title:
      "From Facebook Lead to Google Sheets: AI-Verified Lead Capture with WhatsApp Follow-Up using n8n Automation",
    category: "Automation",
    categoryLabel: "Automation",
    niche: "Lead Capture",
    filterCategory: "automation",
    metrics: [
      { label: "Trigger", value: "Facebook Lead" },
      { label: "Output", value: "Sheets + WhatsApp" },
    ],
    description:
      "n8n automation that captures Facebook leads, verifies them with AI, logs them into Google Sheets, and triggers a WhatsApp follow-up.",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797353065/4Auto_mation.webp",
    deliverables: AUTOMATION_DELIVERABLES,
  },
  {
    id: "automation-ai-lead-scoring",
    title:
      "From Raw Data to Scored Leads: AI Lead Intelligence and Alert System with n8n Automation",
    category: "Automation",
    categoryLabel: "Automation",
    niche: "Lead Scoring",
    filterCategory: "automation",
    metrics: [
      { label: "Trigger", value: "Raw Lead Data" },
      { label: "Output", value: "AI Scoring + Alerts" },
    ],
    description:
      "n8n workflow that turns raw lead data into AI-scored lead intelligence and alerts the team about the highest-value opportunities.",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797353066/5Auto_mation.webp",
    deliverables: AUTOMATION_DELIVERABLES,
  },
];
