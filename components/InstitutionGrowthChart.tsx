"use client";

import { useEffect, useRef } from "react";
import * as echarts from "echarts";

const DATA = [
  { year: "2014–15", colleges: 38498, standalone: 12276, universities: 760, total: 51534 },
  { year: "2018–19", colleges: 39931, standalone: 10725, universities: 993, total: 51649 },
  { year: "2022–23*", colleges: 46624, standalone: 12543, universities: 1213, total: 60380 },
  { year: "2023–24", colleges: 48246, standalone: 15221, universities: 1289, total: 64756 },
];

export default function InstitutionGrowthChart() {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const chart = echarts.init(chartRef.current);

    const option: echarts.EChartsOption = {
      backgroundColor: "transparent",
      animationDuration: 650,
      grid: { top: 28, right: 20, bottom: 28, left: 46, containLabel: false },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        backgroundColor: "#ffffff",
        borderColor: "#e5e7eb",
        borderWidth: 1,
        padding: [10, 12],
        textStyle: {
          fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
          fontSize: 12,
          color: "#111827",
        },
        extraCssText: "box-shadow: 0 4px 14px rgba(0,0,0,0.07); border-radius: 4px;",
        formatter: (params: unknown) => {
          if (!Array.isArray(params) || params.length === 0) return "";
          const p = params[0] as { dataIndex?: number };
          const d = DATA[p.dataIndex ?? 0];
          if (!d) return "";
          return `
            <div style="min-width:170px;font-family:'Inter',sans-serif;">
              <div style="font-size:11px;color:#6b7280;margin-bottom:6px;font-weight:500;">${d.year}</div>
              <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:3px;">
                <span style="color:#4b5563;">Universities</span>
                <span style="font-weight:600;font-variant-numeric:tabular-nums;color:#9e790d;">${d.universities.toLocaleString()}</span>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:3px;">
                <span style="color:#4b5563;">Standalone</span>
                <span style="font-weight:600;font-variant-numeric:tabular-nums;color:#475569;">${d.standalone.toLocaleString()}</span>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:6px;">
                <span style="color:#4b5563;">Colleges</span>
                <span style="font-weight:600;font-variant-numeric:tabular-nums;color:#1e293b;">${d.colleges.toLocaleString()}</span>
              </div>
              <div style="border-top:1px solid #f3f4f6;padding-top:5px;display:flex;justify-content:space-between;font-size:11.5px;font-weight:600;">
                <span style="color:#111827;">Total</span>
                <span style="font-variant-numeric:tabular-nums;color:#111827;">${d.total.toLocaleString()}</span>
              </div>
            </div>
          `;
        },
      },
      xAxis: {
        type: "category",
        data: DATA.map((d) => d.year),
        axisLine: { lineStyle: { color: "#e5e7eb" } },
        axisTick: { show: false },
        axisLabel: {
          color: "#6b7280",
          fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
          fontSize: 11,
          margin: 10,
        },
      },
      yAxis: {
        type: "value",
        min: 0,
        max: 75000,
        interval: 25000,
        splitLine: { lineStyle: { color: "#f3f4f6", type: "dashed" } },
        axisLabel: {
          color: "#9ca3af",
          fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
          fontSize: 10.5,
          formatter: (val: number) => (val === 0 ? "0" : `${val / 1000}k`),
        },
      },
      series: [
        {
          name: "Colleges",
          type: "bar",
          stack: "total",
          barWidth: 42,
          data: DATA.map((d) => d.colleges),
          itemStyle: { color: "#1e293b" },
        },
        {
          name: "Standalone",
          type: "bar",
          stack: "total",
          barWidth: 42,
          data: DATA.map((d) => d.standalone),
          itemStyle: { color: "#64748b" },
        },
        {
          name: "Universities",
          type: "bar",
          stack: "total",
          barWidth: 42,
          data: DATA.map((d) => d.universities),
          itemStyle: { color: "#9e790d", borderRadius: [2, 2, 0, 0] },
          label: {
            show: true,
            position: "top",
            distance: 6,
            formatter: (params: { dataIndex?: number }) => {
              const d = DATA[params.dataIndex ?? 0];
              return d ? d.total.toLocaleString() : "";
            },
            color: "#111827",
            fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
            fontSize: 11,
            fontWeight: 600,
          },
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
    <div className="border border-gray-200/90 rounded-[4px] p-4 sm:p-5 bg-white shadow-2xs my-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-gray-100">
        <div>
          <h4 className="text-[13.5px] font-medium text-gray-950 tracking-tight">
            Registered Higher Education Institutions (HEIs)
          </h4>
          <p className="text-[11.5px] text-gray-500 font-normal mt-0.5">
            2014–15 to 2023–24 breakdown by institution category
          </p>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-gray-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[1.5px] bg-[#9e790d]" />
            <span>Universities</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[1.5px] bg-[#64748b]" />
            <span>Standalone</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-[1.5px] bg-[#1e293b]" />
            <span>Colleges</span>
          </span>
        </div>
      </div>

      <div ref={chartRef} className="w-full h-[250px]" />
    </div>
  );
}
