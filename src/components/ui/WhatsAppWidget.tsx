import React from "react";

interface WhatsAppWidgetProps {
  phoneNumber?: string; // in international format without + or spaces, e.g. 15551234567
  message?: string;
}

export function WhatsAppWidget({
  phoneNumber = "8801935406682",
  message = "Hello! I would like to discuss a project.",
}: WhatsAppWidgetProps) {
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <aside
      className="fixed bottom-[15px] right-[15px] z-50 flex items-center justify-center select-none"
      aria-label="WhatsApp customer support"
    >
      {/* Soft ripple aura rings */}
      <span
        className="pointer-events-none absolute h-16 w-16 rounded-full bg-[#25D366]/20 animate-ping opacity-40"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute h-14 w-14 rounded-full bg-[#25D366]/15"
        aria-hidden="true"
      />

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex h-[54px] w-[54px] sm:h-[58px] sm:w-[58px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_-5px_rgba(37,211,102,0.5)] transition-all duration-300 hover:scale-105 hover:shadow-[0_14px_28px_-4px_rgba(37,211,102,0.65)] focus:outline-none"
        aria-label="Open WhatsApp chat"
      >
        {/* Authentic WhatsApp SVG Icon */}
        <svg
          className="h-7 w-7 fill-white transition-transform duration-300 group-hover:scale-110"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.69 12.05 3.69C14.25 3.69 16.31 4.55 17.87 6.11C19.42 7.67 20.28 9.73 20.28 11.93C20.27 16.48 16.59 20.15 12.05 20.15ZM16.57 14.36C16.32 14.24 15.1 13.64 14.88 13.56C14.65 13.47 14.48 13.43 14.32 13.68C14.15 13.93 13.67 14.48 13.53 14.65C13.38 14.82 13.23 14.84 12.98 14.71C12.73 14.59 11.92 14.32 10.97 13.47C10.23 12.81 9.72 11.99 9.58 11.74C9.43 11.49 9.56 11.36 9.69 11.23C9.8 11.12 9.93 10.95 10.05 10.81C10.18 10.66 10.22 10.56 10.3 10.39C10.38 10.23 10.34 10.08 10.28 9.96C10.22 9.83 9.72 8.61 9.51 8.11C9.31 7.62 9.1 7.68 8.95 7.68C8.8 7.67 8.63 7.67 8.46 7.67C8.29 7.67 8.01 7.73 7.78 7.98C7.55 8.23 6.9 8.84 6.9 10.08C6.9 11.32 7.8 12.52 7.93 12.69C8.05 12.86 9.73 15.45 12.3 16.56C12.91 16.82 13.39 16.98 13.76 17.1C14.37 17.29 14.93 17.27 15.37 17.2C15.86 17.13 16.88 16.58 17.1 15.97C17.31 15.36 17.31 14.84 17.25 14.74C17.19 14.63 17.02 14.57 16.77 14.45L16.57 14.36Z" />
        </svg>
      </a>
    </aside>
  );
}

export default WhatsAppWidget;
