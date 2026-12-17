import { projectsData, type ProjectItem } from "@/data/projectsData";
import { LatestProjectsDarkSection } from "@/components/ui/LatestProjectsDarkSection";

export interface ServiceProjectsSectionProps {
  /** Project categories that belong to this service page. */
  categories: ProjectItem["filterCategory"][];
  /** Unique prefix for the shared-layout expansion ids on this page. */
  idPrefix: string;
}

/**
 * Portfolio section for a dedicated service page.
 *
 * Renders the exact same "Our Projects" section used on the home page
 * (same layout, cards, typography, colors and expansion animation) but with
 * only the portfolio items that belong to the given service categories.
 * Renders nothing when the service has no matching portfolio items yet.
 */
export function ServiceProjectsSection({ categories, idPrefix }: ServiceProjectsSectionProps) {
  const items = projectsData.filter((project) => categories.includes(project.filterCategory));

  if (items.length === 0) return null;

  return (
    <LatestProjectsDarkSection
      items={items}
      showFilters={false}
      limit={items.length}
      idPrefix={idPrefix}
    />
  );
}

export default ServiceProjectsSection;
