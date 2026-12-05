export const siteUrl = "https://www.seirenclinic.co.kr";

export const clinic = {
  name: "세이렌의원",
  nameAlt: "세이렌 클리닉",
  nameEn: "Seiren Clinic",
  departments: "피부과 · 성형외과",
  tagline: "안면거상술 · 실리프팅 중심 진료",
  slogan: "미(美)는 아트(ART)라는 생각으로, 오래가는 아름다움을 디자인합니다",
  representative: "임기표",
  businessNumber: "830-27-01523",
  phone: "02-876-3036",
  phoneHref: "tel:028763036",
  address: "서울 관악구 남부순환로 1812 윤건빌딩 5층",
  addressStreet: "남부순환로 1812 윤건빌딩 5층",
  addressLocality: "관악구",
  addressRegion: "서울특별시",
  landmark: "서울대입구역 4번출구 스타벅스 5F",
  mapLink: "https://map.naver.com/v5/search/" + encodeURIComponent("서울 관악구 남부순환로 1812"),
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
  { href: "/about", label: "병원소개" },
  { href: "/departments/plastic-surgery", label: "성형외과" },
  { href: "/departments/dermatology", label: "피부과" },
  { href: "/departments/petit", label: "쁘띠성형" },
  { href: "/departments/special-clinic", label: "특화클리닉" },
  { href: "/events", label: "이벤트·소식" },
  { href: "/location", label: "오시는길" },
  { href: "/reservation", label: "상담예약" },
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
