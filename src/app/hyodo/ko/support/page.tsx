import type { Metadata } from "next";
import LegalDoc from "@/hyodo/components/LegalDoc";

export const metadata: Metadata = {
  title: "고객 지원",
  description: "Hyodo 사용 방법, 문제 해결, 문의 방법을 알려 드립니다.",
  alternates: {
    canonical: "/ko/support",
    languages: { en: "/support", ko: "/ko/support" },
  },
};

export default function HyodoKoSupportPage() {
  return <LegalDoc kind="support" locale="ko" />;
}
