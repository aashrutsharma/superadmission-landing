"use client";

import Image from "next/image";
import { useState } from "react";
import Footer from "@/components/Footer";
import RepositoryBreakdownChart from "@/components/RepositoryBreakdownChart";
import AgentMarkdownView from "@/components/AgentMarkdownView";
import { PRODUCT_MDX } from "@/lib/page-mdx";
import { useViewMode } from "@/lib/view-mode";
import {
  PiKey,
  PiBatteryEmpty,
  PiSpinnerGap,
  PiHourglassMedium,
  PiLadder,
  PiRowsPlusBottom,
  PiFileText,
  PiGitCommit,
  PiGitBranch,
  PiClock,
  PiClockClockwise,
  PiMagnifyingGlass,
  PiFunnel,
  PiPlusMinus,
  PiRowsPlusTop,
  PiPassword,
  PiMedal,
  PiListNumbers,
} from "react-icons/pi";
import {
  Database,
  Lock,
  BookOpenCheck,
  Scale,
  Compass,
  Sparkles,
  GitBranch,
  ScanText,
  BookOpen,
  Mail,
  CalendarCheck,
  ShieldCheck,
  Building2,
  Award,
  Cpu,
  SlidersHorizontal,
  ListChecks,
  Layers,
  Shuffle,
  Download,
  FileSearch,
  AlertCircle,
} from "lucide-react";

