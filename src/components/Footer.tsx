import Image from "next/image";
import Link from "next/link";
import { clinic, navItems } from "@/lib/clinic-data";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <Image
              src="/logo-full.png"
              alt={`${clinic.name} 로고`}
              width={168}
              height={178}
              className="h-14 w-auto"
            />
            <p className="mt-3 text-sm text-muted-foreground">
              {clinic.name} {clinic.departments}
            </p>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground">바로가기</p>
            <ul className="mt-3 space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground">진료시간</p>
            <ul className="mt-3 space-y-2">
              {clinic.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4 text-sm text-muted-foreground">
                  <span>{h.day}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted-foreground">{clinic.lunchNote}</p>
          </div>

          <div>
            <p className="text-sm font-medium text-foreground">오시는 길</p>
            <address className="mt-3 text-sm not-italic leading-relaxed text-muted-foreground">
              {clinic.address}
            </address>
            <p className="mt-1 text-sm font-semibold text-primary">{clinic.landmark}</p>
            <a
              href={clinic.phoneHref}
              className="mt-2 inline-block text-sm font-medium text-primary"
            >
              {clinic.phone}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground">
          <p>
            <Link href="/privacy" className="font-bold text-foreground hover:text-primary">
              개인정보처리방침
            </Link>
          </p>
          <p className="mt-3">
            {clinic.name} · 대표자 {clinic.representative} · 사업자등록번호 {clinic.businessNumber}
            <br />
            {clinic.address} · T. {clinic.phone}
          </p>
          <p className="mt-3">
            모든 시술은 개인에 따라 효과와 회복 기간이 다르며 부작용이 생길 수 있습니다. 시술 전
            충분한 상담을 진행합니다.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} {clinic.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
