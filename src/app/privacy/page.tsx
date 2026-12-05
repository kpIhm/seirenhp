import type { Metadata } from "next";
import GlassCard from "@/components/GlassCard";
import { clinic } from "@/lib/clinic-data";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "세이렌의원 홈페이지 개인정보처리방침입니다.",
  alternates: { canonical: "/privacy" },
};

// 기획서 결정 사항 기준 초안: 보유기간 상담 종료 후 1년, 병력·복용약은 온라인으로 받지 않음,
// 마케팅 수신 동의는 선택. 문자 발송 업체가 정해지면 "처리 위탁" 항목을 고쳐야 합니다.
const sections: { title: string; body: string[] }[] = [
  {
    title: "1. 수집하는 개인정보 항목",
    body: [
      "필수: 이름, 연락처, 상담 분야, 상담 방식",
      "선택: 관심 시술, 희망 날짜·시간대, 초진·재진 여부, 알게 된 경로, 문의 내용",
      "자동 수집: 접속 기록(IP 주소, 접속 시각) — 부정 이용 방지 목적",
      "병력, 복용 중인 약 등 건강에 관한 정보는 온라인으로 받지 않으며, 방문 상담 시 확인합니다.",
    ],
  },
  {
    title: "2. 수집·이용 목적",
    body: [
      "상담 신청 접수, 상담 일정 안내 및 확정, 진료 예약 관련 연락",
      "마케팅 정보 수신에 동의한 경우에 한해 이벤트·진료 소식 문자 발송",
    ],
  },
  {
    title: "3. 보유 및 이용 기간",
    body: [
      "상담 신청 정보는 상담 종료 후 1년간 보관한 뒤 지체 없이 파기합니다.",
      "마케팅 수신 동의 정보는 동의를 철회할 때까지 보관합니다.",
      "다른 법령에 따라 보관이 필요한 경우에는 해당 법령이 정한 기간 동안 보관합니다.",
    ],
  },
  {
    title: "4. 동의를 거부할 권리",
    body: [
      "개인정보 수집·이용에 동의하지 않으실 수 있습니다. 다만 필수 항목에 동의하지 않으시면 온라인 상담 신청을 하실 수 없으며, 전화로 상담을 신청하실 수 있습니다.",
      "마케팅 정보 수신 동의는 선택이며, 동의하지 않아도 상담 신청에 영향이 없습니다.",
    ],
  },
  {
    title: "5. 제3자 제공 및 처리 위탁",
    body: [
      "세이렌의원은 이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다.",
      "상담 안내 문자 발송 등 처리 업무를 외부에 맡기는 경우, 맡는 업체와 업무 내용을 이 방침에 공개합니다.",
    ],
  },
  {
    title: "6. 만 14세 미만 아동",
    body: ["만 14세 미만 아동의 상담 신청은 온라인으로 받지 않으며, 법정대리인과 함께 전화로 안내드립니다."],
  },
  {
    title: "7. 파기 절차 및 방법",
    body: [
      "보유 기간이 지난 개인정보는 자동으로 파기하며, 전자 파일은 복구할 수 없는 방법으로 삭제합니다.",
    ],
  },
  {
    title: "8. 안전성 확보 조치",
    body: [
      "전 구간 암호화 통신(HTTPS), 연락처 암호화 저장, 관리자 접근 권한 제한 및 접속 기록 보관을 시행합니다.",
    ],
  },
  {
    title: "9. 이용자의 권리",
    body: [
      "이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지를 요청할 수 있으며, 아래 연락처로 요청하시면 지체 없이 조치합니다.",
    ],
  },
  {
    title: "10. 개인정보 보호책임자",
    body: [
      `성명: ${clinic.representative} (대표원장)`,
      `연락처: ${clinic.phone} · seiren01@naver.com`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-16 pt-10 sm:px-6">
      <h1 className="text-3xl font-medium leading-snug text-foreground">개인정보처리방침</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        {clinic.name}(이하 &lsquo;병원&rsquo;)은 개인정보 보호법에 따라 이용자의 개인정보를 보호하고,
        관련 고충을 신속하게 처리하기 위해 다음과 같이 개인정보처리방침을 둡니다.
      </p>
      <GlassCard className="mt-8 flex flex-col gap-7">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-base font-semibold text-foreground">{s.title}</h2>
            <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
              {s.body.map((line) => (
                <li key={line}>· {line}</li>
              ))}
            </ul>
          </section>
        ))}
      </GlassCard>
      <p className="mt-6 text-xs text-muted-foreground">이 방침은 홈페이지 게시일부터 시행합니다.</p>
    </div>
  );
}
