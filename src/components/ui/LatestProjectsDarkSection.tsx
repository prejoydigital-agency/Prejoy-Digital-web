import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ExpandButton } from "@/components/ui/ExpandButton";
import { projectsData, FILTER_CATEGORY_LABELS, type ProjectItem } from "@/data/projectsData";
import { allProjectsMixed } from "@/data/projectsOrder";
import { useProjectExpansion, ProjectExpansionOverlay } from "@/components/ui/ProjectExpansion";

type FilterValue =
  | "all"
  | "google-ads"
  | "facebook-ads"
  | "instagram-ads"
  | "youtube-ads"
  | "seo"
  | "automation"
  | "landing-page"
  | "website";

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: "All Projects", value: "all" },
  { label: "Google Ads", value: "google-ads" },
  { label: "Meta Ads", value: "facebook-ads" },
  { label: "YouTube Ads", value: "youtube-ads" },
  { label: "SEO", value: "seo" },
  { label: "Automation", value: "automation" },
  { label: "Website", value: "website" },
];

export interface LatestProjectsDarkSectionProps {
  /**
   * Explicit project list. When provided, the filter bar is hidden and only
   * these items are rendered (used by the dedicated service pages so each one
   * shows just its own portfolio). Styling stays identical to the home page.
   */
  items?: ProjectItem[];
  /** Show the category filter bar (home page / projects page). */
  showFilters?: boolean;
  /** Max cards rendered. */
  limit?: number;
  /** Unique prefix for the shared-layout expansion ids. */
  idPrefix?: string;
}

export function LatestProjectsDarkSection({
  items,
  showFilters = true,
  limit = 6,
  idPrefix = "home-proj",
}: LatestProjectsDarkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const { expanded, expand, close, mode } = useProjectExpansion();

  // Track the grid container width so the desktop overlay can expand to it.
  const gridRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(1100);
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const update = () => setContainerWidth(el.offsetWidth);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Home page shows a 3×2 teaser grid; the full portfolio lives on /projects.
  const sourceProjects =
    items ??
    (activeFilter === "all"
      ? allProjectsMixed
      : projectsData.filter((p) => p.filterCategory === activeFilter));
  const filteredProjects = sourceProjects.slice(0, limit);

  // Resolve the live ProjectItem for the expanded card.
  const overlayState = !expanded
    ? null
    : {
        project: projectsData.find((p) => p.id === expanded.project.id) ?? expanded.project,
        anchor: expanded.anchor,
      };

  return (
    <section className="relative w-full bg-[#0d1a2b] py-16 text-white sm:py-20 lg:py-24 overflow-hidden border-t border-slate-800/80">
      {/* Subtle ambient orange/blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[450px] w-[850px] -translate-x-1/2 opacity-15 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(254,115,4,0.45) 0%, rgba(13,26,43,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <div className="flex flex-col items-center gap-3 sm:items-start sm:gap-4">
            <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-700/80 bg-slate-800/80 px-3.5 py-1 text-xs font-heading font-semibold text-slate-200 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
              <span>Our Projects</span>
            </div>

            <h2 className="text-center font-heading text-[26px] font-semibold leading-[1.14] tracking-tight text-white sm:text-left sm:text-[36px] lg:text-[44px]">
              <span className="block">Driving Business Growth Through</span>
              <span className="block text-[#fe7304]">Performance Marketing & Systems</span>
            </h2>
          </div>

          <p className="max-w-md text-center font-body text-sm leading-relaxed text-slate-300 sm:ml-auto sm:text-right sm:text-base">
            Explore how we build conversion-engineered ad campaigns, high-ROAS acquisition funnels,
            and scalable digital architectures for modern brands.
          </p>
        </div>

        {/* Filter Bar — styled for the dark background */}
        {showFilters && (
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 sm:justify-start">
            {FILTERS.map((tab) => {
              const isActive = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveFilter(tab.value)}
                  aria-pressed={isActive}
                  className={`cursor-pointer rounded-full border px-4 py-2 font-heading text-xs font-semibold transition-all duration-200 sm:px-5 sm:text-sm ${
                    isActive
                      ? "border-white bg-white text-slate-900 shadow-sm"
                      : "border-slate-700/80 bg-slate-800/40 text-slate-300 hover:border-slate-600 hover:bg-slate-800/80 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Static Grid — simplified cards: image + single category badge + title */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3"
        >
          {filteredProjects.map((project, idx) => {
            const lid = `${idPrefix}-${activeFilter}-${project.id}`;
            const badge = FILTER_CATEGORY_LABELS[project.filterCategory];
            return (
              <div
                key={`${activeFilter}-${project.id}`}
                role="button"
                tabIndex={0}
                onClick={(e) =>
                  expand(
                    project,
                    (e.currentTarget as HTMLElement).querySelector(
                      "[data-proj-img]",
                    ) as HTMLElement | null,
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    expand(
                      project,
                      (e.currentTarget as HTMLElement).querySelector(
                        "[data-proj-img]",
                      ) as HTMLElement | null,
                    );
                  }
                }}
                className="group flex cursor-pointer flex-col"
              >
                <div className="flex h-full flex-col rounded-[18px] border border-slate-200 bg-white p-2 transition-colors duration-300 hover:border-slate-300">
                  {/* Project Image Frame — 5:4 aspect, shared layoutId + 1px border */}
                  <motion.div
                    data-proj-img
                    layoutId={lid}
                    className="relative aspect-[5/4] w-full overflow-hidden rounded-[12px] border border-[#eaedf2] bg-white flex items-center justify-center"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading={idx < 3 ? "eager" : "lazy"}
                      draggable={false}
                      className="h-full w-full object-contain"
                    />
                    {/* Hover arrow badge */}
                    <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-sm transition-transform duration-300 group-hover:scale-110">
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                    {/* Single category badge — bottom-left */}
                    <div className="absolute bottom-3 left-3">
                      <span className="rounded-full border border-slate-200/80 bg-white/95 px-2.5 py-0.5 text-[10px] font-heading font-bold uppercase tracking-wide text-slate-800 backdrop-blur-xs">
                        {badge}
                      </span>
                    </div>
                  </motion.div>

                  {/* Project title only */}
                  <div className="px-1.5 pt-3 pb-1">
                    <h3 className="font-heading text-base font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-blue-600 sm:text-lg">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProjects.length === 0 && (
          <p className="mt-8 text-center font-body text-sm text-slate-400">
            No projects found in this category yet.
          </p>
        )}

        {/* CTA Button centered at the bottom linking to /projects */}
        <div className="mt-12 flex justify-center sm:mt-14">
          <ExpandButton to="/projects" variant="orange" size="lg">
            Explore All Projects
          </ExpandButton>
        </div>
      </div>

      <ProjectExpansionOverlay
        state={overlayState}
        mode={mode}
        containerWidth={containerWidth}
        onClose={close}
        layoutPrefix={`${idPrefix}-${activeFilter}`}
      />
    </section>
  );
}

export default LatestProjectsDarkSection;
