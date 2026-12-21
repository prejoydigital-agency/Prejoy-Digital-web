import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportVibeError } from "../lib/vibe-error-reporting";
import { jsonLdScript, organizationSchema, websiteSchema } from "../lib/structured-data";
import { subscribeVideoModal } from "../lib/video-modal-state";
import Lenis from "lenis";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-16 text-center">
      <div className="w-full max-w-lg rounded-3xl border border-slate-200/80 bg-white p-8 sm:p-12 shadow-sm">
        <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-heading font-semibold text-[#fe7304]">
          <span className="h-2 w-2 rounded-full bg-[#fe7304]" />
          <span>Error 404</span>
        </div>
        <h1 className="mt-4 font-heading text-6xl sm:text-7xl font-extrabold text-[#0d1a2b] tracking-tight">
          4<span className="text-[#fe7304]">0</span>4
        </h1>
        <h2 className="mt-2 font-heading text-xl sm:text-2xl font-bold text-slate-800">
          Page Not Found
        </h2>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
          The page you're looking for doesn't exist, has been moved, or may have an updated URL.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-[#0d1a2b] px-5 py-2.5 text-sm font-heading font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Go to Homepage
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-heading font-semibold text-slate-800 transition-colors hover:bg-slate-100"
          >
            Contact Us
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 text-xs text-slate-400 flex flex-wrap items-center justify-center gap-4">
          <Link to="/services" className="hover:text-blue-600 transition-colors">
            Services
          </Link>
          <span>•</span>
          <Link to="/projects" className="hover:text-blue-600 transition-colors">
            Our Work
          </Link>
          <span>•</span>
          <Link to="/about" className="hover:text-blue-600 transition-colors">
            About Us
          </Link>
          <span>•</span>
          <Link to="/privacy-policy" className="hover:text-blue-600 transition-colors">
            Privacy Policy
          </Link>
          <span>•</span>
          <Link to="/terms-of-service" className="hover:text-blue-600 transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const err =
    error instanceof Error ? error : new Error(typeof error === "string" ? error : "Unknown error");
  console.error(err);
  const router = useRouter();
  useEffect(() => {
    reportVibeError(err, { boundary: "tanstack_root_error_component" });
  }, [err]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "PreJoy Digital | Modern Growth Marketing & Web Engineering" },
      {
        name: "description",
        content:
          "High-converting digital marketing agency specializing in Website Design, SEO, AIO (AI Search Optimization), Google Ads, and Meta Ads.",
      },
      { name: "author", content: "PreJoy Digital" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      {
        property: "og:title",
        content: "PreJoy Digital | Modern Growth Marketing & Web Engineering",
      },
      {
        property: "og:description",
        content:
          "Scale your revenue with high-ROI paid acquisition, technical SEO & AIO, and conversion-engineered websites.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "PreJoy Digital" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "icon",
        type: "image/webp",
        href: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797876588/Perjoy_fav_web.webp",
      },
      {
        rel: "apple-touch-icon",
        href: "https://res.cloudinary.com/ftc5vkht/image/upload/v1797876588/Perjoy_fav_web.webp",
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      // Warm YouTube's origins so the first review video starts without a stall.
      { rel: "preconnect", href: "https://www.youtube.com" },
      { rel: "preconnect", href: "https://i.ytimg.com", crossOrigin: "anonymous" },
      { rel: "preconnect", href: "https://www.google.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&family=Poppins:wght@300;400;500;600&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    // Site-wide entity graph: search engines (SEO), AI answer engines (GEO/AEO)
    // and rich-result parsers all read this from every page.
    scripts: [jsonLdScript(organizationSchema()), jsonLdScript(websiteSchema())],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // Site-wide smooth scrolling (Lenis). A single instance drives the whole
  // document with an eased, inertia-based wheel/touch scroll. Tuned for
  // buttery-smooth 60fps: lerp-based easing (frame-rate independent, no
  // duration jank), gentle multipliers, and `syncTouch: false` so native
  // touch momentum stays intact on mobile.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      syncTouch: false,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
    });
    let rafId = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    // While a review video is playing, stop the smooth-scroll loop entirely.
    // Its per-frame work competes with the video decoder and causes stutter.
    const unsubscribe = subscribeVideoModal((open) => {
      if (open) lenis.stop();
      else lenis.start();
    });

    return () => {
      unsubscribe();
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}