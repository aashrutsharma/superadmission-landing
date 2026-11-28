"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  UserCheck,
  Award,
  ListOrdered,
  LayoutGrid,
  ClipboardList,
  ShieldCheck,
  Cpu,
  Armchair,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

type NodeId =
  | "student-profile"
  | "exam-rank"
  | "college-prefs"
  | "available-seats"
  | "eligibility-rules"
  | "merit-rules"
  | "eligibility-check"
  | "merit-matching"
  | "seat-allotment"
  | "allotment-status";

interface ComputedEdge {
  id: string;
  d: string;
  stage: 1 | 2 | 3 | 4;
  hasArrow?: boolean;
}

const LINE_BASE = "#d4d4d8";
const LINE_PULSE = "#52525b";

/** Straight orthogonal path: vertical -> horizontal -> vertical with crisp 6px corners */
function orthoVHV(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  midY: number,
  r = 6
): string {
  if (Math.abs(x2 - x1) < 1) return `M ${x1} ${y1} L ${x2} ${y2}`;
  const sx = x2 >= x1 ? 1 : -1;
  const sy1 = midY >= y1 ? 1 : -1;
  const sy2 = y2 >= midY ? 1 : -1;
  const rr = Math.min(r, Math.abs(x2 - x1) / 2, Math.abs(midY - y1) / 2, Math.abs(y2 - midY) / 2);

  return [
    `M ${x1} ${y1}`,
    `L ${x1} ${midY - sy1 * rr}`,
    `Q ${x1} ${midY}, ${x1 + sx * rr} ${midY}`,
    `L ${x2 - sx * rr} ${midY}`,
    `Q ${x2} ${midY}, ${x2} ${midY + sy2 * rr}`,
    `L ${x2} ${y2}`,
  ].join(" ");
}

function AnimatedIcon({
  icon: Icon,
  delay = "0s",
}: {
  icon: LucideIcon;
  delay?: string;
}) {
  return (
    <div className="w-5 h-5 shrink-0 flex items-center justify-center">
      <Icon
        className="w-5 h-5 text-zinc-500"
        strokeWidth={1.5}
        style={{
          animation: "iconGentlePulse 3.6s ease-in-out infinite",
          animationDelay: delay,
        }}
      />
    </div>
  );
}

interface FlowItemProps {
  id: NodeId;
  label: string;
  stageGlow: 1 | 2 | 3 | 4;
  setRef: (id: NodeId) => (el: HTMLDivElement | null) => void;
  children: React.ReactNode;
}

function FlowItem({ id, label, stageGlow, setRef, children }: FlowItemProps) {
  return (
    <div
      ref={setRef(id)}
      className="relative z-10 w-full min-h-[40px] px-2 py-1 flex items-center gap-2.5"
      style={{ animation: `nodeStageGlow${stageGlow} 10s ease-in-out infinite` }}
    >
      {children}
      <span className="text-[12.5px] font-medium text-zinc-700 leading-[1.28] tracking-[-0.01em]">
        {label}
      </span>
    </div>
  );
}

