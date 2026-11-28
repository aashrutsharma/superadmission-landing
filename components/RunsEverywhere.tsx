"use client";

import React from "react";
import { motion } from "framer-motion";
import { useViewMode } from "@/lib/view-mode";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ─── Illustration 1: A Fair Chance for Every Student ─────────────────────────
   Concept: Unequal starting positions & procedural barriers converge onto
   a single unified horizon track leading to the same illuminated opportunity. */
function FairChanceIllustration() {
  const tracks = [
    { startY: 66, delay: 0 },
    { startY: 108, delay: 0.12 },
    { startY: 150, delay: 0.24 },
    { startY: 192, delay: 0.12 },
    { startY: 234, delay: 0 },
  ];

  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      className="w-full h-auto block select-none pointer-events-none text-[#9e790d]"
      role="img"
      aria-label="Multiple uneven starting paths converging onto one equal horizon"
    >
      <defs>
        <radialGradient id="fair-portal-glow" cx="84%" cy="50%" r="42%">
          <stop offset="0%" stopColor="#9e790d" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#9e790d" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle architectural grid */}
      {[66, 108, 150, 192, 234].map((y) => (
        <line
          key={`grid-h-${y}`}
          x1="32"
          y1={y}
          x2="368"
          y2={y}
          stroke="currentColor"
          strokeOpacity="0.06"
          strokeWidth="1"
        />
      ))}

      {/* Ambient glow around destination */}
      <circle cx="336" cy="150" r="95" fill="url(#fair-portal-glow)" />

      {/* Dissolving barrier ticks on the left */}
      {[104, 134].map((bx, i) => (
        <motion.line
          key={bx}
          x1={bx}
          y1="52"
          x2={bx}
          y2="248"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 5"
          animate={{ strokeOpacity: [0.28, 0.06, 0.28] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: EASE, delay: i * 0.4 }}
        />
      ))}

      {/* Converging paths from scattered starts to unified y=150 track */}
      {tracks.map((t, idx) => {
        const d = `M 44 ${t.startY} C 118 ${t.startY}, 148 150, 212 150 L 336 150`;
        return (
          <g key={idx}>
            <path
              d={d}
              stroke="currentColor"
              strokeWidth="1.25"
              strokeOpacity="0.24"
              strokeLinecap="round"
            />
            <motion.path
              d={d}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="28 320"
              animate={{ strokeDashoffset: [348, 0] }}
              transition={{
                duration: 4.2,
                repeat: Infinity,
                ease: EASE,
                delay: t.delay,
              }}
            />
            {/* Uneven start node */}
            <circle
              cx="44"
              cy={t.startY}
              r="3.2"
              fill="#ffffff"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeOpacity="0.65"
            />
          </g>
        );
      })}

      {/* Unified equalized horizon rail */}
      <line
        x1="212"
        y1="150"
        x2="336"
        y2="150"
        stroke="currentColor"
        strokeWidth="2"
        strokeOpacity="0.55"
      />

      {/* Shared illuminated destination aperture */}
      <motion.circle
        cx="336"
        cy="150"
        r="22"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.3"
        animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: EASE }}
        style={{ transformOrigin: "336px 150px" }}
      />
      <circle
        cx="336"
        cy="150"
        r="11"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <motion.circle
        cx="336"
        cy="150"
        r="4.5"
        fill="currentColor"
        animate={{ scale: [0.85, 1.2, 0.85] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: EASE }}
        style={{ transformOrigin: "336px 150px" }}
      />
    </svg>
  );
}

