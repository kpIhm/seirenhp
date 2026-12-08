import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle, Warning } from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";
import { getProcedure, procedures } from "@/lib/procedures";

export const dynamicParams = false;

export function generateStaticParams() {
  return procedures.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProcedure(slug);
  if (!p) return {};
  return {
    title: `${p.name} | 서울대입구역 ${p.department}`,
    description: p.metaDescription,
    alternates: { canonical: `/treatments/${p.slug}` },
  };
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl font-medium text-foreground sm:text-2xl">{children}</h2>;
}

export default async function ProcedurePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProcedure(slug);
  if (!p) notFound();

  const reserveHref = `/reservation?treatment=${encodeURIComponent(p.name)}`;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-10 sm:px-6">
      <Link
        href={`/departments/${p.departmentSlug}`}
        className="flex w-fit items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft size={16} aria-hidden />
        {p.department} 목록으로
      </Link>

      <span className="mt-6 inline-flex items-center rounded-full border border-border bg-white/60 px-4 py-1.5 text-xs font-medium text-primary">
        {p.department}
      </span>
      <h1 className="mt-5 text-3xl font-medium leading-snug text-foreground sm:text-4xl">{p.name}</h1>
      {p.aka && <p className="mt-2 text-sm text-muted-foreground">{p.aka}</p>}
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground/85">{p.summary}</p>

      {p.introImage && (
        <figure className="mt-8">
          <div className="overflow-hidden rounded-2xl border border-border">
            <Image
              src={p.introImage.src}
              alt={p.introImage.alt}
              width={p.introImage.width}
              height={p.introImage.height}
              sizes="(max-width: 896px) 100vw, 896px"
              priority
              className="h-auto w-full"
            />
          </div>
          {p.introImage.caption && (
            <figcaption className="mt-2 text-xs text-muted-foreground">{p.introImage.caption}</figcaption>
          )}
        </figure>
      )}

      <section className="mt-12">
        <SectionTitle>이런 분께 권합니다</SectionTitle>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {p.candidates.map((c) => (
            <li key={c}>
              <GlassCard className="flex h-full items-start gap-3 p-5">
                <CheckCircle size={20} className="mt-0.5 shrink-0 text-primary" aria-hidden />
                <span className="text-sm leading-relaxed text-foreground">{c}</span>
              </GlassCard>
            </li>
          ))}
        </ul>
        {p.candidatesImage && (
          <figure className="mt-5 overflow-hidden rounded-2xl border border-border">
            <Image
              src={p.candidatesImage.src}
              alt={p.candidatesImage.alt}
              width={p.candidatesImage.width}
              height={p.candidatesImage.height}
              sizes="(max-width: 896px) 100vw, 896px"
              className="h-auto w-full"
            />
          </figure>
        )}
        {p.candidatesNote && (
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.candidatesNote}</p>
        )}
      </section>

      {p.facts && (
        <section className="mt-12">
          <SectionTitle>수술 정보</SectionTitle>
          <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {p.facts.map((f) => (
              <GlassCard key={f.label} className="p-5 text-center">
                <dt className="text-xs text-muted-foreground">{f.label}</dt>
                <dd className="mt-1 text-lg font-medium text-foreground">{f.value}</dd>
              </GlassCard>
            ))}
          </dl>
          <p className="mt-2 text-xs text-muted-foreground">개인 상태에 따라 달라질 수 있습니다.</p>
        </section>
      )}

      {p.principle && (
        <section className="mt-12">
          <SectionTitle>원리</SectionTitle>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{p.principle}</p>
        </section>
      )}

      {p.sections?.map((s) => (
        <section key={s.title} className="mt-12">
          <SectionTitle>{s.title}</SectionTitle>
          {s.body && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{s.body}</p>}
          {s.items && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {s.items.map((item) => (
                <GlassCard key={item.name}>
                  <h3 className="text-base font-medium text-foreground">{item.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </GlassCard>
              ))}
            </div>
          )}
        </section>
      ))}

      {p.steps && (
        <section className="mt-12">
          <SectionTitle>수술 과정</SectionTitle>
          <ol className="mt-6 flex flex-col">
            {p.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary text-sm font-semibold text-primary">
                    {i + 1}
                  </span>
                  {i < p.steps!.length - 1 && <span className="mt-1 w-px flex-1 bg-border" />}
                </div>
                <div className="pb-6">
                  <h3 className="text-base font-medium text-foreground">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {p.combos && (
        <section className="mt-12">
          <SectionTitle>함께 하면 좋은 시술</SectionTitle>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {p.combos.map((c) => {
              const body = (
                <GlassCard className="h-full">
                  <h3 className="text-base font-medium text-foreground">{c.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{c.why}</p>
                </GlassCard>
              );
              return c.href ? (
                <Link key={c.name} href={c.href} className="block transition-transform hover:-translate-y-0.5">
                  {body}
                </Link>
              ) : (
                <div key={c.name}>{body}</div>
              );
            })}
          </div>
        </section>
      )}

      {p.beforeAfter && (
        <section className="mt-12">
          <SectionTitle>수술 전후 사진</SectionTitle>
          <div className="mt-5 flex flex-col gap-4">
            {p.beforeAfter.map((c) => (
              <figure key={c.before} className="grid grid-cols-2 gap-1.5 overflow-hidden rounded-2xl border border-border bg-white">
                {(
                  [
                    ["수술 전", c.before],
                    ["수술 후", c.after],
                  ] as const
                ).map(([label, src]) => (
                  <div key={src} className="relative aspect-[2/1]">
                    <Image
                      src={src}
                      alt={`${c.alt} ${label}`}
                      fill
                      sizes="(max-width: 896px) 50vw, 448px"
                      className="object-cover"
                    />
                    <span
                      className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        label === "수술 후" ? "bg-primary text-on-primary" : "bg-black/55 text-white"
                      }`}
                    >
                      {label}
                    </span>
                  </div>
                ))}
              </figure>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            세이렌의원에서 하안검 수술을 받은 분의 사진입니다. 수술 결과와 회복 기간은 개인에 따라 다르며
            부작용이 생길 수 있습니다.
          </p>
        </section>
      )}

      {p.price && (
        <section className="mt-12">
          <SectionTitle>비용 안내</SectionTitle>
          <div className="mt-5 flex flex-col gap-3">
            {p.price.map((row) => (
              <GlassCard key={row.label} className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-base font-medium text-foreground">{row.label}</p>
                  <p className="text-xs text-muted-foreground">{row.note}</p>
                </div>
                <p className="text-xl font-medium text-primary">{row.value}</p>
              </GlassCard>
            ))}
          </div>
        </section>
      )}

      {p.aftercare && (
        <section className="mt-12">
          <GlassCard strong className="border-2 border-destructive/40">
            <h2 className="flex items-center gap-2 text-lg font-medium text-foreground sm:text-xl">
              <Warning size={22} weight="fill" className="text-destructive" aria-hidden />
              {p.aftercare.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground/85">{p.aftercare.body}</p>
            <ul className="mt-4 space-y-2.5">
              {p.aftercare.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/85">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </GlassCard>
        </section>
      )}

      <section className="mt-12">
        <SectionTitle>주의사항 · 부작용</SectionTitle>
        <GlassCard className="mt-5">
          <ul className="space-y-2.5">
            {p.cautions.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                <Warning size={18} className="mt-0.5 shrink-0 text-primary" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </GlassCard>
      </section>

      <GlassCard strong className="mt-12 flex flex-col items-center gap-4 py-10 text-center">
        <h2 className="text-2xl font-medium text-foreground">{p.name} 상담 신청</h2>
        <p className="text-sm text-muted-foreground">
          얼굴 구조와 상태에 맞는 방법은 진료 상담에서 정합니다.
        </p>
        <Link
          href={reserveHref}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-on-primary transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
        >
          이 시술 상담 신청
        </Link>
      </GlassCard>
    </div>
  );
}
