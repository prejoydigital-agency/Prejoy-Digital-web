import { YOUTUBE_DELIVERABLES, type ProjectItem } from "./types";

/** Real YouTube Ads client results — 5 campaigns. */
export const YOUTUBE_ADS_PROJECTS: ProjectItem[] = [
  {
    id: "youtube-ads-skippable-in-stream",
    title: "From Video to Viewers: Setting Up Skippable In-Stream Ads with YouTube Ads",
    category: "YouTube Ads",
    categoryLabel: "YouTube Ads",
    niche: "Video Campaigns",
    filterCategory: "youtube-ads",
    metrics: [{ label: "Campaign Type", value: "Skippable In-Stream" }],
    description:
      "YouTube Ads campaign built on skippable in-stream placements that takes a video from upload to a real, measurable audience.",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797351268/1.webp",
    deliverables: YOUTUBE_DELIVERABLES,
  },
  {
    id: "youtube-ads-33-5k-views",
    title: "From Impressions to Views: 33.5K Views at RM0.06 CPV with YouTube Ads",
    category: "YouTube Ads",
    categoryLabel: "YouTube Ads",
    niche: "Video Campaigns",
    filterCategory: "youtube-ads",
    metrics: [
      { label: "Views", value: "33.5K" },
      { label: "Cost Per View", value: "RM0.06" },
    ],
    description:
      "YouTube Ads campaign that turned impressions into 33.5K views at just RM0.06 cost per view.",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797351268/2.webp",
    deliverables: YOUTUBE_DELIVERABLES,
  },
  {
    id: "youtube-ads-view-rate-conversions",
    title: "From Views to Results: Tracking Conversions and View Rate with YouTube Ads",
    category: "YouTube Ads",
    categoryLabel: "YouTube Ads",
    niche: "Video Campaigns",
    filterCategory: "youtube-ads",
    metrics: [{ label: "Tracking", value: "Conversions & View Rate" }],
    description:
      "YouTube Ads account wired for conversion and view-rate tracking, so every view can be tied back to real business results.",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797351269/3.webp",
    deliverables: YOUTUBE_DELIVERABLES,
  },
  {
    id: "youtube-ads-6-7k-views",
    title: "From Impressions to Views: 6,713 Views from 46,979 Impressions with YouTube Ads",
    category: "YouTube Ads",
    categoryLabel: "YouTube Ads",
    niche: "Video Campaigns",
    filterCategory: "youtube-ads",
    metrics: [
      { label: "Views", value: "6,713" },
      { label: "Impressions", value: "46,979" },
    ],
    description:
      "YouTube Ads campaign that converted 46,979 impressions into 6,713 completed views.",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797351270/4.webp",
    deliverables: YOUTUBE_DELIVERABLES,
  },
  {
    id: "youtube-ads-14-29-view-rate",
    title: "From Clicks to Views: 14.29% View Rate on 46,979 Impressions with YouTube Ads",
    category: "YouTube Ads",
    categoryLabel: "YouTube Ads",
    niche: "Video Campaigns",
    filterCategory: "youtube-ads",
    metrics: [
      { label: "View Rate", value: "14.29%" },
      { label: "Impressions", value: "46,979" },
    ],
    description: "YouTube Ads campaign delivering a 14.29% view rate across 46,979 impressions.",
    image: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797351270/5.webp",
    deliverables: YOUTUBE_DELIVERABLES,
  },
];
