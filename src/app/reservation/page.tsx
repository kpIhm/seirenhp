import type { Metadata } from "next";
import { Suspense } from "react";
import { PhoneCall } from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";
import ReservationForm from "@/components/ReservationForm";
import { clinic } from "@/lib/clinic-data";

export const metadata: Metadata = {
  title: "상담예약",
  alternates: { canonical: "/reservation" },
  description: "세이렌의원 온라인 상담 신청 페이지입니다.",
};

export default function ReservationPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-10 sm:px-6">
      <span className="inline-flex items-center rounded-full border border-border bg-white/60 px-4 py-1.5 text-xs font-medium text-primary">
        온라인예약 · 상담
      </span>
      <h1 className="mt-5 max-w-2xl text-3xl font-medium leading-snug text-foreground sm:text-4xl">
        상담 신청, 순서대로 연락드립니다
      </h1>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
        급하신 경우 전화 상담이 더 빠릅니다. 온라인 신청은 방문 전 상황을 미리 파악하는 데
        도움이 됩니다.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
        <Suspense fallback={<div className="glass-strong h-96 rounded-3xl" />}>
          <ReservationForm />
        </Suspense>

        <div className="flex flex-col gap-5">
          <GlassCard>
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <PhoneCall size={22} weight="duotone" aria-hidden />
            </div>
            <p className="mt-4 text-sm font-medium text-foreground">빠른 전화 상담</p>
            <a href={clinic.phoneHref} className="mt-1 block text-xl font-medium text-primary">
              {clinic.phone}
            </a>
            <p className="mt-2 text-xs text-muted-foreground">
              평일 10:00 - 19:00 · 토요일 10:00 - 15:00 · 일요일·공휴일 휴진
            </p>
          </GlassCard>

          <GlassCard>
            <p className="text-sm font-medium text-foreground">상담 전 참고해주세요</p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
              <li>· 개인의 피부·골격 상태에 따라 결과와 회복 기간이 달라질 수 있습니다.</li>
              <li>· 정확한 진단과 비용 안내는 방문 상담 후 확정됩니다.</li>
              <li>· 만 14세 미만은 온라인 신청 대신 보호자와 함께 전화로 상담을 신청해주세요.</li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
