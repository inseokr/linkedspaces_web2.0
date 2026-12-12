import LegalPage from "@/hyodo/components/LegalPage";
import { legalPath, SUPPORT_EMAIL, type Locale } from "@/hyodo/lib/site";

// Facts match the hosted pocketverse support page ("Deleting your data") and
// privacy policy ("Deleting your data"). Korean wording is reused from
// support.ko.md and privacy-policy.ko.md. Required by Google Play: a web page
// explaining how to request deletion.
const T = {
  en: {
    eyebrow: "Your data",
    title: "Delete your account",
    intro: "You can delete your Hyodo account and data at any time.",
    inApp: "In the app",
    steps: [
      "Open Hyodo.",
      "Go to Settings.",
      "Tap Delete my data and confirm.",
    ],
    inAppNote:
      "This removes your account, your family link, your family room messages and voice notes, your profile photo, your night summaries and your app usage history from our server, and your data from your phone. It can't be undone.",
    noApp: "No longer have the app?",
    mailSubject: "Delete my Hyodo data",
    mailBody:
      "Please delete my Hyodo data.\n\nFamily code: \nMy name in the app: \n",
    noAppBefore: "If you can't open the app, email ",
    noAppAfter:
      " from the address you use and tell us your family code (the 6-character code you used to connect). We will delete the data and confirm by email.",
    deleted: "What gets deleted",
    list: [
      "Your account and your family link",
      "Your family room messages and voice notes",
      "Your profile photo",
      "Your night summaries and sleeping hours",
      "Your app usage history",
      "Your data on your phone",
    ],
    note: "When everyone leaves a family, the family itself is deleted. Uninstalling the app stops all collection. See the Privacy Policy for how long each kind of data is kept.",
    privacy: "Privacy Policy",
  },
  ko: {
    eyebrow: "내 데이터",
    title: "계정 삭제",
    intro: "Hyodo 계정과 데이터는 언제든지 삭제하실 수 있습니다.",
    inApp: "앱에서 삭제하기",
    steps: [
      "Hyodo를 엽니다.",
      "설정으로 이동합니다.",
      "내 데이터 삭제를 누르고 확인합니다.",
    ],
    inAppNote:
      "계정, 가족 연결, 가족방 메시지와 음성 메시지, 프로필 사진, 밤 요약, 앱 사용 기록이 서버에서 삭제되고 휴대폰의 데이터도 지워집니다. 되돌릴 수 없습니다.",
    noApp: "앱이 더 이상 없으신가요?",
    mailSubject: "Hyodo 내 데이터 삭제 요청",
    mailBody:
      "Hyodo 데이터를 삭제해 주세요.\n\n가족 코드: \n앱에서 쓰던 이름: \n",
    noAppBefore: "앱을 열 수 없는 경우에는 사용하시는 주소로 ",
    noAppAfter:
      "에 가족 코드(연결할 때 사용한 6자리 코드)를 적어 보내 주세요. 데이터를 삭제한 뒤 이메일로 알려 드리겠습니다.",
    deleted: "삭제되는 정보",
    list: [
      "계정과 가족 연결",
      "가족방 메시지와 음성 메시지",
      "프로필 사진",
      "밤 요약과 주무시는 시간",
      "앱 사용 기록",
      "휴대폰에 있는 데이터",
    ],
    note: "모든 구성원이 나가면 가족이 삭제됩니다. 앱을 삭제하시면 모든 수집이 중단됩니다. 데이터별 보관 기간은 개인정보 처리방침을 확인해 주세요.",
    privacy: "개인정보 처리방침",
  },
} as const;

export default function DeleteAccountDoc({ locale }: { locale: Locale }) {
  const t = T[locale];
  const href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(t.mailSubject)}&body=${encodeURIComponent(t.mailBody)}`;
  return (
    <LegalPage
      eyebrow={t.eyebrow}
      title={t.title}
      intro={t.intro}
      showLastUpdated={false}
      locale={locale}
      altHref={legalPath(locale === "ko" ? "en" : "ko", "delete-account")}
    >
      <h2>{t.inApp}</h2>
      <ol>
        {t.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <p>{t.inAppNote}</p>

      <h2>{t.noApp}</h2>
      <p>
        {t.noAppBefore}
        <a href={href}>{SUPPORT_EMAIL}</a>
        {t.noAppAfter}
      </p>

      <h2>{t.deleted}</h2>
      <ul>
        {t.list.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <p>
        {t.note} <a href={legalPath(locale, "privacy")}>{t.privacy}</a>
      </p>
    </LegalPage>
  );
}
