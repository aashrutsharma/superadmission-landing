import type { Metadata } from "next";

const ogImage =
  "/api/og?title=Pricing+%E2%80%94+Free+for+Students%2C+Built+to+Scale+with+Institutions&bg=morning";

export const metadata: Metadata = {
  title: "Pricing — Free for Students, Built to Scale with Institutions",
  description:
    "Superadmission is always free for students. Custom institutional and counselling authority integrations for verified seat matrices, DigiLocker/APAAR pulls, and Digital Spot Rounds.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing — Free for Students, Built to Scale with Institutions",
    description:
      "Always free for students. Institutional and authority integrations built to scale.",
    images: [{ url: ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage],
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
