import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { ViewModeProvider } from "@/lib/view-mode";

const SITE_URL = "https://superadmission.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Superadmission — Digital Public Infrastructure for Indian College Admissions",
    template: "%s | Superadmission",
  },
  description:
    "Superadmission is building unified Digital Public Infrastructure for India's higher education admissions—bringing 40+ counselling authorities and 58,000+ institutions onto one platform with Aadhaar/DigiLocker SSO, PraveshAI guidance, Digital Spot Rounds, and the Manifest open college repository.",
  keywords: [
    "Superadmission",
    "Indian college admissions",
    "UPI of admissions",
    "counselling portal India",
    "PraveshAI",
    "Manifest college repository",
    "Digital Spot Round",
    "JoSAA counselling",
    "NEET counselling",
    "CUET admissions",
    "DigiLocker admissions",
    "APAAR ID",
    "India Stack education",
    "NEP 2020 50% GER",
  ],
  authors: [{ name: "Superadmission", url: SITE_URL }],
  creator: "Fairhold Corporation Pvt. Ltd.",
  publisher: "Superadmission",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/images/Superadmission_Icon_New.png", type: "image/png" },
      { url: "/images/icon-light.png", media: "(prefers-color-scheme: light)", type: "image/png" },
      { url: "/images/icon-dark.png", media: "(prefers-color-scheme: dark)", type: "image/png" },
    ],
    shortcut: "/images/Superadmission_Icon_New.png",
    apple: "/images/Superadmission_Icon_New.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    url: SITE_URL,
    siteName: "Superadmission",
    title: "Superadmission — Digital Public Infrastructure for Indian College Admissions",
    description:
      "Unifying 40+ counselling authorities and 58,000+ institutions for 4.5 crore+ students across India.",
    images: [
      {
        url: "/api/og?title=Digital+Public+Infrastructure+for+Indian+College+Admissions&bg=hero",
        width: 1200,
        height: 630,
        alt: "Superadmission — Unified Indian College Admissions Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Superadmission — Digital Public Infrastructure for Indian College Admissions",
    description:
      "Building the UPI of admissions: one workspace, Aadhaar & DigiLocker verification, PraveshAI, and Manifest.",
    images: ["/api/og?title=Digital+Public+Infrastructure+for+Indian+College+Admissions&bg=hero"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "education",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Superadmission",
      url: SITE_URL,
      email: "office@superadmission.com",
      description:
        "Unified Digital Public Infrastructure for Indian higher education admissions.",
      foundingLocation: {
        "@type": "Place",
        name: "New Delhi, India",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Superadmission",
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: ["en-IN", "hi-IN"],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body
        className="min-h-full bg-white text-[#111]"
        style={{ fontFamily: "'Inter', 'Noto Sans Devanagari', ui-sans-serif, system-ui, -apple-system, sans-serif" }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Suspense fallback={null}>
          <ViewModeProvider>
            {/* Outer Wrapper: Centers the entire layout across mobile, tablet, laptop & big displays */}
            <div className="min-h-screen bg-white flex justify-center w-full overflow-x-clip">
              <div className="w-full max-w-[960px] xl:max-w-[1040px] 2xl:max-w-[1120px] flex flex-col md:flex-row min-h-screen relative">
                {/* Navigation: Sticky Top Bar + Drawer on mobile, Sticky Sidebar on md+ */}
                <Sidebar />
                {/* Right Content Area: Fluid across mobile/tablet, centered reading measure on desktop/4K */}
                <main className="flex-1 min-w-0 w-full min-h-screen md:border-l md:border-gray-200/80 px-4 sm:px-7 md:px-8 lg:px-11 py-6 sm:py-8 md:py-10 bg-white md:max-w-[730px] xl:max-w-[768px] 2xl:max-w-[848px]">
                  {children}
                </main>
              </div>
            </div>
          </ViewModeProvider>
        </Suspense>
      </body>
    </html>
  );
}
