import type { ProjectItem } from "./projects/types";
import { META_ADS_PROJECTS } from "./projects/metaAds";
import { GOOGLE_ADS_PROJECTS } from "./projects/googleAds";
import { YOUTUBE_ADS_PROJECTS } from "./projects/youtubeAds";
import { SEO_PROJECTS } from "./projects/seo";
import { AUTOMATION_PROJECTS } from "./projects/automation";
import { WEBSITE_PROJECTS } from "./projects/website";

export type { ProjectItem, ProjectMetric } from "./projects/types";
export { FILTER_CATEGORY_LABELS } from "./projects/types";

export const projectsData: ProjectItem[] = [
  ...META_ADS_PROJECTS,
  ...GOOGLE_ADS_PROJECTS,
  ...YOUTUBE_ADS_PROJECTS,
  ...SEO_PROJECTS,
  ...AUTOMATION_PROJECTS,
  ...WEBSITE_PROJECTS,
];
