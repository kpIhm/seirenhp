// 시술 상세 페이지 내용 — 기획서 "시술 상세 페이지 구성"의 공통 틀을 따릅니다.
// 원문은 원장님이 주신 홈페이지 1차 작업 자료(PDF)이며, 의료광고 기준에 걸릴 수 있는
// 표현(효과 단정, 무통증, 비교 표현 등)은 기획서 "받은 자료 검토" 표에 맞춰 바꿨습니다.
// 게시 전 의료광고 심의 기관 검토가 필요합니다.

export type Fact = { label: string; value: string };
export type Step = { title: string; description: string };
export type Section = { title: string; body?: string; items?: { name: string; description: string }[] };

export type ProcedureImage = { src: string; alt: string; width: number; height: number; caption?: string };

export type Procedure = {
  slug: string;
  department: "성형외과" | "피부과" | "쁘띠성형";
  departmentSlug: string;
  name: string;
  aka?: string;
  summary: string;
  metaDescription: string;
  introImage?: ProcedureImage;
  candidates: string[];
  candidatesImage?: ProcedureImage;
  candidatesNote?: string;
  facts?: Fact[];
  principle?: string;
  sections?: Section[];
  steps?: Step[];
  combos?: { name: string; href?: string; why: string }[];
  beforeAfter?: { before: string; after: string; alt: string }[];
  aftercare?: { title: string; body: string; items: string[] };
  price?: { label: string; value: string; note: string }[];
  cautions: string[];
  faqs?: { question: string; answer: string }[];
};

const surgeryCautions = [
  "수술 후 붓기와 멍이 생길 수 있으며, 개인에 따라 가라앉는 기간이 다릅니다.",
  "드물게 출혈, 감염, 혈종, 비대칭, 일시적인 감각 저하가 생길 수 있습니다.",
  "흉터의 정도와 회복 기간은 피부 상태와 체질에 따라 달라집니다.",
  "수술 전 복용 중인 약과 지병은 방문 상담 시 꼭 말씀해 주세요.",
];

