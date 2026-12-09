export type BusinessId = "market" | "table" | "atelier" | "stay" | "world";

export type Business = {
  id: BusinessId;
  number: string;
  title: string;
  englishTitle: string;
  subtitle: string;
  description: string;
  status: "building" | "concept" | "future";
  statusLabel: string;
  color: string;
  features: { title: string; description: string }[];
  advantage: string;
  difference: string;
  connection: string;
  nextStep: string;
  tags: string[];
};

export const businesses: Business[] = [
  {
    id: "market",
    number: "01",
    title: "이야기를 소장하는 상점",
    englishTitle: "MANNA MARKET",
    subtitle: "영상 속 한 끼가, 나의 일상으로.",
    description: "만나의 식탁에서 발견한 음식과 문화의 이야기를 입고, 향으로 기억하고, 직접 요리할 수 있는 상품으로 이어갑니다.",
    status: "building",
    statusLabel: "SNS 운영 중 · 상품 구상",
    color: "#b9643e",
    features: [
      { title: "콘텐츠에서 시작하는 브랜드", description: "유튜브와 인스타그램으로 음식의 유래를 나누고, 같은 취향을 가진 사람들을 만납니다." },
      { title: "입고, 맡고, 맛보는 이야기", description: "나라의 문화가 담긴 티셔츠, 여행의 장면을 떠올리는 향, 영상에서 만난 음식을 만드는 밀키트." },
      { title: "상품마다 이어지는 한 편", description: "제품의 모티브가 된 음식 이야기와 영상을 함께 소개하는 온라인 상점을 구상합니다." },
    ],
    advantage: "좋아하는 이야기를 먼저 나누고, 그 이야기를 좋아하는 사람들과 상품을 만들어 갈 수 있습니다.",
    difference: "로고를 붙이는 데서 끝나지 않고, 각 제품에 문화적 모티브와 음식의 이야기를 담습니다.",
    connection: "식당에서 만난 향과 맛을 집에서도 이어 주고, 숙소의 웰컴 키트로 다시 만납니다.",
    nextStep: "콘텐츠에 대한 반응을 살피고, 첫 상품의 주제와 소량 제작 가능성을 검토합니다.",
    tags: ["YouTube & Instagram", "문화 굿즈", "향수", "밀키트"],
  },
  {
    id: "table",
    number: "02",
    title: "한 끼로 떠나는 여행",
    englishTitle: "MANNA TABLE",
    subtitle: "먹는 즐거움에, 아는 즐거움을 더하다.",
    description: "언제나 반가운 시그니처 메뉴와 계절마다 달라지는 세계의 축제 음식. 한 접시를 통해 그 나라의 생활과 문화를 만나는 식당입니다.",
    status: "concept",
    statusLabel: "공간·메뉴 구상",
    color: "#d48c43",
    features: [
      { title: "늘 찾는 메뉴, 새로 만나는 시즌", description: "고정 메뉴를 중심으로 송크란 같은 축제와 기념일에 맞춰 한정 메뉴를 선보입니다." },
      { title: "한 접시에 담긴 작은 해설", description: "음식의 유래와 먹는 방법, 단맛·산미·매운맛의 인상을 짧고 쉽게 전합니다." },
      { title: "향으로 남는 여행의 기억", description: "음식과 분리된 선택형 시향 카드로 그 나라를 떠올리게 하는 향을 소개합니다." },
    ],
    advantage: "익숙한 메뉴로 다시 찾을 이유를, 새로운 시즌으로 또 방문할 이유를 만듭니다.",
    difference: "음식·이야기·맛의 안내·향이 하나의 주제로 연결되는 식사 경험을 지향합니다.",
    connection: "영상 속 이야기가 실제 한 끼가 되고, 반응이 좋은 메뉴는 밀키트와 숙박 경험으로 이어집니다.",
    nextStep: "작은 팝업이나 식탁 모임에서 메뉴와 스토리 카드의 반응부터 확인합니다.",
    tags: ["시그니처 메뉴", "시즌 한정", "스토리 카드", "맛과 향"],
  },
  {
    id: "atelier",
    number: "03",
    title: "잔에 담기는 세계",
    englishTitle: "MANNA ATELIER",
    subtitle: "낮의 커피, 밤의 한 잔. 머무는 문화.",
    description: "커피와 디저트, 혹은 칵테일을 매개로 세계의 취향을 발견하는 공간. 작은 소품과 계절의 메뉴가 바뀌며 새로운 장면을 만듭니다.",
    status: "concept",
    statusLabel: "카페·바 형태 검토",
    color: "#71846e",
    features: [
      { title: "공간의 중심이 되는 고정 메뉴", description: "꾸준히 찾는 음료를 바탕으로 카페 또는 칵테일바에 맞는 운영 형태를 탐색합니다." },
      { title: "시즌마다 새로 채우는 한 잔", description: "나라의 식재료와 음료 문화에서 영감을 받은 음료·디저트와 무알코올 선택지를 구상합니다." },
      { title: "작은 변화로 깊어지는 테마", description: "잔, 테이블 소품, 메뉴 카드, 음악처럼 작은 요소를 함께 바꿔 문화의 분위기를 전합니다." },
    ],
    advantage: "일상적으로 머무를 수 있는 공간에서 시즌별 취향을 가볍게 경험하게 합니다.",
    difference: "장식을 바꾸는 이벤트를 넘어, 한 잔의 재료와 이야기까지 같은 문화로 연결합니다.",
    connection: "식당과 시즌 주제를 나누고, 여행자와 지역 주민이 만나는 숙소의 작은 라운지가 됩니다.",
    nextStep: "한 가지 문화 테마로 소규모 음료 메뉴와 소품 구성을 시험합니다.",
    tags: ["커피·칵테일", "무알코올", "테마 소품", "시즌 음료"],
  },
  {
    id: "stay",
    number: "04",
    title: "동네와 연결되는 하룻밤",
    englishTitle: "MANNA STAY",
    subtitle: "방을 예약하는 일에서, 지역을 만나는 일로.",
    description: "지역의 게스트하우스와 독립 숙소를 연결해 도착부터 식사, 머무름까지 함께 설계합니다. 프랜차이즈와 예약 연계 플랫폼의 가능성을 탐색합니다.",
    status: "concept",
    statusLabel: "파트너십 모델 구상",
    color: "#668e9b",
    features: [
      { title: "지역의 첫인사를 담은 웰컴 키트", description: "동네 생산자의 먹거리와 작은 제품, 주변을 알아가는 안내를 한데 담습니다." },
      { title: "머무는 곳에서 열리는 작은 식탁", description: "친구와 간편하게 즐길 수 있는 홈파티 밀키트를 숙박 경험에 연결합니다." },
      { title: "숙소 운영을 돕는 지역 연결", description: "기존 게스트하우스와 에어비앤비에 등록된 숙소까지, 청소 등 지역 운영 파트너와 연결하는 모델입니다." },
    ],
    advantage: "여행자에게는 준비의 수고를 덜어 주고, 숙소와 지역 사업자에게는 함께할 접점을 만듭니다.",
    difference: "객실을 찾는 기능에 더해 지역 상품, 식사, 운영 서비스를 하나의 숙박 경험으로 묶습니다.",
    connection: "상점의 제품과 식탁의 밀키트가 동네에 머무는 경험으로 확장됩니다.",
    nextStep: "한 지역의 숙소와 서비스 파트너를 만나, 작은 웰컴 패키지부터 검증합니다.",
    tags: ["로컬 웰컴 키트", "홈파티 밀키트", "청소 파트너", "숙소 네트워크"],
  },
  {
    id: "world",
    number: "05",
    title: "세계를 만나는 하나의 마을",
    englishTitle: "MANNA WORLD",
    subtitle: "언젠가, 한 마을에서 만나는 세계의 축제.",
    description: "한국·일본·중국·미국·태국·이집트 등 여러 나라의 음식과 축제, 체험과 숙소가 어우러지는 문화 마을. 지역과 함께 자라는 가장 먼 꿈입니다.",
    status: "future",
    statusLabel: "장기 비전",
    color: "#9983a5",
    features: [
      { title: "걷는 길마다 달라지는 문화", description: "나라별 음식과 생활 문화를 만나는 공간들이 하나의 산책길로 이어집니다." },
      { title: "구경에서 참여로 이어지는 축제", description: "먹거리와 함께 요리, 공예, 놀이 등 직접 즐길 수 있는 문화 프로그램을 구상합니다." },
      { title: "지역과 함께 운영하는 목적지", description: "지역 생산자와 주민, 숙박과 음식 파트너가 함께 참여하는 체류형 마을을 꿈꿉니다." },
    ],
    advantage: "음식·체험·숙박이 연결되면 한 번의 방문을 넘어 머물며 알아가는 여행을 만들 수 있습니다.",
    difference: "이국적인 건물에만 머무르지 않고, 그 안의 음식과 축제, 사람의 이야기를 경험하게 합니다.",
    connection: "콘텐츠, 상품, 식당, 카페, 숙소에서 쌓은 경험이 한 장소에 모이는 마지막 연결점입니다.",
    nextStep: "작은 다문화 팝업 축제로 운영 경험을 쌓고, 장기적으로 지역 협력의 가능성을 탐색합니다.",
    tags: ["세계 음식", "문화 축제", "체험", "체류형 마을"],
  },
];

