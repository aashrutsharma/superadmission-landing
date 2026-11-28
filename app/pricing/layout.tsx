import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing — Free for Students, Built to Scale with Institutions",
  description:
    "Superadmission is always free for students. Custom institutional and counselling authority integrations for verified seat matrices, DigiLocker/APAAR pulls, and Digital Spot Rounds.",
  alternates: { canonical: "/pricing" },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
