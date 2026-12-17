import React, { useState, useEffect, useRef } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbSchema, canonicalLink, jsonLdScript } from "@/lib/structured-data";
import { Layout } from "@/components/layout/Layout";
import { SCurveOrangeGradientBackground } from "@/components/ui/SCurveOrangeGradientBackground";
import { PreFooterCTA } from "@/components/ui/PreFooterCTA";
import { projectsData, FILTER_CATEGORY_LABELS, type ProjectItem } from "@/data/projectsData";
import { allProjectsMixed } from "@/data/projectsOrder";
import { motion } from "framer-motion";
import { ChevronRight, ArrowUpRight } from "lucide-react";
import { useProjectExpansion, ProjectExpansionOverlay } from "@/components/ui/ProjectExpansion";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Our Projects | PreJoy Digital Agency" },
      {
        name: "description",
        content:
          "Explore our portfolio of projects across Google Ads, Facebook & Instagram Ads, Landing Pages, and Website Development.",
      },
      { property: "og:title", content: "Our Projects | PreJoy Digital Agency" },
      {
        property: "og:description",
        content:
          "High-impact client projects across paid acquisition, landing pages, and website development.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [canonicalLink("/projects")],
    scripts: [
      jsonLdScript(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]),
      ),
    ],
  }),
  component: ProjectsPage,
});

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

function ProjectsPage() {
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

  const filteredProjects =
    activeFilter === "all"
      ? allProjectsMixed
      : projectsData.filter((p) => p.filterCategory === activeFilter);

  return (
    <Layout>
      {/* 1. Hero — strictly 400px height on desktop, smaller on tablet/mobile, with left-aligned Breadcrumb */}
      <section className="relative flex flex-col justify-between overflow-hidden pt-[88px] sm:pt-[94px] pb-8 sm:pb-10">
        {/* Full-bleed background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <SCurveOrangeGradientBackground className="h-full w-full" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between h-full">
          {/* Breadcrumb — Left-aligned in content width, 20px top padding under navbar */}
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="pt-[20px] flex items-center gap-1.5 text-xs sm:text-[13px] font-heading font-medium text-slate-600"
          >
            <Link
              to="/"
              className="text-slate-600 hover:text-slate-900 transition-colors duration-150"
            >
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-slate-900 font-semibold">Our Projects</span>
          </motion.nav>

          {/* Hero Main Heading */}
          <div className="my-auto text-left max-w-3xl pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
            >
              <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
              <span>Our Projects</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-heading font-extrabold text-[26px] sm:text-[36px] md:text-[42px] lg:text-[48px] tracking-tight text-slate-900 leading-[1.12]"
            >
              Featured Client Work &amp;{" "}
              <span className="text-blue-600 font-extrabold">Results.</span>
            </motion.h1>
          </div>
        </div>
      </section>

      {/* 2. Sticky Filter Bar — sticks under the navbar while scrolling the project grid */}
      <section className="sticky top-[64px] z-30 bg-[#0d1a2b]/95 backdrop-blur-md border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Pill button row */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              {FILTERS.map((tab) => {
                const isActive = activeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActiveFilter(tab.value)}
                    aria-pressed={isActive}
                    className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-heading font-semibold transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? "bg-[#0b4d75] text-white border-[#0b4d75] shadow-sm"
                        : "bg-white text-slate-700 hover:text-slate-900 border-slate-200/90 hover:border-slate-300 shadow-2xs hover:bg-slate-50"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Counter */}
            <p className="text-xs sm:text-sm font-heading text-slate-500 font-medium shrink-0">
              {filteredProjects.length} of {projectsData.length}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Filtered Project Grid — matching the home page LatestProjectsDarkSection card design */}
      <section className="py-[50px] bg-[#0d1a2b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={gridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
          >
            {filteredProjects.map((project: ProjectItem) => {
              const lid = `proj-${activeFilter}-${project.id}`;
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
                  className="group flex flex-col cursor-pointer"
                >
                  <div className="h-full flex flex-col bg-white rounded-[18px] p-2 border border-slate-200 hover:border-slate-300 transition-colors duration-300">
                    {/* Project Image Frame — 5:4 aspect, shared layoutId + 1px border */}
                    <motion.div
                      data-proj-img
                      layoutId={lid}
                      className="relative aspect-[5/4] w-full overflow-hidden rounded-[12px] border border-[#eaedf2] bg-white flex items-center justify-center"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        draggable={false}
                        className="w-full h-full object-contain"
                      />
                      {/* Hover arrow badge */}
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 backdrop-blur-xs flex items-center justify-center text-slate-900 shadow-sm transition-transform duration-300 group-hover:scale-110">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                      {/* Single category badge — bottom-left */}
                      <div className="absolute bottom-3 left-3">
                        <span className="rounded-full bg-white/95 backdrop-blur-xs border border-slate-200/80 px-2.5 py-0.5 text-[10px] font-heading font-bold text-slate-800 uppercase tracking-wide">
                          {FILTER_CATEGORY_LABELS[project.filterCategory]}
                        </span>
                      </div>
                    </motion.div>

                    {/* Project title only */}
                    <div className="pt-3 pb-1 px-1.5">
                      <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors leading-snug">
                        {project.title}
                      </h3>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProjects.length === 0 && (
            <p className="mt-8 text-center text-sm text-slate-500">
              No projects found in this category yet.
            </p>
          )}
        </div>
      </section>

      {/* 4. Pre-footer CTA — full dark background, consistent across all pages */}
      <PreFooterCTA
        badge="Let's Build Together"
        title={
          <>
            Ready to Start <span className="text-[#fe7304]">Your Project?</span>
          </>
        }
        description="Book a complimentary 30-minute discovery call. We'll show you how our growth playbooks apply to your specific market niche."
        buttonText="Start Your Project"
        buttonTo="/contact"
      />

      <ProjectExpansionOverlay
        state={expanded}
        mode={mode}
        containerWidth={containerWidth}
        onClose={close}
        layoutPrefix={`proj-${activeFilter}`}
      />
    </Layout>
  );
}
