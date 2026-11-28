"use client";

import Link from "next/link";
import Image from "next/image";
import Footer from "@/components/Footer";
import GerProjectionChart from "@/components/GerProjectionChart";
import ReservationFlowDiagram from "@/components/ReservationFlowDiagram";
import SeatWastageDonutChart from "@/components/SeatWastageDonutChart";
import InstitutionGrowthChart from "@/components/InstitutionGrowthChart";
import ParticleMask from "@/components/ParticleMask";
import AgentMarkdownView from "@/components/AgentMarkdownView";
import { STATE_OF_ADMISSIONS_MDX } from "@/lib/page-mdx";
import { Search } from "lucide-react";
import { useViewMode } from "@/lib/view-mode";

export default function ResearchPage() {
  const { mode, lang } = useViewMode();
  const hi = lang === "hi";

  if (mode === "agent") {
    return <AgentMarkdownView content={STATE_OF_ADMISSIONS_MDX} />;
  }

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-gray-950 leading-tight">
          {hi
            ? "भारतीय उच्च शिक्षा Admissions का Open Socio-Academic अवलोकन"
            : "Open Socio-Academic overview of Indian Higher Education Admissions"}
        </h1>
      </div>

      {/* SECTION 1: BENCHMARKS */}
      <section id="benchmarks" className="mb-12 scroll-mt-20">
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-gray-950 mb-5">
          {hi
            ? "Admission authorities को परिभाषित करने वाले आंकड़े"
            : "Numbers defining the admission authorities"}
        </h2>

        {/* 4 Stat Tiles with crisp 4px corners */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-gray-200/90 rounded-[4px] divide-y sm:divide-y-0 sm:divide-x divide-gray-200/90 bg-white shadow-2xs relative">
          <div className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline gap-1 mb-1.5">
                <span className="text-3xl font-medium text-[#9e790d] tracking-tight">
                  64,756
                </span>
                <a
                  href="#source-aishe"
                  title="View citation in Sources"
                  className="text-gray-400 hover:text-[#9e790d] text-xs font-mono ml-0.5 inline-flex items-center no-underline transition-colors"
                >
                  ↓
                </a>
              </div>
              <h3 className="text-[13px] font-medium text-gray-950 mb-1 leading-snug">
                {hi ? "पंजीकृत संस्थान" : "Registered institutions"}
              </h3>
              <p className="text-[11px] text-gray-500 leading-relaxed font-normal">
                {hi
                  ? "1,289 universities, 48,246 colleges और 15,221 standalone institutions। AISHE 2023-24।"
                  : "1,289 universities, 48,246 colleges and 15,221 standalone institutions. AISHE 2023-24."}
              </p>
            </div>
          </div>

          <div className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline gap-1 mb-1.5">
                <span className="text-3xl font-medium text-[#9e790d] tracking-tight whitespace-nowrap">
                  4.46 Cr
                </span>
              </div>
              <h3 className="text-[13px] font-medium text-gray-950 mb-1 leading-snug">
                {hi ? "नामांकित Students" : "Students enrolled"}
              </h3>
              <p className="text-[11px] text-gray-500 leading-relaxed font-normal">
                {hi ? "2022-23 में उच्च शिक्षा में। AISHE।" : "In higher education in 2022-23. AISHE."}
              </p>
            </div>
          </div>

          <div className="p-5 flex flex-col justify-between relative group">
            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-medium text-[#9e790d] tracking-tight">
                    40+
                  </span>
                  <a
                    href="#source-authorities"
                    title="View citation in Sources"
                    className="text-gray-400 hover:text-[#9e790d] text-xs font-mono ml-0.5 inline-flex items-center no-underline transition-colors"
                  >
                    ↓
                  </a>
                </div>
                <span className="text-[10px] font-mono text-[#9e790d] bg-amber-50 border border-amber-200/80 px-1 py-0.2 rounded cursor-help">
                  ⓘ
                </span>
              </div>
              <h3 className="text-[13px] font-medium text-gray-950 mb-1 leading-snug">
                Counselling authorities
              </h3>
              <p className="text-[11px] text-gray-500 leading-relaxed font-normal">
                {hi
                  ? "केंद्रीय और राज्य निकाय जो seat allocation चलाते हैं।"
                  : "Central and state bodies that run seat allocation."}
              </p>
            </div>

            {/* Hover Pop-up Card */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2.5 hidden group-hover:block z-40 w-80 sm:w-[380px] max-w-[calc(100vw-2rem)] pointer-events-none">
              <div className="bg-[#9e790d] text-white rounded-[4px] p-3.5 text-[11.5px] leading-relaxed shadow-xl border border-[#84650a] animate-fadeIn font-normal">
                <div className="mb-2 flex items-center gap-2">
                  <Search className="w-3.5 h-3.5 text-white shrink-0" />
                  <Image
                    src="/images/ChatGPT-Logo.svg.webp"
                    alt="ChatGPT"
                    width={14}
                    height={14}
                    unoptimized
                    className="w-3.5 h-3.5 object-contain brightness-0 invert shrink-0"
                  />
                </div>
                If you look up this figure on a search engine or AI tool today, you will often see estimates closer to 100+. Because there is no single official registry of every counselling body in India, we have intentionally used a conservative count representing only the major central and state authorities that handle the highest volume of student applications with certainty. Estimate for yourself the real complexity a student faces.
              </div>
            </div>
          </div>

          <div className="p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline gap-1 mb-1.5">
                <span className="text-3xl font-medium text-[#9e790d] tracking-tight">
                  1.5 Cr+
                </span>
                <a
                  href="#source-applications"
                  title="View citation in Sources"
                  className="text-gray-400 hover:text-[#9e790d] text-xs font-mono ml-0.5 inline-flex items-center no-underline transition-colors"
                >
                  ↓
                </a>
              </div>
              <h3 className="text-[13px] font-medium text-gray-950 mb-1 leading-snug">
                {hi ? "हर चक्र में आवेदन" : "Applications each cycle"}
              </h3>
              <p className="text-[11px] text-gray-500 leading-relaxed font-normal">
                {hi
                  ? "राष्ट्रीय और राज्य entrance exams तथा counselling में।"
                  : "Across national and state entrance exams and counselling."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 2: LACK OF RELIABLE GUIDANCE */}
      <section id="guidance-gaps" className="mb-12 scroll-mt-20">
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-gray-950 mb-3">
          {hi ? "विश्वसनीय मार्गदर्शन की कमी" : "Lack of Reliable Guidance"}
        </h2>

        {/* Intro Paragraph */}
        <p className="text-[13.5px] text-gray-600 leading-relaxed font-normal mb-6">
          {hi ? (
            <>
              हर साल लाखों students counsellors, coaching institutes, online mentors और स्वतंत्र सलाहकारों की मदद से college admission के निर्णय लेते हैं। फिर भी, यह मापने का कोई राष्ट्रीय मानक नहीं है कि कितने students को विश्वसनीय मार्गदर्शन मिलता है। एक अनुमान के अनुसार लगभग ~5,000 से 15,000+ घरेलू admission consultants{" "}
              <a
                href="#source-consultants"
                title="View citation in Sources"
                className="text-gray-400 hover:text-[#9e790d] text-xs font-mono inline-flex items-center no-underline transition-colors"
              >
                ↓
              </a>{" "}
              NEET, JEE/JoSAA, CUET और management-quota admissions में सक्रिय हैं, जो एक बेहद बिखरे हुए counselling तंत्र को दर्शाता है।
            </>
          ) : (
            <>
              Every year, millions of students make college admission decisions with the help of counsellors, coaching institutes, online mentors and independent advisors. Yet, there is no national benchmark to establish how many students receive reliable admission guidance or how good that guidance is. An estimated ~5,000 to 15,000+ domestic admission consultants{" "}
              <a
                href="#source-consultants"
                title="View citation in Sources"
                className="text-gray-400 hover:text-[#9e790d] text-xs font-mono inline-flex items-center no-underline transition-colors"
              >
                ↓
              </a>{" "}
              operate across NEET, JEE/JoSAA, CUET and management-quota admissions, reflecting the scale of a largely fragmented counselling landscape.
            </>
          )}
        </p>

        {/* 3 Cards */}
        <div className="flex flex-col gap-2.5">
          {/* Item 1 */}
          <div className="border border-gray-200/90 rounded-[4px] p-4 bg-white shadow-2xs hover:border-gray-300 transition-colors">
            <h3 className="text-[14px] font-medium text-gray-950 mb-1.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9e790d]" />
              {hi ? "स्थानीय Consultancies और Online मार्गदर्शन" : "Local Consultancies and Online Guidance"}
            </h3>
            <p className="text-[12.5px] text-gray-600 leading-relaxed font-normal pl-3.5">
              {hi ? "Students स्थानीय consultancies, स्वतंत्र counsellors और " : "Students seek admission advice from local consultancies, individual counsellors and online mentors through platforms such as "}
              <Image
                src="/images/YouTube_full-color_icon_(2017).svg.webp"
                alt="YouTube"
                width={14}
                height={14}
                unoptimized
                className="inline-block w-3.5 h-3.5 object-contain grayscale opacity-75 align-[-0.18em] mr-1"
              />
              {hi ? "YouTube व " : "YouTube and "}
              <Image
                src="/images/Telegram_logo.svg.webp"
                alt="Telegram"
                width={14}
                height={14}
                unoptimized
                className="inline-block w-3.5 h-3.5 object-contain grayscale opacity-75 align-[-0.18em] mr-1"
              />
              {hi ? (
                <>
                  Telegram जैसे platforms से सलाह लेते हैं। स्थापित coaching संस्थान, जैसे{" "}
                  <ParticleMask text="Allen, Aakash and Career Launcher" />, भी test preparation के साथ admission counselling देते हैं। इस मार्गदर्शन की गुणवत्ता अलग-अलग स्रोतों में काफी भिन्न होती है।
                </>
              ) : (
                <>
                  Telegram. Established coaching organisations, including{" "}
                  <ParticleMask text="Allen, Aakash and Career Launcher" />, also provide admission counselling alongside their test preparation programmes. The experience and reliability of this guidance can differ significantly from one source to another.
                </>
              )}
            </p>
          </div>

          {/* Item 2 */}
          <div className="border border-gray-200/90 rounded-[4px] p-4 bg-white shadow-2xs hover:border-gray-300 transition-colors">
            <h3 className="text-[14px] font-medium text-gray-950 mb-1.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9e790d]" />
              {hi ? "स्वतंत्र और मौसमी Counselling" : "Independent and Seasonal Counselling"}
            </h3>
            <p className="text-[12.5px] text-gray-600 leading-relaxed font-normal pl-3.5">
              {hi
                ? "College admission counselling का बड़ा हिस्सा मई से सितंबर के बीच होता है, जब admissions चरम पर होते हैं। इसका काफी हिस्सा स्वतंत्र counsellors, कॉलेज छात्रों, coaching शिक्षकों और स्थानीय एजेंटों द्वारा संभाला जाता है, जिनके पास औपचारिक प्रशिक्षण या जानकारी सत्यापित करने की मानक प्रक्रिया नहीं होती।"
                : "A considerable part of college admission counselling takes place between May and September, when admission activity is at its peak. Much of this work is handled by independent counsellors, college students, coaching teachers, local agents and other individuals who offer admission advice without necessarily having formal training or a standardised process for verifying the information they provide."}
            </p>
          </div>

          {/* Item 3 */}
          <div className="border border-gray-200/90 rounded-[4px] p-4 bg-white shadow-2xs hover:border-gray-300 transition-colors">
            <h3 className="text-[14px] font-medium text-gray-950 mb-1.5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#9e790d]" />
              {hi ? "College Referrals और Paid Recommendations" : "College Referrals and Paid Recommendations"}
            </h3>
            <p className="text-[12.5px] text-gray-600 leading-relaxed font-normal pl-3.5">
              {hi
                ? "कुछ admission counselling सेवाएं college referral और paid lead-generation नेटवर्क के जरिए भी चलती हैं। ऐसे मामलों में, सुझाव referral कमीशन या संस्थानों के साथ व्यावसायिक समझौतों से प्रभावित हो सकते हैं, जिससे students और अभिभावकों के लिए निष्पक्ष सलाह और paid promotion में अंतर करना मुश्किल हो जाता है।"
                : "Some admission counselling services also operate through college referral arrangements and paid lead-generation networks. In such cases, recommendations may be influenced by referral commissions or commercial agreements with institutions. Students and parents may not always be aware of these arrangements, making it difficult to distinguish independent college recommendations from paid promotions."}
            </p>
          </div>
        </div>
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 3: STRESS & MENTAL HEALTH IMPACT */}
      <section id="students" className="mb-12 scroll-mt-20">
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-gray-950 mb-2 flex items-center gap-2.5">
          <Image
            src="/images/doctor-logo.png"
            alt="Medical"
            width={24}
            height={24}
            unoptimized
            className="w-6 h-6 object-contain grayscale opacity-85 shrink-0"
          />
          <span>{hi ? "तनाव और मानसिक स्वास्थ्य पर प्रभाव" : "Stress & Mental Health Impact"}</span>
        </h2>
        <p className="text-[13.5px] text-gray-600 leading-relaxed font-normal mb-5">
          {hi
            ? "कई students के लिए कॉलेज में दाखिले का दबाव entrance exam के साथ खत्म नहीं होता। असल में, इसके बाद एक अलग तरह की अनिश्चितता शुरू होती है: किस counselling में register करें, क्या choices भरें, कौन से documents तैयार रखें, कौन सी deadlines मानें और क्या वे सही फैसले ले रहे हैं।"
            : "For many students, the pressure of getting into college does not end with the entrance examination. In many ways, a different kind of uncertainty begins afterwards: which counselling to register for, what choices to fill, which documents to arrange, what deadlines to follow and whether they are making the right decisions."}
        </p>

        {/* 2 Mental Health / Stress Impact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
          {/* Item 1 */}
          <div className="border border-gray-200/90 rounded-[4px] p-4.5 bg-white shadow-2xs">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[13.5px] font-medium text-gray-950">
                {hi ? "Competitive Exam के अभ्यर्थी" : "Competitive Exam Aspirants"}
              </h3>
              <a
                href="#source-stress"
                title="View citation in Sources"
                className="text-gray-400 hover:text-[#9e790d] text-xs font-mono inline-flex items-center no-underline transition-colors"
              >
                ↓
              </a>
            </div>
            <p className="text-[12.5px] text-gray-600 leading-relaxed font-normal">
              {hi ? (
                <>
                  <strong className="text-gray-900 font-semibold">86.0%</strong> competitive exam अभ्यर्थी उच्च शैक्षणिक तनाव, <strong className="text-gray-900 font-semibold">87.0%</strong> अभिभावकों का दबाव और <strong className="text-gray-900 font-semibold">57.7%</strong> कम समग्र स्वास्थ्य दर्ज करते हैं।
                </>
              ) : (
                <>
                  <strong className="text-gray-900 font-semibold">86.0%</strong> of competitive exam aspirants report high academic stress, <strong className="text-gray-900 font-semibold">87.0%</strong> report high parental pressure, and <strong className="text-gray-900 font-semibold">57.7%</strong> report low general well-being.
                </>
              )}
            </p>
          </div>

          {/* Item 2 */}
          <div className="border border-gray-200/90 rounded-[4px] p-4.5 bg-white shadow-2xs">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[13.5px] font-medium text-gray-950">
                {hi ? "Medical Entrance के अभ्यर्थी" : "Medical Entrance Aspirants"}
              </h3>
              <a
                href="#source-stress"
                title="View citation in Sources"
                className="text-gray-400 hover:text-[#9e790d] text-xs font-mono inline-flex items-center no-underline transition-colors"
              >
                ↓
              </a>
            </div>
            <p className="text-[12.5px] text-gray-600 leading-relaxed font-normal">
              {hi ? (
                <>
                  <strong className="text-gray-900 font-semibold">63.8%</strong> medical entrance अभ्यर्थियों में अवसाद के लक्षण, <strong className="text-gray-900 font-semibold">82.0%</strong> में चिंता और <strong className="text-gray-900 font-semibold">51.3%</strong> में तनाव{" "}
                </>
              ) : (
                <>
                  <strong className="text-gray-900 font-semibold">63.8%</strong> of medical entrance aspirants report depressive symptoms, <strong className="text-gray-900 font-semibold">82.0%</strong> anxiety, and <strong className="text-gray-900 font-semibold">51.3%</strong> stress on{" "}
                </>
              )}
              <span className="group relative inline-block cursor-help border-b border-dotted border-gray-400 font-medium text-gray-900">
                DASS-21
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover:block w-72 p-2.5 bg-gray-950 text-white text-[11px] font-normal leading-relaxed rounded-[4px] shadow-xl z-30 pointer-events-none">
                  The Depression Anxiety Stress Scales – 21 (DASS-21) is 21-item self-report measure designed to assess the severity of general psychological distress and symptoms related to depression, anxiety, and stress in adults.
                </span>
              </span>
              {hi ? " पर दर्ज किया गया।" : "."}
            </p>
          </div>
        </div>

        {/* Descriptive Section */}
        <div className="space-y-3 text-[13.5px] text-gray-600 leading-relaxed font-normal">
          <p>
            {hi
              ? "ये आंकड़े महत्वपूर्ण हैं, लेकिन पूरी कहानी नहीं बताते। जब आपको यह पता न हो कि किस portal पर जाना है, कौन सी deadline जरूरी है, किसी counselling नियम का मतलब क्या है या आपको मिली जानकारी सही भी है या नहीं, तो चीजें बहुत जल्दी बोझिल हो सकती हैं। एक साथ तीन-चार counselling portals संभालना—जिनमें हर एक का अलग schedule, नियम और दस्तावेज़ की शर्तें हों—इस उलझन को और बढ़ा देता है।"
              : "These numbers are important, but they do not tell the whole story. Through our conversations with students and parents, we have also heard from families who look back at the admission period with excitement. For them, the stress comes with the happiness of finally seeing their child move towards college, and they are quite comfortable with the uncertainty that comes along with it. We respect that experience too. But we have also spoken to many families for whom the process is far less straightforward. When you do not know which portal to visit, which deadline matters, what a particular counselling rule means or whether the information you have received is even correct, things can become overwhelming very quickly. Managing three or four counselling portals at once, each with different schedules, rules and document requirements, only adds to the confusion."}
          </p>
          <p>
            {hi
              ? "इसके अलावा admissions को संभालने की आर्थिक लागत भी है। परिवार अलग-अलग portals पर आवेदन शुल्क देते हैं, physical verification या spot rounds के लिए यात्रा व ठहरने का खर्च उठाते हैं, और कई बार निजी counsellors पर हजारों रुपये खर्च करते हैं। फिर भी, इस पूरी प्रक्रिया में लगने वाले समय और खर्च को मापने वाला कोई राष्ट्रीय मानक नहीं है।"
              : "There is also the cost of navigating admissions. Families may pay separate application fees across portals, travel and arrange accommodation for physical verification or spot rounds, and sometimes spend thousands on private counsellors simply because they do not want to risk making the wrong decision. Yet, there is no nationwide benchmark measuring the time, travel expenses and other costs families incur throughout this process."}
          </p>
          <p className="text-gray-900 font-normal">
            {hi ? (
              <>
                आधिकारिक डेटा की कमी खुद बताती है कि इस क्षेत्र का अध्ययन और सुधार कितना जरूरी है। हम इन अनुभवों को दर्ज करने और समय व खर्च के ठोस प्रमाण जुटाने के लिए अपना शोध कर रहे हैं।{" "}
                <mark className="bg-amber-100/80 text-[#9e790d] px-1 py-0.5 rounded-[2px] font-medium">
                  हम जल्द ही इस शोध का विस्तृत संस्करण सार्वजनिक रूप से उपलब्ध कराएंगे।
                </mark>
              </>
            ) : (
              <>
                The absence of official data itself shows how much this area needs to be studied and improved. We are currently conducting our own research to document these experiences, understand the time and financial costs involved, and put measurable evidence behind the gaps we have been hearing about.{" "}
                <mark className="bg-amber-100/80 text-[#9e790d] px-1 py-0.5 rounded-[2px] font-medium">
                  We intend to make much detailed version of this research publicly available soon.
                </mark>
              </>
            )}
          </p>
        </div>

        {/* Redirect small arrow component */}
        <div className="mt-4 pt-1">
          <Link
            href="https://docs.superadmission.com/superadmission/our-mission-and-vision"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-gray-900 hover:text-[#9e790d] transition-colors no-underline inline-flex items-center gap-1"
          >
            <span>{hi ? "हमारा शोध पढ़ें" : "Read our research"}</span>
            <span>↗</span>
          </Link>
        </div>
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 4: GROWTH */}
      <section id="growth" className="mb-12 scroll-mt-20">
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-gray-950 mb-4">
          {hi ? "नामांकन में वृद्धि और क्षमता की आवश्यकताएं" : "Enrolment Growth and Capacity Requirements"}
        </h2>

        {/* Descriptive Text with Link */}
        <div className="space-y-3 mb-6 text-[13.5px] text-gray-600 leading-relaxed font-normal">
          <p>
            {hi ? (
              <>
                National Education Policy (NEP) 2020 ने 2035 तक 50% Gross Enrolment Ratio (GER) हासिल करने का लक्ष्य रखा है। आधिकारिक{" "}
                <a
                  href="https://aishe.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2563eb] hover:underline inline-flex items-center gap-0.5"
                >
                  AISHE
                </a>{" "}
                आंकड़ों के अनुसार, भारत का GER 2022–23 में 29.5% था और 2023–24 में बढ़कर 30% हो गया, जिसमें कुल सक्रिय नामांकन 4.5 करोड़ students रहा। 50% तक पहुँचने का अर्थ है कुल सिस्टम क्षमता को लगभग 7.5 से 8.0 करोड़ students तक बढ़ाना—यानी लगभग 1.7 गुना अधिक भार संभालने वाला admission infrastructure तैयार करना।
              </>
            ) : (
              <>
                The National Education Policy (NEP) 2020 sets a target of reaching a 50% Gross Enrolment Ratio (GER) by 2035. According to official{" "}
                <a
                  href="https://aishe.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2563eb] hover:underline inline-flex items-center gap-0.5"
                >
                  AISHE
                </a>{" "}
                data, India’s GER stood at 29.5% in 2022–23 and rose to 30% in 2023–24, with total active enrollment at 4.5 crore students. Reaching 50% means expanding total system capacity to roughly 7.5 to 8.0 crore students which means adding 3 to 3.5 crore more learners and requiring admission infrastructure to handle about 1.7 times today’s volume.
              </>
            )}
          </p>
          <p>
            {hi
              ? "व्यावहारिक रूप से इसका अर्थ है हर साल लगभग 2.3 से 2.7 करोड़ नए admissions—और चूंकि हर student कई counselling bodies और colleges में आवेदन करता है, सालाना 7 से 10+ करोड़ आवेदन प्रोसेस करना।"
              : "In practical terms, that translates to roughly 2.3 to 2.7 crore fresh admissions every year and because each student applies across multiple counseling bodies and colleges, 7 to 10+ crore applications processed annually."}
          </p>
        </div>

        {/* GER Projection Line Chart Component */}
        <GerProjectionChart />
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 5: RESERVATIONS */}
      <section id="reservations" className="mb-12 scroll-mt-20">
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-gray-950 mb-4">
          {hi
            ? "विविध horizontal और vertical reservations के साथ admission सिस्टम की स्थिति।"
            : "The state of admission system spanning diverse horizontal and vertical reservations."}
        </h2>

        <div className="mb-6 text-[13.5px] text-gray-600 leading-relaxed font-normal">
          <p>
            {hi
              ? "भारत में हर seat allotment में एक साथ overlapping vertical categories, state domicile quotas, horizontal sub-quotas और अतिरिक्त supernumerary pools लागू होते हैं। इनके प्रतिशत, seat-conversion logic और priority order हर counselling authority और admission round में अलग होते हैं—और बड़े पैमाने पर सटीकता बनाए रखने के लिए इन multi-layered matrices के लिए विशेष रूप से बने rule engine की आवश्यकता होती है।"
              : "Every seat allotment in India involves applying overlapping vertical categories, state domicile quotas, horizontal sub-quotas, and extra supernumerary pools simultaneously. The percentages, seat-conversion logic, and priority orders vary across counselling authorities and admission rounds and maintaining accuracy at scale demands a rule engine built specifically for these multi-layered matrices."}
          </p>
        </div>

        {/* Reservation Flow Diagram */}
        <ReservationFlowDiagram />
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 6: SEAT WASTAGE */}
      <section id="seat-wastage" className="mb-12 scroll-mt-20">
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-gray-950 mb-2 flex items-baseline gap-1.5">
          <span>
            {hi
              ? "प्रमुख भारतीय Counselling प्रणालियों में खाली बची सीटें"
              : "Seats Left Vacant Across Major Indian Counseling Systems"}
          </span>
          <a
            href="#source-vacancies"
            title="View citation in Sources"
            className="text-gray-400 hover:text-[#9e790d] text-xs font-mono inline-flex items-center no-underline transition-colors"
          >
            ↓
          </a>
        </h2>
        <p className="text-[13.5px] text-gray-600 leading-relaxed font-normal mb-5">
          {hi
            ? "असली समस्या केवल यह नहीं है कि हर साल हजारों कॉलेज सीटें आवंटित नहीं हो पातीं—बल्कि यह है कि लाखों पात्र students बिना सीट के रह जाने के बावजूद वे सीटें खाली रह जाती हैं। अलग-अलग समय-सीमा, अंतिम दौर के withdrawals और physical spot-round बाधाओं के कारण खाली सीटें योग्य उम्मीदवारों तक नहीं पहुँच पातीं।"
            : "The real problem is not merely that thousands of college seats are left unallocated each year; instead that they remain vacant despite lakhs of eligible students finishing the admission cycle without a seat. Across major counsellings, disconnected timelines, late-round withdrawals, and in-person spot-round barriers stop open seats from reaching qualified candidates."}
        </p>

        {/* 3 Donut Charts with Pull-Out Vacant Slice */}
        <SeatWastageDonutChart />
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 7: INSTITUTIONS */}
      <section id="institutions" className="mb-12 scroll-mt-20">
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-gray-950 mb-2">
          {hi ? "संस्थानों की वृद्धि की समयरेखा" : "Institution Growth Timeline"}
        </h2>
        <p className="text-[13.5px] text-gray-600 leading-relaxed font-normal mb-4">
          {hi
            ? "पंजीकृत संस्थान 2014-15 में 51,534 से बढ़कर 2023-24 में 64,756 हो गए—लगभग 25.7% की वृद्धि। इस अवधि में universities में 69.6% और colleges में 25.3% की बढ़ोतरी हुई। हर नया संस्थान सिस्टम के लिए नई सीटें, नियम और रिकॉर्ड जोड़ता है।"
            : "Registered institutions rose from 51,534 in 2014-15 to 64,756 in 2023-24, an increase of about 25.7%. Universities grew by 69.6% and colleges by 25.3% over that period. Each new institution adds seats, rules and records for the system to track."}
        </p>

        {/* Stacked Bar Chart */}
        <InstitutionGrowthChart />
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 8: UNNATI'S RESEARCH NOTE */}
      <section id="accessibility" className="mb-12 scroll-mt-20">
        <div className="w-full rounded-[4px] overflow-hidden border border-gray-200/80 bg-white">
          <div className="px-6 pt-6 pb-4 sm:px-8 sm:pt-7 sm:pb-5 bg-white">
            <p className="text-[13px] sm:text-[13.5px] leading-[1.7] font-normal text-gray-600 max-w-[610px]">
              {hi ? (
                <>
                  मुझे इस विषय में सबसे पहले एक सीधे सवाल ने आकर्षित किया:{" "}
                  <span className="font-semibold text-gray-950">
                    कॉलेज में दाखिला लेने जैसी जरूरी प्रक्रिया students के लिए इतनी जटिल क्यों होनी चाहिए?
                  </span>{" "}
                  जितना अधिक मैंने admissions और counselling को समझा, उतना ही एहसास हुआ कि{" "}
                  <span className="font-semibold text-gray-950">
                    कुछ समस्याएं दिखने से कहीं अधिक गहरी हैं—खासकर seat allocation, choices और पूरे सिस्टम के काम करने के तरीके में।
                  </span>{" "}
                  हम अब इस काम को एक research paper में संकलित कर रहे हैं, और यदि आपने इस क्षेत्र में काम किया है या इन सवालों में रुचि रखते हैं, तो{" "}
                  <span className="font-semibold text-gray-950">
                    कृपया हमसे जरूर जुड़ें।
                  </span>{" "}
                  हमें आपको अपनी इस यात्रा का हिस्सा बनाकर बहुत खुशी होगी।
                </>
              ) : (
                <>
                  What first got me interested in this was a simple question:{" "}
                  <span className="font-semibold text-gray-950">
                    why does something as important as getting into college have to be so complicated for students?
                  </span>{" "}
                  The more I looked into admissions and counselling, the more I realised that{" "}
                  <span className="font-semibold text-gray-950">
                    some of the problems go much deeper than they appear, especially when it comes to seat allocation, choices and the way the system works as a whole.
                  </span>{" "}
                  Since then, my team and I have been exploring ideas that are quite ambitious, some of which even make us question whether we&apos;re thinking too far ahead, but we believe they&apos;re worth investigating. We&apos;re now putting much of this work together in a research paper, and I&apos;d genuinely like to have more people be a part of that journey. If you&apos;ve worked in this space, have a research or technical perspective to bring, or simply find these questions as interesting as we do, I&apos;d love to hear from you. It could be a conversation, an idea, a critical review of what we&apos;re doing, or even working together on the research. And if there&apos;s a meaningful contribution, we&apos;d be happy to explore joint authorship. We&apos;re still learning, questioning and figuring things out, so{" "}
                  <span className="font-semibold text-gray-950">
                    if any of this resonates with you, please reach out.
                  </span>{" "}
                  It would be really nice to have you be part of what we&apos;re trying to build.
                </>
              )}
            </p>

            <div className="mt-5 pt-4 border-t border-gray-200/80 flex items-center gap-3.5 max-w-[610px]">
              <Image
                src="/images/Unnati.png"
                alt="Unnati Vijay"
                width={40}
                height={40}
                unoptimized
                className="w-10 h-10 rounded-full object-cover border border-gray-200 shrink-0"
              />
              <div className="flex flex-col leading-snug">
                <span className="text-[13.5px] font-semibold text-gray-950">
                  Unnati Vijay
                </span>
                <span className="text-[12px] font-normal text-gray-500">
                  Research Lead &amp; Co-founder
                </span>
                <a
                  href="mailto:unnati@superadmission.com"
                  className="text-[12px] font-normal text-gray-700 hover:text-gray-950 underline-offset-2 hover:underline mt-0.5 w-fit"
                >
                  unnati@superadmission.com
                </a>
              </div>
            </div>
          </div>

          <div className="relative w-full -mt-4">
            <Image
              src="/images/overview-clean-3.jpg"
              alt="Overview"
              width={1200}
              height={675}
              className="w-full h-auto block"
            />
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[38%]"
              style={{
                background:
                  "linear-gradient(to bottom, #ffffff 0%, rgba(255,255,255,0.78) 28%, rgba(255,255,255,0) 100%)",
              }}
            />
          </div>
        </div>
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* SECTION 9: SOURCES */}
      <section id="sources" className="mb-12 scroll-mt-20">
        <h2 className="text-xl sm:text-2xl font-medium tracking-tight text-gray-950 mb-4">
          Sources &amp; Citations
        </h2>

        {/* Sources Table / Plain List in very small text */}
        <div className="border border-gray-200/90 rounded-[4px] overflow-hidden bg-white shadow-2xs text-[10px] sm:text-[10.5px] divide-y divide-gray-100">
          {/* Header */}
          <div className="grid grid-cols-12 gap-3 px-3.5 py-2 bg-gray-50/80 font-mono text-[9px] uppercase tracking-wider text-gray-500 font-semibold">
            <div className="col-span-4 sm:col-span-3">Data</div>
            <div className="col-span-8 sm:col-span-9">Source &amp; Citation Details</div>
          </div>

          {/* Row 1: AISHE Counts */}
          <div id="source-aishe" className="grid grid-cols-12 gap-3 px-3.5 py-2.5 items-start scroll-mt-20">
            <div className="col-span-4 sm:col-span-3 font-medium text-gray-900 leading-snug">
              Institution counts, enrolment, GER
            </div>
            <div className="col-span-8 sm:col-span-9 text-gray-600 leading-relaxed">
              All India Survey on Higher Education (AISHE) 2023–24 (Ministry of Education, released July 8, 2026;{" "}
              <a
                href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2282525&reg=48&lang=1"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2563eb] hover:underline break-all"
              >
                PIB Release ID 2282525
              </a>
              ). Reports 64,756 registered HEIs, 4.50 crore total enrolment, and 30.0% GER (up from 29.5% in 2022–23).
            </div>
          </div>

          {/* Row 2: MBBS Vacancy */}
          <div id="source-mbbs" className="grid grid-cols-12 gap-3 px-3.5 py-2.5 items-start bg-gray-50/30 scroll-mt-20">
            <div className="col-span-4 sm:col-span-3 font-medium text-gray-900 leading-snug">
              411 MBBS seats vacant after 2026 Special Stray Round
            </div>
            <div className="col-span-8 sm:col-span-9 text-gray-600 leading-relaxed">
              Medical Counselling Committee (MCC) NEET-UG 2026 Special Stray Vacancy Round Final Result (Nov 5, 2026: 537 allotted out of 948 matrix seats; 411 unfilled), corroborated by PTI, Careers360, and Medical Dialogues (MCC Seat Matrix &amp; Summary).
            </div>
          </div>

          {/* Row 3: Stress Percentages */}
          <div id="source-stress" className="grid grid-cols-12 gap-3 px-3.5 py-2.5 items-start scroll-mt-20">
            <div className="col-span-4 sm:col-span-3 font-medium text-gray-900 leading-snug">
              Stress percentages (68.5%, 75.5%, 86.0%/87.0%/57.7%, and 63.8%/82.0%/51.3%)
            </div>
            <div className="col-span-8 sm:col-span-9 text-gray-600 leading-relaxed space-y-1">
              <p>• <strong>68.5%</strong> moderate-to-severe academic stress (Undergraduates): NEP 2020 and Students&apos; Mental Health: A Study on Undergraduate College Students of Odisha, IJRTI (Vol. 11, Issue 8, Aug 2026).</p>
              <p>• <strong>75.5%</strong> pre-exam stress (NEET-UG): Thiriveedhi et al. (2023), A Study on the Assessment of Anxiety and Its Effects on Students Taking NEET-UG 2020, Cureus (n = 200, Westside Test Anxiety Scale).</p>
              <p>• <strong>86.0%</strong> high stress, <strong>87.0%</strong> parental pressure, <strong>57.7%</strong> low well-being: Manipal College of Nursing cross-sectional survey, Journal of Education and Health Promotion (Dec 2024; n = 570 PUC competitive exam aspirants in Udupi, Karnataka).</p>
              <p>• <strong>63.8%</strong> depression, <strong>82.0%</strong> anxiety, <strong>51.3%</strong> stress (DASS-21): Mishra et al. (2020),{" "}
              <a
                href="https://www.nepjol.info/index.php/JPAN/article/view/36283"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2563eb] hover:underline"
              >
                Stress and Coping Among Students Preparing For Medical Entrance Examinations
              </a>
              , Journal of Psychiatrists&apos; Association of Nepal (n = 261, DASS-21).</p>
            </div>
          </div>

          {/* Row 4: Counselling Authorities */}
          <div id="source-authorities" className="grid grid-cols-12 gap-3 px-3.5 py-2.5 items-start bg-gray-50/30 scroll-mt-20">
            <div className="col-span-4 sm:col-span-3 font-medium text-gray-900 leading-snug">
              40+ counselling authorities
            </div>
            <div className="col-span-8 sm:col-span-9 text-gray-600 leading-relaxed space-y-1">
              <p><strong>National Centralized Authorities (8+):</strong> MCC (UG/PG Medical), AACCC (AYUSH), JoSAA, CSAB, CCMT, CCMN, COAP, CUET-participating Central Universities (DU CSAS, BHU, JNU, etc.).</p>
              <p><strong>State-Level Technical &amp; Medical Authorities (32+):</strong> State CET Cells / DTEs / DMEs across 28 States &amp; 8 UTs (e.g., Maharashtra State CET Cell, KEA Karnataka, TNEA &amp; TN Medical Selection, UP DGME &amp; UPTAC, WBJEEB, Rajasthan REAP &amp; RUHS, MP DTE, Gujarat ACPC, Haryana HSTES, Kerala CEE, Telangana TS EAPCET, AP EAPCET, Bihar BCECEB, Odisha OJEE, etc.).</p>
            </div>
          </div>

          {/* Row 5: 1.5 Cr+ Applications */}
          <div id="source-applications" className="grid grid-cols-12 gap-3 px-3.5 py-2.5 items-start scroll-mt-20">
            <div className="col-span-4 sm:col-span-3 font-medium text-gray-900 leading-snug">
              1.5 crore+ applications
            </div>
            <div className="col-span-8 sm:col-span-9 text-gray-600 leading-relaxed space-y-1">
              <p>Annual Entrance &amp; Counselling Application Volume (
              <a
                href="https://nta.ac.in/Download/Notice/Notice_20260506020002.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2563eb] hover:underline"
              >
                NTA Press Releases
              </a>
              {" "}&amp; Exam Bodies):</p>
              <p>• NEET-UG 2026: ~22.80 lakh unique applicants.</p>
              <p>• CUET-UG 2026: ~15.69 lakh unique applicants (spanning ~67.56 lakh subject-test instances) + CUET-PG (~4.5+ lakh).</p>
              <p>• JEE Main 2026: ~16.0+ lakh applications across Sessions 1 &amp; 2.</p>
              <p>• State CETs, Management, Law &amp; University Portals: ~80–95+ lakh combined applications across MHT-CET (~7+ lakh), KCET, EAPCET, WBJEE, GATE, CAT, CLAT, and multi-portal university registrations—totaling 1.5 crore+ annual applications.</p>
            </div>
          </div>

          {/* Row 6: Cost of One Cycle */}
          <div id="source-costs" className="grid grid-cols-12 gap-3 px-3.5 py-2.5 items-start bg-gray-50/30 scroll-mt-20">
            <div className="col-span-4 sm:col-span-3 font-medium text-gray-900 leading-snug">
              Cost of one cycle (₹150 to ₹400 crore)
            </div>
            <div className="col-span-8 sm:col-span-9 text-gray-600 leading-relaxed">
              Bottom-Up Administrative &amp; Institutional Expenditure Estimate: Derived from{" "}
              <a
                href="https://indianexpress.com/article/education/ntas-income-doubles-in-5-years-reaches-rs-1117-crore-expenditure-tops-rs-1040-crore-neet-ug-cuet-jeemain-ugcnet-10799850/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2563eb] hover:underline"
              >
                National Testing Agency (NTA) Parliament disclosures
              </a>
              {" "}(FY24 total expenditure of ₹1,040.96 crore across ~12 national exams, averaging ~₹60–₹85 crore per mega-exam cycle) combined with estimated portal hosting, NIC/cloud bandwidth, verification staffing, and helpline operations across 40+ national and state counselling bodies.
            </div>
          </div>

          {/* Row 7: Private Guidance Market */}
          <div id="source-consultants" className="grid grid-cols-12 gap-3 px-3.5 py-2.5 items-start scroll-mt-20">
            <div className="col-span-4 sm:col-span-3 font-medium text-gray-900 leading-snug">
              Private guidance market and prices
            </div>
            <div className="col-span-8 sm:col-span-9 text-gray-600 leading-relaxed">
              Bottom-Up Market &amp; Pricing Estimate: Based on an estimated 5,000–15,000+ fragmented operators (local consultancies, solo YouTube/Telegram mentors, test-prep counselling wings, and lead-gen portals) serving ~10–15% of competitive exam/admission applicants at typical package tiers ranging from ₹1,500–₹5,000 (basic choice-filling/alert plans) to ₹15,000–₹50,000+ (full-cycle medical/private quota handholding).
            </div>
          </div>

          {/* Row 8: Engineering and Central University Vacancy */}
          <div id="source-vacancies" className="grid grid-cols-12 gap-3 px-3.5 py-2.5 items-start bg-gray-50/30 scroll-mt-20">
            <div className="col-span-4 sm:col-span-3 font-medium text-gray-900 leading-snug">
              Engineering and central university vacancy
            </div>
            <div className="col-span-8 sm:col-span-9 text-gray-600 leading-relaxed space-y-1">
              <p>• <strong>Engineering Vacancies:</strong>{" "}
              <a
                href="https://www.aicte.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2563eb] hover:underline"
              >
                AICTE Approved Intake &amp; Enrolment Dashboard
              </a>
              {" "}&amp; AICTE state-wise trend compilations (~30%–35% national B.Tech vacancy rate, with ~4.0–4.8 lakh seats remaining unfilled annually out of ~12–14.9 lakh sanctioned intake).</p>
              <p>• <strong>Central University Vacancies:</strong>{" "}
              <a
                href="https://admission.uod.ac.in/2025/userfiles/downloads/08082025_VacantSeats.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#2563eb] hover:underline"
              >
                University of Delhi UG CSAS Vacant Seat Matrices
              </a>
              {" "}(showing thousands of seats remaining open across colleges after Round 3, triggering Mid-Entry and multiple Spot Rounds).</p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-t border-gray-100 my-10" />

      {/* FOOTER */}
      <div>
        <Footer />
      </div>
    </div>
  );
}
