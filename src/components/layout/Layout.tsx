import React, { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Toaster } from "@/components/ui/sonner";
import { ClientFeedbackVideoWidget } from "@/components/ui/ClientFeedbackVideoWidget";
import { WhatsAppWidget } from "@/components/ui/WhatsAppWidget";
import { PreFooterCTA } from "@/components/ui/PreFooterCTA";

interface LayoutProps {
  children: ReactNode;
  isHome?: boolean;
}

export function Layout({ children, isHome = false }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar isHomeRoute={isHome} />
      <main className="flex-1 w-full">{children}</main>
      {isHome && <PreFooterCTA />}
      <Footer />
      {/* Floating Bottom Widgets */}
      <ClientFeedbackVideoWidget />
      <WhatsAppWidget />
      <Toaster richColors position="top-right" />
    </div>
  );
}
