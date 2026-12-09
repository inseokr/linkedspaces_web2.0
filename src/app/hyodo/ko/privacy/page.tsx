import type { Metadata } from "next";
import LegalDoc from "@/hyodo/components/LegalDoc";

export const metadata: Metadata = {
  title: "개인정보 처리방침",
  description:
    "Hyodo가 수집하는 정보, 수집하는 이유, 볼 수 있는 사람, 삭제 방법을 알려 드립니다.",
  alternates: {
    canonical: "/ko/privacy",
    languages: { en: "/privacy", ko: "/ko/privacy" },
  },
};

export default function HyodoKoPrivacyPage() {
  return <LegalDoc kind="privacy" locale="ko" />;
}
