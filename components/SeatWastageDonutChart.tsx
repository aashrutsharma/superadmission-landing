"use client";

import { useEffect, useRef, useState } from "react";
import * as echarts from "echarts";

interface StreamData {
  id: string;
  title: string;
  authority: string;
  applicants: {
    total: string;
    allotted: string;
    unallocated: string;
    allottedPct: number;
    unallocatedPct: number;
  };
  seats: {
    total: string;
    filled: string;
    vacant: string;
    filledPct: number;
    vacantPct: number;
    visualVacantPct?: number;
  };
  defaultSummary: string;
  centerLabel: string;
  centerSub: string;
}

const STREAMS: StreamData[] = [
  {
    id: "engineering",
    title: "Engineering",
    authority: "AICTE & State CETs",
    applicants: {
      total: "15.38 lakh JEE Main appeared (+ State CETs)",
      allotted: "~10–11 lakh allotted",
      unallocated: "~4–5+ lakh without a seat",
      allottedPct: 68.3,
      unallocatedPct: 31.7,
    },
    seats: {
      total: "~14.5 lakh total intake",
      filled: "~72% filled",
      vacant: "3–5 lakh (~28%) left empty",
      filledPct: 72,
      vacantPct: 28,
    },
    defaultSummary: "3–5 lakh seats left empty while ~4–5+ lakh applicants finished without a seat.",
    centerLabel: "28%",
    centerSub: "vacant",
  },
  {
    id: "mbbs",
    title: "MBBS",
    authority: "MCC NEET-UG 2026",
    applicants: {
      total: "11.21 lakh qualified (of 20 lakh appeared)",
      allotted: "~1.15 lakh allotted",
      unallocated: "~10.06 lakh without a seat",
      allottedPct: 10.3,
      unallocatedPct: 89.7,
    },
    seats: {
      total: "~1.15+ lakh total intake",
      filled: ">99% filled",
      vacant: "411 seats left empty after stray round",
      filledPct: 99.64,
      vacantPct: 0.36,
      visualVacantPct: 6,
    },
    defaultSummary: "411 MBBS seats remained empty while over 10 lakh qualified aspirants went unallocated.",
    centerLabel: "411",
    centerSub: "empty",
  },
  {
    id: "cuet",
    title: "Central Universities",
    authority: "DU CSAS / CUET-UG",
    applicants: {
      total: "2.06 lakh preferences submitted (of 2.73L)",
      allotted: "~66,000 allotted",
      unallocated: "~1.40 lakh without a seat",
      allottedPct: 32,
      unallocatedPct: 68,
    },
    seats: {
      total: "~70,000 UG intake at DU",
      filled: "~94% filled",
      vacant: "3,000–5,000 (~6%) left empty",
      filledPct: 94,
      vacantPct: 6,
      visualVacantPct: 9,
    },
    defaultSummary: "3,000–5,000 seats stayed vacant across DU colleges despite 1.4 lakh unallocated applicants.",
    centerLabel: "~6%",
    centerSub: "vacant",
  },
];

