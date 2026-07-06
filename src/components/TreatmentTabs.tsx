"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";
import type { Treatment } from "@/lib/clinic-data";

const categories: Treatment["category"][] = ["피부과", "성형외과"];

export default function TreatmentTabs({ treatments }: { treatments: Treatment[] }) {
  const [active, setActive] = useState<Treatment["category"]>("피부과");
  const list = treatments.filter((t) => t.category === active);

  return (
    <div>
      <div
        role="tablist"
        aria-label="시술 카테고리"
        className="glass inline-flex gap-1 rounded-full p-1"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            role="tab"
            type="button"
            aria-selected={active === cat}
            onClick={() => setActive(cat)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
              active === cat
                ? "bg-primary text-on-primary"
                : "text-foreground/75 hover:bg-white/60"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {list.map((t) => {
          const card = (
            <GlassCard className="flex h-full flex-col">
              <h3 className="text-lg font-medium text-foreground">{t.name}</h3>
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
              {t.slug && (
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary">
                  자세히 보기
                  <ArrowRight size={16} aria-hidden />
                </div>
              )}
            </GlassCard>
          );

          return t.slug ? (
            <Link
              key={t.name}
              href={`/treatments/${t.slug}`}
              className="block transition-transform duration-200 hover:-translate-y-0.5"
            >
              {card}
            </Link>
          ) : (
            <div key={t.name}>{card}</div>
          );
        })}
      </div>
    </div>
  );
}
