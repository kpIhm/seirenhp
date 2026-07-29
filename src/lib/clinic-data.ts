export const clinic = {
  name: "세이렌 클리닉",
  nameEn: "Seiren Clinic",
  tagline: "청결함이 곧 신뢰가 되는 곳",
  phone: "02-876-3036",
  phoneHref: "tel:028763036",
  address: "서울 관악구 남부순환로 1812 윤건빌딩 5층",
  landmark: "서울대입구역 4번출구 스타벅스 5F",
  hours: [
    { day: "평일", time: "10:00 - 19:00" },
    { day: "토요일", time: "10:00 - 15:00" },
    { day: "일요일·공휴일", time: "휴진" },
  ],
  lunchNote: "점심시간 13:00 - 14:00 (상담 예약은 가능)",
};

export type Doctor = {
  name: string;
  hanja?: string;
  role: string;
  department: string;
  photo?: string;
  education?: string[];
  training?: string[];
  career?: string[];
  procedures?: string[];
};

export const doctors: Doctor[] = [
  {
    name: "임기표",
    hanja: "任基標",
    role: "대표원장",
    department: "성형외과",
    photo: "/임기표원장사진up.png",
    education: [
      "전남대학교 의학과 졸업",
      "국립의료원 수련의 과정",
      "호서대 벤처전문대학원 첨단산업학과 석사",
    ],
    training: [
      "미 샌디에고 내시경 이마안면성형술 연수(1994, Dr. ISSER & SASAKI)",
      "심미안 1차·2차 융비술과정 이수",
      "삼성의료원 성형세미나 이수",
      "국제 눈·코성형학회 세미나 이수",
      "실리프팅 세미나 연수(민트, 실루엣, 캐번실 등)",
      "국제 미용성형대학 전문의과정 수료",
    ],
    career: [
      "현 세이렌의원 성형외과 원장",
      "전 압구정 동방의원 성형외과 원장",
      "대한미용학회 정회원",
      "대한웰빙학회 정회원",
      "리프팅연구회 정회원",
      "대한비만미용체형학회 정회원",
      "대한피부레이저모발학회 정회원",
      "대한비만학회 정회원",
      "대한미용성형레이저학회 정회원",
      "동양미용성형학회 정회원",
      "퀵안면거상술 지도강의",
      "실리코빔 연골코수술 지도강의",
      "2007 iMBC <찾아라 그곳> TV속 주치의팀 성형상담의",
      "한국헤어피부미용 중앙회 심사위원 및 고문역",
      "대한 줄기세포학회 정회원",
      "대한 줄기세포치료학회 정회원",
      "자가혈줄기세포연구회 정회원",
      "PRP연구회 정회원",
    ],
    procedures: [
      "안면거상술 · 퀵 거상술 · 실리프팅",
      "이물질 제거술",
      "눈·코수술",
      "비수술 리프팅: 실루엣소프트리프팅, 민트실리프팅",
      "지방흡입성형",
      "레이저 리프팅(울쎄라 레이저, 3D Deep 레이저, 리니어펌 레이저)",
      "보톡스 및 필러",
      "콜라겐 필러 시술: 엘란쎄 필러 블랙라벨, 올리디아 시술",
      "특수필러: 힐로웨이브, 리쥬란, 필로드",
    ],
  },
  {
    name: "주영현",
    role: "원장",
    department: "피부과 전문의",
  },
];

export const navItems = [
  { href: "/", label: "홈" },
  { href: "/about", label: "병원소개" },
  { href: "/treatments", label: "시술안내" },
  { href: "/reservation", label: "온라인예약" },
  { href: "/events", label: "이벤트·공지" },
  { href: "/location", label: "오시는길" },
];

export type Treatment = {
  category: "피부과" | "성형외과";
  name: string;
  description: string;
  tags: string[];
  slug?: string;
};

