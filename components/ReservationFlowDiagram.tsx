"use client";

import { useEffect, useRef } from "react";
import * as echarts from "echarts";

export default function ReservationFlowDiagram() {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const chart = echarts.init(chartRef.current);

    const option: echarts.EChartsOption = {
      backgroundColor: "transparent",
      tooltip: {
        trigger: "item",
        triggerOn: "mousemove",
        backgroundColor: "#ffffff",
        borderColor: "#e5e7eb",
        borderWidth: 1,
        padding: [8, 12],
        textStyle: {
          fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
          fontSize: 12,
          color: "#111827",
        },
        extraCssText: "box-shadow: 0 4px 14px rgba(0,0,0,0.07); border-radius: 4px;",
      },
      series: [
        {
          type: "sankey",
          left: 12,
          right: 112,
          top: 16,
          bottom: 16,
          nodeWidth: 10,
          nodeGap: 12,
          draggable: false,
          emphasis: {
            focus: "adjacency",
          },
          lineStyle: {
            color: "source",
            curveness: 0.45,
            opacity: 0.22,
          },
          label: {
            fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
            fontSize: 11,
            fontWeight: 500,
            color: "#374151",
          },
          data: [
            { name: "Sanctioned Intake (100%)", itemStyle: { color: "#1e293b" } },
            { name: "Supernumerary (+20%)", itemStyle: { color: "#9e790d" } },

            { name: "Open (40.5%)", itemStyle: { color: "#475569" } },
            { name: "OBC-NCL (27%)", itemStyle: { color: "#9e790d" } },
            { name: "SC (15%)", itemStyle: { color: "#b48a12" } },
            { name: "GEN-EWS (10%)", itemStyle: { color: "#64748b" } },
            { name: "ST (7.5%)", itemStyle: { color: "#c59d2a" } },

            { name: "All India Quota (50%)", itemStyle: { color: "#334155" } },
            { name: "Home State (50%)", itemStyle: { color: "#64748b" } },

            { name: "General Merit", itemStyle: { color: "#334155" } },
            { name: "PwD Sub-Quota (5%)", itemStyle: { color: "#9e790d" } },
            { name: "Female Supernumerary", itemStyle: { color: "#b48a12" } },
          ],
          links: [
            { source: "Sanctioned Intake (100%)", target: "Open (40.5%)", value: 40.5 },
            { source: "Sanctioned Intake (100%)", target: "OBC-NCL (27%)", value: 27 },
            { source: "Sanctioned Intake (100%)", target: "SC (15%)", value: 15 },
            { source: "Sanctioned Intake (100%)", target: "GEN-EWS (10%)", value: 10 },
            { source: "Sanctioned Intake (100%)", target: "ST (7.5%)", value: 7.5 },

            { source: "Open (40.5%)", target: "All India Quota (50%)", value: 20.25 },
            { source: "Open (40.5%)", target: "Home State (50%)", value: 20.25 },
            { source: "OBC-NCL (27%)", target: "All India Quota (50%)", value: 13.5 },
            { source: "OBC-NCL (27%)", target: "Home State (50%)", value: 13.5 },
            { source: "SC (15%)", target: "All India Quota (50%)", value: 7.5 },
            { source: "SC (15%)", target: "Home State (50%)", value: 7.5 },
            { source: "GEN-EWS (10%)", target: "All India Quota (50%)", value: 5 },
            { source: "GEN-EWS (10%)", target: "Home State (50%)", value: 5 },
            { source: "ST (7.5%)", target: "All India Quota (50%)", value: 3.75 },
            { source: "ST (7.5%)", target: "Home State (50%)", value: 3.75 },

            { source: "All India Quota (50%)", target: "General Merit", value: 47.5 },
            { source: "All India Quota (50%)", target: "PwD Sub-Quota (5%)", value: 2.5 },
            { source: "Home State (50%)", target: "General Merit", value: 47.5 },
            { source: "Home State (50%)", target: "PwD Sub-Quota (5%)", value: 2.5 },

            { source: "Supernumerary (+20%)", target: "Female Supernumerary", value: 20 },
          ],
        },
      ],
    };

    chart.setOption(option);
    const onResize = () => chart.resize();
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      chart.dispose();
    };
  }, []);

  return (
    <div className="w-full border border-gray-200/90 rounded-[4px] p-4 sm:p-5 bg-white shadow-2xs">
      <div className="mb-3 pb-2.5 border-b border-gray-100">
        <h4 className="text-[13.5px] font-medium text-gray-950 tracking-tight">
          Seat Allocation &amp; Reservation Matrix
        </h4>
        <p className="text-[11.5px] text-gray-500 font-normal mt-0.5">
          Proportional flow across vertical categories, domicile pools, and horizontal sub-quotas
        </p>
      </div>
      <div ref={chartRef} className="w-full h-[320px]" />
    </div>
  );
}
