import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CaretDown } from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";
import { faqs } from "@/lib/clinic-data";
import { departments } from "@/lib/menu";

export const metadata: Metadata = {
  title: "진료안내 | 성형외과 · 피부과 · 쁘띠성형",
  description: "세이렌의원 성형외과·피부과·쁘띠성형·특화클리닉 진료 메뉴를 한눈에 안내합니다.",
  alternates: { canonical: "/treatments" },
};

export default function TreatmentsPage() {
  return (
    <div className="flex flex-col gap-16 pb-10">
      <section className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6">
        <span className="inline-flex items-center rounded-full border border-border bg-white/60 px-4 py-1.5 text-xs font-medium text-primary">
          진료안내
        </span>
        <h1 className="mt-5 max-w-2xl text-3xl font-medium leading-snug text-foreground sm:text-4xl">
          성형외과 · 피부과 · 쁘띠성형
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
          모든 시술은 상담에서 개인의 상태와 목표를 확인한 뒤 정합니다. 아래 정보는 참고용 안내이며,
          세부 방법과 비용은 진료 상담에서 확인하실 수 있습니다.
        </p>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-5 px-4 sm:grid-cols-2 sm:px-6">
        {departments.map((d) => (
          <Link key={d.slug} href={`/departments/${d.slug}`} className="block transition-transform hover:-translate-y-0.5">
            <GlassCard className="flex h-full flex-col">
              <p className="text-sm font-medium text-primary">{d.label}</p>
              <h2 className="mt-1 text-xl font-medium text-foreground">{d.headline}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {d.groups.map((g) => g.title).join(" · ")}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                진료 메뉴 보기 <ArrowRight size={16} aria-hidden />
              </span>
            </GlassCard>
          </Link>
        ))}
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
    </div>
  );
}
