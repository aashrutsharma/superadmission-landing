import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "State of Admissions — India Higher Education Data & Research",
  description:
    "Open socio-academic overview of Indian higher education admissions: 64,756 institutions, 40+ counselling authorities, 1.5 Cr+ annual applications, 50% GER by 2035, reservation matrices, and seat wastage.",
  alternates: { canonical: "/state-of-admissions" },
};

export default function StateOfAdmissionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
