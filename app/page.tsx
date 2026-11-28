"use client";

import { useState } from "react";
import Link from "next/link";
import AnnouncementPill from "@/components/AnnouncementPill";
import FeatureCard from "@/components/FeatureCard";
import SeatAllocationFlow from "@/components/SeatAllocationFlow";
import ProductionGrid from "@/components/ProductionGrid";
import RunsEverywhere from "@/components/RunsEverywhere";
import EnterpriseSecurity from "@/components/EnterpriseSecurity";
import ProductionCTA from "@/components/ProductionCTA";
import Footer from "@/components/Footer";
import AgentMarkdownView from "@/components/AgentMarkdownView";
import { FAQ_ITEMS, BLOG_POSTS } from "@/lib/content";
import { SUPERADMISSION_MDX } from "@/lib/page-mdx";
import { useViewMode } from "@/lib/view-mode";
import { ChevronDown, Copy, Check } from "lucide-react";
import Image from "next/image";
import { PiGlobeSimple, PiKey } from "react-icons/pi";
import AadhaarIcon from "@/components/AadhaarIcon";
import ApaarLogo from "@/components/ApaarLogo";
import ParticleMask from "@/components/ParticleMask";

function FAQAccordion() {
  const { lang } = useViewMode();
  const hi = lang === "hi";
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col border-t border-gray-100">
      {FAQ_ITEMS.map((item, i) => {
        const q = hi ? item.questionHi : item.question;
        const a = hi ? item.answerHi : item.answer;
        return (
          <div key={i} className="border-b border-gray-100">
            <button
              className="flex items-center justify-between w-full py-3.5 text-left gap-4 cursor-pointer bg-transparent border-none"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            >
              <span className="text-[14px] font-medium text-gray-900">
                {q}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                  openIndex === i ? "rotate-180" : ""
                }`}
              />
            </button>
            {openIndex === i && (
              <div className="pb-3.5">
                <p className="text-[13px] text-gray-600 leading-relaxed font-normal">
                  {a.includes("office@superadmission.com") ? (
                    <>
                      {a.split("office@superadmission.com")[0]}
                      <a
                        href="mailto:office@superadmission.com"
                        className="text-[#2563eb] hover:underline font-medium"
                      >
                        office@superadmission.com
                      </a>
                      {a.split("office@superadmission.com")[1]}
                    </>
                  ) : (
                    a
                  )}
                </p>
                {item.link && (
                  <div className="mt-2.5">
                    <Link
                      href={item.link.href}
                      className="text-xs font-medium text-[#2563eb] hover:underline transition-colors inline-flex items-center gap-1 no-underline"
                    >
                      <span>{hi ? item.link.textHi : item.link.text}</span>
                      <span>↗</span>
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function Home() {
  const { mode, lang } = useViewMode();
  const hi = lang === "hi";
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText("+919717490005");
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2200);
  };

  // If Agent mode is active, display the raw, clean, copiable MDX view (Screenshot 2)
  if (mode === "agent") {
    return <AgentMarkdownView content={SUPERADMISSION_MDX} />;
  }

  // "For Everyone" Rich Interactive View
  return (
    <div className="w-full">
      {/* Hero Video Banner: Extended from pill height down to Mission */}
      <div className="w-full rounded-[6px] border border-gray-200/90 relative overflow-hidden mb-10 shadow-sm bg-neutral-950">
        {/* Natural Video Background (True colors & vibrancy) */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        >
          <source src="/videos/bg_superadmission%20new.webm" type="video/webm" />
        </video>

        {/* Minimal Natural Scrim to protect text while preserving the video's authentic look */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent pointer-events-none" />

        {/* Hero Content overlaid on Video */}
        <div className="relative z-10 p-5 sm:p-7 md:p-9 flex flex-col justify-between min-h-[340px] sm:min-h-[420px] md:min-h-[460px]">
          {/* Top: Announcement Pill */}
          <div className="w-fit">
            <AnnouncementPill
              variant="glass"
              text={hi ? "प्रस्तुत है Superadmission" : "Introducing Superadmission"}
              href="https://docs.superadmission.com/superadmission/our-mission-and-vision"
              linkLabel={hi ? "पोस्ट पढ़ें ↗" : "Read the post ↗"}
            />
          </div>

          {/* Bottom: Heading, Subtitle & Founders CTA */}
          <div className="mt-auto pt-8 sm:pt-10">
            <h1 className="text-[24px] sm:text-[32px] md:text-[36px] font-medium tracking-tight text-white leading-[1.2] mb-3 max-w-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]">
              {hi
                ? "दुनिया के सबसे बड़े admissions ecosystem के लिए Digital Public Infrastructure का निर्माण।"
                : "Building Digital Public Infrastructure for the world's largest admissions ecosystem."}
            </h1>
            <p className="text-[14px] text-white/90 leading-relaxed mb-6 font-normal max-w-lg drop-shadow-[0_1px_4px_rgba(0,0,0,0.55)]">
              {hi
                ? "Students, institutions और counselling authorities के लिए उपलब्ध।"
                : "Available for students, institutions, and counselling authorities."}
            </p>

            {/* CTA: Crisp White Talk to Founders Button + Email text */}
            <div className="flex items-center gap-3.5 flex-wrap">
              <a
                href="https://cal.com/superadmission"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-gray-100 text-[#0a0a0a] text-xs font-semibold px-4 py-2 rounded-[4px] transition-all no-underline shadow-sm hover:shadow cursor-pointer"
              >
                {hi ? "Founders से बात करें ↗" : "Talk to Founders ↗"}
              </a>
              <span className="text-xs text-white/90 font-normal drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]">
                {hi ? "या हमें लिखें " : "or write us at "}
                <a
                  href="mailto:office@superadmission.com"
                  className="text-white underline underline-offset-2 hover:text-white/80 font-medium transition-colors"
                >
                  office@superadmission.com
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: MISSION */}
      <section id="mission" className="mb-14 scroll-mt-20">
        <div className="flex flex-col gap-3.5 text-[14px] text-gray-700 leading-relaxed font-normal">
          <p>
            <span className="inline-block w-[1.3em] h-[1.3em] align-[-0.22em] mr-1.5 rounded-sm overflow-hidden shrink-0">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              >
                <source src="/videos/superadmission_metal%20effect_icon_comp.mp4" type="video/mp4" />
              </video>
            </span>
            {hi
              ? "Superadmission एक राष्ट्रव्यापी प्रोजेक्ट है जो 40+ counselling authorities और 58,000+ degree-granting institutions, colleges व universities को एक single centralised platform पर लाने का काम कर रहा है।"
              : "Superadmission is a nationwide project to bring 40+ counselling authorities along with 58,000+ degree granting institutions/colleges and universities on a single centralised platform."}
          </p>
          <p className="text-gray-950 font-medium text-[16px] mt-1">
            {(() => {
              const chakra = (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="inline-block w-[1.02em] h-[1.02em] align-[-0.14em] mr-1 text-current animate-[spin_18s_linear_infinite]"
                >
                  <circle cx="12" cy="12" r="9.75" stroke="currentColor" strokeWidth="1.5" />
                  <circle cx="12" cy="12" r="1.6" fill="currentColor" />
                  {Array.from({ length: 24 }).map((_, i) => {
                    const angle = (i * 15 * Math.PI) / 180;
                    const x1 = 12 + Math.cos(angle) * 2.1;
                    const y1 = 12 + Math.sin(angle) * 2.1;
                    const x2 = 12 + Math.cos(angle) * 9.2;
                    const y2 = 12 + Math.sin(angle) * 9.2;
                    return (
                      <line
                        key={i}
                        x1={x1.toFixed(2)}
                        y1={y1.toFixed(2)}
                        x2={x2.toFixed(2)}
                        y2={y2.toFixed(2)}
                        stroke="currentColor"
                        strokeWidth="0.75"
                        strokeLinecap="round"
                      />
                    );
                  })}
                </svg>
              );
              return hi ? (
                <>
                  हम बदल रहे हैं कि {chakra}भारत कैसे college जाता है।
                </>
              ) : (
                <>
                  We are reimagining how {chakra}India gets into college.
                </>
              );
            })()}
          </p>
          <p>
            {hi
              ? "हम अपने इस विज़न को एक ऐसे आधुनिक framework और architecture के जरिए साकार कर रहे हैं जो students और authorities दोनों के लिए admission ecosystem को सहज और प्रभावी बनाएगा। हालांकि इसके लिए मौजूदा प्रक्रियाओं में बड़े सुधार और पुनर्गठन की आवश्यकता है, हमारा दृढ़ विश्वास है कि 50% Gross Enrollment Ratio (GER) और समान अवसरों की राह के लिए एक world-class तकनीकी आधार जरूरी है।"
              : "Executing our vision through an innovative framework/architecture that will make the admission ecosystem effortless and efficient for both students and authorities, although this requires ample dismantling and reconfiguration of current processes; we firmly believe the path to 50% gross enrollment ratio (GER) and equitable opportunity requires a world class technical backing."}
          </p>
        </div>
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 2: WHAT WE DO */}
      <section id="what-we-do" className="mb-14 scroll-mt-20">
        <h2 className="text-2xl font-medium tracking-tight text-gray-950 mb-2">
          {hi ? "यह असल में किस समस्या को हल कर रहा है?" : "What real problem is this even solving ?"}
        </h2>
        <p className="text-[14px] text-gray-600 leading-relaxed mb-6 font-normal">
          {hi ? (
            <>
              भारत का उच्च शिक्षा तंत्र 4.5 करोड़ से अधिक students को{" "}
              <PiGlobeSimple className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mx-0.5 text-current" />{" "}
              <span className="underline decoration-[#9e790d] decoration-[1.5px] underline-offset-3">authorities</span>,{" "}
              <span className="underline decoration-[#9e790d] decoration-[1.5px] underline-offset-3">institutions</span> और{" "}
              <span className="underline decoration-[#9e790d] decoration-[1.5px] underline-offset-3">portals</span> के एक बिखरे हुए नेटवर्क के जरिए सेवा देता है। अवसरों को आसान बनाने के बजाय, यह जटिलता अक्सर अनावश्यक बाधाएं खड़ी करती है।
            </>
          ) : (
            <>
              India’s higher education ecosystem serves over 4.5 crore students across a disorganised{" "}
              <PiGlobeSimple className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mx-0.5 text-current" />
              network of{" "}
              <span className="underline decoration-[#9e790d] decoration-[1.5px] underline-offset-3">authorities</span>,{" "}
              <span className="underline decoration-[#9e790d] decoration-[1.5px] underline-offset-3">institutions</span>, and{" "}
              <span className="underline decoration-[#9e790d] decoration-[1.5px] underline-offset-3">portals</span>. Rather than acting as a catalyst for opportunity, this complexity often creates unnecessary barriers.
            </>
          )}
        </p>
        <div className="flex flex-col gap-1.5">
          <FeatureCard
            type="rules"
            title={hi ? "उलझन भरे Portals और कठिन नियम Students को पीछे रोकते हैं" : "Confusing Portals and Hard-to-Follow Rules Hold Students Back"}
            description={hi ? "सही मार्गदर्शन आसानी से न मिलने के कारण, जो students admission के नियमों और portals से जूझते हैं, वे अक्सर उन सीटों से चूक जाते हैं जिनके वे हकदार हैं।" : "Because structured guidance is hard to find, students who struggle with admission rules and portals often miss out on seats they deserve."}
          />
          <FeatureCard
            type="workforce"
            title={hi ? "Human Workforce पर निर्भर सिस्टम्स" : "Systems Depend on Human workforce"}
            description={hi ? "मौजूदा platforms में scanned documents अपलोड करने की आवश्यकता के कारण, संस्थानों को धीमे manual verification और लगातार मानवीय हस्तक्षेप पर निर्भर रहना पड़ता है।" : "Because existing platforms require scanned document upload, institutions rely on slow, manual verification and round-the-clock human intervention."}
          />
          <FeatureCard
            type="notifications"
            title={hi ? "नए Notifications के लिए Students को हर Website खुद देखनी पड़ती है" : "Students Manually Track Each Website for New Notifications"}
            description={hi ? "Counselling alerts और round schedules सीधे भेजे जाने के बजाय भीड़भाड़ वाली websites पर दबे रहते हैं, जिससे आवेदकों को रोज कई portals जांचने पड़ते हैं या अवसर खोने का जोखिम उठाना पड़ता है।" : "Counseling alerts and round schedules are buried on cluttered websites rather than sent directly, forcing applicants to manually check multiple portals daily or risk missing an opportunity."}
          />
          <FeatureCard
            type="traffic"
            title={hi ? "Peak Traffic के दौरान System धीमा पड़ना" : "System Slowdowns During Peak Traffic"}
            description={hi ? "जब हजारों students एक साथ लॉगिन करते हैं, तो मौजूदा platforms कई बार धीमे पड़ जाते हैं या काम करना बंद कर देते हैं, जिससे अस्थायी रुकावटें आती हैं और बिना सेव किया गया डेटा खो जाता है।" : "Existing platforms at times slow down or become unresponsive when thousands of students access them at once, leading to temporary outages and lost unsaved changes."}
          />
          <FeatureCard
            type="forms"
            title={hi ? "बिखरे हुए Portals पर बार-बार एक जैसे Forms भरना" : "Repetitive Forms Across Scattered Portals"}
            description={hi ? "Admission की पूरी यात्रा कई portals में बंटी हुई है, जिससे 12वीं पास करने वाले नए students को बार-बार वही जानकारी भरनी पड़ती है और documents अपलोड करने पड़ते हैं।" : "The admission journey is split across multiple portals, forcing fresh high school graduates into exhausting, repetitive data entry and document uploads."}
          />
        </div>

        <p className="text-[14px] text-gray-700 mt-6 leading-relaxed font-normal">
          {hi ? (
            <>
              इन गहरी चुनौतियों के बावजूद, भारत NEP 2020 के तहत 50% GER का महत्वाकांक्षी लक्ष्य लेकर चल रहा है, जिससे उच्च शिक्षा के आवेदकों की संख्या लगभग दोगुनी हो जाएगी।{" "}
              <span className="text-gray-950 font-medium">
                अगर आज के बिखरे हुए सिस्टम्स मौजूदा दबाव में ही संघर्ष कर रहे हैं, तो वे दोगुना भार कैसे संभालेंगे?
              </span>{" "}
              यही कारण है कि एक एकीकृत, सुलभ और प्रभावी admission ecosystem बनाना न केवल संभव है, बल्कि अत्यंत आवश्यक भी है।
            </>
          ) : (
            <>
              Despite these deep-rooted challenges, India is ambitiously targeting a 50% GER under NEP 2020, a milestone that will nearly double the number of higher education applicants.{" "}
              <span className="text-gray-950 font-medium">
                If today’s fragmented systems already struggle under current demand, how will they withstand twice the load?
              </span>{" "}
              That is why building a unified, accessible, and efficient admission ecosystem is not just possible but essential.
            </>
          )}
        </p>

        <div className="mt-4">
          <Link href="/product" className="text-xs font-medium text-gray-900 hover:text-[#2563eb] transition-colors no-underline">
            {hi ? "विस्तार से पढ़ें ↗" : "Read more about the specifics ↗"}
          </Link>
        </div>
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION: WHAT ARE WE BUILDING? */}
      <section id="what-are-we-building" className="mb-14 scroll-mt-20">
        <h2 className="text-2xl font-medium tracking-tight text-gray-950 mb-3">
          {hi ? "हम क्या बना रहे हैं?" : "What are we building?"}
        </h2>

        {/* Hero Statement */}
        <div className="relative mb-6 py-2 w-fit">
          <div
            className="pointer-events-none absolute -inset-x-3 -inset-y-1 rounded-[6px]"
            style={{
              background:
                "radial-gradient(ellipse at 52% 55%, rgba(158, 121, 13, 0.11) 0%, rgba(158, 121, 13, 0.03) 48%, transparent 75%)",
              animation: "upiGlowPulse 5.5s ease-in-out infinite",
            }}
          />
          <p className="relative text-[22px] sm:text-[28px] md:text-[31px] font-semibold tracking-[-0.025em] text-gray-950 leading-[1.22]">
            {hi ? (
              <>
                <span>हम बना रहे हैं admissions का </span>
                <span className="relative inline-block px-1.5 mx-0.5">
                  {/* Precision corner brackets */}
                  <span className="pointer-events-none absolute top-0.5 left-0 w-1.5 h-1.5 border-t border-l border-[#9e790d]/60" />
                  <span className="pointer-events-none absolute top-0.5 right-0 w-1.5 h-1.5 border-t border-r border-[#9e790d]/60" />
                  <span className="pointer-events-none absolute bottom-0.5 left-0 w-1.5 h-1.5 border-b border-l border-[#9e790d]/60" />
                  <span className="pointer-events-none absolute bottom-0.5 right-0 w-1.5 h-1.5 border-b border-r border-[#9e790d]/60" />
                  <span className="font-extrabold tracking-[-0.02em] bg-[linear-gradient(110deg,#9e790d_25%,#e2bc46_48%,#9e790d_70%)] bg-[length:220%_100%] bg-clip-text text-transparent animate-[metallicShine_5.5s_linear_infinite]">
                    UPI
                  </span>
                </span>
              </>
            ) : (
              <>
                <span>We’re building the </span>
                <span className="relative inline-block px-1.5 mx-0.5">
                  {/* Precision corner brackets */}
                  <span className="pointer-events-none absolute top-0.5 left-0 w-1.5 h-1.5 border-t border-l border-[#9e790d]/60" />
                  <span className="pointer-events-none absolute top-0.5 right-0 w-1.5 h-1.5 border-t border-r border-[#9e790d]/60" />
                  <span className="pointer-events-none absolute bottom-0.5 left-0 w-1.5 h-1.5 border-b border-l border-[#9e790d]/60" />
                  <span className="pointer-events-none absolute bottom-0.5 right-0 w-1.5 h-1.5 border-b border-r border-[#9e790d]/60" />
                  <span className="font-extrabold tracking-[-0.02em] bg-[linear-gradient(110deg,#9e790d_25%,#e2bc46_48%,#9e790d_70%)] bg-[length:220%_100%] bg-clip-text text-transparent animate-[metallicShine_5.5s_linear_infinite]">
                    UPI
                  </span>
                </span>
                <span> of admissions</span>
              </>
            )}
          </p>
          {/* Gliding hairline underline beam */}
          <div className="relative mt-2 h-[1.5px] w-full bg-gray-200/70 overflow-hidden rounded-full">
            <div
              className="h-full w-[42%] rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, #9e790d 50%, transparent 100%)",
                animation: "upiBeamSlide 4.2s cubic-bezier(0.16, 1, 0.3, 1) infinite",
              }}
            />
          </div>
        </div>

        <p className="text-[14px] text-gray-600 leading-relaxed mb-4 font-normal">
          {hi ? (
            <>
              भारत के admissions की जटिलता केवल एक साधारण software समस्या से कहीं बड़ी है—इसीलिए हम एक एकीकृत ecosystem बना रहे हैं जो अलग-अलग counselling bodies को एक छत के नीचे लाता है और पूरी यात्रा के केंद्र में students को रखता है। हमारा framework{" "}
              <PiKey className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mx-0.5 text-current" />{" "}
              single sign-on प्रदान करने के लिए तैयार किया जा रहा है, जो{" "}
              <AadhaarIcon />{" "}
              Aadhaar या{" "}
              <ApaarLogo />{" "}
              से जुड़ा होगा और सभी participating counselling bodies व institutions में काम करेगा। यह India Stack और मौजूदा DPIs का उपयोग करके pre-verified records अपने आप प्राप्त करेगा—साथ ही एक निःशुल्क AI-enabled personalized guidance agent और एक साझा dashboard देगा जिससे प्रवेश परीक्षाओं, counselling rounds और universities की प्रगति को ट्रैक किया जा सके।
            </>
          ) : (
            <>
              The complexity of India’s admissions extends beyond a simple software problem, which is why we are building a single, unified ecosystem that brings different counseling bodies together under one roof, putting students at the center of the journey. Our framework is being designed to offer a{" "}
              <PiKey className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mx-0.5 text-current" />
              {" "}single sign-on linked with{" "}
              <AadhaarIcon />
              {" "}Aadhaar or{" "}
              <ApaarLogo />
              {" "}that works across participating counseling bodies and institutions, using India Stack and existing DPIs to fetch pre-verified records automatically, alongside a free AI-enabled personalized guidance agent and one shared dashboard to track progress across entrance exams, counseling rounds, and universities.
            </>
          )}
        </p>

        <div className="mb-6">
          <Link
            href="/product"
            className="text-xs font-medium text-[#2563eb] hover:underline transition-colors no-underline inline-flex items-center gap-1"
          >
            {hi ? "हमारा Product Page देखें →" : "see our Product Page →"}
          </Link>
        </div>

        {/* Figure 1. Seat Allocation Flow */}
        <SeatAllocationFlow />
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 3: IN PRODUCTION */}
      <section id="in-production" className="mb-14 scroll-mt-20">
        <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-gray-950 leading-tight mb-7">
          {hi ? (
            <>
              हमारा लक्ष्य भारत के लिए एक{" "}
              <span className="font-bold inline-flex items-baseline">
                {"world-class".split("").map((ch, idx) => (
                  <span
                    key={idx}
                    className="inline-block border-b-[1.5px] border-transparent leading-[1.08]"
                    style={{
                      animation: "letterRewrite 7.5s ease-in-out infinite",
                      animationDelay: `${idx * 0.08}s`,
                    }}
                  >
                    {ch}
                  </span>
                ))}
              </span>{" "}
              admission infrastructure बनाना है।
            </>
          ) : (
            <>
              Our aim is a{" "}
              <span className="font-bold inline-flex items-baseline">
                {"world-class".split("").map((ch, idx) => (
                  <span
                    key={idx}
                    className="inline-block border-b-[1.5px] border-transparent leading-[1.08]"
                    style={{
                      animation: "letterRewrite 7.5s ease-in-out infinite",
                      animationDelay: `${idx * 0.08}s`,
                    }}
                  >
                    {ch}
                  </span>
                ))}
              </span>{" "}
              admission infrastructure for India.
            </>
          )}
        </h2>

        {/* Real Production Cards & Real Recharts Graphs (Screenshot 3) */}
        <ProductionGrid />

        {/* Runs everywhere 3 Architecture Cards (Screenshot 4) */}
        <RunsEverywhere />

        {/* Enterprise Security 3 Badges (Screenshot 4) */}
        <EnterpriseSecurity />

        {/* Blue Production Callout Card */}
        <ProductionCTA />
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 4: QUESTIONS */}
      <section id="questions" className="mb-14 scroll-mt-20">
        <h2 className="text-2xl font-medium tracking-tight text-gray-950 mb-5">
          {hi ? "सवाल-जवाब" : "Questions"}
        </h2>
        <FAQAccordion />
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 5: WRITING */}
      <section id="writing" className="mb-14 scroll-mt-20">
        <h2 className="text-2xl font-medium tracking-tight text-gray-950 mb-5">
          {hi ? "लेख" : "Writing"}
        </h2>
        <div className="border border-gray-200/90 rounded-[4px] overflow-hidden divide-y divide-gray-100 bg-white">
          {BLOG_POSTS.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="flex items-center gap-3.5 p-3.5 hover:bg-gray-50/70 transition-colors no-underline group"
            >
              <span className="text-xs text-gray-400 font-medium group-hover:text-[#2563eb] transition-colors flex-shrink-0">
                ↗
              </span>
              <span className="text-xs font-mono text-gray-400 flex-shrink-0">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[13px] font-medium text-gray-900 group-hover:text-[#2563eb] transition-colors flex-1 min-w-0 truncate">
                {post.title}
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-3.5">
          <Link href="/blog" className="text-xs font-medium text-gray-900 hover:text-[#2563eb] transition-colors no-underline">
            {hi ? "ब्लॉग पढ़ें ↗" : "Read the blog ↗"}
          </Link>
        </div>
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 6 */}
      <section id="careers" className="mb-14 scroll-mt-20">
        <h2 className="text-2xl font-medium tracking-tight text-gray-950 mb-3">
          {hi
            ? "इतने बड़े बदलाव के लिए ऐसे लोगों की जरूरत है जो इस सिस्टम को समझते हैं"
            : "A change of this scale needs people who understand the system"}
        </h2>
        <p className="text-[14px] text-gray-600 leading-relaxed mb-4 max-w-xl font-normal">
          {hi
            ? "हम इन चुनौतियों पर गहराई से काम कर रहे हैं, और हालांकि इस वेबसाइट पर हर सवाल का जवाब न हो, हमारी काफी शोध, सोच और प्रस्तावित समाधान अलग से दर्ज हैं। अभी भी बहुत कुछ चर्चा करने, परखने और सही करने को बाकी है, और हम इन बातचीत को उन लोगों के करीब लाना चाहते हैं जो इस सिस्टम को समझते हैं और विचारों को व्यावहारिक रूप देने में मदद कर सकते हैं।"
            : "We've been working through these challenges in depth, and while this website may not have answers to every question, much of our research, thinking and proposed solutions is documented separately. There is still a lot to discuss, validate and get right, and we'd like to bring these conversations closer to the people who understand the system and can help turn ideas into something practical."}
        </p>
        <p className="text-[14px] text-gray-600 leading-relaxed mb-6 max-w-xl font-normal">
          {hi ? (
            <>
              चाहे आप एक student हों, अभिभावक हों, या किसी college administration या counselling authority से जुड़े हों—हमें आपसे सुनकर बहुत खुशी होगी। शायद कोई ऐसी समस्या हो जिसका आपने सामना किया हो और जिसे अभी सुलझाया जाना बाकी है, या कोई ऐसा विचार जिस पर आप चाहते हों कि हम काम करें।{" "}
              <span className="text-gray-950 font-normal">
                बस हमें एक{" "}
                <Image
                  src="/images/WhatsApp.svg"
                  alt="WhatsApp"
                  width={16}
                  height={16}
                  unoptimized
                  className="w-[1em] h-[1em] inline-block align-[-0.14em] mx-0.5 shrink-0"
                />{" "}
                WhatsApp message, कुछ पंक्तियां, छोटा वीडियो या voice note भेज दें—जो भी आपको आसान लगे। हम इसका सच्चे दिल से सम्मान करेंगे, और शायद आपका सुझाव ही हमारे अगले काम की शुरुआत बने।
              </span>
            </>
          ) : (
            <>
              Whether you&apos;re a student, a parent, someone from a college administration or counselling authority, we&apos;d really like to hear from you. Maybe there&apos;s a problem you&apos;ve faced that still needs solving, something you feel we should be working on, or simply an idea you&apos;d like us to consider.{" "}
              <span className="text-gray-950 font-normal">
                Just drop us a{" "}
                <Image
                  src="/images/WhatsApp.svg"
                  alt="WhatsApp"
                  width={16}
                  height={16}
                  unoptimized
                  className="w-[1em] h-[1em] inline-block align-[-0.14em] mx-0.5 shrink-0"
                />{" "}
                WhatsApp message, a few lines, a short video or a voice note, whatever feels easiest. We&apos;d genuinely value it, and your suggestion might just be where our next piece of work begins.
              </span>
            </>
          )}
        </p>

        {/* Phone Copy Action + Polite Guidance (Unboxed particle mask covering number + copy icon; reveals on hover/tap and returns after 5.5s) */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
          <ParticleMask autoReturnMs={5500} className="py-0.5 px-1">
            <span className="inline-flex items-center gap-2">
              <a
                href="https://wa.me/919717490005"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[13.5px] font-semibold text-gray-950 tracking-tight hover:text-[#9e790d] transition-colors no-underline"
              >
                +919717490005
              </a>
              <button
                type="button"
                onClick={handleCopyPhone}
                aria-label="Copy phone number"
                className="p-0.5 text-gray-400 hover:text-gray-900 transition-all cursor-pointer rounded-xs flex items-center justify-center relative active:scale-95"
              >
                {copiedPhone ? (
                  <span className="flex items-center gap-1 text-[11px] font-mono text-[#9e790d] font-semibold">
                    <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>{hi ? "कॉपी हो गया" : "Copied"}</span>
                  </span>
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </span>
          </ParticleMask>

          <span className="text-[12px] text-gray-500 font-normal leading-normal">
            {hi
              ? "कभी भी मैसेज करें—बस एक छोटा अनुरोध है कि असमय कॉल न करें"
              : "Messages anytime just a small request to avoid calls at odd hours"}
          </span>
        </div>
      </section>

      <div className="border-t border-gray-100" />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
