import React from "react";
import { Link } from "@tanstack/react-router";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import {
  Sparkles,
  Mail,
  Phone,
  ArrowUpRight,
  Facebook,
  Instagram,
  Linkedin,
  Map,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-200 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-[50px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center" aria-label="PreJoy Digital Home">
              <img
                src="https://vibe.filesafe.space/1796209961695962684/attachments/446e8d83-8b65-4710-a8a7-70707638a7a3.webp"
                alt="PreJoy Digital Logo"
                className="h-[55px] sm:h-[59px] w-auto object-contain rounded-lg"
              />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Modern full-service digital marketing agency. We design high-converting web systems,
              scale high-ROI paid campaigns, and engineer market dominance across Google and AI
              search engines.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {/* Brand colours are permanent (no hover swap) */}
              <a
                href="https://www.facebook.com/prejoydigital"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#1877F2] flex items-center justify-center text-white"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/8801935406682?text=Hello!%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center text-white"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/prejoydigital/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#E4405F] flex items-center justify-center text-white"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/prejoydigital"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#0A66C2] flex items-center justify-center text-white"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to={"/about" as any} className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to={"/services" as any} className="hover:text-white transition-colors">
                  Core Services
                </Link>
              </li>
              <li>
                <Link to={"/projects" as any} className="hover:text-white transition-colors">
                  Case Studies & Work
                </Link>
              </li>
              <li>
                <Link to={"/contact" as any} className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to={"/contact" as any}
                  className="text-blue-400 font-semibold hover:text-blue-300 transition-colors flex items-center gap-1"
                >
                  Book a Free Strategy Call <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Specialties
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/web-design" className="hover:text-white transition-colors">
                  Website Design
                </Link>
              </li>
              <li>
                <Link to="/seo" className="hover:text-white transition-colors">
                  Technical SEO &amp; AIO
                </Link>
              </li>
              <li>
                <Link to="/ai-automation" className="hover:text-white transition-colors">
                  AI Automation
                </Link>
              </li>
              <li>
                <Link to="/google-ads" className="hover:text-white transition-colors">
                  Google Ads (PPC)
                </Link>
              </li>
              <li>
                <Link to="/meta-ads" className="hover:text-white transition-colors">
                  Meta Ads Acquisition
                </Link>
              </li>
            </ul>
          </div>

          {/* Office & Direct Contact */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a
                  href="mailto:hello@prejoydigital.com"
                  className="hover:text-white transition-colors break-all"
                >
                  hello@prejoydigital.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="tel:+8801935406682" className="hover:text-white transition-colors">
                  +880 1935-406682
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        {/* sm:pr keeps the bottom-right links clear of the floating WhatsApp bubble */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 sm:pr-16">
          <p>© {currentYear} PreJoy Digital LLC. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-slate-400 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-slate-400 transition-colors">
              Terms of Service
            </Link>
            <Link
              to="/sitemap"
              className="inline-flex items-center gap-1.5 hover:text-slate-400 transition-colors"
            >
              <Map className="w-3.5 h-3.5" />
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
