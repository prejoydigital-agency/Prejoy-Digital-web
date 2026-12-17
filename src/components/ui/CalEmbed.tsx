import { useEffect } from "react";

declare global {
  interface Window {
    Cal?: any;
  }
}

interface CalEmbedProps {
  /** Cal.com event link, e.g. "prejoy-digital/30min" */
  calLink?: string;
  className?: string;
}

/**
 * Official Cal.com inline embed.
 *
 * Cal.com's own embed script injects the booking iframe and auto-resizes it to
 * the full content height, so the calendar is never clipped and no nested
 * scrollbar is needed. The script is loaded once on the client (never during
 * SSR) and re-initialised on mount.
 */
export function CalEmbed({ calLink = "prejoy-digital/30min", className = "" }: CalEmbedProps) {
  useEffect(() => {
    const w = window as any;

    // Cal.com's official loader snippet (queues calls until embed.js is ready).
    (function (C: any, A: string, L: string) {
      const p = function (a: any, ar: any) {
        a.q.push(ar);
      };
      const d = C.document;
      C.Cal =
        C.Cal ||
        function (...args: any[]) {
          const cal = C.Cal;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            d.head.appendChild(d.createElement("script")).src = A;
            cal.loaded = true;
          }
          if (args[0] === L) {
            const api: any = function (...a: any[]) {
              p(api, a);
            };
            const namespace = args[1];
            api.q = api.q || [];
            if (typeof namespace === "string") {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], args);
              p(cal, ["initNamespace", namespace]);
            } else {
              p(cal, args);
            }
            return;
          }
          p(cal, args);
        };
    })(w, "https://app.cal.com/embed/embed.js", "init");

    w.Cal("init", { origin: "https://cal.com" });
    w.Cal("inline", {
      elementOrSelector: "#prejoy-cal-inline",
      calLink,
      config: { layout: "month_view", theme: "light" },
    });
    w.Cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
  }, [calLink]);

  return (
    <div
      id="prejoy-cal-inline"
      className={className}
      style={{ width: "100%", minHeight: "520px", overflow: "auto" }}
    />
  );
}

export default CalEmbed;