function PreviewScreenshot({
  src = "/images/center-stage-3840x2160.png",
  alt = "Screenshot preview",
}: {
  src?: string;
  alt?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex align-middle ml-1.5 align-[-0.22em] group relative rounded-[6px] overflow-hidden border border-gray-200/90 hover:border-gray-400/80 shadow-2xs transition-all duration-200 hover:shadow-xs cursor-pointer"
        title="Click to view full preview"
      >
        <div className="w-[70px] h-[30px] relative bg-gray-100 overflow-hidden">
          <Image
            src={src}
            alt={alt}
            fill
            unoptimized
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </button>

      {/* Lightbox In-Place Modal */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[85vh] w-full bg-white rounded-[8px] overflow-hidden shadow-2xl border border-gray-200"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100 bg-gray-50/80">
              <span className="text-xs font-mono font-medium text-gray-500">{alt}</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-gray-700 transition-colors text-xs px-2 py-0.5 rounded-[4px] hover:bg-gray-200/60 font-mono cursor-pointer"
              >
                ✕ Close
              </button>
            </div>
            <div className="p-3 overflow-auto max-h-[calc(85vh-45px)] flex items-center justify-center bg-gray-100/50">
              <Image
                src={src}
                alt={alt}
                width={1600}
                height={1000}
                unoptimized
                className="w-auto h-auto max-h-[75vh] max-w-full rounded-[4px] object-contain shadow-xs"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function ProductPage() {
  const { mode, lang } = useViewMode();
  const hi = lang === "hi";

  if (mode === "agent") {
    return <AgentMarkdownView content={PRODUCT_MDX} />;
  }

  return (
    <div className="w-full">
      {/* ─── HERO SHOWCASE BANNER ─── */}
      <div className="w-full rounded-[6px] border border-gray-200/90 relative overflow-hidden mb-8 shadow-sm bg-neutral-950">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-auto block"
        >
          <source src="/videos/replacement.webm" type="video/webm" />
        </video>
        <div className="absolute inset-0 bg-black/22 pointer-events-none" />
        <div className="absolute inset-0 flex items-center justify-center p-6 pointer-events-none">
          <Image
            src="/images/suite logo technical_white.png"
            alt="Superadmission Suite"
            width={480}
            height={140}
            priority
            unoptimized
            className="w-[68%] max-w-[420px] h-auto object-contain"
          />
        </div>
      </div>

      {/* ─── SECTION 1: DASHBOARD ─── */}
      <section id="dashboard" className="mb-14 scroll-mt-20">
        <p className="text-[14px] text-gray-600 leading-relaxed font-normal mb-6">
          {hi
            ? "Dashboard सभी supported counselling streams को एक ही workspace में लाता है। Students हर counselling की progress देख सकते हैं, recent activity चेक कर सकते हैं, अपने सभी documents देख सकते हैं और choice filling जारी रख सकते हैं।"
            : "Dashboard brings supported counselling streams into single workspace. Students can review each counselling's progress , check recent activity, see all their documents, and continue to choice filling."}
        </p>

        <div className="border-t border-gray-100 my-6" />

        {/* Feature List */}
        <div className="space-y-4 mb-6">
          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <PiKey className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-900" />
            <strong className="font-semibold text-gray-950">Single Sign On (SSO):</strong>{" "}
            {hi ? (
              <>
                अपने{" "}
                <Image
                  src="/images/Aadhaar_Logo.svg.png"
                  alt="Aadhaar"
                  width={22}
                  height={15}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-1"
                />{" "}
                Aadhaar से sign in करें। इसके बाद यह eligible supported counselling streams को पहचानकर counselling switcher bar में दिखाता है, जिससे students एक ही जगह से अपने counselling workspaces के बीच जा सकते हैं। Onboarding के दौरान, students एक बार DigiLocker permission देते हैं ताकि संबंधित authorities द्वारा जारी और verified documents अपने आप आ सकें। वे documents फिर उन counselling processes में उपलब्ध रहते हैं जहाँ उनकी जरूरत होती है।{" "}
              </>
            ) : (
              <>
                sign in using their{" "}
                <Image
                  src="/images/Aadhaar_Logo.svg.png"
                  alt="Aadhaar"
                  width={22}
                  height={15}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-1"
                />{" "}
                Aadhaar. Then identifies eligible supported counselling streams and displays them in the counselling switcher bar, so students can move between their counselling workspaces from one place. During onboarding, students give digilocker permission once to fetch available documents issued and verified by the relevant authorities. Those documents are then available for the counselling processes that require them.{" "}
              </>
            )}
            <PreviewScreenshot alt="Single Sign On Preview" />
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <PiBatteryEmpty className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-900" />
            <strong className="font-semibold text-gray-950">Counselling Switcher:</strong>{" "}
            {hi ? (
              <>
                Aadhaar-based sign-in के बाद, eligible supported counselling streams counselling switcher bar में दिखते हैं। Students किसी भी counselling को चुनकर उसकी{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiSpinnerGap className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> progress
                </span>,{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiHourglassMedium className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> requirements
                </span>,{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiLadder className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> activity
                </span> और{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiRowsPlusBottom className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> saved choices
                </span>{" "}
                देख सकते हैं।{" "}
                <PreviewScreenshot alt="Counselling Switcher Preview" />{" "}
                दिखने वाले streams student की eligibility और Superadmission से जुड़ी counselling services पर निर्भर करते हैं।
              </>
            ) : (
              <>
                After Aadhaar-based sign-in, eligible supported counselling streams appear in the counselling switcher bar. Students can select a counselling to view its{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiSpinnerGap className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> progress
                </span>,{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiHourglassMedium className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> requirements
                </span>,{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiLadder className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> activity
                </span> and{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiRowsPlusBottom className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> saved choices
                </span>.{" "}
                <PreviewScreenshot alt="Counselling Switcher Preview" />{" "}
                The streams shown depend on the student’s eligibility and the counselling services connected to Superadmission.
              </>
            )}
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <strong className="font-semibold text-gray-950">
              {hi ? "Verified documents लाएँ " : "Fetch verified documents from "}
              <Image
                src="/images/New Digilocker Icon.svg"
                alt="DigiLocker"
                width={18}
                height={18}
                unoptimized
                className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-1"
              />{" "}
              {hi ? "DigiLocker से:" : "DigiLocker:"}
            </strong>{" "}
            {hi ? (
              <>
                Onboarding के दौरान students अपने उपलब्ध{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiFileText className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> documents
                </span>{" "}
                fetch करने के लिए DigiLocker permission देते हैं। इसके बाद Superadmission participating authorities द्वारा जारी academic records और exam documents को eligible counselling processes में उपयोग के लिए एक्सेस कर सकता है। Students यह permission onboarding के दौरान एक बार देते हैं, जो DigiLocker पर उपलब्ध documents और issuer services पर निर्भर करती है।
              </>
            ) : (
              <>
                During onboarding, students give digilocker permission to fetch their available{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiFileText className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> documents
                </span>. Superadmission can then access documents issued by participating authorities, such as academic records and exam documents, for use in eligible counselling processes. Students give this permission once during onboarding, subject to the documents and issuer services available through DigiLocker.
              </>
            )}
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <strong className="font-semibold text-gray-950">
              {hi ? "Admission stages ट्रैक करें:" : "Track admission stages:"}
            </strong>{" "}
            {hi
              ? "Admission stage cards चुनी गई counselling process में student की मौजूदा progress दिखाते हैं। जैसे-जैसे student steps पूरा करता है, status बदलता जाता है। Stream और मौजूदा stage के हिसाब से cards में registration, document verification, choice filling, seat allotment, seat acceptance और reporting शामिल हो सकते हैं। "
              : "Admission stage cards show the student’s current progress in the selected counselling process. Status changes as the student completes steps. Depending on the stream and current stage, cards can include registration, document verification, choice filling, seat allotment, seat acceptance, and reporting. "}
            <PreviewScreenshot alt="Admission Stages Preview" />
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <strong className="font-semibold text-gray-950">
              {hi ? "Activity history:" : "Activity history:"}
            </strong>{" "}
            {hi ? (
              <>
                student की counselling streams में हुए जरूरी actions और updates की सूची दिखाता है। हर entry में यह दिखता है कि क्या हुआ, किस institution या counselling body से जुड़ा है, उसका timestamp क्या है, और एक unique{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiGitCommit className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> commit code
                </span>। किसी entry को खोलकर आप उसका{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiGitBranch className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> source
                </span>,{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiClock className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> time spent
                </span> और{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiClockClockwise className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> update log
                </span>{" "}
                देख सकते हैं। संबंधित actions किसी receipt, choice list या assistant conversation से जुड़ सकते हैं। Students अपनी activity history को{" "}
                <Image
                  src="/images/pdf-svg.svg"
                  alt="PDF"
                  width={16}
                  height={16}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-0.5"
                />{" "}
                PDF में भी export कर सकते हैं।{" "}
              </>
            ) : (
              <>
                lists important actions and updates across the student’s counselling streams. Each entry shows what happened, the related institution or counselling body, its timestamp, and a unique{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiGitCommit className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> commit code
                </span>. Open an entry for details such as its{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiGitBranch className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> source
                </span>,{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiClock className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> time spent
                </span>, and{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiClockClockwise className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> update log
                </span>. Related actions can link to a receipt, choice list, or assistant conversation. Students can also export the activity history to{" "}
                <Image
                  src="/images/pdf-svg.svg"
                  alt="PDF"
                  width={16}
                  height={16}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-0.5"
                />{" "}
                PDF.{" "}
              </>
            )}
            <PreviewScreenshot alt="Activity History Preview" />
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <strong className="font-semibold text-gray-950">All documents:</strong>{" "}
            {hi
              ? "All Documents में identity documents, academic records, exam scorecards और counselling certificates एक जगह व्यवस्थित रहते हैं। किसी document का issuer, details, verification status और activity history देखने के लिए उसे चुनें। उपलब्ध actions document के अनुसार बदलते हैं। "
              : "All Documents organizes identity documents, academic records, exam scorecards, and counselling certificates. Select a document to view its issuer, details, verification status, and activity history. Available actions depend on the document. "}
            <PreviewScreenshot alt="All Documents Preview" />
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <strong className="font-semibold text-gray-950">
              {hi ? "College choices भरें और व्यवस्थित करें:" : "Fill and organize college choices:"}
            </strong>{" "}
            {hi ? (
              <>
                Choice Filling चुनी गई counselling stream के लिए उपलब्ध colleges और programs को student की ranked preference list के साथ दिखाता है। Options को{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiMagnifyingGlass className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> Search
                </span> और{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiFunnel className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> filter
                </span> करें,{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiPlusMinus className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> programs जोड़ें
                </span>,{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiRowsPlusTop className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> choices का क्रम बदलें
                </span> और{" "}
                <Image
                  src="/images/google-sheets-icon.svg"
                  alt="Google Sheets"
                  width={16}
                  height={16}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-0.5"
                />{" "}
                list download करें। बदलाव अपने आप save हो जाते हैं।{" "}
              </>
            ) : (
              <>
                Choice Filling shows colleges and programs available for the selected counselling stream alongside the student’s ranked preference list.{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiMagnifyingGlass className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> Search
                </span> and{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiFunnel className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> filter
                </span> the options,{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiPlusMinus className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> add programs
                </span>,{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiRowsPlusTop className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> reorder choices
                </span>, and{" "}
                <Image
                  src="/images/google-sheets-icon.svg"
                  alt="Google Sheets"
                  width={16}
                  height={16}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-0.5"
                />{" "}
                download the list. Changes autosave.{" "}
              </>
            )}
            <PreviewScreenshot alt="Choice Filling Preview" />
          </div>
        </div>
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* ─── SECTION 2: ADMISSIONS INTELLIGENCE ASSISTANT ─── */}
      <section id="assistant" className="mb-14 scroll-mt-20">
        <div className="mb-3.5">
          <Image
            src="/images/PraveshAI Logo_new.png"
            alt="PraveshAI"
            width={140}
            height={26}
            className="h-[25px] w-auto object-contain object-left"
            style={{ objectPosition: "left center" }}
            priority
          />
        </div>
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-gray-950 leading-tight mb-2.5">
          {hi ? "Domain-Grounded Agentic AI" : "Domain-Grounded Agentic AI"}
        </h2>
        <p className="text-[14px] text-gray-600 leading-relaxed mb-6 font-normal">
          {hi
            ? "PraveshAI एक domain-specific admissions intelligence system है जो student profiles, verified counselling data, भारतीय admission rules और intelligent workflows को एक साथ लाता है, ताकि students अपने options का आकलन कर सकें, allotment scenarios को simulate कर सकें, documentation संभाल सकें और पूरे college admission process में सही निर्णय ले सकें।"
            : "PraveshAI is a domain-specific admissions intelligence system that brings together student profiles, verified counselling data, Indian admission rules and intelligent workflows to help students assess their options, simulate allotment scenarios, manage documentation and make informed decisions throughout the college admission process."}
        </p>

        {/* Assistant Core Capabilities */}
        <div className="space-y-4 mb-8">
          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <Sparkles className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">
              {hi ? "Personalised Admissions Guidance:" : "Personalised Admissions Guidance:"}
            </strong>{" "}
            {hi ? (
              <>
                यह student की{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiMedal className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> rank
                </span>, exam scores,{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <SlidersHorizontal className="inline-block w-[1.05em] h-[1.05em] align-[-0.15em] text-gray-800" /> category
                </span>, domicile, counselling stream और{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <ListChecks className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> saved preferences
                </span>{" "}
                का उपयोग करके eligibility की जाँच करता है, colleges की तुलना करता है और उनके नवीनतम profile व उपलब्ध admission data के आधार पर सही अगले कदम सुझाता है।{" "}
              </>
            ) : (
              <>
                Uses the student&apos;s{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiMedal className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> rank
                </span>, exam scores,{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <SlidersHorizontal className="inline-block w-[1.05em] h-[1.05em] align-[-0.15em] text-gray-800" /> category
                </span>, domicile, counselling stream and{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <ListChecks className="inline-block w-[1.1em] h-[1.1em] align-[-0.15em] text-gray-800" /> saved preferences
                </span>{" "}
                to assess eligibility, compare colleges and suggest relevant next steps based on their latest profile and available admission data.{" "}
              </>
            )}
            <PreviewScreenshot alt="Personalised Admissions Guidance Preview" />
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <GitBranch className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">Seat Allocation Simulation &amp; Scenario Analysis:</strong>{" "}
            {hi ? (
              <>
                यह assistant Superadmission के seat allocation simulator के साथ मिलकर{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <Layers className="inline-block w-[1.05em] h-[1.05em] align-[-0.15em] text-gray-800" /> counselling round
                </span>{" "}
                के अनुसार संभावित allotments समझाता है—जिसमें provisional seat, लागू fee और वे higher preferences शामिल हैं जो पहुँच में आ सकती हैं। यह अलग rank, choice order या{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <Shuffle className="inline-block w-[1.05em] h-[1.05em] align-[-0.15em] text-gray-800" /> Float, Slide, और Freeze
                </span>{" "}
                विकल्पों के scenarios की तुलना भी कर सकता है।{" "}
              </>
            ) : (
              <>
                The assistant works with Superadmission’s seat allocation simulator to explain possible allotments by{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <Layers className="inline-block w-[1.05em] h-[1.05em] align-[-0.15em] text-gray-800" /> counselling round
                </span>, including the provisional seat, applicable fee, and higher preferences that may remain in reach. It can also compare scenarios involving a different rank, choice order, or{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <Shuffle className="inline-block w-[1.05em] h-[1.05em] align-[-0.15em] text-gray-800" /> Float, Slide, and Freeze
                </span>{" "}
                decision.{" "}
              </>
            )}
            <PreviewScreenshot alt="Seat Allocation Simulation Preview" />
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <PiListNumbers className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">Draft choice lists:</strong>{" "}
            {hi ? (
              <>
                Student की profile, प्राथमिकताओं और संबंधित counselling data के आधार पर assistant समीक्षा के लिए एक सुझाई गई choice list तैयार कर सकता है। Students उस draft को{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <Download className="inline-block w-[1.05em] h-[1.05em] align-[-0.15em] text-gray-800" /> download
                </span>{" "}
                कर सकते हैं और Choice Filling workspace में preferences डालने से पहले परिवार के साथ चर्चा कर सकते हैं। यह draft आपकी saved choice list को नहीं बदलता।{" "}
              </>
            ) : (
              <>
                Based on the student’s profile, priorities, and relevant counselling data, the assistant can prepare a suggested choice list for review. Students can{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <Download className="inline-block w-[1.05em] h-[1.05em] align-[-0.15em] text-gray-800" /> download
                </span>{" "}
                the draft and discuss it with family before deciding whether to enter those preferences in the Choice Filling workspace. The draft does not change the saved choice list.{" "}
              </>
            )}
            <PreviewScreenshot alt="Draft Choice Lists Preview" />
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <ScanText className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">OCR and Intelligent Document Processing (IDP):</strong>{" "}
            {hi ? (
              <>
                Students विश्लेषण के लिए scorecards, certificates, college brochures या seat matrices अपलोड कर सकते हैं।{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <FileSearch className="inline-block w-[1.05em] h-[1.05em] align-[-0.15em] text-gray-800" /> OCR
                </span>{" "}
                इन documents से text और जरूरी data निकालता है, जबकि IDP उस जानकारी को वर्गीकृत और व्यवस्थित करके जरूरी fields की पहचान करता है, certificate dates की जाँच करता है, उपलब्ध cutoff data से तुलना करता है और समीक्षा के लिए{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <AlertCircle className="inline-block w-[1.05em] h-[1.05em] align-[-0.15em] text-gray-800" /> छूटी हुई या गलत जानकारी
                </span>{" "}
                को चिह्नित करता है।{" "}
              </>
            ) : (
              <>
                Students can upload scorecards, certificates, college brochures or seat matrices for analysis.{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <FileSearch className="inline-block w-[1.05em] h-[1.05em] align-[-0.15em] text-gray-800" /> OCR
                </span>{" "}
                extracts text and relevant data from these documents, while IDP classifies, structures and interprets the extracted information to identify required fields, verify certificate dates, compare details with available cutoff data and{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <AlertCircle className="inline-block w-[1.05em] h-[1.05em] align-[-0.15em] text-gray-800" /> flag missing
                </span>, inconsistent or potentially incorrect information for review.{" "}
              </>
            )}
            <PreviewScreenshot alt="OCR and IDP Preview" />
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <BookOpen className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">Document and rule guidance:</strong>{" "}
            {hi
              ? "Assistant document के status और उपलब्ध counselling जानकारी का उपयोग करके eligibility, quotas, certificate rules और verification steps जैसी शर्तें समझा सकता है। यह student की जाँच के लिए अधूरी या अस्पष्ट जानकारी को भी पहचान सकता है। "
              : "The assistant can use document statuses and available counselling information to explain requirements such as eligibility, quotas, certificate rules, and verification steps. It can identify missing or unclear details for the student to check. "}
            <PreviewScreenshot alt="Document and Rule Guidance Preview" />
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <Mail className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">Email drafting with connected services:</strong>{" "}
            {hi ? (
              <>
                Assistant document verification, लंबित certificates, fee reconciliation, quota mapping या portal से जुड़ी समस्याओं के लिए emails तैयार कर सकता है। Student की अनुमति से, यह{" "}
                <Image
                  src="/images/Gmail_icon_(2020).svg.webp"
                  alt="Gmail"
                  width={16}
                  height={16}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-1"
                />{" "}
                Gmail /{" "}
                <Image
                  src="/images/Mail_(iOS).svg.webp"
                  alt="Apple Mail"
                  width={16}
                  height={16}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-1"
                />{" "}
                Mail जैसी connected services का उपयोग करके समीक्षा के लिए draft तैयार करता है। Student खुद समीक्षा करके email भेजता है।
              </>
            ) : (
              <>
                The assistant can prepare emails about document verification, pending certificates, fee reconciliation, quota mapping, or portal issues. With the student’s permission, it can use connected services such as{" "}
                <Image
                  src="/images/Gmail_icon_(2020).svg.webp"
                  alt="Gmail"
                  width={16}
                  height={16}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-1"
                />{" "}
                Gmail /{" "}
                <Image
                  src="/images/Mail_(iOS).svg.webp"
                  alt="Apple Mail"
                  width={16}
                  height={16}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-1"
                />{" "}
                Mail to prepare a draft for review. The student reviews and sends the email.
              </>
            )}
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <CalendarCheck className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">Calendar and task planning:</strong>{" "}
            {hi ? (
              <>
                Connected services की अनुमति के साथ, assistant{" "}
                <Image
                  src="/images/Google_Calendar_icon_(2020).svg.svg"
                  alt="Google Calendar"
                  width={16}
                  height={16}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-1"
                />{" "}
                Google Calendar या{" "}
                <Image
                  src="/images/microsoft-to-do.svg"
                  alt="Microsoft To-Do"
                  width={16}
                  height={16}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-1"
                />{" "}
                Microsoft To-Do में counselling deadlines और अगले कदमों को व्यवस्थित करने में मदद कर सकता है। Students प्रस्तावित तारीखों या tasks की समीक्षा करते हैं और जुड़ने से पहले अनुमति देते हैं।
              </>
            ) : (
              <>
                With permission to use connected services, the assistant can help organize counselling deadlines and next steps in{" "}
                <Image
                  src="/images/Google_Calendar_icon_(2020).svg.svg"
                  alt="Google Calendar"
                  width={16}
                  height={16}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-1"
                />{" "}
                Google Calendar or{" "}
                <Image
                  src="/images/microsoft-to-do.svg"
                  alt="Microsoft To-Do"
                  width={16}
                  height={16}
                  unoptimized
                  className="inline-block h-[1.15em] w-auto align-[-0.2em] mx-1"
                />{" "}
                Microsoft To-Do. Students review the proposed dates or tasks and authorize any changes before they are added.
              </>
            )}
          </div>

          <div className="w-10 h-px bg-gray-200/90" />

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <ShieldCheck className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">Student-controlled actions:</strong>{" "}
            {hi ? (
              <>
                Assistant choice list और अन्य workspace actions में बदलाव सुझा सकता है। यह प्रस्तावित बदलाव समझाता है और student की मंजूरी का इंतजार करता है। Preferences को हटाने या साफ करने के लिए{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiPassword className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] text-gray-800" /> PIN
                </span>{" "}
                पुष्टि आवश्यक है।{" "}
              </>
            ) : (
              <>
                The assistant can suggest updates to a choice list and other workspace actions. It explains the proposed change and waits for the student’s approval. Clearing or deleting preferences requires{" "}
                <span className="text-gray-900 font-medium inline-flex items-center gap-0.5">
                  <PiPassword className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] text-gray-800" /> PIN
                </span>{" "}
                confirmation.{" "}
              </>
            )}
            <PreviewScreenshot alt="Student-Controlled Actions Preview" />
          </div>
        </div>

        {/* Sub-section: How Built Differently Than General AI */}
        <div className="p-5 rounded-[4px] border border-gray-200/90 bg-gray-50/50">
          <h3 className="text-[15px] font-medium text-gray-950 mb-2 tracking-tight">
            {hi
              ? "Superadmission AI Assistance, General AI से अलग कैसे बनाया गया है"
              : "How Superadmission AI Assistance Is Built Differently Than General AI"}
          </h3>
          <p className="text-[14px] text-gray-600 leading-relaxed mb-4 font-normal">
            {hi
              ? "General-purpose chatbots इंटरनेट पर किसी भी सवाल का जवाब देने के लिए बने होते हैं और जानकारी अधूरी होने पर अक्सर अंदाज़ा लगा लेते हैं। हम AI assistance को specialised LLMs, verified data sources, structured knowledge bases और controlled AI workflows के साथ एक domain-locked admission agent के रूप में तैयार कर रहे हैं:"
              : "General-purpose chatbots are built to answer anything on the internet and often guess when information is incomplete. We are architecting AI assistance as a purpose-built, domain-locked admission agent using specialised LLMs, verified data sources, structured knowledge bases and controlled AI workflows:"}
          </p>

          <div className="space-y-3.5">
            <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
              <Database className="inline-block w-[1.1em] h-[1.1em] align-[-0.18em] mr-1.5 text-gray-900" />
              <strong className="text-gray-950 font-semibold">
                {hi ? "केवल Verified Data पर आधारित जवाब:" : "Answers Based Only on Verified Data:"}
              </strong>{" "}
              {hi
                ? "General-purpose LLMs के विपरीत—जो cutoffs, eligibility या admission शर्तों का गलत अंदाज़ा लगा सकते हैं या पुरानी web scrapes पर निर्भर रहते हैं—हमारा AI assistant सीधे verified databases और आधिकारिक admission sources से जानकारी प्राप्त करता है। यह college profiles, seat matrices, fee structures, cutoffs, eligibility और counselling updates पर सटीक मार्गदर्शन देता है।"
                : "Unlike general-purpose LLMs that may hallucinate cutoffs, eligibility criteria or admission requirements, or rely on outdated web scrapes, our AI assistant retrieves information directly from verified databases and official admission sources. Through structured data retrieval and source-grounded responses, it delivers reliable guidance on college profiles, seat matrices, fee structures, cutoffs, eligibility criteria and counselling updates."}
            </div>

            <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
              <Lock className="inline-block w-[1.1em] h-[1.1em] align-[-0.18em] mr-1.5 text-gray-900" />
              <strong className="text-gray-950 font-semibold">Zero Unauthorized Actions:</strong>{" "}
              {hi
                ? "AI assistant बिना अनुमति के कोई काम नहीं करता। चाहे calendar अपडेट करना हो, email ड्राफ्ट करना हो, college preferences व्यवस्थित करनी हों या admission deadlines ट्रैक करनी हों—इसके AI workflows स्पष्ट permission controls और human-in-the-loop approval के साथ काम करते हैं।"
                : "The AI assistant never acts without permission. Whether updating a calendar, drafting an email, organising college preferences or tracking admission deadlines, its AI workflows operate with explicit permission controls and human-in-the-loop approval, waiting for student consent before executing any action through connected tools or integrations."}
            </div>

            <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
              <BookOpenCheck className="inline-block w-[1.1em] h-[1.1em] align-[-0.18em] mr-1.5 text-gray-900" />
              <strong className="text-gray-950 font-semibold">100% Domain-Locked to Education:</strong>{" "}
              {hi
                ? "सख्त system-level guardrails, domain-specific prompting और नियंत्रित सीमाओं के साथ तैयार, यह AI assistant केवल higher education, college admissions और counselling से जुड़े सवालों तक सीमित रहता है, जिससे अनुभव केंद्रित, सुरक्षित और बिना भटकाव के रहता है।"
                : "Engineered with strict system-level guardrails, domain-specific prompting and controlled response boundaries, the AI assistant is restricted to higher education, college admissions and counselling-related queries, keeping the experience focused, safe and distraction-free."}
            </div>

            <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
              <Scale className="inline-block w-[1.1em] h-[1.1em] align-[-0.18em] mr-1.5 text-gray-900" />
              <strong className="text-gray-950 font-semibold">Trained on Indian Reservation &amp; Counselling Rules:</strong>{" "}
              {hi
                ? "भारत के जटिल admission और reservation ढाँचों—जैसे vertical व horizontal reservations, category-wise seat allocation, reservation rosters, domicile नियम, state बनाम All India Quota, institutional quotas, seat conversion rules, merit lists, choice filling व locking, multi-round counselling, float/slide/freeze और stray vacancy rounds—को समझने के लिए विशेष रूप से प्रशिक्षित।"
                : "Purpose-trained to understand India's complex admission and reservation frameworks, including vertical and horizontal reservations, category-wise seat allocation, reservation rosters, domicile requirements, state vs. All India Quota, institutional quotas, seat conversion rules, merit lists, rank-based allotment, choice filling and locking, multi-round counselling, sliding, upgradation, float and freeze options, and stray vacancy rounds. This domain-specific rule understanding helps address admission scenarios that general-purpose LLMs routinely misinterpret."}
            </div>

            <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
              <Compass className="inline-block w-[1.1em] h-[1.1em] align-[-0.18em] mr-1.5 text-gray-900" />
              <strong className="text-gray-950 font-semibold">Unbiased Advice With Clear Reasoning:</strong>{" "}
              {hi
                ? "Paid college promotions, sponsored rankings या lead-generation कमीशन से पूरी तरह मुक्त—हर सुझाव केवल student की merit, exam rank, category, eligibility, preferences और verified admission rules पर आधारित होता है, और हर सुझाव के पीछे स्पष्ट तर्क दिया जाता है।"
                : "Free from paid college promotions, sponsored rankings or lead-generation incentives, every AI-generated suggestion is based strictly on students' merit, entrance exam ranks, category, eligibility, preferences and verified admission rules. Recommendations consider previous-year closing ranks, category-wise cutoffs, seat availability, college preferences and counselling patterns, with clear reasoning behind every suggestion rather than opaque AI-generated rankings or promotional recommendations."}
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* ─── SECTION 3: DIGITAL SPOT ROUND ─── */}
      <section id="spot-round" className="mb-14 scroll-mt-20">
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-gray-950 leading-tight mb-2.5">
          Fully Digital Spot/Mop-Up Rounds
        </h2>
        <p className="text-[14px] text-gray-600 leading-relaxed mb-5 font-normal">
          {hi
            ? "College counselling प्रक्रियाओं में spot rounds को पूरी तरह digital तरीके से संचालित करने का एक सिस्टम—जिसमें online participation, live seat availability, real-time allotment tracking और timestamped admission records शामिल हैं।"
            : "A fully digital system for conducting spot rounds across college counselling processes, with online participation, live seat availability, real-time allotment tracking and timestamped admission records."}
        </p>
        <p className="text-[14px] text-gray-600 leading-relaxed mb-5 font-normal">
          {hi
            ? "Spot rounds नियमित counselling समाप्त होने के बाद खाली बची सीटों को भरने के लिए होते हैं। लेकिन आज भी ज्यादातर spot rounds में college campuses पर शारीरिक रूप से उपस्थित होना पड़ता है, जिससे students को केवल भाग लेने के लिए original documents और Demand Drafts (DDs) लेकर दूसरे शहरों की यात्रा करनी पड़ती है। हम इस physical reporting की निर्भरता को खत्म करने की दिशा में काम कर रहे हैं।"
            : "Spot rounds fill seats that remain vacant after regular counselling ends. However, most spot rounds still require physical attendance at college campuses, forcing students to travel across cities with original documents and Demand Drafts (DDs) just to participate. We are working towards eliminating this dependency on physical reporting."}
        </p>

        <h3 className="text-[15px] font-medium text-gray-950 mb-3 tracking-tight">
          {hi ? "Digital Spot Round क्या प्रदान करता है" : "What Digital Spot Round offers"}
        </h3>

        {/* ─── BLURRED CONTENT (Borderless, no overlay dialogue) ─── */}
        <div className="my-5 select-none filter blur-[4.5px] opacity-40 pointer-events-none space-y-4">
          <div className="space-y-2 text-[14px] text-gray-600 leading-relaxed font-normal">
            <p>
              <strong className="font-semibold text-gray-950">Live Seat Matrix:</strong>{" "}
              Automatic updates to vacant seats, category-wise availability and allotments throughout the spot round.
            </p>
            <p>
              <strong className="font-semibold text-gray-950">Real-Time Applicant Tracking:</strong>{" "}
              Live queue position, application status, eligibility and allotment updates through a student dashboard.
            </p>
            <p>
              <strong className="font-semibold text-gray-950">Timestamped Audit Log:</strong>{" "}
              Time-recorded allocation decisions, status changes and admission confirmations for complete traceability.
            </p>
            <p>
              <strong className="font-semibold text-gray-950">Remote Participation:</strong>{" "}
              Online registration, document verification, applicant participation and seat acceptance without mandatory physical reporting.
            </p>
          </div>

          <div className="pt-3 border-t border-gray-200">
            <h4 className="font-medium text-gray-950 text-[14px] mb-1.5">
              Our Work Towards Implementation
            </h4>
            <p className="text-[13.5px] text-gray-600 leading-relaxed font-normal">
              We are extensively researching how fully digital spot rounds can be implemented across different state, national and institutional counselling systems. This includes studying variations in counselling regulations, reservation policies, vacancy reporting, applicant eligibility, merit-based prioritisation, seat allocation, payment confirmation and admission validation.
            </p>
            <p className="text-[13.5px] text-gray-600 leading-relaxed font-normal mt-2">
              Our work involves developing a common operational framework that can accommodate different counselling rules without compromising the requirements of individual authorities. We are also examining the regulatory changes, institutional coordination, government integrations and administrative support necessary to implement this system at scale.
            </p>
            <p className="text-[13.5px] text-gray-600 leading-relaxed font-normal mt-2">
              The objective is to make digital spot rounds viable across India&apos;s wider admission ecosystem, rather than restricting the solution to a few examinations or individual counselling authorities.
            </p>
          </div>
        </div>

        {/* Post-Blur Explanatory Note (Borderless) with Aashrut Signature & Seamless Blended Artwork */}
        <div className="mt-6 w-full bg-white">
          <div className="pt-2 pb-5 bg-white">
            <div className="space-y-3 text-[13.5px] leading-[1.7] text-gray-600 font-normal max-w-[610px]">
              <p>
                {hi
                  ? "हमने अभी Digital Spot Rounds को जानबूझकर छिपाकर रखा है क्योंकि हम किसी विचार को तब तक तैयार feature के रूप में नहीं दिखाना चाहते जब तक उस पर पूरा काम न हो जाए। भारत की अलग-अलग counselling प्रणालियों में इसे संभव बनाने के लिए उनके नियमों, प्रक्रियाओं और तकनीकी आवश्यकताओं पर गहन शोध की जरूरत है। हम इन अंतर को समझने, चुनौतियों को सुलझाने और ऐसा सिस्टम बनाने में समय दे रहे हैं जो वास्तव में काम करे। यह एक दीर्घकालिक प्रयास है, और हम इसे जल्दबाज़ी में लाने के बजाय सही तरीके से बनाना चाहते हैं।"
                  : "We've intentionally kept Digital Spot Rounds hidden for now because we don't want to present an idea as a finished feature when there is still so much work to do. Making this possible across India's different counselling systems requires extensive research into their rules, procedures and technical requirements. We're taking the time to understand these differences, work through the challenges and build something that can genuinely work. It's a long-term effort, and we'd rather get it right than rush it out."}
              </p>
              <p className="text-gray-950 font-medium">
                {hi
                  ? "अगर आपको लगता है कि आप किसी भी तरह हमारी मदद कर सकते हैं, किसी ऐसे व्यक्ति को जानते हैं जिससे हमें जुड़ना चाहिए, या आपके पास कोई उपयोगी सरकारी संपर्क है, तो कृपया बेझिझक संपर्क करें। हम हमेशा पूछने, सीखने और सही लोगों के साथ मिलकर काम करने के लिए तैयार हैं।"
                  : "If you think you can help us in any way, know someone we should connect with, or have a government contact who could be useful, please feel free to reach out. We're always open to asking, learning and finding the right people to work with."}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-gray-200/70 flex items-center gap-3.5 max-w-[610px]">
              <Image
                src="/images/Aashrut.jpeg"
                alt="Aashrut Sharma"
                width={40}
                height={40}
                unoptimized
                className="w-10 h-10 rounded-full object-cover border border-gray-200 shrink-0"
              />
              <div className="flex flex-col leading-snug">
                <span className="text-[13.5px] font-semibold text-gray-950">
                  Aashrut Sharma
                </span>
                <span className="text-[12px] font-normal text-gray-500">
                  Product &amp; Strategy | Co-founder
                </span>
                <a
                  href="mailto:aashrut@superadmission.com"
                  className="text-[12px] font-normal text-gray-700 hover:text-gray-950 underline-offset-2 hover:underline mt-0.5 w-fit"
                >
                  aashrut@superadmission.com
                </a>
              </div>
            </div>
          </div>

          <div
            className="relative w-full -mt-3 overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 22%, black 88%, transparent 100%), linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
              maskComposite: "intersect",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 22%, black 88%, transparent 100%), linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
              WebkitMaskComposite: "source-in",
            }}
          >
            <Image
              src="/images/overview-clean-4.jpg"
              alt="Garden Pavilion"
              width={1376}
              height={768}
              className="w-full h-auto block"
            />
          </div>
        </div>
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* ─── SECTION 4: MANIFEST COLLEGE REPOSITORY ─── */}
      <section id="repository" className="mb-14 scroll-mt-20">
        <div className="mb-3.5">
          <Image
            src="/images/Manifest_Logo_Black (For Light Mode).png"
            alt="Manifest"
            width={200}
            height={34}
            unoptimized
            className="h-[30px] w-auto object-contain object-left"
            priority
          />
        </div>
        <p className="text-[14px] text-gray-600 leading-relaxed mb-6 font-normal">
          {hi
            ? "Superadmission की information और database layer—भारत के सभी degree-granting higher education institutions का एक संकलित, open-source repository, जो संस्थागत जानकारी, admission data और academic विवरणों को एक सुलभ मंच पर लाता है।"
            : "The information and database layer of Superadmission, a cumulative, open-source repository of all degree-granting higher education institutions in India, bringing institutional information, admission data and academic details together on one accessible platform."}
        </p>

        <RepositoryBreakdownChart />

        {/* Repository Core Features */}
        <div className="space-y-4">
          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <Building2 className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">Institutional Profiles:</strong>{" "}
            {hi
              ? "हर college profile में 80+ structured data fields होंगे—जिनमें institutional overview, admissions, courses और fees, cutoffs, placements, faculty, infrastructure, hostels, scholarships, rankings, accreditation, photo galleries, contact details और FAQs शामिल हैं। जानकारी सख्ती से आधिकारिक सरकारी databases और सीधे संस्थानों से ली जाएगी, जिसमें सत्यापन, सटीकता और नियमित अपडेट पर जोर होगा।"
              : "Each college profile will contain 80+ structured data fields covering institutional overview, admissions, courses and fees, cutoffs, placements, faculty, infrastructure, hostels, scholarships, rankings, accreditation, photo galleries, contact details and FAQs. Information will be sourced strictly from official government databases and directly from the institutions themselves, with an emphasis on verification, accuracy and regular updates."}
          </div>

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <Scale className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">Centralised Admission Rules:</strong>{" "}
            {hi
              ? "अलग-अलग college websites, सरकारी पोर्टल और counselling authorities पर बिखरी हुई महत्वपूर्ण admission जानकारी को एक व्यवस्थित और सुलभ repository में समेकित किया जाएगा—जिसमें eligibility criteria, reservation नियम, institutional admission policies, category-wise शर्तें और course-specific नियम शामिल हैं।"
              : "Critical admission information currently scattered across individual college websites, government portals and counselling authorities will be consolidated into a structured and accessible repository. This includes eligibility criteria, reservation regulations, institutional admission policies, category-wise requirements, course-specific rules and other institutional business rules relevant to the admission process."}
          </div>

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <Award className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">Independent &amp; Unbiased Information:</strong>{" "}
            {hi
              ? "यह repository paid rankings, sponsored placements या lead-generation commissions स्वीकार नहीं करेगा। Fees, accreditation, placement records और अन्य विवरण बिना किसी प्रचार या paid visibility के पारदर्शी रूप से प्रस्तुत किए जाएंगे, ताकि students और परिवार सही तुलना और निर्णय कर सकें।"
              : "The repository will not accept paid rankings, sponsored placements or lead-generation commissions. Institutional information, including fees, accreditation, placement records and other relevant details, will be presented transparently, without paid visibility or promotional influence, allowing students and families to make informed comparisons and decisions."}
          </div>

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <Database className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">Verified Data Layer for AI Assistance:</strong>{" "}
            {hi
              ? "यह repository Superadmission AI assistant के लिए आधारभूत institutional knowledge base के रूप में भी काम करेगा। इसका structured और verified data information retrieval, college comparisons, eligibility checks और admission recommendations को सहारा देगा, ताकि AI-generated मार्गदर्शन असत्यापित web content के बजाय विश्वसनीय जानकारी पर आधारित हो।"
              : "The repository will also serve as the underlying institutional knowledge base for the Superadmission AI assistant. Its structured and verified data will support information retrieval, college comparisons, eligibility checks and admission recommendations, ensuring that AI-generated guidance is grounded in reliable institutional information rather than unverified web content."}
          </div>

          <div className="text-[14px] text-gray-600 leading-relaxed font-normal">
            <Cpu className="inline-block w-[1.15em] h-[1.15em] align-[-0.18em] mr-1.5 text-gray-800" />
            <strong className="font-semibold text-gray-950">AI &amp; Agent-Accessible Infrastructure:</strong>{" "}
            {hi
              ? "इस repository को AI-readable और agent-friendly बनाया जाएगा, ताकि अधिकृत AI agents, search systems और automated research tools structured data formats के जरिए संस्थागत जानकारी को आसानी से खोज और प्रोसेस कर सकें।"
              : "The repository will be structured to be AI-readable and agent-friendly, allowing authorised AI agents, search systems and automated research tools to discover, access, retrieve and process institutional information through structured data formats and machine-readable content. This will make institutional information easier to index, compare and retrieve programmatically, extending its accessibility beyond conventional website browsing."}
          </div>
        </div>
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* ─── FOOTER ─── */}
      <div>
        <Footer />
      </div>
    </div>
  );
}
