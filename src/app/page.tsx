import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CalendarCheck,
  MapPinLine,
  PhoneCall,
} from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";
import { clinic, posts } from "@/lib/clinic-data";
import { departments, specialClinic } from "@/lib/menu";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const mainDepartments = departments.filter((d) => d.slug !== "special-clinic");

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
                <span className="mt-2 block text-xl text-foreground/80 sm:text-2xl">{clinic.departments}</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-foreground/80 [text-shadow:0_0_4px_#fff,0_0_10px_#fff,0_0_18px_#fff,0_0_24px_#fff]">
                {clinic.slogan}. 서울대입구역에서 안면거상술·실리프팅부터 눈·코·지방성형,
                레이저와 쁘띠성형까지 진료합니다.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/reservation"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-on-primary transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <CalendarCheck size={18} weight="bold" aria-hidden />
                  온라인 상담 예약
                </Link>
                <a
                  href={clinic.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white/50 px-6 py-3 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-white/80"
                >
                  <PhoneCall size={18} aria-hidden />
                  전화 상담 {clinic.phone}
                </a>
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

      {/* 진료과 바로가기 */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-medium text-primary">진료과목</p>
        <h2 className="mt-1 text-2xl font-medium text-foreground sm:text-3xl">진료과 바로가기</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {mainDepartments.map((d) => (
            <Link
              key={d.slug}
              href={`/departments/${d.slug}`}
              className="block transition-transform duration-200 hover:-translate-y-0.5"
            >
              <GlassCard className="flex h-full flex-col">
                <h3 className="text-xl font-medium text-foreground">{d.label}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{d.headline}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {d.groups.slice(0, 5).map((g) => g.title).join(" · ")}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  진료 메뉴 보기 <ArrowRight size={16} aria-hidden />
                </span>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      {/* 특화클리닉 */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-medium text-primary">특화클리닉</p>
            <h2 className="mt-1 text-2xl font-medium text-foreground sm:text-3xl">세이렌의원 대표 진료</h2>
          </div>
          <Link
            href="/departments/special-clinic"
            className="hidden text-sm font-medium text-primary hover:underline sm:inline"
          >
            전체보기 →
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {specialClinic.map((item, i) => (
            <GlassCard key={item.name} className="flex flex-col">
              <span className="text-sm font-semibold text-primary">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg font-medium text-foreground">{item.name}</h3>
              {item.note && <p className="mt-1 text-sm text-muted-foreground">{item.note}</p>}
              <div className="mt-5 flex flex-1 items-end gap-3">
                {item.slug && (
                  <Link
                    href={`/treatments/${item.slug}`}
                    className="rounded-full border border-border bg-white/60 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-white/90"
                  >
                    자세히 보기
                  </Link>
                )}
                <Link
                  href={`/reservation?treatment=${encodeURIComponent(item.name)}`}
                  className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-on-primary transition-transform hover:scale-[1.02]"
                >
                  상담 신청
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 대표원장 인사 */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <GlassCard strong className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="relative h-36 w-36 shrink-0 self-center overflow-hidden rounded-full bg-primary/10">
            <Image
              src="/임기표원장사진up.png"
              alt="임기표 대표원장 사진"
              fill
              sizes="144px"
              className="object-cover"
              style={{ objectPosition: "center 20%" }}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-primary">대표원장 인사말</p>
            <p className="mt-2 text-lg leading-relaxed text-foreground">
              축적된 경험과 노하우를 바탕으로, 세심한 디자인과 전문적인 시술로 본연의 아름다움을
              안전하게 끌어올리겠습니다.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">세이렌의원 대표원장 임기표</p>
            <Link href="/about" className="mt-4 inline-flex text-sm font-medium text-primary hover:underline">
              병원소개 보기 →
            </Link>
          </div>
        </GlassCard>
      </section>

      {/* 이벤트·소식 */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-medium text-foreground sm:text-3xl">이벤트 · 소식</h2>
          <Link href="/events" className="text-sm font-medium text-primary hover:underline">
            전체보기 →
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <GlassCard key={post.id} className="flex flex-col">
              <p className="text-xs text-muted-foreground">
                <span className="font-medium text-primary">{post.type}</span> · {post.date}
              </p>
              <h3 className="mt-2 text-base font-medium text-foreground">{post.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* CTA band */}
      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <GlassCard strong className="flex flex-col items-center gap-5 py-10 text-center sm:py-14">
          <h2 className="text-2xl font-medium text-foreground sm:text-3xl">
            오시는 길 · 진료시간
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            {clinic.address} ({clinic.landmark})
            <br />
            평일 10:00 - 19:00 · 토요일 10:00 - 15:00 · 일요일·공휴일 휴진
          </p>
          <Link
            href="/location"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-on-primary transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
          >
            <MapPinLine size={18} weight="bold" aria-hidden />
            오시는 길 보기
          </Link>
        </GlassCard>
      </section>
    </div>
  );
}