export default function SeatAllocationFlow() {
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Partial<Record<NodeId, HTMLDivElement | null>>>({});
  const [edges, setEdges] = useState<ComputedEdge[]>([]);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  const setNodeRef = (id: NodeId) => (el: HTMLDivElement | null) => {
    nodeRefs.current[id] = el;
  };

  useLayoutEffect(() => {
    const compute = () => {
      const root = canvasRef.current;
      if (!root) return;
      const rr = root.getBoundingClientRect();
      setCanvasSize({ width: rr.width, height: rr.height });

      const box = (id: NodeId) => {
        const el = nodeRefs.current[id];
        if (!el) return null;
        const b = el.getBoundingClientRect();
        return {
          left: b.left - rr.left,
          right: b.right - rr.left,
          top: b.top - rr.top,
          bottom: b.bottom - rr.top,
          cx: b.left - rr.left + b.width / 2,
          cy: b.top - rr.top + b.height / 2,
        };
      };

      const sp = box("student-profile");
      const ex = box("exam-rank");
      const cp = box("college-prefs");
      const av = box("available-seats");
      const er = box("eligibility-rules");
      const mr = box("merit-rules");
      const ec = box("eligibility-check");
      const mm = box("merit-matching");
      const sa = box("seat-allotment");
      const as = box("allotment-status");

      if (!sp || !ex || !cp || !av || !er || !mr || !ec || !mm || !sa || !as) return;

      const mid12 = (ex.bottom + er.top) / 2;
      const mid23 = (er.bottom + ec.top) / 2;
      const mid34 = (mm.bottom + sa.top) / 2;

      const next: ComputedEdge[] = [
        // Step 1 → Step 2
        { id: "s1-sp", d: orthoVHV(sp.cx, sp.bottom, er.cx, er.top - 4, mid12), stage: 1 },
        { id: "s1-ex", d: `M ${ex.cx} ${ex.bottom} L ${er.cx} ${er.top - 4}`, stage: 1, hasArrow: true },
        { id: "s1-cp", d: orthoVHV(cp.cx, cp.bottom, er.cx, er.top - 4, mid12), stage: 1 },

        // Step 2 → Step 3
        { id: "s2-av", d: orthoVHV(av.cx, av.bottom, ec.cx, ec.top - 4, mid23), stage: 2 },
        { id: "s2-er", d: orthoVHV(er.cx, er.bottom, ec.cx, ec.top - 4, mid23), stage: 2, hasArrow: true },
        { id: "s2-mr", d: orthoVHV(mr.cx, mr.bottom, ec.cx, ec.top - 4, mid23), stage: 2 },

        // Step 3 internal: full edge-to-edge line
        { id: "s3-ec-mm", d: `M ${ec.right} ${ec.cy} L ${mm.left - 4} ${mm.cy}`, stage: 3, hasArrow: true },

        // Step 3 → Step 4: Both Step 3 nodes join cleanly into Seat Allotment
        { id: "s3-ec-sa", d: orthoVHV(ec.cx, ec.bottom, sa.cx, sa.top - 4, mid34), stage: 3 },
        { id: "s3-mm-sa", d: orthoVHV(mm.cx, mm.bottom, sa.cx, sa.top - 4, mid34), stage: 3, hasArrow: true },

        // Step 4 internal: full edge-to-edge line
        { id: "s4-sa-as", d: `M ${sa.right} ${sa.cy} L ${as.left - 4} ${as.cy}`, stage: 4, hasArrow: true },
      ];

      setEdges(next);
    };

    compute();
    const ro = new ResizeObserver(compute);
    if (canvasRef.current) ro.observe(canvasRef.current);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="w-full">
      <div className="w-full overflow-x-auto bg-white">
        <div ref={canvasRef} className="relative min-w-[560px] py-2">
          {canvasSize.width > 0 && (
            <svg
              className="absolute inset-0 pointer-events-none"
              width={canvasSize.width}
              height={canvasSize.height}
              viewBox={`0 0 ${canvasSize.width} ${canvasSize.height}`}
              fill="none"
            >
              <defs>
                <marker
                  id="solid-arrow"
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto"
                >
                  <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill={LINE_PULSE} fillOpacity="0.85" />
                </marker>
              </defs>

              {edges.map((edge) => (
                <path
                  key={`track-${edge.id}`}
                  d={edge.d}
                  stroke={LINE_BASE}
                  strokeWidth={1.25}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  markerEnd={edge.hasArrow ? "url(#solid-arrow)" : undefined}
                />
              ))}

              {edges.map((edge) => (
                <path
                  key={`pulse-${edge.id}`}
                  d={edge.d}
                  pathLength={100}
                  stroke={LINE_PULSE}
                  strokeWidth={1.65}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="24 105"
                  style={{
                    animation: `flowStage${edge.stage} 10s cubic-bezier(0.4, 0, 0.2, 1) infinite`,
                  }}
                />
              ))}
            </svg>
          )}

          {/* Step 1: Student Inputs */}
          <div className="relative z-10 grid grid-cols-3 gap-x-4">
            <FlowItem id="student-profile" label="Student Profile and Documents" stageGlow={1} setRef={setNodeRef}>
              <AnimatedIcon icon={UserCheck} delay="0s" />
            </FlowItem>

            <FlowItem id="exam-rank" label="Examination Details and Rank" stageGlow={1} setRef={setNodeRef}>
              <AnimatedIcon icon={Award} delay="0.2s" />
            </FlowItem>

            <FlowItem id="college-prefs" label="College and Course Preference/Choice list" stageGlow={1} setRef={setNodeRef}>
              <AnimatedIcon icon={ListOrdered} delay="0.4s" />
            </FlowItem>
          </div>

          {/* Step 2: Verified Matrix & Rules */}
          <div className="relative z-10 grid grid-cols-3 gap-x-4 mt-7">
            <FlowItem id="available-seats" label="Available Seats" stageGlow={2} setRef={setNodeRef}>
              <AnimatedIcon icon={LayoutGrid} delay="0.6s" />
            </FlowItem>

            <FlowItem id="eligibility-rules" label="Eligibility and Reservation Rules" stageGlow={2} setRef={setNodeRef}>
              <div className="w-5 h-5 shrink-0 flex items-center justify-center">
                <Image
                  src="/images/Emblem_of_India.svg"
                  alt="Emblem of India"
                  width={20}
                  height={20}
                  className="w-5 h-5 object-contain"
                  style={{
                    animation: "iconGentlePulse 3.6s ease-in-out infinite",
                    animationDelay: "0.8s",
                  }}
                />
              </div>
            </FlowItem>

            <FlowItem id="merit-rules" label="Merit List and Counselling Rules" stageGlow={2} setRef={setNodeRef}>
              <AnimatedIcon icon={ClipboardList} delay="1.0s" />
            </FlowItem>
          </div>

          {/* Step 3: Verification → Matching */}
          <div className="relative z-10 grid grid-cols-2 gap-x-12 mt-7 max-w-[540px] mx-auto">
            <FlowItem id="eligibility-check" label="Eligibility Verification" stageGlow={3} setRef={setNodeRef}>
              <AnimatedIcon icon={ShieldCheck} delay="1.2s" />
            </FlowItem>

            <FlowItem id="merit-matching" label="Merit and Preference Matching" stageGlow={3} setRef={setNodeRef}>
              <AnimatedIcon icon={Cpu} delay="1.4s" />
            </FlowItem>
          </div>

          {/* Step 4: Seat Allotment → Allotment Details and Status */}
          <div className="relative z-10 grid grid-cols-2 gap-x-12 mt-7 max-w-[540px] mx-auto">
            <FlowItem id="seat-allotment" label="Seat Allotment" stageGlow={4} setRef={setNodeRef}>
              <AnimatedIcon icon={Armchair} delay="1.6s" />
            </FlowItem>

            <FlowItem id="allotment-status" label="Allotment Details and Status" stageGlow={4} setRef={setNodeRef}>
              <AnimatedIcon icon={CheckCircle2} delay="1.8s" />
            </FlowItem>
          </div>
        </div>
      </div>

      <p className="text-[12px] text-gray-500 leading-relaxed font-normal mt-3">
        <strong className="font-semibold text-gray-700">Figure 1.</strong>{" "}
        Student credentials, examination ranks and submitted preferences are processed against
        verified seat matrices, eligibility criteria and applicable reservation rules to determine
        seat allocations across supported counselling processes.
      </p>
    </div>
  );
}
