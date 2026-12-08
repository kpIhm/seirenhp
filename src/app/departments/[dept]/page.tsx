import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Bandaids,
  CalendarCheck,
  Diamond,
  Drop,
  FirstAid,
  Footprints,
  Heart,
  Leaf,
  Lightning,
  Needle,
  PersonSimple,
  Smiley,
  Sparkle,
  Syringe,
} from "@phosphor-icons/react/dist/ssr";
import {
  departments,
  getDepartment,
  type IconKey,
  type MenuGroup,
} from "@/lib/menu";

export const dynamicParams = false;

export function generateStaticParams() {
  return departments.map((d) => ({ dept: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ dept: string }>;
}): Promise<Metadata> {
  const { dept } = await params;
  const d = getDepartment(dept);
  if (!d) return {};
  return {
    title: `${d.label} | 서울대입구역 세이렌의원`,
    description: `세이렌의원 ${d.label}: ${d.headline}. ${d.intro}`,
    alternates: { canonical: `/departments/${d.slug}` },
  };
}

const icons: Record<IconKey, typeof Needle> = {
  needle: Needle,
  syringe: Syringe,
  drop: Drop,
  sparkle: Sparkle,
  diamond: Diamond,
  firstaid: FirstAid,
  heart: Heart,
  leaf: Leaf,
  bandaids: Bandaids,
  footprints: Footprints,
  smiley: Smiley,
  person: PersonSimple,
  lightning: Lightning,
};

function CardVisual({ group }: { group: MenuGroup }) {
  if (group.image) {
    return (
      <Image
        src={group.image}
        alt={`${group.title} 사진`}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }
  const Icon = icons[group.icon ?? "sparkle"];
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#f6e9ec] via-[#efdbe0] to-[#e2c3cb]">
      <Icon size={84} weight="thin" className="text-primary/70" aria-hidden />
    </div>
  );
}

export default async function DepartmentPage({
  params,
}: {
  params: Promise<{ dept: string }>;
}) {
  const { dept } = await params;
  const d = getDepartment(dept);
  if (!d) notFound();

  return (
    <div className="flex flex-col gap-12 pb-10">
      {/* 상단 배너 */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-6 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl">
          <div className="relative aspect-[16/9] sm:aspect-[12/4]">
            <Image
              src={d.heroImage}
              alt={`${d.label} 대표 사진`}
              fill
              priority
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#3a1420]/85 via-[#3a1420]/55 to-transparent" />
          </div>
          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:justify-center sm:p-10">
            <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">
              세이렌의원 {d.label}
            </span>
            <h1 className="mt-3 max-w-lg text-2xl font-medium leading-snug text-white sm:text-4xl">
              {d.headline}
            </h1>
            <Link
              href="/reservation"
              className="mt-5 hidden w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-primary transition-transform hover:scale-[1.02] sm:inline-flex"
            >
              <CalendarCheck size={18} aria-hidden />
              {d.label} 상담 예약
            </Link>
          </div>
        </div>

        <nav
          aria-label="진료과"
          className="mt-6 flex gap-2 overflow-x-auto pb-1"
        >
          {departments.map((other) => (
            <Link
              key={other.slug}
              href={`/departments/${other.slug}`}
              aria-current={other.slug === d.slug ? "page" : undefined}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                other.slug === d.slug
                  ? "bg-primary text-on-primary"
                  : "glass text-foreground hover:bg-white/70"
              }`}
            >
              {other.label}
            </Link>
          ))}
        </nav>
      </section>

      {/* 시술 카드 */}
      <section className="mx-auto grid w-full max-w-6xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {d.groups.map((group) => {
          const single =
            group.items.length === 1 && group.items[0].slug
              ? group.items[0]
              : null;
          return (
            <article
              key={group.title}
              className="glass group relative flex flex-col overflow-hidden rounded-3xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <CardVisual group={group} />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4 pt-10">
                  <h2 className="text-lg font-medium text-white">
                    {single ? (
                      <Link
                        href={`/treatments/${single.slug}`}
                        className="after:absolute after:inset-0"
                      >
                        {group.title}
                      </Link>
                    ) : (
                      group.title
                    )}
                  </h2>
                  {group.tagline && (
                    <p className="text-xs text-white/85">{group.tagline}</p>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-4 p-4">
                {!single && (
                  <ul className="flex flex-wrap gap-1.5">
                    {group.items.map((item) =>
                      item.slug ? (
                        <li key={item.name}>
                          <Link
                            href={`/treatments/${item.slug}`}
                            className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-white/80 px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-on-primary"
                          >
                            {item.name}
                            <ArrowRight size={12} aria-hidden />
                          </Link>
                        </li>
                      ) : (
                        <li
                          key={item.name}
                          className="rounded-full border border-border bg-white/70 px-3 py-1.5 text-xs text-foreground"
                        >
                          {item.name}
                        </li>
                      ),
                    )}
                  </ul>
                )}
                <div className="mt-auto flex items-center justify-between gap-2">
                  {single ? (
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                      자세히 보기 <ArrowRight size={14} aria-hidden />
                    </span>
                  ) : (
                    <span />
                  )}
                  <Link
                    href={`/reservation?treatment=${encodeURIComponent(group.title)}`}
                    className="relative z-10 rounded-full bg-primary px-4 py-2 text-xs font-medium text-on-primary transition-transform hover:scale-[1.03]"
                  >
                    상담 신청
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {d.equipment && (
        <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-medium text-foreground">보유 장비</h2>
          <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {d.equipment.map((eq) => (
              <li key={eq.name} className="glass overflow-hidden rounded-2xl">
                <div className="relative aspect-square">
                  <Image
                    src={eq.image}
                    alt={`${eq.name} 장비`}
                    fill
                    sizes="(max-width: 640px) 50vw, 190px"
                    className="object-cover"
                  />
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium text-foreground">
                    {eq.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{eq.use}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="text-xs leading-relaxed text-muted-foreground">
          모든 시술은 개인의 상태에 따라 결과와 회복 기간이 다르며, 부작용이
          생길 수 있습니다. 시술 방법과 비용은 진료 상담에서 안내드립니다.
        </p>
      </section>
    </div>
  );
}
