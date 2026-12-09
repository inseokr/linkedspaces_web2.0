import type { Metadata } from "next";
import LegalDoc from "@/hyodo/components/LegalDoc";

export const metadata: Metadata = {
  title: "이용약관",
  description: "Hyodo 이용약관입니다.",
  alternates: {
    canonical: "/ko/terms",
    languages: { en: "/terms", ko: "/ko/terms" },
  },
};

export default function HyodoKoTermsPage() {
  return <LegalDoc kind="terms" locale="ko" />;
}
