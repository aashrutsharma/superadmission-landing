import AgentSwitch from "@/components/AgentSwitch";
import { CHANGELOG_MDX } from "@/lib/page-mdx";

export default function ChangelogPage() {
  return (
    <AgentSwitch markdown={CHANGELOG_MDX}>
      <div className="w-full min-h-[60vh]" />
    </AgentSwitch>
  );
}
