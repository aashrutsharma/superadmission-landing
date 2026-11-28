"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState, useEffect, useMemo } from "react";
import LineSidebar from "./LineSidebar";
import { useViewMode } from "@/lib/view-mode";
import { PiTextAa, PiPlus, PiMinus, PiTranslate, PiMarkdownLogo } from "react-icons/pi";
import { Gamepad2, BookOpen, Loader2, MailCheck, X, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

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

export interface TOCItem {
  id: string;
  label: string;
}

const navLinks = [
  { label: "Home", labelHi: "होम", href: "/" },
  { label: "Product", labelHi: "प्रोडक्ट", href: "/product" },
  { label: "Early Access Playground", labelHi: "Early Access Playground", href: "#playground", isPlayground: true },
  { label: "State of Admissions", labelHi: "State of Admissions", href: "/state-of-admissions" },
  { label: "Docs", labelHi: "Docs", href: "https://docs.superadmission.com", external: true, isDocs: true },
  { label: "Blog", labelHi: "ब्लॉग", href: "/blog" },
  { label: "Newstand", labelHi: "Newstand", href: "/changelog" },
  { label: "Talk to Founders", labelHi: "Founders से बात करें", href: "#talk-to-founders", isTalkToFounders: true },
];

const tocByRoute: Record<string, TOCItem[]> = {
  "/": [
    { id: "mission", label: "Overview" },
    { id: "what-we-do", label: "Problem" },
    { id: "what-are-we-building", label: "UPI of Admissions" },
    { id: "in-production", label: "Benchmarks" },
    { id: "questions", label: "FAQs" },
    { id: "writing", label: "Writing" },
    { id: "careers", label: "Contact" },
  ],
  "/product": [
    { id: "dashboard", label: "Dashboard" },
    { id: "assistant", label: "PraveshAI" },
    { id: "spot-round", label: "Digital Spot Round" },
    { id: "repository", label: "Manifest" },
  ],
  "/state-of-admissions": [
    { id: "benchmarks", label: "Numbers" },
    { id: "guidance-gaps", label: "Guidance" },
    { id: "students", label: "Student Stress" },
    { id: "growth", label: "2035 Growth" },
    { id: "reservations", label: "Reservations" },
    { id: "seat-wastage", label: "Vacant Seats" },
    { id: "institutions", label: "Institutions" },
    { id: "accessibility", label: "Research Note" },
    { id: "sources", label: "Sources" },
  ],
  "/blog": [],
  "/changelog": [],
  "/pricing": [],
};

const tocByRouteHi: Record<string, TOCItem[]> = {
  "/": [
    { id: "mission", label: "परिचय" },
    { id: "what-we-do", label: "समस्या" },
    { id: "what-are-we-building", label: "Admissions का UPI" },
    { id: "in-production", label: "मानक व आंकड़े" },
    { id: "questions", label: "सवाल-जवाब" },
    { id: "writing", label: "लेख" },
    { id: "careers", label: "संपर्क" },
  ],
  "/product": [
    { id: "dashboard", label: "Dashboard" },
    { id: "assistant", label: "PraveshAI" },
    { id: "spot-round", label: "Digital Spot Round" },
    { id: "repository", label: "Manifest" },
  ],
  "/state-of-admissions": [
    { id: "benchmarks", label: "मुख्य आंकड़े" },
    { id: "guidance-gaps", label: "मार्गदर्शन" },
    { id: "students", label: "छात्र तनाव" },
    { id: "growth", label: "2035 लक्ष्य" },
    { id: "reservations", label: "आरक्षण" },
    { id: "seat-wastage", label: "खाली सीटें" },
    { id: "institutions", label: "संस्थान" },
    { id: "accessibility", label: "शोध पत्र" },
    { id: "sources", label: "स्रोत" },
  ],
  "/blog": [],
  "/changelog": [],
  "/pricing": [],
};

const AGENT_SLIDER_ICONS = [
  { id: "markdown", type: "phosphor" as const },
  { id: "claude", type: "image" as const, src: "/images/Claude_AI_symbol.svg.webp", alt: "Claude" },
  { id: "chatgpt", type: "image" as const, src: "/images/ChatGPT-Logo.svg.webp", alt: "ChatGPT" },
  { id: "gemini", type: "image" as const, src: "/images/google-gemini-icon.svg", alt: "Gemini" },
  { id: "grok", type: "image" as const, src: "/images/grok-ai-icon.webp", alt: "Grok" },
];

interface SidebarProps {
  tocItems?: TOCItem[];
}

export default function Sidebar({ tocItems: customTocItems }: SidebarProps = {}) {
  const pathname = usePathname();
  const { mode, setMode, lang, setLang } = useViewMode();
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [dynamicToc, setDynamicToc] = useState<TOCItem[] | null>(null);

  // Zoom control state
  const [zoom, setZoom] = useState(100);

  // Talk to Founders modal state
  const [foundersModalOpen, setFoundersModalOpen] = useState(false);

  // Founders Note card & modal state
  const [noteCardVisible, setNoteCardVisible] = useState(true);
  const [noteModalOpen, setNoteModalOpen] = useState(false);

  // Mobile drawer state
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!foundersModalOpen) return;
    const w = window;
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
  }, [foundersModalOpen]);

  // Early Access Playground dropdown state (auto rolls up after 5.5s of inactivity)
  const [playgroundOpen, setPlaygroundOpen] = useState(false);
  const [playgroundEmail, setPlaygroundEmail] = useState("");
  const [playgroundStatus, setPlaygroundStatus] = useState<"idle" | "sending" | "sent">("idle");

  useEffect(() => {
    if (!playgroundOpen || playgroundStatus !== "idle") return;
    const inactivityTimer = setTimeout(() => {
      setPlaygroundOpen(false);
    }, 5500);
    return () => clearTimeout(inactivityTimer);
  }, [playgroundOpen, playgroundEmail, playgroundStatus]);

  const handlePlaygroundSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playgroundEmail.trim() || playgroundStatus !== "idle") return;
    setPlaygroundStatus("sending");
    setTimeout(() => {
      setPlaygroundStatus("sent");
      setPlaygroundEmail("");
      setTimeout(() => {
        setPlaygroundStatus("idle");
        setPlaygroundOpen(false);
      }, 1800);
    }, 900);
  };

  // Agent slider icon state
  const [agentIconIndex, setAgentIconIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setAgentIconIndex((prev) => (prev + 1) % AGENT_SLIDER_ICONS.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      // Zoom only the main content area so the sidebar & A+/A- toolbar stay rock-solid in place
      const mainEl = document.querySelector("main") as HTMLElement | null;
      if (mainEl) {
        mainEl.style.zoom = `${zoom}%`;
      }
      document.documentElement.style.zoom = "";
    }
  }, [zoom]);

  useEffect(() => {
    if (pathname.startsWith("/blog/") && pathname !== "/blog") {
      const timer = setTimeout(() => {
        const headings = Array.from(document.querySelectorAll("article h2, article h3"));
        if (headings.length > 0) {
          const items: TOCItem[] = headings.map((h, i) => {
            if (!h.id) {
              h.id = `heading-${i}-${(h.textContent || "").toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
            }
            return {
              id: h.id,
              label: h.textContent || `Section ${i + 1}`,
            };
          });
          setDynamicToc(items);
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setDynamicToc(null), 0);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  const tocItems = useMemo(
    () =>
      customTocItems ??
      dynamicToc ??
      (lang === "hi" ? tocByRouteHi[pathname] : tocByRoute[pathname]) ??
      [],
    [customTocItems, dynamicToc, pathname, lang]
  );

  useEffect(() => {
    if (tocItems.length === 0) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const elements = tocItems.map((item) => document.getElementById(item.id));

      let currentIdx = 0;
      for (let i = 0; i < elements.length; i++) {
        const el = elements[i];
        if (!el) continue;
        const top = el.offsetTop - 140;
        if (scrollY >= top) {
          currentIdx = i;
        }
      }
      setActiveSectionIndex(currentIdx);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [tocItems]);

  const handleTocClick = (_index: number, item: TOCItem | string) => {
    const id = typeof item === "string" ? item : item.id;
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const sidebarBody = (
    <>
      <div className="flex-1 min-h-0 overflow-y-auto pr-1 -mr-1">
        {/* Brand: Crisp vector wordmark */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center justify-start self-start mb-6 mt-1 no-underline max-w-full"
        >
          <Image
            src="/images/Superadmission_New Wordmark_Device.svg"
            alt="Superadmission"
            width={184}
            height={24}
            unoptimized
            className="h-[23px] w-auto max-w-full object-contain object-left"
            style={{ objectPosition: "left center" }}
            priority
          />
        </Link>

        {/* Segmented Mode Pill: [ For Everyone | Animated AI Icon Slider + Agent ] */}
        <div className="inline-flex items-center p-0.5 bg-[#f4f4f5] border border-gray-200/60 rounded-[4px] w-fit mb-6">
          <button
            onClick={() => setMode("everyone")}
            className={`px-2.5 py-0.5 text-[11.5px] font-medium rounded-[3px] transition-all cursor-pointer ${
              mode === "everyone"
                ? "bg-white text-gray-900 shadow-2xs"
                : "text-gray-500 hover:text-gray-900 bg-transparent"
            }`}
          >
            For Everyone
          </button>
          <button
            type="button"
            disabled={lang === "hi"}
            onClick={() => {
              if (lang !== "hi") setMode("agent");
            }}
            title={lang === "hi" ? "Agent mode is available in English" : "Switch to Agent Markdown view"}
            className={`flex items-center gap-1.5 px-2.5 py-0.5 text-[11.5px] font-medium rounded-[3px] transition-all ${
              lang === "hi"
                ? "text-gray-400 opacity-45 cursor-not-allowed bg-transparent"
                : mode === "agent"
                ? "bg-white text-gray-900 shadow-2xs cursor-pointer"
                : "text-gray-500 hover:text-gray-900 bg-transparent cursor-pointer"
            }`}
          >
            {/* Extremely smooth & seamless rotating icon slider */}
            <div className="w-3.5 h-3.5 relative flex items-center justify-center shrink-0 overflow-hidden">
              {AGENT_SLIDER_ICONS.map((icon, idx) => (
                <div
                  key={icon.id}
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out transform ${
                    idx === agentIconIndex
                      ? "opacity-100 translate-y-0 scale-100"
                      : idx < agentIconIndex
                      ? "opacity-0 -translate-y-2 scale-90 pointer-events-none"
                      : "opacity-0 translate-y-2 scale-90 pointer-events-none"
                  }`}
                >
                  {icon.type === "phosphor" ? (
                    <PiMarkdownLogo className="w-3.5 h-3.5 text-current shrink-0" />
                  ) : (
                    <Image
                      src={icon.src}
                      alt={icon.alt}
                      width={14}
                      height={14}
                      unoptimized
                      className="w-3.5 h-3.5 object-contain shrink-0"
                    />
                  )}
                </div>
              ))}
            </div>
            <span>Agent</span>
          </button>
        </div>

        {/* Main Nav links */}
        <nav className="flex flex-col gap-0.5 mb-6">
          {navLinks.map((link) => {
            const isActive = !link.external && !link.isPlayground && (pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href)));

            if (link.isPlayground) {
              return (
                <div key={link.label} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => setPlaygroundOpen((prev) => !prev)}
                    className="flex items-center gap-1.5 text-[13px] py-1 transition-colors leading-normal cursor-pointer text-left bg-transparent border-none"
                  >
                    <span
                      className="font-medium"
                      style={{ animation: "playgroundPulseText 5.5s ease-in-out infinite" }}
                    >
                      {lang === "hi" ? link.labelHi : link.label}
                    </span>
                    <Gamepad2
                      className="w-3.5 h-3.5 text-gray-500 shrink-0"
                      style={{ animation: "iconGentlePulse 3.8s ease-in-out infinite" }}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {playgroundOpen && (
                      <motion.form
                        onSubmit={handlePlaygroundSubmit}
                        initial={{ opacity: 0, y: -4, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: "auto" }}
                        exit={{ opacity: 0, y: -4, height: 0 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden mt-1.5 mb-2 flex items-center gap-1.5"
                      >
                        <input
                          type="email"
                          required
                          value={playgroundEmail}
                          onChange={(e) => setPlaygroundEmail(e.target.value)}
                          placeholder={playgroundStatus === "sent" ? "Request sent" : "Email ID"}
                          disabled={playgroundStatus !== "idle"}
                          className="h-7 flex-1 min-w-0 rounded-[4px] border border-gray-200 bg-white px-2 text-[11.5px] text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-gray-400 transition-colors"
                        />
                        <button
                          type="submit"
                          disabled={playgroundStatus !== "idle"}
                          className="h-7 px-2.5 rounded-[4px] bg-white border border-gray-300 text-gray-700 text-[11px] font-medium hover:bg-gray-50 hover:border-gray-400 transition-colors cursor-pointer shrink-0 disabled:opacity-70 inline-flex items-center justify-center min-w-[48px]"
                        >
                          {playgroundStatus === "sending" ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-gray-700" />
                          ) : playgroundStatus === "sent" ? (
                            <MailCheck className="w-3.5 h-3.5 text-gray-700" />
                          ) : (
                            "Apply"
                          )}
                        </button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            if (link.isTalkToFounders) {
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setFoundersModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 text-gray-500 hover:text-gray-900 text-[13px] py-1 font-normal transition-colors leading-normal cursor-pointer text-left bg-transparent border-none"
                >
                  <span>{lang === "hi" ? link.labelHi : link.label}</span>
                </button>
              );
            }

            return link.external ? (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-1.5 text-gray-500 hover:text-gray-900 text-[13px] py-1 font-normal transition-colors leading-normal"
              >
                <span>{lang === "hi" ? link.labelHi : link.label}</span>
                {link.isDocs && <BookOpen className="w-3.5 h-3.5 text-current shrink-0" />}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-1.5 text-[13px] py-1 transition-colors relative leading-normal ${
                  isActive ? "text-[#111] font-medium" : "text-gray-500 hover:text-gray-900 font-normal"
                }`}
              >
                {isActive && (
                  <span className="w-1.5 h-1.5 bg-[#9e790d] rounded-[1px] absolute -left-3.5 top-1/2 -translate-y-1/2" />
                )}
                <span>{lang === "hi" ? link.labelHi : link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* ON THIS PAGE Section with LineSidebar (active in For Everyone mode) */}
        {tocItems.length > 0 && mode === "everyone" && (
          <div className="mt-1 pt-4 pb-4 border-t border-b border-dashed border-gray-200/80">
            <p className="text-[11.5px] font-normal text-gray-400 mb-2">
              {lang === "hi" ? "इस पेज पर" : "On this page"}
            </p>
            <div className="pl-0.5">
              <LineSidebar
                items={tocItems}
                activeIndex={activeSectionIndex}
                onItemClick={handleTocClick}
                accentColor="#9e790d"
                textColor="#71717a"
                markerColor="#e4e4e7"
                showIndex={false}
                showMarker={true}
                markerLength={22}
                markerGap={6}
                itemGap={12}
                fontSize={0.76}
              />
            </div>
          </div>
        )}
      </div>

      {/* Founders Note Preview Card (above Tools Toolbar) */}
      {noteCardVisible && (
        <div className="shrink-0 mt-3 rounded-[4px] border border-gray-200/90 bg-white p-2.5 shadow-2xs">
          <div className="flex items-start justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setNoteModalOpen(true);
              }}
              className="text-left cursor-pointer group flex-1 min-w-0 bg-transparent border-none p-0"
            >
              <p className="text-[11.5px] font-semibold text-gray-950 group-hover:text-[#9e790d] transition-colors leading-snug">
                {lang === "hi" ? "Founders की ओर से एक नोट" : "A Note from the Founders"}
              </p>
              <p className="text-[10.5px] text-gray-500 leading-relaxed mt-1 font-normal">
                {lang === "hi"
                  ? "धनतेरस पर, हम साझा कर रहे हैं कि हमने यह शुरुआत क्यों की और आगे क्या बदलना चाहते हैं।"
                  : "On Dhanteras, we're sharing why we started, what we're changing, and what lies ahead."}
              </p>
              <div className="mt-2 rounded-[3px] overflow-hidden border border-gray-100 bg-gray-50">
                <Image
                  src="/images/founders-note.jpg"
                  alt="A Note from the Founders"
                  width={220}
                  height={90}
                  unoptimized
                  className="w-full h-[68px] object-cover object-top group-hover:scale-[1.02] transition-transform duration-200"
                />
              </div>
            </button>
            <button
              type="button"
              onClick={() => setNoteCardVisible(false)}
              aria-label="Dismiss note"
              className="p-0.5 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer shrink-0 rounded-[2px]"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        </div>
      )}

      {/* TOOLS TOOLBAR: Pinned at bottom of sidebar */}
      <div className="shrink-0 mt-3 pt-3.5 bg-white border-t border-dashed border-gray-200/80">
        <div className="flex items-center justify-between text-gray-500">
          {/* Zoom controls: Text-Aa U+E6EE + plus U+E3D4 & minus */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setZoom(100)}
              title="Reset Zoom (100%)"
              className="p-1 text-gray-500 hover:text-gray-900 transition-colors cursor-pointer rounded-xs"
            >
              <PiTextAa className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-0.5 bg-gray-50/90 border border-gray-200/70 rounded-[3px] px-1 py-0.5">
              <button
                type="button"
                onClick={() => setZoom((prev) => Math.max(80, prev - 5))}
                title="Zoom Out"
                className="text-gray-400 hover:text-gray-900 p-0.5 transition-colors cursor-pointer"
              >
                <PiMinus className="w-2.5 h-2.5" />
              </button>
              <span className="text-[10px] font-mono text-gray-600 px-0.5 select-none min-w-[28px] text-center font-medium">
                {zoom}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((prev) => Math.min(130, prev + 5))}
                title="Zoom In"
                className="text-gray-400 hover:text-gray-900 p-0.5 transition-colors cursor-pointer"
              >
                <PiPlus className="w-2.5 h-2.5" />
              </button>
            </div>
          </div>

          {/* Short vertical separator */}
          <div className="w-px h-3.5 bg-gray-200/90" />

          {/* Language controls: Translate U+E4A2 (English default) & Hindi (letter-hindi-a-svgrepo-com) */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLang("en")}
              title="English (Default)"
              className={`p-1 transition-colors cursor-pointer rounded-xs flex items-center justify-center ${
                lang === "en" ? "text-gray-900 font-semibold" : "text-gray-400 hover:text-gray-900"
              }`}
            >
              <PiTranslate className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setLang("hi")}
              title="Hindi"
              className={`p-1 transition-colors cursor-pointer rounded-xs flex items-center justify-center ${
                lang === "hi" ? "text-gray-900 opacity-100" : "text-gray-400 hover:text-gray-900 opacity-70"
              }`}
            >
              <Image
                src="/images/letter-hindi-a-svgrepo-com.svg"
                alt="Hindi"
                width={14}
                height={14}
                unoptimized
                className="w-3.5 h-3.5 object-contain grayscale"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Talk to Founders Modal */}
      <AnimatePresence>
        {foundersModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4"
            onClick={() => setFoundersModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-white rounded-[6px] border border-gray-200/90 shadow-2xl overflow-hidden flex flex-col max-h-[88vh]"
            >
              <button
                type="button"
                onClick={() => setFoundersModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-3 right-3 z-10 p-1.5 rounded-[4px] bg-white/90 text-gray-400 hover:text-gray-900 hover:bg-gray-100 border border-gray-200/80 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="flex-1 overflow-y-auto p-2 sm:p-4 min-h-[420px] sm:min-h-[520px]">
                <div style={{ width: "100%", height: "100%", overflow: "scroll" }} id="my-cal-inline-15min" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Founders Note Centered Modal */}
      <AnimatePresence>
        {noteModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-3 sm:p-4"
            onClick={() => setNoteModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-white rounded-[4px] border border-gray-200/90 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <span className="text-[13px] font-medium text-gray-950">
                  A Note from the Founders
                </span>
                <button
                  type="button"
                  onClick={() => setNoteModalOpen(false)}
                  aria-label="Close founders note"
                  className="p-1 rounded-[4px] text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto bg-white p-2 sm:p-3 flex justify-center">
                <Image
                  src="/images/founders-note.jpg"
                  alt="A Note from the Founders"
                  width={900}
                  height={1400}
                  unoptimized
                  className="w-full h-auto max-w-[540px] rounded-[2px] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  return (
    <>
      {/* Mobile & Small Tablet Sticky Header (< 768px) */}
      <header className="md:hidden sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200/80 px-4 sm:px-6 h-14 flex items-center justify-between shrink-0">
        <Link href="/" className="inline-flex items-center no-underline">
          <Image
            src="/images/Superadmission_New Wordmark_Device.svg"
            alt="Superadmission"
            width={156}
            height={20}
            unoptimized
            className="h-[20px] w-auto object-contain object-left"
            priority
          />
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "hi" : "en")}
            aria-label="Toggle language"
            className="h-8 px-2.5 rounded-[4px] border border-gray-200 bg-white text-[11px] font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            {lang === "en" ? "हिन्दी" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="h-8 w-8 rounded-[4px] border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation Drawer (< 768px) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 md:hidden bg-black/40 backdrop-blur-[1.5px] flex justify-start"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-[285px] max-w-[85vw] h-full bg-white shadow-2xl flex flex-col px-6 pt-5 pb-6 select-none relative"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="absolute top-4 right-4 p-1.5 rounded-[4px] text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer z-10"
              >
                <X className="w-4 h-4" />
              </button>
              {sidebarBody}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tablet, Laptop, MacBook & Big Display Sticky Sidebar (768px+) */}
      <aside className="hidden md:flex md:w-[228px] md:min-w-[228px] lg:w-[260px] lg:min-w-[260px] xl:w-[272px] xl:min-w-[272px] h-screen sticky top-0 self-start bg-white overflow-hidden flex-col md:px-5 lg:px-7 xl:px-8 pt-8 lg:pt-9 pb-6 select-none shrink-0 z-30">
        {sidebarBody}
      </aside>
    </>
  );
}
