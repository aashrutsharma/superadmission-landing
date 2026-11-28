"use client";

import React, { createContext, useContext, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

interface ViewModeContextType {
  mode: "everyone" | "agent";
  setMode: (mode: "everyone" | "agent") => void;
  lang: "en" | "hi";
  setLang: (lang: "en" | "hi") => void;
}

const ViewModeContext = createContext<ViewModeContextType>({
  mode: "everyone",
  setMode: () => {},
  lang: "en",
  setLang: () => {},
});

export function ViewModeProvider({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [lang, setLangState] = useState<"en" | "hi">("en");
  const [fading, setFading] = useState(false);

  const agentParam = searchParams.get("agent");
  const mode: "everyone" | "agent" =
    lang === "hi"
      ? "everyone"
      : agentParam === "1" || agentParam === "true"
      ? "agent"
      : "everyone";

  const setMode = (newMode: "everyone" | "agent") => {
    if (lang === "hi" && newMode === "agent") return;
    const params = new URLSearchParams(searchParams.toString());
    if (newMode === "agent") {
      params.set("agent", "1");
    } else {
      params.delete("agent");
    }
    const query = params.toString() ? `?${params.toString()}` : "";
    router.replace(`${pathname}${query}`, { scroll: false });
  };

  const setLang = (newLang: "en" | "hi") => {
    if (newLang === lang) return;
    setFading(true);
    setTimeout(() => {
      setLangState(newLang);
      if (typeof document !== "undefined") {
        document.documentElement.lang = newLang;
      }
      if (newLang === "hi" && (agentParam === "1" || agentParam === "true")) {
        const params = new URLSearchParams(searchParams.toString());
        params.delete("agent");
        const query = params.toString() ? `?${params.toString()}` : "";
        router.replace(`${pathname}${query}`, { scroll: false });
      }
      setFading(false);
    }, 140);
  };

  return (
    <ViewModeContext.Provider value={{ mode, setMode, lang, setLang }}>
      <div
        className={`transition-opacity duration-200 ease-out ${
          fading ? "opacity-0" : "opacity-100"
        }`}
      >
        {children}
      </div>
    </ViewModeContext.Provider>
  );
}

export function useViewMode() {
  return useContext(ViewModeContext);
}