export const procedures: Procedure[] = [
  {
    slug: "mini-facelift",
    department: "성형외과",
    departmentSlug: "plastic-surgery",
    name: "최소절개 미니 안면거상술",
    aka: "미니 퀵 거상 · 하프거상 · 파워 퀵리프팅",
    summary:
      "작게 절개한 뒤 안쪽에서 스마스(SMAS)층과 늘어진 피부를 정리하고, 피부를 당겨 깊은 근막에 고정하는 최소침습 리프팅 수술입니다.",
    metaDescription:
      "세이렌의원 최소절개 미니 안면거상술(미니 퀵 거상·하프거상). 작은 절개로 스마스층과 피부를 함께 당기는 리프팅 수술을 안내합니다.",
    candidates: [
      "처짐과 잔주름이 아직 심하지 않은 분",
      "회복 기간을 짧게 가져가고 싶은 분",
      "비교적 젊은 나이에 처짐이 시작된 분",
    ],
    principle:
      "절개는 작게 하지만 피부만 당기지 않고, 피부 아래 근막층(스마스)까지 함께 정리해 깊은 근막(심부 건막)에 고정합니다.",
    steps: [
      { title: "절개 디자인", description: "흉터가 머리카락 안쪽에 숨도록 짧은 절개선을 디자인합니다." },
      { title: "스마스층·피부 정리", description: "최소 절개 부위로 스마스층과 늘어진 피부를 절제합니다." },
      { title: "깊은 근막에 고정", description: "피부를 당겨 심부 건막에 걸어 고정합니다." },
      {
        title: "필요시 실리프팅 추가",
        description: "처짐 정도에 따라 가시실(듀얼라인실)을 함께 걸어 리프팅을 보강합니다.",
      },
    ],
    combos: [
      { name: "안면 미세 지방흡입", href: "/treatments/fat", why: "턱선 주변 지방이 많은 경우 라인 정리에 함께 합니다." },
      { name: "비절개 스매스 실리프팅", href: "/treatments/thread-lift", why: "고정력을 보강할 때 함께 합니다." },
    ],
    cautions: surgeryCautions,
  },
  {
    slug: "thread-lift",
    department: "성형외과",
    departmentSlug: "plastic-surgery",
    name: "비절개 스매스 실리프팅",
    aka: "가시실 · 민트 · 캐번 · 실루엣소프트 · 클레오-V",
    summary:
      "절개 없이 녹는 실을 피부 아래에 넣어 처진 조직을 당기는 시술입니다. 실의 종류에 따라 당기는 힘, 볼륨, 탄력 개선의 목적이 다릅니다.",
    metaDescription:
      "세이렌의원 비절개 실리프팅. 클레오-V, 캐번실, 실루엣소프트, 민트실, 가시실(PDO) 리프팅의 차이를 안내합니다.",
    candidates: [
      "절개 수술은 부담스럽지만 처짐을 개선하고 싶은 분",
      "턱선·볼 처짐이 초기 단계인 분",
      "안면거상술 후 유지·보강을 원하는 분",
    ],
    sections: [
      {
        title: "실의 종류",
        items: [
          { name: "클레오-V (CLEO-V) 리프팅", description: "흡수성 PDO 실로 역방향으로 당기는 리프팅입니다." },
          { name: "캐번실 리프팅", description: "탄력실로 볼륨과 탄력 개선을 함께 목표로 합니다." },
          { name: "실루엣소프트 리프팅", description: "콘(cone)이 달린 녹는 실로 처진 조직을 끌어올립니다." },
          { name: "민트실리프팅", description: "가시가 있는 녹는 실(코그실)로 조직을 고정합니다." },
          {
            name: "앵커링 가시실 스매스 리프팅",
            description: "가시실을 단단한 조직에 걸어(앵커링) 고정력을 높이는 방식입니다.",
          },
        ],
      },
    ],
    combos: [
      { name: "최소절개 미니 안면거상술", href: "/treatments/mini-facelift", why: "실만으로 부족한 처짐에 함께 합니다." },
      { name: "콜라겐 필러", href: "/departments/petit", why: "꺼진 부위의 볼륨을 함께 채울 때 권합니다." },
    ],
    cautions: [
      "시술 부위에 붓기, 멍, 당김, 일시적인 울퉁불퉁함이 생길 수 있습니다.",
      "드물게 실이 비치거나 튀어나오는 경우, 감염이 생길 수 있습니다.",
      "실은 시간이 지나며 녹고, 유지 기간은 개인에 따라 다릅니다.",
    ],
  },
  {
    slug: "under-eye-fat",
    department: "성형외과",
    departmentSlug: "plastic-surgery",
    name: "눈밑 지방 재배치",
    aka: "다크서클 제거 · 경결막 지방 재배치 (Transconjunctival Fat Reposition)",
    summary:
      "눈꺼풀 안쪽(결막)을 통해 불룩한 눈밑 지방을 정리하고 꺼진 부위로 옮겨, 눈밑의 그늘을 줄이는 수술입니다. 피부 바깥에 절개하지 않습니다.",
    metaDescription:
      "세이렌의원 눈밑 지방 재배치(다크서클 제거). 결막 안쪽으로 눈밑 지방을 정리·재배치하는 수술을 안내합니다.",
    candidates: [
      "눈밑 지방이 불룩하게 나와 그늘이 지는 분",
      "피곤해 보이는 다크서클이 고민인 분",
      "피부 바깥 절개를 원하지 않는 분",
    ],
    facts: [
      { label: "수술 시간", value: "약 30분" },
      { label: "마취", value: "수면마취" },
    ],
    principle:
      "아래 눈꺼풀 안쪽 결막을 통해 접근해, 보비(Bovie) 레이저로 튀어나온 지방을 정리하고 꺼진 눈물고랑 쪽으로 재배치합니다.",
    combos: [
      { name: "울트라콜", href: "/departments/petit", why: "눈밑 피부가 얇고 꺼진 경우 함께 합니다." },
      { name: "셀라스 프락셀 레이저", href: "/departments/dermatology", why: "눈밑 잔주름이 함께 있을 때 권합니다." },
      {
        name: "하안검 수술",
        href: "/treatments/lower-blepharoplasty",
        why: "피부가 많이 늘어나고 주름이 심하면 지방 재배치만으로는 부족해 하안검 수술을 권합니다.",
      },
    ],
    cautions: [
      "수술 후 붓기와 멍이 생길 수 있으며, 개인에 따라 가라앉는 기간이 다릅니다.",
      "드물게 비대칭, 지방 재돌출, 결막 부종, 안구 건조가 생길 수 있습니다.",
      "눈 질환이나 복용 중인 약은 방문 상담 시 꼭 말씀해 주세요.",
    ],
  },
  {
    slug: "lower-blepharoplasty",
    department: "성형외과",
    departmentSlug: "plastic-surgery",
    name: "하안검 수술",
    aka: "눈밑 절개 · 지방 재배치 · 외안각 고정술 · 안륜근 중첩술",
    summary:
      "눈밑을 절개해 늘어난 눈밑 피부와 불룩한 지방을 정리하고, 남는 지방을 꺼진 눈물고랑으로 옮겨 눈밑 주름까지 함께 다루는 수술입니다.",
    metaDescription:
      "세이렌의원 하안검 수술. 늘어난 눈밑 피부와 불룩한 지방, 눈밑 주름을 함께 정리하는 수술과 외안각 고정술·안륜근 중첩술, 수술 후 주의사항을 안내합니다.",
    introImage: {
      src: "/lower-blepharoplasty/eye-first.webp",
      alt: "눈밑 다크서클과 그늘이 있는 눈가와 정돈된 눈가를 나란히 놓은 참고 이미지",
      width: 851,
      height: 382,
      caption: "동안의 기본 원칙은 눈 주위 First · 이해를 돕기 위한 참고 이미지이며 실제 시술 사례가 아닙니다.",
    },
    candidates: [
      "눈밑 지방이 불룩하게 튀어나온 분",
      "눈밑 피부가 늘어져 나이 들어 보이는 분",
      "처진 피부가 다크서클처럼 보이는 분",
      "눈밑이 꺼지고 주름진 분",
    ],
    candidatesImage: {
      src: "/lower-blepharoplasty-signs.jpg",
      alt: "볼록하게 나온 눈밑, 처지고 늘어난 피부, 심한 눈밑주름, 심해진 다크서클을 표시한 눈밑 사진",
      width: 1682,
      height: 634,
    },
    candidatesNote:
      "불룩한 지방과 함께 피부가 많이 늘어나고 주름이 심하면, 결막(눈꺼풀 안쪽)을 통한 눈밑 지방 재배치만으로는 늘어난 피부를 정리할 수 없어 하안검 수술을 권합니다.",
    principle:
      "눈밑 지방을 제거·재배치하고, 늘어난 안와 격막을 다시 단단하게 보강해 처지지 않게 합니다. 이때 눈밑 고랑을 박리해 꺼진 부위에 재배치한 지방을 넣고 고정 봉합해 고랑을 메웁니다. 절개선은 아주 가는 실로 미세 봉합합니다.",
    sections: [
      {
        title: "함께 쓰는 기법",
        body: "눈밑 상태에 따라 아래 기법을 함께 써서 늘어난 피부를 절제하고 불룩한 지방과 혈관을 정리합니다.",
        items: [
          {
            name: "지방 재배치 · 격막 강화",
            description: "남는 지방을 눈밑 고랑으로 옮겨 고정하고, 늘어난 안와 격막을 보강합니다.",
          },
          {
            name: "외안각 당김술 · 고정술",
            description:
              "눈밑을 당겨 바깥 눈꼬리(외안각)의 골막에 걸어 고정합니다. 눈가 주름을 조금 더 당기고 애교살 모양을 살리는 데 도움을 줍니다.",
          },
          {
            name: "안륜근 중첩술",
            description:
              "잔주름은 눈둘레근(안륜근)이 늘어나면서 붙어 있는 피부가 함께 주름지는 데서 생깁니다. 피부 밑 안륜근을 박리하고 늘어진 부분을 일부 절제해 겹쳐 봉합합니다.",
          },
        ],
      },
      {
        title: "눈밑 주름이 조금 남을 수 있는 이유",
        body: "가장 경계해야 할 부작용은 아래 눈꺼풀이 뒤집히는 외반증입니다. 이를 막기 위해 늘어난 피부는 반드시 앉은 자세에서 정확히 잰 뒤 남는 만큼만 잘라냅니다. 그래서 수술 후 눈밑 잔주름이 약간 남을 수 있습니다.",
      },
    ],
    combos: [
      {
        name: "눈밑 지방 재배치",
        href: "/treatments/under-eye-fat",
        why: "피부 늘어짐이 적고 지방만 불룩한 경우에는 절개 없는 결막 지방 재배치가 맞을 수 있습니다.",
      },
    ],
    beforeAfter: [1, 2, 3].map((n) => ({
      before: `/lower-blepharoplasty/case${n}-before.webp`,
      after: `/lower-blepharoplasty/case${n}-after.webp`,
      alt: `하안검 수술 사례 ${n}`,
    })),
    aftercare: {
      title: "수술 후 꼭 지켜 주세요: 지연출혈",
      body: "수술 직후 괜찮아 보여도 지연출혈이 생길 수 있으며, 주로 수술 후 6시간 안에 생깁니다. 지연출혈은 바로 지혈이 필요한 응급상황입니다.",
      items: [
        "고혈압이 있거나, 피가 잘 멎지 않는 질환이 있거나, 아스피린 등 혈액을 묽게 하는 약을 드시는 분은 수술 전에 꼭 알려 주세요.",
        "수술 후에는 절대 안정하시고, 귀가는 지하철·버스 대신 택시를 이용해 주세요.",
        "눈 주위가 갑자기 붓거나 피가 고이고 통증이 심해지면 즉시 병원(02-876-3036)으로 연락하고 오셔야 합니다.",
        "지연출혈을 방치하면 멍이 오래가고 외반증 가능성이 높아지며, 드물게 시력에 영향을 줄 수 있습니다.",
      ],
    },
    cautions: [
      "체질에 따라 흉터가 생길 수 있으며, 출혈·멍·통증·안구건조가 생길 수 있습니다.",
      "아래 눈꺼풀이 뒤집히는 외반증이 생길 수 있어, 피부 절제량을 보수적으로 정합니다.",
      "지연출혈은 응급상황이므로 위 수술 후 안내를 꼭 지켜 주세요.",
      "복용 중인 약과 지병은 방문 상담 시 꼭 말씀해 주세요.",
    ],
  },
  {
    slug: "topsco",
    department: "성형외과",
    departmentSlug: "plastic-surgery",
    name: "탑스코 코성형",
    aka: "PCL 탑스코 실 · 캐번실 코성형",
    summary:
      "녹는 PCL 소재의 탑스코(Tapsco) 실로 콧대와 코끝을 받치고, 캐번실을 사이사이에 넣어 모양을 만드는 비절개 코성형입니다.",
    metaDescription:
      "세이렌의원 탑스코 코성형. PCL 탑스코 실과 캐번실로 콧대와 코끝을 세우는 비절개 코성형을 안내합니다.",
    candidates: [
      "절개 없이 콧대와 코끝을 세우고 싶은 분",
      "보형물 삽입이 부담스러운 분",
      "회복 기간을 짧게 원하는 분",
    ],
    facts: [{ label: "수술 시간", value: "약 30분" }],
    principle:
      "PCL 소재의 탑스코 실은 녹는 실 가운데 지지력이 강한 편이라 콧대(약 6cm)와 코끝(약 3.5cm)을 받쳐 줍니다. 그 사이에 넣는 캐번실은 콜라겐 생성을 도와 모양 유지에 도움을 줍니다.",
    sections: [
      {
        title: "사용하는 실",
        items: [
          { name: "탑스코 롱 · 숏", description: "콧대와 코끝 길이에 맞춰 PCL 탑스코 실을 선택합니다." },
          { name: "콧등 캐번 · 콧기둥 캐번", description: "콧등과 콧기둥 사이사이에 캐번실을 넣어 모양을 잡습니다." },
        ],
      },
    ],
    cautions: [
      "시술 후 붓기, 멍, 당김이 생길 수 있습니다.",
      "드물게 실 비침, 감염, 비대칭이 생길 수 있습니다.",
      "실은 시간이 지나며 녹고, 유지 기간은 개인에 따라 다릅니다.",
    ],
  },
  {
    slug: "fat",
    department: "성형외과",
    departmentSlug: "plastic-surgery",
    name: "지방흡입 · 지방이식",
    aka: "더블라인 지방흡입 · 씨팻 미니 지방흡입 · 자가지방이식 · PRP 지방이식",
    summary:
      "필요 없는 부위의 지방은 빼고, 꺼진 부위에는 본인의 지방을 옮겨 체형과 얼굴 라인을 다듬습니다.",
    metaDescription:
      "세이렌의원 지방흡입·지방이식. 더블라인 지방흡입(PAL·UAL), 씨팻 미니 지방흡입, 자가지방이식·PRP 지방이식을 안내합니다.",
    candidates: [
      "팔뚝·옆구리·브래지어라인 등 부분 지방이 고민인 분",
      "턱선 주변 지방으로 얼굴 라인이 둔해 보이는 분",
      "꺼진 얼굴 부위를 본인 지방으로 채우고 싶은 분",
    ],
    sections: [
      {
        title: "지방흡입",
        items: [
          {
            name: "더블라인 지방흡입",
            description:
              "자동 지방흡입기(PAL, Power Assisted Liposuction)와 초음파 용해흡입기(UAL, Ultrasound Assisted Liposuction) 두 가지 방식으로 바디 라인을 정리합니다.",
          },
          {
            name: "씨팻(See Fat) 미니 지방흡입",
            description:
              "50cc 주사기 단위로 원하는 부위만 골라 빼는 부분 지방흡입입니다. 뺀 지방은 직접 보여 드립니다. 팔뚝, 옆구리, 브래지어라인, 안면 미세 지방흡입이 가능합니다.",
          },
        ],
      },
      {
        title: "지방이식",
        items: [
          { name: "자가지방이식", description: "본인의 지방을 채취·정제해 꺼진 부위에 옮깁니다." },
          {
            name: "PRP 지방이식",
            description: "본인 혈액에서 분리한 PRP(자가혈소판 풍부 혈장)를 지방과 함께 이식합니다.",
          },
        ],
      },
    ],
    price: [
      {
        label: "씨팻(See Fat) 미니 지방흡입",
        value: "89만원",
        note: "비급여. 부위와 범위는 상담에서 확인 후 정합니다.",
      },
    ],
    cautions: [
      "시술 후 붓기, 멍, 일시적인 감각 저하와 뭉침이 생길 수 있습니다.",
      "드물게 피부 요철, 비대칭, 감염이 생길 수 있습니다.",
      "이식한 지방은 일부가 흡수되어, 추가 이식이 필요할 수 있습니다.",
      "복용 중인 약과 지병은 방문 상담 시 꼭 말씀해 주세요.",
    ],
  },
];

export function getProcedure(slug: string) {
  return procedures.find((p) => p.slug === slug);
}
