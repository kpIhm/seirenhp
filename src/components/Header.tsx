"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { clinic, navItems } from "@/lib/clinic-data";

export default function Header() {
  const pathname = usePathname();
  // 메뉴를 연 페이지 주소를 기억해, 다른 페이지로 이동하면 자동으로 닫힙니다.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
        <div className="glass-strong flex h-16 items-center justify-between rounded-2xl px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo-icon.png"
              alt={`${clinic.name} 로고`}
              width={32}
              height={31}
              priority
              className="h-8 w-auto"
            />
            <span className="font-brand text-lg font-bold tracking-tight text-brand-logo-blue">
              {clinic.name}
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`font-heading whitespace-nowrap rounded-full px-3 py-2 text-sm transition-colors duration-200 ${
                    active
                      ? "bg-primary text-on-primary"
                      : "text-foreground hover:bg-white/50 hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 xl:flex">
            <a
              href={clinic.phoneHref}
              className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-on-primary transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97]"
            >
              {clinic.phone}
            </a>
          </div>

          <button
            type="button"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            onClick={() => setOpenedAt(open ? null : pathname)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-foreground lg:hidden"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path
                  d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <nav
            className="glass-strong mt-2 flex flex-col gap-1 rounded-2xl p-3 lg:hidden"
            aria-label="모바일 메뉴"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`font-heading rounded-xl px-4 py-3 text-base transition-colors duration-150 ${
                    active
                      ? "bg-primary text-on-primary"
                      : "text-foreground hover:bg-white/60"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={clinic.phoneHref}
              className="mt-1 rounded-xl bg-primary px-4 py-3 text-center text-base font-medium text-on-primary"
            >
              {clinic.phone} 바로 전화
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
