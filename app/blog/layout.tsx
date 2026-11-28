import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Essays on Indian Admissions & Education Infrastructure",
  description:
    "In-depth articles on how Indian college admissions work, JoSAA seat allocation, NEP 2020, Aadhaar, DigiLocker, APAAR, and building digital public infrastructure for education.",
  alternates: { canonical: "/blog" },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