/* ─── Illustration 2: Clarity at Every Step (Optical Prism: Noise → Signal) ─── */
function ClarityIllustration() {
  const noisyPaths = [
    "M 28 96 C 68 58, 102 154, 146 118 C 160 106, 170 132, 184 142",
    "M 28 126 C 64 172, 104 88, 144 136 C 158 152, 170 140, 184 146",
    "M 28 154 C 74 114, 108 192, 148 148 C 162 134, 172 148, 184 150",
    "M 28 182 C 66 218, 110 120, 148 164 C 162 178, 172 156, 184 154",
    "M 28 208 C 72 168, 114 232, 150 176 C 164 156, 174 158, 184 158",
  ];

  const cleanTracks = [
    { y: 108, delay: 0 },
    { y: 150, delay: 0.35 },
    { y: 192, delay: 0.7 },
  ];

  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      className="w-full h-auto block select-none pointer-events-none text-[#9e790d]"
      role="img"
      aria-label="Optical prism transforming tangled complexity into clear parallel pathways"
    >
      <defs>
        <radialGradient id="clarity-glow" cx="50%" cy="50%" r="45%">
          <stop offset="0%" stopColor="#9e790d" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#9e790d" stopOpacity="0" />
        </radialGradient>
      </defs>

      {[78, 114, 150, 186, 222].map((y) =>
        [248, 284, 320, 356].map((x) => (
          <circle
            key={`dot-${x}-${y}`}
            cx={x}
            cy={y}
            r="1"
            fill="currentColor"
            fillOpacity="0.16"
          />
        ))
      )}

      <circle cx="200" cy="150" r="88" fill="url(#clarity-glow)" />

      {noisyPaths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="currentColor"
          strokeWidth="1.25"
          strokeOpacity="0.28"
          strokeLinecap="round"
          animate={{
            strokeOpacity: [0.18, 0.38, 0.18],
            y: [0, i % 2 === 0 ? -3 : 3, 0],
          }}
          transition={{
            duration: 4.5 + i * 0.4,
            repeat: Infinity,
            ease: EASE,
          }}
        />
      ))}

      <motion.polygon
        points="200,76 232,150 200,224 168,150"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.65"
        animate={{ scale: [0.98, 1.03, 0.98] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: EASE }}
        style={{ transformOrigin: "200px 150px" }}
      />
      <line
        x1="200"
        y1="88"
        x2="200"
        y2="212"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.3"
        strokeDasharray="2 3"
      />

      {cleanTracks.map((track, idx) => (
        <g key={idx}>
          <line
            x1="226"
            y1={track.y}
            x2="366"
            y2={track.y}
            stroke="currentColor"
            strokeWidth="1.25"
            strokeOpacity="0.22"
          />
          <motion.line
            x1="226"
            y1={track.y}
            x2="366"
            y2={track.y}
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1, 1, 0],
              opacity: [0, 0.9, 0.9, 0],
            }}
            transition={{
              duration: 5.2,
              repeat: Infinity,
              ease: EASE,
              delay: track.delay,
              times: [0, 0.45, 0.8, 1],
            }}
          />
          {[274, 320, 362].map((nx, nIdx) => (
            <motion.circle
              key={nx}
              cx={nx}
              cy={track.y}
              r="3.8"
              fill="#ffffff"
              stroke="currentColor"
              strokeWidth="1.6"
              animate={{
                scale: [0.85, 1.2, 0.85],
                strokeOpacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 5.2,
                repeat: Infinity,
                ease: EASE,
                delay: track.delay + nIdx * 0.25,
              }}
              style={{ transformOrigin: `${nx}px ${track.y}px` }}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}

/* ─── Illustration 3: Technology with Responsibility ───────────────────────────
   Concept: Transparent "glass-box" inspection frame where 3 verifiable gates
   (accuracy, privacy, student control) audit every packet before allotment. */
function ResponsibilityIllustration() {
  const rails = [96, 150, 204];

  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      className="w-full h-auto block select-none pointer-events-none text-[#9e790d]"
      role="img"
      aria-label="Transparent glass-box verification gates auditing every data packet"
    >
      <defs>
        <radialGradient id="resp-core-glow" cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#9e790d" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#9e790d" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="150" r="105" fill="url(#resp-core-glow)" />

      {/* Outer Glass-Box Frame with Corner Brackets */}
      <rect
        x="84"
        y="56"
        width="232"
        height="188"
        rx="6"
        fill="currentColor"
        fillOpacity="0.03"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.3"
      />
      {/* Corner precision ticks */}
      <path d="M 76 70 L 76 48 L 98 48" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.55" />
      <path d="M 302 48 L 324 48 L 324 70" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.55" />
      <path d="M 76 230 L 76 252 L 98 252" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.55" />
      <path d="M 302 252 L 324 252 L 324 230" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.55" />

      {/* Moving Vertical Audit / Transparency Scan Beam */}
      <motion.line
        x1="120"
        y1="62"
        x2="120"
        y2="238"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.45"
        strokeDasharray="3 3"
        animate={{ x1: [110, 290, 110], x2: [110, 290, 110] }}
        transition={{ duration: 6.4, repeat: Infinity, ease: EASE }}
      />

      {/* 3 Transparent Verification Rails & Logic Gates */}
      {rails.map((y, idx) => (
        <g key={y}>
          <line
            x1="44"
            y1={y}
            x2="356"
            y2={y}
            stroke="currentColor"
            strokeWidth="1.25"
            strokeOpacity="0.2"
          />
          <motion.line
            x1="44"
            y1={y}
            x2="356"
            y2={y}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="32 300"
            animate={{ strokeDashoffset: [332, 0] }}
            transition={{
              duration: 4.0,
              repeat: Infinity,
              ease: EASE,
              delay: idx * 0.45,
            }}
          />

          {/* Diamond Verification Gate */}
          <motion.polygon
            points={`200,${y - 11} 211,${y} 200,${y + 11} 189,${y}`}
            fill="#ffffff"
            stroke="currentColor"
            strokeWidth="1.5"
            animate={{ scale: [0.92, 1.1, 0.92], strokeOpacity: [0.55, 1, 0.55] }}
            transition={{
              duration: 4.0,
              repeat: Infinity,
              ease: EASE,
              delay: idx * 0.45 + 0.4,
            }}
            style={{ transformOrigin: `200px ${y}px` }}
          />
          <circle cx="200" cy={y} r="3" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

export default function RunsEverywhere() {
  const { lang } = useViewMode();
  const hi = lang === "hi";
  return (
    <div className="w-full my-12">
      <div className="mb-6">
        <h2 className="text-xl font-medium tracking-tight text-gray-950 mb-2">
          {hi ? "जिन सिद्धांतों पर हम बना रहे हैं" : "Principles we’re building by"}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200/90 py-1">
        {/* Principle 1 */}
        <div className="py-6 md:py-2 md:px-6 md:first:pl-0 md:last:pr-0 flex flex-col justify-between gap-5">
          <div className="md:min-h-[176px] text-left">
            <h3 className="text-[15px] font-medium text-gray-950 mb-2 tracking-tight">
              {hi ? "हर Student के लिए समान अवसर" : "A Fair Chance for Every Student"}
            </h3>
            <p className="text-[13px] text-gray-600 leading-[1.6] font-normal">
              {hi
                ? "हर student को उस शिक्षा को पाने का समान अवसर मिलना चाहिए जिसके लिए उसने मेहनत की है। उनकी परिस्थितियाँ, शहर या जटिल admission प्रक्रियाओं की जानकारी उनके और उस अवसर के बीच कभी नहीं आनी चाहिए।"
                : "Every student deserves a fair opportunity to pursue the education they have worked towards. Their circumstances, location or familiarity with complicated admission procedures should never stand between them and that opportunity."}
            </p>
          </div>
          <div className="w-full">
            <FairChanceIllustration />
          </div>
        </div>

        {/* Principle 2 */}
        <div className="py-6 md:py-2 md:px-6 md:first:pl-0 md:last:pr-0 flex flex-col justify-between gap-5">
          <div className="md:min-h-[176px] text-left">
            <h3 className="text-[15px] font-medium text-gray-950 mb-2 tracking-tight">
              {hi ? "हर कदम पर स्पष्टता" : "Clarity at Every Step"}
            </h3>
            <p className="text-[13px] text-gray-600 leading-[1.6] font-normal">
              {hi
                ? "किसी भी student को अपने जीवन के सबसे महत्वपूर्ण निर्णयों में से एक को भ्रम और अनिश्चितता के बीच नहीं लेना चाहिए। हमारा मानना है कि हर नियम, शर्त और परिणाम समझना आसान होना चाहिए, ताकि students आत्मविश्वास से निर्णय ले सकें।"
                : "No student should have to navigate one of the most important decisions of their life through confusion and uncertainty. We believe every rule, requirement and outcome should be easier to understand, so students can make decisions with confidence."}
            </p>
          </div>
          <div className="w-full">
            <ClarityIllustration />
          </div>
        </div>

        {/* Principle 3 */}
        <div className="py-6 md:py-2 md:px-6 md:first:pl-0 md:last:pr-0 flex flex-col justify-between gap-5">
          <div className="md:min-h-[176px] text-left">
            <h3 className="text-[15px] font-medium text-gray-950 mb-2 tracking-tight">
              {hi ? "जिम्मेदारी के साथ Technology" : "Technology with Responsibility"}
            </h3>
            <p className="text-[13px] text-gray-600 leading-[1.6] font-normal">
              {hi
                ? "हर आवेदन, preference और allotment के पीछे एक student का भविष्य जुड़ा होता है। हम इसी जिम्मेदारी के साथ निर्माण करते हैं—सुविधा से पहले सटीकता, पारदर्शिता, privacy और student control को प्राथमिकता देते हैं।"
                : "Behind every application, preference and allotment is a student's future. We build with that responsibility in mind, putting accuracy, transparency, privacy and student control ahead of convenience."}
            </p>
          </div>
          <div className="w-full">
            <ResponsibilityIllustration />
          </div>
        </div>
      </div>
    </div>
  );
}
