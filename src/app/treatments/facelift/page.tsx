import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import GlassCard from "@/components/GlassCard";
import { doctors } from "@/lib/clinic-data";

export const metadata: Metadata = {
  title: "풀안면거상술(파워 스매스 리프팅) | 서울대입구역 성형외과",
  alternates: { canonical: "/treatments/facelift" },
  description:
    "안면거상술 전 꼭 알아야 할 3가지, 수술 종류, 실전 과정을 안내합니다. 세이렌의원의 안면거상술 상담을 확인해보세요.",
};

const facts = [
  { label: "수술 시간", value: "2~3시간" },
  { label: "마취", value: "수면마취" },
  { label: "세안·세발", value: "2~3일 후" },
  { label: "실밥 제거", value: "7~14일" },
  { label: "회복 기간", value: "7~10일" },
];

const cautions = [
  "수술 후 붓기와 멍이 생길 수 있으며, 개인에 따라 가라앉는 기간이 다릅니다.",
  "드물게 출혈, 혈종, 감염, 비대칭, 일시적인 감각 저하나 안면신경 손상이 생길 수 있습니다.",
  "절개선 흉터는 보통 3~6개월에 걸쳐 옅어지며, 정도는 체질에 따라 다릅니다.",
  "수술 후 정기적으로 내원해 드레싱과 고주파·LED 관리를 받으시게 됩니다.",
  "복용 중인 약과 지병은 방문 상담 시 꼭 말씀해 주세요.",
];

const essentials = [
  {
    title: "스마스(SMAS)",
    description:
      "피부 아래 지방층과 근육층 사이를 감싸는 근막 구조입니다. 나이가 들면서 근육과 함께 처지기 때문에, 피부만이 아니라 스마스를 함께 당겨줘야 리프팅 효과가 오래갑니다.",
  },
  {
    title: "안면신경지도",
    description:
      "눈썹·눈 깜빡임, 입가 표정, 턱선을 담당하는 신경이 지나는 위험 구역입니다. 수술 전 신경의 위치를 정확히 파악해야 손상 없이 안전한 결과를 얻을 수 있습니다.",
  },
  {
    title: "안면 미세 지방흡입술",
    description:
      "처진 볼살(자울, jowl)에 지방이 뭉쳐 있으면 스마스와 피부를 당겨도 금세 다시 처지는 경우가 많습니다. 자울 부위의 미세 지방흡입을 함께 진행해야 갸름한 라인이 완성됩니다.",
  },
];

const types = [
  {
    name: "풀안면거상술 (파워 스매스 리프팅)",
    description:
      "귀 위 2~3cm 지점에서 귓바퀴, 귀 뒤 헤어라인까지 절개해 4방향 벡터로 스마스와 피부를 당겨주는 가장 강력한 절개식 리프팅입니다. 팔자주름과 목주름까지 함께 개선됩니다.",
  },
  {
    name: "하프거상술",
    description:
      "귀 위부터 귓바퀴 전면, 귀볼 아래까지 절개해 3방향으로 당깁니다. 목 처짐이 심하지 않은 분에게 추천하며, 비용과 시간이 절감됩니다.",
  },
  {
    name: "세미하프거상술",
    description:
      "머리속 2~3cm 상부에서 이개 부위까지 절개하는, 하프거상술과 미니퀵거상술의 중간 개념입니다. 비교적 젊은 연령대에 효과적이며 팔자주름 개선에 유리합니다.",
  },
  {
    name: "미니퀵거상술",
    description:
      "머리속만 2~3cm 절개하는 간단한 거상술로, 필요에 따라 실리프팅과 병행합니다. 회복이 빠르지만 개선 범위는 비교적 제한적입니다.",
  },
  {
    name: "실루엣소프트 리프팅 (비절개)",
    description:
      "자울이나 목주름이 심하지 않은 분들을 위한 비침습 실리프팅입니다. 절개 없이 다운타임이 짧고, 생분해 소재라 시간이 지나며 콜라겐 생성 효과도 기대할 수 있습니다.",
  },
];

const process = [
  {
    title: "디자인",
    description: "앉은 상태에서 처진 부위를 끌어올릴 벡터 방향을 세밀하게 설계합니다 (보통 4방향).",
  },
  {
    title: "자울·유지인대 파악",
    description: "처진 볼살(자울)과 피부를 붙잡고 있는 유지인대 위치를 확인해 절단·지방흡입 계획을 세웁니다.",
  },
  {
    title: "마취 및 투메센트 용액 주입",
    description: "수면마취 후 지혈제가 포함된 투메센트 용액을 주입해 출혈을 최소화하고 박리를 쉽게 합니다.",
  },
  {
    title: "피하 박리 및 스마스층 거상",
    description: "절개 후 피부를 박리해 스마스층을 노출시키고, 팽팽하게 당겨 봉합합니다.",
  },
  {
    title: "안면 미세 지방흡입",
    description: "안면신경지도를 참고해 자울 부위 지방을 섬세하게 제거하고 턱선·귀밑라인을 정리합니다.",
  },
  {
    title: "피부 절제 및 앵커링",
    description: "늘어진 피부를 절제하고, 흉터가 안쪽으로 이동하지 않도록 앵커링(고정) 작업을 진행합니다.",
  },
  {
    title: "귀 모양 잡기",
    description: "칼귀가 생기지 않도록 두 차례 앵커링을 거쳐 자연스러운 귀 모양을 완성합니다.",
  },
  {
    title: "최종 봉합 및 회복 관리",
    description:
      "처짐 방지를 위해 측두근막에 봉합을 고정하고, 압박 가먼트 착용과 붓기 관리로 회복을 돕습니다.",
  },
];

