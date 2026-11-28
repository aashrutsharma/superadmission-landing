"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import * as echarts from "echarts";

const YEARS = ["2010–11", "2014–15", "2022–23", "2023–24", "2035"];
const RECORDED = [19.4, 23.7, 29.5, 30.0, null];
const PROJECTED = [null, null, null, 30.0, 50.0];
const NOTES = [
  "AISHE 2010–11",
  "AISHE 2014–15",
  "AISHE 2022–23",
  "AISHE 2023–24 · 4.5 Cr enrolled",
  "NEP 2020 target · 7.5–8.0 Cr",
];

export default function GerProjectionChart() {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const chart = echarts.init(chartRef.current);

    const option: echarts.EChartsOption = {
      backgroundColor: "transparent",
      animationDuration: 650,
      grid: { top: 28, right: 28, bottom: 28, left: 36, containLabel: false },
      tooltip: {
        trigger: "axis",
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
          const idx = p.dataIndex ?? 0;
          const val = RECORDED[idx] ?? PROJECTED[idx];
          return `
            <div style="font-family:'Inter',sans-serif;">
              <div style="font-size:11px;color:#6b7280;margin-bottom:2px;">${YEARS[idx]}</div>
              <div style="font-size:12.5px;font-weight:600;color:#111827;">GER: <span style="color:#9e790d;">${val}%</span></div>
              <div style="font-size:10.5px;color:#9ca3af;margin-top:2px;">${NOTES[idx]}</div>
            </div>
          `;
        },
      },
      xAxis: {
        type: "category",
        boundaryGap: false,
        data: YEARS,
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
        min: 15,
        max: 55,
        interval: 10,
        splitLine: { lineStyle: { color: "#f3f4f6", type: "dashed" } },
        axisLabel: {
          color: "#9ca3af",
          fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
          fontSize: 11,
          formatter: "{value}%",
        },
      },
      series: [
        {
          name: "Recorded GER",
          type: "line",
          smooth: 0.25,
          data: RECORDED,
          symbol: "circle",
          symbolSize: 6,
          itemStyle: { color: "#9e790d", borderColor: "#ffffff", borderWidth: 1.5 },
          lineStyle: { width: 2.2, color: "#9e790d" },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "rgba(158, 121, 13, 0.14)" },
              { offset: 1, color: "rgba(158, 121, 13, 0.01)" },
            ]),
          },
          label: {
            show: true,
            position: "top",
            distance: 6,
            formatter: "{c}%",
            color: "#374151",
            fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
            fontSize: 10.5,
            fontWeight: 500,
          },
        },
        {
          name: "2035 Target",
          type: "line",
          smooth: 0.1,
          data: PROJECTED,
          symbol: "circle",
          symbolSize: 6,
          itemStyle: { color: "#9e790d", borderColor: "#ffffff", borderWidth: 1.5 },
          lineStyle: { width: 2, color: "#9e790d", type: "dashed" },
          label: {
            show: true,
            position: "top",
            distance: 6,
            formatter: (params: { dataIndex?: number; value?: unknown }) =>
              params.dataIndex === 4 ? `${params.value}% target` : "",
            color: "#9e790d",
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
    <div className="border border-gray-200/90 rounded-[4px] p-4 sm:p-5 bg-white shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-gray-100">
        <div>
          <h4 className="text-[13.5px] font-medium text-gray-950 tracking-tight">
            Gross Enrolment Ratio (GER) Growth &amp; 2035 Projection
          </h4>
          <p className="text-[11.5px] text-gray-500 font-normal mt-0.5">
            Official AISHE series vs NEP 2020 target
          </p>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-gray-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 h-[2px] bg-[#9e790d]" />
            <span>Recorded GER</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#9e790d] font-medium">
            <span className="w-4 border-t-2 border-dashed border-[#9e790d]" />
            <span>2035 target (50%)</span>
          </span>
        </div>
      </div>

      <div ref={chartRef} className="w-full h-[230px]" />

      <p className="text-[11.5px] text-gray-500 mt-3 font-normal leading-relaxed flex flex-wrap items-center gap-x-1.5">
        <span>A</span>
        <Image
          src="/images/ciinewlogo.png"
          alt="CII"
          width={36}
          height={18}
          unoptimized
          className="inline-block h-[18px] w-auto object-contain"
        />
        <span>and</span>
        <Image
          src="/images/Grant_Thornton_logo.png"
          alt="Grant Thornton"
          width={72}
          height={18}
          unoptimized
          className="inline-block h-[18px] w-auto object-contain"
        />
        <span>report quoted in <em>The Tribune</em> puts the 2035 need at about 8.61 crore.</span>
      </p>
    </div>
  );
}