export type RoadmapPhase = {
  label: string;
  title: string;
  description: string;
  milestone: string;
  status: "now" | "next" | "future";
};

export const roadmap: RoadmapPhase[] = [
  { label: "01 · 지금", title: "이야기를 나누다", description: "만나의 식탁에서 음식의 유래와 직접 만든 경험을 기록하고, 같은 호기심을 가진 사람들을 만납니다.", milestone: "콘텐츠를 꾸준히 만들며 브랜드의 취향 쌓기", status: "now" },
  { label: "02 · 다음 실험", title: "작게, 직접 만나다", description: "소규모 식탁 모임과 팝업, 첫 굿즈로 화면 속 이야기를 실제 경험으로 옮깁니다.", milestone: "참여자의 반응과 실제 운영 경험 확인", status: "next" },
  { label: "03 · 공간으로", title: "다시 찾는 장소를 만들다", description: "검증한 메뉴와 시즌 콘텐츠를 바탕으로 상점, 식당, 카페·바의 형태를 구체화합니다.", milestone: "재방문 이유와 지속 가능한 운영 방식 검증", status: "future" },
  { label: "04 · 지역과 함께", title: "머무는 여행으로 잇다", description: "숙소와 지역 파트너를 연결해 웰컴 키트, 식사, 운영 서비스가 이어지는 모델을 만듭니다.", milestone: "한 지역에서 반복할 수 있는 협력 모델 확인", status: "future" },
  { label: "05 · 가장 먼 꿈", title: "하나의 문화 마을로", description: "음식과 축제, 상품과 숙박이 한곳에 모이는 세계문화 테마파크를 지역과 함께 꿈꿉니다.", milestone: "앞선 사업의 경험과 지역의 공감대 축적", status: "future" },
];

