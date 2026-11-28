import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product — Dashboard, PraveshAI, Digital Spot Round & Manifest",
  description:
    "Explore the Superadmission Suite: unified counselling Dashboard with Aadhaar/DigiLocker SSO, domain-grounded PraveshAI admissions assistant, Fully Digital Spot/Mop-Up Rounds, and Manifest open college repository.",
  alternates: { canonical: "/product" },
};

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return children;
}
