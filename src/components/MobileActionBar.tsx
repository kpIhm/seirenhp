"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, MapPinLine, PhoneCall } from "@phosphor-icons/react/dist/ssr";
import { clinic } from "@/lib/clinic-data";

// 모바일: 화면 하단 [전화] [예약] [길찾기] 고정 / 데스크탑: 오른쪽 아래 [상담 예약] 고정
export default function MobileActionBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;
  const onReservation = pathname === "/reservation";

  return (
    <>
      <nav
        aria-label="빠른 연결"
        className="glass-strong fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <a href={clinic.phoneHref} className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-medium text-foreground">
          <PhoneCall size={22} className="text-primary" aria-hidden />
          전화
        </a>
        <Link
          href="/reservation"
          className="flex flex-col items-center gap-0.5 bg-primary py-2.5 text-xs font-medium text-on-primary"
        >
          <CalendarCheck size={22} aria-hidden />
          상담 예약
        </Link>
        <a
          href={clinic.mapLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-medium text-foreground"
        >
          <MapPinLine size={22} className="text-primary" aria-hidden />
          길찾기
        </a>
      </nav>

      {!onReservation && (
        <Link
          href="/reservation"
          className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-on-primary shadow-lg transition-transform hover:scale-[1.03] md:inline-flex"
        >
          <CalendarCheck size={18} weight="bold" aria-hidden />
          상담 예약
        </Link>
      )}
    </>
  );
}
