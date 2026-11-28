// Content constants for the Superadmission landing site

export interface FAQItem {
  question: string;
  questionHi: string;
  answer: string;
  answerHi: string;
  link?: {
    text: string;
    textHi: string;
    href: string;
  };
}

export interface BlogPost {
  slug: string;
  title: string;
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
}

export interface Stat {
  number: string;
  label: string;
  subLabel?: string;
}

export interface FeatureItem {
  title: string;
  description: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What is Superadmission?",
    questionHi: "Superadmission क्या है?",
    answer:
      "Superadmission is a nationwide project to build an admission infrastructure by bringing 40+ counselling authorities along with 58,000+ degree granting institutions/colleges and universities on a single centralised platform. The aim is to make admission process simple, clear and efficient for students and authorities.",
    answerHi:
      "Superadmission एक राष्ट्रव्यापी पहल है जिसका उद्देश्य 40+ counselling authorities और 58,000+ degree-granting institutions, colleges व universities को एक centralised platform पर लाकर एक साझा admission infrastructure बनाना है। इसका लक्ष्य students और authorities दोनों के लिए admission प्रक्रिया को सरल, स्पष्ट और प्रभावी बनाना है।",
  },
  {
    question: "What is admission infrastructure?",
    questionHi: "Admission infrastructure क्या है?",
    answer:
      "Admission infrastructure is the shared digital base that connects everyone involved in admissions. It will include one student identity, verified documents, a trusted record of institutions and seats, and dashboard to track progress across counselling processes. India has other digital public infrastructure for identity, documents and academic records, such as Aadhaar, DigiLocker and APAAR. It does not have a shared infrastructure for admissions yet.",
    answerHi:
      "Admission infrastructure वह साझा digital आधार है जो admissions से जुड़े सभी लोगों को एक साथ जोड़ता है। इसमें एक student identity, verified documents, संस्थानों और सीटों का विश्वसनीय रिकॉर्ड, और counselling प्रक्रियाओं की प्रगति ट्रैक करने के लिए एक dashboard शामिल होगा। भारत में पहचान, दस्तावेजों और शैक्षणिक रिकॉर्ड के लिए Aadhaar, DigiLocker और APAAR जैसे digital public infrastructure पहले से हैं, लेकिन admissions के लिए अभी कोई साझा infrastructure नहीं है।",
  },
  {
    question: "Is Superadmission affiliated with the government?",
    questionHi: "क्या Superadmission सरकार से जुड़ा हुआ है?",
    answer:
      "Superadmission is an independent initiative and is not affiliated with any government body right now. However, because admissions in India are run by government authorities, we aim to build this in collaboration with them. If you work at a counselling body, government department, or institution, reach out at office@superadmission.com—we would be glad for your input and any contribution.",
    answerHi:
      "Superadmission एक स्वतंत्र पहल है और अभी किसी सरकारी संस्था से संबद्ध नहीं है। हालांकि, भारत में admissions सरकारी authorities द्वारा संचालित किए जाते हैं, इसलिए हमारा लक्ष्य उनके सहयोग से इसे बनाना है। यदि आप किसी counselling body, सरकारी विभाग या संस्थान में कार्यरत हैं, तो office@superadmission.com पर संपर्क करें—हमें आपके सुझाव और योगदान से खुशी होगी।",
  },
  {
    question: "What is counselling?",
    questionHi: "Counselling क्या होती है?",
    answer:
      "In Indian higher education, counselling is the formal seat-allocation process that matches your entrance exam rank or score to a college seat. After exam results are declared, you register on a counselling portal, upload your documents, and submit your preferred list of colleges and courses. An allocation system then evaluates every applicant's rank, category rules, and available seats to assign each eligible candidate a seat. India does not have a single national counselling body instead there are up to 40+ major counselling authorities across the country.",
    answerHi:
      "भारतीय उच्च शिक्षा में, counselling वह औपचारिक seat-allocation प्रक्रिया है जो आपकी entrance exam rank या score के आधार पर college seat आवंटित करती है। परीक्षा परिणाम घोषित होने के बाद, आप counselling portal पर register करते हैं, अपने documents अपलोड करते हैं और colleges व courses की अपनी प्राथमिकता सूची जमा करते हैं। इसके बाद एक allocation system हर आवेदक की rank, category नियमों और उपलब्ध सीटों के आधार पर पात्र उम्मीदवार को सीट आवंटित करता है। भारत में कोई एक राष्ट्रीय counselling body नहीं है, बल्कि देश भर में 40+ प्रमुख counselling authorities हैं।",
    link: {
      text: "Read our guide: What is Counselling?",
      textHi: "हमारी गाइड पढ़ें: Counselling क्या है?",
      href: "/blog/what-is-counselling",
    },
  },
  {
    question: "Where is the Superadmission College Repository?",
    questionHi: "Superadmission College Repository कहाँ है?",
    answer:
      "The Superadmission College Repository is currently under development and not live yet. It is being built as a record of India's all degree-granting higher education institutions covering universities, colleges, and standalone institutions with structured profiles on courses, fees, cutoffs, rankings, facilities and much more sourced directly from official and verified resources.",
    answerHi:
      "Superadmission College Repository अभी निर्माणाधीन है और लाइव नहीं हुआ है। इसे भारत के सभी degree-granting उच्च शिक्षण संस्थानों—universities, colleges और standalone institutions—के एक विश्वसनीय रिकॉर्ड के रूप में तैयार किया जा रहा है, जिसमें courses, fees, cutoffs, rankings और सुविधाओं से जुड़ी जानकारी सीधे आधिकारिक और सत्यापित स्रोतों से ली जाएगी।",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-admissions-in-india-actually-work",
    title: "How Admissions in India Actually Work",
    author: "Unnati Vijay - Founder",
    date: "2 Nov 2026",
    readTime: "6 min read",
    excerpt:
      "A student cannot apply directly to a college in India. She must take an exam, go through counselling, and then complete admission. Here is how the full journey works.",
  },
  {
    slug: "education-policy-and-digital-india",
    title: "Education Policy and Digital India",
    author: "Unnati Vijay - Founder",
    date: "26 Nov 2026",
    readTime: "6 min read",
    excerpt:
      "The big plan for education in India and the digital tools that connect students to colleges. Covers NEP 2020, Aadhaar, DigiLocker, APAAR, the Academic Bank of Credits, DPDP and the IndiaAI Mission.",
  },
  {
    slug: "understanding-josaa",
    title: "Understanding JoSAA: how 50,000+ seats get allocated in 6 rounds",
    author: "Superadmission Team",
    date: "Sep 2026",
    readTime: "8 min read",
    excerpt:
      "JoSAA is one of the most complex seat allocation processes in the world. We break down how the algorithm works, and where it can be made more transparent.",
  },
];

