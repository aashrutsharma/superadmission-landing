import type { Metadata } from "next";

const ogImage =
  "/api/og?title=Blog+%E2%80%94+Essays+on+Indian+Admissions+%26+Education+Infrastructure&bg=evening";

export const metadata: Metadata = {
  title: "Blog — Essays on Indian Admissions & Education Infrastructure",
  description:
    "In-depth articles on how Indian college admissions work, JoSAA seat allocation, NEP 2020, Aadhaar, DigiLocker, APAAR, and building digital public infrastructure for education.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog — Essays on Indian Admissions & Education Infrastructure",
    description:
      "Essays on Indian college admissions, JoSAA seat allocation, NEP 2020, and digital public infrastructure.",
    images: [{ url: ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage],
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
