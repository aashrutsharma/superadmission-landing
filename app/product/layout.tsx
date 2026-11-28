import type { Metadata } from "next";

const ogImage =
  "/api/og?title=Product+%E2%80%94+Dashboard%2C+PraveshAI%2C+Digital+Spot+Round+%26+Manifest&bg=morning";

export const metadata: Metadata = {
  title: "Product — Dashboard, PraveshAI, Digital Spot Round & Manifest",
  description:
    "Explore the Superadmission Suite: unified counselling Dashboard with Aadhaar/DigiLocker SSO, domain-grounded PraveshAI admissions assistant, Fully Digital Spot/Mop-Up Rounds, and Manifest open college repository.",
  alternates: { canonical: "/product" },
  openGraph: {
    title: "Product — Dashboard, PraveshAI, Digital Spot Round & Manifest",
    description:
      "Unified counselling Dashboard, domain-grounded PraveshAI, Digital Spot Rounds, and Manifest college repository.",
    images: [{ url: ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage],
  },
};

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return children;
}
