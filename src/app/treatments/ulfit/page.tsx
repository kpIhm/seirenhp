import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";

export const metadata: Metadata = {
  title: "울핏 지방분해 레이저 | 서울대입구역 피부과",
  alternates: { canonical: "/treatments/ulfit" },
  description:
    "6mm, 9mm 2단계 초음파 에너지로 진피와 피하지방층에 응고 구역을 형성해 바디리프팅과 탄력 개선을 돕는 울핏 지방분해 레이저를 안내합니다.",
};

export default function UlfitPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-10 sm:px-6">
      <Link
        href="/departments/dermatology"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft size={16} aria-hidden />
        피부과 목록으로
      </Link>

      <span className="mt-6 inline-flex items-center rounded-full border border-border bg-white/60 px-4 py-1.5 text-xs font-medium text-primary">
        피부과
      </span>
      <h1 className="mt-5 text-3xl font-medium leading-snug text-foreground sm:text-4xl">
        울핏 지방분해 레이저
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
        비수술적으로 부분 지방을 분해해 체형 라인을 관리하는 레이저 시술입니다. 6mm, 9mm 2단계
        초음파 에너지로 진피와 피하지방층에 응고 구역을 형성해 바디리프팅과 탄탄한 피부 탄력을
        기대할 수 있습니다.
      </p>

      <section className="mt-12">
        <h2 className="text-xl font-medium text-foreground sm:text-2xl">시술 장면</h2>
        <GlassCard className="mt-6 overflow-hidden p-0">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src="/울핏레이저시술장면.png"
              alt="울핏 지방분해 레이저 시술 장면"
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        </GlassCard>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-medium text-foreground sm:text-2xl">울핏이란?</h2>
        <GlassCard className="mt-6 overflow-hidden p-0">
          <Image
            src="/울핏레이저2.jpg"
            alt="울핏 시술 원리와 2단계 초음파 비만관리 설명"
            width={817}
            height={787}
            sizes="(max-width: 768px) 100vw, 768px"
            className="h-auto w-full"
          />
        </GlassCard>
      </section>

      <GlassCard strong className="mt-12 flex flex-col items-center gap-4 py-10 text-center">
        <h2 className="text-2xl font-medium text-foreground">내 체형에 맞는 강도가 궁금하다면</h2>
        <p className="text-sm text-muted-foreground">
          부위별 지방 두께와 목표에 따라 에너지 단계가 달라져 상담을 통한 확인이 필요합니다.
        </p>
        <Link
          href="/reservation"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-on-primary transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
        >
          온라인 상담 신청하기
        </Link>
      </GlassCard>
    </div>
  );
}
