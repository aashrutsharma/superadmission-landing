import type { Metadata } from "next";

const ogImage =
  "/api/og?title=State+of+Admissions+%E2%80%94+India+Higher+Education+Data+%26+Research&bg=afternoon";

export const metadata: Metadata = {
  title: "State of Admissions — India Higher Education Data & Research",
  description:
    "Open socio-academic overview of Indian higher education admissions: 64,756 institutions, 40+ counselling authorities, 1.5 Cr+ annual applications, 50% GER by 2035, reservation matrices, and seat wastage.",
  alternates: { canonical: "/state-of-admissions" },
  openGraph: {
    title: "State of Admissions — India Higher Education Data & Research",
    description:
      "64,756 institutions, 40+ counselling authorities, 1.5 Cr+ annual applications, 50% GER by 2035, and seat wastage.",
    images: [{ url: ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [ogImage],
  },
};

export default function StateOfAdmissionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
