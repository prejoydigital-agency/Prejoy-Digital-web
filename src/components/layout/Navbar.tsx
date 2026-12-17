import React, { useState, useEffect, useRef } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Menu,
  X,
  ChevronDown,
  BarChart3,
  Filter,
  TrendingUp,
  Code2,
  Bot,
  ArrowRight,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ExpandButton } from "@/components/ui/ExpandButton";
import { GoogleIcon, MetaIcon } from "@/components/ui/ServiceIcons";

interface NavbarProps {
  isHomeRoute?: boolean;
}

/* Services submenu entries — icons match the home page / services page cards. */
const SERVICES_SUBMENU: {
  title: string;
  description: string;
  href: string;
  Icon: React.ComponentType<{ className?: string }>;
  iconClass: string;
}[] = [
  {
    title: "Google Ads Management",
    description: "More Sales & Qualified Leads From Google",
    href: "/google-ads",
    Icon: GoogleIcon,
    iconClass: "w-5 h-5",
  },
  {
    title: "Meta Ads Management",
    description: "Scale Profitably on Facebook & Instagram",
    href: "/meta-ads",
    Icon: MetaIcon,
    iconClass: "w-6 h-5",
  },
  {
    title: "Web Analytics & Conversion Tracking",
    description: "Know Exactly What Your Marketing Delivers",
    href: "/analytics",
    Icon: BarChart3,
    iconClass: "w-5 h-5 text-cyan-600",
  },
  {
    title: "Landing Page Creation & CRO",
    description: "Turn More Clicks Into Customers",
    href: "/cro",
    Icon: Filter,
    iconClass: "w-5 h-5 text-teal-600",
  },
  {
    title: "SEO & Local SEO",
    description: "Rank on Google and in Local Maps Results",
    href: "/seo",
    Icon: TrendingUp,
    iconClass: "w-5 h-5 text-sky-600",
  },
  {
    title: "Web Design & Development",
    description: "Fast Websites Built to Convert",
    href: "/web-design",
    Icon: Code2,
    iconClass: "w-5 h-5 text-indigo-600",
  },
  {
    title: "AI Automation",
    description: "Automate Your Marketing With AI Agents",
    href: "/ai-automation",
    Icon: Bot,
    iconClass: "w-5 h-5 text-violet-600",
  },
];

/**
 * Desktop dropdown panel for the Services nav item — white rounded panel,
 * 2-column grid of service links with icons + short descriptions, and a
 * light-blue "See all services and how we work" footer bar.
 */
function ServicesDropdownPanel({ onNavigate }: { onNavigate: () => void }) {
  return (
    /* Outer div owns the centering translate; the motion.div inside animates
       transform freely without clobbering the -translate-x-1/2. */
    <div className="absolute left-1/2 top-full z-50 w-[660px] max-w-[92vw] -translate-x-1/2 pt-3">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_24px_60px_-18px_rgba(15,23,42,0.28)]"
      >
        <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
          {SERVICES_SUBMENU.map((item) => (
            <Link
              key={item.title}
              to={item.href}
              onClick={onNavigate}
              className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors duration-150 hover:bg-slate-50"
            >
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-slate-100">
                <item.Icon className={item.iconClass} />
              </span>
              <span className="min-w-0">
                <span className="block font-heading text-[14px] font-bold leading-snug text-[#0d1a2b] transition-colors duration-150 group-hover:text-blue-600">
                  {item.title}
                </span>
                <span className="mt-0.5 block font-body text-xs leading-relaxed text-slate-500">
                  {item.description}
                </span>
              </span>
            </Link>
          ))}
        </div>

        {/* Footer bar — website primary (orange) button style with right-side arrow */}
        <Link
          to="/services"
          onClick={onNavigate}
          className="group/foot mt-2 flex w-full items-center justify-between rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a] px-5 py-3 font-heading text-[14px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(254,115,4,0.55)] transition-transform duration-200 hover:scale-[1.015]"
        >
          <span>See all services and how we work</span>
          <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/foot:translate-x-1" />
        </Link>
      </motion.div>
    </div>
  );
}

