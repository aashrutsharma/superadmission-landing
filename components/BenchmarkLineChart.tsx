"use client";

import React, { useState } from "react";
import {
  RiCheckboxCircleFill,
  RiUserAddLine,
  RiFileCheckLine,
  RiLock2Line,
  RiShuffleLine,
  RiRefreshLine,
  RiBankCardLine,
  RiRadarLine,
  RiVerifiedBadgeLine,
} from "react-icons/ri";
import type { IconType } from "react-icons";
import SuperadmissionWordmark from "@/components/SuperadmissionWordmark";

interface StageItem {
  id: string;
  name: string;
  otherHrs: number;
  superHrs: number;
  icon: IconType;
}

const STAGES: StageItem[] = [
  { id: "reg", name: "Registration", otherHrs: 24.0, superHrs: 3.5, icon: RiUserAddLine },
  { id: "verif", name: "Documents Verification", otherHrs: 72.0, superHrs: 1.2, icon: RiFileCheckLine },
  { id: "lock", name: "Choice Locking", otherHrs: 14.0, superHrs: 2.0, icon: RiLock2Line },
  { id: "r1", name: "Round 1", otherHrs: 48.0, superHrs: 6.0, icon: RiShuffleLine },
  { id: "r2", name: "Round 2", otherHrs: 36.0, superHrs: 6.0, icon: RiRefreshLine },
  { id: "accept", name: "Seat Acceptance", otherHrs: 24.0, superHrs: 1.5, icon: RiBankCardLine },
  { id: "spot", name: "Spot Round", otherHrs: 18.0, superHrs: 4.0, icon: RiRadarLine },
  { id: "final", name: "Final Allotment", otherHrs: 58.0, superHrs: 4.0, icon: RiVerifiedBadgeLine },
];

const MAX_HRS = 72;
const AVG_OTHER = STAGES.reduce((s, d) => s + d.otherHrs, 0) / STAGES.length; // 36.8 hrs
const AVG_SUPER = STAGES.reduce((s, d) => s + d.superHrs, 0) / STAGES.length; // 3.5 hrs

// 32 Tracker blocks (4 checkpoints per stage across 8 stages)
const TRACKER_BLOCKS = STAGES.flatMap((stage, stageIdx) =>
  Array.from({ length: 4 }, (_, subIdx) => ({
    key: `${stage.id}-${subIdx}`,
    stageIdx,
    stage,
    isBuffer: (stage.id === "r1" && subIdx === 2) || (stage.id === "spot" && subIdx === 1),
  }))
);

function formatMultiplier(other: number, sup: number): string {
  const ratio = other / sup;
  return ratio >= 10 ? `${Math.round(ratio)}×` : `${ratio.toFixed(1)}×`;
}

function getSeverityGradient(other: number, sup: number): string {
  const ratio = other / sup;
  if (ratio >= 20) {
    // Critical bottleneck eliminated (e.g. 60×)
    return "bg-gradient-to-r from-red-600 to-rose-500 text-white";
  }
  if (ratio >= 10) {
    // High impact (e.g. 16×, 15×)
    return "bg-gradient-to-r from-orange-500 to-amber-500 text-white";
  }
  if (ratio >= 6.5) {
    // Significant speedup (e.g. 8.0×, 7.0×, 6.9×)
    return "bg-gradient-to-r from-amber-500 to-yellow-500 text-amber-950";
  }
  // Steady speedup (e.g. 6.0×, 4.5×)
  return "bg-gradient-to-r from-emerald-600 to-teal-500 text-white";
}

