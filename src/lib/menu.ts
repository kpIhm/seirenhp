// 진료 메뉴 구성 — 기획서 "진료 메뉴 구성" 섹션 기준.
// 줄기세포는 다음 단계에서 정하기로 해 넣지 않았습니다. 문신제거는 메뉴에서 뺐습니다.

export type MenuItem = {
  name: string;
  /** 상세 페이지가 있으면 /treatments/{slug} 로 연결합니다. */
  slug?: string;
  note?: string;
};

export type IconKey =
  | "needle"
  | "syringe"
  | "drop"
  | "sparkle"
  | "diamond"
  | "firstaid"
  | "heart"
  | "leaf"
  | "bandaids"
  | "footprints"
  | "smiley"
  | "person"
  | "lightning";

export type MenuGroup = {
  title: string;
  /** 카드 위쪽 한 줄 설명 */
  tagline?: string;
  /** 카드 사진 (public 경로). 없으면 아이콘 타일로 표시합니다. */
  image?: string;
  icon?: IconKey;
  items: MenuItem[];
};

export type Equipment = { name: string; image: string; use: string };

export type Department = {
  slug: "plastic-surgery" | "dermatology" | "petit" | "special-clinic";
  label: string;
  headline: string;
  intro: string;
  heroImage: string;
  groups: MenuGroup[];
  equipment?: Equipment[];
};

