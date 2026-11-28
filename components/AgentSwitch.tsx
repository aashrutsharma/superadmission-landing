"use client";

import { useViewMode } from "@/lib/view-mode";
import AgentMarkdownView from "@/components/AgentMarkdownView";

export default function AgentSwitch({
  markdown,
  children,
}: {
  markdown: string;
  children: React.ReactNode;
}) {
  const { mode } = useViewMode();

  if (mode === "agent") {
    return <AgentMarkdownView content={markdown} />;
  }

  return <>{children}</>;
}
