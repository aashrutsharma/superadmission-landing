"use client";

import { useEffect } from "react";
import Footer from "@/components/Footer";

declare global {
  interface Window {
    Cal?: {
      (...args: unknown[]): void;
      loaded?: boolean;
      ns?: Record<string, (...args: unknown[]) => void>;
      q?: unknown[][];
      config?: Record<string, unknown>;
    };
  }
}

export default function TalkToFoundersPage() {
  useEffect(() => {
    const w = window;
    const initCal = () => {
      (function (C: Window, A: string, L: string) {
        const p = function (a: { q: unknown[][] }, ar: unknown) {
          a.q.push(ar as unknown[]);
        };
        const d = C.document;
        C.Cal =
          C.Cal ||
          function (...args: unknown[]) {
            const cal = C.Cal!;
            if (!cal.loaded) {
              cal.ns = {};
              cal.q = cal.q || [];
              d.head.appendChild(d.createElement("script")).src = A;
              cal.loaded = true;
            }
            if (args[0] === L) {
              const api = function (...innerArgs: unknown[]) {
                p(api as unknown as { q: unknown[][] }, innerArgs);
              } as unknown as ((...args: unknown[]) => void) & { q: unknown[][] };
              const namespace = args[1];
              api.q = api.q || [];
              if (typeof namespace === "string") {
                cal.ns = cal.ns || {};
                cal.ns[namespace] = cal.ns[namespace] || api;
                p(cal.ns[namespace] as unknown as { q: unknown[][] }, args);
                p(cal as unknown as { q: unknown[][] }, ["initNamespace", namespace]);
              } else {
                p(cal as unknown as { q: unknown[][] }, args);
              }
              return;
            }
            p(cal as unknown as { q: unknown[][] }, args);
          };
      })(w, "https://app.cal.com/embed/embed.js", "init");

      w.Cal?.("init", "15min", { origin: "https://app.cal.com" });
      if (w.Cal) {
        w.Cal.config = w.Cal.config || {};
        w.Cal.config.forwardQueryParams = true;
      }

      w.Cal?.ns?.["15min"]?.("inline", {
        elementOrSelector: "#my-cal-inline-15min",
        config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" },
        calLink: "fairhold-corporation-private-limited-mikluo/15min",
      });

      w.Cal?.ns?.["15min"]?.("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    };

    initCal();
  }, []);

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-gray-950 leading-tight mb-2">
          Talk to Founders
        </h1>
        <p className="text-[14px] text-gray-600 leading-relaxed font-normal">
          Book a 15-minute conversation with our team to discuss institutional integrations, partnerships, or research.
        </p>
      </div>

      <div className="w-full min-h-[580px] border border-gray-200/90 rounded-[4px] bg-white overflow-hidden">
        <div style={{ width: "100%", height: "100%", overflow: "scroll" }} id="my-cal-inline-15min" />
      </div>

      <div className="border-t border-gray-100 pt-8 mt-10">
        <Footer />
      </div>
    </div>
  );
}
