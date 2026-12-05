import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";
import { departments, getDepartment } from "@/lib/menu";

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

export default async function DepartmentPage({ params }: { params: Promise<{ dept: string }> }) {
  const { dept } = await params;
  const d = getDepartment(dept);
  if (!d) notFound();

  return (
    <div className="flex flex-col gap-14 pb-10">
      <section className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6">
        <span className="inline-flex items-center rounded-full border border-border bg-white/60 px-4 py-1.5 text-xs font-medium text-primary">
          {d.label}
        </span>
        <h1 className="mt-5 max-w-2xl text-3xl font-medium leading-snug text-foreground sm:text-4xl">
          {d.headline}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">{d.intro}</p>

        <nav aria-label="진료과" className="mt-8 flex flex-wrap gap-2">
          {departments.map((other) => (
            <Link
              key={other.slug}
              href={`/departments/${other.slug}`}
              aria-current={other.slug === d.slug ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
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

      <section className="mx-auto grid w-full max-w-6xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {d.groups.map((group) => (
          <GlassCard key={group.title} className="flex flex-col">
            <h2 className="text-lg font-medium text-foreground">{group.title}</h2>
            <ul className="mt-4 flex flex-1 flex-col gap-2">
              {group.items.map((item) => (
                <li key={item.name}>
                  {item.slug ? (
                    <Link
                      href={`/treatments/${item.slug}`}
                      className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm text-foreground transition-colors hover:bg-white/70"
                    >
                      <span>
                        {item.name}
                        {item.note && <span className="block text-xs text-muted-foreground">{item.note}</span>}
                      </span>
                      <ArrowRight size={16} className="shrink-0 text-primary" aria-label="자세히 보기" />
                    </Link>
                  ) : (
                    <span className="block px-3 py-2 text-sm text-foreground">
                      {item.name}
                      {item.note && <span className="block text-xs text-muted-foreground">{item.note}</span>}
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <Link
              href={`/reservation?treatment=${encodeURIComponent(group.title)}`}
              className="mt-4 inline-flex w-fit items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              {group.title} 상담 신청 →
            </Link>
          </GlassCard>
        ))}
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="text-xs leading-relaxed text-muted-foreground">
          모든 시술은 개인의 상태에 따라 결과와 회복 기간이 다르며, 부작용이 생길 수 있습니다. 시술
          방법과 비용은 진료 상담에서 안내드립니다.
        </p>
      </section>
    </div>
  );
}
