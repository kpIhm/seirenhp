import type { Metadata } from "next";
import Image from "next/image";
import { ArrowSquareOut, Clock, MapPinLine, PhoneCall } from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";
import { clinic } from "@/lib/clinic-data";

export const metadata: Metadata = {
  title: "오시는길 | 서울대입구역 4번출구",
  alternates: { canonical: "/location" },
  description: "세이렌의원 위치, 주소, 연락처를 안내합니다.",
};

const mapQuery = encodeURIComponent(clinic.address);

const externalMaps = [
  { label: "카카오맵에서 보기", href: `https://map.kakao.com/link/search/${mapQuery}` },
  { label: "네이버지도에서 보기", href: `https://map.naver.com/v5/search/${mapQuery}` },
];

export default function LocationPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-10 pt-10 sm:px-6">
      <span className="inline-flex items-center rounded-full border border-border bg-white/60 px-4 py-1.5 text-xs font-medium text-primary">
        오시는길
      </span>
      <h1 className="mt-5 text-3xl font-medium leading-snug text-foreground sm:text-4xl">
        세이렌의원 찾아오시는 길
      </h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <GlassCard strong className="relative overflow-hidden p-0">
          <div className="relative h-80 w-full sm:h-[420px]">
            <Image
              src="/오시는길.jpg"
              alt="세이렌의원 오시는 길 지도"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </div>
        </GlassCard>

        <div className="flex flex-col gap-5">
          <GlassCard>
            <div className="flex items-start gap-3">
              <MapPinLine size={22} className="mt-0.5 shrink-0 text-primary" aria-hidden />
              <div>
                <p className="text-sm font-medium text-foreground">주소</p>
                <address className="mt-1 text-sm not-italic leading-relaxed text-muted-foreground">
                  {clinic.address}
                </address>
                <p className="mt-2 inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                  {clinic.landmark}
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-start gap-3">
              <PhoneCall size={22} className="mt-0.5 shrink-0 text-primary" aria-hidden />
              <div>
                <p className="text-sm font-medium text-foreground">대표 전화</p>
                <a href={clinic.phoneHref} className="mt-1 block text-base font-medium text-primary">
                  {clinic.phone}
                </a>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-start gap-3">
              <Clock size={22} className="mt-0.5 shrink-0 text-primary" aria-hidden />
              <div>
                <p className="text-sm font-medium text-foreground">진료 시간</p>
                <ul className="mt-1 space-y-1 text-sm text-muted-foreground">
                  {clinic.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-6">
                      <span>{h.day}</span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-muted-foreground">{clinic.lunchNote}</p>
              </div>
            </div>
          </GlassCard>

          <div className="flex flex-col gap-2">
            {externalMaps.map((m) => (
              <a
                key={m.label}
                href={m.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-border bg-white/50 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-white/80"
              >
                {m.label}
                <ArrowSquareOut size={18} className="text-primary" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>

      <GlassCard className="mt-8">
        <p className="text-sm text-muted-foreground">
          정확한 대중교통 경로와 주차 안내는 지도 앱 또는 전화 상담을 통해 확인해주세요.
        </p>
      </GlassCard>
    </div>
  );
}
