import type { Metadata } from "next";
import GlassCard from "@/components/GlassCard";
import { posts } from "@/lib/clinic-data";

export const metadata: Metadata = {
  title: "이벤트·소식",
  alternates: { canonical: "/events" },
  description: "세이렌의원의 이벤트와 공지사항을 확인하세요.",
};

export default function EventsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-10 pt-10 sm:px-6">
      <span className="inline-flex items-center rounded-full border border-border bg-white/60 px-4 py-1.5 text-xs font-medium text-primary">
        이벤트 · 공지
      </span>
      <h1 className="mt-5 text-3xl font-medium leading-snug text-foreground sm:text-4xl">
        세이렌의원 소식
      </h1>
      <p className="mt-5 text-base leading-relaxed text-muted-foreground">
        진료시간 변경, 상담 이벤트 등 새로운 소식을 전해드립니다.
      </p>

      {posts.length === 0 ? (
        <GlassCard className="mt-10 py-14 text-center">
          <p className="text-sm text-muted-foreground">등록된 소식이 아직 없습니다.</p>
        </GlassCard>
      ) : (
        <ul className="mt-10 flex flex-col gap-4">
          {posts.map((post) => (
            <li key={post.id}>
              <GlassCard className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      post.type === "이벤트"
                        ? "bg-primary/10 text-primary"
                        : "bg-foreground/5 text-foreground/70"
                    }`}
                  >
                    {post.type}
                  </span>
                  <time dateTime={post.date} className="text-xs text-muted-foreground">
                    {post.date}
                  </time>
                </div>
                <h2 className="text-lg font-medium text-foreground">{post.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
              </GlassCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