export const treatments: Treatment[] = [
  {
    category: "성형외과",
    name: "안면거상술",
    description:
      "처진 피부와 근막을 근본적으로 끌어올려 얼굴 라인을 정돈하는 리프팅 수술입니다. 개인의 노화 정도와 골격에 맞춰 상담을 진행합니다.",
    tags: ["안면거상술", "상담중심"],
    slug: "facelift",
  },
  {
    category: "성형외과",
    name: "눈성형",
    description:
      "눈매와 인상을 고려한 맞춤 눈성형입니다. 눈 구조와 처짐 정도에 따라 방식을 달리 적용하며, 세부 방식은 1:1 상담을 통해 안내드립니다.",
    tags: ["상안검", "하안검", "눈매교정", "하수증 수술", "앞트임", "뒤트임"],
  },
  {
    category: "성형외과",
    name: "코성형",
    description:
      "코의 기능과 라인을 함께 고려한 코성형입니다. 연골성형과 비중격성형을 통해 자연스러운 결과를 목표로 상담을 진행합니다.",
    tags: ["연골성형", "비중격성형"],
  },
  {
    category: "성형외과",
    name: "지방성형",
    description:
      "지방흡입과 자가 지방이식을 통해 원하는 부위의 볼륨과 라인을 조절합니다. 개인별 체형과 목표에 맞춘 상담을 우선합니다.",
    tags: ["지방흡입", "지방이식"],
  },
  {
    category: "피부과",
    name: "울쎄라 리프팅",
    description:
      "고강도 집속 초음파(HIFU)로 깊은 SMAS층까지 열 응고점을 만들어 즉각적인 조직 수축과 리프팅 효과를 기대할 수 있는 시술입니다.",
    tags: ["HIFU", "SMAS층", "즉각리프팅"],
    slug: "ulthera",
  },
  {
    category: "피부과",
    name: "레이저 리프팅",
    description:
      "3D Deep 레이저, 리니어펌 등 다양한 리프팅 장비로 피부 탄력을 관리합니다. 피부 상태에 따라 적합한 장비를 조합해 안내드립니다.",
    tags: ["3D Deep 레이저", "리니어펌"],
  },
  {
    category: "피부과",
    name: "색소",
    description:
      "레이저토닝, IPL, 클라리티, 듀얼토닝으로 색소와 붉은기, 톤을 개선하는 관리입니다.",
    tags: ["레이저토닝", "IPL", "클라리티", "듀얼토닝"],
  },
  {
    category: "피부과",
    name: "문신제거",
    description: "레이저로 문신 색소를 단계적으로 분해해 자연스럽게 지워가는 시술입니다.",
    tags: ["레이저", "색소분해"],
  },
  {
    category: "피부과",
    name: "제모레이저",
    description: "불필요한 체모를 효과적으로 정리해 매끈한 피부를 관리하는 제모 시술입니다.",
    tags: ["제모", "레이저"],
  },
  {
    category: "피부과",
    name: "울핏 지방분해 레이저",
    description: "비수술적으로 부분 지방을 분해해 체형 라인을 관리하는 레이저 시술입니다.",
    tags: ["지방분해", "비수술"],
    slug: "ulfit",
  },
  {
    category: "피부과",
    name: "줄기세포 시술",
    description: "피부 재생과 회복을 돕는 줄기세포 기반 관리 프로그램입니다.",
    tags: ["재생", "회복관리"],
  },
];

export type Post = {
  id: string;
  type: "공지" | "이벤트";
  title: string;
  date: string;
  excerpt: string;
};

export const posts: Post[] = [
  {
    id: "notice-hours",
    type: "공지",
    date: "2026-06-20",
    title: "여름 진료시간 안내",
    excerpt:
      "7월부터 평일 진료시간이 오전 10시부터 오후 7시까지로 조정됩니다. 방문 전 진료시간을 확인해주세요.",
  },
  {
    id: "event-summer-skin",
    type: "이벤트",
    date: "2026-06-15",
    title: "여름철 색소·미백 상담 이벤트",
    excerpt:
      "자외선이 강해지는 시기, 색소 관리가 필요하신 분들을 위한 상담 이벤트를 진행합니다. 상담 후 관리 계획을 함께 세워보세요.",
  },
  {
    id: "notice-privacy",
    type: "공지",
    date: "2026-05-28",
    title: "상담실 리뉴얼 안내",
    excerpt:
      "보다 편안한 상담을 위해 상담실 공간을 정비했습니다. 독립된 공간에서 편하게 상담받으실 수 있습니다.",
  },
];

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "상담만 받아도 되나요?",
    answer: "네, 시술 없이 상담만 받으실 수 있습니다. 편하게 궁금한 점을 먼저 확인해보세요.",
  },
  {
    question: "시술 후 회복 기간은 얼마나 걸리나요?",
    answer:
      "시술 종류와 개인 상태에 따라 다릅니다. 상담 시 예상 회복 기간을 구체적으로 안내드립니다.",
  },
  {
    question: "부작용이 있을까요?",
    answer:
      "모든 시술에는 개인차에 따른 부작용 가능성이 있습니다. 상담 시 발생 가능한 부작용과 대응 방법을 충분히 설명드립니다.",
  },
  {
    question: "비용은 얼마인가요?",
    answer:
      "시술 범위와 방식에 따라 비용이 달라져 정확한 견적은 방문 상담 후 안내드립니다.",
  },
];
