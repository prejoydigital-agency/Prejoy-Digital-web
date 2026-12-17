import type { ComponentType } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "@/components/layout/Layout";
import { SCurveOrangeGradientBackground } from "@/components/ui/SCurveOrangeGradientBackground";
import { PreFooterCTA } from "@/components/ui/PreFooterCTA";
import { motion } from "framer-motion";
import {
  ChevronRight,
  Home,
  Info,
  LayoutGrid,
  FolderKanban,
  Mail,
  ArrowUpRight,
  ShieldCheck,
  FileText,
  Search,
  Map,
  BarChart3,
  Filter,
  TrendingUp,
  Code2,
  Bot,
} from "lucide-react";
import { GoogleIcon, MetaIcon } from "@/components/ui/ServiceIcons";

export const Route = createFileRoute("/sitemap")({
  head: () => ({
    meta: [
      { title: "Sitemap | PreJoy Digital" },
      {
        name: "description",
        content:
          "Browse every page on the PreJoy Digital website — agency pages, all marketing services, case studies, and legal information in one place.",
      },
      { property: "og:title", content: "Sitemap | PreJoy Digital" },
      {
        property: "og:description",
        content: "Every page on the PreJoy Digital website, organised in one place.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SitemapPage,
});

const MAIN_PAGES = [
  { label: "Home", href: "/", description: "Performance marketing agency overview", Icon: Home },
  {
    label: "About Us",
    href: "/about",
    description: "Our agency, mission, team and track record",
    Icon: Info,
  },
  {
    label: "Services",
    href: "/services",
    description: "All growth services under one roof",
    Icon: LayoutGrid,
  },
  {
    label: "Projects",
    href: "/projects",
    description: "Real campaign results and case studies",
    Icon: FolderKanban,
  },
  {
    label: "Contact",
    href: "/contact",
    description: "Book a free 30-minute strategy call",
    Icon: Mail,
  },
];

const SERVICE_PAGES = [
  {
    label: "Google Ads Management",
    href: "/google-ads",
    description: "Search, Shopping and Performance Max campaigns",
    Icon: GoogleIcon,
  },
  {
    label: "Meta Ads Management",
    href: "/meta-ads",
    description: "Profitable scaling on Facebook and Instagram",
    Icon: MetaIcon,
  },
  {
    label: "Web Analytics & Conversion Tracking",
    href: "/analytics",
    description: "GA4, Tag Manager and server-side tracking",
    Icon: BarChart3,
  },
  {
    label: "Landing Page Creation & CRO",
    href: "/cro",
    description: "Turn more clicks into paying customers",
    Icon: Filter,
  },
  {
    label: "SEO & Local SEO",
    href: "/seo",
    description: "Rank on Google and in local Maps results",
    Icon: TrendingUp,
  },
  {
    label: "Web Design & Development",
    href: "/web-design",
    description: "Fast, conversion-engineered websites",
    Icon: Code2,
  },
  {
    label: "AI Automation",
    href: "/ai-automation",
    description: "Automate workflows with AI agents",
    Icon: Bot,
  },
];

const LEGAL_PAGES = [
  {
    label: "Privacy Policy",
    href: "/privacy-policy",
    description: "How we collect, use and protect your data",
    Icon: ShieldCheck,
  },
  {
    label: "Terms of Service",
    href: "/terms-of-service",
    description: "The terms that govern our services",
    Icon: FileText,
  },
  {
    label: "Sitemap",
    href: "/sitemap",
    description: "You are here — every page on this site",
    Icon: Map,
  },
];

function SitemapGroup({
  title,
  eyebrow,
  items,
}: {
  title: string;
  eyebrow: string;
  items: {
    label: string;
    href: string;
    description: string;
    Icon: ComponentType<{ className?: string }>;
  }[];
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-[#fe7304] font-heading font-bold text-sm">
          {eyebrow}
        </span>
        <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#0d1a2b]">{title}</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            className="group flex items-start gap-3 rounded-xl border border-slate-200/70 bg-slate-50/50 p-4 transition-colors duration-150 hover:border-slate-300 hover:bg-white"
          >
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/70 bg-white">
              <item.Icon className="w-4 h-4 text-[#2563eb]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1 font-heading text-sm font-semibold text-[#0d1a2b] transition-colors duration-150 group-hover:text-[#2563eb]">
                {item.label}
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
              </span>
              <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                {item.description}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function SitemapPage() {
  return (
    <Layout>
      {/* 1. Hero — S-curve gradient with breadcrumb */}
      <section className="relative h-[280px] sm:h-[320px] lg:h-[360px] flex flex-col justify-between overflow-hidden pt-[88px] sm:pt-[94px] pb-6 sm:pb-8">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <SCurveOrangeGradientBackground className="h-full w-full" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between h-full">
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
            <span className="text-slate-900 font-semibold">Sitemap</span>
          </motion.nav>

          <div className="my-auto text-left max-w-3xl pt-2 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-xs font-heading font-semibold text-slate-800 shadow-2xs mb-2 sm:mb-3"
            >
              <span className="h-2 w-2 rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a]" />
              <span>Site Navigation</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading font-semibold text-[26px] sm:text-[36px] lg:text-[44px] leading-[1.14] text-[#0d1a2b] tracking-tight"
            >
              Site <span className="text-[#fe7304]">Map</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-xs sm:text-sm text-slate-600 mt-1.5 font-body"
            >
              Every page on the PreJoy Digital website, organised in one place.
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. Content Body */}
      <section className="py-[50px] bg-slate-50/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[24px] sm:rounded-[32px] border border-slate-200/80 p-6 sm:p-10 lg:p-12 shadow-xs space-y-10 text-slate-700 font-body leading-relaxed">
            {/* Machine-readable sitemap for Google, Bing and other crawlers */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3.5">
              <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-slate-600">
                <Search className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0 text-[#2563eb]" />
                <span>
                  Search engines read our machine-readable sitemap at{" "}
                  <code className="font-heading font-semibold text-[#0d1a2b]">/sitemap.xml</code>
                </span>
              </div>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0d1a2b] px-3.5 py-1.5 text-xs font-heading font-semibold text-white transition-colors duration-150 hover:bg-slate-800 shrink-0"
              >
                View XML Sitemap
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <SitemapGroup title="Main Pages" eyebrow="1" items={MAIN_PAGES} />
            <SitemapGroup title="Services" eyebrow="2" items={SERVICE_PAGES} />
            <SitemapGroup title="Legal & Information" eyebrow="3" items={LEGAL_PAGES} />
          </div>
        </div>
      </section>

      {/* 3. Pre-Footer Call to Action */}
      <PreFooterCTA
        title={
          <>
            Ready to Scale Your Growth With a{" "}
            <span className="text-[#fe7304]">Trusted Partner?</span>
          </>
        }
        description="Let's build a predictable, high-ROAS marketing engine for your brand with full data transparency."
        buttonText="Book a Free Strategy Call"
        buttonTo="/contact"
        secondaryButtonText="Explore Our Work"
        secondaryButtonTo="/projects"
      />
    </Layout>
  );
}
export default SitemapPage;