export function Navbar({ isHomeRoute = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const servicesRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    // Initial check
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu + desktop submenu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setServicesOpen(false);
  }, [currentPath]);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      const original = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = original;
      };
    }
    return undefined;
  }, [mobileMenuOpen]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openServicesMenu = () => {
    clearCloseTimer();
    setServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => setServicesOpen(false), 140);
  };

  // Close the desktop submenu on outside click / Escape
  useEffect(() => {
    if (!servicesOpen) return undefined;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  // Clear pending close timer on unmount
  useEffect(() => clearCloseTimer, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services", hasSubmenu: true },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  const isServicesActive =
    currentPath.startsWith("/services") ||
    currentPath.startsWith("/meta-ads") ||
    currentPath.startsWith("/google-ads") ||
    currentPath.startsWith("/ai-automation") ||
    currentPath.startsWith("/web-design") ||
    currentPath.startsWith("/seo") ||
    currentPath.startsWith("/analytics") ||
    currentPath.startsWith("/cro");

  // Dynamic styling based on scroll state & current route
  const isTransparent = isHomeRoute && !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent backdrop-blur-none border-b border-transparent py-5"
          : "bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-xs py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Agency Logo */}
          <div className="flex-1 flex items-center justify-start">
            <Link
              to="/"
              className="group flex items-center transition-transform hover:scale-[1.02]"
              aria-label="PreJoy Digital Home"
            >
              <div className="flex items-center">
                <img
                  src="https://vibe.filesafe.space/1796209961695962684/attachments/446e8d83-8b65-4710-a8a7-70707638a7a3.webp"
                  alt="PreJoy Digital Logo"
                  className="h-[47px] sm:h-[51px] w-auto object-contain"
                />
              </div>
            </Link>
          </div>

          {/* Center: Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/" ? currentPath === "/" : currentPath.startsWith(link.href);
              const active = link.hasSubmenu ? isServicesActive || isActive : isActive;

              if (link.hasSubmenu) {
                return (
                  <div
                    key={link.label}
                    ref={servicesRef}
                    className="relative"
                    onMouseEnter={openServicesMenu}
                    onMouseLeave={scheduleCloseServicesMenu}
                  >
                    <Link
                      to={link.href}
                      aria-haspopup="true"
                      aria-expanded={servicesOpen}
                      className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-sm font-heading font-semibold transition-all duration-200 ${
                        active || servicesOpen
                          ? "text-white bg-[#111c29] font-semibold shadow-xs"
                          : isTransparent
                            ? "text-slate-800 hover:text-blue-600 hover:bg-slate-900/5"
                            : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </Link>

                    <AnimatePresence>
                      {servicesOpen && (
                        <ServicesDropdownPanel onNavigate={() => setServicesOpen(false)} />
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-heading font-semibold transition-all duration-200 ${
                    isActive
                      ? "text-white bg-[#111c29] font-semibold shadow-xs"
                      : isTransparent
                        ? "text-slate-800 hover:text-blue-600 hover:bg-slate-900/5"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/80"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Primary CTA Button with expanding white box */}
          <div className="flex-1 flex items-center justify-end gap-3">
            <div className="hidden lg:block">
              <ExpandButton to="/contact" variant="orange" size="sm">
                Book a Free Strategy Call
              </ExpandButton>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className={`lg:hidden inline-flex items-center justify-center p-2 rounded-lg transition-colors ${
                isTransparent
                  ? "bg-slate-950 text-white hover:bg-slate-800"
                  : "bg-slate-900 text-white hover:bg-slate-700"
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden fixed inset-0 top-0 left-0 w-full h-[100dvh] bg-white z-40 flex flex-col"
          >
            {/* Top bar with logo + close */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-5 border-b border-slate-200/80">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center"
                aria-label="PreJoy Digital Home"
              >
                <img
                  src="https://vibe.filesafe.space/1796209961695962684/attachments/446e8d83-8b65-4710-a8a7-70707638a7a3.webp"
                  alt="PreJoy Digital Logo"
                  className="h-[47px] sm:h-[51px] w-auto object-contain"
                />
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                type="button"
                className="inline-flex items-center justify-center p-2 rounded-lg bg-slate-900 text-white hover:bg-slate-700 transition-colors"
                aria-label="Close navigation menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Scrollable nav area */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-8 flex flex-col">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link, i) => {
                  const isActive =
                    link.href === "/" ? currentPath === "/" : currentPath.startsWith(link.href);

                  return (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 * i, duration: 0.25 }}
                    >
                      {link.hasSubmenu ? (
                        <div>
                          {/* Services toggle row — expands the submenu inside the full-page menu */}
                          <button
                            type="button"
                            onClick={() => setMobileServicesOpen((v) => !v)}
                            aria-expanded={mobileServicesOpen}
                            className={`flex w-full items-center justify-between rounded-full px-5 py-3 text-lg font-heading font-semibold transition-colors ${
                              isServicesActive
                                ? "bg-[#111c29] font-bold text-white shadow-md"
                                : "text-slate-700 hover:bg-slate-100"
                            }`}
                          >
                            <span>{link.label}</span>
                            <ChevronDown
                              className={`h-5 w-5 transition-transform duration-200 ${
                                mobileServicesOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {mobileServicesOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="ml-4 mt-1.5 flex flex-col gap-1 border-l-2 border-slate-200 pl-2.5">
                                  {SERVICES_SUBMENU.map((item) => (
                                    <Link
                                      key={item.title}
                                      to={item.href}
                                      onClick={() => setMobileMenuOpen(false)}
                                      className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition-colors duration-150 hover:bg-slate-100"
                                    >
                                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/70 bg-slate-100">
                                        <item.Icon className={item.iconClass} />
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block font-heading text-[13.5px] font-bold leading-tight text-[#0d1a2b]">
                                          {item.title}
                                        </span>
                                        <span className="mt-0.5 block text-[11px] leading-snug text-slate-500">
                                          {item.description}
                                        </span>
                                      </span>
                                    </Link>
                                  ))}

                                  {/* Footer link — website primary (orange) button style with right-side arrow */}
                                  <Link
                                    to="/services"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="group/foot mt-1 flex items-center justify-between rounded-full bg-linear-to-r from-[#fe4800] to-[#ef7d0a] px-4 py-3 font-heading text-[13.5px] font-bold text-white shadow-[0_10px_24px_-10px_rgba(254,115,4,0.55)]"
                                  >
                                    <span>See all services and how we work</span>
                                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/foot:translate-x-1" />
                                  </Link>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <Link
                          to={link.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`block px-5 py-3 rounded-full text-lg font-heading font-semibold transition-colors ${
                            isActive
                              ? "text-white bg-[#111c29] font-bold shadow-md"
                              : "text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          {link.label}
                        </Link>
                      )}
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-auto pt-8">
                <ExpandButton to="/contact" variant="orange" size="sm" className="w-full">
                  Book a Free Strategy Call
                </ExpandButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
