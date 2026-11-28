"use client";

import { useEffect, useRef } from "react";
import * as echarts from "echarts";

interface RepoItem {
  name: string;
  count: number;
  share: number;
  color: string;
  description: string;
}

const DATA: RepoItem[] = [
  {
    name: "Affiliated colleges",
    count: 52509,
    share: 71.9,
    color: "#1e293b",
    description: "Colleges affiliated with state and central universities.",
  },
  {
    name: "Standalone institutions",
    count: 16671,
    share: 22.8,
    color: "#64748b",
    description: "Polytechnics, teacher training, paramedical, and autonomous institutes.",
  },
  {
    name: "Constituent colleges",
    count: 2467,
    share: 3.4,
    color: "#94a3b8",
    description: "Colleges maintained directly by university systems.",
  },
  {
    name: "Universities",
    count: 1362,
    share: 1.9,
    color: "#9e790d",
    description: "Central, State, Private, Deemed, and Institutes of National Importance.",
  },
];

const TOTAL = 73009;

export default function RepositoryBreakdownChart() {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const chart = echarts.init(chartRef.current);

    const reversed = [...DATA].reverse();

    const option: echarts.EChartsOption = {
      backgroundColor: "transparent",
      animationDuration: 650,
      grid: { top: 10, right: 92, bottom: 18, left: 6, containLabel: true },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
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
        formatter: (params: unknown) => {
          if (!Array.isArray(params) || params.length === 0) return "";
          const p = params[0] as { dataIndex?: number };
          const item = reversed[p.dataIndex ?? 0];
          if (!item) return "";
          return `
            <div style="min-width:190px;font-family:'Inter',sans-serif;">
              <div style="font-size:12px;font-weight:600;color:#111827;margin-bottom:2px;">${item.name}</div>
              <div style="font-size:11px;color:#6b7280;margin-bottom:6px;white-space:normal;">${item.description}</div>
              <div style="display:flex;justify-content:space-between;font-size:11.5px;border-top:1px solid #f3f4f6;padding-top:4px;">
                <span style="color:#4b5563;">Count</span>
                <span style="font-weight:600;font-variant-numeric:tabular-nums;color:#111827;">${item.count.toLocaleString()} (${item.share}%)</span>
              </div>
            </div>
          `;
        },
      },
      xAxis: {
        type: "value",
        min: 0,
        max: 60000,
        interval: 20000,
        splitLine: { lineStyle: { color: "#f3f4f6", type: "dashed" } },
        axisLabel: {
          color: "#9ca3af",
          fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
          fontSize: 10.5,
          formatter: (val: number) => (val === 0 ? "0" : `${val / 1000}k`),
        },
      },
      yAxis: {
        type: "category",
        data: reversed.map((d) => d.name),
        axisLine: { lineStyle: { color: "#e5e7eb" } },
        axisTick: { show: false },
        axisLabel: {
          color: "#374151",
          fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
          fontSize: 11.5,
          fontWeight: 500,
        },
      },
      series: [
        {
          type: "bar",
          barWidth: 18,
          data: reversed.map((d) => ({
            value: d.count,
            itemStyle: { color: d.color, borderRadius: [0, 2, 2, 0] },
          })),
          label: {
            show: true,
            position: "right",
            distance: 8,
            formatter: (params: { dataIndex?: number }) => {
              const item = reversed[params.dataIndex ?? 0];
              return item ? `${item.count.toLocaleString()} (${item.share}%)` : "";
            },
            color: "#374151",
            fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
            fontSize: 11,
            fontWeight: 500,
          },
        },
      ],
    };

    chart.setOption(option);
    const onResize = () => chart.resize();
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(chartRef.current);
    return () => {
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      chart.dispose();
    };
  }, []);

  return (
    <div className="border border-gray-200/90 rounded-[4px] p-4 sm:p-5 bg-white shadow-2xs mb-8">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4 pb-3 border-b border-gray-100">
        <div>
          <div className="flex items-baseline gap-2.5">
            <span className="text-2xl font-medium text-gray-950 tracking-tight tabular-nums">
              {TOTAL.toLocaleString()}
            </span>
            <span className="text-[13px] font-medium text-gray-800">
              Total Higher Education Institutions
            </span>
          </div>
          <p className="text-[11.5px] text-gray-500 font-normal mt-0.5">
            National institutional index structured across 80+ verifiable data fields
          </p>
        </div>
      </div>

      <div ref={chartRef} className="w-full h-[210px]" />
    </div>
  );
}
