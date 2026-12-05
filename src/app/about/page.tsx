import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Broom,
  ChatCircleDots,
  ClockCountdown,
  Drop,
  ShieldCheck,
  UserCircle,
} from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";
import { clinic, doctors } from "@/lib/clinic-data";

export const metadata: Metadata = {
  title: "병원소개 | 대표원장 인사말",
  alternates: { canonical: "/about" },
  description: "세이렌의원 대표원장 인사말, 세이렌의 약속, 의료진을 소개합니다.",
};

const promises = [
  "정직한 제품과 다양한 임상 경험을 토대로, 고객이 만족하는 의료 서비스를 제공하겠습니다.",
  "미(美)는 아트(ART)라는 생각으로, 독창적이고 오래가는 심미감을 전해 드리겠습니다.",
  "모두가 건강한 아름다움을 간직하는 그날을 위해 최선을 다하는 세이렌이 되겠습니다.",
];

const principles = [
  {
    icon: Broom,
    title: "위생 프로토콜",
    desc: "시술 도구 소독과 상담·시술 공간 세척 기준을 정해두고 매일 지킵니다.",
  },
  {
    icon: ChatCircleDots,
    title: "충분한 상담 시간",
    desc: "결정을 서두르지 않도록 질문하고 고민할 시간을 충분히 드립니다.",
  },
  {
    icon: ShieldCheck,
    title: "과장 없는 안내",
    desc: "기대할 수 있는 결과와 회복 기간을 있는 그대로 설명합니다.",
  },
  {
    icon: Drop,
    title: "프라이버시 보호",
    desc: "독립된 상담·시술 공간에서 타인과 마주치지 않도록 동선을 배려합니다.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-20 pb-10">
      <section className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6">
        <span className="inline-flex items-center rounded-full border border-border bg-white/60 px-4 py-1.5 text-xs font-medium text-primary">
          병원소개
        </span>
        <h1 className="mt-5 max-w-2xl text-3xl font-medium leading-snug text-foreground sm:text-4xl">
          안면거상술과 실리프팅 중심으로 진료하는
          <br />
          <span className="text-primary">{clinic.name}</span>입니다.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
          성형외과와 피부과 진료를 함께 운영하며, 레이저 리프팅·색소 관리부터 눈성형·코성형·
          안면거상술·지방성형 상담까지 한 곳에서 이어지는 케어를 제공합니다. 모든 상담은 강요
          없이, 충분한 설명과 함께 진행됩니다.
        </p>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <GlassCard strong className="grid gap-8 p-8 sm:p-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="text-sm font-medium text-primary">대표원장 인사말</p>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground/90">
              <p>안녕하세요. 세이렌의원 피부과·성형외과 대표원장 임기표입니다.</p>
              <p>
                세이렌의원 피부과·성형외과는 축적된 경험과 노하우를 바탕으로 진료합니다. 세심한 손길의
                디자인과 전문적인 시술로 안전하고 확실하게, 본연의 아름다움을 극대화해 드립니다.
              </p>
              <p>또한 오직 고객을 위해 끊임없이 연구하고, 고객 만족을 위해 노력하는 병원입니다.</p>
              <p>감사합니다.</p>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">세이렌의원 피부과·성형외과</p>
            <p className="font-brand mt-1 text-xl text-foreground">대표원장 임기표</p>
          </div>
          <div>
            <p className="text-sm font-medium text-primary">세이렌의 약속</p>
            <ol className="mt-4 space-y-4">
              {promises.map((promise, i) => (
                <li key={promise} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-on-primary">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-foreground/90">{promise}</span>
                </li>
              ))}
            </ol>
          </div>
        </GlassCard>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-medium text-foreground sm:text-3xl">진료 원칙</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {principles.map(({ icon: Icon, title, desc }) => (
            <GlassCard key={title} className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon size={22} weight="duotone" aria-hidden />
              </div>
              <div>
                <h3 className="text-lg font-medium text-foreground">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Medical staff */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <h2 className="text-2xl font-medium text-foreground sm:text-3xl">의료진 소개</h2>
        <div className="mt-8 flex flex-col gap-6">
          {doctors.map((doctor) => {
            const hasDetails =
              doctor.education || doctor.training || doctor.career || doctor.procedures;

            return (
              <GlassCard key={doctor.name} className="flex flex-col gap-6">
                <div className="flex items-center gap-4">
                  {doctor.photo ? (
                    <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full bg-primary/10">
                      <Image
                        src={doctor.photo}
                        alt={`${doctor.name} ${doctor.role} 사진`}
                        fill
                        sizes="128px"
                        className="object-cover"
                        style={{ objectPosition: "center 20%" }}
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <UserCircle size={32} weight="duotone" aria-hidden />
                    </div>
                  )}
                  <div>
                    <p className="text-xs font-medium text-primary">{doctor.role}</p>
                    <p className="mt-1 text-lg font-medium text-foreground">
                      {doctor.name}
                      {doctor.hanja && (
                        <span className="ml-1.5 text-sm font-normal text-muted-foreground">
                          ({doctor.hanja})
                        </span>
                      )}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{doctor.department}</p>
                  </div>
                </div>

                {hasDetails ? (
                  <div className="grid gap-x-6 gap-y-5 border-t border-border pt-6 sm:grid-cols-2">
                    <div className="flex flex-col gap-5">
                      {doctor.education && (
                        <div>
                          <h3 className="text-base font-semibold tracking-wide text-primary">학력</h3>
                          <ul className="mt-2 space-y-1.5 text-[15px] font-medium leading-relaxed tracking-tight text-foreground/90">
                            {doctor.education.map((item) => (
                              <li key={item} className="pl-4 indent-[-1rem]">
                                · {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {doctor.career && (
                        <div>
                          <h3 className="text-base font-semibold tracking-wide text-primary">경력</h3>
                          <ul className="mt-2 space-y-1.5 text-[15px] font-medium leading-relaxed tracking-tight text-foreground/90">
                            {doctor.career.map((item) => (
                              <li key={item} className="pl-4 indent-[-1rem]">
                                · {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col gap-5">
                      {doctor.training && (
                        <div>
                          <h3 className="text-base font-semibold tracking-wide text-primary">연수</h3>
                          <ul className="mt-2 space-y-1.5 text-[15px] font-medium leading-relaxed tracking-tight text-foreground/90">
                            {doctor.training.map((item) => (
                              <li key={item} className="pl-4 indent-[-1rem]">
                                · {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {doctor.procedures && (
                        <div>
                          <h3 className="text-base font-semibold tracking-wide text-primary">주요 수술·시술</h3>
                          <ul className="mt-2 space-y-1.5 text-[15px] font-medium leading-relaxed tracking-tight text-foreground/90">
                            {doctor.procedures.map((item) => (
                              <li key={item} className="pl-4 indent-[-1rem]">
                                · {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="border-t border-border pt-4 text-sm text-muted-foreground">
                    자세한 약력·경력 사항은 준비 중이며 순차적으로 업데이트될 예정입니다.
                  </p>
                )}
              </GlassCard>
            );
          })}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <GlassCard strong className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <ClockCountdown size={24} weight="duotone" aria-hidden />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">진료 시간</p>
              <p className="mt-1 text-sm text-muted-foreground">
                평일 10:00 - 19:00 · 토요일 10:00 - 15:00 · 일요일·공휴일 휴진
              </p>
            </div>
          </div>
          <Link
            href="/location"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-white/50 px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-white/80"
          >
            오시는 길 보기
          </Link>
        </GlassCard>
      </section>
    </div>
  );
}
