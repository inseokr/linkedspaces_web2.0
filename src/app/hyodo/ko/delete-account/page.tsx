import type { Metadata } from "next";
import DeleteAccountDoc from "@/hyodo/components/DeleteAccountDoc";

export const metadata: Metadata = {
  title: "계정 삭제",
  description:
    "앱에서 또는 이메일로 Hyodo 계정과 데이터를 삭제하는 방법을 알려 드립니다.",
  alternates: {
    canonical: "/ko/delete-account",
    languages: { en: "/delete-account", ko: "/ko/delete-account" },
  },
};

export default function HyodoKoDeleteAccountPage() {
  return <DeleteAccountDoc locale="ko" />;
}
