import type { Metadata } from "next";
import Link from "next/link";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";
import TreatmentTabs from "@/components/TreatmentTabs";
import { faqs, treatments } from "@/lib/clinic-data";

export const metadata: Metadata = {
  title: "시술안내 | 세이렌 클리닉",
  description: "세이렌 클리닉의 피부과·성형외과 대표 시술을 안내합니다.",
};

export default function TreatmentsPage() {
  return (
    <div className="flex flex-col gap-16 pb-10">
      <section className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6">
        <span className="inline-flex items-center rounded-full border border-border bg-white/60 px-4 py-1.5 text-xs font-medium text-primary">
          시술안내
        </span>
        <h1 className="mt-5 max-w-2xl text-3xl font-medium leading-snug text-foreground sm:text-4xl">
          피부과와 성형외과, 한 곳에서 이어지는 관리
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
          모든 시술은 상담을 통해 개인의 상태와 목표에 맞게 조정됩니다. 아래 정보는 참고용
          안내이며, 세부 방식과 비용은 1:1 상담에서 정확히 확인하실 수 있습니다.
        </p>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <TreatmentTabs treatments={treatments} />
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-medium text-foreground sm:text-3xl">자주 묻는 질문</h2>
        <div className="mt-8 flex flex-col gap-3">
          {faqs.map((faq) => (
            <details key={faq.question} className="glass group rounded-2xl px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-foreground marker:content-none">
                {faq.question}
                <CaretDown
                  size={18}
                  className="shrink-0 text-primary transition-transform duration-200 group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <GlassCard strong className="flex flex-col gap-5 py-10 text-center sm:py-12">
          <h2 className="text-2xl font-medium text-foreground">
            어떤 시술이 맞을지 고민되신다면
          </h2>
          <p className="text-sm text-muted-foreground">
            온라인 상담을 통해 상태를 먼저 알려주시면, 방문 전 대략적인 방향을 안내드립니다.
          </p>
          <div className="flex justify-center">
            <Link
              href="/reservation"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-on-primary transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
            >
              온라인 상담 신청하기
            </Link>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
