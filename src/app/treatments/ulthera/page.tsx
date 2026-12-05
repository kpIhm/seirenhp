import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";

export const metadata: Metadata = {
  title: "울쎄라 리프팅 | 서울대입구역 피부과",
  alternates: { canonical: "/treatments/ulthera" },
  description:
    "고강도 집속 초음파(HIFU)로 깊은 SMAS층까지 열 응고점을 만들어 즉각적인 수축과 리프팅 효과를 기대할 수 있는 울쎄라 시술을 안내합니다.",
};

export default function UltheraPage() {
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
        울쎄라 리프팅
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
        울쎄라는 고강도 집속 초음파(HIFU)를 활용해 피부 속 깊은 근막층에 열 응고점을 만들어줍니다.
        그 결과 중력에 의해 처져내려온 조직들이 수축하면서, 직접적인 리프팅 효과를 기대할 수
        있습니다.
      </p>

      <section className="mt-12">
        <h2 className="text-xl font-medium text-foreground sm:text-2xl">울쎄라 장비</h2>
        <GlassCard className="mt-6 overflow-hidden p-0">
          <div className="relative aspect-[3/4] w-full max-w-sm mx-auto">
            <Image
              src="/울쎄라기기.webp"
              alt="울쎄라 HIFU 리프팅 장비"
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-contain"
            />
          </div>
        </GlassCard>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-medium text-foreground sm:text-2xl">
          깊은 SMAS층까지 만드는 열 응고점
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          초음파 에너지를 피부 표면이 아닌 진피와 SMAS층 한 지점에 정확히 모아 순간적으로 섭씨
          60~70도의 열 응고점을 형성합니다. 이 열 응고점을 중심으로 조직이 즉각 수축하고, 이후
          콜라겐이 재생성되면서 탄력이 서서히 강화됩니다.
        </p>
        <GlassCard className="mt-6 overflow-hidden p-0">
          <Image
            src="/울쎄라원리.webp"
            alt="울쎄라 시술 원리: 초음파 에너지가 SMAS층에 열 응고점을 형성해 조직 수축을 유도하는 단면도"
            width={1453}
            height={1201}
            sizes="(max-width: 768px) 100vw, 768px"
            className="h-auto w-full"
          />
        </GlassCard>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <GlassCard className="flex flex-col gap-1.5">
            <span className="inline-flex w-fit items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold text-on-primary">
              STEP 1. 초점 조사
            </span>
            <p className="text-base font-semibold leading-snug text-foreground">
              SMAS층 한 지점에 초음파를 정밀하게 모아 열 응고점을 형성
            </p>
          </GlassCard>
          <GlassCard className="flex flex-col gap-1.5">
            <span className="inline-flex w-fit items-center rounded-full bg-primary px-3 py-1 text-xs font-semibold text-on-primary">
              STEP 2. 즉각 수축
            </span>
            <p className="text-base font-semibold leading-snug text-foreground">
              응고점을 중심으로 조직이 즉시 수축하고 콜라겐이 재생성되며 탄력 강화
            </p>
          </GlassCard>
        </div>
      </section>

      <GlassCard strong className="mt-12 flex flex-col items-center gap-4 py-10 text-center">
        <h2 className="text-2xl font-medium text-foreground">내 피부에 맞는 깊이가 궁금하다면</h2>
        <p className="text-sm text-muted-foreground">
          처짐 정도와 피부 두께에 따라 조사 깊이와 에너지 단계가 달라져 상담을 통한 확인이
          필요합니다.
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