function StreamDonutCard({ stream }: { stream: StreamData }) {
  const chartRef = useRef<HTMLDivElement>(null);
  const [hoverInfo, setHoverInfo] = useState<{ label: string; text: string } | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const chart = echarts.init(chartRef.current);

    const vacantVisual = stream.seats.visualVacantPct ?? stream.seats.vacantPct;
    const filledVisual = 100 - vacantVisual;

    const detailByName: Record<string, string> = {
      "Filled seats": `${stream.seats.filled} of ${stream.seats.total}.`,
      "Empty seats": `${stream.seats.vacant} went unfilled.`,
      "Allotted applicants": `${stream.applicants.allotted} (${Math.round(stream.applicants.allottedPct)}%) of ${stream.applicants.total}.`,
      "Unallocated applicants": `${stream.applicants.unallocated} (${Math.round(stream.applicants.unallocatedPct)}%).`,
    };

    const option: echarts.EChartsOption = {
      backgroundColor: "transparent",
      animationDuration: 600,
      tooltip: {
        trigger: "item",
        backgroundColor: "#ffffff",
        borderColor: "#e5e7eb",
        borderWidth: 1,
        padding: [6, 10],
        textStyle: {
          fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
          fontSize: 11.5,
          color: "#111827",
        },
        extraCssText: "box-shadow: 0 4px 12px rgba(0,0,0,0.07); border-radius: 4px;",
        formatter: (params: unknown) => {
          const p = params as { name?: string };
          const name = p.name ?? "";
          const detail = detailByName[name] ?? "";
          return `<div style="font-family:'Inter',sans-serif;">
            <div style="font-weight:600;color:#111827;margin-bottom:2px;">${name}</div>
            <div style="font-size:11px;color:#4b5563;max-width:200px;white-space:normal;">${detail}</div>
          </div>`;
        },
      },
      series: [
        {
          name: "Seats",
          type: "pie",
          radius: ["54%", "68%"],
          center: ["50%", "50%"],
          label: { show: false },
          itemStyle: { borderColor: "#ffffff", borderWidth: 1.5 },
          data: [
            {
              value: filledVisual,
              name: "Filled seats",
              itemStyle: { color: "#e2e8f0" },
            },
            {
              value: vacantVisual,
              name: "Empty seats",
              itemStyle: { color: "#9e790d" },
            },
          ],
        },
        {
          name: "Applicants",
          type: "pie",
          radius: ["73%", "87%"],
          center: ["50%", "50%"],
          label: { show: false },
          itemStyle: { borderColor: "#ffffff", borderWidth: 1.5 },
          data: [
            {
              value: stream.applicants.allottedPct,
              name: "Allotted applicants",
              itemStyle: { color: "#cbd5e1" },
            },
            {
              value: stream.applicants.unallocatedPct,
              name: "Unallocated applicants",
              itemStyle: { color: "#be123c" },
            },
          ],
        },
      ],
    };

    chart.setOption(option);

    chart.on("mouseover", (params: { name?: string }) => {
      if (params.name && detailByName[params.name]) {
        setHoverInfo({ label: params.name, text: detailByName[params.name] });
      }
    });
    chart.on("mouseout", () => setHoverInfo(null));

    const onResize = () => chart.resize();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      chart.dispose();
    };
  }, [stream]);

  return (
    <div className="border border-gray-200/90 rounded-[4px] p-4.5 bg-white flex flex-col justify-between shadow-2xs">
      <div className="flex items-baseline justify-between gap-2 mb-1">
        <h4 className="text-[14px] font-medium text-gray-950 tracking-tight">
          {stream.title}
        </h4>
        <span className="text-[11px] text-gray-400 font-normal text-right">
          {stream.authority}
        </span>
      </div>

      <div className="relative flex flex-col items-center justify-center my-2">
        <div className="relative w-[176px] h-[176px]">
          <div ref={chartRef} className="w-full h-full" />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[15px] font-semibold text-gray-900 tabular-nums leading-tight">
              {stream.centerLabel}
            </span>
            <span className="text-[10.5px] font-normal text-gray-500">
              {stream.centerSub}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4 text-[10.5px] mt-1 text-gray-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#be123c]" />
            <span>Unallocated</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#9e790d]" />
            <span>Empty seats</span>
          </span>
        </div>
      </div>

      <div className="mt-2 pt-2.5 border-t border-gray-100 min-h-[52px] flex items-center">
        {hoverInfo ? (
          <p className="text-[11.5px] text-gray-700 leading-relaxed font-normal">
            <span className="font-medium text-gray-950">{hoverInfo.label}:</span>{" "}
            {hoverInfo.text}
          </p>
        ) : (
          <p className="text-[11.5px] text-gray-500 leading-relaxed font-normal">
            {stream.defaultSummary}
          </p>
        )}
      </div>
    </div>
  );
}

export default function SeatWastageDonutChart() {
  return (
    <div className="w-full my-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {STREAMS.map((stream) => (
          <StreamDonutCard key={stream.id} stream={stream} />
        ))}
      </div>
    </div>
  );
}
