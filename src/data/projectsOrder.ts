import { projectsData, type ProjectItem } from "./projectsData";

/** Preferred rotation for the "All Projects" view. */
const INTERLEAVE_ORDER: ProjectItem["filterCategory"][] = [
  "facebook-ads",
  "google-ads",
  "seo",
  "automation",
  "youtube-ads",
  "landing-page",
  "website",
];

/**
 * Round-robin across services so the "All Projects" grid mixes one Meta Ads,
 * one Google Ads, one SEO, one Automation and one YouTube Ads card per round
 * instead of listing every campaign of one service first.
 */
function interleaveByCategory(items: ProjectItem[]): ProjectItem[] {
  const buckets = new Map<ProjectItem["filterCategory"], ProjectItem[]>();
  for (const item of items) {
    const bucket = buckets.get(item.filterCategory);
    if (bucket) bucket.push(item);
    else buckets.set(item.filterCategory, [item]);
  }

  const order: ProjectItem["filterCategory"][] = [
    ...INTERLEAVE_ORDER.filter((category) => buckets.has(category)),
    ...Array.from(buckets.keys()).filter((category) => !INTERLEAVE_ORDER.includes(category)),
  ];

  const mixed: ProjectItem[] = [];
  const longest = Math.max(0, ...Array.from(buckets.values(), (bucket) => bucket.length));
  for (let round = 0; round < longest; round++) {
    for (const category of order) {
      const item = buckets.get(category)?.[round];
      if (item) mixed.push(item);
    }
  }
  return mixed;
}

/**
 * Mixed ordering used by the "All Projects" filter on /projects and the home
 * page, so the first screen always shows a spread of different services.
 */
export const allProjectsMixed: ProjectItem[] = interleaveByCategory(projectsData);