export default function FacelinePage() {
  const doctor = doctors.find((d) => d.name === "임기표");

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-10 sm:px-6">
      <Link
        href="/departments/plastic-surgery"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft size={16} aria-hidden />
        성형외과 목록으로
      </Link>

      <span className="mt-6 inline-flex items-center rounded-full border border-border bg-white/60 px-4 py-1.5 text-xs font-medium text-primary">
        성형외과
      </span>
      <h1 className="mt-5 text-3xl font-medium leading-snug text-foreground sm:text-4xl">
        안면거상술
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
        파워 스매스 리프팅(Power SMAS Lifting)이라고도 부릅니다. 늘어진 얼굴 피부와 근막(스마스)을
        함께 당겨 중안면·하안면 처짐과 목주름, 팔자·입가 주름 개선을 목표로 하는 절개식 리프팅
        수술입니다. 필요에 따라 심부볼 지방 제거와 안면 미세 지방흡입을 함께 합니다.
      </p>

      <section className="mt-12">
        <h2 className="text-xl font-medium text-foreground sm:text-2xl">수술 정보</h2>
        <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {facts.map((f) => (
            <GlassCard key={f.label} className="p-5 text-center">
              <dt className="text-xs text-muted-foreground">{f.label}</dt>
              <dd className="mt-1 text-base font-medium text-foreground">{f.value}</dd>
            </GlassCard>
          ))}
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">개인 상태에 따라 달라질 수 있습니다.</p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-medium text-foreground sm:text-2xl">
          안면거상술 전 꼭 알아야 할 3가지
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {essentials.map((item) => (
            <GlassCard key={item.title} className="flex flex-col gap-2">
              <CheckCircle size={22} className="text-primary" aria-hidden />
              <h3 className="text-base font-medium text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-medium text-foreground sm:text-2xl">안면거상술의 종류</h2>
        <div className="mt-6 flex flex-col gap-4">
          {types.map((type, i) => (
            <GlassCard key={type.name} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-on-primary">
                {i + 1}
              </span>
              <div>
                <h3 className="text-base font-medium text-foreground">{type.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {type.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-medium text-foreground sm:text-2xl">수술 진행 과정</h2>
        <div className="mt-6 flex flex-col gap-4">
          {process.map((step, i) => (
            <div key={step.title} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary text-sm font-semibold text-primary">
                  {i + 1}
                </span>
                {i < process.length - 1 && <span className="mt-1 w-px flex-1 bg-border" />}
              </div>
              <div className="pb-6">
                <h3 className="text-base font-medium text-foreground">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-medium text-foreground sm:text-2xl">주의사항 · 부작용</h2>
        <GlassCard className="mt-5">
          <ul className="space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            {cautions.map((c) => (
              <li key={c}>· {c}</li>
            ))}
          </ul>
        </GlassCard>
      </section>

      {doctor && (
        <GlassCard strong className="mt-12">
          <p className="text-sm font-medium text-primary">담당 의료진</p>
          <h3 className="mt-1 text-lg font-medium text-foreground">
            {doctor.name} {doctor.role}
          </h3>
          <ul className="mt-3 space-y-1 text-sm leading-relaxed text-muted-foreground">
            <li>안면거상술 2,000례 이상 시행</li>
            <li>UC San Diego 교수진(Dr. Isse, Sasaki) 내시경 이마거상술 연수</li>
            <li>실리프팅 2,000례 이상 시행, 실루엣소프트 블랙라벨 인증</li>
          </ul>
        </GlassCard>
      )}

      <GlassCard strong className="mt-8 flex flex-col items-center gap-4 py-10 text-center">
        <h2 className="text-2xl font-medium text-foreground">
          내 상태에 맞는 거상술이 궁금하다면
        </h2>
        <p className="text-sm text-muted-foreground">
          자울·유지인대·처짐 정도는 개인마다 달라 상담을 통한 정확한 진단이 필요합니다.
        </p>
        <Link
          href={`/reservation?treatment=${encodeURIComponent("풀안면거상술 (파워 스매스 리프팅)")}`}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-on-primary transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
        >
          온라인 상담 신청하기
        </Link>
      </GlassCard>
    </div>
  );
}