export type SeasonId = "thailand" | "japan" | "korea";
export type Season = {
  id: SeasonId;
  country: string;
  englishCountry: string;
  theme: string;
  subtitle: string;
  description: string;
  menu: string;
  drink: string;
  scent: string;
  object: string;
  color: string;
  flavors: { label: string; value: number }[];
  story: string;
};

/** Creative menu concepts; flavor values illustrate the envisioned menu card. */
export const seasons: Season[] = [
  {
    id: "thailand", country: "태국", englishCountry: "THAILAND", theme: "송크란의 식탁", subtitle: "A fresh beginning, a shared table.",
    description: "새로운 시작을 떠올리는 밝고 산뜻한 태국 테마. 식탁부터 한 잔, 작은 소품까지 같은 이야기를 담습니다.",
    menu: "라임 치킨 & 허브 라이스", drink: "코코넛 라임 쿨러", scent: "레몬그라스 · 라임", object: "물빛 유리잔과 작은 꽃 장식", color: "#c88945",
    flavors: [{ label: "단맛", value: 2 }, { label: "산미", value: 4 }, { label: "매운맛", value: 3 }, { label: "향긋함", value: 5 }],
    story: "음식의 배경을 짧게 읽고, 라임의 산뜻함과 허브의 향을 천천히 발견하는 한 끼를 구상합니다.",
  },
  {
    id: "japan", country: "일본", englishCountry: "JAPAN", theme: "여름밤의 작은 축제", subtitle: "Little lights, lingering evenings.",
    description: "여름 축제의 분위기에서 출발한 일본 테마. 따뜻한 조명 아래, 익숙한 재료의 새로운 조합을 만납니다.",
    menu: "유자 간장 닭구이 & 주먹밥", drink: "유자 소다", scent: "유자 · 은은한 나무 향", object: "종이 조명과 남색 패브릭", color: "#8a95a8",
    flavors: [{ label: "단맛", value: 3 }, { label: "산미", value: 2 }, { label: "매운맛", value: 1 }, { label: "향긋함", value: 3 }],
    story: "축제를 기다리는 마음처럼, 한 입씩 나누기 좋은 음식과 음료로 느긋한 저녁을 그려 봅니다.",
  },
  {
    id: "korea", country: "한국", englishCountry: "KOREA", theme: "가을의 나눔 식탁", subtitle: "A season for gathering.",
    description: "함께 모여 음식을 나누는 풍경에서 시작한 한국 테마. 제철 재료와 익숙한 향을 새로운 방식으로 소개합니다.",
    menu: "버섯 솥밥 & 간장 불고기", drink: "배 생강 에이드", scent: "솔잎 · 은은한 곡물 향", object: "작은 소반과 자연색 보자기", color: "#859476",
    flavors: [{ label: "단맛", value: 3 }, { label: "산미", value: 1 }, { label: "매운맛", value: 1 }, { label: "향긋함", value: 4 }],
    story: "따뜻한 밥 한 그릇에 담긴 환대와 나눔을, 처음 접하는 사람도 편안하게 느낄 수 있도록 전합니다.",
  },
];