export default function BenchmarkLineChart() {
  const [hoveredStageIdx, setHoveredStageIdx] = useState<number | null>(null);
  const [hoveredBlockKey, setHoveredBlockKey] = useState<string | null>(null);

  const activeStage = hoveredStageIdx !== null ? STAGES[hoveredStageIdx] : null;

  return (
    <div className="w-full select-none flex flex-col gap-5">
      {/* Top KPI Summary Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="flex items-baseline gap-2.5">
          <span className="text-3xl font-medium tracking-tight text-gray-900">
            {AVG_SUPER.toFixed(1)} hrs
          </span>
          <span className="text-[12px] text-gray-500 font-normal">
            avg per stage · vs {AVG_OTHER.toFixed(1)} hrs on other portals
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[11.5px] font-normal text-gray-500">
          <span className="w-2.5 h-1.5 rounded-full bg-slate-300" />
          <span>Other portals</span>
        </div>
      </div>

      {/* Linked Tremor-style Tracker */}
      <div
        className="rounded-[4px] border border-gray-200/80 bg-gray-50/40 px-4 py-3.5"
        onMouseLeave={() => {
          setHoveredStageIdx(null);
          setHoveredBlockKey(null);
        }}
      >
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <RiCheckboxCircleFill className="w-4 h-4 text-[#9e790d] shrink-0" />
            <SuperadmissionWordmark className="h-[15px] w-auto text-[#9e790d]" />
          </div>
          <span className="text-[12px] font-normal text-gray-500">
            {activeStage
              ? `${activeStage.name} · ${activeStage.superHrs.toFixed(1)} hrs (${formatMultiplier(activeStage.otherHrs, activeStage.superHrs)} faster)`
              : "99.8% on-time SLA"}
          </span>
        </div>

        <div
          className="grid gap-[3px] h-7"
          style={{ gridTemplateColumns: "repeat(32, minmax(0, 1fr))" }}
        >
          {TRACKER_BLOCKS.map((block) => {
            const isStageActive = hoveredStageIdx === block.stageIdx;
            const isDimmed = hoveredStageIdx !== null && !isStageActive;
            const isExactBlock = hoveredBlockKey === block.key;

            return (
              <div
                key={block.key}
                onMouseEnter={() => {
                  setHoveredStageIdx(block.stageIdx);
                  setHoveredBlockKey(block.key);
                }}
                className={`h-full rounded-[2px] transition-all duration-150 ${
                  block.isBuffer
                    ? isStageActive
                      ? "bg-amber-400"
                      : "bg-gray-200"
                    : isStageActive
                    ? "bg-[#9e790d]"
                    : "bg-[#9e790d]/75"
                } ${isDimmed ? "opacity-30" : "opacity-100"} ${
                  isExactBlock ? "scale-y-110" : ""
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Single Segmented BarList */}
      <div
        className="flex flex-col divide-y divide-gray-100"
        onMouseLeave={() => setHoveredStageIdx(null)}
      >
        {STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const totalPct = Math.min(100, (stage.otherHrs / MAX_HRS) * 100);
          const superSharePct = Math.max(4, (stage.superHrs / stage.otherHrs) * 100);
          const isHovered = hoveredStageIdx === idx;
          const isDimmed = hoveredStageIdx !== null && !isHovered;

          return (
            <div
              key={stage.id}
              onMouseEnter={() => setHoveredStageIdx(idx)}
              className={`grid grid-cols-[155px_1fr_132px] sm:grid-cols-[178px_1fr_148px] items-center gap-3 py-2.5 px-2 -mx-2 rounded-[4px] transition-all duration-150 ${
                isHovered ? "bg-gray-50/80" : ""
              } ${isDimmed ? "opacity-45" : "opacity-100"}`}
            >
              {/* Left: Remix Icon + Stage Name */}
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 transition-colors ${
                    isHovered ? "text-[#9e790d]" : "text-gray-400"
                  }`}
                />
                <span className="text-[13px] font-normal text-gray-800 truncate">
                  {stage.name}
                </span>
              </div>

              {/* Middle: Single Unified Proportional Bar (Gold = Superadmission, Slate = Legacy Overhead) */}
              <div className="w-full flex items-center">
                <div
                  className={`h-[8px] rounded-[1.5px] flex overflow-hidden transition-all duration-200 ${
                    isHovered ? "bg-slate-300/90" : "bg-slate-200/80"
                  }`}
                  style={{ width: `${totalPct}%` }}
                >
                  <div
                    className={`h-full rounded-l-[1.5px] shrink-0 transition-colors duration-200 ${
                      isHovered ? "bg-[#9e790d]" : "bg-[#9e790d]/85"
                    }`}
                    style={{ width: `${superSharePct}%`, minWidth: "5px" }}
                  />
                </div>
              </div>

              {/* Right: Uniform Typography + White Primary-Bold Multiplier Box */}
              <div className="flex items-center justify-end gap-2 shrink-0">
                <div className="text-right leading-tight">
                  <span className="text-[12.5px] font-medium text-[#9e790d]">
                    {stage.superHrs.toFixed(1)} hrs
                  </span>
                  <span className="text-[11.5px] font-normal text-gray-400 ml-1">
                    vs {stage.otherHrs.toFixed(0)}h
                  </span>
                </div>
                <span
                  className={`text-[10.5px] font-semibold px-1.5 py-0.5 rounded-[3px] min-w-[36px] text-center shadow-2xs ${getSeverityGradient(
                    stage.otherHrs,
                    stage.superHrs
                  )}`}
                >
                  {formatMultiplier(stage.otherHrs, stage.superHrs)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