export const departments: Department[] = [
  {
    slug: "plastic-surgery",
    heroImage: "/menu/surgery-room.webp",
    label: "성형외과",
    headline: "안면거상술부터 눈·코·지방성형까지",
    intro:
      "얼굴 처짐을 다루는 안면거상술과 실리프팅을 중심으로 눈·코·지방성형을 진료합니다. 수술 방법은 상담에서 얼굴 구조와 처짐 정도를 확인한 뒤 정합니다.",
    groups: [
      {
        title: "안면거상 · 실리프팅",
        tagline: "처진 얼굴 라인을 근막부터",
        image: "/menu/surgery-room.webp",
        items: [
          { name: "풀안면거상술 (파워 스매스 리프팅)", slug: "facelift" },
          {
            name: "최소절개 미니 퀵 거상",
            slug: "mini-facelift",
            note: "하프거상 · 파워 퀵리프팅",
          },
          { name: "비절개 스매스 실리프팅", slug: "thread-lift" },
        ],
      },
      {
        title: "실리프팅",
        tagline: "절개 없이 녹는 실로 리프팅",
        icon: "needle",
        items: [
          { name: "가시실리프팅 (생분해성 코그실)", slug: "thread-lift" },
          { name: "민트실리프팅", slug: "thread-lift" },
          { name: "캐번실 볼륨", slug: "thread-lift" },
          { name: "실루엣소프트 리프팅", slug: "thread-lift" },
          { name: "클레오-V 리프팅", slug: "thread-lift" },
        ],
      },
      {
        title: "눈수술",
        tagline: "눈밑 지방 · 늘어진 피부 · 다크서클",
        image: "/menu/eye.webp",
        items: [
          { name: "눈밑 지방 재배치 (다크서클 제거)", slug: "under-eye-fat" },
          { name: "하안검 수술", slug: "lower-blepharoplasty" },
        ],
      },
      {
        title: "코수술",
        tagline: "비절개 탑스코부터 연골이식까지",
        icon: "diamond",
        items: [
          { name: "탑스코 코성형", slug: "topsco" },
          { name: "연골이식 수술" },
          { name: "코끝 성형술" },
        ],
      },
      {
        title: "지방흡입 · 이식",
        tagline: "빼야 할 곳은 빼고, 꺼진 곳은 채우고",
        icon: "drop",
        items: [
          { name: "더블라인 지방흡입 (PAL · UAL)", slug: "fat" },
          { name: "씨팻(See Fat) 미니 지방흡입", slug: "fat" },
          { name: "자가지방이식 · PRP 지방이식", slug: "fat" },
        ],
      },
      {
        title: "이물질 제거 수술",
        tagline: "얼굴 · 입술 · 이마",
        icon: "firstaid",
        items: [{ name: "얼굴 · 입술 · 이마 이물질 제거" }],
      },
      {
        title: "가슴수술",
        tagline: "상담 후 방법 결정",
        icon: "heart",
        items: [{ name: "가슴수술" }],
      },
      {
        title: "모발이식",
        tagline: "절개 · 비절개 · 부분 이식",
        icon: "leaf",
        items: [
          { name: "절개식 모발이식" },
          { name: "비절개식 모발이식" },
          { name: "펀치 부분 모발이식" },
        ],
      },
    ],
  },
  {
    slug: "dermatology",
    heroImage: "/menu/derma-hero.webp",
    label: "피부과",
    headline: "레이저 · 색소 · 피부 질환",
    intro:
      "리프팅·색소·제모 레이저와 여드름, 티눈·사마귀, 무좀 진료를 함께 합니다. 피부 상태를 확인한 뒤 장비와 횟수를 정합니다.",
    groups: [
      {
        title: "레이저",
        tagline: "리프팅 · 지방분해 · 토닝 · 재생",
        image: "/menu/laser.webp",
        items: [
          { name: "울쎄라 리프팅", slug: "ulthera" },
          { name: "울핏 지방분해 레이저", slug: "ulfit" },
          { name: "블루토닝 레이저" },
          { name: "셀라스 프락셀 레이저" },
          { name: "클라리티 듀얼 레이저" },
          { name: "CO2 (이산화탄소) 레이저" },
          { name: "플라스마젯" },
          { name: "제모 레이저 (ALLIE)" },
        ],
      },
      {
        title: "기미 · 색소 클리닉",
        tagline: "기미 · 잡티 · 색소",
        image: "/menu/pigment-toning.webp",
        items: [{ name: "기미" }, { name: "색소" }],
      },
      {
        title: "여드름",
        tagline: "여드름 · 피지 관리",
        icon: "smiley",
        items: [{ name: "여드름 치료" }],
      },
      {
        title: "필링",
        tagline: "세이렌 백옥 필링",
        icon: "sparkle",
        items: [{ name: "세이렌 백옥 필링" }],
      },
      {
        title: "티눈 · 사마귀 클리닉",
        tagline: "레이저로 제거",
        icon: "bandaids",
        items: [{ name: "티눈" }, { name: "사마귀" }],
      },
      {
        title: "무좀",
        tagline: "오니코 레이저",
        icon: "footprints",
        items: [{ name: "오니코 레이저" }],
      },
    ],
    equipment: [
      { name: "울쎄라", image: "/menu/ulthera.webp", use: "초음파 리프팅" },
      { name: "울핏", image: "/menu/ulfit.webp", use: "지방분해 레이저" },
      {
        name: "클라리티 듀얼",
        image: "/menu/clarity.webp",
        use: "색소 · 제모 · 혈관",
      },
      {
        name: "블루토닝",
        image: "/menu/pigment-toning.webp",
        use: "기미 · 색소 토닝",
      },
      {
        name: "플라스마젯",
        image: "/menu/plasmajet.webp",
        use: "피부 재생 · 흉터",
      },
      {
        name: "ALLIE 제모 레이저",
        image: "/menu/hair-removal.webp",
        use: "레이저 제모",
      },
    ],
  },
  {
    slug: "petit",
    heroImage: "/menu/petit-hero.webp",
    label: "쁘띠성형",
    headline: "보톡스 · 필러 · 스킨부스터",
    intro:
      "짧은 시간에 받을 수 있는 주사·필러 시술입니다. 같은 필러라도 부위와 제품에 따라 지속 기간이 달라, 상담에서 함께 정합니다.",
    groups: [
      {
        title: "보톡스",
        tagline: "주름 · 사각턱 · 스킨보톡스",
        icon: "syringe",
        items: [{ name: "보톡스 (제오민)" }, { name: "스킨보톡스" }],
      },
      {
        title: "콜라겐 필러",
        tagline: "꺼진 볼륨과 탄력",
        image: "/menu/collagen-filler.webp",
        items: [
          { name: "울트라콜" },
          { name: "엘란쎄" },
          { name: "쥬베룩" },
          { name: "스컬트라" },
        ],
      },
      {
        title: "특수 필러",
        tagline: "리투오 · 리본느 · 휴셀린 · 힐로웨이브",
        icon: "drop",
        items: [
          { name: "리투오" },
          { name: "리본느" },
          { name: "휴셀린" },
          { name: "힐로웨이브" },
        ],
      },
      {
        title: "스킨부스터",
        tagline: "피부 결과 탄력",
        icon: "sparkle",
        items: [{ name: "리쥬란" }],
      },
      {
        title: "실리프팅",
        tagline: "절개 없이 녹는 실로 리프팅",
        icon: "needle",
        items: [{ name: "비절개 스매스 실리프팅", slug: "thread-lift" }],
      },
      {
        title: "필링",
        tagline: "세이렌 백옥 필링",
        icon: "sparkle",
        items: [{ name: "세이렌 백옥 필링" }],
      },
      {
        title: "종아리 신경용해술",
        tagline: "종아리 라인",
        icon: "person",
        items: [{ name: "종아리 신경용해술" }],
      },
    ],
  },
  {
    slug: "special-clinic",
    heroImage: "/menu/director.webp",
    label: "특화클리닉",
    headline: "세이렌의원 대표 진료 6가지",
    intro:
      "대표원장이 오랫동안 집중해 온 리프팅과 재수술·이물질 제거, 눈밑 진료를 따로 모았습니다.",
    groups: [
      {
        title: "풀안면거상술",
        tagline: "파워 스매스 리프팅",
        image: "/menu/surgery-room.webp",
        items: [
          { name: "풀안면거상술 (파워 스매스 리프팅)", slug: "facelift" },
        ],
      },
      {
        title: "최소절개 퀵 리프팅",
        tagline: "미니 리프팅 · 하프거상",
        icon: "lightning",
        items: [{ name: "최소절개 미니 퀵 거상", slug: "mini-facelift" }],
      },
      {
        title: "비절개 스매스 실리프팅",
        tagline: "실루엣 · 민트 · 클레오-V",
        icon: "needle",
        items: [{ name: "비절개 스매스 실리프팅", slug: "thread-lift" }],
      },
      {
        title: "이물질 제거 수술",
        tagline: "얼굴 · 입술 · 이마",
        icon: "firstaid",
        items: [{ name: "이물질 제거 수술" }],
      },
      {
        title: "다크서클 제거",
        tagline: "눈밑 지방 재배치 · 하안검",
        image: "/menu/eye.webp",
        items: [
          { name: "눈밑 지방 재배치", slug: "under-eye-fat" },
          { name: "하안검 수술", slug: "lower-blepharoplasty" },
        ],
      },
      {
        title: "콜라겐 필러 시술",
        tagline: "울트라콜 · 엘란쎄 · 쥬베룩 · 스컬트라",
        image: "/menu/collagen-filler.webp",
        items: [{ name: "콜라겐 필러" }],
      },
    ],
  },
];

export function getDepartment(slug: string) {
  return departments.find((d) => d.slug === slug);
}

/** 예약 폼 "관심 시술" 선택지 — 진료 메뉴의 세부 메뉴 이름. */
export const interestOptions: { department: string; options: string[] }[] =
  departments
    .filter((d) => d.slug !== "special-clinic")
    .map((d) => ({
      department: d.label,
      options: d.groups.map((g) => g.title),
    }));

export const specialClinic: MenuItem[] = departments
  .find((d) => d.slug === "special-clinic")!
  .groups.map((g) => ({
    name: g.title,
    note: g.tagline,
    slug: g.items[0].slug,
  }));