export const founder = {
  name: "이상신",
  role: "만나 프로젝트를 만들어 가는 사람",
  quote: "한 끼가 누군가에게는, 새로운 세계의 시작이었으면.",
  intro: "저는 음식의 유래를 찾아보고, 직접 만들고 먹으며 이야기를 나누는 청년입니다. 지금은 만나의 식탁이라는 작은 채널에서 시작하지만, 언젠가는 사람들이 세계의 음식과 문화를 함께 경험하는 마을을 만들고 싶습니다.",
  belief: "다섯 가지 사업을 잇는 중심에는 한 가지 마음이 있습니다. 낯선 문화를 더 가깝게, 사람과 사람의 만남을 더 따뜻하게 만드는 것.",
  now: ["유튜브·인스타그램으로 음식 이야기 전하기", "직접 만들고 맛보며 콘텐츠에 경험 담기", "작은 만남에서 시작할 사업의 형태 구상하기"],
  invitation: "콘텐츠를 즐겨 주시는 분, 함께할 공간을 가진 분, 음식과 여행을 좋아하는 분. 이 꿈의 다음 장면을 함께 만들어 주세요.",
  note: "이 사이트는 현재의 활동과 앞으로의 사업 구상을 소개합니다. 상품·공간·숙박·테마파크는 준비 및 구상 단계이며, 실제 판매나 예약을 제공하지 않습니다.",
};
