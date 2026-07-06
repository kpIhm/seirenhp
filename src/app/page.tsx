import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck,
  MapPinLine,
  PhoneCall,
  ShieldCheck,
  Sparkle,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";
import { clinic, treatments } from "@/lib/clinic-data";

const values = [
  {
    icon: ShieldCheck,
    title: "청결한 진료 환경",
    desc: "시술 도구부터 상담 공간까지, 신뢰할 수 있는 위생 기준을 지킵니다.",
  },
  {
    icon: UsersThree,
    title: "전문의 1:1 상담",
    desc: "충분한 상담 시간을 통해 개인의 피부·골격 상태에 맞춘 계획을 제안합니다.",
  },
  {
    icon: Sparkle,
    title: "투명한 시술 안내",
    desc: "과장 없이 시술 원리와 회복 과정을 있는 그대로 안내드립니다.",
  },
];

const featured = [
  ...treatments.filter((t) => t.category === "성형외과").slice(0, 3),
  ...treatments.filter((t) => t.category === "피부과").slice(0, 3),
];

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-10">
      {/* Hero */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/lady_derma_poster.webp"
            className="absolute inset-0 -z-10 h-full w-full object-cover motion-reduce:hidden"
          >
            <source src="/lady_derma.mp4" type="video/mp4" />
          </video>
          <Image
            src="/lady_derma_poster.webp"
            alt=""
            fill
            aria-hidden
            className="absolute inset-0 -z-10 hidden object-cover motion-reduce:block"
          />
          <div className="grid gap-10 p-6 sm:p-10 md:grid-cols-2 md:items-center">
            <div className="p-5 sm:p-6">
              <span className="inline-flex items-center rounded-full border border-border bg-white/60 px-4 py-1.5 text-xs font-medium text-primary">
                성형외과 · 피부과
              </span>
              <h1 className="mt-5 text-4xl font-medium leading-tight text-foreground [text-shadow:0_0_4px_#fff,0_0_12px_#fff,0_0_22px_#fff,0_0_30px_#fff] sm:text-5xl">
                {clinic.tagline}
                <br />
                <span className="text-primary">{clinic.name}</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/80 [text-shadow:0_0_4px_#fff,0_0_10px_#fff,0_0_18px_#fff,0_0_24px_#fff]">
                투명한 상담과 청결한 진료 환경으로 레이저 리프팅, 색소 관리부터
                눈성형·코성형·안면거상술·지방성형 상담까지 함께합니다.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/reservation"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-on-primary transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <CalendarCheck size={18} weight="bold" aria-hidden />
                  온라인 상담 예약
                </Link>
                <Link
                  href="/treatments"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white/50 px-6 py-3 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-white/80"
                >
                  시술 안내 보기
                </Link>
              </div>
            </div>

            <div className="relative self-end p-5 sm:ml-10 sm:p-6 lg:ml-16">
              <p className="w-full text-center text-sm font-medium text-primary [text-shadow:0_0_4px_#fff,0_0_10px_#fff,0_0_16px_#fff]">
                진료 안내
              </p>
              <ul className="mt-4 space-y-4">
                <li className="flex items-start gap-3">
                  <PhoneCall
                    size={20}
                    className="mt-0.5 shrink-0 text-primary drop-shadow-[0_0_6px_#fff] drop-shadow-[0_0_10px_#fff]"
                    aria-hidden
                  />
                  <div>
                    <p className="text-sm text-foreground/80 [text-shadow:0_0_4px_#fff,0_0_10px_#fff,0_0_16px_#fff]">
                      대표 전화
                    </p>
                    <a
                      href={clinic.phoneHref}
                      className="text-base font-medium text-foreground [text-shadow:0_0_4px_#fff,0_0_10px_#fff,0_0_18px_#fff,0_0_24px_#fff]"
                    >
                      {clinic.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPinLine
                    size={20}
                    className="mt-0.5 shrink-0 text-primary drop-shadow-[0_0_6px_#fff] drop-shadow-[0_0_10px_#fff]"
                    aria-hidden
                  />
                  <div>
                    <p className="text-sm text-foreground/80 [text-shadow:0_0_4px_#fff,0_0_10px_#fff,0_0_16px_#fff]">
                      오시는 길
                    </p>
                    <p className="text-base font-medium text-foreground [text-shadow:0_0_4px_#fff,0_0_10px_#fff,0_0_18px_#fff,0_0_24px_#fff]">
                      {clinic.address}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CalendarCheck
                    size={20}
                    className="mt-0.5 shrink-0 text-primary drop-shadow-[0_0_6px_#fff] drop-shadow-[0_0_10px_#fff]"
                    aria-hidden
                  />
                  <div>
                    <p className="text-sm text-foreground/80 [text-shadow:0_0_4px_#fff,0_0_10px_#fff,0_0_16px_#fff]">
                      진료 시간
                    </p>
                    <p className="text-base font-medium text-foreground [text-shadow:0_0_4px_#fff,0_0_10px_#fff,0_0_18px_#fff,0_0_24px_#fff]">
                      평일 10:00 - 19:00 · 토요일 10:00 - 15:00
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-3">
          {values.map(({ icon: Icon, title, desc }) => (
            <GlassCard key={title}>
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon size={22} weight="duotone" aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-medium text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Featured treatments */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-medium text-primary">시술안내</p>
            <h2 className="mt-1 text-2xl font-medium text-foreground sm:text-3xl">
              대표 시술 안내
            </h2>
          </div>
          <Link
            href="/treatments"
            className="hidden text-sm font-medium text-primary hover:underline sm:inline"
          >
            전체보기 →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <GlassCard key={t.name} className="flex flex-col">
              <span className="inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {t.category}
              </span>
              <h3 className="mt-3 text-lg font-medium text-foreground">{t.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {t.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {t.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>

        <Link
          href="/treatments"
          className="mt-6 inline-flex text-sm font-medium text-primary hover:underline sm:hidden"
        >
          전체보기 →
        </Link>
      </section>

      {/* CTA band */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <GlassCard strong className="flex flex-col items-center gap-5 py-10 text-center sm:py-14">
          <h2 className="text-2xl font-medium text-foreground sm:text-3xl">
            나에게 맞는 관리, 상담으로 시작하세요
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            부담 없는 온라인 상담 신청 후 담당 상담팀이 순차적으로 연락드립니다.
          </p>
          <Link
            href="/reservation"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-on-primary transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
          >
            <CalendarCheck size={18} weight="bold" aria-hidden />
            온라인 상담 신청하기
          </Link>
        </GlassCard>
      </section>
    </div>
  );
}