export const STATS: Stat[] = [
  {
    number: "1.5L+",
    label: "Students served",
    subLabel: "Across all integrated counsellings",
  },
  {
    number: "12",
    label: "Counsellings integrated",
    subLabel: "Central and state bodies",
  },
  {
    number: "47",
    label: "Rounds digitized",
    subLabel: "Allocation rounds run on Superadmission",
  },
];

export const FEATURES: FeatureItem[] = [
  {
    title: "PraveshAI",
    description:
      "PraveshAI is the AI counsellor layer of Superadmission. It answers student questions about eligibility, cutoffs, college comparisons, and document requirements. It drafts emails to counselling authorities and pulls verified records directly from the student's Superadmission profile.",
  },
  {
    title: "Manifest",
    description:
      "Manifest is Superadmission's neutral college intelligence layer. It holds verified data on every degree-granting institution in India, including seats, branches, approval status, historical cutoffs, and fee structures. No paid listings. No sponsored placements.",
  },
  {
    title: "Digital Spot Round",
    description:
      "The Digital Spot Round environment lets counselling authorities run live allocation rounds online. Seats update in real time. Students see their status as decisions are made. Authorities get a full audit trail.",
  },
];

export const WORKS_WITH = [
  "DigiLocker",
  "Aadhaar",
  "APAAR",
  "NTA",
  "Digital India",
];

export const CHANGELOG_ENTRIES = [
  {
    version: "v0.9",
    date: "November 2026",
    title: "PraveshAI enters public beta",
    changes: [
      "PraveshAI is now available to students in the Superadmission playground",
      "College comparison now supports up to 10 institutions side by side",
      "Document checklist generation from student profile",
      "Manifest updated with 2026 NAAC accreditation data",
      "JoSAA round 7 data integrated",
    ],
  },
  {
    version: "v0.8",
    date: "October 2026",
    title: "Digital Spot Round pilot with JAC Delhi",
    changes: [
      "Digital Spot Round ran live with JAC Delhi for 8 rounds",
      "Real-time seat matrix updates for 42 participating institutions",
      "Audit trail export in PDF and JSON formats",
      "APAAR verification integrated into document check",
    ],
  },
  {
    version: "v0.7",
    date: "September 2026",
    title: "Manifest v1 launched",
    changes: [
      "Manifest goes live with data on 1,000+ institutions",
      "Seat matrix for JoSAA, JOSAA 2.0, JAC Delhi, and CSAB",
      "Historical cutoff data from 2018 onwards",
      "Branch-level fee structures added",
    ],
  },
];
