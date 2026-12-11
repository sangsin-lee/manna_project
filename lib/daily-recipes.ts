import type { Recipe } from "./content";
import { bagnaCaudaSources, beijingLambHotpotSources, oldenburgKaleSources, palermoArancineSources, tongyeongOysterRiceSources, toyamaBuriDaikonSources } from "./daily-sources";
import { oyakiSources, clamChowderSources, radishCakeSources, papetSources, broccoliPastaSources, riceSteamedPorkSources } from "./daily-sources";
import { alpineMacaroniSources, barleySoupSources, bavarianDumplingSources, buckwheatGaletteSources, cabbageRollSources, calabacitasSources, chaCaSources, chanchanyakiSources, crabCurrySources, imoniSources, kiritanpoSources, lotusRibSoupSources, normandyChickenSources, onionTartSources, pumpkinRisottoSources, ribollitaSources, shrimpEtouffeeSources } from "./daily-sources";

// Append new dinners here; previous recipe URLs remain available.
export const dailyRecipes: Recipe[] = [
  {
    "slug": "toyama-buri-daikon",
    "title": "도야마식 방어무조림",
    "country": "japan",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "방어를 조린 냄비에서 먼저 손이 가는 건 도톰한 무입니다. 젓가락으로 가르면 달큰한 간장 국물이 배어 나옵니다. 무에 결대로 떼어 낸 방어 살과 생강채를 얹어 따뜻한 밥에 곁들여 보세요.",
    "culturalNote": "도야마현의 겨울 가정식 부리다이콘은 방어를 손질하고 남은 뼈와 머리에 붙은 살까지 무와 함께 조려 먹는 음식입니다. 집에서는 가시를 발라낸 두툼한 방어 살을 쓰고 무를 따로 삶아 조리는 시간을 줄였습니다.",
    "localTable": {
      "region": "일본 · 도야마현 히미",
      "ingredient": "도야마만의 겨울 방어 · 한국에서 구하는 겨울무",
      "season": "도야마 겨울 방어는 12~2월 · 한국에서 방어 맛이 좋은 때는 12~1월",
      "note": "히미의 숙소와 식당에서는 2026년 12월 1일부터 2027년 2월 28일까지 방어 요리를 선보이는 축제를 엽니다. 한국에서 장볼 때는 원산지를 확인하고 두께가 고른 방어 토막을 고르세요. 제주 겨울무 수확기는 11월 하순부터 3월 하순까지입니다."
    },
    "cookingTime": 45,
    "servings": 2,
    "difficulty": "보통",
    "visualLabel": "TOYAMA / BURI DAIKON",
    "visualCaption": "겨울무의 상아색과 간장 조림의 호박빛, 도야마만 너머 다테야마 연봉을 떠올린 등고선",
    "keywords": [
      "부리다이콘",
      "ぶり大根",
      "방어",
      "겨울무",
      "생선조림",
      "히미",
      "도야마"
    ],
    "ingredientGroups": [
      {
        "title": "방어와 무, 따뜻한 밥",
        "items": [
          "무염 방어 살 1팩 → 가시를 뺀 살 300g(두께 2~3cm)",
          "무 1토막 → 껍질을 벗긴 뒤 350g, 삶을 물 약 800mL",
          "생강 1톨 → 12g, 흰밥 2공기 → 총 400g 또는 즉석밥 2개"
        ]
      },
      {
        "title": "간장 조림 국물",
        "items": [
          "물 250mL, 양조간장 1병 → 2큰술(30mL)",
          "미림 1병 → 2큰술(30mL), 설탕 1봉 → 2작은술(8g)"
        ]
      }
    ],
    "steps": [
      {
        "title": "반달 모양으로 썬 무부터 삶기",
        "description": "무를 1.5cm 두께로 반달썰기하고 모서리를 살짝 깎습니다. 냄비에 무와 물 800mL를 넣어 끓이세요. 끓기 시작하면 중불에서 10~12분, 젓가락이 가운데까지 들어갈 정도로 삶아 따로 건집니다."
      },
      {
        "title": "생강채를 준비하고 방어 데치기",
        "description": "무가 익는 동안 생강은 반은 편으로, 반은 가늘게 채 썹니다. 생선용 도마에서 방어를 6토막으로 자릅니다. 무를 건진 물을 다시 끓여 방어를 10초 정도 데치세요. 겉이 하얗게 되면 찬물에 잠깐 담가 핏덩이를 떼고 물기를 닦습니다. 데친 물은 버립니다."
      },
      {
        "title": "생강을 넣은 간장 국물 끓이기",
        "description": "지름 20cm 안팎의 냄비에 새 물 250mL와 간장, 미림, 설탕, 생강 편을 넣고 끓입니다. 삶은 무와 데친 방어를 나란히 놓고 국물이 다시 끓어오르면 표면의 거품을 걷습니다."
      },
      {
        "title": "종이 속뚜껑을 덮어 조리기",
        "description": "가운데에 작은 구멍을 낸 조리용 종이호일을 냄비 안쪽 크기로 잘라 재료 위에 얹습니다. 중약불에서 12~15분 조리세요. 국물이 바닥에 조금만 남으면 물을 두어 숟갈 보탭니다. 가장 두꺼운 방어 살의 중심이 85°C 이상인 상태로 1분 이상 익힙니다."
      },
      {
        "title": "잠시 두어 맛을 들이고 밥과 내기",
        "description": "불을 끄고 5분 둡니다. 그사이 밥을 준비하고 즉석밥은 포장 안내대로 데우세요. 속뚜껑을 걷고 무와 방어를 넓은 숟가락으로 건져 접시에 담습니다. 국물을 한두 숟갈씩 끼얹고 생강채를 얹어 밥과 함께 냅니다."
      }
    ],
    "substitutions": [
      "방어 토막을 구하기 어려우면 같은 두께의 무염 고등어 살 300g으로 응용하세요. 냉동 생선은 전날 냉장실에서 해동하고 같은 중심 온도 기준으로 익힙니다.",
      "미림이 없으면 물 2큰술에 설탕 1작은술을 더해 쓰세요. 겨울무 대신 저장한 가을무도 좋습니다."
    ],
    "tips": [
      "45분은 지은 밥을 곁들이는 기준입니다. 생강채는 생선을 손질하기 전에 썰어 깨끗한 그릇에 덜고, 데친 방어를 담았던 그릇과 집게는 씻은 뒤 사용하세요.",
      "속뚜껑은 국물이 끓어오를 때 재료 윗면에도 닿도록 도와줍니다. 생선 살은 뒤집지 말고 국물이 골고루 닿도록 냄비를 가볍게 흔드세요."
    ],
    "publishedAt": "2026-12-11",
    "relatedStorySlugs": [],
    "sources": toyamaBuriDaikonSources,
    "palette": {
      "from": "#f3e7cc",
      "mid": "#ce8d54",
      "to": "#5b7891",
      "ink": "#283c51"
    }
  },
  {
    "slug": "palermo-ham-cheese-arancine",
    "title": "팔레르모식 햄치즈 아란치네와 오렌지 샐러드",
    "country": "italy",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "노릇한 빵가루 껍질을 가르면 쌀밥 속에서 고소한 베샤멜과 녹은 치즈가 나옵니다. 햄이 콕콕 박힌 아란치네를 따뜻할 때 먹고, 얇게 썬 오렌지와 양파를 한입씩 곁들입니다.",
    "culturalNote": "팔레르모에서 ‘알 부로’라고 부르는 아란치네에는 익힌 햄과 부드러운 치즈, 되직한 베샤멜이 들어갑니다. 현지에서는 기름에 튀깁니다. 여기서는 국내 멥쌀로 조금 작게 빚어 오븐에 굽고, 시칠리아 오렌지 샐러드를 곁들여 두 사람의 저녁으로 차립니다.",
    "localTable": {
      "region": "이탈리아 · 시칠리아 팔레르모와 리베라",
      "ingredient": "팔레르모의 쌀고로케 · 리베라의 나벨리나 오렌지",
      "season": "팔레르모 산타 루치아 축일은 12월 13일 · 리베라 나벨리나 수확기는 11월~2월",
      "note": "시칠리아 리베라의 원산지보호 오렌지 가운데 나벨리나는 겨울에 수확하는 품종입니다. 한국에서 파는 수입 오렌지는 산지에 따라 유통 시기가 다릅니다. 국내 수입업체는 11월에 미국산 오렌지 수입 신고가 시작됐다고 안내합니다. 장볼 때는 과즙이 풍부한 오렌지를 고르세요."
    },
    "cookingTime": 95,
    "servings": 2,
    "difficulty": "보통",
    "visualLabel": "PALERMO / ARANCINE",
    "visualCaption": "쌀알의 크림빛과 빵가루의 금빛, 팔레르모 항구에서 떠올린 물결",
    "keywords": [
      "아란치네",
      "아란치니",
      "팔레르모",
      "라이스 크로켓",
      "산타 루치아",
      "오렌지 샐러드"
    ],
    "ingredientGroups": [
      {
        "title": "작은 아란치네 8개",
        "items": [
          "멥쌀 1봉 → 마른 쌀 200g, 밥 지을 물 270mL, 소금 1통 → 두 꼬집",
          "익힌 슬라이스 햄 1팩 → 45g, 저수분 모차렐라 1봉 → 40g",
          "무염버터 1개 → 8g, 우유 1팩 → 60mL",
          "밀가루 1봉 → 베샤멜용 8g과 겉옷용 30g, 겉옷에 섞을 물 45mL",
          "마른 빵가루 1봉 → 55g, 올리브유 1병 → 빵가루에 1큰술(15mL)"
        ]
      },
      {
        "title": "오렌지 샐러드",
        "items": [
          "오렌지 작은 것 2개 → 껍질 벗긴 과육 약 220g, 적양파 1개 → 약 20g",
          "위의 올리브유 2작은술(10mL), 소금 한 꼬집, 후추 1통 → 한 꼬집"
        ]
      }
    ],
    "steps": [
      {
        "title": "밥을 짓고 얇게 펴서 식히기",
        "description": "멥쌀을 씻어 물기를 빼고 냄비에 물 270mL, 소금 두 꼬집과 함께 넣습니다. 끓으면 뚜껑을 덮어 약불에서 15분 익히고 불을 꺼 10분 뜸을 들이세요. 깨끗한 얕은 쟁반에 밥을 얇게 펴서 김을 빼고 바로 냉장해 빠르게 식힙니다."
      },
      {
        "title": "햄을 넣은 되직한 베샤멜 만들기",
        "description": "밥이 익는 동안 햄은 잘게 썰고 치즈는 8등분합니다. 작은 냄비에 버터를 녹이고 밀가루 8g을 넣어 약불에서 1분 저으세요. 우유를 조금씩 섞고 주걱 자국이 남을 만큼 되직해지면 햄을 섞습니다. 얕은 그릇에 펴서 냉장해 식힙니다."
      },
      {
        "title": "햄과 치즈를 밥으로 감싸기",
        "description": "오븐을 210°C로 예열하고 팬에 종이호일을 깝니다. 식힌 밥과 햄 소스를 각각 8등분하세요. 손에 물을 살짝 묻혀 밥 한 덩이를 오목하게 펴고, 가운데에 햄 소스와 치즈 한 조각을 올립니다. 틈이 없게 꼭 여민 뒤 살짝 길쭉하게 빚으세요."
      },
      {
        "title": "기름을 묻힌 빵가루로 겉을 감싸 굽기",
        "description": "밀가루 30g과 물 45mL를 풀고, 별도 접시에서 빵가루와 올리브유 1큰술을 손끝으로 비빕니다. 주먹밥을 밀가루물에 얇게 적신 뒤 빵가루에 굴리세요. 팬에 간격을 두고 올려 22~28분 굽고 중간에 한 번 뒤집습니다. 가장 큰 것의 중심이 74°C 이상인지 확인하세요."
      },
      {
        "title": "오렌지에 간하고 따뜻할 때 차리기",
        "description": "굽는 동안 오렌지는 흰 속껍질까지 벗겨 둥글고 얇게 썰고, 적양파는 가늘게 채 썹니다. 먹기 직전 올리브유 2작은술과 소금·후추를 뿌립니다. 한 사람 앞에 아란치네 네 개를 담고 샐러드는 바삭한 껍질에 즙이 닿지 않게 따로 놓으세요."
      }
    ],
    "substitutions": [
      "미리 지은 밥을 쓰려면 지은 뒤 빠르게 식혀 냉장한 흰밥 약 430g을 쓰세요. 밥을 새로 짓는 시간을 줄일 수 있습니다.",
      "모차렐라 대신 잘 녹는 고다 치즈를 같은 양 넣어도 좋습니다. 흰 양파를 쓰면 찬물에 잠시 담갔다가 물기를 빼고 올리세요."
    ],
    "tips": [
      "밥은 지은 뒤 가급적 1시간 안에 식혀 냉장하고 24시간 안에 쓰세요. 이 레시피에서 굽는 과정이 밥을 다시 데우는 단계이므로 먹을 만큼만 구워 바로 드세요.",
      "빚을 때 소스가 새면 그 자리를 밥 몇 알로 눌러 메우세요. 치즈가 다 녹았어도 겉이 연하면 마지막에 오븐 윗단으로 잠시 옮겨 색을 냅니다."
    ],
    "publishedAt": "2026-12-07",
    "relatedStorySlugs": [],
    "sources": palermoArancineSources,
    "palette": {
      "from": "#f8ebcf",
      "mid": "#e4b45f",
      "to": "#c77735",
      "ink": "#28444c"
    }
  },
  {
    "slug": "beijing-lamb-hotpot",
    "title": "베이징식 양고기 훠궈",
    "country": "china",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "배추 줄기가 달큰하게 익은 맑은 국물에 얇은 양고기를 몇 점씩 펼쳐 넣습니다. 따끈한 고기를 고소한 참깨장에 찍어 먹고, 마지막에는 당면으로 양고기 국물까지 맛봅니다.",
    "culturalNote": "베이징에서는 가운데 굴뚝이 솟은 동냄비를 둘러앉아 얇게 썬 양고기를 익혀 먹습니다. 이 솬양러우(涮羊肉)는 집에서 일반 냄비로 끓이고 볶은 참깨를 갈아 찍어 먹도록 구성한 두 사람 분량의 레시피입니다.",
    "localTable": {
      "region": "중국 · 베이징",
      "ingredient": "얇게 썬 양고기 · 겨울 저장 배추 · 참깨장",
      "season": "베이징의 겨울 훠궈 · 국내 겨울배추는 12월부터 본격 출하",
      "note": "베이징에서는 겨우내 저장할 배추를 입동 무렵에 거둡니다. 국내에서는 12월에 출하되는 겨울배추나 김장하고 남은 생배추의 노란 속잎과 아삭한 흰 줄기를 함께 쓰세요."
    },
    "cookingTime": 40,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "BEIJING / SHUAN YANG ROU",
    "visualCaption": "구리 냄비의 붉은빛과 배춧속의 연노랑, 베이징 골목의 벽돌을 떠올린 격자",
    "keywords": [
      "솬양러우",
      "涮羊肉",
      "베이징",
      "양고기 훠궈",
      "겨울배추",
      "참깨장"
    ],
    "ingredientGroups": [
      {
        "title": "맑은 양고기 냄비와 당면",
        "items": [
          "얇게 썬 훠궈용 양고기(무양념) 1팩 → 300g, 냉동 제품은 전날 냉장 해동",
          "배추 ¼포기 또는 알배추 1통 → 잎과 흰 줄기 합쳐 300g",
          "생강 1톨 → 얇게 썬 3쪽(약 6g), 물 1.2L",
          "불리지 않고 삶는 가는 고구마 당면 1봉 → 마른 면 120g(삶는 시간 6~8분인 제품 기준)"
        ]
      },
      {
        "title": "두 사람의 참깨장",
        "items": [
          "볶은 참깨 1봉 → 4큰술(약 32g), 따뜻한 물 3큰술(45mL)",
          "양조간장 1병 → 1큰술(15mL), 식초 1병 → 1작은술(5mL)"
        ]
      }
    ],
    "steps": [
      {
        "title": "흰 줄기와 여린 잎 나누기",
        "description": "냄비에 물 1.2L와 생강을 넣고 끓입니다. 그사이 배추를 흐르는 물에 씻으세요. 두꺼운 흰 줄기는 폭 2cm로 어슷썰고 부드러운 잎은 한입 크기로 찢어 따로 둡니다."
      },
      {
        "title": "참깨를 갈아 찍을 장 만들기",
        "description": "볶은 참깨를 절구나 작은 분쇄기로 갈아 촉촉하게 뭉치도록 합니다. 따뜻한 물을 한 숟갈씩 넣으며 풀고 간장과 식초를 섞습니다. 고기에 가볍게 묻을 농도가 되면 작은 그릇 두 개에 나눠 담으세요."
      },
      {
        "title": "맑은 국물에 배추부터 익히기",
        "description": "끓는 생강물에 흰 줄기를 넣어 3분 익힌 뒤 잎을 넣고 1분 더 끓입니다. 줄기 가장자리가 살짝 투명해지고 속에 씹는 맛이 남으면 깨끗한 국자로 두 그릇에 조금씩 건져 둡니다."
      },
      {
        "title": "양고기는 몇 점씩 펼쳐 데치기",
        "description": "양고기를 4등분합니다. 한 분량씩 생고기 전용 집게로 한 장 한 장 펼쳐 넣으세요. 국물이 다시 끓게 하고 고기 중심이 75°C에 이른 뒤 1분 이상 익힙니다. 깨끗한 건지개로 고기를 건져 배추 위에 올리세요. 참깨장에 찍어 먹으며 다음 분량도 같은 방법으로 익힙니다."
      },
      {
        "title": "양고기 맛이 밴 국물에 당면 익히기",
        "description": "고기를 모두 건진 뒤 국물을 다시 팔팔 끓입니다. 당면이 잠기지 않으면 뜨거운 물을 조금 보충하세요. 마른 당면을 넣어 포장에 표시된 시간만큼 삶습니다. 한 가닥 맛보아 가운데까지 부드러워지면 남은 배추, 국물과 함께 두 그릇에 나눕니다."
      }
    ],
    "substitutions": [
      "얇게 썬 양고기를 구하기 어려우면 샤부샤부용 소고기를 같은 양 써도 좋습니다. 소고기에도 같은 가열 기준을 적용하세요.",
      "볶은 참깨 대신 무가당 참깨 페이스트나 중국식 즈마장 2큰술을 써도 됩니다. 제품마다 되기가 달라 물은 한 숟갈씩 더하세요.",
      "당면 대신 익힌 우동면 2인분을 마지막 국물에 풀어 제품 안내대로 데우면 됩니다."
    ],
    "tips": [
      "40분은 해동된 고기와 불릴 필요가 없는 가는 당면을 쓸 때의 조리 시간입니다. 생고기는 쓸 만큼씩 꺼내고, 개인 젓가락과 생고기 집게를 구분하세요.",
      "양고기를 한꺼번에 넣으면 고기가 엉기고 국물 온도가 떨어집니다. 마지막 당면을 넣기 전에 표면의 거품만 국자로 가볍게 걷으면 국물이 맑습니다."
    ],
    "publishedAt": "2026-12-06",
    "relatedStorySlugs": [],
    "sources": beijingLambHotpotSources,
    "palette": {
      "from": "#f3e5bc",
      "mid": "#d8a178",
      "to": "#aa6048",
      "ink": "#50312e"
    }
  },
  {
    "slug": "tongyeong-oyster-radish-pot-rice",
    "title": "통영 굴무솥밥",
    "country": "korea",
    "domesticRegion": "gyeongnam",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "굴을 익힌 국물을 밥물로 쓰면 첫 숟갈부터 은은한 바다 향이 납니다. 흰쌀 사이에 부드럽게 익은 무채와 통통한 굴을 담고, 쪽파 양념간장은 먹을 만큼만 얹습니다.",
    "culturalNote": "통영 도남동에서 뚝배기에 지어 내는 굴밥을 떠올리며 만든 가정용 냄비밥입니다. 이 레시피에서는 겨울무를 더하고 굴은 먼저 익혔다가 뜸 들일 때 다시 얹습니다.",
    "localTable": {
      "region": "한국 · 경상남도 통영",
      "ingredient": "통영 굴 · 국내 겨울무",
      "season": "통영 굴은 12월~2월 초가 별미 · 제주 월동무는 12~3월 출하",
      "note": "통영 굴은 10월 말부터 본격적으로 출하됩니다. 장을 볼 때는 포장에서 굴의 산지와 냉장·냉동 표시를 확인하세요. 무는 12월부터 출하되는 제주 월동무나 단단한 가을 저장무가 잘 어울립니다. 해양수산부는 굴을 2026년 12월 이달의 수산물로 선정했습니다."
    },
    "cookingTime": 50,
    "servings": 2,
    "difficulty": "보통",
    "visualLabel": "TONGYEONG / OYSTER RICE",
    "visualCaption": "굴과 무의 진줏빛, 통영 앞바다에서 떠올린 겹물결",
    "keywords": [
      "통영",
      "굴밥",
      "굴솥밥",
      "겨울무",
      "경남",
      "냄비밥"
    ],
    "ingredientGroups": [
      {
        "title": "두 사람의 굴무솥밥",
        "items": [
          "멥쌀 1봉 → 마른 쌀 200g, 불릴 물 넉넉히",
          "깐 굴 1봉 → 물기 뺀 굴 180g, 굴 익힐 물 350mL(이 중 국물 215mL를 밥물로 사용)",
          "무 1토막 → 껍질 손질 후 120g"
        ]
      },
      {
        "title": "쪽파 양념간장",
        "items": [
          "쪽파 1묶음 → 2줄기(약 10g), 양조간장 1병 → 1큰술(15mL)",
          "참기름 1병 → 1작은술, 볶은 참깨 1봉 → 1작은술, 마실 물 1큰술(15mL)"
        ]
      }
    ],
    "steps": [
      {
        "title": "쌀을 불리는 동안 무채 썰기",
        "description": "쌀을 씻어 찬물에 20분 불리고 체에 밭칩니다. 그사이 무는 4cm 길이, 3mm 굵기로 채 썹니다. 쪽파를 송송 썰어 간장·참기름·깨·물 1큰술을 섞어 두세요."
      },
      {
        "title": "굴을 익히고 맑은 국물 받기",
        "description": "찬물에 굴을 살살 헹구며 껍데기 조각을 골라냅니다. 바닥 두꺼운 냄비에 물 350mL를 끓이고 굴을 넣습니다. 다시 끓으면 가장 두꺼운 굴의 중심이 85°C 이상인 상태로 1분 이상 익힙니다. 깨끗한 국자로 굴을 접시에 건져 덮고, 국물은 고운 체에 걸러 215mL를 계량하세요. 부족한 양은 물로 채웁니다."
      },
      {
        "title": "굴 국물로 무밥 짓기",
        "description": "빈 냄비 바닥에 불린 쌀을 고르게 펴고 무채를 얹은 뒤 계량한 국물을 붓습니다. 뚜껑을 덮어 중불로 올리고 김이 오르며 끓기 시작하면 가장 약한 불로 줄여 12분 익힙니다."
      },
      {
        "title": "익힌 굴 얹어 뜸 들이기",
        "description": "뚜껑을 잠깐 열어 익힌 굴을 무채 위에 펼칩니다. 다시 덮어 약불로 1분 데운 다음 불을 끄고 10분 뜸을 들이세요. 이때 뚜껑을 닫아 두면 위쪽 쌀알까지 고루 익습니다."
      },
      {
        "title": "굴을 살려 담고 양념 곁들이기",
        "description": "큰 굴 몇 개를 먼저 덜어 둡니다. 주걱을 냄비 가장자리로 넣어 바닥의 밥과 무채를 가볍게 섞고 두 그릇에 나눕니다. 남겨 둔 굴을 얹고 양념간장은 맨밥을 한입 맛본 뒤 조금씩 더하세요."
      }
    ],
    "substitutions": [
      "냉장 굴 대신 냉동 굴을 쓸 때는 제품 안내에 따라 해동·가열하고, 해동해 쓸 제품은 냉장고에서 해동한 뒤 물기를 뺍니다. 굴의 중심 가열 기준은 같습니다.",
      "쪽파 대신 대파의 연한 초록 부분을 잘게 썰어 같은 양으로 쓰세요. 겨울무 대신 다른 계절에 유통되는 무도 같은 굵기로 채 썰면 됩니다."
    ],
    "tips": [
      "무에서도 물이 나오므로 굴을 익힌 국물은 꼭 계량하세요. 무른 밥을 피하려면 불린 쌀의 물기도 충분히 빼 주세요.",
      "생굴을 만진 손과 도구는 씻고, 익힌 굴을 옮길 때는 깨끗한 접시와 국자를 쓰세요. 솥의 잔열로 뜸 들이기 전에 굴을 충분히 익히는 것이 이 조리법의 순서입니다."
    ],
    "publishedAt": "2026-12-05",
    "relatedStorySlugs": [],
    "sources": tongyeongOysterRiceSources,
    "palette": {
      "from": "#f3e9d8",
      "mid": "#c6a488",
      "to": "#709495",
      "ink": "#30464a"
    }
  },
  {
    "slug": "oldenburg-inspired-gruenkohl",
    "title": "올덴부르크식 케일 조림과 훈제 소시지",
    "country": "germany",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "케일 한 냄비가 숨이 죽으면 양파와 훈제 소시지의 맛이 잎 사이로 배어듭니다. 귀리로 국물을 자작하게 잡고, 따끈한 감자를 한입씩 쪼개 조림을 얹어 먹습니다.",
    "culturalNote": "독일 북서부 올덴부르크에서 겨울 나들이 끝에 먹는 케일 요리에서 가져왔습니다. 현지의 곡물 소시지 핑켈과 거칠게 부순 귀리를 국내에서 구하기 쉬운 훈제 소시지와 납작귀리로 바꾼 2인용 조리법입니다.",
    "localTable": {
      "region": "독일 · 니더작센주 올덴부르크",
      "ingredient": "올덴부르크의 겨울 케일과 핑켈 · 국내 쌈케일",
      "season": "올덴부르크의 케일 식사철 11월 초~3월 말 · 국내 쌈케일은 연중 시설재배 사례가 있음",
      "note": "니더작센 관광청이 소개한 현지 농가는 품종을 달리해 10월부터 이듬해 4월까지 케일을 수확합니다. 한국농촌경제연구원은 국내 시설농가에서 케일을 포함한 쌈채소를 연중 재배하는 사례를 기록했습니다. 장을 볼 때는 줄기가 연한 쌈케일이나 곱슬케일을 고르세요."
    },
    "cookingTime": 40,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "OLDENBURG / GRÜNKOHL",
    "visualCaption": "짙은 케일과 훈제 소시지의 적갈색, 올덴부르크 겨울 식탁보를 떠올린 선",
    "keywords": [
      "올덴부르크",
      "그륀콜",
      "핑켈",
      "쌈케일",
      "훈제 소시지",
      "귀리"
    ],
    "ingredientGroups": [
      {
        "title": "케일 조림",
        "items": [
          "쌈케일 또는 곱슬케일 100g 포장 3봉 → 굵은 줄기를 떼고 잎 약 240g",
          "양파 1개 → 중간 크기 ½개(약 90g), 식용유 1병 → 2작은술(10mL)",
          "무가당 납작귀리(롤드 오트) 1봉 → 20g, 물 250mL",
          "완전히 익힌 훈제 소시지 1팩 → 2개(총 180~200g)"
        ]
      },
      {
        "title": "감자와 곁들임",
        "items": [
          "감자 중간 크기 2~3개 → 약 400g, 삶을 물 약 800mL",
          "디종 머스터드 또는 홀그레인 머스터드 1병 → 2작은술, 후추 1통 → 한 꼬집"
        ]
      }
    ],
    "steps": [
      {
        "title": "감자부터 불에 올리기",
        "description": "감자는 껍질을 벗겨 3~4cm로 자릅니다. 작은 냄비에 찬물과 함께 담아 끓이고 중불로 낮춰 12~15분 삶습니다. 젓가락이 가운데까지 쑥 들어가면 물을 버리고 뚜껑을 살짝 열어 김을 날립니다."
      },
      {
        "title": "케일 손질하고 양파 볶기",
        "description": "감자가 익는 동안 케일을 흐르는 물에 씻고 굵은 가운데 줄기는 떼어냅니다. 잎을 겹쳐 1cm 폭으로 썰고 양파는 잘게 다집니다. 넓은 냄비에 기름을 두르고 중약불에서 양파를 3~4분 볶아 부드럽게 만듭니다."
      },
      {
        "title": "케일을 뭉근하게 조리기",
        "description": "양파 위에 케일을 두세 번 나눠 넣습니다. 물 250mL 중 조금을 부어 잎이 가라앉으면 다음 잎과 나머지 물을 넣습니다. 뚜껑을 덮고 약불에서 12~15분 조립니다. 잎을 맛보고 질기면 물을 두어 숟갈 보태 더 익힙니다."
      },
      {
        "title": "귀리로 농도를 잡고 소시지 데우기",
        "description": "납작귀리와 머스터드 1작은술을 케일에 섞고 소시지 2개를 위에 얹습니다. 뚜껑을 덮어 약불에서 7~10분, 제품의 가열 안내에 맞춰 속까지 데웁니다. 중간에 바닥을 한 번 저어 주세요. 국물이 많으면 마지막에 뚜껑을 열고 숟가락으로 케일을 떴을 때 촉촉하게 뭉칠 정도로 졸입니다."
      },
      {
        "title": "감자를 갈라 조림 얹기",
        "description": "따뜻한 접시에 케일을 도톰하게 담고 그 위에 소시지를 놓습니다. 감자와 남은 머스터드를 옆에 담고 후추를 뿌립니다. 감자를 포크로 갈라 케일 한 숟갈과 소시지 한 점을 함께 먹습니다."
      }
    ],
    "substitutions": [
      "쌈케일과 곱슬케일은 같은 무게로 바꿔 쓸 수 있습니다. 두껍고 질긴 잎은 가늘게 썰어 먼저 익히세요.",
      "무가당 퀵오트를 쓰면 15g만 마지막 3분에 넣으세요. 얇은 귀리는 금세 퍼지므로 농도를 보고 물을 조금 더해도 좋습니다.",
      "훈제 소시지 대신 완전히 익힌 프랑크 소시지를 같은 무게로 써도 좋습니다. 이때는 훈연 향이 한결 옅습니다."
    ],
    "tips": [
      "소시지와 머스터드가 짭짤하니 접시에 담기 직전 케일을 먼저 맛보세요. 구수한 귀리와 케일 맛이 살아야 감자와도 잘 어울립니다.",
      "이 조리 시간은 완전히 익힌 소시지 기준입니다. 생소시지를 쓸 때는 따로 충분히 익혀 온도계로 돼지고기·소고기는 중심 71°C, 닭고기·칠면조는 74°C를 확인한 뒤 곁들입니다."
    ],
    "publishedAt": "2026-12-04",
    "relatedStorySlugs": [],
    "sources": oldenburgKaleSources,
    "palette": {
      "from": "#f1e5ca",
      "mid": "#d2a06f",
      "to": "#9a5545",
      "ink": "#343a2c"
    }
  },
  {
    "slug": "piemontese-inspired-bagna-cauda",
    "title": "피에몬테식 바냐 카우다와 겨울 채소",
    "country": "italy",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "따뜻한 마늘·앤초비 소스를 두 종지에 나눠 담습니다. 배추 속대는 아삭하게, 감자는 포슬하게 찍어 먹고 마지막 한 방울은 바게트로 훑어 먹는 저녁입니다.",
    "culturalNote": "피에몬테의 바냐 카우다에서 가져온 한 상입니다. 현지에서 즐기는 카르도 자리에 국내 가을배추를 놓고, 삶은 달걀과 빵을 곁들여 두 사람의 저녁으로 차립니다.",
    "localTable": {
      "region": "이탈리아 · 피에몬테주 니차 몬페라토와 아스티 일대",
      "ingredient": "니차 몬페라토의 카르도 · 국내 가을배추 속대",
      "season": "피에몬테 카르도 10월 초~2월 · 국내 가을배추 10월 중순~12월 하순 수확",
      "note": "피에몬테에서는 카르도의 줄기를 굽혀 흙으로 덮어 희고 연하게 키운 뒤 생으로 소스에 찍습니다. 국내에서는 가을배추 안쪽의 도톰한 흰 줄기를 씁니다. 다른 계절에도 그때 유통되는 배추나 양배추 속잎으로 만들 수 있습니다."
    },
    "cookingTime": 35,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "PIEMONTE / BAGNA CÀUDA",
    "visualCaption": "마늘의 상아빛과 올리브유의 금빛, 피에몬테 언덕에서 떠올린 곡선",
    "keywords": [
      "바냐 카우다",
      "피에몬테",
      "카르도",
      "앤초비",
      "배추 속대",
      "따뜻한 딥"
    ],
    "ingredientGroups": [
      {
        "title": "따뜻한 바냐 카우다 소스",
        "items": [
          "깐마늘 1봉 → 중간 크기 8쪽(약 35g)",
          "기름에 담근 앤초비 필레 1병 또는 1캔 → 기름을 뺀 살 25g",
          "올리브유 1병 → 4큰술(60mL), 마늘 삶을 물 약 150mL"
        ]
      },
      {
        "title": "찍어 먹을 채소와 곁들임",
        "items": [
          "알배추 1통 → 안쪽 흰 줄기가 붙은 잎 약 180g",
          "감자 2개 → 약 300g, 달걀 1팩 → 2개",
          "바게트 1개 → 약 150g, 감자와 달걀 삶을 물 약 1L"
        ]
      }
    ],
    "steps": [
      {
        "title": "감자와 달걀 삶기",
        "description": "씻어 껍질을 벗긴 감자를 3cm 크기로 자릅니다. 냄비에 감자와 껍데기가 온전한 달걀을 넣고 찬물을 잠길 만큼 붓습니다. 끓기 시작하면 불을 줄이고 10~12분 뒤 달걀을 건져 찬물에 식힙니다. 감자는 꼬치가 부드럽게 들어갈 때까지 익혀 물을 뺍니다."
      },
      {
        "title": "마늘을 숟가락으로 눌러 으깨기",
        "description": "감자가 익는 동안 마늘을 얇게 썹니다. 작은 냄비에 마늘과 물 150mL를 넣고 뚜껑을 덮어 약불에서 10~12분 익힙니다. 마늘이 부드러워지면 체에 밭치고 빈 냄비에 다시 담아 숟가락 등으로 으깹니다."
      },
      {
        "title": "약한 불에서 앤초비 풀기",
        "description": "불을 끈 냄비의 마늘에 잘게 썬 앤초비와 올리브유를 더합니다. 가장 약한 불에 올려 5~7분 저으며 필레를 눌러 풉니다. 마늘이 갈색으로 변하기 전에, 소스에 작은 마늘 알갱이만 남고 가장자리가 따뜻해지면 불에서 내립니다. 기름이 지글거리면 잠시 냄비를 들어 온도를 낮춥니다."
      },
      {
        "title": "한입씩 찍어 먹는 상 차리기",
        "description": "배추는 잎 사이까지 씻고 물기를 닦아 흰 줄기를 따라 5~6cm로 자릅니다. 달걀은 껍질을 벗겨 노른자까지 익었는지 확인하고 반으로 가릅니다. 배추·감자·달걀·빵을 접시에 놓고 따뜻한 소스는 각자 종지에 덜어 냅니다. 배추 줄기로 바닥의 마늘까지 살짝 떠 올려 보세요."
      }
    ],
    "substitutions": [
      "알배추 대신 양배추 속잎이나 셀러리 줄기를 같은 무게로 준비해도 아삭함이 살아납니다.",
      "바게트는 도톰하게 썬 통밀빵 150g으로 바꿔도 좋습니다. 앤초비는 염장 필레도 쓸 수 있습니다. 겉소금을 씻고 뼈를 제거한 살을 조금씩 넣어 간을 맞추세요."
    ],
    "tips": [
      "배추의 물기를 닦으면 줄기에 소스가 고루 묻습니다. 종지가 식기 쉬우니 미리 따뜻한 물로 데우고 물기를 닦아 두세요.",
      "마늘을 넣은 기름은 상온에 보관하지 마세요. 찍어 먹은 종지에 남은 소스는 버리고, 따로 덜어 둔 소스는 바로 냉장해 4일 안에 사용하세요."
    ],
    "publishedAt": "2026-12-03",
    "relatedStorySlugs": [],
    "sources": bagnaCaudaSources,
    "palette": {
      "from": "#f3e6ca",
      "mid": "#c8a269",
      "to": "#a15e47",
      "ink": "#552d3b"
    }
  },
  {
    "slug": "kyoto-inspired-yudofu",
    "title": "교토식 유도후와 겨울무 간장",
    "country": "japan",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "맑은 다시마물에서 따끈해진 두부를 한 점씩 건집니다. 겨울무를 갈아 넣은 새콤한 간장과 따뜻한 밥을 곁들이면 부드러운 두부의 콩 맛이 또렷해집니다.",
    "culturalNote": "교토의 겨울 요리 유도후를 국내 포장 두부로 만들고 제주 월동무를 간 양념과 밥을 곁들인 가정용 한 상입니다.",
    "localTable": {
      "region": "일본 · 교토",
      "ingredient": "교토 두부 · 국내 제주 월동무",
      "season": "교토의 겨울 음식 · 국내 월동무 12~3월 출하",
      "note": "교토에서 겨울은 따뜻한 유도후를 즐기는 계절입니다. 두부는 연중 만듭니다. 한국에서는 12월부터 이듬해 3월에 출하하는 제주 월동무를 양념에 쓰고, 다른 계절에는 그때 유통되는 무로 바꿀 수 있습니다."
    },
    "cookingTime": 30,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "KYOTO / YUDOFU",
    "visualCaption": "두부의 상아색과 간장의 호박색, 교토 목조 건물의 격자에서 떠올린 표지",
    "keywords": [
      "유도후",
      "교토",
      "다시마",
      "두부",
      "월동무"
    ],
    "ingredientGroups": [
      {
        "title": "2인분 장보기와 사용량",
        "items": [
          "찌개용 두부 2팩 → 총 500~600g, 다시마 1봉 → 마른 것 5g, 물 800mL",
          "무 작은 것 1개 → 100g, 쪽파 1묶음 → 2줄기(10g)",
          "양조간장 1병 → 2큰술, 식초 1병 → 1큰술, 따뜻한 다시마물 2큰술",
          "밥 2공기 → 360g 또는 즉석밥 2개"
        ]
      }
    ],
    "steps": [
      {
        "title": "다시마 향 우리기",
        "description": "작은 냄비에 물과 다시마를 넣고 10분 둡니다. 약불에 올려 가장자리에 잔기포가 맺히면 다시마를 건지고, 양념에 쓸 국물 2큰술을 덜어 둡니다."
      },
      {
        "title": "겨울무 갈아 찍는 간장 만들기",
        "description": "다시마가 우러나는 동안 무와 쪽파를 씻습니다. 무는 곱게 갈아 체에 잠깐 받치고 쪽파는 송송 썹니다. 두 종지에 간장·식초·덜어 둔 다시마물을 나누고 간 무와 쪽파를 얹습니다."
      },
      {
        "title": "두부를 흔들리지 않게 데우기",
        "description": "두부를 한 변 3cm 정도로 잘라 다시마물에 숟가락으로 넣습니다. 중약불로 데우다가 물이 잔잔하게 움직이면 약불로 줄여 5~7분 더 둡니다. 한 점을 갈라 속까지 뜨거워졌는지 확인합니다."
      },
      {
        "title": "한 점씩 건져 밥 곁에 담기",
        "description": "밥을 두 그릇에 담습니다. 구멍 난 국자나 큰 숟가락으로 두부를 건져 물기를 잠깐 뺍니다. 첫 점은 그대로 맛보고 다음 점부터 무 간장을 조금씩 얹어 먹습니다."
      }
    ],
    "substitutions": [
      "찌개용 두부 대신 단단한 부침용 두부를 써도 좋습니다. 같은 크기로 잘라 속까지 천천히 데우세요.",
      "쪽파는 대파의 연한 부분 10g으로, 식초는 레몬즙 같은 양으로 바꿀 수 있습니다."
    ],
    "tips": [
      "30분은 밥이 준비된 기준입니다. 두부를 넣은 뒤 국자로 휘젓지 않으면 모서리가 잘 남습니다.",
      "남은 두부와 밥은 빨리 소분해 냉장하고 다시 먹을 때 중심까지 74°C로 데우세요."
    ],
    "publishedAt": "2026-12-02",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "교토시 관광 안내 · 겨울의 유도후",
        "url": "https://kyoto.travel/en/food-and-drink/"
      },
      {
        "label": "일본정부관광국 · 교토의 두부와 사찰 음식",
        "url": "https://www.japan.travel/en/destinations/kansai/kyoto/"
      },
      {
        "label": "일본 농림수산성 · 교토 두부의 역사",
        "url": "https://www.maff.go.jp/j/keikaku/syokubunka/traditional-foods/menu/kyo_dohu.html"
      },
      {
        "label": "농촌진흥청 · 제주 월동무 출하 시기",
        "url": "https://www.nongsaro.go.kr/portal/ps/psb/psby/vodPlay.ps?mvpClipNo=6&mvpNo=254"
      },
      {
        "label": "FoodSafety.gov · 남은 음식 재가열 온도",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 세계 가정식에 대한 2026 전망",
        "url": "https://restaurant.org/research-and-media/research/research-reports/whats-hot-food-beverage-trends"
      }
    ],
    "palette": {
      "from": "#faf0d5",
      "mid": "#d9bd91",
      "to": "#a67853",
      "ink": "#362c27"
    }
  },
  {
    "slug": "lyon-inspired-winter-spinach-salad",
    "title": "겨울 시금치로 만든 리옹식 달걀 샐러드",
    "country": "france",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "베이컨을 구운 팬에 머스터드와 식초를 풀어 따뜻할 때 시금치에 끼얹습니다. 달걀과 바삭한 바게트 조각을 넉넉히 담아 두 사람의 저녁으로 차립니다.",
    "culturalNote": "리옹의 작은 전통 식당인 부숑에서 전채로 내는 샐러드를 겨울 시금치와 완숙 달걀로 응용했습니다.",
    "localTable": {
      "region": "프랑스 · 리옹",
      "ingredient": "리옹식 라르동과 프리제 · 국내 겨울 시금치",
      "season": "현지 여름 샐러드 · 국내 겨울 시금치",
      "note": "리옹 관광청은 프리제를 쓰는 현지 샐러드를 여름 메뉴로 소개합니다. 이 접시는 국내 남해의 겨울 재배 시금치를 활용한 12월 응용입니다. 다른 산지와 작형의 시금치도 사용할 수 있습니다."
    },
    "cookingTime": 25,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "LYON / SALADE LYONNAISE",
    "visualCaption": "달걀노른자와 구운 빵의 색, 리옹 식당의 식탁보를 떠올리는 격자",
    "keywords": [
      "리옹",
      "부숑",
      "시금치",
      "달걀",
      "크루통"
    ],
    "ingredientGroups": [
      {
        "title": "2인분 장보기와 사용량",
        "items": [
          "시금치 1단 → 뿌리를 손질한 잎과 연한 줄기 160g",
          "달걀 1팩 → 4개, 베이컨 1팩 → 100g",
          "작은 바게트 1개 → 180g",
          "올리브유 1병 → 2작은술, 사과식초 1병 → 1큰술",
          "디종 머스터드 1병 → 2작은술, 물 1큰술, 후추 두 꼬집"
        ]
      }
    ],
    "steps": [
      {
        "title": "달걀 삶고 시금치 손질하기",
        "description": "달걀을 냄비에 한 겹 놓고 잠기도록 찬물을 붓습니다. 끓으면 약하게 끓는 상태로 10~12분 익혀 찬물에 식힙니다. 시금치는 뿌리 쪽 흙을 흐르는 물로 깨끗이 씻고 물기를 털어 한입 크기로 나눕니다."
      },
      {
        "title": "크루통과 베이컨 따로 굽기",
        "description": "바게트를 2cm 크기로 찢어 올리브유에 버무립니다. 팬에 중약불로 4~5분 뒤집어 가며 구워 접시에 덜어 둡니다. 같은 팬에 1cm 폭으로 썬 베이컨을 넣고 제품의 가열 지시에 따라 충분히 익혀 가장자리가 바삭해지면 건집니다."
      },
      {
        "title": "따뜻한 드레싱으로 잎 버무리기",
        "description": "팬에 베이컨 기름을 1큰술 정도 남기고 불을 끕니다. 지글거림이 잦아들면 식초·물·머스터드를 넣고 주걱으로 갈색으로 눌어붙은 부분을 풀어 줍니다. 큰 볼의 시금치에 먼저 절반을 넣어 고루 섞고 나머지는 맛을 보며 더합니다."
      },
      {
        "title": "달걀과 구운 빵 얹기",
        "description": "껍질을 벗긴 달걀 하나를 잘라 흰자와 노른자가 단단히 익었는지 확인합니다. 덜 익었으면 더 익힙니다. 시금치를 나눠 담고 달걀을 반으로 갈라 얹습니다. 베이컨과 크루통을 흩뿌리고 후추로 마무리합니다."
      }
    ],
    "substitutions": [
      "바게트는 통밀 식빵 180g으로 바꿔도 좋습니다. 수분이 많은 빵은 팬에서 조금 더 말리듯 굽습니다.",
      "시금치 대신 현지식 프리제나 로메인을 써도 좋습니다. 디종 머스터드 대신 홀그레인 머스터드를 같은 양 사용하면 겨자씨가 씹힙니다."
    ],
    "tips": [
      "잎의 물기를 충분히 털면 드레싱이 묽어지지 않습니다. 크루통은 먹기 직전에 얹어야 바삭합니다.",
      "현지에서는 수란을 즐겨 올립니다. 이 레시피는 흰자와 노른자가 모두 굳은 달걀을 씁니다."
    ],
    "publishedAt": "2026-12-01",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "리옹 관광청 · 부숑의 리옹식 샐러드",
        "url": "https://pro.lyon-france.com/content/download/49408/1075072?version=1#page=13"
      },
      {
        "label": "남해군의회 · 남해 시금치의 겨울 재배",
        "url": "https://council.namhae.go.kr/CLRecords/Retrieval2/index.php?daesu=7&hfile=7E0110197041.html"
      },
      {
        "label": "FoodSafety.gov · 달걀 익힘 기준",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 2026 지역 식재료와 가정식 전망",
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"
      }
    ],
    "palette": {
      "from": "#ffebbc",
      "mid": "#d6aa76",
      "to": "#a86650",
      "ink": "#38271e"
    }
  },
  {
    "slug": "chiang-mai-inspired-chicken-khao-soi",
    "title": "치앙마이풍 닭고기 카오소이와 가을무 초절임",
    "country": "thailand",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "코코넛밀크에 닭다리살을 끓여 부드러운 면 위에 붓고, 노릇하게 구운 면을 마지막에 얹습니다. 얇게 절인 가을무가 진한 국물 사이사이에 아삭하게 씹힙니다.",
    "culturalNote": "치앙마이 카오소이의 두 가지 면 식감을 작은 팬으로 살린 가정용 응용입니다. 현지에서 곁들이는 절인 갓은 국내 가을무 초절임으로 바꿨습니다.",
    "localTable": {
      "region": "태국 북부 · 치앙마이",
      "ingredient": "카오소이의 바삭한 면과 절인 갓 · 국내 가을무",
      "season": "한국 가을무 수확기 11월",
      "note": "치앙마이에서는 절인 갓과 라임을 곁들입니다. 여기서 11월은 국내 가을무의 수확기를 가리킵니다. 국내에서는 다른 작형의 무와 저장무도 유통됩니다."
    },
    "cookingTime": 35,
    "servings": 2,
    "difficulty": "보통",
    "visualLabel": "CHIANG MAI / KHAO SOI",
    "visualCaption": "커리의 호박빛과 치앙마이 산자락에서 떠올린 등고선",
    "keywords": [
      "치앙마이",
      "태국",
      "코코넛",
      "달걀면",
      "가을무"
    ],
    "ingredientGroups": [
      {
        "title": "2인분 장보기와 사용량",
        "items": [
          "뼈 없는 닭다리살 1팩 → 260g, 건조 달걀면 1봉 → 160g",
          "무 작은 것 1개 → 90g, 양파 1개 → 40g, 라임 1개 → ½개",
          "무가당 코코넛밀크 1캔 → 300mL, 물 300mL",
          "레드커리 페이스트 1팩 → 20g, 강황가루 1병 → ¼작은술, 피시소스 1병 → 1작은술 이내",
          "식초 1병 → 1큰술, 설탕 1봉 → 1작은술, 소금 한 꼬집, 식용유 1병 → 2작은술"
        ]
      }
    ],
    "steps": [
      {
        "title": "무를 얇게 절이기",
        "description": "씻은 무를 얇은 반달로 썰어 식초·설탕·소금에 버무립니다. 면을 준비하는 동안 15분 이상 두고 중간에 한 번 뒤집습니다. 양파는 얇게 썰고 라임은 두 조각으로 나눕니다."
      },
      {
        "title": "코코넛 국물에 닭 익히기",
        "description": "닭은 별도 도마에서 2~3cm로 썹니다. 냄비에 기름 1작은술과 페이스트·강황을 넣고 약불에서 30초 볶습니다. 코코넛밀크와 물을 붓고 끓으면 닭을 넣어 중약불로 10~15분 익힙니다. 가장 두꺼운 조각의 중심이 74°C 이상인지 확인하고 피시소스로 간합니다."
      },
      {
        "title": "삶은 면 한 줌을 바삭하게 굽기",
        "description": "국물이 끓는 동안 다른 냄비에서 면을 포장 지시에 맞춰 삶아 물기를 뺍니다. 삶은 면 ¼을 덜어 키친타월로 물기를 눌러 닦고, 남은 기름을 두른 팬에 얇은 둥지 두 개로 펼칩니다. 중불에서 앞뒤로 2~3분씩 노릇하게 구워 건집니다."
      },
      {
        "title": "국물을 붓고 면 둥지 얹기",
        "description": "남은 부드러운 면을 두 그릇에 나눠 담고 뜨거운 국물과 닭을 얹습니다. 무와 양파를 곁에 두고 바삭한 면을 맨 위에 올립니다. 라임즙은 먹기 직전 취향껏 짭니다."
      }
    ],
    "substitutions": [
      "달걀면을 구하기 어려우면 얇은 건조 밀국수 160g으로 응용하세요. 굽기 전 물기를 충분히 제거합니다.",
      "라임은 레몬으로, 피시소스는 간장으로 대체할 수 있습니다. 페이스트의 염도가 달라 마지막 간은 조금씩 보세요."
    ],
    "tips": [
      "35분은 두 화구를 함께 쓰는 기준입니다. 무를 먼저 절이고 생닭을 다룬 도마와 칼은 세척하세요.",
      "바삭한 면은 먹기 직전에 올려야 국물을 머금기 전의 식감을 즐길 수 있습니다."
    ],
    "publishedAt": "2026-11-30",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "치앙마이대학교 · 현지 카오소이와 곁들임",
        "url": "https://www.law.cmu.ac.th/lasc/conference/life-in-chiang-mai-2/"
      },
      {
        "label": "치앙마이대학교 학술대회 · 도시 식문화와 카오소이",
        "url": "https://www.soc.cmu.ac.th/images/lanna_and_beyond/2025-Lan-Na-and-Beyond-Proceedings.pdf"
      },
      {
        "label": "농촌진흥청 · 가을무의 수확기와 작형",
        "url": "https://nongsaro.go.kr/mfood/kfi/foodMonth/view?cntntsNo=207815&dtlCode=2&menuId=PS03924&month=11&tabCode=1"
      },
      {
        "label": "FoodSafety.gov · 닭고기의 안전한 중심 온도",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 2026년 면 요리 전망",
        "url": "https://www.restaurant.org/research-and-media/research/research-reports/whats-hot-food-beverage-trends"
      }
    ],
    "palette": {
      "from": "#ffe8af",
      "mid": "#e5a14e",
      "to": "#ae603a",
      "ink": "#38251b"
    }
  },
  {
    "slug": "valais-inspired-potato-raclette",
    "title": "발레주식 가을감자 라클렛",
    "country": "switzerland",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "김이 오르는 감자를 갈라 작은 팬에서 막 녹인 치즈를 한 겹 덮습니다. 포슬한 감자와 짭짤한 치즈 사이에 아삭한 오이피클을 한 입씩 곁들입니다.",
    "culturalNote": "발레주의 라클렛 식탁을 작은 프라이팬으로 옮긴 2인용 가정식입니다.",
    "localTable": {
      "region": "스위스 · 발레주",
      "ingredient": "발레주의 라클렛 치즈 · 국내 가을감자",
      "season": "현지 라클렛은 연중 · 국내 가을감자는 11월 수확",
      "note": "발레주에서는 숙성 치즈로 라클렛을 사계절 즐깁니다. 국내에서는 제주와 남부 해안의 가을감자를 11월에 수확합니다. 다른 작형과 저장 감자도 있어 연중 만들 수 있습니다."
    },
    "cookingTime": 35,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "VALAIS / RACLETTE",
    "visualCaption": "치즈의 황금빛과 알프스 능선에서 영감 받은 등고선",
    "keywords": [
      "스위스",
      "발레주",
      "감자",
      "라클렛",
      "치즈"
    ],
    "ingredientGroups": [
      {
        "title": "2인분 장보기와 사용량",
        "items": [
          "감자 1봉 → 600g, 지름 4cm 안팎으로 맞추기",
          "라클렛 치즈 또는 어린 고다 치즈 1팩 → 180g, 얇게 썰기",
          "오이피클 1병 → 물기를 뺀 피클 80g",
          "통후추 1통 → 두 꼬집, 삶는 물 약 1L"
        ]
      }
    ],
    "steps": [
      {
        "title": "감자를 같은 크기로 삶기",
        "description": "감자를 깨끗이 문질러 씻고 큰 것은 반으로 자릅니다. 냄비에 담고 찬물을 잠길 만큼 부어 끓입니다. 끓기 시작하면 중불에서 15~20분, 꼬치가 가운데까지 가볍게 들어갈 때까지 삶습니다."
      },
      {
        "title": "감자는 따뜻하게, 피클은 차게 준비하기",
        "description": "감자를 건져 물기를 날리고 뚜껑을 덮어 둡니다. 피클은 물기를 빼서 먹기 좋게 썹니다. 감자 몇 조각을 접시에 담고 포크로 살짝 벌려 치즈가 머물 자리를 만듭니다."
      },
      {
        "title": "작은 팬에서 치즈 한 겹 녹이기",
        "description": "작은 논스틱 팬에 치즈 45g을 한 겹 깔고 약불에 올립니다. 1~2분 뒤 가운데까지 부드러워져 표면이 반짝이면 불에서 내립니다. 기름이 분리될 때까지 기다리지 마세요."
      },
      {
        "title": "감자 위로 밀어 바로 먹기",
        "description": "팬을 감자 가까이 기울이고 실리콘 주걱으로 치즈를 밀어 단면을 덮습니다. 후추와 피클을 곁들입니다. 남은 감자를 따뜻하게 두고 치즈를 세 번 더 녹여 둘이 번갈아 먹습니다."
      }
    ],
    "substitutions": [
      "라클렛 치즈가 없으면 어린 고다 슬라이스 180g으로 만드세요. 순한 우유 맛이 더해지는 가정용 대체입니다.",
      "작은 코르니숑은 보통 오이피클로 바꿔도 좋습니다. 큰 피클은 얇게 썰어 곁들입니다."
    ],
    "tips": [
      "치즈와 피클에 간이 있어 감자는 맹물에 삶아도 좋습니다.",
      "남은 음식은 얕은 용기에 나눠 2시간 안에 냉장하고 다시 데울 때 중심이 74°C에 이르도록 합니다."
    ],
    "publishedAt": "2026-11-29",
    "relatedStorySlugs": [
      "swiss-fondue-shared-table"
    ],
    "sources": [
      {
        "label": "발레주 관광청 · 라클렛의 역사와 식탁",
        "url": "https://discover.valais.ch/hubfs/Brochures/Brochure%20Restaurants%20Saveurs%20du%20Valais%20EN.pdf?hsLang=en"
      },
      {
        "label": "농촌진흥청 농사로 · 국내 감자의 작형별 수확기",
        "url": "https://www.nongsaro.go.kr/portal/ps/psb/psbl/workScheduleDtl.ps?cntntsNo=30699&menuId=PS00087&sKidofcomdtySeCode=210005&totalSearchYn=Y"
      },
      {
        "label": "FoodSafety.gov · 남은 음식의 냉장과 재가열",
        "url": "https://www.foodsafety.gov/food-poisoning/bacteria-and-viruses"
      },
      {
        "label": "미국 외식업협회 · 2026년 세계 가정식 전망",
        "url": "https://www.restaurant.org/research-and-media/research/research-reports/whats-hot-food-beverage-trends"
      }
    ],
    "palette": {
      "from": "#fff0bd",
      "mid": "#e3ba71",
      "to": "#ac703e",
      "ink": "#38281f"
    }
  },
  {
    "slug": "new-orleans-red-beans-and-rice",
    "title": "뉴올리언스식 붉은콩 스튜와 햅쌀밥",
    "country": "usa",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "소시지의 노릇한 단면에 양파와 피망의 단맛을 더합니다. 붉은콩 몇 숟갈을 냄비 벽에 눌러 으깨면 밥알 사이로 스미는 걸쭉한 국물이 생깁니다.",
    "culturalNote": "뉴올리언스의 월요일 콩 요리를 통조림 강낭콩과 국내 쌀밥으로 30분에 차리는 가정용 응용입니다.",
    "localTable": {
      "region": "미국 · 루이지애나주 뉴올리언스",
      "ingredient": "루이지애나의 쌀 · 붉은 강낭콩",
      "season": "현지 첫 벼 수확 7~8월 · 국내 가을 햅쌀",
      "note": "루이지애나 남서부의 첫 벼 수확은 보통 7~8월입니다. 한국에서는 가을에 거둔 쌀을 쓰고, 다른 계절에는 저장 쌀이나 즉석밥으로 같은 한 끼를 차릴 수 있습니다."
    },
    "cookingTime": 30,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "NEW ORLEANS / RED BEANS AND RICE",
    "visualCaption": "붉은콩과 쌀밥의 색, 미시시피강에서 따온 물결",
    "keywords": [
      "루이지애나",
      "뉴올리언스",
      "크리올",
      "강낭콩",
      "햅쌀"
    ],
    "ingredientGroups": [
      {
        "title": "2인분 장보기와 사용량",
        "items": [
          "완숙 붉은 강낭콩 통조림 1캔(약 400g) → 물기를 뺀 콩 240g",
          "완전히 익힌 훈제 소시지 1팩 → 120g, 따뜻한 밥 2공기 → 360g",
          "양파 1개 → 80g, 청피망 1개 → 60g, 셀러리 1봉 → 줄기 40g",
          "마늘 1통 → 2쪽, 식용유 1병 → 1작은술, 물 250mL",
          "말린 타임 1병 → ¼작은술, 후추 1병 → 한 꼬집"
        ]
      }
    ],
    "steps": [
      {
        "title": "콩을 헹구고 향채 썰기",
        "description": "완숙 강낭콩을 체에 담아 헹굽니다. 씻은 양파·피망·셀러리를 1cm로 썰고 마늘은 다집니다. 소시지는 5mm 두께로 동그랗게 썹니다."
      },
      {
        "title": "소시지를 굽고 채소 볶기",
        "description": "깊은 팬에 기름을 두르고 중불에서 소시지를 3분 굽습니다. 양파·피망·셀러리를 보태 5분간 저어 양파가 투명해지면 마늘과 타임을 넣고 30초 더 볶습니다."
      },
      {
        "title": "콩을 눌러 국물 농도 잡기",
        "description": "콩과 물을 붓고 끓으면 중약불로 낮춰 뚜껑을 열고 10분 끓입니다. 콩의 ⅓을 냄비 벽에 눌러 으깬 뒤 바닥을 저으며 3분 더 끓입니다. 너무 되직하면 물을 한 숟갈씩 더합니다."
      },
      {
        "title": "밥 둘레에 스튜 담기",
        "description": "후추로 마무리하고 맛을 봅니다. 따뜻한 밥을 두 그릇 가운데에 담고 가장자리로 스튜를 부어 콩과 밥을 한 숟갈에 뜹니다."
      }
    ],
    "substitutions": [
      "청피망 대신 빨간 파프리카 60g을 쓰면 단맛이 조금 더 납니다.",
      "햅쌀밥 대신 즉석밥도 좋습니다. 이 조리 시간은 완숙 통조림콩 기준이므로 마른 강낭콩은 바로 넣지 마세요."
    ],
    "tips": [
      "밥 짓는 시간은 별도입니다. 소시지 간이 제품마다 달라 마지막에 맛을 보세요.",
      "남은 밥과 스튜는 얕은 용기에 나누어 2시간 안에 냉장하고, 다시 먹을 때 중심까지 74°C로 데웁니다."
    ],
    "publishedAt": "2026-11-28",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "뉴올리언스 관광청 · 레드 빈스 앤 라이스",
        "url": "https://www.neworleans.com/restaurants/traditional-new-orleans-foods/red-beans-and-rice/"
      },
      {
        "label": "루이지애나주립대 농업센터 · 남서부 벼 수확기",
        "url": "https://www.lsuagcenter.com/nr/rdonlyres/4f633421-ec5c-4bf6-b3d6-5889bd117f83/44934/ricecrawfishrotationstaffreport200804.pdf"
      },
      {
        "label": "FoodSafety.gov · 남은 음식 보관과 재가열",
        "url": "https://www.foodsafety.gov/print/pdf/node/23?id="
      },
      {
        "label": "미국 외식업협회 · 2026년 가정식과 가치 소비 전망",
        "url": "https://www.restaurant.org/research-and-media/research/research-reports/whats-hot-food-beverage-trends"
      }
    ],
    "palette": {
      "from": "#f5dac0",
      "mid": "#c88061",
      "to": "#803c43",
      "ink": "#362024"
    }
  },
  {
    "slug": "nagoya-inspired-miso-katsu",
    "title": "나고야풍 미소카츠와 가을 양배추",
    "country": "japan",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "돼지 등심을 빵가루에 묻혀 노릇하게 튀기고 짙은 미소 소스를 반쪽에만 끼얹습니다. 밥과 가을 양배추채를 곁들여 바삭한 쪽과 소스가 밴 쪽을 번갈아 맛봅니다.",
    "culturalNote": "아이치현 나고야의 미소카츠를 시판 적미소와 작은 팬으로 만드는 가정용 배합입니다.",
    "localTable": {
      "region": "일본 · 아이치현 나고야",
      "ingredient": "아이치의 콩미소 · 국내 가을 양배추",
      "season": "현지 숙성 미소는 연중 사용 · 국내 가을 양배추 10~11월 수확",
      "note": "아이치의 콩미소는 숙성해서 연중 쓰는 양념입니다. 국내 가을재배 양배추는 10~11월에 수확하며 다른 작형도 있어 계절을 달리해 유통됩니다."
    },
    "cookingTime": 35,
    "servings": 2,
    "difficulty": "보통",
    "visualLabel": "NAGOYA / MISO KATSU",
    "visualCaption": "빵가루의 금빛과 미소의 밤색, 나고야 식당의 격자를 떠올리는 표지",
    "keywords": [
      "일본",
      "아이치",
      "나고야",
      "미소카츠",
      "돈카츠",
      "양배추"
    ],
    "ingredientGroups": [
      {
        "title": "2인분 장보기와 사용량",
        "items": [
          "돼지 통등심 1팩 → 연육하거나 성형하지 않은 1.5cm 두께 2장(총 300g)",
          "양배추 ¼통 → 160g, 밥 2공기 → 총 360g",
          "중력분 1봉 → 25g, 달걀 1팩 → 1개, 빵가루 1봉 → 50g",
          "적미소 1팩 → 25g, 설탕 1봉 → 8g, 물 45mL",
          "식용유 1병 → 20cm 팬 바닥에 약 5mm(약 120~150mL)",
          "소금 1g, 후추 한 꼬집, 식품용 온도계"
        ]
      }
    ],
    "steps": [
      {
        "title": "양배추채와 미소 소스 준비",
        "description": "양배추를 씻어 가늘게 채 썰고 물기를 털어 접시에 나눕니다. 팬에 미소와 설탕, 물을 풀어 약불에서 저으며 2분 끓입니다. 숟가락을 얇게 덮을 때 그릇에 덜고 팬을 씻어 물기를 완전히 닦습니다."
      },
      {
        "title": "등심에 빵가루 옷 입히기",
        "description": "등심 표면의 물기를 닦고 소금·후추를 뿌립니다. 밀가루를 얇게 묻혀 턴 뒤 풀어 놓은 달걀과 빵가루를 차례로 입힙니다. 손으로 가볍게 눌러 붙이고, 생고기와 닿은 가루·달걀은 버립니다."
      },
      {
        "title": "한 장씩 얕게 튀기기",
        "description": "팬에 기름을 붓고 약 170°C로 데웁니다. 등심 한 장을 몸에서 먼 방향으로 넣어 중불에서 2~3분씩 양면을 굽듯 튀깁니다. 깨끗한 온도계를 옆면으로 넣어 가장 두꺼운 중심이 63°C 이상인지 확인하고 부족하면 더 익힙니다. 두 번째 장도 같은 방법으로 튀깁니다."
      },
      {
        "title": "석쇠에서 쉬게 한 뒤 담기",
        "description": "각 등심을 깨끗한 석쇠에 올려 최소 3분 둔 뒤 2cm 폭으로 썹니다. 양배추채 옆에 놓고 고기 절반에 미소 소스를 끼얹습니다. 나머지 소스는 따로 내고 따뜻한 밥을 곁들입니다."
      }
    ],
    "substitutions": [
      "핫초미소가 있으면 적미소 대신 같은 양을 사용하고 물을 조금씩 더해 농도와 짠맛을 맞춥니다.",
      "빵가루가 없으면 마른 식빵을 굵게 갈아 사용합니다."
    ],
    "tips": [
      "온도와 휴지 기준은 연육하거나 재성형하지 않은 돼지 통등심 기준입니다.",
      "양배추와 소스를 먼저 준비하고 생고기를 만진 손·집게·도마를 씻습니다. 튀김용 기름에 물이 들어가지 않도록 합니다."
    ],
    "publishedAt": "2026-11-27",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "나고야 관광 안내 · 1947년에 문을 연 야바톤과 콩미소",
        "url": "https://www.nagoya-info.jp/en/gourmet/detail/24/"
      },
      {
        "label": "일본 농림수산성 · 아이치의 지역 요리와 핫초미소",
        "url": "https://www.maff.go.jp/e/policies/market/k_ryouri/areastory/1168/index.html"
      },
      {
        "label": "농촌진흥청 · 가을재배 양배추 수확기",
        "url": "https://www.nongsaro.go.kr/portal/ps/psz/psza/contentSub.ps?cntntsNo=270257&menuId=PS00077"
      },
      {
        "label": "미국 식품안전정보 · 돼지고기 통살의 중심온도와 휴지",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 2026 세계 가정식 전망",
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"
      }
    ],
    "palette": {
      "from": "#f6e5c8",
      "mid": "#d6a15f",
      "to": "#965d46",
      "ink": "#422b22"
    }
  },
  {
    "slug": "hamburg-inspired-beet-labskaus",
    "title": "함부르크풍 비트 감자 랍스카우스",
    "country": "germany",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "잘게 썬 비트를 감자와 따로 삶아 으깨면 감자가 짙은 분홍빛으로 물듭니다. 볶은 고기와 양파를 섞고 달걀프라이와 오이피클을 곁들입니다.",
    "culturalNote": "함부르크에서는 으깬 감자와 고기에 비트를 섞고 달걀프라이, 오이피클, 돌돌 만 절임 청어를 곁들입니다. 집에서 만들기 쉽도록 이번에는 볶은 소고기 다짐육을 사용하고 곁들임은 달걀과 피클로 꾸렸습니다.",
    "localTable": {
      "region": "독일 · 함부르크 항구",
      "ingredient": "함부르크식 감자·비트 요리와 국내 가을감자",
      "season": "독일 늦가을 비트와 겨울 저장품 · 국내 서리 뒤 가을감자 수확",
      "note": "독일산 비트는 12월부터 주로 저장품으로 유통됩니다. 국내 가을감자는 8월에 심어 서리가 내린 뒤 거둡니다. 한국에서 장을 볼 때는 저장 감자와 포장 삶은 비트도 쓸 수 있습니다."
    },
    "cookingTime": 40,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "HAMBURG / LABSKAUS",
    "visualCaption": "비트의 자줏빛과 노른자의 금빛, 함부르크 항구를 떠올리는 물결",
    "keywords": [
      "독일",
      "함부르크",
      "랍스카우스",
      "비트",
      "감자"
    ],
    "ingredientGroups": [
      {
        "title": "두 사람 장보기와 사용량",
        "items": [
          "감자 1봉 → 껍질 벗긴 것 400g",
          "비트 1개 → 껍질 벗긴 것 150g",
          "소고기 다짐육 1팩 → 180g",
          "양파 1개 → 80g, 달걀 1팩 → 2개",
          "오이피클 1병 → 피클 60g과 절임 국물 10mL",
          "식용유 1병 → 10mL, 버터 1팩 → 10g",
          "소금 1g, 후추 한 꼬집, 감자 삶은 물 40mL"
        ]
      }
    ],
    "steps": [
      {
        "title": "비트와 감자 삶기",
        "description": "비트는 1cm, 감자는 2cm 크기로 잘라 각각 작은 냄비에 넣습니다. 물을 잠길 만큼 붓고 끓기 시작하면 중불에서 비트는 15~20분, 감자는 12~15분 삶습니다. 둘 다 포크가 쉽게 들어갈 때 건지고 감자 삶은 물은 조금 남깁니다."
      },
      {
        "title": "양파와 소고기 볶기",
        "description": "채소가 익는 동안 양파를 다져 기름 5mL에 3분 볶습니다. 다짐육을 넣고 덩어리를 풀어 볶습니다. 고기를 한데 모아 중심이 71.1°C 이상인지 확인합니다. 생고기를 만진 도구는 씻습니다."
      },
      {
        "title": "비트 물들이기",
        "description": "물기를 뺀 감자는 버터와 으깹니다. 삶은 비트를 포크로 굵게 으깨 넣고 볶은 고기와 양파를 섞습니다. 약불에서 1~2분 저으며 감자 삶은 물을 조금씩 넣어 숟가락으로 뜰 만큼 농도를 맞춥니다. 피클 국물과 후추로 맛을 내고 소금은 마지막에 조절합니다."
      },
      {
        "title": "달걀과 피클 올리기",
        "description": "깨끗한 팬에 남은 기름 5mL를 두르고 달걀을 부칩니다. 뚜껑을 덮고 약불에서 흰자와 노른자가 모두 굳을 때까지 익힙니다. 랍스카우스를 두 접시에 나누고 달걀 한 개씩과 얇게 썬 피클을 곁들입니다."
      }
    ],
    "substitutions": [
      "생비트 대신 무가당 삶은 비트 150g을 잘게 썰어 따뜻하게 데운 뒤 으깨면 냄비 하나를 줄일 수 있습니다.",
      "익힌 콘비프 통조림 180g으로 다짐육을 대신하면 양파를 먼저 볶고 고기를 부숴 넣어 포장 지침대로 데웁니다. 소금은 맛을 본 뒤 조절합니다."
    ],
    "tips": [
      "감자를 믹서에 갈면 끈적해집니다. 물기를 뺀 뒤 따뜻할 때 포크로 으깨면 포슬한 결이 남습니다.",
      "피클은 일부만 섞고 나머지는 곁에 두면 뜨거운 감자와 차가운 피클을 함께 맛볼 수 있습니다."
    ],
    "publishedAt": "2026-11-26",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "함부르크시 · 선원 음식 랍스카우스",
        "url": "https://www.hamburg.com/visitors/dine-and-drink/labskaus-1022236"
      },
      {
        "label": "독일 연방영양센터 · 비트의 저장 유통",
        "url": "https://www.bzfe.de/presse/pressemeldungen-archiv/rote-bete-eine-knolle-mit-charakter"
      },
      {
        "label": "농촌진흥청 · 국내 가을감자 수확",
        "url": "https://www.rda.go.kr/board/board.do?dataNo=100000812397&mode=updateCnt&prgId=day_farmprmninfoEntry"
      },
      {
        "label": "미국 식품안전정보 · 다짐육과 달걀 익힘",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 세계 가정식 전망",
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"
      }
    ],
    "palette": {
      "from": "#f8e1d7",
      "mid": "#d99796",
      "to": "#ab6071",
      "ink": "#4a2634"
    }
  },
  {
    "slug": "yau-ma-tei-inspired-claypot-rice",
    "title": "야우마테이풍 소시지 누룽지밥 뽀짜이판",
    "country": "hong-kong",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "생강과 소시지를 얹어 지은 밥 아래에 얇은 누룽지를 만듭니다. 촉촉한 윗밥에 간장을 두르고, 바닥에 붙은 밥은 마지막에 숟가락으로 긁어 먹습니다.",
    "culturalNote": "홍콩의 토기 솥밥에서 착안해 두꺼운 금속 냄비와 시판 가열 소시지로 만드는 가정용 배합입니다. 국내 시금치는 따로 데쳐 밥을 지을 때 물이 늘어나는 것을 막습니다.",
    "localTable": {
      "region": "홍콩 · 구룡 야우마테이 템플 스트리트",
      "ingredient": "광둥식 보존육에서 착안한 돼지고기 소시지 · 국내 시금치",
      "season": "홍콩의 서늘한 계절 솥밥 · 국내 가을·겨울 노지 시금치",
      "note": "홍콩에서는 날이 서늘해지면 광둥식 보존육을 얹은 솥밥을 즐깁니다. 국내에서는 가을·겨울 노지 시금치를 곁들일 수 있고, 시설 재배품도 유통됩니다."
    },
    "cookingTime": 55,
    "servings": 2,
    "difficulty": "보통",
    "visualLabel": "YAU MA TEI / CLAYPOT RICE",
    "visualCaption": "솥 가장자리의 호박빛 누룽지와 템플 스트리트의 벽돌빛 격자",
    "keywords": [
      "홍콩",
      "구룡",
      "야우마테이",
      "뽀짜이판",
      "솥밥",
      "누룽지"
    ],
    "ingredientGroups": [
      {
        "title": "2인분 장보기와 사용량",
        "items": [
          "멥쌀 1봉 → 마른 쌀 180g, 불리는 물 별도, 밥물 220mL",
          "가열 완료 돼지고기 소시지 1팩 → 140g",
          "시금치 1단 → 120g, 데칠 물 1L",
          "생강 1톨 → 6g, 대파 1대 → 15g",
          "식용유 1병 → 10mL",
          "양조간장 1병 → 12mL, 설탕 1봉 → 3g, 양념용 물 15mL"
        ]
      }
    ],
    "steps": [
      {
        "title": "쌀 불리고 재료 썰기",
        "description": "쌀을 씻어 물에 20분 불린 뒤 체에 밭칩니다. 소시지는 5mm 두께로 어슷하게 썰고 생강은 가늘게 채 썹니다. 대파는 송송 썹니다."
      },
      {
        "title": "시금치와 간장 준비",
        "description": "시금치를 씻어 끓는 물에 30~60초 데친 뒤 찬물에 헹궈 물기를 짜고 반으로 자릅니다. 작은 팬에 간장, 설탕, 양념용 물, 생강 절반을 넣고 한소끔 끓여 둡니다."
      },
      {
        "title": "밥 위에 소시지 얹기",
        "description": "뚜껑이 잘 맞는 두꺼운 금속 냄비 바닥에 기름 5mL를 바릅니다. 쌀과 밥물 220mL를 넣고 중불로 끓입니다. 물이 끓으면 약불로 줄여 뚜껑을 덮고 5분 익힌 다음 소시지와 남은 생강을 펼쳐 얹습니다. 다시 덮어 약불에서 약 8분 익힙니다. 소시지는 포장에 표시된 가열 지침도 따릅니다."
      },
      {
        "title": "바닥을 눌리고 뜸 들이기",
        "description": "쌀이 부드럽고 물기가 잦아들면 냄비 가장자리로 남은 기름 5mL를 두릅니다. 중약불로 1~2분, 고소한 냄새와 잔잔한 지글거림이 나면 불을 끕니다. 뚜껑을 덮은 채 8분 뜸을 들입니다. 밥알에 단단한 심이 남았다면 먼저 물 1~2큰술을 더해 약불로 익힙니다."
      },
      {
        "title": "생강 간장 둘러 차리기",
        "description": "뜸이 든 밥에 시금치와 대파를 올립니다. 생강 간장은 절반만 먼저 두르고 맛을 보아 더합니다. 윗밥을 덜고 바닥의 누룽지를 떼어 두 사람에게 나눕니다."
      }
    ],
    "substitutions": [
      "시금치 대신 청경채 150g을 길게 갈라 데쳐 곁들입니다.",
      "생 돼지고기 소시지를 쓸 때는 별도 팬에서 중심온도 71.1°C 이상으로 익힌 후 썰어 밥에 얹습니다. 닭고기 소시지는 74°C 이상 익힙니다."
    ],
    "tips": [
      "바닥이 얇은 냄비는 쉽게 타므로 누룽지 단계의 불을 낮추세요. 고소한 향이 나면 바로 불을 끕니다.",
      "소시지의 염도에 맞춰 양념을 별도로 내면 밥이 짜거나 축축해지는 것을 피할 수 있습니다."
    ],
    "publishedAt": "2026-11-25",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "홍콩관광청 · 템플 스트리트의 뽀짜이판",
        "url": "https://www.discoverhongkong.com/eng/food-and-drink/local-cuisine-to-try-on-temple-street.html"
      },
      {
        "label": "홍콩 식품안전센터 · 겨울 솥밥과 광둥식 보존육",
        "url": "https://www.cfs.gov.hk/english/multimedia/multimedia_pub/multimedia_pub_fsf_233_03.html"
      },
      {
        "label": "농촌진흥청 · 시금치의 노지·시설 재배",
        "url": "https://www.nongsaro.go.kr/portal/ps/psb/psby/vodPlay.ps?mvpNo=333"
      },
      {
        "label": "미국 식품안전정보 · 소시지 안전 중심온도",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 2026 음식 전망",
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"
      }
    ],
    "palette": {
      "from": "#f6e6cb",
      "mid": "#dda87c",
      "to": "#a66553",
      "ink": "#412d29"
    }
  },
  {
    "slug": "teglio-inspired-buckwheat-pizzoccheri",
    "title": "테글리오풍 메밀 손파스타 피초케리",
    "country": "italy",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "메밀 반죽을 칼로 짧게 썰어 감자와 가을 양배추를 넣은 냄비에 삶습니다. 따뜻한 그릇에 면과 고다를 번갈아 담고 마늘 버터를 끼얹습니다.",
    "culturalNote": "테글리오에서는 감자와 잎채소를 면과 함께 삶아 건진 뒤 뜨거울 때 치즈를 켜켜이 얹습니다. 이 가정용 배합은 주름양배추와 현지 치즈 대신 국내 가을 양배추와 고다를 쓰고, 반죽을 밀기 쉽도록 밀가루 비율을 높였습니다.",
    "localTable": {
      "region": "이탈리아 · 롬바르디아 발텔리나의 테글리오",
      "ingredient": "테글리오의 메밀 파스타 · 국내 가을 양배추",
      "season": "현지 계절 채소 활용 · 국내 가을 양배추 10~11월 수확",
      "note": "테글리오에서는 메밀가루를 반죽하고 철에 따라 양배추나 다른 잎채소를 곁들입니다. 국내 가을재배 양배추의 수확기는 10~11월이며, 다른 작형의 양배추도 연중 유통됩니다."
    },
    "cookingTime": 50,
    "servings": 2,
    "difficulty": "보통",
    "visualLabel": "TEGLIO / PIZZOCCHERI",
    "visualCaption": "메밀 껍질의 회갈색과 버터의 금빛, 발텔리나 산비탈에서 따온 등고선",
    "keywords": [
      "이탈리아",
      "테글리오",
      "피초케리",
      "메밀",
      "양배추"
    ],
    "ingredientGroups": [
      {
        "title": "두 사람 분량과 구매 단위",
        "items": [
          "메밀가루 1봉 → 110g, 중력분 1봉 → 반죽용 70g과 덧가루 5g",
          "미지근한 물 95~105mL, 삶을 물 2L",
          "감자 1~2개 → 껍질 벗긴 무게 150g",
          "양배추 ¼통 → 심을 뺀 잎 160g",
          "고다치즈 1팩 → 70g, 파르메산 치즈 1통 → 10g",
          "무염버터 1팩 → 25g, 마늘 1통 → 2쪽(8g)",
          "소금 1봉 → 삶는 물에 6g"
        ]
      }
    ],
    "steps": [
      {
        "title": "반죽해 쉬게 하기",
        "description": "메밀가루와 중력분 70g에 물 95mL를 넣고 5분간 손으로 눌러 한 덩이로 만듭니다. 부스러지면 남은 물을 한 숟갈씩 더합니다. 덮어서 10분 쉬게 합니다. 생반죽은 맛보지 않습니다."
      },
      {
        "title": "채소와 치즈 손질하기",
        "description": "감자는 1.5cm 주사위 모양으로, 씻은 양배추는 3cm 폭으로 썹니다. 고다는 얇게 썰고 마늘은 편으로 자릅니다. 큰 냄비에 물 2L와 소금을 넣어 끓입니다."
      },
      {
        "title": "메밀 반죽을 짧게 썰기",
        "description": "작업대에 덧가루를 얇게 뿌리고 반죽을 두 덩이로 나눠 각각 2mm 두께로 밉니다. 6cm 폭의 띠로 자른 뒤 짧은 변을 따라 7mm 간격으로 썰어 면을 펼쳐 둡니다. 손과 칼, 작업대를 씻습니다."
      },
      {
        "title": "감자와 면 함께 삶기",
        "description": "끓는 물에 감자를 넣고 4분 뒤 양배추, 다시 2분 뒤 면을 흩어 넣습니다. 물이 다시 끓으면 5~8분 삶습니다. 면을 잘라 가운데까지 고르게 익었고 감자에 포크가 쉽게 들어가는지 확인합니다."
      },
      {
        "title": "치즈를 겹쳐 담고 버터 끼얹기",
        "description": "면이 익는 동안 작은 팬에 버터와 마늘을 약불로 2~3분 데워 마늘 가장자리가 금빛이 되면 불을 끕니다. 따뜻한 그릇에 건진 면과 채소 절반, 치즈 절반을 차례로 담고 한 번 더 반복합니다. 마늘 버터를 끼얹고 1분 두었다가 따뜻할 때 나눕니다."
      }
    ],
    "substitutions": [
      "고다 대신 에멘탈을 같은 양 씁니다.",
      "양배추 대신 근대를 쓰면 줄기는 잘게 썰어 감자와 넣고 잎은 면이 익기 2분 전에 넣습니다."
    ],
    "tips": [
      "반죽이 갈라지면 손에 물을 묻혀 가장자리를 눌러 붙이세요. 덧가루를 과하게 쓰면 면이 더 건조해집니다.",
      "생밀가루가 완성된 음식에 닿지 않도록 반죽을 썬 도마와 완성 접시를 따로 씁니다."
    ],
    "publishedAt": "2026-11-24",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "테글리오 피초케리 아카데미 · 전통 배합과 제철 채소",
        "url": "https://accademiadelpizzocchero.it/la-ricetta/"
      },
      {
        "label": "테글리오 피초케리 아카데미 · 지역 기록과 식문화",
        "url": "https://accademiadelpizzocchero.it/storia-e-leggenda/"
      },
      {
        "label": "테글리오 관광 안내 · 메밀 면과 계절 채소",
        "url": "https://www.teglioturismo.com/en/proposal-detail/traditional-tastes/pizzoccheri/"
      },
      {
        "label": "농촌진흥청 · 양배추 작형별 수확기",
        "url": "https://www.nongsaro.go.kr/portal/ps/psz/psza/contentSub.ps?cntntsNo=270257&menuId=PS00077"
      },
      {
        "label": "미국 FDA · 생밀가루 취급",
        "url": "https://www.fda.gov/consumers/consumer-updates/flour-raw-food-and-other-safety-facts"
      },
      {
        "label": "미국 외식업협회 · 2026 음식 전망",
        "url": "https://www.restaurant.org/research-and-media/research/research-reports/whats-hot-food-beverage-trends/"
      }
    ],
    "palette": {
      "from": "#f5e8d4",
      "mid": "#ccada2",
      "to": "#a58f91",
      "ink": "#473238"
    }
  },
  {
    "slug": "aubrac-inspired-aligot-sausage",
    "title": "오브라크풍 감자 알리고와 구운 소시지",
    "country": "france",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "따뜻한 으깬 감자에 모차렐라를 조금씩 녹여 주걱으로 길게 들어 올립니다. 마늘 향이 은은한 알리고에 구운 소시지를 곁들입니다.",
    "culturalNote": "현지에서는 숙성 전의 톰 프레슈를 감자에 섞습니다. 1960년 지역 낙농가들이 협동조합을 세우면서 치즈와 알리고를 만드는 기술도 이어졌습니다. 이 가정용 배합은 국내에서 구하기 쉬운 모차렐라를 씁니다.",
    "localTable": {
      "region": "프랑스 · 오브라크 고원",
      "ingredient": "오브라크의 톰 프레슈에서 착안한 모차렐라와 국내 감자",
      "season": "현지 여름 산지 방목 · 국내 가을감자는 서리 뒤 수확",
      "note": "오브라크에서는 여름 고지대 방목 때 산막에서 치즈를 만들었고 오늘날 협동조합은 연중 원유를 수집합니다. 한국에서는 서리가 내린 뒤 수확하는 가을감자나 저장 감자를 쓸 수 있습니다."
    },
    "cookingTime": 40,
    "servings": 2,
    "difficulty": "보통",
    "visualLabel": "AUBRAC / ALIGOT",
    "visualCaption": "감자와 치즈의 크림빛, 오브라크 고원의 굽은 능선",
    "keywords": [
      "프랑스",
      "오브라크",
      "알리고",
      "감자",
      "모차렐라",
      "소시지"
    ],
    "ingredientGroups": [
      {
        "title": "장보기와 두 사람 분량",
        "items": [
          "감자 1봉 → 껍질 벗긴 무게 450g",
          "저수분 모차렐라 1봉 → 잘게 썬 것 150g",
          "우유 작은 팩 1개 → 80mL",
          "버터 1팩 → 15g, 마늘 1통 → 1쪽(5g)",
          "돼지고기 소시지 1팩 → 2개(총 200g)",
          "식용유 1병 → 5mL, 소금 1g, 후추 한 꼬집",
          "소시지 팬에 넣을 물 40mL, 감자가 잠길 만큼의 삶는 물"
        ]
      }
    ],
    "steps": [
      {
        "title": "감자와 마늘 삶기",
        "description": "감자를 3cm 크기로 잘라 마늘과 함께 냄비에 넣습니다. 찬물을 잠길 만큼 붓고 끓어오르면 중불로 줄여 15~20분 삶습니다. 감자 가운데에 포크가 힘들이지 않고 들어가면 물을 버립니다."
      },
      {
        "title": "소시지 굽기",
        "description": "감자가 익는 동안 팬에 소시지와 물 40mL를 넣고 뚜껑을 덮어 중약불에서 익힙니다. 물이 졸면 기름을 두르고 굴려 겉을 노릇하게 굽습니다. 생 돼지고기 소시지는 가장 굵은 곳의 중심이 71.1°C 이상이 될 때까지 익히고, 가열 완료 제품은 포장 지침에 따라 데웁니다."
      },
      {
        "title": "감자를 곱게 으깨기",
        "description": "물기를 뺀 감자와 마늘을 따뜻할 때 으깹니다. 버터를 넣고 데운 우유를 조금씩 섞어 매끈한 퓌레를 만듭니다. 우유 한두 숟가락은 마지막 농도 조절용으로 남겨 둡니다."
      },
      {
        "title": "치즈 접어 넣기",
        "description": "아주 약한 불에 냄비를 올립니다. 모차렐라를 세 번에 나눠 넣고 매번 바닥부터 주걱으로 들어 접습니다. 치즈가 사라지고 퓌레가 한 줄기로 늘어나면 불을 끕니다. 너무 되면 남긴 따뜻한 우유를 한 숟가락씩 섞습니다."
      },
      {
        "title": "따뜻할 때 담기",
        "description": "맛을 보고 소금과 후추로 간합니다. 데운 접시 두 개에 알리고를 나눠 담고 소시지를 한 개씩 곁들입니다."
      }
    ],
    "substitutions": [
      "톰 프레슈가 있으면 모차렐라 대신 같은 무게로 넣습니다. 치즈 종류와 수분에 따라 늘어나는 정도가 달라집니다.",
      "우유의 절반을 무가당 생크림으로 바꾸면 더 진한 맛이 납니다."
    ],
    "tips": [
      "감자는 손으로 으깨면 농도를 조절하기 쉽습니다. 치즈를 넣은 뒤에는 끓이지 말고 녹을 만큼만 데웁니다.",
      "생 소시지를 만진 집게와 접시는 완성품을 담기 전에 씻습니다."
    ],
    "publishedAt": "2026-11-23",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "오브라크 생산자 협동조합 · 알리고와 여름 산지 방목",
        "url": "https://www.jeune-montagne-aubrac.fr/aligot-aubrac/histoire-aligot/"
      },
      {
        "label": "프랑스 농업부 · 오브라크의 낙농과 알리고",
        "url": "https://agriculture.gouv.fr/laligot-la-bonne-etoile-de-laubrac"
      },
      {
        "label": "농촌진흥청 · 서리가 내린 뒤 거두는 가을감자",
        "url": "https://www.rda.go.kr/middlePopOpenPopNongsaroDBView.do?no=2315"
      },
      {
        "label": "FoodSafety.gov · 다짐육 소시지 중심온도",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 2026 세계 가정식 전망",
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"
      }
    ],
    "palette": {
      "from": "#faf0d3",
      "mid": "#e3c78b",
      "to": "#b99276",
      "ink": "#47372e"
    }
  },
  {
    "slug": "hiroshima-inspired-layered-okonomiyaki",
    "title": "히로시마풍 양배추 오코노미야키",
    "country": "japan",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "얇은 밀전병 위에 채 썬 양배추를 쌓아 익히고, 노릇하게 구운 면과 달걀을 포갭니다. 한 사람 앞에 지름 18cm 한 장씩 차립니다.",
    "culturalNote": "히로시마의 철판 요리를 국내 가정의 팬 두 개로 옮긴 응용입니다. 돼지고기 대신 달걀과 면, 양배추로 속을 채웁니다.",
    "localTable": {
      "region": "일본 · 히로시마현",
      "ingredient": "히로시마식 철판 요리의 양배추와 중화면",
      "season": "현지 연중 조리 · 국내 가을재배 양배추 10~11월 수확",
      "note": "히로시마에서는 철판 요리로 연중 즐깁니다. 국내 가을재배 양배추는 10~11월에 수확하고 다른 작형도 있어 계절을 달리해 유통합니다."
    },
    "cookingTime": 40,
    "servings": 2,
    "difficulty": "보통",
    "visualLabel": "HIROSHIMA / OKONOMIYAKI",
    "visualCaption": "달걀의 금빛과 소스의 밤색, 히로시마만 물결에서 따온 선",
    "keywords": [
      "히로시마",
      "오코노미야키",
      "양배추",
      "철판",
      "야키소바"
    ],
    "ingredientGroups": [
      {
        "title": "두 장을 위한 장보기와 사용량",
        "items": [
          "양배추 ¼통 → 심을 뺀 잎 240g",
          "익힌 야키소바면 2봉 → 총 240g",
          "달걀 1팩 → 2개",
          "중력분 1봉 → 60g, 물 100mL",
          "오코노미야키 소스 1병 → 35g",
          "식용유 1병 → 15mL, 김 1봉 → 반 장을 잘게 부수기"
        ]
      }
    ],
    "steps": [
      {
        "title": "반죽과 양배추 준비",
        "description": "밀가루에 물을 나눠 넣어 멍울 없이 풉니다. 양배추는 씻어 물기를 닦고 2~3mm 폭으로 채 썹니다. 반죽과 양배추, 면을 두 몫으로 나눕니다."
      },
      {
        "title": "밀전병 위에 양배추 쌓기",
        "description": "팬에 기름을 얇게 바르고 중약불에 반죽 한 몫을 한 숟가락 남겨 지름 18cm로 폅니다. 표면이 굳기 시작하면 양배추 한 몫을 쌓고 남긴 반죽을 가늘게 뿌립니다."
      },
      {
        "title": "양배추를 찌듯 굽고 면 익히기",
        "description": "뒤집개 두 개로 양쪽을 받쳐 양배추가 아래로 가도록 뒤집습니다. 뚜껑을 덮어 약불에서 5~7분, 숨이 죽을 때까지 굽습니다. 다른 팬에 기름을 두르고 면 한 몫을 포장 지침에 따라 데운 뒤 둥글게 모아 밑면이 노릇해질 때까지 2분 굽습니다."
      },
      {
        "title": "면과 달걀 포개기",
        "description": "전병과 양배추를 그대로 들어 양배추 쪽이 면에 닿게 얹습니다. 빈 팬에 기름을 조금 바르고 달걀 한 개를 깨 노른자를 터뜨려 둥글게 폅니다. 달걀이 굳기 전에 면 쪽을 달걀 위로 옮겨 중약불에서 흰자와 노른자가 모두 굳을 때까지 익힙니다."
      },
      {
        "title": "뒤집고 소스 바르기",
        "description": "깨끗한 접시를 대고 뒤집어 달걀이 위로 오게 합니다. 소스 절반을 바르고 김을 뿌립니다. 두 번째 장도 같은 순서로 굽습니다."
      }
    ],
    "substitutions": [
      "야키소바면 대신 익힌 우동면을 같은 무게로 사용하고 물기를 충분히 뺍니다.",
      "오코노미야키 소스 대신 돈가스 소스를 얇게 바릅니다."
    ],
    "tips": [
      "양배추를 뒤집은 직후 세게 누르면 수분이 빠집니다. 숨이 죽은 뒤 가장자리만 살짝 정돈하세요.",
      "달걀 껍데기를 만진 뒤 손을 씻고, 덜 익은 달걀이 묻은 도구는 씻은 뒤 완성품에 사용합니다."
    ],
    "publishedAt": "2026-11-22",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "일본 농림수산성 · 히로시마 오코노미야키",
        "url": "https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/2805/index.html"
      },
      {
        "label": "일본 농림수산성 · 히로시마 철판 요리 교실",
        "url": "https://www.maff.go.jp/e/policies/rural_dev/eatmeetjapan/winners-2020/1.html"
      },
      {
        "label": "농촌진흥청 · 양배추 작형별 수확기",
        "url": "https://www.nongsaro.go.kr/portal/ps/psz/psza/contentSub.ps?cntntsNo=270257&menuId=PS00077"
      },
      {
        "label": "미국 식품안전정보 · 달걀 익힘 기준",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 2026 음식 동향",
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"
      }
    ],
    "palette": {
      "from": "#f9ead2",
      "mid": "#dfa969",
      "to": "#b47654",
      "ink": "#452d27"
    }
  },
  {
    "slug": "yangzhou-inspired-lions-head-meatballs",
    "title": "양저우풍 사자머리 완자 배추탕",
    "country": "china",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "생강 향을 넣은 돼지고기를 큼직한 완자로 빚어 배추와 잔잔하게 끓입니다. 부드러운 고기와 달큰한 배추 국물에 밥을 곁들이는 저녁입니다.",
    "culturalNote": "사자머리 완자는 중국 장쑤성 양저우의 화이양 요리로 알려져 있습니다. 이 레시피는 게살과 긴 조리 과정을 생략하고 작은 완자 네 개로 만드는 2인 가정용 응용입니다. 옛 황제와 관련된 탄생 이야기는 전설로 전합니다.",
    "localTable": {
      "region": "중국 · 장쑤성 양저우",
      "ingredient": "지역 완자 요리의 돼지고기 · 국내 가을배추",
      "season": "현지 곁재료는 계절별 변화 · 국내 배추 11월 김장철 출하",
      "note": "양저우 요리협회 표준은 사자머리 완자에 곁들이는 재료가 사계절 달라진다고 설명합니다. 여기서는 한국에서 김장철에 출하하는 배추를 쓰며, 이를 양저우 배추의 수확 시기라고 설명하지 않습니다. 배추는 다른 작형으로도 유통합니다."
    },
    "cookingTime": 50,
    "servings": 2,
    "difficulty": "보통",
    "visualLabel": "YANGZHOU / SHIZITOU",
    "visualCaption": "완자의 옅은 갈색과 배추의 크림빛, 양저우 수로를 떠올리는 물결",
    "keywords": [
      "중국",
      "양저우",
      "장쑤",
      "사자머리 완자",
      "시쯔터우",
      "배추탕"
    ],
    "ingredientGroups": [
      {
        "title": "장보기 단위와 2인분 사용량",
        "items": [
          "돼지고기 다짐육 1팩 → 300g (지방이 조금 섞인 부위)",
          "배추 손질 팩 또는 1포기 → 300g",
          "대파 1대 → 30g, 생강 1톨 → 다진 것 8g",
          "감자전분 1봉 → 12g, 양조간장 15mL, 소금 1g, 후추 약간",
          "완자에 섞을 찬물 40mL",
          "무염 닭육수 1팩 → 700mL (또는 물 700mL)",
          "밥 2공기 → 총 400g",
          "지름 20cm 안팎 냄비, 식품용 온도계"
        ]
      }
    ],
    "steps": [
      {
        "title": "채소와 고기 따로 준비",
        "description": "배추를 씻어 줄기와 잎을 나누고 4cm 길이로 썹니다. 대파는 잘게 다집니다. 생고기는 씻지 않고 별도 그릇에 담고, 고기를 만진 도구와 손은 씻습니다."
      },
      {
        "title": "완자 네 개 빚기",
        "description": "차가운 다짐육에 대파 20g, 생강, 전분, 간장 10mL와 후추를 넣습니다. 찬물 40mL를 두 번에 나눠 넣고 한 방향으로 저어 끈기를 냅니다. 젖은 손으로 네 등분해 지름 약 5~6cm의 완자를 빚습니다."
      },
      {
        "title": "국물에서 천천히 익히기",
        "description": "냄비에 육수와 배추 줄기를 넣어 끓인 뒤 약불로 낮춥니다. 국자로 완자를 하나씩 넣고 처음 3분은 건드리지 않습니다. 뚜껑을 살짝 걸치고 잔잔하게 20분 끓입니다. 국물이 부족하면 뜨거운 물을 조금 보충합니다.",
        "tip": "팔팔 끓이면 완자가 부서지기 쉬우므로 작은 기포가 올라오는 정도를 유지합니다."
      },
      {
        "title": "배추 잎 넣고 온도 확인",
        "description": "배추 잎을 넣고 약불로 8~10분 더 끓입니다. 가장 큰 완자 가운데에 온도계를 찔러 71.1°C 이상인지 확인하고 부족하면 더 익힙니다. 남은 간장 5mL와 소금 최대 1g으로 간합니다. 가염 육수라면 맛을 본 뒤 소금은 생략합니다."
      },
      {
        "title": "밥과 함께 차리기",
        "description": "완자 두 개씩 배추와 국물을 함께 담고 남은 대파를 올립니다. 따뜻한 밥 한 공기를 곁들입니다. 완자를 숟가락으로 나누면 배추 국물에 촉촉한 속이 풀어집니다."
      }
    ],
    "substitutions": [
      "돼지고기 대신 닭 다짐육을 쓰면 가장 큰 완자 중심을 74°C 이상으로 익힙니다.",
      "무염 닭육수 대신 물을 쓰고 간은 완성 직전에 조절합니다.",
      "감자전분 대신 옥수수전분을 같은 양 사용합니다."
    ],
    "tips": [
      "게살이나 밤을 넣는 현지 배합을 그대로 재현한 요리가 아닙니다. 작은 완자로 크기와 조리 시간을 조정한 가정용 응용입니다.",
      "생 다짐육은 냉장 상태로 준비하고 조리 중 맛보지 않습니다. 완자의 겉색이나 시간만으로 속의 익힘을 판단하지 않습니다.",
      "물결 표지와 문양은 음식과 지역에서 영감 받은 그림이며 실제 음식 사진이나 전통 문양의 재현이 아닙니다."
    ],
    "publishedAt": "2026-11-21",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "베이징시 문화관광국 · 사자머리 완자의 이름과 조리 방식",
        "url": "https://english.visitbeijing.com.cn/article/47OOONu1vPi"
      },
      {
        "label": "양저우 요리협회 · 삼두연 조리기술 단체표준",
        "url": "https://www.ttbz.org.cn/Home/PdfFileStreamGet/c3QsMjIyOTQ%28eq%29"
      },
      {
        "label": "농촌진흥청 · 가을배추의 수확과 김장철 출하",
        "url": "https://www.nongsaro.go.kr/mfood/kfi/foodMonth/view?cntntsNo=209115&code=&dtlCode=2&menuId=PS03599&month=11&tabCode=1"
      },
      {
        "label": "미국 식품안전정보 · 다짐육 중심온도",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 2026 세계 가정식 전망",
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"
      }
    ],
    "palette": {
      "from": "#f7eedb",
      "mid": "#c4b7a0",
      "to": "#9eaaaa",
      "ink": "#3e3934"
    }
  },
  {
    "slug": "carolina-inspired-bean-stuffed-sweet-potatoes",
    "title": "캐롤라이나풍 콩 치즈 군고구마",
    "country": "usa",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "군고구마를 반으로 갈라 토마토에 끓인 콩을 채우고 치즈를 녹입니다. 달큰한 고구마 속과 짭조름한 콩 양념이 한입에 어우러집니다.",
    "culturalNote": "노스캐롤라이나는 고구마 산지이며 생산자 협회는 여러 가지 속을 채운 군고구마 요리를 소개합니다. 이 메뉴는 국내 고구마와 통조림 콩으로 만드는 가정용 응용입니다.",
    "localTable": {
      "region": "미국 · 노스캐롤라이나",
      "ingredient": "지역 특산 고구마에서 착안 · 국내 고구마 사용",
      "season": "노스캐롤라이나 늦여름~초겨울 수확 · 국내 보통재배 9~10월",
      "note": "노스캐롤라이나 고구마는 수확 뒤 큐어링과 저장으로 연중 유통합니다. 국내 고구마도 가을 수확과 판매 시기가 다를 수 있어, 11월에는 저장 유통품을 활용합니다."
    },
    "cookingTime": 70,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "CAROLINA / STUFFED SWEETPOTATO",
    "visualCaption": "고구마의 금빛과 붉은 콩 양념, 캐롤라이나 들녘을 떠올리는 결",
    "keywords": [
      "미국",
      "캐롤라이나",
      "고구마",
      "콩",
      "치즈",
      "군고구마"
    ],
    "ingredientGroups": [
      {
        "title": "장보기와 사용량",
        "items": [
          "큰 고구마 2개 → 총 600g",
          "익힌 강낭콩 통조림 1개 → 헹궈 물 뺀 콩 240g",
          "토마토 통조림 1개 → 200g",
          "양파 1개 → 80g",
          "체더치즈 1팩 → 60g",
          "올리브유 10mL, 다진 마늘 5g, 파프리카 가루 2g, 후추 약간",
          "플레인 요거트 1개 → 60g"
        ]
      }
    ],
    "steps": [
      {
        "title": "고구마 통째로 굽기",
        "description": "오븐을 200°C로 예열합니다. 고구마를 깨끗이 씻어 물기를 닦고 포크로 표면을 여러 곳 찌릅니다. 팬에 놓고 45~60분, 가운데까지 포크가 부드럽게 들어갈 때까지 굽습니다."
      },
      {
        "title": "토마토 콩 소 만들기",
        "description": "고구마가 익는 동안 팬에 기름을 두르고 다진 양파와 마늘을 3분 볶습니다. 토마토, 파프리카 가루, 헹군 통조림 콩을 넣고 중약불에서 8~10분 끓입니다. 후추로 간합니다."
      },
      {
        "title": "속 채우고 치즈 녹이기",
        "description": "구운 고구마를 집게로 잡고 길게 가릅니다. 뜨거운 김을 뺀 뒤 포크로 속을 살짝 풀고 콩 소를 나눠 채웁니다. 치즈를 얹고 200°C 오븐에 5분 정도 더 넣어 녹입니다."
      },
      {
        "title": "요거트 곁들여 내기",
        "description": "한 사람 앞에 고구마 한 개씩 담고 플레인 요거트를 곁들입니다."
      }
    ],
    "substitutions": [
      "강낭콩 통조림 대신 병아리콩 통조림을 같은 양 씁니다.",
      "체더 대신 모차렐라를 같은 양 사용할 수 있습니다."
    ],
    "tips": [
      "말린 생콩을 통조림 콩과 같은 조리 시간으로 넣지 않습니다. 이 레시피는 이미 익힌 통조림 제품 기준입니다.",
      "남은 것은 얕은 용기에 나눠 2시간 안에 냉장하고, 주변 온도가 32°C를 넘으면 1시간 안에 냉장합니다. 다시 먹을 때는 중심까지 74°C로 데웁니다."
    ],
    "publishedAt": "2026-11-20",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "노스캐롤라이나 농업부 · 고구마 수확과 연중 유통",
        "url": "https://blog.ncagr.gov/2019/12/13/not-just-for-holidays-sweet-potatoes-make-it-from-field-to-fork-in-a-simple-process/"
      },
      {
        "label": "노스캐롤라이나 고구마 생산자 협회 · 속 채운 고구마 요리",
        "url": "https://ncsweetpotatoes.com/recipes/"
      },
      {
        "label": "농촌진흥청 · 국내 고구마 수확과 저장",
        "url": "https://nongsaro.go.kr/portal/ps/psb/psbl/workScheduleDtl.ps?cntntsNo=30701&menuId=PS00087&sKidofcomdtySeCode=210005&totalSearchYn=Y"
      },
      {
        "label": "미국 식품안전정보 · 조리한 음식 보관",
        "url": "https://www.foodsafety.gov/blog/leftovers-gift-keeps-giving"
      },
      {
        "label": "미국 외식업협회 · 2026 가정식 전망",
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"
      }
    ],
    "palette": {
      "from": "#f7e8ca",
      "mid": "#dca76e",
      "to": "#ab776a",
      "ink": "#4b3028"
    }
  },
  {
    "slug": "chengdu-inspired-mapo-tofu",
    "title": "청두풍 마파두부와 가을배추찜",
    "country": "china",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "부드러운 두부를 돼지고기와 두반장 소스에 끓이고, 전분물로 농도를 잡습니다. 달큰하게 찐 가을배추와 밥을 곁들입니다.",
    "culturalNote": "중국 상무부의 진마파 브랜드 기록은 청두의 작은 식당에서 두부 요리가 알려진 이야기를 전합니다. 이 배합은 돼지고기와 시판 두반장을 쓰는 가정용 응용이며, 배추찜은 한 끼를 위한 곁들임입니다.",
    "localTable": {
      "region": "중국 · 쓰촨성 청두와 피두구",
      "ingredient": "피두의 두반장 · 국내 가을배추",
      "season": "발효 두반장은 연중 사용 · 국내 가을배추 늦가을 출하",
      "note": "피두의 두반장은 지역 발효 특산품입니다. 한국에서는 시판 두반장을 쓰며, 11월 김장철에 출하하는 국내 가을배추를 찜으로 곁들입니다."
    },
    "cookingTime": 30,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "CHENGDU / MAPO TOFU",
    "visualCaption": "두부의 크림빛과 붉은 두반장, 청두 찻집을 떠올리는 격자",
    "keywords": [
      "중국",
      "쓰촨",
      "청두",
      "마파두부",
      "두반장",
      "배추"
    ],
    "ingredientGroups": [
      {
        "title": "장보기와 사용량",
        "items": [
          "두부 1모 → 300g",
          "돼지고기 다짐육 1팩 → 150g",
          "두반장 1병 → 20g",
          "배추 1포기 또는 손질 팩 → 250g",
          "대파 1대 → 20g, 다진 마늘 10g",
          "식용유 10mL, 양조간장 5mL, 설탕 3g, 물 180mL",
          "감자전분 6g과 물 15mL, 화자오 가루 선택 0.3g",
          "밥 2공기 → 총 400g"
        ]
      }
    ],
    "steps": [
      {
        "title": "배추와 두부 준비",
        "description": "배추를 씻어 먹기 좋게 썰고 김 오른 찜기에 7~10분 찝니다. 두부는 2cm로 썰어 끓는 물에서 1분 데친 뒤 조심히 건집니다."
      },
      {
        "title": "다짐육과 두반장 볶기",
        "description": "팬에 기름을 두르고 송송 썬 대파와 마늘을 30초 볶습니다. 다짐육을 넣어 덩어리를 풀며 충분히 익힙니다. 고기 중심이 71.1°C 이상인지 확인하고 두반장을 넣어 약불에서 30초 볶습니다."
      },
      {
        "title": "두부와 끓이기",
        "description": "물 180mL와 간장, 설탕을 넣고 끓입니다. 두부를 넣어 중약불에서 3~4분 끓이고, 주걱으로 세게 젓는 대신 팬을 가볍게 흔듭니다."
      },
      {
        "title": "전분물로 마무리",
        "description": "전분과 물을 섞어 조금씩 부으며 농도를 봅니다. 1분 끓여 전분을 익히고, 원하면 화자오 가루를 뿌립니다. 밥과 배추찜을 곁들여 냅니다."
      }
    ],
    "substitutions": [
      "감자전분 대신 옥수수전분을 같은 양 사용합니다.",
      "두반장의 염도가 높으면 처음에 15g만 넣고 간장은 맛을 본 뒤 넣습니다."
    ],
    "tips": [
      "부침용보다 찌개용 두부가 부드럽지만 쉽게 부서지므로 넓은 주걱으로 다룹니다.",
      "화자오는 아주 적게 넣어 향을 확인하고 추가합니다."
    ],
    "publishedAt": "2026-11-19",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "중국 상무부 · 진마파두부의 지역과 역사",
        "url": "https://lzhbwg.mofcom.gov.cn/edi_ecms_web_front/thb/detail/f7ab3a6e7ea0426d8fd104fc7c93df79"
      },
      {
        "label": "주EU 중국대표부 · 청두 피두의 두반장",
        "url": "https://eu.china-mission.gov.cn/eng/zgggfz/cega/202301/t20230103_11000269.htm"
      },
      {
        "label": "농촌진흥청 · 가을배추 출하기",
        "url": "https://www.nongsaro.go.kr/mfood/kfi/foodMonth/view?cntntsNo=209115&code=&dtlCode=2&menuId=PS03599&month=11&tabCode=1"
      },
      {
        "label": "미국 식품안전정보 · 다짐육 조리 온도",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 2026 음식 전망",
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"
      }
    ],
    "palette": {
      "from": "#f7e5cb",
      "mid": "#d58d6e",
      "to": "#a7685b",
      "ink": "#482b26"
    }
  },
  {
    "slug": "isan-inspired-pork-larb",
    "title": "이산풍 볶은 쌀가루 돼지고기 라프",
    "country": "thailand",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "익힌 돼지고기 다짐육을 라임과 액젓에 버무리고, 노릇하게 볶아 빻은 찹쌀을 더합니다. 양배추와 따뜻한 밥에 곁들여 먹습니다.",
    "culturalNote": "라프는 라오스와 태국 북동부 이산에서 만나는 다진 고기 요리입니다. 이번에는 국내 양배추와 일반 밥을 곁들이는 이산풍 가정용 배합입니다.",
    "localTable": {
      "region": "태국 · 북동부 이산",
      "ingredient": "이산 식탁의 찹쌀과 볶은 쌀가루 · 국내 가을 양배추",
      "season": "건조 찹쌀은 연중 사용 · 국내 가을 양배추 10~11월 수확",
      "note": "이산에서 찹쌀은 밥으로 곁들이고 볶아 빻아 양념에도 씁니다. 건조 찹쌀은 저장해 사용합니다. 한국에서는 가을 작형 양배추를 10~11월에 수확하며 다른 작형의 양배추도 유통됩니다."
    },
    "cookingTime": 30,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "ISAN / LARB MOO",
    "visualCaption": "볶은 쌀의 금빛과 라임색, 이산의 찹쌀 바구니를 떠올리는 격자",
    "keywords": [
      "태국",
      "이산",
      "라프",
      "라임",
      "볶은 쌀가루"
    ],
    "ingredientGroups": [
      {
        "title": "장보기 단위와 사용량",
        "items": [
          "돼지고기 다짐육 1팩 → 300g",
          "찹쌀 1봉 → 20g",
          "양배추 1통 → 잎 150g",
          "적양파 1개 → 50g",
          "라임 1~2개 → 즙 25mL",
          "민트 1팩 → 잎 5g",
          "액젓 1병 → 15mL, 고춧가루 1~2g, 물 45mL",
          "즉석밥 2개 → 총 400g"
        ]
      }
    ],
    "steps": [
      {
        "title": "쌀 볶아 빻기",
        "description": "마른 팬에 찹쌀을 넣고 중약불에서 계속 저어 전체가 노릇해질 때까지 10~15분 볶습니다. 식힌 뒤 절구로 굵게 빻습니다."
      },
      {
        "title": "쌈 채소 준비",
        "description": "양배추 잎과 민트를 흐르는 물에 씻고 물기를 뺍니다. 적양파는 얇게 썰고 라임즙을 짭니다."
      },
      {
        "title": "다짐육 익히기",
        "description": "팬에 물 45mL와 돼지고기를 넣고 중불에서 주걱으로 고루 풀어 익힙니다. 고기가 가장 많이 모인 부분을 식품용 온도계로 확인해 71.1°C 이상까지 익힙니다."
      },
      {
        "title": "불을 끄고 버무리기",
        "description": "라임즙과 액젓, 고춧가루를 넣어 섞습니다. 적양파와 민트를 넣고 볶은 쌀가루를 뿌린 뒤 가볍게 버무립니다. 밥과 양배추를 곁들입니다."
      }
    ],
    "substitutions": [
      "라임 대신 레몬즙을 20mL부터 넣고 맛을 봅니다.",
      "찹쌀이 없으면 멥쌀을 같은 양 볶아 사용합니다."
    ],
    "tips": [
      "생고기에 닿은 도구를 씻은 뒤 익힌 고기와 쌈 채소에 사용합니다.",
      "액젓은 10mL부터 넣고 남은 5mL로 간을 맞추면 짠맛을 조절하기 쉽습니다."
    ],
    "publishedAt": "2026-11-18",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "태국 국가연구위원회 자료 · 이산 라프와 찹쌀 식탁",
        "url": "https://doi.nrct.go.th/ListDoi/Download/477917?Resolve_DOI=10.14457%2FCU.the.2011.251"
      },
      {
        "label": "태국 국가연구위원회 자료 · 라프와 볶은 쌀가루",
        "url": "https://doi.nrct.go.th/ListDoi/Download/157913?Resolve_DOI=10.14457%2FCMU.the.2009.542"
      },
      {
        "label": "농촌진흥청 · 가을 양배추 수확기",
        "url": "https://www.nongsaro.go.kr/portal/ps/psz/psza/contentSub.ps?cntntsNo=270257&menuId=PS00077"
      },
      {
        "label": "미국 식품안전정보 · 다짐육 가열 기준",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 2026 음식 전망",
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"
      }
    ],
    "palette": {
      "from": "#f7eacc",
      "mid": "#d9ad77",
      "to": "#ae887c",
      "ink": "#46312a"
    }
  },
  {
    "slug": "naples-inspired-spinach-pasta-frittata",
    "title": "나폴리풍 시금치 파스타 프리타타",
    "country": "italy",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "삶은 스파게티와 가을 시금치를 달걀에 섞어 팬에서 둥글게 부칩니다. 가장자리는 바삭하고 속은 부드럽습니다.",
    "culturalNote": "이탈리아 관광청은 파스타를 튀기거나 부쳐 먹는 나폴리의 길거리 음식을 소개하고, 나폴리시 급식 자료에도 파스타 프리타타가 나옵니다. 이 레시피는 시금치를 넣어 큰 팬에 부치는 가정용 응용입니다.",
    "localTable": {
      "region": "이탈리아 · 캄파니아 나폴리와 그라냐노",
      "ingredient": "그라냐노 건파스타 문화 · 국내 가을 시금치",
      "season": "건면은 연중 사용 · 국내 시금치는 가을 및 일부 지역 겨울 수확",
      "note": "그라냐노의 건파스타는 저장식품입니다. 한국에서는 일반 건스파게티로 만들 수 있습니다. 농촌진흥청은 국내 가을 시금치 수확과 지역·보온 조건에 따른 겨울 재배를 안내합니다."
    },
    "cookingTime": 35,
    "servings": 2,
    "difficulty": "보통",
    "visualLabel": "NAPOLI / FRITTATA DI PASTA",
    "visualCaption": "구운 면의 금빛과 시금치의 짙은 초록, 나폴리만을 떠올리는 물결",
    "keywords": [
      "나폴리",
      "그라냐노",
      "프리타타",
      "스파게티",
      "시금치",
      "달걀"
    ],
    "ingredientGroups": [
      {
        "title": "장보기와 사용량",
        "items": [
          "건스파게티 1봉 → 160g",
          "시금치 1단 → 손질한 것 120g",
          "달걀 1팩 → 4개",
          "파르미자노 1팩 → 30g",
          "올리브유 20mL, 면 삶는 물 2L와 소금 10g, 후추 약간"
        ]
      }
    ],
    "steps": [
      {
        "title": "면 삶고 식히기",
        "description": "물 2L에 소금 10g을 넣고 스파게티를 포장 시간에 맞춰 삶습니다. 물을 뺀 뒤 넓은 접시에 펼쳐 한 김 식힙니다."
      },
      {
        "title": "시금치 물기 날리기",
        "description": "시금치를 씻어 물기를 빼고 3cm로 썹니다. 팬에 올리브유 5mL를 두르고 중불에서 2~3분 볶은 뒤 식힙니다."
      },
      {
        "title": "달걀과 면 섞어 첫 면 굽기",
        "description": "달걀을 풀어 치즈와 후추를 섞고, 식힌 면과 시금치를 넣습니다. 지름 20cm 팬에 올리브유 10mL를 두르고 반죽을 평평하게 펴 중약불에서 뚜껑을 덮어 6~8분 굽습니다."
      },
      {
        "title": "뒤집어 속까지 익히기",
        "description": "가장자리가 굳고 윗면에 흐르는 달걀이 없으면 불을 잠시 끕니다. 팬보다 넓은 접시로 덮어 장갑을 끼고 뒤집은 뒤, 남은 기름 5mL를 두르고 다시 팬에 밀어 넣습니다. 중약불에서 4~6분 익히고 달걀 중심이 71°C 이상인지 확인합니다."
      },
      {
        "title": "조각으로 잘라 내기",
        "description": "2분 두었다가 네 조각으로 잘라 두 접시에 나눕니다."
      }
    ],
    "substitutions": [
      "스파게티 대신 짧은 펜네를 같은 무게로 사용합니다.",
      "파르미자노 대신 그라나 파다노를 같은 양 씁니다."
    ],
    "tips": [
      "면과 시금치의 물기를 빼야 잘 뒤집힙니다.",
      "큰 판을 뒤집기 어렵다면 반씩 두 장으로 부치고 같은 중심 온도를 확인합니다."
    ],
    "publishedAt": "2026-11-17",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "이탈리아 관광청 · 나폴리의 파스타 프리타타",
        "url": "https://www.italia.it/en/campania/naples/things-to-do/best-streetfood-naples"
      },
      {
        "label": "나폴리시 · 급식용 마카로니 프리타타",
        "url": "https://static-www.comune.napoli.it/wp-content/uploads/2025/07/MENU_Ricettario_Tabelle_Merceologiche.pdf"
      },
      {
        "label": "그라냐노 파스타 생산자 협회 · 지역 파스타의 역사",
        "url": "https://www.consorziogragnanocittadellapasta.it/la-storia/"
      },
      {
        "label": "농촌진흥청 · 가을 시금치와 겨울 재배",
        "url": "https://www.nongsaro.go.kr/portal/ps/psx/psxa/mlrdCurationDtl.ps?curationNo=46&menuId=PS03974"
      },
      {
        "label": "미국 식품안전정보 · 달걀 조리 온도",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 세계 가정식 전망",
        "url": "https://restaurant.org/research-and-media/research/research-reports/whats-hot-food-beverage-trends/"
      }
    ],
    "palette": {
      "from": "#faedcc",
      "mid": "#e4bb6c",
      "to": "#9ab0a2",
      "ink": "#38392b"
    }
  },
  {
    "slug": "okinawa-inspired-carrot-shirishiri",
    "title": "오키나와풍 당근 시리시리 참치 덮밥",
    "country": "japan",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "당근채를 볶아 단맛을 끌어내고 참치와 달걀을 섞어 따뜻한 밥 위에 얹습니다. 당근은 부드럽고 달걀은 가볍게 엉깁니다.",
    "culturalNote": "일본 농림수산성은 당근을 전용 강판에 갈아 볶고 달걀로 엉기게 하는 시리시리를 오키나와 전역의 일상 가정식으로 기록합니다. 참치와 밥을 더한 덮밥은 가정용 응용입니다.",
    "localTable": {
      "region": "일본 · 오키나와현과 우루마시 쓰켄섬",
      "ingredient": "쓰켄섬 특산 당근에서 착안 · 국내 가을 당근 사용",
      "season": "쓰켄섬 봄 수확 체험 · 국내 가을 당근 11월부터 수확",
      "note": "오키나와 관광정보가 소개하는 쓰켄섬 당근 수확 체험은 3~5월입니다. 한국에서는 11월부터 수확하는 국내 가을 작형 당근을 쓰며, 다른 작형의 당근으로도 만들 수 있습니다."
    },
    "cookingTime": 25,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "OKINAWA / NINJIN SHIRISHIRI",
    "visualCaption": "당근채의 주황빛과 달걀의 노란빛, 섬의 물결을 떠올리는 선",
    "keywords": [
      "오키나와",
      "시리시리",
      "당근",
      "참치",
      "달걀",
      "덮밥"
    ],
    "ingredientGroups": [
      {
        "title": "장보기와 사용량",
        "items": [
          "당근 2개 → 손질한 것 300g",
          "달걀 한 팩 → 3개",
          "물담금 참치 1캔 → 물을 뺀 살 100g",
          "즉석밥 2개 또는 지은 밥 2공기 → 총 400g",
          "식용유 10mL, 물 30mL, 양조간장 10mL, 후추 약간",
          "쪽파 1단 → 10g"
        ]
      }
    ],
    "steps": [
      {
        "title": "당근 채 썰기",
        "description": "당근을 씻어 곱게 채 썹니다. 달걀은 풀고 참치는 물기를 뺍니다. 쪽파는 송송 썰고 밥을 따뜻하게 준비합니다."
      },
      {
        "title": "당근 볶아 부드럽게 익히기",
        "description": "팬에 식용유를 두르고 중불에서 당근을 3분 볶습니다. 물 30mL를 넣어 뚜껑을 덮고 중약불에서 3~4분 익힌 뒤 뚜껑을 열어 남은 물기를 날립니다."
      },
      {
        "title": "참치와 달걀 섞기",
        "description": "참치와 간장을 넣고 섞습니다. 푼 달걀을 부어 주걱으로 천천히 접으며 익힙니다. 달걀이 묻은 가장 두꺼운 부분이 71°C 이상이고 흐르는 달걀이 없을 때까지 익힙니다."
      },
      {
        "title": "밥 위에 담기",
        "description": "따뜻한 밥을 두 그릇에 나누고 당근볶음을 올립니다. 쪽파와 후추를 뿌려 냅니다."
      }
    ],
    "substitutions": [
      "가느다란 채칼이 없으면 칼로 2~3mm 폭으로 썹니다.",
      "기름에 담긴 참치를 쓰면 기름을 충분히 빼고 팬에 넣는 식용유는 절반으로 줄입니다."
    ],
    "tips": [
      "팬에 당근을 펼쳐 볶으면 고르게 익습니다.",
      "참치와 간장의 짠맛을 고려해 간장을 나눠 넣습니다."
    ],
    "publishedAt": "2026-11-16",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "일본 농림수산성 · 당근 시리시리",
        "url": "https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/47_13_okinawa.html"
      },
      {
        "label": "오키나와 관광정보 · 쓰켄섬 당근",
        "url": "https://www.okinawastory.jp/about/around_area/tsuken"
      },
      {
        "label": "농촌진흥청 · 당근 재배 작형",
        "url": "https://www.nongsaro.go.kr/portal/ps/psb/psby/vodPlay.ps?mvpNo=334"
      },
      {
        "label": "미국 식품안전정보 · 달걀 조리 온도",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      },
      {
        "label": "미국 외식업협회 · 2026 음식 전망",
        "url": "https://restaurant.org/research-and-media/research/research-reports/whats-hot-food-beverage-trends/"
      }
    ],
    "palette": {
      "from": "#faecd0",
      "mid": "#eda35f",
      "to": "#c9856c",
      "ink": "#492b25"
    }
  },
  {
    "slug": "mekong-inspired-canh-chua",
    "title": "메콩풍 파인애플 대구 깐쭈아",
    "country": "vietnam",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "파인애플과 토마토가 새콤달콤한 국물에 가을무와 대구를 익힙니다. 밥을 곁들여 두 사람이 먹는 따뜻한 저녁입니다.",
    "culturalNote": "깐쭈아까는 베트남 남부의 새콤한 생선국입니다. 타마린드를 쓰는 배합에서 아이디어를 얻어, 국내 가정에서는 라임즙으로 산미를 내고 대구와 무를 사용합니다.",
    "localTable": {
      "region": "베트남 · 메콩 삼각주 떤프억",
      "ingredient": "떤프억 지역 파인애플에서 착안 · 국내 가을무",
      "season": "베트남 파인애플 연중 공급 · 국내 가을무 11월 수확",
      "note": "베트남은 파인애플 수확 시기를 분산합니다. 한국에서는 수입산 손질 파인애플을 쓰고, 11월에 수확하는 국내 가을무로 국물 맛을 보탭니다."
    },
    "cookingTime": 35,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "MEKONG / CANH CHUA",
    "visualCaption": "노란 파인애플과 붉은 토마토, 메콩 물길에서 따온 겹물결",
    "keywords": [
      "베트남",
      "메콩",
      "깐쭈아",
      "대구",
      "파인애플",
      "생선국"
    ],
    "ingredientGroups": [
      {
        "title": "장보기 단위와 사용량",
        "items": [
          "손질 대구 1팩 → 300g",
          "손질 파인애플 1팩 → 150g",
          "토마토 2개 → 220g",
          "무 1개 → 150g",
          "라임 1개 → 즙 15~25mL",
          "액젓 1병 → 15mL, 설탕 4g, 물 650mL",
          "쪽파 1단 → 15g, 밥 2공기 → 360g"
        ]
      }
    ],
    "steps": [
      {
        "title": "재료 손질",
        "description": "냉동 대구는 냉장 해동하고 큰 가시를 확인한 뒤 4등분합니다. 무는 5mm 두께로, 파인애플과 토마토는 한입 크기로 썹니다."
      },
      {
        "title": "과일과 무로 국물 내기",
        "description": "물 650mL에 무를 넣어 10분 끓입니다. 파인애플, 토마토, 액젓과 설탕을 넣고 중불로 5분 더 끓입니다."
      },
      {
        "title": "대구 넣고 익히기",
        "description": "대구를 넣고 국물이 약하게 끓도록 불을 줄입니다. 5~8분을 기준으로 익히되, 두꺼운 조각의 중심이 63°C에 도달했는지 확인합니다."
      },
      {
        "title": "라임즙 넣고 밥과 내기",
        "description": "불을 끄고 라임즙 15mL를 섞은 뒤 맛을 보고 더합니다. 쪽파를 올리고 밥과 함께 냅니다."
      }
    ],
    "substitutions": [
      "라임 대신 레몬즙 15mL부터 넣습니다.",
      "대구 대신 명태 순살을 같은 양 사용하고 중심을 63°C까지 익힙니다."
    ],
    "tips": [
      "생선을 넣은 뒤 국물을 세게 젓지 않으면 살이 덜 부서집니다.",
      "생대구에 닿은 도마와 칼은 세척한 뒤 쪽파나 다른 바로 먹는 재료를 손질합니다."
    ],
    "publishedAt": "2026-11-14",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "베트남 국영방송 · 깐쭈아의 국물과 재료",
        "url": "https://vov.gov.vn/vietnamese-sweet-and-sour-soup-listed-among-top-84-sea-seafood-dishes-dtnew-861356"
      },
      {
        "label": "베트남 산업무역부 · 떤프억 파인애플 재배",
        "url": "https://thuongmaibiengioimiennui.gov.vn/san-xuat-tieu-thu/2022/12/huyen-tan-phuoc-tien-giang-mo-hinh-san-xuat-chuyen-canh-khom-mang-lai-qua-kinh-te-cao"
      },
      {
        "label": "베트남 정부 · 파인애플 연중 출하 계획",
        "url": "https://asemconnectvietnam.gov.vn/default.aspx?ID1=2&ID8=129559&ZID1=14"
      },
      {
        "label": "농촌진흥청 · 11월 가을무",
        "url": "https://www.nongsaro.go.kr/mfood/kfi/foodMonth/view?cntntsNo=207815&code=&dtlCode=2&menuId=PS03924&month=11&tabCode=1"
      },
      {
        "label": "미국 식품안전정보 · 생선 가열 기준",
        "url": "https://www.foodsafety.gov/blog/safe-selection-and-handling-fish-and-shellfish"
      },
      {
        "label": "미국 외식업협회 · 2026 음식 전망",
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"
      }
    ],
    "palette": {
      "from": "#faeabe",
      "mid": "#e4ab69",
      "to": "#c97b63",
      "ink": "#482b27"
    }
  },
  {
    "slug": "savoie-inspired-tartiflette",
    "title": "사부아풍 감자 치즈 타르티플레트",
    "country": "france",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "포슬한 감자와 볶은 양파, 베이컨에 브리를 얹어 노릇하게 굽습니다. 산뜻한 잎채소 샐러드를 곁들여 두 사람이 나눕니다.",
    "culturalNote": "르블로숑 생산자 협회는 사부아의 타르티플레트를 1980년대에 등장한 요리로 소개합니다. 이 레시피는 르블로숑 대신 브리를 쓰는 가정용 응용입니다.",
    "localTable": {
      "region": "프랑스 · 사부아",
      "ingredient": "사부아 르블로숑과 감자 · 가정에서는 브리와 국내 감자",
      "season": "사부아의 겨울 식탁 · 제주·남부 해안 가을 감자 11월 수확",
      "note": "겨울은 사부아에서 이 요리를 즐기는 계절입니다. 국내 농촌진흥청 달력에서 제주·남부 해안 가을 감자는 11월 상순~하순에 수확하며, 매장에는 다른 작형과 저장 감자도 유통됩니다."
    },
    "cookingTime": 50,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "SAVOIE / TARTIFLETTE",
    "visualCaption": "감자의 금빛과 녹은 치즈의 크림색, 사부아 산등성이를 떠올리는 겹선",
    "keywords": [
      "프랑스",
      "사부아",
      "타르티플레트",
      "감자",
      "브리",
      "그라탱"
    ],
    "ingredientGroups": [
      {
        "title": "오븐구이 · 장보기와 사용량",
        "items": [
          "감자 3~4개 → 껍질 벗긴 것 500g",
          "양파 1개 → 120g",
          "베이컨 1팩 → 100g",
          "브리 1팩 → 125g",
          "무염 채소 육수 또는 물 50mL, 후추 약간"
        ]
      },
      {
        "title": "곁들일 샐러드",
        "items": [
          "샐러드 채소 1봉 → 80g",
          "올리브유 10mL, 레몬즙 5mL"
        ]
      }
    ],
    "steps": [
      {
        "title": "감자를 먼저 익히기",
        "description": "오븐을 200°C로 예열합니다. 감자를 1.5cm 두께로 썰어 끓는 물에서 8~10분 삶습니다. 가운데에 포크가 거의 들어가면 물을 빼고 2분간 김을 날립니다."
      },
      {
        "title": "양파와 베이컨 볶기",
        "description": "베이컨과 양파를 썰어 중불에서 6~8분 볶습니다. 베이컨의 포장 가열 지침에 따라 충분히 익히고 육수 50mL를 넣어 팬 바닥을 긁으며 2분 끓입니다."
      },
      {
        "title": "브리를 얹어 굽기",
        "description": "내열 용기에 감자와 양파·베이컨을 고루 담고 후추를 뿌립니다. 브리를 얇게 썰어 위에 올린 뒤 200°C에서 18~22분 굽습니다. 치즈가 녹고 감자 중심까지 포크가 부드럽게 들어가면 꺼냅니다."
      },
      {
        "title": "한 김 식혀 샐러드와 내기",
        "description": "5분 두었다가 두 접시에 나눕니다. 씻어 물기를 뺀 채소를 올리브유와 레몬즙에 가볍게 버무려 곁들입니다."
      }
    ],
    "substitutions": [
      "브리 대신 같은 양의 카망베르를 써도 좋습니다.",
      "훈연 베이컨 대신 가열 조리용 햄을 쓸 수 있으며 포장 안내에 따라 익힙니다."
    ],
    "tips": [
      "베이컨과 치즈의 간을 고려해 감자에 소금은 따로 넣지 않습니다.",
      "남은 음식은 얕은 용기에 나눠 2시간 안에 냉장합니다. 주변 온도가 32°C를 넘으면 1시간 이내에 넣고, 다시 먹을 때는 중심까지 74°C로 데웁니다."
    ],
    "publishedAt": "2026-11-13",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "르블로숑 생산자 협회 · 타르티플레트의 역사",
        "url": "https://www.reblochon.fr/le-deguster/la-tartiflette/"
      },
      {
        "label": "르블로숑 생산자 협회 · 사부아식 배합",
        "url": "https://www.reblochon.fr/nos-recettes/tartiflette-reblochon-de-savoie/"
      },
      {
        "label": "농촌진흥청 · 감자 작형별 수확 달력",
        "url": "https://www.nongsaro.go.kr/portal/ps/psb/psbl/workScheduleDtl.ps?cntntsNo=30699&menuId=PS00087&sKidofcomdtySeCode=FC"
      },
      {
        "label": "미국 식품안전정보 · 남은 음식 보관과 재가열",
        "url": "https://www.foodsafety.gov/people-at-risk"
      },
      {
        "label": "미국 외식업협회 · 2026 음식 트렌드 전망",
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"
      }
    ],
    "palette": {
      "from": "#f7ecd3",
      "mid": "#e6bb75",
      "to": "#b78970",
      "ink": "#4a3027"
    }
  },
  {
    "slug": "holstein-inspired-pear-bean-stew",
    "title": "홀슈타인풍 배·그린빈 베이컨 스튜",
    "country": "germany",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "훈연 베이컨 국물에 배를 끓여 단맛을 내고, 푹 삶은 그린빈과 포슬한 감자를 곁들입니다.",
    "culturalNote": "슐레스비히홀슈타인 주정부는 조리용 배와 그린빈, 훈연 돼지고기를 함께 익혀 감자와 내는 늦여름 요리를 소개합니다. 국내 배와 베이컨으로 만드는 가정용 응용입니다.",
    "localTable": {
      "region": "독일 · 슐레스비히홀슈타인",
      "ingredient": "조리용 배와 그린빈",
      "season": "현지 늦여름 식탁 · 국내 배는 품종별 가을 수확",
      "note": "현지에서는 단단한 조리용 배를 씁니다. 국내 신고의 대표 수확기는 9월 하순~10월 상순이며, 11월에는 유통되는 저장 배도 사용할 수 있습니다. 국내 배는 쉽게 무르므로 마지막에 넣습니다."
    },
    "cookingTime": 45,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "HOLSTEIN / PEAR & BEANS",
    "visualCaption": "배의 크림색, 그린빈의 초록, 훈연 베이컨의 갈색과 북독일 해안에서 따온 물결",
    "keywords": [
      "독일",
      "홀슈타인",
      "배",
      "그린빈",
      "베이컨",
      "스튜"
    ],
    "ingredientGroups": [
      {
        "title": "장보기 단위와 사용량",
        "items": [
          "배 1개 → 껍질과 씨를 뺀 과육 200g",
          "냉동 그린빈 1봉 → 200g",
          "베이컨 1팩 → 150g",
          "감자 2~3개 → 350g",
          "양파 1개 → 80g",
          "국물용 물 550mL, 삶는 물 별도, 후추 약간"
        ]
      }
    ],
    "steps": [
      {
        "title": "그린빈과 감자 삶기",
        "description": "그린빈을 넉넉한 끓는 물에 넣고 다시 끓기 시작한 뒤 30분 이상 삶습니다. 제품 표시가 더 길면 그 시간을 따르고 삶은 물은 버립니다. 별도 냄비에서 한입 크기로 썬 감자를 15~20분 삶아 물을 뺍니다.",
        "tip": "그린빈은 생으로 맛보거나 짧게 데치는 정도로 끝내지 않습니다."
      },
      {
        "title": "베이컨 국물 만들기",
        "description": "그린빈이 익는 동안 냄비에 베이컨과 양파를 넣어 중불에 5분 볶습니다. 물 550mL를 붓고 10분 끓입니다. 베이컨은 포장에 적힌 가열 지침대로 충분히 익힙니다."
      },
      {
        "title": "배와 그린빈 넣기",
        "description": "배를 2cm 두께로 썰어 베이컨 국물에 넣고 5~7분 끓입니다. 익혀 건진 그린빈을 넣고 2분 더 끓인 뒤 후추로 마무리합니다."
      },
      {
        "title": "감자와 함께 담기",
        "description": "삶은 감자를 두 그릇에 나누고 배와 베이컨, 그린빈을 얹어 국물을 끼얹습니다."
      }
    ],
    "substitutions": [
      "냉동 그린빈 대신 생 그린빈을 같은 양 쓰고 동일하게 충분히 삶습니다.",
      "신고 대신 단단한 국내 배를 쓰고 익는 상태에 따라 시간을 줄입니다."
    ],
    "tips": [
      "베이컨의 염도가 달라 소금은 완성한 뒤 필요할 때만 넣습니다.",
      "배가 익으면 가장자리가 반투명해집니다. 오래 끓이면 국물에서 부서지니 마지막에 넣으세요."
    ],
    "publishedAt": "2026-11-12",
    "relatedStorySlugs": [],
    "sources": [
      {
        "url": "https://www.schleswig-holstein.de/DE/landesportal/land-und-leute/typisch-sh/die-traditionelle-norddeutsche-kueche/deftiges/_documents/birnen_bohnen_speck",
        "label": "슐레스비히홀슈타인 주정부 · 배, 콩, 훈연 돼지고기"
      },
      {
        "url": "https://www.nihhs.go.kr/usr/nihhs/news_Press_view.do?dataNo=100000785514",
        "label": "국립원예특작과학원 · 국내 배 품종과 수확기"
      },
      {
        "url": "https://www.bfr.bund.de/assets/01_Ver%C3%B6ffentlichungen/BfR2GO_englisch/bfr2go-issue-1-2025_en.pdf",
        "label": "독일 연방위해평가원 · 그린빈의 충분한 가열"
      },
      {
        "url": "https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/",
        "label": "미국 외식업협회 · 2026 음식 트렌드 전망"
      },
      {
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures",
        "label": "미국 식품안전정보 · 돼지고기 조리 온도"
      }
    ],
    "palette": {
      "from": "#f3e9c9",
      "mid": "#c3ce9e",
      "to": "#91aaac",
      "ink": "#303c32"
    }
  },
  {
    slug: "nagano-inspired-pumpkin-oyaki", title: "나가노풍 단호박 오야키와 맑은 두부국", country: "japan", category: "main", experienceStatus: "researched",
    summary: "단호박을 거칠게 으깨 미소로 간하고, 얇게 편 밀가루 반죽 안에 감쌉니다. 팬에서 양면에 구운 자국을 낸 뒤 찌면 피는 쫀득하고 속은 포슬합니다. 따뜻한 두부국과 함께 한 사람 앞에 세 개씩 담습니다.",
    culturalNote: "신슈 오야키는 집마다 피와 소, 익히는 방법이 다릅니다. 일본 농림수산성이 기록한 굽고 찌는 방식을 따르고, 소는 한국 마트의 단호박으로 만들었습니다. 두부국은 한 끼로 즐기기 위해 더한 곁들임입니다.",
    localTable: { region: "일본 · 나가노현 신슈 산간과 지노시 이토카야", ingredient: "신슈의 가을 호박 소 · 가정에서는 시판 단호박 사용", season: "이토카야 호박 수확: 9월 상순~11월 하순", note: "나가노현 지노시의 이토카야 호박은 옅은 청색 껍질과 포슬한 살이 특징입니다. 한국에서는 이 품종을 찾을 필요 없이 손질한 단호박을 씁니다. 제주 노지 터널재배의 경우 6월 하순~7월에 수확해 후숙하므로, 11월 매장 판매 시점과 수확 시기는 다를 수 있습니다." },
    cookingTime: 110, servings: 2, difficulty: "보통", visualLabel: "SHINSHU / PUMPKIN OYAKI", visualCaption: "노릇한 밀가루 피와 단호박 속의 주황빛, 신슈 산등성이에서 따온 겹선",
    keywords: ["일본", "나가노", "신슈", "오야키", "おやき", "단호박", "미소", "두부국"],
    ingredientGroups: [
      { title: "오야키 6개 · 장보기 단위와 사용량", items: ["단호박 1개 또는 손질 팩 1개 → 씨와 껍질을 뺀 살 270g", "중력분 1봉 → 반죽 180g과 덧가루 최대 10g", "미소 작은 통 1개 → 12g, 식용유 1병 → 8ml", "소금 1g, 미지근한 물 115~125ml"] },
      { title: "맑은 두부국 2그릇과 도구", items: ["두부 1모 → 200g, 마른 다시마 1봉 → 3g", "대파 1대 → 10g, 양조간장 1병 → 5~10ml", "국물용 물 500ml, 찜기용 물 별도", "뚜껑 있는 찜기, 넓은 팬, 작은 국냄비, 면포 또는 종이호일"] },
    ],
    steps: [
      { title: "반죽을 만들어 한 시간 쉬게 하기", description: "중력분 180g에 소금 1g을 섞고 미지근한 물 115ml를 부어 한 덩이로 모읍니다. 마른 가루가 남으면 물을 조금씩 더합니다. 5분간 치댄 뒤 마르지 않게 덮어 60분 둡니다.", tip: "생밀가루와 생반죽은 맛보지 않습니다. 반죽을 만진 손과 도구는 완성 음식에 닿기 전에 씻습니다." },
      { title: "단호박을 쪄서 미소 소 만들기", description: "반죽이 쉬는 동안 씻어 손질한 단호박을 2cm 크기로 썹니다. 김 오른 찜기에 넣고 12~15분, 포크가 쉽게 들어갈 때까지 찝니다. 꺼내 거칠게 으깨 미소 12g을 섞고 넓은 접시에 펼쳐 식힙니다.", tip: "소가 질면 팬에서 약불로 잠시 저어 수분을 날립니다. 숟가락으로 떴을 때 흐르지 않아야 반죽에 담기 쉽습니다." },
      { title: "여섯 개로 나눠 가장자리 오므리기", description: "반죽과 식은 소를 각각 여섯 등분합니다. 덧가루를 가볍게 뿌린 뒤 반죽 한 덩이를 지름 10~11cm로 펴고 가장자리만 얇게 늘립니다. 소를 올리고 둘레를 모아 꼭 붙인 뒤 두께 2~2.5cm로 납작하게 누릅니다." },
      { title: "양면을 굽고 속까지 찌기", description: "팬에 기름 8ml를 얇게 펴고 오므린 면부터 중약불에 2~3분씩 양면을 굽습니다. 종이호일을 한 개 크기로 잘라 받쳐 김 오른 찜기에 간격을 두고 놓습니다. 뚜껑을 덮고 15~18분 찝니다.", tip: "가장 두꺼운 한 개를 갈라 접힌 피까지 익었는지 봅니다. 밀가루처럼 하얗고 끈끈한 생반죽이 보이면 몇 분 더 찝니다. 겉의 구운 색만으로 익힘을 판단하지 않습니다." },
      { title: "찌는 동안 맑은 두부국 끓이기", description: "작은 냄비에 다시마 3g과 물 500ml를 넣고 중약불로 데웁니다. 끓기 직전에 다시마를 건지고 두부를 2cm 크기로 썰어 넣습니다. 약하게 3~4분 끓인 뒤 송송 썬 대파와 간장 5ml를 넣고, 싱거우면 간장을 조금 더합니다." },
      { title: "노릇한 면을 위로 올려 담기", description: "오야키를 집게로 꺼내 한 김 식힙니다. 두 접시에 세 개씩 담고 두부국을 나눕니다. 한 개를 반으로 갈라 뜨거운 김을 먼저 보내면 주황빛 소와 피의 얇은 경계가 잘 보입니다." },
    ],
    substitutions: ["손질한 냉동 단호박도 270g 사용합니다. 포장 안내에 맞게 익힌 뒤 물기를 충분히 날립니다.", "미소 대신 집된장은 6g부터 넣어 맛을 봅니다. 된장의 염도와 콩알 크기에 따라 속맛이 달라집니다.", "대파 대신 쪽파 10g을 쓰거나 다시마 대신 무염 채소 육수 500ml를 씁니다."],
    tips: ["총 110분에는 반죽 휴지 60분이 포함됩니다. 기다리는 동안 소를 만들면 굽고 찌는 시간을 따로 확보할 수 있습니다.", "밀·대두 알레르기가 있다면 밀가루·된장·간장·두부의 성분 표시를 확인합니다.", "남은 오야키와 국은 얕은 용기에 나눠 2시간 이내에 4°C 이하로 냉장합니다. 실내가 32°C보다 더우면 1시간 이내에 넣고, 먹을 때는 중심까지 74°C로 재가열합니다."],
    publishedAt: "2026-11-05", relatedStorySlugs: [], sources: Object.values(oyakiSources), palette: { from: "#f7e7c9", mid: "#e3ad61", to: "#ae8e92", ink: "#48332e" },
  },
  {
    slug: "massachusetts-inspired-clam-chowder", title: "매사추세츠풍 바지락 감자 차우더", country: "usa", category: "main", experienceStatus: "researched",
    summary: "바지락을 삶아 거른 국물에 감자를 부드럽게 익히고 우유와 크림을 더합니다. 조갯살의 감칠맛, 포슬한 감자, 베이컨의 은은한 훈연 향을 빵과 함께 즐기는 두 사람의 저녁입니다.",
    culturalNote: "매사추세츠를 포함한 뉴잉글랜드 해안의 클램 차우더에서 영감 받은 가정용 응용입니다. 현지 조개와 국내 바지락은 같은 품종으로 보지 않습니다. 바지락·시판 베이컨·우유·크림의 배합은 만나의 식탁이 제안하며 특정 식당의 공식 레시피를 재현한 것은 아닙니다.",
    localTable: { region: "미국 · 매사추세츠 노스쇼어의 해안 식문화에서 영감", ingredient: "조개 · 감자 · 우유 → 국내 바지락과 감자로 응용", season: "미국 북동부 저장용 감자 9월 중순~10월 수확", note: "SARE의 미국 북동부 감자 수확 달력을 참고했습니다. 국내 고랭지 여름감자는 보통 8월 중순~9월 하순, 가을작형은 주로 11월에 수확하므로 현지 달력과 구분합니다. 국내에서는 여러 작형과 저장 유통 감자를 활용합니다. 바지락의 10월 제철을 뜻하지 않으며 차우더도 가을에만 먹는 음식은 아닙니다." },
    cookingTime: 55, servings: 2, difficulty: "보통", visualLabel: "MASSACHUSETTS / CLAM CHOWDER", visualCaption: "차우더의 크림빛과 감자의 옅은 금빛, 매사추세츠 해안을 떠올리는 푸른 물결",
    keywords: ["미국", "매사추세츠", "뉴잉글랜드", "클램차우더", "바지락", "감자", "크림수프", "저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "마트 장보기 · 구매 단위 → 2인분 사용량", items: ["해감 완료 표시가 있는 살아 있는 껍데기 바지락 400g 팩 2개 → 총 800g", "감자 1봉 또는 중간 크기 2~3개 → 껍질 제거 후 350g", "양파 1개 → 100g, 셀러리 1봉 → 50g", "베이컨 1팩 → 60g, 우유 1팩 → 300ml", "무가당 동물성 생크림 소포장 → 80ml, 식사용 빵 → 160g"] },
      { title: "집에 있는 재료·도구", items: ["무염버터 10g, 중력분 15g", "조개 삶을 물 1L부터 · 조개가 잠기도록 보충, 거른 국물은 400ml만 사용", "후추 약간, 소금 0~1g · 완성 후 간을 보고 조절", "파슬리 2g(선택), 농도 조절용 물 최대 100ml", "냄비 2개, 촘촘한 체와 깨끗한 여과 천, 계량컵, 식품용 온도계"] },
    ],
    steps: [
      { title: "채소와 조개를 따로 준비", description: "채소를 흐르는 물에 씻고 감자는 1.5cm 주사위 모양으로, 양파·셀러리는 잘게 썹니다. 베이컨은 1cm 폭으로 썹니다. 바지락은 포장 지침에 따라 세척하고 깨졌거나 입이 벌어진 것은 버립니다. 생조개에 닿은 손과 도구를 씻습니다.", tip: "55분은 해감이 끝난 바지락 기준입니다. 추가 해감이 필요한 제품은 포장 안내를 따르고 그 시간은 별도로 잡습니다. 조개·우유·크림은 사용할 때까지 냉장합니다." },
      { title: "조개를 충분히 삶고 국물 거르기", description: "냄비에 물 1L를 끓이고 바지락을 넣습니다. 조개가 잠기도록 필요하면 끓는 물을 보충합니다. 조개 입이 열리면 3~5분 더 끓이고, 끝까지 열리지 않은 것은 버립니다. 건져 잠깐 식힌 뒤 살을 발라 깨끗한 그릇에 담습니다.", tip: "삶은 국물을 잠시 가라앉혀 바닥의 모래는 남기고 체와 여과 천으로 거릅니다. 400ml만 계량하며 짜면 일부를 물로 바꿔 총 400ml로 맞춥니다. 익힌 살은 덮어 냉장해 마지막에 넣습니다." },
      { title: "베이컨과 채소로 고소한 바탕 만들기", description: "다른 냄비에 버터와 베이컨을 넣어 중약불로 2분 볶습니다. 양파·셀러리를 넣고 5분 더 볶아 부드럽게 합니다. 밀가루 15g을 뿌려 1분 저으며 볶되 갈색으로 태우지 않습니다." },
      { title: "조개 국물에 감자 익히기", description: "계량한 국물 400ml를 조금씩 부으며 밀가루를 풉니다. 감자를 넣고 끓으면 중약불로 낮춥니다. 뚜껑을 비스듬히 덮고 15~18분, 포크가 쉽게 들어갈 때까지 익힙니다. 중간에 바닥을 저어 눌어붙지 않게 합니다." },
      { title: "우유와 조갯살을 더해 크림빛으로", description: "우유 300ml와 생크림 80ml를 붓고 약불에서 저으며 약 5분 데웁니다. 익힌 조갯살을 넣고 전체가 74°C 이상이 되도록 고르게 저으며 다시 데웁니다. 너무 되직하면 물을 조금씩 보충하고 후추와 소금으로 마무리합니다.", tip: "조개 국물과 베이컨에 염분이 있어 소금은 마지막에 맛을 보고 넣습니다. 세게 펄펄 끓이거나 오래 졸이면 우유가 분리되고 조갯살이 질겨질 수 있습니다." },
      { title: "따뜻한 빵과 한 끼로 담기", description: "수프를 마무리하는 동안 빵을 마른 팬이나 토스터에서 노릇하게 데웁니다. 차우더를 두 그릇에 나누고 선택한 파슬리를 올립니다. 한 사람당 빵 80g을 곁들여 바로 먹습니다." },
    ],
    substitutions: ["셀러리가 없으면 양파를 50g 더 사용합니다. 특유의 산뜻한 향은 줄어듭니다.", "생크림 80ml 대신 우유 80ml를 더 넣을 수 있습니다. 가벼운 농도가 되므로 익은 감자 몇 조각을 으깨 풀어 주세요.", "베이컨을 빼면 버터를 5g 더 넣고 채소를 볶습니다. 훈연 향과 짠맛이 줄어 마지막 간을 다시 맞춥니다.", "장보기 포장은 예시입니다. 이마트 등 매장의 바지락 판매 형태·해감 여부·중량·재고를 확인하고, 채집한 조개 대신 정상 유통되는 식용 조개를 사용합니다."],
    tips: ["조개류·우유·밀 및 베이컨의 알레르기 표시를 확인합니다. 살아 있는 조개를 충분히 삶는 단계는 국물 거르기로 대체할 수 없습니다.", "남은 음식은 얕은 용기에 나눠 2시간 이내 4°C 이하로 냉장합니다. 기온이 32°C를 넘으면 1시간 이내 냉장하고, 다시 먹을 때는 중심까지 74°C로 재가열합니다.", "조개가 열린 모습, 국물을 거르는 장면, 우유가 섞이며 바뀌는 색, 감자와 조갯살이 담긴 국자를 촬영하면 조리 흐름이 잘 보입니다.", "표지는 재료의 색과 매사추세츠 해안에서 영감 받은 그림입니다. 실제 음식 사진이나 전통 문양의 재현은 아닙니다."],
    publishedAt: "2026-10-31", relatedStorySlugs: [], sources: Object.values(clamChowderSources), palette: { from: "#f1e9d9", mid: "#bdd1d5", to: "#7796a8", ink: "#294653" },
  },
  {
    slug: "hong-kong-inspired-radish-cake", title: "홍콩풍 무떡구이와 달걀 채소 한 접시", country: "hong-kong", category: "main", experienceStatus: "researched",
    summary: "달큼하게 익힌 무채와 멥쌀가루를 쪄서 굳힌 뒤, 도톰하게 썰어 노릇하게 굽습니다. 새우와 표고의 감칠맛을 담은 무떡에 달걀과 청경채를 곁들이는 두 사람의 저녁입니다.",
    culturalNote: "홍콩의 광둥식 딤섬 로박고에서 영감 받은 가정용 응용입니다. 중국식 소시지와 관자 대신 건새우·생표고를 쓰고, 국내 무와 건식 멥쌀가루에 맞춰 구성했습니다. 현지 식당의 공식 배합은 아니며 달걀·청경채 곁들임은 한 끼를 위한 추가 구성입니다.",
    localTable: { region: "홍콩 · 중서구의 딤섬 식탁에서 영감", ingredient: "무 · 멥쌀가루 · 건새우 · 표고버섯", season: "국내 가을무 10~11월 수확 활용", note: "국내 가을무는 보통 10~11월 수확하며 지역에 따라 폭이 넓습니다. 홍콩의 일본무 재배 안내는 9월 하순~12월 파종, 약 70일 후 수확으로 서로 다른 달력입니다. 국내 판매 무를 사용하며 무의 다른 작형과 저장 유통, 재배 표고의 연중 공급도 구분합니다." },
    cookingTime: 240, servings: 2, difficulty: "보통", visualLabel: "HONG KONG / LO BAK GO", visualCaption: "무의 크림빛, 구운 면의 금빛과 붉은 도자기를 떠올리는 격자",
    keywords: ["홍콩", "중서구", "로박고", "무떡", "딤섬", "가을무", "건새우", "저녁"],
    ingredientGroups: [
      { title: "마트에서 살 재료 · 2인분 사용량", items: ["무 1개 또는 절단 팩 → 껍질 제거 후 600g", "무가당 건식 멥쌀가루 1봉 → 120g · 찹쌀가루·습식 떡가루 제외", "옥수수전분 1봉 → 15g · 옥수숫가루와 구분", "작은 건새우 1봉 → 20g, 생표고 1팩 → 질긴 밑동 제거 후 80g", "달걀 1팩 → 4개, 청경채 1봉 → 200g, 쪽파 1봉 → 10g"] },
      { title: "양념과 도구", items: ["식용유 총 25ml · 틀 2ml, 속재료 5ml, 떡 13ml, 달걀 5ml", "소금 1g, 설탕 3g, 흰후추 약간", "무 익힐 물 50ml, 반죽은 무 국물과 찬물을 합해 180ml", "찍는 소스: 진간장 15ml + 식초 10ml + 물 10ml", "찜기, 약 18cm 사각 금속 틀, 종이호일, 채칼, 계량컵, 식품용 온도계"] },
    ],
    steps: [
      { title: "무채와 속재료 준비", description: "무와 채소를 흐르는 물로 씻습니다. 무는 가늘게 채 썰고 표고는 5mm로 다집니다. 건새우는 헹궈 물에 10분 불린 뒤 물을 버리고 잘게 썹니다. 틀에 종이호일을 깔고 기름 2ml를 바릅니다.", tip: "틀 안의 반죽 두께는 3cm 이하로 합니다. 채칼은 손 보호대를 쓰고, 찜기에 들어가는 내열 금속 틀을 고르세요." },
      { title: "무를 부드럽게 익히고 국물 계량", description: "팬에 무채와 물 50ml를 넣고 뚜껑을 덮어 중약불로 10~12분 익힙니다. 국물을 따라 따로 받고 무는 남깁니다. 국물에 찬물을 보태 총 180ml로 맞춰 미지근하게 식힙니다. 국물이 많으면 180ml만 사용합니다." },
      { title: "멥쌀 반죽에 감칠맛 더하기", description: "빈 팬에 기름 5ml를 두르고 표고와 건새우를 3~4분 볶아 물기를 날립니다. 볼에 멥쌀가루·전분·계량한 국물·소금·설탕·후추를 고르게 풉니다. 익힌 무와 볶은 재료를 섞어 틀에 담고 윗면을 평평하게 합니다.", tip: "생가루 반죽은 맛보지 않습니다. 찹쌀가루로 바꾸면 늘어나는 성질이 달라져 같은 떡이 되지 않습니다." },
      { title: "증기로 속까지 충분히 찌기", description: "김이 오른 찜기에 틀을 놓고 뚜껑을 덮어 45~50분 찝니다. 물이 줄면 옆으로 끓는 물을 보충합니다. 중심에 찌른 꼬치에 젖은 가루 반죽이 묻으면 5~10분 더 찌고 재확인합니다. 중심도 74°C 이상인지 확인합니다." },
      { title: "얕은 틀에서 식혀 냉장으로 굳히기", description: "틀을 식힘망에 15~20분 두어 김을 빼고 덮개를 느슨하게 덮어 4°C 이하 냉장고에 넣습니다. 약 2시간, 중심까지 차갑고 단단해질 때까지 굳힙니다. 아직 무르면 냉장을 더 한 뒤 꺼내 1cm 두께로 자릅니다.", tip: "상온에서 완전히 차가워질 때까지 기다리지 않습니다. 조리 후 2시간 이내, 기온 32°C 초과 시 1시간 이내 냉장하세요. 이 단계까지 전날 준비할 수도 있습니다." },
      { title: "겉은 노릇하게, 속은 뜨겁게", description: "팬에 기름 13ml를 나눠 두르고 떡을 두 번에 나눠 굽습니다. 중약불에서 면마다 약 3분씩, 뒤집개로 받쳐 뒤집습니다. 가장 두꺼운 조각 중심이 74°C 이상이 되도록 더 익힙니다. 갈색 표면만 보고 재가열을 끝내지 않습니다." },
      { title: "달걀과 청경채를 더해 저녁으로", description: "떡을 굽는 동안 청경채를 끓는 물에 2~3분 데쳐 물기를 뺍니다. 별도 팬에 남은 기름 5ml로 달걀 4개를 흰자와 노른자까지 단단하게 익힙니다. 떡·채소·달걀을 두 접시에 나누고 쪽파와 따로 섞은 소스를 조금씩 곁들입니다." },
    ],
    substitutions: ["생표고는 같은 무게의 양송이로 바꿀 수 있습니다. 건새우를 생략하면 버섯을 30g 늘리되 해산물의 감칠맛은 달라집니다.", "청경채 대신 데친 브로콜리를 곁들여도 좋습니다. 멥쌀가루는 물이나 소금이 들어가지 않은 건식 제품을 확인하세요.", "구매 단위는 예시이며 이마트 등 매장의 재고·포장 중량은 방문 시 확인합니다."],
    tips: ["총 4시간에는 찜과 냉장 2시간이 포함됩니다. 냉장고와 틀에 따라 굳는 시간이 더 필요할 수 있으며, 미리 만든 떡은 마지막 구이와 곁들임만 준비합니다.", "새우·달걀·대두·밀 알레르기 성분을 확인하세요. 남은 떡은 얕은 밀폐 용기에 냉장하고 먹을 만큼만 꺼내 중심 74°C까지 재가열합니다.", "무채, 틀에 담는 반죽, 식힌 단면, 뒤집을 때의 금빛 표면을 차례로 촬영하면 조리 변화가 잘 보입니다.", "표지는 재료와 홍콩의 식탁에서 영감 받은 그림입니다. 실제 음식 사진이나 전통 문양의 재현은 아닙니다."],
    publishedAt: "2026-10-29", relatedStorySlugs: [], sources: Object.values(radishCakeSources), palette: { from: "#f4ecdd", mid: "#d7b885", to: "#c77e68", ink: "#49342e" },
  },
  {
    slug: "vaud-inspired-leek-potato-sausage", title: "보주풍 대파 감자 스튜와 소시지", country: "switzerland", category: "main", experienceStatus: "researched",
    summary: "버터에 부드럽게 볶은 대파와 감자를 푹 익혀 되직하게 만듭니다. 달큼한 파와 포슬한 감자 위에 따뜻한 소시지를 얹어, 빵이나 밥 없이도 든든한 두 사람의 저녁을 차립니다.",
    culturalNote: "스위스 보주 지역의 파페 보두아에서 영감 받은 가정용 응용입니다. 현지 리크와 양배추가 들어간 특산 소시지 대신 국내 대파와 완전히 익힌 돼지고기 소시지를 씁니다. 화이트와인·육수 대신 물, 크렘 프레슈 대신 생크림을 사용하므로 현지 맛이나 산지 인증을 그대로 재현한 요리는 아닙니다.",
    localTable: { region: "스위스 · 보주, 레만호 주변의 식탁", ingredient: "현지 리크·감자·양배추 소시지 → 국내 대파·감자·가열 소시지", season: "현지 가을~봄 식탁 · 국내 가을 대파로 응용", note: "보주 주정부는 파페를 주로 9월 중순~4월에 먹는다고 안내합니다. 스위스 리크 자체는 생산자협회 기준 연중 공급됩니다. 국내 농촌진흥청의 외대파 봄 재배 자료는 작형에 따른 수확을 10월~이듬해 4월로 설명합니다. 이는 모든 대파의 유일한 수확기가 아니며, 국내 대파·감자의 구매 시기와 현지 음식의 계절은 구분합니다." },
    cookingTime: 45, difficulty: "쉬움", servings: 2, visualLabel: "VAUD PAPET TABLE", visualCaption: "감자의 크림색과 소시지의 적갈색, 레만호에서 영감 받은 푸른 물결", keywords: ["스위스", "보주", "파페보두아", "Papet vaudois", "대파", "감자스튜", "소시지", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["감자 1봉 또는 중간 크기 3~4개 → 껍질 제거 후 500g", "대파 1봉 → 뿌리·질긴 겉잎을 뺀 흰 부분과 연녹색 부분 250g", "완전히 익힌 돼지고기 소시지 1팩 → 240g · 가열제품 표시 확인, 생소시지 제외", "양파 1개 → 80g, 무염버터 1팩 → 10g", "무가당 동물성 생크림 소포장 → 40ml · 휘핑해 단맛을 넣은 제품 제외"] },
      { title: "양념·물·도구", items: ["사과식초 1병 또는 집에 있는 식초 → 5ml, 후추 약간, 소금 0~1g · 마지막에 간을 보고 조절", "스튜용 물 300ml + 농도 조절용 최대 100ml, 소시지 팬용 물 30ml", "디종 머스터드 10g(선택) · 소시지 옆에 따로 곁들이기", "뚜껑 있는 지름 20~22cm 냄비, 작은 팬과 뚜껑, 포크·주걱 · 재가열 시 식품용 온도계"] },
    ],
    steps: [
      { title: "대파의 겹 사이까지 깨끗하게", description: "감자와 대파를 흐르는 물로 씻습니다. 대파는 길게 반 갈라 겹 사이 흙을 씻어 내고 1cm 폭으로 썹니다. 감자는 껍질을 벗겨 2cm 크기로, 양파는 잘게 썹니다. 소시지와 크림은 사용할 때까지 냉장합니다.", tip: "채소에 세제를 쓰지 않습니다. 대파의 진녹색 질긴 잎은 따로 보관해 다른 요리에 쓰고, 이 스튜에는 흰 부분과 연녹색 부분을 계량합니다." },
      { title: "태우지 않고 파의 단맛 끌어내기", description: "냄비에 버터 10g을 녹이고 양파와 대파를 넣습니다. 중약불에서 6~7분 저으며 부드럽게 볶습니다. 갈색이 나기 시작하면 불을 낮추고 계량한 물에서 한 큰술을 덜어 넣습니다.", tip: "불맛을 내는 볶음이 아니라 파가 부드럽고 달큼해지도록 익히는 단계입니다." },
      { title: "감자와 함께 뚜껑 덮어 익히기", description: "감자와 남은 스튜용 물을 넣고 끓입니다. 뚜껑을 덮어 중약불에서 20~25분 익힙니다. 중간에 한두 번 바닥을 저어 주고, 물이 말라붙으면 보충용 물을 30ml씩 더합니다. 감자에 포크가 쉽게 들어갈 때까지 익힙니다." },
      { title: "완전히 익힌 소시지는 별도 팬에", description: "감자가 익는 동안 소시지를 2cm 두께로 썰어 작은 팬에 물 30ml와 넣습니다. 뚜껑을 덮고 중약불에서 5~7분 뒤집어 가며 가운데까지 뜨겁게 데웁니다. 뚜껑을 열어 남은 물을 날리고 약 1분 가볍게 굽습니다. 제품에 별도 가열 지시가 있으면 그 방법과 시간을 우선합니다.", tip: "이 단계는 완전히 익힌 가열제품용입니다. 생소시지에 같은 시간을 적용하지 않습니다. 포장이 비가식성인지도 확인해 제거합니다." },
      { title: "감자 일부만 으깨 되직하게", description: "감자가 무르게 익으면 뚜껑을 열고 약 1/3을 포크로 으깹니다. 생크림 40ml를 넣고 약불에서 2~3분 저어, 주걱으로 그은 자국이 잠시 남는 농도로 맞춥니다. 묽으면 조금 더 졸이고 뻑뻑하면 보충용 물을 조금 넣습니다.", tip: "전부 갈지 않아야 감자 덩어리와 부드러운 대파의 식감이 함께 남습니다. 팬 크기와 화력에 따라 수분량을 조절하세요." },
      { title: "산미를 더하고 따뜻한 두 접시로", description: "불을 끈 뒤 사과식초 5ml와 후추를 넣습니다. 소시지가 짭짤하므로 함께 맛보고 소금은 1g 이내로 조절합니다. 스튜를 두 접시에 나누고 소시지를 반씩 올립니다. 선택한 머스터드는 옆에 따로 내어 조금씩 곁들입니다." },
    ],
    substitutions: ["리크를 구할 수 있다면 대파 대신 손질한 리크 300g을 쓸 수 있습니다. 질긴 진녹색 잎을 빼고 부드러워질 때까지 익히며, 대파와 향·섬유질이 같지는 않습니다.", "무가당 생크림 40ml 대신 우유 60ml를 넣어 약불에서 조금 더 졸일 수 있습니다. 질감은 가벼워집니다. 사과식초 대신 일반 양조식초 3ml부터 넣어 맛을 조절하세요.", "돼지고기 소시지 대신 완전히 익힌 닭고기 소시지 240g을 같은 제품 안내에 맞춰 데울 수 있습니다. 생소시지와 현지 양배추 소시지는 별도의 조리법이 필요하므로 그대로 바꾸지 않습니다.", "머스터드는 생략할 수 있습니다. 재료는 일반적인 마트 상품을 기준으로 하며 특정 이마트 지점의 취급·재고·포장량은 구매 전에 확인하세요."],
    tips: ["총 45분은 감자를 익히는 동안 소시지를 데우는 기준입니다. 버터·크림에는 우유가 포함되며 소시지와 머스터드의 알레르기 성분도 포장에서 확인합니다.", "남은 음식은 얕은 용기에 나누어 2시간 이내 4°C 이하에 냉장합니다. 기온이 32°C를 넘으면 1시간 이내에 넣고, 다시 먹을 때는 물을 조금 더해 중심 74°C까지 고르게 데웁니다. 개봉한 소시지·크림은 제품의 냉장 및 사용 기한 지시를 따릅니다.", "표지의 일러스트와 푸른 물결은 음식과 레만호에서 영감 받은 시각적 해석입니다. 실제 음식 사진이나 전통 문양의 재현을 뜻하지 않습니다."],
    publishedAt: "2026-10-28", relatedStorySlugs: [], sources: Object.values(papetSources), palette: { from: "#f6efdf", mid: "#d8b6a0", to: "#9dbbc8", ink: "#344a57" },
  },
  {
    slug: "puglia-inspired-broccoli-anchovy-pasta", title: "풀리아풍 브로콜리 앤초비 파스타", country: "italy", category: "main", experienceStatus: "researched",
    summary: "브로콜리와 짧은 파스타를 함께 삶아 마늘·앤초비 오일에 버무립니다. 부드럽게 으깬 채소가 면에 붙고, 마지막에 뿌린 노릇한 빵가루가 바삭함을 더하는 두 사람의 저녁입니다.",
    culturalNote: "풀리아의 오레키에테 콘 레 치메 디 라파에서 영감 받은 가정용 응용입니다. 현지의 치메 디 라파와 브로콜리는 서로 다른 채소입니다. 여기서는 국내 브로콜리와 짧은 건조 파스타를 쓰므로 현지 채소의 쌉싸름함이나 생면의 식감을 그대로 재현하지는 않습니다.",
    localTable: { region: "이탈리아 · 풀리아, 바리의 채소 파스타에서 얻은 영감", ingredient: "현지 치메 디 라파 → 국내 브로콜리로 응용", season: "현지 가을·겨울 채소와 국내 가을 브로콜리", note: "풀리아의 치메 디 라파는 일반적으로 9월 말~5월 유통되고 11~3월 물량이 많습니다. 품종과 지역에 따라 시기는 달라집니다. 국내 브로콜리는 농촌진흥청 작형표에서 가을재배 수확을 9~11월로 안내하며 봄·여름·겨울 재배도 구분합니다. 국내 구매 시 원산지와 신선도를 확인하고, 브로콜리를 가을에만 구할 수 있는 채소로 보지는 않습니다." },
    cookingTime: 30, difficulty: "쉬움", servings: 2, visualLabel: "PUGLIA BROCCOLI PASTA", visualCaption: "파스타의 크림색과 빵가루의 금빛, 풀리아 해안의 푸른색을 떠올리는 격자", keywords: ["풀리아", "바리", "브로콜리", "앤초비", "치메디라파응용", "빵가루파스타", "가을채소", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["푸실리 또는 콘킬리에 건조 파스타 1봉 → 200g · 포장 권장 조리 시간 9~12분 제품 기준", "브로콜리 1~2송이 → 굵은 껍질을 제거한 줄기와 꽃봉오리 합계 350g", "바로 먹을 수 있는 오일 절임 앤초비 필레 1캔 또는 1병 → 기름 뺀 살 25g · 생멸치·마른 멸치·액젓 제외", "마늘 1통 → 3쪽(15g), 무가당 마른 빵가루 1봉 → 25g", "레몬 1개 → 즙 5ml(선택) · 산뜻하게 마무리하는 가정용 추가 재료"] },
      { title: "양념·삶는 물·도구", items: ["올리브유 30ml · 빵가루용 5ml + 소스용 25ml", "고추 플레이크 0.5g(선택), 물 1.5L와 소금 6g · 면 삶기용", "삶은 물 150ml를 덜어 두고 소스에 필요한 만큼 사용", "큰 냄비, 넓은 팬, 체와 계량컵, 나무주걱"] },
    ],
    steps: [
      { title: "물을 올리고 브로콜리 손질", description: "냄비에 물 1.5L를 올립니다. 브로콜리를 흐르는 물로 씻고 손상된 부분을 제거합니다. 꽃봉오리는 2cm 크기로 나누고 줄기는 질긴 겉껍질을 벗겨 3~4mm 두께로 썹니다. 마늘은 얇게 썰고 앤초비는 잘게 자릅니다.", tip: "채소에 비누나 세제를 쓰지 않습니다. 앤초비는 바로 먹을 수 있는 오일 절임 제품의 보관·사용 기한을 확인하세요." },
      { title: "빵가루부터 노릇하게", description: "팬에 올리브유 5ml와 빵가루 25g을 넣고 중약불에서 2~3분 저어 연한 금빛으로 볶습니다. 바로 별도 그릇으로 옮겨 식힙니다.", tip: "팬에 두면 잔열로 탈 수 있습니다. 빵가루는 먹기 직전 올려 바삭함을 남깁니다." },
      { title: "면과 채소를 같은 냄비에", description: "끓는 물에 소금 6g과 파스타 200g을 넣습니다. 포장 권장 시간보다 1분 먼저 건질 예정으로 타이머를 맞추고, 건지기 5분 전에 브로콜리를 넣습니다. 예를 들어 10분 제품은 면을 4분 삶은 뒤 채소를 넣어 5분 더 삶습니다. 건지기 전에 삶은 물 150ml를 덜어 둡니다.", tip: "마지막 팬 조리까지 합쳐 면을 익힙니다. 브로콜리는 줄기에 포크가 쉽게 들어갈 정도가 좋습니다. 단단하면 채소만 조금 더 삶고 면은 먼저 건집니다." },
      { title: "약불에 앤초비를 풀어", description: "면이 삶아지는 동안 같은 팬에 나머지 올리브유 25ml와 마늘을 넣고 약불에서 약 2분 향을 냅니다. 앤초비와 선택한 고추 플레이크를 넣어 주걱으로 부수며 1분 볶습니다. 면이 준비될 때까지 불을 끕니다.", tip: "마늘을 진한 갈색으로 태우지 않습니다. 앤초비가 짭짤하므로 소스에 소금을 미리 더하지 않습니다." },
      { title: "브로콜리 일부를 으깨 버무리기", description: "건진 면과 브로콜리, 삶은 물 60ml를 팬에 넣고 중불에서 1~2분 버무립니다. 브로콜리의 1/3 정도를 주걱으로 으깨 면에 붙입니다. 너무 뻑뻑하면 남겨 둔 물을 20ml씩 보충하고 면에 딱딱한 심이 남지 않게 마무리합니다.", tip: "오일과 삶은 물이 섞여 면을 얇게 감싸는 정도면 됩니다. 국물이 많이 남으면 조금 더 졸이고, 간은 완성 직전에 확인합니다." },
      { title: "두 접시에 담아 바삭하게", description: "불을 끄고 선택한 레몬즙 5ml를 섞습니다. 두 접시에 나누어 담고 볶은 빵가루를 반씩 뿌려 바로 먹습니다. 채소 조각과 면, 빵가루를 한입에 함께 담아 보세요." },
    ],
    substitutions: ["푸실리·콘킬리에 대신 건조 오레키에테 200g을 쓸 수 있습니다. 어떤 면이든 포장 시간을 기준으로 채소 투입 시점을 조절합니다. 생면은 삶는 시간이 달라 채소를 먼저 익혀야 합니다.", "앤초비가 없으면 기름 뺀 캔 참치 80g을 마늘 오일에 넣고 완성 직전 소금으로 간합니다. 앤초비 특유의 감칠맛과 염도는 달라지는 응용입니다.", "냉동 브로콜리 350g도 가능합니다. 제품의 가열 안내를 우선하여 별도로 익힌 뒤 마지막 팬 단계에 넣습니다. 생채소보다 쉽게 부서질 수 있습니다.", "고추 플레이크와 레몬즙은 생략할 수 있습니다. 앤초비와 빵가루 등 상품의 취급 여부·포장량은 매장마다 다르므로 확인하고 구매하세요."],
    tips: ["총 30분은 물을 끓이는 동안 손질하고 면을 삶는 동안 소스를 준비하는 기준입니다. 앤초비는 생선, 일반 파스타와 빵가루는 밀을 포함하므로 알레르기 성분을 확인합니다.", "남은 음식은 얕은 용기에 나누어 2시간 이내 4°C 이하에 냉장합니다. 기온이 32°C를 넘으면 1시간 이내에 넣고, 다시 먹을 때는 물을 조금 더해 중심 74°C까지 고르게 데웁니다. 개봉한 앤초비는 제품의 냉장·보관 기한 지시를 따릅니다.", "표지의 그림과 푸른 격자는 재료·지역 풍경에서 영감 받은 시각적 해석입니다. 실제 음식 사진이나 인증된 전통 문양을 뜻하지 않습니다."],
    publishedAt: "2026-10-26", relatedStorySlugs: [], sources: Object.values(broccoliPastaSources), palette: { from: "#f5eddd", mid: "#dfc486", to: "#7aa5b1", ink: "#34444b" },
  },
  {
    slug: "nanchang-inspired-rice-powder-steamed-pork", title: "난창풍 고구마 쌀가루 돼지고기찜", country: "china", category: "main", experienceStatus: "researched",
    summary: "노릇하게 볶아 굵게 간 쌀을 삼겹살에 입히고 고구마 위에 얹어 찝니다. 구수한 쌀옷이 육즙을 머금고, 아래의 고구마는 달큼하게 익는 두 사람의 가을 저녁입니다.",
    culturalNote: "중국 장시성 난창의 쑹후 미펀러우와 펀정러우에서 영감 받은 가정용 응용입니다. 국내 멥쌀과 간장으로 배합하고 고구마를 바닥에 깔았습니다. 현지의 입하 풍습과는 별도로 고구마 수확기를 활용한 구성이며, 특정 전승자의 배합을 그대로 재현한 것은 아닙니다.",
    localTable: { region: "중국 · 장시성 난창, 쑹후의 찜 문화", ingredient: "쌀을 입힌 돼지고기 · 장시성의 가을 고구마", season: "가을 고구마 수확을 활용한 응용", note: "장시성 재배 안내는 고구마 수확 시작을 10월 상·중순으로 설명합니다. 국내 보통재배 고구마는 농촌진흥청 기준 9월 하순~10월 중순 수확하며 지역·재배 방식에 따라 달라집니다. 이 레시피는 국내 판매 고구마를 쓰고, 저장 고구마·쌀·돼지고기를 가을에만 구할 수 있는 재료로 보지는 않습니다." },
    cookingTime: 120, difficulty: "보통", servings: 2, visualLabel: "NANCHANG FEN ZHENG ROU", visualCaption: "볶은 쌀의 금빛과 고구마 껍질의 자주색, 곡물과 찜 식탁에서 영감 받은 쌀알 무늬", keywords: ["난창", "장시성", "쑹후", "펀정러우", "분증육", "粉蒸肉", "고구마", "쌀가루찜", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["껍질 없는 냉장 삼겹살 구이용 1팩 → 300g · 두께 5~7mm, 대패·양념육 제외", "고구마 1봉 또는 중간 크기 2개 → 손질 후 300g", "멥쌀 1봉 또는 집에 있는 백미 → 마른 쌀 60g · 즉석밥·찹쌀가루 제외", "생강 작은 팩 → 8g, 대파 1봉 → 30g, 마늘 1통 → 2쪽(10g)", "브로콜리 1송이 → 손질 후 150g, 즉석밥 200g 1개 → 두 사람에게 반씩"] },
      { title: "양념·찜 도구", items: ["양조간장 20ml, 맛술 15ml, 설탕 4g, 고춧가루 2g, 참기름 5ml, 후추 약간", "물 60ml + 쌀옷 보정용 10~20ml, 찜기 바닥용 물과 보충용 뜨거운 물", "팔각 1/2개(선택) · 쌀을 볶을 때만 쓰고 분쇄 전 제거", "마른 곡물 분쇄 가능한 믹서 또는 절구, 뚜껑 있는 찜기, 지름 20~22cm의 찜용 내열 접시, 집게와 식품용 중심온도계"] },
    ],
    steps: [
      { title: "양념해 냉장하는 동안 준비", description: "생강과 마늘은 다지고 대파는 잘게 썹니다. 별도 도마에서 삼겹살을 길이 5cm로 잘라 간장·맛술·설탕·고춧가루·참기름·후추, 생강·마늘, 대파 20g과 버무려 20분 냉장합니다.", tip: "남은 대파 10g은 고명입니다. 생고기에 닿은 손·도마·칼을 씻고 채소와 익힌 음식에 닿지 않게 합니다." },
      { title: "쌀을 볶아 굵은 모래처럼", description: "쌀 60g을 빠르게 헹궈 체에서 물기를 빼고 마른 팬에 넣습니다. 약불로 계속 저어 물기를 날린 뒤 연한 금빛과 구수한 향이 날 때까지 약 12~15분 볶습니다. 선택한 팔각은 마지막 3분만 넣었다가 건져 버립니다. 쌀을 식혀 0.5~1mm 안팎의 굵은 모래처럼 갑니다.", tip: "온전한 쌀알은 남기지 말고, 떡용 가루처럼 곱게 갈지도 않습니다. 분쇄기 사용 안내를 확인하고 뜨거운 쌀을 밀폐해 갈지 않습니다." },
      { title: "쌀옷을 촉촉하게, 고구마는 바닥에", description: "고구마를 씻어 상한 부분을 제거하고 껍질째 1cm 두께의 반달로 썹니다. 내열 접시 바닥에 깔고 물 20ml를 붓습니다. 고기에 간 쌀과 나머지 물 40ml를 섞어 5분 두었다가 마른 가루가 남으면 물 10~20ml를 더합니다. 고구마 위에 고기를 느슨하게 겹쳐 담습니다.", tip: "두꺼운 덩어리로 쌓지 말고 전체 높이를 4cm 이내로 합니다. 접시는 찜기 벽과 간격이 있어야 증기가 돌며, 음식에 물이 직접 닿지 않도록 받침 위에 올립니다." },
      { title: "증기로 천천히 부드럽게", description: "찜기 물을 먼저 끓인 뒤 접시를 넣고 뚜껑을 덮습니다. 증기가 꾸준히 오르는 중불에서 80~90분 찝니다. 20~30분마다 바닥 물을 살펴 부족하면 뜨거운 물을 옆으로 보충합니다.", tip: "냄비를 마른 채 가열하지 않습니다. 뚜껑은 얼굴 반대 방향으로 열고 장갑·집게를 사용합니다. 재료가 너무 건조해 보이면 표면에 뜨거운 물을 조금 뿌립니다." },
      { title: "중심과 쌀옷의 익힘 확인", description: "가장 두꺼운 고기와 접시 가운데가 74°C 이상인지 온도계로 확인합니다. 쌀옷에 딱딱한 알갱이가 없고 고기와 고구마가 젓가락으로 쉽게 갈라져야 합니다. 온도나 질감이 부족하면 물을 확인하고 10분씩 더 찝니다.", tip: "74°C는 이 혼합 찜 요리에 적용한 충분한 가열 기준입니다. 시간·겉색만으로 판단하지 않습니다. 마지막 8~10분 동안 씻은 브로콜리를 별도 냄비에서 쪄 곁들입니다." },
      { title: "고구마까지 떠서 두 사람의 접시로", description: "즉석밥을 제품 안내대로 데워 반씩 나눕니다. 깨끗한 도구로 고기와 고구마를 바닥부터 함께 떠서 담고 브로콜리·남은 대파를 곁들입니다. 고구마와 쌀옷에도 간이 배므로 추가 소스 없이 먼저 맛봅니다." },
    ],
    substitutions: ["삼겹살 대신 5~7mm 두께의 목살 300g을 사용할 수 있습니다. 지방이 적어 식감은 달라지며 쌀옷이 마르면 물을 조금 더합니다. 중심온도와 부드러움을 함께 확인합니다.", "팔각이 없으면 생략해도 됩니다. 맛술 대신 물 15ml를 사용하고, 매운맛이 부담스러우면 고춧가루를 빼세요.", "고구마 대신 감자 300g을 같은 두께로 써도 됩니다. 가을 고구마의 단맛은 사라집니다. 시판 찜용 쌀가루를 쓴다면 간이 없는 굵은 제품을 고르고 제품별 불림·가열 지시를 따릅니다."],
    tips: ["총 120분은 재우기와 쌀 볶기를 동시에 진행한 준비 약 25분, 찜 80~90분, 마무리를 포함합니다. 고기 두께와 찜기 성능에 따라 시간이 더 필요할 수 있습니다.", "생고기와 쌀옷 혼합물은 맛보지 않습니다. 남은 음식은 얕은 용기에 나눠 2시간 이내 4°C 이하에 냉장하고, 기온이 32°C를 넘으면 1시간 이내에 넣습니다. 다시 먹을 때 중심 74°C까지 고르게 데웁니다.", "매장별 재고·포장량은 다릅니다. 그림의 금빛·자주색과 쌀알 패턴은 재료·식문화에서 영감 받은 표현이며 실제 음식 사진이나 인증된 전통 문양이 아닙니다."],
    publishedAt: "2026-10-19", relatedStorySlugs: [], sources: Object.values(riceSteamedPorkSources), palette: { from: "#f7ead7", mid: "#d8b278", to: "#a16a7e", ink: "#48353a" },
  },
  {
    slug: "brittany-inspired-buckwheat-galette", title: "브르타뉴풍 햄·달걀 메밀 갈레트", country: "france", category: "main", experienceStatus: "researched",
    summary: "구수한 메밀 반죽을 얇게 굽고 햄·치즈·달걀을 담아 네 귀를 접습니다. 바삭한 가장자리와 따뜻한 속을 즐기는 브르타뉴풍 한 끼로, 두 사람 앞에 두 장씩 나눕니다.",
    culturalNote: "브르타뉴의 갈레트 콩플레트에서 영감 받은 가정용 응용입니다. 지역 관광청의 메밀 반죽과 햄·달걀·치즈 조합을 참고하되 국내 가루·프라이팬에 맞춰 배합했습니다. 달걀은 별도 팬에서 노른자까지 익혀 얹으며, 브르타뉴산 인증 재료로 만들었다는 뜻은 아닙니다.",
    localTable: { region: "프랑스 · 브르타뉴, 모르비앙의 식탁에서 얻은 영감", ingredient: "지역 메밀 · 햄 · 달걀 · 치즈", season: "브르타뉴 메밀의 가을 수확", note: "현지 생산자 단체는 브르타뉴 메밀을 9~10월에 수확한다고 설명합니다. 국내 메밀은 봄·가을 재배가 가능하며 지역·품종에 따라 일정이 다릅니다. 여기서는 국내에서 판매하는 저장·제분된 가루를 사용하므로 햇메밀 여부는 포장 표시로 확인합니다. 메밀가루와 햄·달걀·치즈를 가을에만 살 수 있는 재료로 보지는 않습니다." },
    cookingTime: 90, difficulty: "보통", servings: 2, visualLabel: "BRETAGNE GALETTE", visualCaption: "메밀의 회갈색과 달걀의 노랑, 브르타뉴 해안을 떠올리는 푸른 회색 물결", keywords: ["브르타뉴", "모르비앙", "갈레트콩플레트", "메밀갈레트", "햄달걀치즈", "가을수확", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분, 갈레트 4장", items: ["무가당 메밀가루 1봉 → 100g · 메밀 100% 가루 기준, 면·가당 믹스 제외", "달걀 1팩 → 총 5개(반죽 1개 약 50g + 속재료 4개)", "완전히 익힌 슬라이스 햄 1팩 → 120g · 생햄·생고기 제외", "에멘탈 또는 슈레드 모차렐라 치즈 1팩 → 80g", "무염버터 1팩 → 20g, 씻어 먹는 샐러드 채소 1봉 → 100g"] },
      { title: "반죽·양념·도구", items: ["찬물 230ml + 반죽 농도 조절용 10~30ml, 소금 1g", "식용유 10ml · 달걀과 햄 조리용, 후추 약간", "올리브유 10ml와 레몬즙 또는 식초 5ml · 샐러드용", "지름 26cm 안팎의 코팅 팬, 넓은 뒤집개, 달걀용 팬과 뚜껑, 거품기"] },
    ],
    steps: [
      { title: "메밀 반죽을 섞어 한 시간 쉬게", description: "메밀가루 100g과 소금 1g에 찬물 230ml를 조금씩 부으며 풉니다. 달걀 1개를 넣고 덩어리 없이 섞어 덮은 뒤 냉장고에서 60분 휴지합니다.", tip: "생가루와 생달걀이 든 반죽은 맛보지 않습니다. 휴지 뒤 다시 저어 국자에서 가늘게 흐르는지 보고, 되직하면 물을 10ml씩 최대 30ml 보충합니다." },
      { title: "속재료와 샐러드 준비", description: "햄은 먹기 좋게 나누고 치즈와 함께 각각 4등분합니다. 채소는 포장 안내대로 세척하고 물기를 뺍니다. 올리브유 10ml와 레몬즙 5ml를 섞되 채소에는 먹기 직전에 넣습니다.", tip: "반죽을 쉬게 하는 동안 준비하고, 햄·치즈·달걀은 조리 직전까지 냉장합니다. 햄과 치즈가 짭짤하므로 속재료에 소금을 더하지 않습니다." },
      { title: "얇게 펴서 네 장 굽기", description: "팬을 중불로 데우고 버터 20g을 네 번에 나누어 씁니다. 반죽의 1/4을 붓고 즉시 팬을 기울여 얇게 폅니다. 표면이 마르고 가장자리가 들릴 때까지 약 2분, 뒤집어 1분 더 익힙니다. 같은 방식으로 4장을 굽습니다.", tip: "익힌 갈레트는 깨끗한 접시에 겹쳐 덮어 두면 접기 쉽습니다. 갈라지면 다음 장은 물을 조금 보충하고, 팬이 차가워 붙으면 충분히 예열합니다. 속에 젖은 반죽이 남지 않게 굽습니다." },
      { title: "달걀과 햄을 따로 익히기", description: "별도 팬에 식용유 10ml를 나누어 두르고 달걀 4개를 두 개씩 부칩니다. 중약불에서 뚜껑을 덮고 필요하면 뒤집어 흰자와 노른자 모두 단단히 익힙니다. 햄도 팬에서 따뜻하게 데우되 제품의 가열 안내를 따릅니다.", tip: "달걀을 갈레트 위에서 서둘러 익히면 바닥만 탈 수 있어 따로 조리합니다. 반숙을 익힘 기준으로 삼지 않으며 생달걀에 닿은 손과 도구를 씻습니다." },
      { title: "치즈를 녹이고 네 귀 접기", description: "갈레트 한 장을 약불 팬에 놓고 치즈 20g과 햄 30g을 중앙에 펼칩니다. 치즈가 녹으면 익힌 달걀 하나를 올리고 네 가장자리를 안으로 접어 가운데 달걀이 보이는 사각형으로 만듭니다. 약 1분 더 데워 바로 옮기고 나머지도 완성합니다.", tip: "가장자리를 바삭하게 하려면 마지막 20~30초만 불을 조금 올립니다. 탄 냄새가 나기 전에 내려 주세요." },
      { title: "두 장씩 따뜻한 저녁으로", description: "샐러드에 준비한 드레싱을 버무립니다. 갈레트는 한 사람당 두 장씩, 후추와 샐러드를 곁들입니다. 먼저 완성한 장부터 먹거나, 순서대로 구워 따뜻하게 나누세요." },
    ],
    substitutions: ["메밀가루 100%가 없으면 성분이 메밀·밀가루인 무가당 혼합 가루 100g을 쓰고 물은 200ml부터 조절합니다. 메밀 향과 접히는 정도는 달라집니다.", "에멘탈 대신 모차렐라나 잘 녹는 슬라이스 치즈 80g을 쓸 수 있습니다. 햄·치즈의 염도를 먼저 확인하세요.", "햄 대신 양송이 200g을 잘게 썰어 기름 5ml에 수분이 사라질 때까지 볶아 넣어도 좋습니다. 생버섯을 그대로 넣지 않습니다.", "매장별 상품과 재고는 다릅니다. 메밀가루의 함량·원산지와 햄의 가열 여부를 포장에서 확인합니다."],
    tips: ["총 90분은 반죽 냉장 휴지 60분과 준비·팬 조리 약 30분을 포함합니다. 첫 장의 두께와 팬 온도를 보며 시간을 조절합니다.", "메밀 알레르기가 있으면 먹지 않습니다. 혼합 가루와 햄·치즈의 알레르기 표기도 확인하며, 이 레시피를 글루텐 프리로 표시하지 않습니다.", "완성 음식은 바로 먹고 남으면 2시간 이내에 얕은 용기로 나누어 4°C 이하에 냉장합니다. 실내가 32°C보다 더우면 1시간 이내, 다시 먹을 때는 중심 74°C까지 재가열합니다."],
    publishedAt: "2026-10-17", relatedStorySlugs: [], sources: Object.values(buckwheatGaletteSources), palette: { from: "#eee4d5", mid: "#c8b49b", to: "#7595a2", ink: "#303d46" },
  },
  {
    slug: "dithmarschen-inspired-cabbage-rolls", title: "디트마르셴풍 고기소 양배추말이", country: "germany", category: "main", experienceStatus: "researched",
    summary: "부드럽게 데친 양배추 잎에 촉촉한 고기소를 감싸 노릇하게 굽습니다. 육수에 뭉근히 익힌 롤과 포슬한 감자를 담아 독일 북해 지역의 가정식에서 영감 받은 저녁을 차립니다.",
    culturalNote: "디트마르셴의 양배추 음식 콜루라덴을 국내 재료로 만드는 가정용 응용입니다. 북해관광청의 조리 구성을 참고하되 돼지고기 다짐육만 쓰고 훈제 베이컨을 생략했습니다. 오븐 대신 뚜껑 팬, 밀가루 소스 대신 전분으로 마무리합니다.",
    localTable: { region: "독일 · 슐레스비히홀슈타인 북해 연안 디트마르셴", ingredient: "지역 양배추 · 고기소 · 감자", season: "현지 저장용 양배추의 가을 수확", note: "지역 생산자 Kohl Direkt는 저장용 양배추를 9월 말~11월 초 수확한다고 설명합니다. 한국농촌경제연구원은 국내 여름양배추를 8~10월, 가을양배추를 11~12월 출하로 구분합니다. 국내 판매 양배추를 사용하며 독일 수확기를 그대로 적용하지 않습니다. 봄·겨울 작형도 있어 가을 한정 재료는 아닙니다." },
    cookingTime: 75, difficulty: "보통", servings: 2, visualLabel: "DITHMARSCHEN KOHLROULADEN", visualCaption: "양배추의 크림빛과 구운 소스의 갈색, 북해의 회청색과 식탁의 리넨 선", keywords: ["디트마르셴", "콜루라덴", "Kohlrouladen", "양배추말이", "고기소", "감자", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["통양배추 1개(약 1~1.5kg) → 큰 잎 8장, 약 350~400g 사용 · 나머지는 보관", "양념하지 않은 돼지고기 다짐육 1팩 → 300g", "양파 1개 → 160g(고기소 80g·소스 80g), 감자 2~3개 → 껍질 제거 후 400g", "달걀 1개(껍질 제외 약 50g), 건식 빵가루 1봉 → 25g, 우유 1팩 → 40ml", "무가당 디종 또는 홀그레인 머스터드 1병 → 5g, 무염버터 1팩 → 10g"] },
      { title: "육수·양념·도구", items: ["물 400ml와 치킨스톡 제품 권장량의 절반 · 또는 저염 채소 육수 400ml", "식용유 15ml, 소금 2g(고기소)과 3g(감자 삶기), 후추 약간", "감자전분 5g + 찬물 15ml, 월계수 잎 1장(선택)", "양배추 데칠 물 약 2L, 감자 삶을 물 약 1L · 재료가 잠기도록 조절", "4L 이상 냄비·집게, 뚜껑 있는 깊은 팬, 요리용 면실 또는 나무꼬치 4개, 식품용 중심온도계"] },
    ],
    steps: [
      { title: "양배추 잎을 부드럽게 떼기", description: "양배추의 상한 겉잎을 제거하고 씻어 심을 도려냅니다. 큰 냄비의 끓는 물에 넣어 약 5~8분 데친 뒤 집게로 안전하게 꺼냅니다. 부드러워진 바깥 잎부터 떼고 단단하면 다시 잠깐 데쳐 큰 잎 8장을 준비합니다.", tip: "뜨거운 통을 손으로 잡지 않습니다. 잎의 두꺼운 줄기를 칼로 얇게 저며 펴고, 물기를 닦아 한김 식힙니다. 남은 양배추는 식혀 냉장해 다른 요리에 사용합니다." },
      { title: "부드러운 고기소 만들기", description: "빵가루 25g에 우유 40ml를 부어 5분 불립니다. 양파 160g은 잘게 썰어 반으로 나눕니다. 다짐육 300g·양파 80g·달걀·불린 빵가루·머스터드 5g·소금 2g·후추를 섞고 4등분합니다.", tip: "생고기와 달걀을 섞은 속은 맛보지 않습니다. 준비 중에는 냉장하고, 손과 도구를 씻어 익힌 음식과 구분합니다." },
      { title: "봉투처럼 접어 네 개 말기", description: "큰 잎 한 장에 작은 잎을 겹쳐 놓고 고기소 한 덩이를 아래쪽에 올립니다. 양옆을 접은 뒤 아래에서 위로 단단히 말아 길이 10cm 안팎의 롤 4개를 만듭니다. 요리용 면실로 묶거나 꼬치로 이음매를 고정합니다.", tip: "잎이 찢어지면 작은 잎으로 덧댑니다. 속을 너무 두껍게 뭉치지 말고 롤마다 크기를 비슷하게 맞춥니다." },
      { title: "겉면에 구운 향 입히기", description: "깊은 팬에 기름 15ml를 두르고 중불에서 이음매부터 3분, 뒤집어 3분가량 노릇하게 굽습니다. 남은 양파 80g을 빈 공간에 넣어 2분 볶습니다. 육수 400ml와 선택한 월계수 잎을 넣고 끓입니다." },
      { title: "덮어 익히며 감자 삶기", description: "팬 뚜껑을 덮고 약불로 30~35분 뭉근히 익히며 중간에 한 번 조심스럽게 뒤집습니다. 그동안 껍질 벗긴 감자를 3~4cm로 썰어 물 약 1L·소금 3g에 넣고 끓기 시작한 뒤 15~20분, 포크가 쉽게 들어갈 때까지 삶아 건집니다.", tip: "팬이 마르면 뜨거운 물을 조금 보충합니다. 두꺼운 롤의 고기소 중심이 74°C 이상인지 온도계로 확인하고 부족하면 더 익힙니다. 겉잎 색이나 시간만으로 판단하지 않습니다." },
      { title: "소스를 끼얹어 두 접시로", description: "익힌 롤을 깨끗한 접시에 옮겨 덮어 두고 면실·꼬치와 월계수 잎을 모두 제거합니다. 팬 국물에 전분 5g과 찬물 15ml를 섞어 조금씩 넣고 저으며 1분 끓입니다. 불을 끄고 버터 10g을 녹인 뒤 롤 두 개씩과 감자에 소스를 나눠 곁들입니다." },
    ],
    substitutions: ["돼지 다짐육 300g 대신 소·돼지 다짐육을 150g씩 섞어도 좋습니다. 속 중심 74°C 확인은 동일하게 합니다. 양념된 떡갈비 반죽은 간이 달라 그대로 대체하지 않습니다.", "디종·홀그레인 대신 일반 머스터드 5g을 사용하되 허니머스터드는 단맛이 달라집니다. 우유 대신 물 40ml로 빵가루를 불려도 됩니다.", "통양배추를 구하기 어렵다면 찢어지지 않은 큰 잎을 충분히 확보하세요. 1/4통 조각이나 채 썬 제품은 큰 롤을 만들기 어렵습니다. 감자전분 대신 옥수수전분 5g을 쓸 수 있습니다."],
    tips: ["75분은 냉장 다짐육·두 화구 기준이며 냉동 고기의 냉장 해동 시간은 별도입니다. 잎을 떼는 속도와 롤 두께에 따라 시간이 더 필요할 수 있습니다. 매장별 재고·포장량은 확인하세요.", "남은 롤·소스·감자는 얕은 용기에 소분해 2시간 안에 4°C 이하로 냉장합니다. 기온이 32°C를 넘으면 1시간 안에 넣습니다. 다시 먹을 때는 롤 속까지 74°C 이상으로 고르게 데웁니다.", "촬영은 잎 접기, 팬에서 노릇해지는 표면, 고기소가 드러나는 단면 순서로 담아 보세요. 표지와 리넨 선은 음식·지역에서 영감 받은 그림이며 실제 음식 사진이나 전통 문양이 아닙니다."],
    publishedAt: "2026-10-16", relatedStorySlugs: [], sources: Object.values(cabbageRollSources), palette: { from: "#f4eddf", mid: "#d8c598", to: "#8ca6b0", ink: "#413c35" },
  },
  {
    slug: "akita-inspired-kiritanpo-chicken-hotpot", title: "아키타풍 키리탄포 닭전골", country: "japan", category: "main", experienceStatus: "researched",
    summary: "따뜻한 밥을 으깨 빚고 노릇하게 구워, 닭고기와 우엉 국물에 담급니다. 구운 쌀의 고소함과 향긋한 미나리를 한 냄비에 담는 아키타풍 두 사람의 저녁입니다.",
    culturalNote: "아키타 북부 오다테·가즈노의 키리탄포 전골을 국내 재료로 풀어낸 가정용 응용입니다. 히나이 닭과 잎새버섯 대신 보통 닭다리살과 느타리를 쓰고, 꼬치·숯불 대신 프라이팬에 납작하게 구워 만듭니다.",
    localTable: { region: "일본 · 아키타 북부 오다테·가즈노", ingredient: "쌀 · 지역 닭고기 문화 · 우엉 · 버섯", season: "가을 햅쌀 수확 뒤 나누는 전골", note: "아키타에서는 햅쌀 수확 뒤 함께 나누는 음식으로 소개됩니다. 한국의 벼 수확기는 품종·출수 시기에 따라 다릅니다. 국내 햅쌀은 생산연도와 도정일을 확인하고 저장 쌀·즉석밥도 사용할 수 있습니다. 닭고기·재배 버섯·미나리를 가을에만 구할 수 있다는 뜻은 아닙니다." },
    cookingTime: 45, difficulty: "보통", servings: 2, visualLabel: "AKITA KIRITANPO NABE", visualCaption: "구운 밥의 금빛과 우엉의 갈색, 아키타 가을 들판을 떠올리는 쌀알 무늬", keywords: ["아키타", "키리탄포", "きりたんぽ鍋", "햅쌀", "닭전골", "우엉", "미나리", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["멥쌀 1봉 → 갓 지은 밥 400g 또는 흰 즉석밥 200~210g 2개 · 생쌀 무게가 아님", "뼈 없는 닭다리살 1팩 → 300g · 냉동 제품은 미리 냉장 해동", "생우엉 소포장 → 손질 후 60g · 조림용 양념 제품 제외", "느타리버섯 1팩 → 150g, 대파 1봉 → 80g", "재배 미나리 1봉 → 뿌리·시든 잎 제거 후 60g, 마른 다시마 1봉 → 5g"] },
      { title: "국물 양념과 도구", items: ["물 800ml, 양조간장 20ml와 추가 간용 5ml, 맛술 15ml, 후추 약간", "팬에 바를 식용유 1작은술(5ml) · 밥에는 별도 소금 없이", "코팅 팬, 2L 이상 냄비, 밥 으깰 주걱, 계량컵, 가는 탐침의 식품용 중심온도계"] },
    ],
    steps: [
      { title: "채소와 닭고기 따로 준비", description: "냄비에 물 800ml와 다시마 5g을 담가 둡니다. 씻은 우엉은 얇게 어슷 썰고, 느타리는 밑동을 잘라 찢습니다. 대파·미나리는 충분히 씻어 4cm로 썹니다. 닭고기는 별도 도마에서 3cm로 썰어 냉장 보관합니다.", tip: "생닭을 물에 씻어 주변에 튀기지 않습니다. 닭에 닿은 손·칼·도마를 씻고 밥을 빚는 도구와 구분합니다." },
      { title: "밥알을 남겨 으깨고 빚기", description: "갓 지은 밥이나 제품 안내대로 막 데운 즉석밥 400g을 볼에 넣습니다. 주걱으로 2~3분 눌러 절반쯤 으깹니다. 손에 닿아도 뜨겁지 않을 정도가 되면 깨끗한 손에 물을 묻혀 4등분하고 길이 10cm·두께 2cm 안팎의 납작한 막대로 단단히 빚습니다.", tip: "쌀가루 반죽처럼 매끈하게 갈지 않습니다. 밥알이 조금 남으면서 서로 붙어야 하며, 물은 손에만 가볍게 묻힙니다." },
      { title: "밥을 굽는 동안 국물 시작", description: "팬에 기름 5ml를 얇게 바르고 밥 막대를 중약불로 8~10분, 양면과 옆면을 돌려 노릇하게 굽습니다. 동시에 다시마 물을 데워 끓기 직전 다시마를 건지고, 끓으면 닭고기와 우엉을 넣습니다. 다시 끓어오르면 거품을 걷고 중약불로 10분 끓입니다.", tip: "밥은 껍질이 생긴 뒤 뒤집습니다. 두 화구를 쓰기 어렵다면 국물 조리 중 밥을 빚고 순차로 구우며 10분가량 여유를 둡니다." },
      { title: "버섯을 더하고 닭 익힘 확인", description: "국물에 느타리·대파·간장 20ml·맛술 15ml를 넣어 5~7분 더 끓입니다. 가장 두꺼운 닭고기 중심이 74°C 이상인지 온도계로 확인하고 부족하면 더 익힙니다. 국물이 너무 줄면 뜨거운 물을 조금 보충하고, 간을 본 뒤 간장 5ml 이내로 조절합니다." },
      { title: "구운 밥과 미나리는 마지막에", description: "구운 밥을 깨끗한 칼로 3등분해 냄비에 넣고 미나리를 올립니다. 다시 끓으면 중약불에서 2~3분 더 익힙니다. 국물을 위로 끼얹으며 미나리를 익히고 밥이 풀어지지 않도록 세게 젓지 않습니다." },
      { title: "향과 식감이 남을 때 나누기", description: "두 그릇에 구운 밥·닭고기·채소를 고르게 나눠 국물을 붓습니다. 후추를 조금 뿌려 곧바로 먹습니다. 밥이 이미 한 끼 분량 들어 있어 별도 공깃밥 없이 차려도 든든합니다." },
    ],
    substitutions: ["느타리 대신 잎새버섯이나 생표고 150g을 씁니다. 미나리가 없으면 씻은 시금치 60g을 마지막에 충분히 익혀 넣되 향은 달라집니다.", "우엉이 없으면 무 80g을 얇게 썰어 사용합니다. 우엉 특유의 흙내음 같은 향과 씹는 맛은 줄어듭니다.", "맛술 대신 물 15ml와 설탕 2g을 섞어 사용합니다. 양념된 닭갈비나 조린 우엉은 이 분량의 대체품이 아닙니다."],
    tips: ["45분은 준비된 밥·냉장 닭고기와 두 화구 기준입니다. 생쌀 취사·냉동 닭 해동 시간은 별도입니다. 햅쌀이 없어도 일반 멥쌀밥으로 만들 수 있으며 매장별 재고·포장량은 확인하세요.", "남으면 밥과 국물을 가능하면 나누어 얕게 소분합니다. 밥은 조리 뒤 1시간 안에 신속히 식혀 냉장하고 24시간 안에 먹습니다. 재가열은 한 번만, 중심까지 74°C 이상으로 합니다. 실온에 오래 둔 밥은 사용하지 않습니다.", "촬영은 밥을 빚는 손, 팬의 금빛 표면, 국물이 스미는 단면을 담아 보세요. 표지와 쌀알 무늬는 음식·지역에서 영감 받은 그림이며 실제 음식 사진이나 전통 문양이 아닙니다."],
    publishedAt: "2026-10-13", relatedStorySlugs: [], sources: Object.values(kiritanpoSources), palette: { from: "#f3e8d0", mid: "#d7b56d", to: "#a6684e", ink: "#493d32" },
  },
  {
    slug: "louisiana-inspired-shrimp-etouffee", title: "루이지애나풍 새우 에투페", country: "usa", category: "main", experienceStatus: "researched",
    summary: "버터와 밀가루를 볶은 고소한 루에 양파·셀러리·피망의 단맛을 더합니다. 통통한 새우와 걸쭉한 소스를 따뜻한 밥에 곁들이는, 루이지애나 남부에서 영감 받은 두 사람의 저녁입니다.",
    culturalNote: "루이지애나의 에투페를 국내 장보기로 풀어낸 가정용 응용입니다. 관광청의 가재 에투페 조리 구성을 참고하되 생새우와 파프리카 가루로 바꾸고 분량을 조절했습니다. 지역마다 루와 양념의 사용이 달라 특정 식당의 원조 배합으로 소개하지 않습니다.",
    localTable: { region: "미국 · 루이지애나 남부, 브로브리지와 연안", ingredient: "지역 새우 문화 · 양파 · 셀러리 · 초록 피망", season: "현지 여름~가을 새우와 국내 가을 대하", note: "Louisiana Direct Seafood는 현지 white shrimp가 주로 여름~가을에 나타난다고 설명합니다. 한국에서는 해수부가 가을 수산물로 소개한 대하를 활용할 수 있습니다. 서로 다른 새우의 어기를 동일하게 보지 않습니다. 냉동 흰다리새우도 대체 가능하며 판매 월이 어획 월을 뜻하지 않습니다." },
    cookingTime: 45, difficulty: "보통", servings: 2, visualLabel: "LOUISIANA SHRIMP ÉTOUFFÉE", visualCaption: "새우의 산호빛과 루의 갈색, 루이지애나 물가를 떠올리는 회청색 물결", keywords: ["루이지애나", "에투페", "étouffée", "새우", "대하", "루", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["냉동 생새우살 1봉 → 해동·물기 제거 후 350g · 자숙·양념 제품 제외", "양파 1개 → 120g, 셀러리 1봉 → 줄기 60g, 초록 피망 1개 → 씨 제거 후 80g", "마늘 소포장 → 2쪽(10g), 쪽파 1봉 → 15g, 레몬 1개 → 즙 10ml", "무염버터 1팩 → 30g, 중력분 1봉 → 25g", "무가당 파프리카 가루 1통 → 1작은술(2g), 치킨스톡 소포장 → 묽은 육수 450ml 분량", "즉석밥 200~210g 2개 또는 갓 지은 밥 400g"] },
      { title: "양념과 도구", items: ["육수: 물 450ml에 치킨스톡을 제품 권장량의 절반부터 풀기 · 소금은 완성 후 0~1g", "후추 약간, 고운 고춧가루 1/4작은술(약 0.5g, 선택)", "뚜껑 있는 깊은 팬, 주걱, 계량컵, 가는 탐침의 식품용 중심온도계"] },
    ],
    steps: [
      { title: "새우와 향채 준비", description: "새우는 제품 지침에 따라 미리 4°C 이하 냉장고에서 해동합니다. 남은 껍질·꼬리와 등 내장을 제거하고 물기를 닦아 냉장 보관합니다. 씻은 양파·셀러리·피망은 5mm 크기로, 마늘은 잘게 썹니다. 쪽파는 송송 썰어 흰 부분과 초록 부분을 나눕니다.", tip: "생새우에 닿은 손·칼·도마를 씻고 완성 음식용 도구와 구분합니다. 찬물 급속 해동은 새지 않는 봉지에 넣어 하고 해동 즉시 조리합니다." },
      { title: "버터와 밀가루로 연한 갈색 루", description: "깊은 팬에 버터 30g을 약불로 녹이고 밀가루 25g을 넣습니다. 중약불에서 바닥을 긁으며 5~8분 계속 저어 연한 캐러멜색을 만듭니다. 색이 빠르게 짙어지면 불을 낮춥니다.", tip: "검은 점이나 탄 냄새가 나면 새로 만듭니다. 뜨거운 루에 얼굴을 가까이 대지 않고 긴 주걱을 사용합니다." },
      { title: "세 가지 채소의 단맛 더하기", description: "양파·셀러리·피망을 루에 넣고 중약불로 5~6분 볶습니다. 채소가 숨이 죽으면 마늘과 쪽파 흰 부분을 넣어 1분 더 볶습니다. 바닥을 긁어 밀가루가 눌어붙지 않게 합니다." },
      { title: "육수를 나누어 넣고 뭉근히 끓이기", description: "물과 치킨스톡으로 준비한 육수 450ml를 세 번에 나눠 붓고 매번 덩어리 없이 저어 줍니다. 파프리카 가루 2g·후추와 선택한 고춧가루를 넣고 끓입니다. 약불로 낮춰 뚜껑을 비스듬히 덮고 12~15분 끓이며 중간에 젓습니다.", tip: "국물보다 걸쭉하되 주걱에서 흐르는 농도가 좋습니다. 너무 되면 물을 1~2큰술씩 보충합니다." },
      { title: "새우를 넣어 중심까지 익히기", description: "소스를 다시 보글보글 끓이고 생새우를 펼쳐 넣습니다. 중약불에서 4~6분, 크기에 따라 더 익힙니다. 두꺼운 살 중심이 63°C 이상이고 속까지 진주빛·불투명한지 확인합니다. 부족하면 더 가열하고 껍질 색이나 시간만으로 판단하지 않습니다." },
      { title: "따뜻한 밥 옆에 소스 담기", description: "밥은 제품 안내대로 데우거나 갓 지어 두 그릇에 나눕니다. 새우가 익으면 소스에 쪽파 초록 부분과 레몬즙 10ml를 섞고 맛을 봐 소금 0~1g으로 간합니다. 밥 옆에 에투페를 넉넉히 담아 곧바로 먹습니다." },
    ],
    substitutions: ["생대하를 쓰면 머리·껍질·꼬리 제거 후 살 350g을 맞춥니다. 통새우는 약 700g부터 준비하되 크기별 수율이 달라 손질 후 계량합니다.", "파프리카 가루가 없으면 고운 고춧가루 총 1/2작은술(약 1g)로 대체합니다. 매운맛은 달라지며 선택 양념을 중복해서 넣지 않습니다.", "셀러리가 없으면 대파 흰 부분 40g으로 바꿀 수 있습니다. 현지 향채 조합과 향은 달라집니다. 치킨스톡 대신 저염 채소 육수 450ml도 좋습니다."],
    tips: ["45분은 해동된 새우와 준비된 밥 기준입니다. 냉장 해동·생쌀 취사 시간은 별도이며 취사는 소스를 만들기 전에 시작합니다. 매장별 재고와 가격은 확인이 필요합니다.", "남은 소스와 밥은 따로 얕은 용기에 나눠 2시간 안에 4°C 이하로 냉장합니다. 기온이 32°C를 넘으면 1시간 안에 넣습니다. 재가열은 중심 74°C까지 하고 소스는 저어 고르게 데웁니다.", "촬영은 루의 색 변화, 육수를 부어 매끈해지는 순간, 흰 밥 곁에 담기는 산호빛 새우 순서로 담아 보세요. 표지와 물결은 음식·지역에서 영감 받은 그림이며 실제 음식 사진이나 전통 문양이 아닙니다."],
    publishedAt: "2026-10-12", relatedStorySlugs: [], sources: Object.values(shrimpEtouffeeSources), palette: { from: "#f4e7d5", mid: "#da9a83", to: "#91acb2", ink: "#543b31" },
  },
  {
    slug: "lucerne-inspired-alpine-macaroni", title: "루체른풍 감자 치즈 마카로니", country: "switzerland", category: "main", experienceStatus: "researched",
    summary: "포슬한 감자와 마카로니를 치즈로 감싸고 노릇한 양파를 올립니다. 루체른을 포함한 스위스 중부의 엘플러마그로넨에서 영감 받은, 가을 사과소스를 곁들이는 두 사람의 저녁입니다.",
    culturalNote: "감자·마카로니·치즈에 볶은 양파와 사과소스를 곁들이는 스위스 산지 음식의 가정용 응용입니다. 지역 치즈 대신 구하기 쉬운 고다·체더를 쓰고 오븐 없이 냄비에서 마무리합니다. 특정 식당의 원조 배합은 아닙니다.",
    localTable: { region: "스위스 · 중부 루체른 호수 권역", ingredient: "지역 치즈 문화 · 감자 · 사과", season: "가을 사과 수확기에서 얻은 영감", note: "스위스과일협회의 2024 자료는 사과·배 수확이 9월 중순 정점을 지나 10월 말까지 이어졌다고 설명합니다. 한국 사과는 품종별로 8~11월에 수확하며 저장 출하도 합니다. 오늘은 국내 사과를 사용하고, 감자·치즈의 판매 시기를 가을 수확으로 단정하지 않습니다." },
    cookingTime: 40, difficulty: "쉬움", servings: 2, visualLabel: "LUCERNE ALPINE MACARONI", visualCaption: "치즈의 크림색과 사과의 붉은빛, 알프스 산선을 떠올리는 부드러운 선", keywords: ["루체른", "엘플러마그로넨", "Älplermagronen", "감자", "치즈", "마카로니", "사과소스", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["마카로니 또는 짧은 파스타 1봉 → 마른 상태 160g · 삶는 시간 8~10분 제품 기준", "감자 1봉 또는 중간 크기 2개 → 껍질 제거 후 300g", "사과 1~2개 → 껍질·심·씨 제거 후 250g, 양파 1개 → 150g", "고다 또는 체더 자연치즈 1팩 → 100g · 곱게 갈거나 잘게 썰기", "우유 1팩 → 100ml, 무가당 동물성 생크림 소포장 → 50ml", "무염버터 1팩 → 15g, 레몬 1개 → 즙 10ml"] },
      { title: "기본 양념과 도구", items: ["식용유 1작은술(5ml), 후추 약간, 넛맥 한 꼬집(선택)", "사과소스용 물 60ml, 설탕 0~1작은술(4g) · 사과 맛을 보고 선택", "면·감자 삶을 물 1.5L와 소금 5g, 추가 간은 소금 0~1g", "작은 냄비, 면 냄비와 체, 양파용 팬, 뚜껑, 주걱 · 재가열 시 식품용 온도계"] },
    ],
    steps: [
      { title: "사과와 감자를 작게 준비", description: "사과와 감자를 씻고 껍질을 벗깁니다. 사과는 심·씨를 빼고 1.5cm로, 감자는 1cm 크기로 깍둑썰기합니다. 양파는 3mm 반달 모양으로 썰고 치즈는 곱게 갈거나 잘게 썹니다. 우유·크림·치즈는 쓸 때까지 4°C 이하에 둡니다." },
      { title: "작은 냄비에 사과소스 만들기", description: "사과 250g에 물 60ml와 레몬즙 10ml를 넣어 끓입니다. 뚜껑을 덮어 약불로 12~15분 익히고 중간에 저어 줍니다. 포크로 쉽게 으깨지면 굵게 으깨고 맛을 봅니다. 신맛이 강할 때만 설탕 4g 이내를 더합니다.", tip: "바닥이 마르면 물을 한 큰술씩 보충합니다. 사과소스는 치즈 냄비에 붓지 않고 작은 그릇에 따로 담습니다." },
      { title: "양파에 노릇한 가장자리 만들기", description: "사과가 익는 동안 팬에 버터 15g과 기름 5ml를 두릅니다. 양파를 펼쳐 중약불로 12~15분, 가끔 뒤집으며 노릇하게 볶아 덜어 둡니다. 검게 타기 전에 불을 낮춥니다.", tip: "이 버전은 밀가루 튀김옷 없이 볶아 고소한 가장자리와 부드러운 단맛을 냅니다." },
      { title: "감자와 마카로니 함께 삶기", description: "물 1.5L에 소금 5g을 넣고 끓입니다. 감자를 먼저 3분 삶고 마카로니를 넣어 제품 안내 시간만큼 삶습니다. 감자는 포크가 쉽게 들어가고 면은 단단한 심이 없어야 합니다. 익은 면·감자를 체에 밭치고 면수 100ml는 남깁니다.", tip: "면의 삶는 시간이 짧으면 감자를 더 먼저 넣습니다. 한쪽만 익으면 먼저 건져 두고 나머지를 더 익힙니다. 헹구지 않습니다." },
      { title: "뜨거운 유제품에 치즈 녹이기", description: "빈 면 냄비에 우유 100ml·크림 50ml를 넣어 가장자리가 보글거릴 때까지 데웁니다. 불을 아주 약하게 줄여 면·감자와 치즈를 넣고 부드럽게 섞습니다. 뚜껑을 덮어 1~2분 녹인 뒤 불을 끄고 후추·선택한 넛맥으로 향을 냅니다.", tip: "치즈를 넣고 팔팔 끓이면 기름이 분리될 수 있습니다. 뻑뻑하면 남긴 면수를 한 큰술씩 넣고, 소금은 맛본 뒤 1g 이내로 조절합니다." },
      { title: "짭짤한 한 접시에 사과 곁들이기", description: "마카로니를 두 접시에 나누고 볶은 양파를 올립니다. 사과소스를 별도 그릇에 곁들여 한입씩 번갈아 먹습니다. 남은 음식은 2시간 이내, 기온 32°C 초과 시 1시간 이내 냉장합니다. 다시 먹을 마카로니는 중심까지 74°C 이상으로 데웁니다." },
    ],
    substitutions: ["그뤼예르·에멘탈을 구하면 같은 100g으로 바꿀 수 있습니다. 루체른산 치즈와 동일한 제품이라는 뜻은 아니며 숙성도·염도에 따라 마지막 간을 줄입니다.", "생크림 50ml 대신 우유 50ml를 더 쓰면 가벼운 소스가 됩니다. 달게 가미한 휘핑크림은 피합니다. 마카로니 대신 펜네를 쓰면 포장 시간에 맞춰 감자 투입 시점을 조절합니다.", "사과는 구할 수 있는 국내 품종을 씁니다. 무가당 시판 사과소스 약 200g으로 대체하면 조리 시간이 줄지만 가을 생사과를 익히는 장면은 달라집니다."],
    tips: ["40분은 사과·양파·면을 나란히 조리하는 기준입니다. 화구 하나로 차례로 만들면 15~20분 더 잡으세요. 구매 포장과 취급 치즈는 매장마다 다릅니다.", "밀·우유 알레르기가 있으면 제품 성분을 확인합니다. 달걀이 든 파스타도 있습니다. 냉장 재료는 제품 표시를 따라 보관하고, 남은 음식은 작은 용기에 나눠 신속히 4°C 이하로 냉장합니다.", "촬영은 녹는 치즈와 포슬한 감자, 노릇한 양파와 사과소스의 대비를 담으세요. 표지의 산선과 색은 지역·재료에서 영감 받은 그림이며 실제 전통 문양이나 음식 사진이 아닙니다."],
    publishedAt: "2026-10-10", relatedStorySlugs: [], sources: Object.values(alpineMacaroniSources), palette: { from: "#f5ece0", mid: "#d8b4ac", to: "#c99a52", ink: "#573739" },
  },
  {
    slug: "hanoi-inspired-turmeric-mackerel-noodles", title: "하노이풍 강황 고등어 쌀국수", country: "vietnam", category: "main", experienceStatus: "researched",
    summary: "강황에 재운 고등어를 딜·쪽파와 향긋하게 익혀 쌀국수에 담습니다. 하노이 짜까에서 영감을 받아 가을 고등어, 아삭한 채소와 땅콩을 곁들이는 두 사람의 저녁입니다.",
    culturalNote: "강황 생선에 딜·쌀국수·땅콩을 곁들이는 하노이 짜까의 가정용 응용입니다. 현지 민물생선을 국내 무염 고등어로 바꾸고 발효쌀·갈랑갈·맘똠을 생략해 팬에서 익힙니다. 특정 식당의 원조 배합은 아닙니다.",
    localTable: { region: "베트남 · 하노이 구시가지", ingredient: "강황 · 딜 · 생선, 국내 고등어로 응용", season: "국내 고등어의 가을 제철을 활용", note: "해양수산부가 소개한 국내 고등어의 가을 제철을 활용합니다. 하노이 민물생선의 어기와는 구분합니다. 수입·냉동 고등어는 원산지·제품 표시를 확인하며, 판매 월이 어획 시기를 뜻하지 않습니다. 재배·건조 딜도 수확기와 판매 시기가 다릅니다." },
    cookingTime: 40, difficulty: "보통", servings: 2, visualLabel: "HANOI TURMERIC FISH", visualCaption: "강황의 노랑과 고등어의 은빛, 하노이 골목 식탁을 떠올리는 회청색 격자", keywords: ["하노이", "짜까", "차까", "고등어", "강황", "딜", "쌀국수", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["무염 고등어 순살 1팩 또는 2쪽 → 손질 후 400g · 자반·훈제·양념 제품 제외", "가는 쌀국수 1봉 → 마른 상태 180g · 분 또는 1~2mm 쌀국수", "생딜 허브 1팩 → 15g, 쪽파 1봉 → 60g", "양파 1개 → 80g, 오이 1개 → 100g, 상추 1봉 → 80g", "볶은 무염 땅콩 소포장 → 20g, 레몬 또는 라임 1개 → 즙 20ml", "강황가루 1통 → 1작은술(약 2g) · 조미 카레가루와 구분", "생강 소포장 → 10g, 마늘 소포장 → 2쪽(10g)"] },
      { title: "생선 밑간과 곁들임 소스", items: ["생선 밑간: 피시소스 10ml, 설탕 1작은술(4g), 식용유 5ml, 후추 약간", "곁들임 소스: 피시소스 15ml, 레몬·라임즙 20ml, 설탕 2작은술(8g), 마실 물 45ml", "팬에 쓸 식용유 10ml, 생선 익힐 물 30~60ml · 면 삶을 물 별도", "청양고추 1/2개(선택), 딜을 못 구하면 건조 딜 1작은술(약 1g)", "뚜껑 있는 넓은 팬, 면 냄비와 체, 생선 뒤집개, 가는 탐침의 식품용 중심온도계"] },
    ],
    steps: [
      { title: "생선을 강황 양념에 냉장 재우기", description: "생강 10g과 마늘 5g을 갈아 강황 2g·피시소스 10ml·설탕 4g·기름 5ml·후추와 섞습니다. 고등어는 잔가시를 확인해 빼고 물기를 닦아 4cm 길이로 자릅니다. 양념을 얇게 바른 뒤 덮어 4°C 이하 냉장고에서 15분 재웁니다.", tip: "냉동 생선은 포장의 개봉·해동 지침을 따라 미리 냉장 해동합니다. 생선에 닿은 양념은 곁들임 소스로 쓰지 않고 남으면 버립니다. 손·칼·도마를 씻고 완성 음식용 도구와 구분합니다." },
      { title: "재우는 동안 채소와 소스 준비", description: "딜과 쪽파는 씻어 물기를 빼고 4cm로 자릅니다. 양파는 가늘게 썰고 오이는 반달 모양으로, 상추는 한입 크기로 준비합니다. 깨끗한 볼에 소스용 물 45ml·설탕 8g·피시소스 15ml·레몬즙 20ml와 남은 다진 마늘 5g을 섞습니다. 고추는 원할 때만 더합니다." },
      { title: "쌀국수는 따로 완전히 삶기", description: "면은 제품의 불림·삶기 안내대로 중심까지 완전히 익힙니다. 찬물 헹굼을 안내하는 제품은 헹군 뒤 물기를 충분히 빼고 두 그릇에 나눕니다. 이 면은 생선 팬에 넣어 볶지 않으므로 불리기만 한 상태로 사용하지 않습니다.", tip: "제품마다 조리 시간이 다릅니다. 생선을 굽는 동안 면이 마르지 않게 덮어 두고 완성 즉시 먹습니다." },
      { title: "고등어를 굽고 중심까지 익히기", description: "팬에 기름 10ml를 두르고 중불에서 고등어를 껍질 쪽부터 3~4분 굽습니다. 조심스럽게 뒤집어 3분 더 굽고 물 30ml를 가장자리에 붓습니다. 뚜껑을 덮어 중약불로 2~4분 익힙니다. 두꺼운 살 중심이 63°C 이상인지 확인하고 부족하면 더 가열합니다.", tip: "강황 양념이 짙게 타면 불을 낮추고 물을 조금 보충합니다. 시간이나 노란 겉색으로 익힘을 판단하지 말고, 생선을 자주 뒤집어 부수지 않습니다." },
      { title: "딜과 쪽파의 향 더하기", description: "익힌 생선을 팬 한쪽으로 옮기고 양파와 쪽파를 넣어 1~2분 볶습니다. 딜을 더해 약 30초 섞고 불을 끕니다. 생선 살을 으깨지 않도록 채소만 가볍게 움직입니다. 건조 딜을 쓴다면 이 단계에서 1g을 넣습니다." },
      { title: "각자 섞어 먹는 한 그릇", description: "면 위에 고등어와 익힌 향채, 오이·상추를 나눠 담습니다. 잘게 부순 땅콩을 뿌리고 소스는 따로 곁들입니다. 1인당 소스 1큰술부터 섞어 맛을 보고 조금씩 더합니다. 먹기 전 남은 잔가시를 살핍니다." },
    ],
    substitutions: ["고등어 대신 가시 없는 대구 등 흰살생선 400g으로 응용할 수 있습니다. 수분을 잘 닦고 같은 63°C 중심온도 기준으로 익히되 두께에 맞춰 시간을 조절합니다. 고등어 특유의 지방 맛과 가을 재료라는 설명은 달라집니다.", "생딜이 없으면 건조 딜 1작은술과 쪽파로 만듭니다. 딜을 모두 생략하면 짜까를 떠올리게 하는 허브 향은 약해집니다. 강황가루를 조미 카레가루로 바꾸면 향과 염도가 달라집니다.", "땅콩 알레르기가 있으면 땅콩을 생략합니다. 피시소스 대신 양조간장을 같은 양부터 쓰면 해산물 향이 달라지므로 소스 간은 조금씩 조절합니다. 간장 대두·밀 성분도 확인합니다."],
    tips: ["40분은 냉장 생선과 짧게 삶는 쌀국수 기준이며 냉장 해동·제품별 긴 불림 시간은 별도입니다. 매장마다 무염 생선과 생허브 취급 여부, 포장 크기가 다릅니다.", "고등어는 장보기 후 보냉해 곧바로 4°C 이하에 두고 조리 직전 꺼냅니다. 부적절한 보관으로 생긴 히스타민은 가열로 제거되지 않으므로 상온에 오래 둔 생선을 향신료나 추가 가열로 해결하려 하지 않습니다.", "촬영은 강황색 생선을 한 번 뒤집는 순간과 초록 향채를 더하는 장면을 담으세요. 회청색 격자 표지는 재료와 골목 식탁에서 영감 받은 그림이며 실제 전통 문양이나 음식 사진의 재현은 아닙니다.", "생선·피시소스·땅콩의 알레르기 표시를 확인합니다. 남은 음식은 얕은 용기에 나눠 2시간 이내 냉장하고 기온 32°C 초과 시 1시간 이내 넣습니다. 다시 먹을 때 생선과 면 중심이 74°C 이상이 되게 데웁니다."],
    publishedAt: "2026-10-09", relatedStorySlugs: [], sources: Object.values(chaCaSources), palette: { from: "#e8edf0", mid: "#acbec7", to: "#d6b35d", ink: "#2d424d" },
  },
  {
    slug: "verona-inspired-pumpkin-pork-risotto", title: "베로나풍 단호박 돼지고기 리소토", country: "italy", category: "main", experienceStatus: "researched",
    summary: "단호박의 단맛과 볶은 돼지고기의 고소함을 쌀알마다 입힙니다. 뜨거운 육수를 조금씩 더하며 만드는, 베로나의 쌀 요리에서 영감 받은 두 사람의 저녁입니다.",
    culturalNote: "베로나 관광청은 지역 쌀로 만드는 호박·살시차 리소토를 소개합니다. 이 레시피는 현지 비알로네 나노 쌀과 생소시지 대신 국내 멥쌀·다진 돼지고기를 쓰고 와인을 생략한 가정용 응용입니다. 리소토 알리솔라나의 공식 배합을 재현한 것은 아닙니다.",
    localTable: { region: "이탈리아 · 베네토 베로나 평야", ingredient: "지역의 비알로네 나노 쌀 · 호박 · 돼지고기", season: "현지 쌀의 초가을 수확에서 영감", note: "생산자 보호협회는 기후가 좋으면 쌀이 9월 말에 성숙해 초가을에 수확된다고 설명합니다. 국내 단호박은 노지 7~8월, 난지 억제 재배 11~12월 등 작형별 수확기가 다릅니다. 10월 매장의 저장·수입·냉동 제품을 갓 수확한 국내산으로 단정하지 않고 원산지와 제품 표시를 확인합니다. 국내 쌀은 현지 인증 쌀과 다른 재료입니다." },
    cookingTime: 50, difficulty: "보통", servings: 2, visualLabel: "VERONA PUMPKIN RISOTTO", visualCaption: "단호박과 쌀의 금빛, 베로나 건축을 떠올리는 테라코타색과 논의 물결", keywords: ["베로나", "베네토", "리소토", "단호박", "돼지고기", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["멥쌀 백미 1봉 또는 집에 있는 쌀 → 씻기 전 180g · 찹쌀과 즉석밥 제외", "단호박 1통 또는 손질 팩 → 껍질·씨 제거한 생과육 300g", "양념하지 않은 냉장 다진 돼지고기 1팩 → 180g", "양파 1개 → 80g, 마늘 소포장 → 1쪽(5g)", "파르메산 또는 그라나 파다노 치즈 소포장 → 곱게 갈아 30g", "무염버터 1팩 → 15g · 마무리까지 냉장 보관"] },
      { title: "육수·양념과 도구", items: ["저염 채소육수 750ml · 농축액은 제품 희석 비율로 준비, 뜨거운 물 200ml 별도", "올리브유 또는 식용유 2작은술(10ml), 후추 1/4작은술", "소금 한 꼬집부터 마지막 간 조절 · 육수와 치즈 염도에 따라 생략", "건조 파슬리 1/2작은술(선택)", "지름 24cm 안팎의 깊은 팬, 육수 데울 작은 냄비, 체, 주걱, 가는 탐침의 식품용 중심온도계"] },
    ],
    steps: [
      { title: "쌀과 단호박부터 준비하기", description: "쌀은 가볍게 씻어 체에서 10분 물기를 빼고 불리지는 않습니다. 그동안 단호박은 씻어 씨와 껍질을 제거하고 1.5cm 주사위 모양으로 자릅니다. 양파와 마늘은 잘게 다집니다. 고기를 만진 손과 도구는 씻고 채소·완성 음식용과 구분합니다.", tip: "껍질이 단단하면 손질 단호박을 고릅니다. 칼이 미끄러지지 않게 평평한 면을 도마에 대고 자릅니다. 쌀알이 부서질 정도로 오래 문질러 씻지 않습니다." },
      { title: "육수는 뜨겁게, 고기는 고소하게", description: "작은 냄비에 육수 750ml를 데워 약불로 따뜻하게 유지합니다. 팬에 기름을 두르고 중불에서 양파와 마늘을 3분 볶습니다. 돼지고기를 넣어 큰 덩어리는 1~1.5cm로 풀며 4~5분 볶습니다. 이 단계의 겉색만으로 익힘을 판단하지 않습니다." },
      { title: "단호박과 생쌀을 팬에", description: "단호박을 넣고 2분 볶은 뒤 물기 뺀 쌀을 더합니다. 바닥에 눌어붙지 않게 1~2분 섞어 쌀에 기름을 입힙니다. 뜨거운 육수 200ml를 부어 바닥의 맛을 긁어 풀고, 보글보글 끓으면 중약불로 낮춥니다." },
      { title: "육수를 나누어 넣으며 익히기", description: "뚜껑을 열고 바닥이 붙지 않게 자주 저어 줍니다. 국물이 줄면 육수를 80~100ml씩 더해 약 20~25분 익힙니다. 호박 일부를 주걱으로 눌러 풀고 나머지는 조각을 남깁니다. 쌀 중심에 딱딱한 생쌀 심이 남으면 뜨거운 물을 더하고 3~5분씩 연장합니다.", tip: "육수를 한꺼번에 다 붓거나 쌀을 세게 으깨지 않습니다. 팬 너비·화력·쌀에 따라 필요한 수분이 달라 육수는 남을 수도, 뜨거운 물이 추가로 필요할 수도 있습니다." },
      { title: "익힘을 확인하고 버터·치즈 섞기", description: "가는 탐침으로 가장 두꺼운 돼지고기 조각 중심이 71°C 이상인지 확인해 부족하면 더 익힙니다. 쌀과 호박도 부드러워지면 불을 끄고 차가운 버터 15g·치즈 30g을 넣어 고르게 섞습니다. 후추를 넣고 맛을 본 뒤 필요할 때만 소금을 조금 더합니다.", tip: "너무 되면 남겨 둔 뜨거운 육수나 물을 1~2큰술씩 더합니다. 크림을 붓지 않아도 쌀의 전분과 으깬 호박, 버터와 치즈가 촉촉한 농도를 만듭니다." },
      { title: "접시에 퍼지는 금빛 한 끼", description: "팬을 기울이면 천천히 흐르는 정도로 농도를 맞춥니다. 두 접시에 나눠 담고 바닥을 가볍게 두드려 펼칩니다. 원하면 파슬리를 뿌려 바로 먹습니다. 오래 두면 쌀이 국물을 더 흡수하므로 뜨거울 때 차립니다." },
    ],
    substitutions: ["비알로네 나노·아르보리오·카르나롤리 같은 리소토용 쌀을 구했다면 180g으로 바꾸고 포장의 세척·조리 시간 안내를 따릅니다. 국내 멥쌀은 더 찰지고 부드러워져 현지 쌀의 식감과 같지는 않습니다.", "다진 돼지고기 대신 양념하지 않은 다진 소고기 180g을 써도 중심 71°C 이상 익힙니다. 닭고기로 바꾼다면 74°C 이상이 필요합니다. 익힌 훈제 소시지는 생 살시차와 향·염도가 다릅니다.", "냉동 손질 단호박은 300g을 제품 안내대로 준비합니다. 찐 단호박을 쓰면 4단계 후반에 넣어 과하게 풀어지지 않게 합니다. 가공 치즈가루는 짠맛이 달라 20g부터 조절합니다."],
    tips: ["약 50분은 손질할 단호박과 냉장 다짐육 기준이며 냉장 해동 시간은 별도입니다. 재료의 포장량과 매장별 취급 품목은 다릅니다.", "육수·치즈의 우유, 밀, 대두 등 알레르기 표시를 확인합니다. 차가운 육수를 계속 부으면 끓는 흐름이 끊기므로 육수를 따뜻하게 유지합니다.", "촬영은 치즈를 섞은 뒤 팬에서 물결처럼 움직이는 질감과 접시에 퍼지는 모습을 짧게 담으세요. 금빛과 테라코타색 표지는 음식·지역에서 영감 받은 그림이며 실제 음식 사진이나 전통 문양의 재현은 아닙니다.", "남은 음식은 얕은 용기에 소분해 2시간 이내 냉장하고 기온 32°C 초과 시 1시간 이내 넣습니다. 실온에 오래 둔 밥은 재가열로 해결하려 하지 않습니다. 다시 먹을 때 물을 조금 더해 고르게 저으며 중심 74°C 이상으로 데웁니다."],
    publishedAt: "2026-10-08", relatedStorySlugs: [], sources: Object.values(pumpkinRisottoSources), palette: { from: "#f6ead6", mid: "#e6b461", to: "#bd7c63", ink: "#49372c" },
  },
  {
    slug: "bangkok-inspired-crab-curry-egg", title: "방콕풍 꽃게 커리 달걀볶음", country: "thailand", category: "main", experienceStatus: "researched",
    summary: "가을 꽃게를 커리 향에 익히고 달걀·우유 소스로 촉촉하게 감쌉니다. 방콕의 뿌팟퐁커리에서 영감을 받아 따뜻한 밥과 나누는 두 사람의 저녁입니다.",
    culturalNote: "방콕의 Somboon Seafood는 1969년 삼얀에서 시작한 커리 게 요리의 역사를 소개합니다. 이번 배합은 그 식당의 공식 재현이 아니라 국내 꽃게·일반 우유를 쓰고 태국 볶은 고추 페이스트인 남프릭파오를 생략한 가정용 응용입니다.",
    localTable: { region: "태국 · 방콕 삼얀과 반탓통의 해산물 식탁", ingredient: "커리 가루 · 게 · 달걀, 국내 꽃게로 응용", season: "국내 꽃게의 가을 제철을 활용", note: "해양수산부 자료는 꽃게를 10월 제철 수산물로 소개합니다. 이는 한국 꽃게의 계절이며 태국산 게의 어기와 같다는 뜻은 아닙니다. 냉동 손질 제품은 어획일·원산지·보관 표시를 확인하고, 판매 시기만으로 갓 잡은 제철 생물이라고 판단하지 않습니다." },
    cookingTime: 45, difficulty: "보통", servings: 2, visualLabel: "BANGKOK CRAB CURRY", visualCaption: "커리와 달걀의 금빛, 꽃게의 산호색과 방콕 식당의 테이블을 떠올리는 격자", keywords: ["방콕", "삼얀", "뿌팟퐁커리", "푸팟퐁커리", "꽃게", "달걀", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["손질 꽃게 1팩 → 아가미·내장·등딱지 제거 후 껍질 포함 700g · 몸통을 2~4등분한 제품", "달걀 1팩 → 2개(껍질 제외 약 100g), 일반 우유 1팩 → 120ml", "양파 1개 → 150g, 마늘 소포장 → 2쪽(10g)", "셀러리 소포장 → 줄기와 잎 40g, 빨간 파프리카 1개 → 50g, 쪽파 1봉 → 30g", "커리 파우더 1통 → 무염 향신료 혼합분 2작은술(약 4g) · 고형 카레와 구분", "즉석밥 200g 안팎 2개 또는 지은 밥 총 400g"] },
      { title: "양념과 도구", items: ["굴소스 10ml, 피시소스 5ml, 설탕 1작은술(4g)", "식용유 1큰술(15ml), 후추 약간, 고운 고춧가루 1/2작은술(약 1g·선택)", "물 120ml와 농도 조절용 뜨거운 물 30~60ml", "뚜껑 있는 넓고 깊은 팬, 집게, 식품용 중심온도계, 게살 포크 또는 작은 숟가락"] },
    ],
    steps: [
      { title: "채소부터, 꽃게는 따로 준비", description: "양파는 1cm 폭, 파프리카는 가늘게, 셀러리 줄기는 얇게 썰고 잎·쪽파는 3cm 길이로 자릅니다. 마늘은 다집니다. 손질 꽃게는 제품 안내대로 준비하고 남은 아가미와 작은 껍질 조각을 살펴 제거합니다.", tip: "냉동 꽃게는 미리 냉장 해동합니다. 큰 집게는 구입할 때 금을 내달라고 요청하면 편합니다. 생게용 도구와 익힌 음식용 도구를 구분하고 손질 후 손·싱크대를 씻습니다." },
      { title: "달걀 소스를 미리 풀어 두기", description: "볼에 달걀 2개·우유 120ml·굴소스 10ml·피시소스 5ml·설탕 4g·후추를 고르게 섞습니다. 원하면 고춧가루 1g을 더합니다. 커리 가루는 아직 넣지 않고 따로 둡니다. 생달걀이 든 소스는 맛보지 않습니다." },
      { title: "커리 향을 내고 꽃게부터 익히기", description: "팬에 기름을 두르고 중불에서 양파와 마늘을 3분 볶습니다. 커리 가루를 넣어 약 5초 섞고 바로 꽃게와 물 120ml를 넣습니다. 끓으면 뚜껑을 덮어 중불에서 10~12분 익히며 중간에 한 번 뒤집습니다. 마르면 뜨거운 물을 조금 보충합니다. 가장 두꺼운 몸통살 중심이 63°C 이상이고 살이 불투명하고 단단해졌는지 확인해 부족하면 더 익힙니다.", tip: "커리 가루를 태우지 않습니다. 붉은 껍질만 보고 익었다고 판단하지 않습니다." },
      { title: "향채와 달걀로 촉촉하게 마무리", description: "셀러리·파프리카·쪽파를 넣어 1분 볶습니다. 달걀 소스를 붓고 중약불로 낮춰 바닥부터 저으며 3~5분 익힙니다. 달걀 소스의 여러 지점이 71°C 이상인지 확인해 부족하면 더 익힙니다. 소스가 너무 되면 뜨거운 물을 한 큰술씩 더합니다.", tip: "달걀을 반숙으로 남겨 부드러움을 만들지 않습니다. 낮춘 불에서 고르게 저어 충분히 익히되 수분을 조금 남깁니다. 맛을 본 뒤 필요할 때만 피시소스를 몇 방울 더합니다." },
      { title: "게살과 노란 소스를 밥에", description: "밥은 제품 안내대로 데웁니다. 꽃게와 소스를 큰 접시에 담아 두 사람이 밥과 나눠 먹습니다. 게살을 발라낼 때 작은 껍질이 섞이지 않게 살피고, 단단한 집게는 도구로 엽니다. 남은 소스를 밥 위에 조금씩 올립니다." },
    ],
    substitutions: ["껍질 있는 꽃게 대신 완전히 익힌 자숙 게살 200g을 쓰면 먹기 편합니다. 뼛조각처럼 단단한 껍질을 골라내고 3단계의 물은 60ml부터, 게살 중심 74°C 이상으로 재가열한 뒤 달걀 소스를 넣습니다. 게맛살은 다른 재료입니다.", "무염 커리 파우더 대신 일반 조미 카레가루를 쓰면 10g부터 넣고 굴소스·피시소스는 각각 절반으로 줄입니다. 전분 때문에 빨리 되직해지므로 물을 30ml씩 더하며 간을 조절합니다. 현지 커리 가루의 향과는 다릅니다.", "셀러리는 줄기만 써도 됩니다. 피시소스는 양조간장 5ml로 바꾸면 향이 달라집니다. 우유 대신 무가당 코코넛밀크를 같은 양 사용하면 코코넛 향이 더해집니다."],
    tips: ["45분은 손질해 냉장 상태로 준비한 꽃게와 익힌 밥 기준입니다. 해동 시간은 별도이며 통꽃게 손질은 추가 시간이 듭니다. 매장마다 포장량·취급 품목이 다릅니다.", "게·달걀·우유와 굴소스·피시소스의 알레르기 표시를 확인합니다. 짠맛이 제품마다 달라 마지막 간은 소량만 더합니다.", "촬영은 붉은 꽃게 사이로 달걀 소스가 몽글해지는 모습과 게살을 밥에 얹는 순간을 연결하세요. 표지의 격자는 식당 테이블에서 영감 받은 그림이며 전통 문양 재현은 아닙니다.", "남은 음식은 얕은 용기에 소분해 2시간 이내 냉장하고, 기온 32°C 초과 시 1시간 이내 넣습니다. 다시 먹을 때 소스를 고르게 저으며 게살과 소스 중심이 모두 74°C 이상이 되게 데웁니다."],
    publishedAt: "2026-10-07", relatedStorySlugs: [], sources: Object.values(crabCurrySources), palette: { from: "#f7e9c7", mid: "#e2bc68", to: "#d48b70", ink: "#493322" },
  },
  {
    slug: "yamagata-inspired-taro-beef-imoni", title: "야마가타식 토란 소고기 이모니", country: "japan", category: "main", experienceStatus: "researched",
    summary: "부드럽게 익힌 토란과 탄력 있는 곤약에 소고기·대파를 더한 간장 국물 요리입니다. 야마가타 내륙의 가을 냄비를 국내 재료로 끓여 밥과 함께 먹습니다.",
    culturalNote: "야마가타에서는 가을에 강가로 냄비를 가져가 함께 이모니를 끓입니다. 내륙의 소고기·간장 맛과 쇼나이의 돼지고기·된장 맛은 서로 다릅니다. 이번에는 내륙 방식을 바탕으로 국내 토란·대파를 쓰고 청주를 생략한 2인분 가정용 응용입니다.",
    localTable: { region: "일본 · 야마가타 내륙의 가을 식탁", ingredient: "토란 · 소고기 · 곤약 · 대파", season: "현지 가을~겨울 토란 요리 · 국내 일반 수확은 가을", note: "야마가타시는 이모니를 즐기는 시기로 9월 초~10월 말을 소개합니다. 국내 토란은 보통 가을에 수확하지만 터널 조숙 재배는 6월 이후 수확할 수도 있습니다. 손질·저장·냉동 제품의 판매 시기는 생토란 수확기와 다릅니다. 국내 구입 토란을 야마가타산으로 소개하지 않습니다." },
    cookingTime: 50, difficulty: "쉬움", servings: 2, visualLabel: "YAMAGATA AUTUMN IMONI", visualCaption: "토란의 크림빛과 간장 국물의 갈색, 강가의 모임을 떠올리는 회청색 물결", keywords: ["야마가타", "이모니", "토란", "소고기", "곤약", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["손질 토란 1봉 → 껍질 제거 후 300g · 흙토란이면 약 400g부터 준비", "양념하지 않은 냉장 소고기 불고기용 1팩 → 200g · 2~3mm 두께", "요리용 판곤약 1봉 → 포장물을 뺀 무게 150g · 간식용 곤약 젤리 제외", "대파 1봉 → 80g · 흰 부분과 연한 초록 부분", "즉석밥 200g 안팎 2개 또는 지은 밥 총 400g"] },
      { title: "국물 양념과 준비 도구", items: ["국물용 물 700ml, 보충할 뜨거운 물 100~200ml", "양조간장 또는 진간장 30ml + 마지막 간 조절용 5~10ml", "설탕 2작은술(약 8g), 후추 약간(선택)", "토란 데칠 물 1L와 소금 5g · 곤약 데칠 물은 제품 표시대로 별도 준비", "뚜껑 있는 2.5L 이상 냄비, 체, 식품용 장갑, 가는 탐침의 식품용 중심온도계"] },
    ],
    steps: [
      { title: "토란을 손질해 따로 데치기", description: "장갑을 끼고 토란을 씻어 껍질을 벗긴 뒤 3cm 정도로 자릅니다. 손질 제품도 표시대로 씻습니다. 소금물 1L가 끓으면 토란을 넣어 5분 데치고 물은 버립니다. 체에 담아 흐르는 물로 가볍게 헹굽니다.", tip: "생토란은 가려움과 아린 맛을 일으킬 수 있어 생으로 맛보지 않습니다. 이 데침으로 조리를 끝내지 않고 다음 단계에서 속까지 부드럽게 익힙니다." },
      { title: "곤약과 대파, 고기 준비하기", description: "곤약은 숟가락으로 2cm 안팎의 얇은 한입 크기로 뜯습니다. 데침이 필요한 제품은 표시된 시간대로 데쳐 물을 버립니다. 대파는 2cm 사선으로 썰고 소고기는 별도 도마에서 4cm 길이로 자릅니다.", tip: "생고기를 만진 손·칼·도마는 씻고 완성 음식용 도구와 구분합니다. 곤약은 크게 삼키지 않도록 작게 준비합니다." },
      { title: "토란과 곤약을 먼저 끓이기", description: "냄비에 새 물 700ml·토란·곤약·간장 10ml를 넣습니다. 끓으면 중약불로 낮춰 뚜껑을 조금 열고 15~20분 끓입니다. 젓가락이 토란 중심까지 쉽게 들어가도록 필요하면 더 익힙니다. 국물이 많이 줄면 뜨거운 물을 보충합니다." },
      { title: "소고기와 간장 맛 더하기", description: "간장 20ml와 설탕 8g을 넣고 소고기를 한 장씩 풀어 넣습니다. 다시 끓기 시작하면 떠오르는 거품을 걷고 중약불에서 3~4분 끓입니다. 토란이 부서지지 않게 국자를 바닥으로 크게 한 번씩 움직입니다." },
      { title: "대파를 넣고 익힘 확인하기", description: "대파를 넣어 4~5분 더 끓입니다. 가는 탐침으로 가장 두꺼운 고기 조각 중심이 최소 63°C 이상인지 확인하고 부족하면 더 가열합니다. 간을 보고 간장 5ml씩 추가한 뒤 불을 끄고 뚜껑을 덮어 3분 이상 둡니다.", tip: "색만으로 고기의 익힘을 판단하지 않습니다. 63°C와 3분 휴지는 소고기의 최소 안전 기준이며, 토란도 중심이 단단하지 않게 충분히 익혀야 합니다." },
      { title: "따뜻한 밥과 두 사람의 식탁으로", description: "즉석밥은 제품 표시대로 데웁니다. 토란·곤약·소고기를 두 그릇에 고루 담고 국물을 나눠 붓습니다. 원하면 후추를 조금 뿌려 밥과 함께 차립니다. 밥 위에 토란을 조금 으깨 국물과 곁들여도 좋습니다." },
    ],
    substitutions: ["손질 냉동 토란은 제품의 해동·가열 안내를 먼저 따르고 부드러워지는 시간을 조절합니다. 토란이 없으면 감자 300g으로 응용할 수 있지만 토란의 매끄러운 식감과 이모니의 특징은 달라집니다.", "판곤약이 없으면 물기를 뺀 실곤약 150g을 짧게 잘라 사용합니다. 대파는 리크의 흰 부분으로 바꿀 수 있지만 익는 시간과 향이 다릅니다.", "간장은 제품마다 염도가 달라 마지막에 조금씩 더합니다. 쯔유나 이미 양념된 불고기로 같은 양을 대체하지 않습니다. 간장의 대두·밀 알레르기 표시도 확인합니다."],
    tips: ["약 50분은 손질 토란·냉장 고기·준비된 밥 기준입니다. 흙토란 손질이나 냉동 고기 냉장 해동 시간은 더 잡습니다. 실제 포장량과 매장별 토란 재고는 확인하세요.", "촬영은 곤약을 뜯는 표면, 토란의 부드러운 단면, 냄비에서 오르는 김을 담아 보세요. 표지의 물결과 색은 강가의 모임과 재료에서 영감 받은 그림입니다.", "남은 음식은 얕은 용기에 소분해 2시간 이내 냉장합니다. 기온 32°C 초과 시 1시간 이내 넣습니다. 다시 먹을 때 고루 저어 데우고 고기와 토란 중심도 74°C 이상을 확인합니다."],
    publishedAt: "2026-10-06", relatedStorySlugs: [], sources: Object.values(imoniSources), palette: { from: "#f1e7d7", mid: "#c7a077", to: "#94a9b4", ink: "#483a32" },
  },
  {
    slug: "bavarian-inspired-mushroom-bread-dumplings", title: "바이에른식 빵 경단과 버섯 크림소스", country: "germany", category: "main", experienceStatus: "researched",
    summary: "우유와 달걀에 불린 빵을 동그랗게 빚어 삶고, 볶은 버섯의 크림소스를 곁들입니다. 바이에른의 제멜크뇌델과 람슈바멀을 국내 재배 버섯으로 옮긴 두 사람의 저녁입니다.",
    culturalNote: "제멜크뇌델은 밀빵·우유·달걀·양파로 만드는 바이에른의 빵 경단입니다. 고기나 버섯 요리에 곁들이며 남은 경단을 썰어 구워 먹기도 합니다. 여기서는 바게트와 양송이·느타리를 사용하고 술을 넣지 않는 가정용 응용으로 소개합니다.",
    localTable: { region: "독일 · 바이에른의 빵과 버섯 식탁", ingredient: "밀빵 · 버섯 · 우유와 크림", season: "현지 야생버섯은 가을 · 재배 버섯은 연중 활용", note: "독일 BZfE는 야생버섯의 주 계절을 가을로, 재배 버섯은 연중 공급으로 구분합니다. 국내 느타리도 시설 환경을 관리해 연중 재배할 수 있습니다. 이번에는 판매용 양송이·느타리를 쓰며 현지 야생버섯의 향이나 제철을 그대로 재현하지 않습니다." },
    cookingTime: 65, difficulty: "보통", servings: 2, visualLabel: "BAVARIAN MUSHROOM TABLE", visualCaption: "빵의 금빛과 버섯의 갈색, 바이에른의 식탁을 떠올리는 푸른 리넨 선", keywords: ["바이에른", "제멜크뇌델", "빵경단", "버섯크림", "양송이", "느타리", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["담백한 바게트 또는 무가당 밀빵 1봉 → 180g 사용 · 크림·마늘버터 토핑 제외", "우유 1팩 → 120ml와 보정용 20~40ml, 달걀 1팩 → 1개(껍질 제외 약 50g)", "양송이 1팩 → 200g, 느타리 1팩 → 밑동 제거 후 150g", "양파 1개 → 100g · 경단용 40g + 소스용 60g", "무가당 생크림 작은 팩 → 120ml, 무염버터 1팩 → 20g", "마른 빵가루 1봉 → 반죽이 질 때만 10~20g 사용", "샐러드 잎채소 소포장 → 80g, 레몬 1개 → 즙 10ml 사용"] },
      { title: "집에서 준비할 양념과 도구", items: ["식용유 5ml, 소스용 물 100ml와 보충용 30~60ml", "건조 파슬리 1/2작은술, 후추 약간 · 넛맥 한 꼬집(선택)", "소금 경단용 1g 이내 + 소스용 1~2g, 삶을 물 2L와 소금 10g", "큰 볼, 넓은 팬, 냄비, 구멍 국자, 저울, 가는 탐침의 식품용 중심온도계"] },
    ],
    steps: [
      { title: "빵을 말려 우유에 불리기", description: "빵을 약 1cm 조각으로 잘라 마른 팬의 약불에서 5~7분 뒤적여 겉 수분을 날립니다. 갈색으로 바싹 굽지는 않습니다. 볼에 담아 미지근한 우유 120ml를 고루 붓고 15분 불립니다.", tip: "이미 약간 마른 빵은 팬 건조를 생략합니다. 곰팡이가 있거나 상한 빵을 재활용하는 조리법은 아닙니다." },
      { title: "양파를 볶고 경단 반죽하기", description: "양파 100g을 다집니다. 팬에 버터 5g으로 경단용 양파 40g을 3분 볶아 미지근하게 식힙니다. 불린 빵에 양파·달걀·파슬리 절반·소금 1g 이내·후추·선택한 넛맥을 넣고 가볍게 뭉쳐 5분 둡니다.", tip: "마른 빵 조각이 남으면 우유를 10ml씩 더해 흡수시킵니다. 손에서 퍼질 만큼 질면 빵가루를 5g씩 넣고 5분 기다립니다. 생달걀이 든 반죽은 맛보지 않습니다." },
      { title: "작게 시험한 뒤 여섯 알 빚기", description: "소금물 2L를 끓인 뒤 불을 낮춥니다. 반죽 조금을 2cm 공으로 빚어 3분 담가 모양이 유지되는지만 확인합니다. 풀어지면 남은 반죽에 빵가루를 조금 더 넣습니다. 젖은 손으로 남은 반죽을 지름 약 5cm, 여섯 알로 매끈하게 빚습니다." },
      { title: "팔팔 끓이지 않고 속까지 익히기", description: "시험용 경단도 함께 넣고 물이 잔잔히 움직이는 중약불에서 18~22분 익힙니다. 가장 큰 경단의 중심이 71°C 이상인지 온도계로 확인하고 부족하면 더 익힙니다. 떠오르는 것만으로 익힘을 판단하지 말고, 구멍 국자로 건져 물기를 뺍니다." },
      { title: "그동안 버섯 소스 만들기", description: "버섯을 손질해 양송이는 5mm로 썰고 느타리는 찢습니다. 넓은 팬에 식용유와 남은 버터 15g을 넣고 버섯을 두 번에 나눠 총 7~9분 볶습니다. 소스용 양파 60g을 넣어 3분 더 볶고 물 100ml·크림 120ml를 부어 약불로 4~5분 졸입니다.", tip: "소금 1~2g과 후추로 간하고 레몬즙 5ml를 넣습니다. 너무 되면 물을 조금씩 더합니다. 버섯은 짧게 씻은 뒤 물기를 닦고 충분히 익힙니다." },
      { title: "소스를 끼얹어 두 접시로", description: "잎채소를 씻어 물기를 빼고 남은 레몬즙 5ml로 가볍게 버무립니다. 경단 세 알씩에 버섯 소스를 나눠 담고 남은 파슬리를 뿌립니다. 채소는 옆에 곁들여 빵의 부드러움과 아삭함을 함께 즐깁니다." },
    ],
    substitutions: ["바게트 대신 단맛이 적은 흰 밀빵을 같은 무게로 씁니다. 부드러운 식빵은 우유 100ml부터 넣어 조절하세요. 현지 제멜과 수분 흡수가 다를 수 있습니다.", "버섯은 양송이만 350g으로 써도 됩니다. 직접 채집한 버섯으로 바꾸지 않습니다. 생크림 대신 가당 휘핑크림은 쓰지 않으며, 우유만 쓰면 소스가 묽어집니다.", "레몬즙은 일반 식초 총 5ml로 바꿔 소스와 샐러드에 나눠 넣습니다. 넛맥은 생략할 수 있습니다. 밀·달걀·우유 알레르기와 빵 제품 표시를 확인합니다."],
    tips: ["약 65분은 경단을 익히는 동안 소스를 만드는 병행 조리 기준입니다. 반죽 보정이나 작은 팬을 쓰면 더 걸립니다. 재료의 실제 포장량과 매장 재고는 다릅니다.", "촬영은 빵이 우유를 머금는 모습, 손으로 빚는 장면, 경단 단면에 소스가 스미는 순간을 이어 보세요. 표지의 리넨 선은 식탁에서 영감 받은 시각적 표현입니다.", "남은 경단과 버섯 소스는 얕은 용기에 나눠 2시간 이내 냉장합니다. 기온 32°C 초과 시 1시간 이내 넣고 다음 날까지 먹습니다. 재가열할 때 소스를 저으며 데우고 경단 중심도 74°C 이상 확인합니다."],
    publishedAt: "2026-10-05", relatedStorySlugs: [], sources: Object.values(bavarianDumplingSources), palette: { from: "#f2e7d5", mid: "#d3b88e", to: "#9bacb7", ink: "#483d33" },
  },
  {
    slug: "hubei-inspired-lotus-root-pork-rib-soup", title: "후베이식 연근 돼지갈비탕", country: "china", category: "main", experienceStatus: "researched",
    summary: "연근과 돼지갈비를 생강 향의 국물에 천천히 끓여 밥과 먹는 두 사람의 저녁입니다. 우한·차이뎬의 연근 식탁에서 영감을 받아 국내 재료와 일반 냄비로 만듭니다.",
    culturalNote: "후베이의 파이구 어우탕은 돼지갈비와 연근을 푹 끓이는 탕입니다. 우한의 가을 식사와 명절 가족 모임에서 만날 수 있습니다. 현지의 분질 연근과 오래 쓰던 탕 냄비 대신 국내 생연근·일반 냄비를 쓰고, 추가 뼈와 연씨를 생략한 가정용 응용입니다.",
    localTable: { region: "중국 · 후베이 우한, 차이뎬의 연근 식탁", ingredient: "연근 · 돼지갈비 · 생강", season: "우한의 가을 연근 요리 · 국내 노지 성출하기는 11~2월", note: "우한시 상무국은 연근탕을 가을 음식으로 소개합니다. 국내 농사로 자료는 시설 조기 수확과 노지 성출하기 11~2월, 봄까지의 수시 수확을 구분합니다. 국내 유통 연근을 차이뎬산으로 소개하지 않으며 10월에만 구할 수 있는 재료도 아닙니다. 품종·재배 조건에 따라 익힌 질감은 달라집니다." },
    cookingTime: 130, difficulty: "쉬움", servings: 2, visualLabel: "HUBEI LOTUS ROOT SOUP", visualCaption: "연근의 크림빛과 옅은 분홍, 호수를 떠올리는 회청색 물결", keywords: ["후베이", "우한", "차이뎬", "연근", "돼지갈비탕", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["양념하지 않은 냉장 돼지갈비 찜용 1팩 → 뼈 포함 600g · 정육 코너에서 3~4cm 토막으로 손질", "생연근 1봉 → 씻고 껍질·마디를 제거한 무게 350g · 얇게 썬 조림용 제품 제외", "생강 작은 팩 → 15g, 대파 1봉 → 40g 사용", "즉석밥 200g 안팎 2개 또는 지은 밥 총 400g"] },
      { title: "국물과 준비 도구", items: ["탕용 물 1.5L, 보충할 뜨거운 물 100~300ml · 갈비 데칠 물은 별도 약 1.5L", "소금 1/2작은술(약 3g)부터, 추가 간용 소금 3g 이내", "흰후추 1/4작은술 · 없으면 검은 후추 약간", "뚜껑 있는 3.5L 이상 냄비, 별도 데침 냄비, 집게, 계량컵, 식품용 중심온도계"] },
    ],
    steps: [
      { title: "연근과 향채부터 손질", description: "연근의 흙을 씻고 껍질과 마디를 제거합니다. 구멍 안도 살펴 깨끗이 씻은 뒤 두께 2cm의 반달로 썹니다. 생강은 편으로, 대파 흰 부분 30g은 길게 자르고 나머지 10g은 고명으로 송송 썹니다." },
      { title: "갈비를 짧게 데쳐 건지기", description: "손질된 갈비의 눈에 보이는 뼛가루는 젖은 종이타월로 닦습니다. 데침 냄비에 갈비와 찬물 약 1.5L를 넣어 끓이고, 끓기 시작하면 5분 더 가열합니다. 갈비만 건져 데친 물은 버리고 바로 다음 조리로 이어갑니다.", tip: "생고기를 만진 손과 도구는 씻고, 완성 음식용 집게·접시는 구분합니다. 뜨거운 물을 버릴 때 튀지 않게 주의합니다." },
      { title: "새 물에 갈비 국물 내기", description: "탕 냄비에 물 1.5L와 갈비·생강·대파 흰 부분을 넣어 끓입니다. 떠오르는 거품을 걷고 뚜껑을 약간 열어 중약불에서 20분 끓입니다. 표면에 작은 기포가 계속 오르는 불을 유지합니다." },
      { title: "연근 넣고 은근하게 익히기", description: "연근을 넣어 다시 끓으면 불을 낮추고 뚜껑을 살짝 열어 70~80분 더 익힙니다. 중간에 확인해 재료가 국물에 잠기도록 뜨거운 물을 조금씩 보충합니다. 연근에 젓가락이 들어가고 갈비가 부드러워질 때까지 필요하면 더 끓입니다.", tip: "연근은 품종에 따라 포슬해지거나 아삭함이 남습니다. 구멍 수만 보고 분질을 판단하거나 국물을 반드시 뽀얗게 만들려 하지 않아도 됩니다." },
      { title: "익힘과 간을 확인해 밥과 차리기", description: "뼈를 피해 가장 두꺼운 고기 중심이 63°C 이상인지 확인합니다. 덜 익었으면 더 끓입니다. 생강과 긴 대파를 건지고 소금 3g·후추로 간한 뒤 필요하면 소금을 조금 더합니다. 불을 끄고 뚜껑을 덮어 3분 이상 둡니다. 데운 밥과 탕을 두 그릇에 나누고 고명 파를 올립니다.", tip: "63°C와 3분 휴지는 돼지고기의 안전 기준입니다. 이 탕은 그 기준만 맞춰 끝내지 않고 갈비가 부드러워지도록 충분히 끓입니다. 먹기 전 작은 뼈도 살핍니다." },
    ],
    substitutions: ["생연근은 통으로 된 세척·손질 제품을 써도 됩니다. 식초 절임이나 조림 반찬은 이 배합의 대체 재료가 아닙니다.", "찜용 갈비가 없으면 토막 낸 등갈비 600g으로 만듭니다. 살과 지방의 비율, 부드러워지는 시간은 달라집니다. 냉동 고기는 미리 냉장 해동하고 해동 시간은 별도로 잡습니다.", "흰후추 대신 검은 후추를 쓰면 향과 색이 달라집니다. 연근을 구하기 어렵다면 무를 넣은 다른 탕으로 응용할 수 있지만 연근의 맛과 질감은 재현되지 않습니다."],
    tips: ["약 130분은 냉장 갈비와 준비된 밥 기준이며 대부분은 끓이는 시간입니다. 생쌀로 밥을 지으면 탕을 끓이는 동안 취사합니다. 매장별 포장량·재고는 확인하세요.", "촬영은 연근의 구멍이 보이는 단면, 뚜껑을 열 때 오르는 김, 국자로 갈비와 연근을 함께 뜨는 순서로 담아 보세요. 표지의 색과 물결은 재료·지역에서 영감 받은 그림입니다.", "남은 탕과 밥은 얕은 용기에 나눠 2시간 이내 냉장합니다. 기온 32°C 초과 시 1시간 이내 넣고 3~4일 내 먹거나 냉동합니다. 다시 먹을 때 국물을 저으며 끓이고 고기 중심 74°C 이상을 확인합니다."],
    publishedAt: "2026-10-03", relatedStorySlugs: [], sources: Object.values(lotusRibSoupSources), palette: { from: "#f3e9df", mid: "#d8bcbb", to: "#94a7b2", ink: "#453b47" },
  },
  {
    slug: "normandy-inspired-apple-cream-chicken", title: "노르망디풍 사과 크림 치킨", country: "france", category: "main", experienceStatus: "researched",
    summary: "노릇한 사과와 닭다리살, 양송이를 크림 소스에 담고 빵을 곁들이는 2인분 저녁입니다. 노르망디의 사과·유제품 조합에서 영감을 받아 국내 재료로 45분 안팎에 만듭니다.",
    culturalNote: "노르망디의 닭 요리 푸레 발레 도주는 사과·시드르·칼바도스·크림을 함께 쓰는 브레이즈로 소개됩니다. 여기서는 순살 닭과 국내 사과를 쓰고 술 대신 물과 소량의 식초로 조리합니다. 현지의 배합이나 원산지 제품을 그대로 재현한 요리가 아닌 가정용 응용입니다.",
    localTable: { region: "프랑스 · 노르망디, 페이드오주의 사과 식탁", ingredient: "사과 · 크림 · 버터 · 닭고기", season: "현지 9~12월 사과 숙기 · 국내 가을 사과로 응용", note: "노르망디관광청은 사과가 보통 9~12월에 익는다고 설명하며 식용과 양조용 품종을 구분합니다. 국내 홍로는 통상 9월 상·중순에 익지만 저장·유통 기간과 실제 작황은 별개입니다. 국내 사과를 현지 양조용 사과로, 일반 크림을 이지니 원산지 제품으로 소개하지 않습니다. 양송이는 재배·유통되는 제품을 사용합니다." },
    cookingTime: 45, difficulty: "쉬움", servings: 2, visualLabel: "NORMANDY APPLE TABLE", visualCaption: "사과 껍질의 붉은빛과 크림색, 과수원 식탁을 떠올리는 리넨 선", keywords: ["노르망디", "사과", "크림치킨", "양송이", "가을저녁", "브레이즈", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["뼈·껍질 없는 냉장 닭다리살 1팩 → 400g 사용", "단단한 사과 1개 → 껍질째 씨·심을 제거한 과육 200g 사용", "양송이버섯 1팩 → 150g, 양파 1개 → 100g 사용", "무가당 동물성 생크림 1팩(200ml 안팎) → 120ml · 가당 휘핑크림 제외", "무염버터 1팩 → 15g, 바게트 또는 담백한 통밀빵 1봉 → 180g 사용"] },
      { title: "집에서 준비할 양념과 도구", items: ["식용유 5ml, 물 150ml와 농도 조절용 30~60ml", "일반 사과식초 1작은술(5ml) · 식초 음료나 농축 식초 제외", "소금 총 2g 이내 · 닭 밑간 1g + 마무리 1g 이내, 후추 약간", "건조 파슬리 1/2작은술(선택)", "뚜껑 있는 넓은 팬(26~28cm), 집게, 저울, 식품용 중심온도계, 생닭 전용 도마"] },
    ],
    steps: [
      { title: "사과와 채소부터, 닭은 따로", description: "사과를 씻어 씨와 심을 제거하고 껍질째 두께 1.5cm의 쐐기 모양으로 썹니다. 양파는 잘게 썰고 양송이는 4등분합니다. 별도 도마에서 닭을 두께 2cm 안팎, 4~5cm 크기로 잘라 물기를 닦고 소금 1g과 후추를 뿌립니다.", tip: "생닭은 씻어 물을 튀기지 않습니다. 생닭을 만진 손·도구를 씻고, 익힌 음식에 쓸 집게와 접시를 분리합니다." },
      { title: "사과를 먼저 구워 덜기", description: "팬에 버터 10g을 녹여 중불에서 사과를 한 겹으로 놓습니다. 양면을 합쳐 3~4분, 연한 구운 색이 생길 때까지 익혀 깨끗한 접시에 덜어 둡니다. 속까지 무르게 만들 필요는 없습니다." },
      { title: "닭과 양송이에 구운 향 더하기", description: "같은 팬에 식용유를 두르고 닭을 펼쳐 양면 합계 6~7분 굽습니다. 아직 속이 덜 익은 닭을 따로 덜고, 팬에 남은 버터 5g과 양파·양송이를 넣어 4~5분 볶습니다. 갈색 볶음 자국은 남기되 검게 탄 부분은 닦아 냅니다.", tip: "작은 팬은 닭을 나눠 구우면 시간이 더 걸립니다. 닭을 잠시 덜어 둔 접시는 완성 음식에 다시 쓰지 않습니다." },
      { title: "뚜껑을 덮어 중심까지 익히기", description: "물 150ml와 식초 5ml를 넣어 팬의 갈색 볶음 자국을 주걱으로 풀고, 닭과 덜어 둔 접시의 육즙을 돌려 넣습니다. 끓으면 중약불로 줄여 뚜껑을 덮고 8~10분 익힙니다. 큰 조각 여러 개의 가장 두꺼운 중심이 74°C 이상인지 확인하고 부족하면 더 가열합니다.", tip: "색이나 조리 시간만으로 익힘을 판단하지 않습니다. 물이 먼저 줄면 1~2큰술 보충합니다. 중간에 덜었던 닭은 이 단계에서 이어서 완전히 익힙니다." },
      { title: "크림과 사과를 합쳐 빵과 내기", description: "뚜껑을 열고 생크림 120ml를 넣어 약불에서 3~4분 부드럽게 졸입니다. 구운 사과를 넣고 1~2분 데웁니다. 숟가락 뒷면에 얇게 묻는 농도가 되면 맛을 보고 남은 소금을 조금씩 넣습니다. 선택한 파슬리를 뿌리고 데운 빵 90g씩을 곁들여 두 접시에 나눕니다.", tip: "소스가 너무 되면 물을 1큰술씩 넣고, 묽으면 약불에서 조금 더 졸입니다. 센 불로 오래 끓이지 않습니다. 빵은 닭이 익는 동안 별도 마른 팬이나 토스터로 데웁니다." },
    ],
    substitutions: ["사과는 단단한 홍로·아리수 등 식용 사과를 사용하고 무른 과일은 피합니다. 현지 양조용 사과나 드라이 시드르와 같은 맛을 내는 대체는 아닙니다.", "양송이 대신 새송이 150g을 한입 크기로 썰어 쓸 수 있습니다. 크림은 무가당 동물성 제품을 사용하며 우유만 같은 양으로 넣으면 소스가 묽어집니다.", "사과식초는 일반 양조식초 5ml로 바꾸거나 생략할 수 있습니다. 달콤한 사과주스·탄산음료로 물을 바꾸면 소스가 지나치게 달아집니다.", "빵 대신 지은 밥 400g을 나눠 곁들여도 됩니다. 밥을 새로 짓는 시간은 별도이며, 포장 중량과 매장 재고는 구매 시 확인합니다."],
    tips: ["45분은 냉장 순살과 손질·병행 조리 기준입니다. 냉동 닭은 미리 냉장 해동하며 뼈 있는 닭은 이 조리 시간의 그대로 대체가 아닙니다.", "사과는 먼저 구웠다가 마지막에 넣어 형태를 살립니다. 붉은 껍질, 노릇한 면, 크림을 두르는 순간과 빵으로 소스를 떠먹는 한입을 촬영해 보세요.", "유제품과 밀 성분을 확인합니다. 남은 음식은 2시간 이내(기온 32°C 초과 시 1시간 이내) 얕은 용기에 나눠 냉장하고, 3~4일 이내 먹으며 중심 74°C 이상으로 재가열합니다."],
    publishedAt: "2026-09-30", relatedStorySlugs: [], sources: Object.values(normandyChickenSources), palette: { from: "#f5e7d4", mid: "#dfb393", to: "#bd796c", ink: "#583a35" },
  },
  {
    slug: "tuscan-inspired-ribollita", title: "토스카나식 리볼리타", country: "italy", category: "main", experienceStatus: "researched",
    summary: "콩과 케일·양배추를 푹 끓이고 빵을 풀어 걸쭉하게 만드는 2인분 저녁입니다. 토스카나의 리볼리타를 국내 채소와 익힌 통조림 콩으로 응용해, 다음 날까지 기다리지 않고 당일 완성합니다.",
    culturalNote: "리볼리타는 ‘다시 끓인 것’이라는 이름처럼 남은 채소·콩 수프에 빵을 더해 다시 데우던 토스카나 농가의 음식 문화와 연결됩니다. 보통 다음 날 재가열하는 방식과 달리, 이 레시피는 익힌 콩과 국내 케일로 만드는 당일용 가정 응용입니다.",
    localTable: { region: "이탈리아 · 토스카나의 농가 식탁", ingredient: "카볼로 네로 · 카넬리니 콩 · 담백한 빵 · 국내 케일로 응용", season: "가을부터 추운 계절의 빵 수프", note: "토스카나관광청은 리볼리타를 가을 메뉴로 소개하고, 카볼로 네로는 겨울 텃밭 채소로 설명합니다. 피렌체 안내는 첫 겨울 서리 뒤의 맛을 강조하므로 9월을 수확 절정으로 단정하지 않습니다. 국내 일반 케일과 양배추의 유통, 저장 통조림 콩은 현지 품종·수확 달력과 구분합니다." },
    cookingTime: 60, difficulty: "쉬움", servings: 2, visualLabel: "TUSCAN BREAD SOUP", visualCaption: "콩과 빵의 크림빛, 토스카나의 흙빛과 언덕을 떠올리는 선", keywords: ["리볼리타", "리볼리따", "토스카나", "콩수프", "빵수프", "케일", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["완전 조리 흰콩 통조림 1캔(400g 안팎) → 헹구고 국물 뺀 콩 240g · 카넬리니 또는 흰강낭콩, 고형량 확인", "케일 1봉 → 굵은 줄기를 제거한 잎 100g, 양배추 소포장 → 잎 150g", "감자 1~2개 → 껍질 제거 후 150g, 당근 1개 → 80g 사용", "양파 1개 → 80g, 줄기셀러리 소포장 → 40g, 마늘 소포장 → 2쪽(10g)", "무가당 다진 토마토 통조림 1캔 → 150g · 달게 양념된 파스타 소스 제외", "바게트 또는 담백한 통밀빵 1봉 → 180g · 크림·설탕 토핑 없는 빵"] },
      { title: "집에서 준비할 양념과 도구", items: ["올리브유 총 20ml · 볶기 15ml + 완성 후 5ml", "물 700ml · 콩 으깨기에 150ml + 냄비에 550ml, 농도 조절용 뜨거운 물 100~200ml", "소금 1/4작은술 이내, 후추 약간 · 통조림과 빵의 염도에 따라 조절", "2.5L 이상 두꺼운 냄비와 뚜껑, 체, 포크나 감자 으깨개, 주걱", "다음 날 다시 먹을 때 사용할 얕은 보관 용기와 식품용 중심온도계"] },
    ],
    steps: [
      { title: "채소와 콩, 빵 준비", description: "채소를 씻고 양파·당근·셀러리·감자를 1cm 크기로 썹니다. 케일의 질긴 줄기를 제거하고 양배추와 함께 2cm 폭으로 썹니다. 마늘은 다집니다. 콩은 헹궈 물기를 빼고 절반인 120g을 물 150ml와 포크로 으깹니다. 빵은 얇게 썰어 한입 크기로 찢습니다.", tip: "완전히 익힌 통조림 콩 기준입니다. 건조 콩이나 생콩을 같은 시간으로 대체하지 마세요. 빵은 안전하게 보관한 것으로 준비하고, 곰팡이나 변질이 있으면 쓰지 않습니다." },
      { title: "향채를 부드럽게 볶기", description: "냄비에 올리브유 15ml와 양파·당근·셀러리를 넣고 중약불에서 6~7분 볶습니다. 갈색이 진하게 나기보다 양파가 반투명해지도록 익힙니다. 마늘을 넣어 30초 볶고 토마토 150g을 더해 1분 섞습니다." },
      { title: "잎채소와 감자를 푹 끓이기", description: "감자·케일·양배추와 물 550ml를 넣습니다. 끓기 시작하면 약불로 줄여 뚜껑을 조금 열고 20~25분 끓입니다. 중간에 저어 주고 감자가 포크로 쉽게 으깨지고 잎채소가 부드러워졌는지 확인합니다. 단단하면 물을 조금 보충해 더 끓입니다." },
      { title: "콩과 빵으로 걸쭉하게", description: "으깬 콩과 남은 통콩 120g을 넣어 5분 끓입니다. 빵 180g을 나눠 넣고 약불에서 8~10분 저으며 끓입니다. 빵이 국물을 머금고 풀어져 주걱으로 떴을 때 부드럽게 떨어지는 농도로 만듭니다. 너무 되면 뜨거운 물을 50ml씩 넣습니다.", tip: "빵을 넣은 뒤에는 바닥에 눌어붙기 쉽습니다. 불을 낮추고 바닥까지 자주 저으세요. 빵의 종류에 따라 필요한 물이 달라집니다." },
      { title: "올리브유를 둘러 두 그릇에", description: "맛을 본 뒤 소금을 조금씩 넣고 후추로 마무리합니다. 두 그릇에 나눠 담고 올리브유 5ml를 나누어 두릅니다. 바로 따뜻하게 먹습니다. 빵이 국물에 풀리는 장면과 숟가락에 함께 올라오는 콩·잎채소를 촬영해 보세요.", tip: "다음 날 먹을 분량은 냄비째 실온에 밤새 두지 않습니다. 조리 후 2시간 이내(기온 32°C 초과 시 1시간 이내) 얕은 용기에 소분해 냉장합니다. 다시 먹을 때 물을 조금 더해 골고루 저으며 끓이고 중심 74°C 이상을 확인합니다." },
    ],
    substitutions: ["현지 카볼로 네로 대신 국내 일반 케일을 사용합니다. 없으면 시금치 100g을 콩과 함께 넣어 충분히 익히되, 잎의 향과 질감이 달라집니다.", "흰콩을 구하기 어려우면 완전 조리 병아리콩 또는 강낭콩 통조림 240g으로 응용할 수 있습니다. 병아리콩은 더 거칠게 으깨지고 강낭콩은 색이 달라집니다. 건조 콩과 달콤한 베이크드빈은 그대로 대체하지 않습니다.", "셀러리가 없으면 양파 40g을 추가합니다. 국내 빵은 토스카나의 무염 빵보다 짤 수 있으므로 소금은 마지막에 조절합니다.", "촉촉한 새 빵은 마른 팬에서 약불로 3~5분 가볍게 말려 쓰면 농도를 맞추기 쉽습니다. 오래된 빵이 필수라는 뜻은 아닙니다."],
    tips: ["약 60분은 손질과 조리를 포함한 당일 버전입니다. 다음 날 다시 끓이는 전통 방식의 보관 시간까지 포함하지는 않습니다.", "콩의 일부는 으깨고 일부는 남겨 크리미한 국물과 알갱이 식감을 함께 만듭니다. 크림이나 치즈를 넣지 않아도 빵과 콩으로 농도가 생깁니다.", "밀·셀러리 등 알레르기 유발 성분과 통조림 보관 지침을 확인합니다. 냉장한 수프는 3~4일 이내 먹거나 냉동하고, 먹을 양만 덜어 충분히 재가열합니다."],
    publishedAt: "2026-09-28", relatedStorySlugs: [], sources: Object.values(ribollitaSources), palette: { from: "#f3e6d5", mid: "#d8b393", to: "#b88365", ink: "#513c30" },
  },
  {
    slug: "new-mexico-inspired-calabacitas", title: "뉴멕시코식 칼라바시타스", country: "usa", category: "main", experienceStatus: "researched",
    summary: "호박·옥수수·풋고추를 볶는 뉴멕시코의 채소 요리를 애호박과 피망으로 만듭니다. 익힌 콩과 따뜻한 토르티야를 곁들인 2인분 저녁으로, 달큰한 채소와 녹는 치즈를 한입에 싸 먹습니다.",
    culturalNote: "뉴멕시코관광청이 소개하는 칼라바시타스는 여린 호박에 옥수수와 풋고추를 더하는 채소 요리입니다. 집마다 배합이 다르며 치즈를 넣기도 합니다. 오늘은 국내 재료에 맞춘 가정용 응용으로, 별도의 콩 곁들임과 토르티야까지 한 끼로 구성했습니다.",
    localTable: { region: "미국 · 뉴멕시코", ingredient: "여린 호박 · 옥수수 · 풋고추 · 국내 애호박과 피망으로 응용", season: "뉴멕시코 남부 9월 수확 식탁", note: "NMFMA의 남부 지역 9월 제철 목록에는 옥수수·풋고추·여름호박이 포함됩니다. 고도와 날씨에 따라 실제 수확은 달라집니다. 국내 애호박·피망은 시설재배 등으로 연중 유통되고, 통조림 옥수수와 콩은 저장 제품입니다. 이 재료를 뉴멕시코산이나 현지 햇수확 재료라고 소개하지 않습니다." },
    cookingTime: 35, difficulty: "쉬움", servings: 2, visualLabel: "NEW MEXICO HARVEST", visualCaption: "옥수수의 금빛과 볶은 채소, 사막의 흙빛을 떠올리는 선", keywords: ["뉴멕시코", "칼라바시타스", "애호박", "옥수수", "풋고추", "토르티야", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["애호박 1~2개 → 꼭지 제거 후 350g 사용", "초록 피망 1개 → 씨 제거 후 100g, 양파 1개 → 100g 사용", "토마토 1개 → 150g, 마늘 소포장 → 2쪽(10g) 사용", "옥수수 통조림 1캔 → 국물 뺀 알갱이 150g 사용", "완전 조리 강낭콩 통조림 1캔(400g 안팎) → 국물 뺀 콩 240g 사용 · 고형량 확인", "토르티야 1봉 → 지름 약 20cm 4장(총 160g 안팎) 사용", "슈레드 체더 또는 모차렐라 1봉 → 60g 사용", "맵지 않은 풋고추 소포장(선택) → 1개(10g) 사용"] },
      { title: "집에서 준비할 양념", items: ["식용유 15ml(1큰술) · 없으면 1병 구매", "소금 1/4작은술 이내, 후추 약간 · 치즈와 콩의 염도에 맞춰 조절", "콩 데울 물 30ml(2큰술), 채소에 보충할 물 15~30ml"] },
      { title: "준비 도구", items: ["뚜껑 있는 넓은 프라이팬(28cm 안팎), 작은 냄비", "도마, 칼, 체, 주걱, 저울 · 재가열 시 식품용 중심온도계"] },
    ],
    steps: [
      { title: "채소와 통조림 준비", description: "채소를 씻습니다. 애호박은 두께 1cm의 반달, 피망과 양파는 1~2cm 크기, 토마토는 작은 조각으로 썰고 마늘은 다집니다. 선택한 풋고추는 씨를 빼고 잘게 썹니다. 옥수수와 콩은 각각 체에 받쳐 헹구고 물기를 뺍니다.", tip: "이 조리 시간은 이미 완전히 익힌 통조림 콩 기준입니다. 마른 콩이나 생강낭콩을 바로 넣어 짧게 익히는 방식으로 바꾸지 않습니다." },
      { title: "호박과 피망을 노릇하게", description: "중강불로 달군 팬에 식용유와 양파를 넣어 2분 볶습니다. 애호박과 피망을 넣고 넓게 펴 6~8분 볶습니다. 계속 뒤적이지 말고 한 면이 살짝 노릇해지면 뒤집습니다. 마늘과 선택한 풋고추를 넣어 30초 더 볶습니다." },
      { title: "옥수수와 토마토 더하기", description: "옥수수와 토마토, 소금 절반을 넣고 중약불로 줄입니다. 뚜껑을 덮어 5~7분, 호박이 부드럽되 모양을 유지할 때까지 익힙니다. 바닥이 마르면 물을 1큰술씩 보충합니다. 물기가 많으면 뚜껑을 열어 1~2분 더 볶습니다." },
      { title: "콩과 토르티야 데우기", description: "채소가 익는 동안 작은 냄비에 익힌 콩과 물 30ml를 넣고 저어 가며 약불로 3~5분 따뜻하게 데웁니다. 토르티야는 제품 표시대로 전자레인지 또는 별도 마른 팬에서 데우고 덮어 둡니다. 콩은 채소와 별도로 곁들입니다." },
      { title: "치즈를 녹여 한 상 차리기", description: "채소에 치즈 60g을 고루 뿌려 뚜껑을 덮고 약불로 1~2분 녹입니다. 후추를 넣고 맛을 본 뒤 필요한 만큼만 소금을 더합니다. 두 접시에 콩과 채소를 나누고 토르티야 2장씩 곁들여 조금씩 싸 먹습니다.", tip: "촬영은 노릇한 호박, 금빛 옥수수, 치즈가 녹는 순간과 토르티야에 담는 한입을 순서대로 담아 보세요." },
    ],
    substitutions: ["애호박은 주키니 350g으로 바꿀 수 있습니다. 단호박은 익는 시간과 질감이 달라 그대로 바꾸지 않습니다.", "현지 뉴멕시코 칠리 대신 피망과 선택한 풋고추를 씁니다. 향과 매운맛이 같지는 않으며, 매운 고추만 100g 넣는 대체는 피합니다.", "강낭콩은 완전 조리 병아리콩 통조림 240g으로 바꿔도 됩니다. 토마토 소스가 든 베이크드빈은 간과 맛이 달라 이 배합의 기준이 아닙니다.", "옥수수는 익힌 무가당 알갱이로 준비합니다. 토르티야가 없으면 지은 밥 400g을 나눠 곁들여도 됩니다. 포장 중량과 매장 재고는 다르므로 라벨을 확인하세요."],
    tips: ["약 35분은 손질과 병행 조리를 포함합니다. 작은 팬에서는 두 번 나눠 볶아야 수분이 덜 생기며 시간이 더 걸릴 수 있습니다.", "치즈의 짠맛을 확인하고 마지막에 간하세요. 토르티야는 채소를 먹기 직전에 담아야 눅눅해지지 않습니다.", "남은 음식은 2시간 이내(기온 32°C 초과 시 1시간 이내) 얕은 용기에 나눠 냉장하고, 다시 먹을 때 중심 74°C 이상으로 데웁니다. 토르티야는 따로 보관합니다."],
    publishedAt: "2026-09-27", relatedStorySlugs: [], sources: Object.values(calabacitasSources), palette: { from: "#f7e9ce", mid: "#e6bf76", to: "#bf815e", ink: "#613d2c" },
  },
  {
    slug: "ishikari-inspired-salmon-chanchanyaki", title: "홋카이도식 연어 찬찬야키", country: "japan", category: "main", experienceStatus: "researched",
    summary: "연어와 양배추, 버섯을 미소·버터와 함께 덮어 익힌 뒤 굵게 풀어 나눕니다. 홋카이도 이시카리의 찬찬야키에서 영감을 얻은 2인용 팬 요리로, 따뜻한 밥을 곁들여 저녁 한 상을 차립니다.",
    culturalNote: "찬찬야키는 이시카리에 전해 오는 연어와 채소의 찜구이입니다. 큰 철판을 쓰던 방식을 가정에서는 팬과 연어 토막으로 옮겨 즐깁니다. 여기서는 국내에서 구하는 무염 연어와 채소에 맞춰 양념·수분을 조절한 응용 배합을 소개합니다.",
    localTable: { region: "일본 · 홋카이도 이시카리", ingredient: "가을 백연어 · 양배추 · 버섯 · 국내 구매 연어로 응용", season: "현지 이시카리 백연어 어획기 9~11월", note: "홋카이도청의 백연어 자료는 이시카리의 어획기를 9~11월로 안내합니다. 한국에서 판매하는 대서양연어 등 양식·수입 연어는 현지 가을 백연어와 종류·산지·유통이 다릅니다. 포장의 원산지와 어종을 확인하고, 국내 구매 시기를 홋카이도의 제철과 같다고 보지 않습니다. 재배 버섯과 유통 채소도 가을에만 구하는 재료가 아닙니다." },
    cookingTime: 35, difficulty: "쉬움", servings: 2, visualLabel: "ISHIKARI SALMON PAN", visualCaption: "연어의 산호빛, 미소의 황갈색, 이시카리 바다를 떠올리는 물결", keywords: ["홋카이도", "이시카리", "찬찬야키", "연어", "미소버터", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["가시 제거한 무염 생연어 필레 1팩 → 350g 사용 · 175g씩 2조각, 두께 2~3cm", "양배추 소포장 → 심을 제거한 잎 250g 사용", "양파 1개 → 100g, 당근 1개 → 50g 사용", "만가닥버섯 또는 느타리버섯 1팩 → 밑동 제거 후 100g 사용", "일본식 미소 작은 팩 → 30g 사용 · 제품 염도에 따라 조절", "무염버터 1팩 → 15g 사용", "즉석밥 200g 안팎 2개 또는 지은 밥 총 400g"] },
      { title: "양념과 찜에 쓸 물", items: ["미소에 섞을 물 45ml, 미림 1큰술(15ml), 설탕 1½작은술(6g)", "다진 생강 1작은술(5g), 후추 약간", "식용유 1작은술(5ml), 팬 가장자리에 부을 물 60ml", "바닥이 마를 때 보충할 물 15~30ml"] },
      { title: "준비 도구", items: ["지름 약 28cm의 깊은 프라이팬과 잘 맞는 뚜껑", "생선용 도마, 깨끗한 뒤집개, 식품용 중심온도계"] },
    ],
    steps: [
      { title: "채소부터 씻고 썰기", description: "양배추 잎은 약 4cm 크기로, 양파는 5mm 두께로 썹니다. 당근은 두께 2mm의 짧은 채로 썰고 버섯은 밑동을 제거해 작게 나눕니다. 밥은 별도로 준비합니다.", tip: "단단한 양배추 심은 제거합니다. 얇은 당근과 작은 버섯 송이가 연어와 비슷한 시간에 익습니다." },
      { title: "연어와 미소 양념 준비", description: "연어의 잔가시를 살펴 빼고 종이타월로 물기를 닦습니다. 별도 도마에서 두 조각으로 나눈 뒤 후추만 살짝 뿌립니다. 깨끗한 볼에 미소 30g, 물 45ml, 미림, 설탕, 생강을 풀어 섞습니다.", tip: "미소가 짭짤하므로 생선에 소금을 따로 뿌리지 않습니다. 생선을 만진 손과 도구는 씻고 완성 음식용 도구와 구분합니다." },
      { title: "팬에 채소 바닥 만들기", description: "팬에 식용유를 두르고 중불에서 양파와 당근을 2분 볶습니다. 양배추와 버섯을 넣어 1분 섞은 뒤 바닥에 고르게 펼칩니다. 채소를 짙게 태우지 말고 살짝 숨만 죽입니다." },
      { title: "연어를 얹어 덮어 익히기", description: "채소 위에 연어 두 조각을 겹치지 않게 놓습니다. 껍질이 있으면 아래로 향하게 합니다. 양념을 연어와 채소에 고르게 끼얹고 버터를 나눠 올립니다. 팬 가장자리에 물 60ml를 붓고 뚜껑을 덮습니다. 김이 나면 중약불로 낮춰 10~14분 익힙니다.", tip: "증기가 유지될 정도의 불을 씁니다. 중간에 바닥이 마르면 물 15~30ml를 보충합니다. 뜨거운 증기는 얼굴 반대쪽으로 빼며 뚜껑을 엽니다." },
      { title: "속까지 익힌 뒤 굵게 풀기", description: "가장 두꺼운 연어 살의 중심이 63°C 이상인지 온도계로 확인합니다. 부족하면 덮어 더 익히고 다시 측정합니다. 당근과 양배추도 부드러워졌는지 확인한 뒤 깨끗한 뒤집개로 연어를 큼직하게 풀어 채소·양념과 가볍게 섞습니다.", tip: "팬 바닥이나 껍질을 피하고 살 중심을 측정합니다. 시간이나 겉의 색만으로 판단하지 않습니다. 국물이 많으면 뚜껑을 열고 1~2분 더 가열하되 바닥이 타지 않게 합니다." },
      { title: "밥과 함께 두 사람의 저녁", description: "즉석밥은 포장 안내대로 데웁니다. 연어와 채소를 두 접시에 나누고 한 사람당 밥 약 200g씩 곁들입니다. 촉촉한 양념을 조금씩 밥에 얹고 남은 잔가시도 살피며 먹습니다. 껍질은 바삭한 구이 식감이 아니므로 취향에 따라 덜어냅니다." },
    ],
    substitutions: ["현지 가을 백연어 대신 무염 대서양연어 등으로 만들 수 있습니다. 지방량과 식감은 달라집니다. 훈제연어·소금절임 연어는 이 배합의 생연어와 같은 재료가 아닙니다.", "일본식 미소가 없으면 한식 된장 20g부터 넣습니다. 발효 향과 염도가 다르므로 같은 맛의 재현이 아닌 응용입니다. 추가 간은 생선을 넣기 전 양념에서 조절합니다.", "만가닥버섯은 느타리 또는 얇게 썬 양송이 100g으로 바꿉니다. 미림을 빼려면 같은 양의 물 15ml를 넣습니다. 버터를 빼고 식용유 5ml를 더하면 유제품 없는 응용이 됩니다.", "냉동 연어는 포장의 해동 지침을 확인해 미리 냉장 해동합니다. 진공 포장 제품은 해동 전 개봉 여부 등 제품 지침을 따릅니다. 해동 시간은 35분에 포함되지 않습니다."],
    tips: ["약 35분은 냉장 연어와 준비된 밥 기준입니다. 생쌀로 밥을 지으면 취사 시간을 별도로 잡습니다. 작은 팬에 재료를 쌓기보다 넓은 팬에서 연어를 한 층으로 놓습니다.", "촬영할 때는 뚜껑을 열어 오르는 김, 산호색 연어 사이의 양배추와 버섯, 살결을 굵게 풀어 섞는 장면을 이어 보세요. 반쯤 익힌 생선을 촬영 때문에 실온에 오래 두지 않습니다.", "남은 음식은 얕은 용기에 나눠 조리 후 2시간 안에 냉장합니다. 기온이 32°C를 넘으면 1시간 안에 넣고, 다시 먹을 때는 중심 74°C 이상으로 데웁니다. 생선·대두·우유와 미소 제품의 밀·보리 등 알레르기 표시도 확인합니다."],
    publishedAt: "2026-09-26", relatedStorySlugs: [], sources: Object.values(chanchanyakiSources), palette: { from: "#f6e7dc", mid: "#e3ad97", to: "#bc7766", ink: "#573a35" },
  },
  {
    slug: "graubunden-inspired-barley-soup", title: "그라우뷘덴식 보리 수프", country: "switzerland", category: "main", experienceStatus: "researched",
    summary: "보리와 잘게 썬 채소, 베이컨을 푹 끓여 크림으로 부드럽게 마무리합니다. 스위스 그라우뷘덴의 보리 수프를 국내 쌀보리와 대파로 응용해, 빵과 함께 나누는 두 사람의 저녁입니다.",
    culturalNote: "그라우뷘덴관광청의 뷘트너 게르슈텐주페는 보리·채소·육류를 함께 끓이는 지역 수프입니다. 현지의 도정 보리와 건조·훈제 육류 대신 국내 도정 쌀보리와 슬라이스 베이컨을 쓰고, 콩을 생략해 작은 냄비에 맞췄습니다. 특정 가문의 정통 배합을 재현한 것이 아닌 가정용 응용입니다.",
    localTable: { region: "스위스 · 그라우뷘덴의 산지 식탁", ingredient: "보리 · 리크와 뿌리채소 · 국내에서는 대파와 줄기셀러리로 응용", season: "가을에 끓이는 한 냄비 · 저장 곡물은 연중 활용", note: "스위스 채소생산자협회가 안내하는 줄기셀러리의 제철은 5~12월입니다. 리크는 연중 공급되며, 뿌리셀러리는 11~5월 저장품이 유통됩니다. 보리도 저장해 연중 먹는 곡물입니다. 국내 구매 시에는 실제 산지·유통 표시를 확인하고, 현지 달력을 한국의 대파·줄기셀러리 수확기에 적용하지 않습니다." },
    cookingTime: 110, difficulty: "쉬움", servings: 2, visualLabel: "ALPINE BARLEY SOUP", visualCaption: "통통한 보리의 크림빛과 알프스를 떠올리는 푸른 회색", keywords: ["그라우뷘덴", "스위스", "보리수프", "게르슈텐주페", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["도정 쌀보리 1봉 → 마른 상태 100g 사용 · 통겉보리·보리차용 볶은 보리 제외", "슬라이스 베이컨 1팩 → 100g 사용", "당근 1개 → 손질 후 100g, 양파 1개 → 80g 사용", "양배추 소포장 → 단단한 심을 제거한 잎 100g 사용", "대파 1봉 → 흰 부분과 연녹색 부분 60g 사용", "줄기셀러리 소포장 → 질긴 섬유를 벗겨 50g 사용", "무가당 동물성 생크림 작은 팩 → 60ml 사용", "통밀빵 또는 바게트 1봉 → 160g 사용"] },
      { title: "집에서 준비할 양념과 국물", items: ["무염버터 10g, 월계수 잎 1장(선택), 후추 약간", "저염 채소육수 1L · 시판 농축액은 제품 희석 비율로 준비", "농도 조절용 뜨거운 물 100~300ml, 보리 불릴 찬물 500ml", "소금은 마지막에 한 꼬집부터 · 베이컨과 육수의 염도에 따라 생략"] },
      { title: "준비 도구", items: ["2.5L 이상 두꺼운 냄비와 뚜껑, 체, 주걱", "저울과 계량컵, 식품용 중심온도계"] },
    ],
    steps: [
      { title: "보리를 불리며 채소 준비", description: "쌀보리를 씻어 찬물 500ml에 30분 불린 뒤 체에 밭칩니다. 그동안 양파·당근·셀러리는 5mm 크기로, 양배추는 짧고 가는 채로 썹니다. 대파는 잎 사이 흙을 씻어 얇게 썰고 베이컨은 별도 도마에서 1cm 폭으로 자릅니다.", tip: "도정 정도에 따라 불림과 삶는 시간이 달라집니다. 제품에 더 긴 불림이 안내되어 있으면 그 시간을 따르고 총 조리 시간에 더합니다." },
      { title: "베이컨과 향채 볶기", description: "냄비에 베이컨을 넣고 중불에서 제품 안내에 따라 충분히 익힙니다. 기름이 많이 나오면 조금 덜어냅니다. 버터와 양파·당근·셀러리·대파를 넣어 중약불에서 4~5분 볶고, 양배추를 넣어 2분 더 볶습니다.", tip: "짙은 갈색을 내기보다 채소의 숨을 부드럽게 죽입니다. 냄비 바닥이 마르면 준비한 육수를 1~2큰술 넣습니다." },
      { title: "보리와 국물 합치기", description: "물기를 뺀 보리를 넣어 1분 섞고 준비한 채소육수의 남은 분량과 선택한 월계수 잎을 넣습니다. 한 번 끓으면 바닥까지 저어 보리가 달라붙지 않게 하고 불을 낮춥니다." },
      { title: "보리 속까지 부드럽게", description: "뚜껑을 조금 열어 약불에서 45~60분 은근하게 끓입니다. 중간중간 바닥을 저으며 물이 줄면 뜨거운 물을 100ml씩 보충합니다. 보리 한 알을 덜어 식혀 씹었을 때 단단한 심 없이 부드럽게 익어야 합니다. 덜 익었으면 물을 보충하며 더 끓입니다.", tip: "타이머보다 곡물의 익힘을 우선합니다. 국물은 죽처럼 되직해지기 전에 조절하고, 끓어 넘치지 않도록 곁에서 확인합니다." },
      { title: "크림을 넣어 마무리", description: "월계수 잎을 건져내고 생크림 60ml를 넣습니다. 약불에서 3~5분 잘 저어 전체를 뜨겁게 데운 뒤 맛을 보고 후추와 필요한 소금만 더합니다. 되직하면 뜨거운 물을 조금씩 넣어 떠먹기 편한 농도로 맞춥니다." },
      { title: "빵과 함께 두 그릇에", description: "빵을 마른 팬이나 토스터로 가볍게 데웁니다. 수프를 깊은 그릇 두 개에 나누고 한 사람당 빵 80g씩 곁들입니다. 보리와 채소가 함께 올라오도록 바닥부터 저어 담고 뜨거울 때 먹습니다." },
    ],
    substitutions: ["현지 리크 대신 대파를 썼습니다. 리크를 구하면 같은 무게 60g을 씁니다. 뿌리셀러리 대신 쓴 줄기셀러리는 향과 식감이 다르며, 없으면 당근 50g을 더합니다.", "현지 롤게르슈테는 도정 보리입니다. 국내 쌀보리는 품종과 가공 정도가 다르므로 같은 시간에 익는다고 보장하지 않습니다. 압맥은 제품의 불림·가열 안내에 맞춰 시간을 줄이고 식감을 확인합니다.", "베이컨은 완전히 가열된 햄 100g으로 바꿀 수 있습니다. 채소를 볶은 뒤 국물과 함께 넣고 중심까지 충분히 데웁니다. 육류를 빼려면 양송이 150g을 먼저 볶아 쓰되 지역 수프의 채식 응용으로 봅니다.", "생크림은 우유 100ml로 바꾸면 더 가볍고 묽어집니다. 가당 휘핑 토핑은 사용하지 않습니다. 보리와 곁들이는 밀빵에는 글루텐이 있으니 알레르기 정보를 확인합니다."],
    tips: ["약 110분에는 보리 불림 30분과 그동안의 손질이 포함됩니다. 보리 제품과 불 세기에 따라 더 걸리며, 껍질이 단단한 통보리는 이 시간표에 맞지 않습니다.", "보리가 국물을 계속 흡수하므로 식탁에 내기 직전에 농도를 조절합니다. 크림을 붓는 장면과 국자에 담긴 보리·주황 당근·연녹색 파를 가까이 촬영해 보세요.", "남은 수프는 깊은 냄비째 실온에 두지 말고 얕은 용기에 나눠 2시간 안에 냉장합니다. 32°C를 넘는 환경에서는 1시간 안에 넣습니다. 다시 먹을 때는 물을 더해 저으며 중심 74°C 이상으로 데웁니다."],
    publishedAt: "2026-09-25", relatedStorySlugs: [], sources: Object.values(barleySoupSources), palette: { from: "#e8eef0", mid: "#abc1c6", to: "#819fa9", ink: "#2c4857" },
  },
  {
    slug: "swabian-inspired-onion-tart", title: "슈바벤식 양파 타르트", country: "germany", category: "main", experienceStatus: "researched",
    summary: "양파를 천천히 부드럽게 볶아 달걀·크림·베이컨과 함께 반죽에 채워 굽습니다. 독일 슈바벤의 츠비벨쿠헨을 국내 마트 재료로 응용한, 샐러드와 나누는 두 사람의 저녁입니다.",
    culturalNote: "슈투트가르트관광청은 츠비벨쿠헨을 슈바벤 음식으로 소개하고, 지역 식문화 자료는 빵 굽는 날 함께 만들던 음식으로 설명합니다. 가을에는 포도 수확과 새 와인의 식탁에도 등장합니다. 여기서는 인스턴트 드라이이스트와 국내 양파를 쓰는 20cm 크기의 가정용 배합으로 구성했습니다.",
    localTable: { region: "독일 · 슈투트가르트와 슈바벤", ingredient: "양파 · 발효 반죽 · 달걀과 크림", season: "가을의 양파 타르트 · 저장 양파는 연중 활용", note: "독일 연방영양센터는 양파가 연중 유통되며 8월~1월에 특히 공급이 많다고 설명합니다. 이는 모든 달이 수확철이라는 뜻이 아닙니다. 현지의 가을 식문화를 참고하되 한국에서 산 양파는 실제 산지와 저장 상태를 따르고 독일의 달력을 국내 수확기에 그대로 적용하지 않습니다." },
    cookingTime: 120, difficulty: "보통", servings: 2, visualLabel: "SWABIAN ONION TART", visualCaption: "양파의 금빛과 갓 구운 반죽의 따뜻한 갈색", keywords: ["슈바벤", "슈투트가르트", "양파타르트", "츠비벨쿠헨", "가을저녁", "이마트장보기"],
    ingredientGroups: [
      { title: "이마트 장보기 · 구매 단위 → 2인분 사용량", items: ["양파 1망 또는 중간 크기 3개 → 껍질 제거 후 500g 사용", "달걀 1팩 → 2개(껍질 제외 약 100g) 사용", "무가당 동물성 생크림 1팩 → 100ml 사용 · 설탕 든 휘핑크림 제외", "슬라이스 베이컨 1팩 → 60g 사용", "샐러드용 잎채소 1봉 → 100g 사용", "중력분 1봉 → 반죽 150g + 덧가루 10g 이내 사용", "인스턴트 드라이이스트 소포장 → 3g 사용", "우유 작은 팩 → 80ml 사용, 무염버터 1팩 → 반죽 20g + 틀용 3g 사용"] },
      { title: "집에서 준비할 양념", items: ["설탕 3g, 소금 2g(반죽용) + 속재료용 한 꼬집", "식용유 1작은술(5ml), 후추 약간", "빵가루 1큰술(약 6g) · 반죽 바닥용", "캐러웨이 씨 1/4작은술(선택) · 큐민과 다른 향신료", "샐러드용 올리브유 2작은술(10ml), 식초 1작은술(5ml), 소금 약간"] },
      { title: "준비 도구", items: ["오븐, 지름 약 20cm·깊이 3cm 이상 금속 타르트 틀 또는 분리형 케이크 틀", "저울, 볼, 밀대, 넓은 프라이팬, 종이 포일과 오븐 장갑", "식품용 중심온도계"] },
    ],
    steps: [
      { title: "반죽해 부풀리기", description: "중력분 150g과 이스트 3g, 설탕 3g, 소금 2g을 섞습니다. 미지근한 우유 80ml와 부드러운 버터 20g을 넣어 7~10분 치댑니다. 덮어서 따뜻한 곳에 40~60분 두고 부피가 약 1.5~2배가 될 때까지 기다립니다.", tip: "우유는 뜨겁지 않게 준비하고 이스트 제품 지시를 우선합니다. 서늘하면 발효가 더 걸립니다. 생밀가루 반죽은 맛보지 않습니다." },
      { title: "베이컨과 양파 익히기", description: "발효하는 동안 양파를 3mm 두께로 썰고 베이컨은 1cm 폭으로 자릅니다. 팬에 베이컨을 넣어 제품 지시에 따라 충분히 볶고 깨끗한 접시에 덜어냅니다. 팬의 과한 기름은 덜어내고 식용유 1작은술과 양파를 넣어 중약불에서 20~25분 부드럽게 볶습니다.", tip: "양파를 짙은 갈색으로 만들기보다 숨이 죽고 물기가 줄도록 볶습니다. 눌어붙으면 물 1큰술씩 보충하고 마지막에 수분을 날립니다." },
      { title: "식힌 양파에 속재료 섞기", description: "양파를 넓은 그릇에 펴서 약 10분 미지근하게 식힙니다. 달걀 2개와 생크림 100ml, 익힌 베이컨을 섞고 후추와 선택한 캐러웨이를 더합니다. 베이컨에 간이 있으므로 소금은 한 꼬집만 넣거나 생략합니다. 달걀을 넣은 뒤에는 생으로 맛보지 않습니다." },
      { title: "틀에 반죽을 펴고 채우기", description: "오븐을 일반 가열 기준 200°C로 예열합니다. 틀 바닥에 종이 포일을 깔고 옆면에 버터 3g을 바릅니다. 발효한 반죽을 가볍게 눌러 가스를 빼고 덧가루를 조금 쓰며 지름 약 26cm로 밉니다. 틀에 넣어 바닥과 높이 약 3cm의 가장자리를 만들고 빵가루를 뿌린 뒤 속을 고르게 채웁니다." },
      { title: "노릇하게, 중심까지 굽기", description: "오븐 아래쪽 선반에서 35~45분 굽습니다. 가운데가 액체처럼 흔들리지 않고 반죽 바닥이 익었는지 확인합니다. 중심온도 74°C 이상을 확인하고 부족하면 더 굽습니다. 윗면만 빨리 진해지면 포일을 느슨하게 덮어 속을 마저 익힙니다.", tip: "시간과 표면 색만으로 익힘을 판단하지 않습니다. 탐침이 틀 바닥에 닿지 않도록 음식 중심을 측정합니다. 오븐과 틀에 따라 시간이 달라집니다." },
      { title: "잠시 식혀 샐러드와 차리기", description: "틀째 10분 두어 속이 안정되면 장갑을 끼고 조심해서 꺼냅니다. 씻어 물기를 뺀 잎채소에 올리브유·식초·소금을 먹기 직전에 섞습니다. 타르트를 4조각으로 잘라 한 사람당 2조각씩 샐러드와 함께 담습니다." },
    ],
    substitutions: ["생크림은 사워크림 100g으로 바꾸면 산미가 더해집니다. 가당 요거트나 휘핑 토핑은 같은 양의 대체 재료가 아닙니다.", "베이컨을 빼려면 양송이 100g을 잘게 썰어 별도 팬에서 수분이 없어질 때까지 충분히 볶아 넣고 간을 조절합니다.", "캐러웨이는 없으면 생략합니다. 큐민은 향이 달라 같은 재료로 소개하지 않습니다. 인스턴트 드라이이스트와 베이킹파우더도 같은 양으로 바꾸지 않습니다.", "20cm 금속 틀 기준입니다. 더 작은 틀에 전량을 넣으면 넘치거나 속이 늦게 익을 수 있습니다. 오븐이 없는 경우 프라이팬만으로 같은 결과를 내는 레시피는 아닙니다."],
    tips: ["약 120분에는 발효·양파 식힘·구운 뒤 식힘이 포함됩니다. 양파 손질과 볶기는 발효 중 진행하며, 실제 발효와 굽기 상태에 따라 더 걸릴 수 있습니다.", "핵심은 양파의 수분을 팬에서 먼저 줄이는 것입니다. 뜨거운 양파에 달걀을 섞으면 부분적으로 굳으므로 반드시 한 김 식힙니다.", "양파의 부피가 줄어드는 과정과 한 조각을 들어 올린 단면을 촬영해 보세요. 남은 음식은 소분해 냉장 보관하고 다시 먹을 때 중심 74°C 이상으로 데웁니다."],
    publishedAt: "2026-09-23", relatedStorySlugs: ["stuttgart-swabian-table"], sources: Object.values(onionTartSources), palette: { from: "#f2e4cc", mid: "#d6bb89", to: "#b59058", ink: "#60452f" },
  },
  {
    slug: "chicken-mushroom-takikomi-gohan",
    localTable: {
      region: "일본 · 가을의 식탁",
      ingredient: "표고·느타리·쌀",
      season: "가을의 버섯 요리",
      note: "일본에서 버섯밥은 가을의 맛을 즐기는 한 방식입니다. 국내 마트의 재배 버섯을 사용하는 가정용 응용이며, 특정 지역산 버섯이나 가을에만 유통되는 상품을 뜻하지 않습니다. 시가현의 쇼이메시는 함께 읽을 수 있는 별도의 지역 양념밥 이야기입니다.",
    },
    title: "가을 버섯 닭고기 솥밥",
    country: "japan",
    category: "main",
    experienceStatus: "researched",
    summary: "표고와 느타리, 닭다리살을 쌀과 함께 익혀 버섯 향을 담은 저녁. 일본의 다키코미고항을 이마트에서 장볼 수 있는 재료로 응용한 2인분 냄비밥입니다.",
    culturalNote: "다키코미고항은 쌀에 재료와 양념을 함께 넣어 짓는 일본의 밥 요리입니다. 일본 농림수산성의 Taste of Japan에 소개된 닭고기·버섯밥을 참고하되, 여기서는 국내 마트의 표고·느타리와 닭다리살로 양과 간을 구성했습니다. 특정 지역의 전통 배합을 그대로 재현한 조리법은 아닙니다.",
    cookingTime: 70,
    difficulty: "보통",
    servings: 2,
    visualLabel: "AUTUMN IN A POT",
    visualCaption: "MUSHROOM · CHICKEN · TAKIKOMI GOHAN",
    keywords: ["버섯솥밥", "닭고기솥밥", "다키코미고항", "가을집밥", "이마트장보기", "냄비밥"],
    ingredientGroups: [
      {
        title: "이마트 장보기 · 구매 단위 → 2인분 사용량",
        items: [
          "뼈 없는 냉장 닭다리살 1팩(250g 이상) → 250g 사용",
          "생표고버섯 1팩(100g 이상) → 100g 사용",
          "느타리버섯 1팩(100g 이상) → 100g 사용",
          "당근 1개 → 40g 사용",
          "쪽파 1단(선택) → 1줄기 사용",
          "집에 쌀이 없으면 백미 1봉 → 불리기 전 200g 사용",
        ],
      },
      {
        title: "집에서 준비할 밥물과 양념",
        items: [
          "진간장 20ml(4작은술) · 없으면 1병 구매",
          "미림 10ml(2작은술) · 없으면 물 10ml와 설탕 1/4작은술로 대체",
          "물 250ml · 간장과 미림을 합쳐 총 밥물 280ml",
          "쌀을 씻고 불릴 물 별도 · 밥물에 포함하지 않음",
        ],
      },
      { title: "준비 도구", items: ["뚜껑이 잘 맞는 두꺼운 냄비(지름 약 18~20cm)", "저울, 계량컵, 체, 주걱", "식품용 중심온도계, 생닭 전용 도마와 칼"] },
    ],
    steps: [
      {
        title: "쌀 불리기",
        description: "백미 200g을 씻어 새 물에 30분 불리고 체에서 5분 물기를 뺍니다. 불리는 동안 나머지 재료를 준비합니다. 불린 쌀의 무게가 아닌 마른 쌀의 무게를 기준으로 계량하세요.",
        tip: "총 70분에는 불리기와 뜸 들이기가 포함됩니다. 냉동 닭고기를 쓰면 냉장 해동 시간은 별도입니다.",
      },
      {
        title: "버섯과 닭고기 손질",
        description: "표고는 밑동의 단단한 부분을 제거해 얇게 썰고, 느타리는 밑동을 잘라 가닥을 나눕니다. 당근은 가늘게 썰고 쪽파는 송송 썹니다. 닭다리살은 두께와 폭 약 2cm의 작은 조각으로 자릅니다. 생닭을 만진 손과 도구는 씻고 완성 음식용 도구와 분리합니다.",
      },
      {
        title: "간장 밥물과 재료 담기",
        description: "계량컵에 간장 20ml와 미림 10ml를 담고 물 250ml를 더해 총 280ml로 맞춥니다. 냄비에 물기를 뺀 쌀과 밥물을 넣고 평평하게 폅니다. 닭고기, 당근, 버섯을 위에 고르게 얹습니다. 밥을 짓기 전에는 재료를 쌀 속에 섞지 않습니다.",
        tip: "즉석밥·찹쌀·현미용 배합이 아닙니다. 미림을 물로 바꾸어도 액체의 총량은 280ml로 유지하세요.",
      },
      {
        title: "약불로 밥 짓고 익힘 확인",
        description: "중불에서 밥물이 끓기 시작하면 뚜껑을 덮고 아주 약한 불로 약 20분 익힙니다. 이후 큰 닭고기 조각 여러 개의 중심을 온도계로 확인해 모두 74°C 이상일 때 불을 끕니다. 미달이면 뚜껑을 덮어 더 가열하고 재측정합니다. 밥물이 말랐다면 뜨거운 물을 1큰술씩 보충합니다.",
        tip: "냄비와 화력에 따라 시간은 달라집니다. 닭고기의 색이나 20분이라는 시간만으로 익힘을 판단하지 마세요. 온도 확인 전에는 맛보지 않습니다.",
      },
      {
        title: "뜸 들이고 한 상 차리기",
        description: "닭고기의 익힘을 확인하고 불을 끈 뒤 뚜껑을 덮은 채 10분 뜸을 들입니다. 뚜껑을 몸 반대쪽으로 열어 뜨거운 김을 피하고, 주걱으로 바닥부터 살살 섞습니다. 쪽파를 뿌려 두 그릇에 나누고 집에 있는 김치나 무절임을 곁들입니다.",
      },
    ],
    substitutions: [
      "느타리 대신 새송이버섯 100g을 얇게 썰어 쓰세요. 표고와 다른 버섯을 섞으면 향과 씹는 맛이 달라집니다.",
      "닭다리살 대신 뼈 없는 닭가슴살 250g을 같은 크기로 썰어 사용할 수 있습니다. 부위에 관계없이 중심 74°C 이상을 확인합니다.",
      "미림이 없으면 물 10ml와 설탕 1/4작은술로 바꾸세요. 쪽파는 생략해도 됩니다.",
      "위 장보기 단위는 필요한 양 이상을 사기 위한 기준입니다. 실제 포장 중량과 매장별 재고는 다르므로 라벨을 확인하세요.",
    ],
    tips: [
      "밥알이 아직 단단하면 뜨거운 물 1~2큰술을 더하고 약불로 3~5분 추가 가열한 뒤 다시 뜸을 들이세요.",
      "버섯 향을 살리려면 처음부터 간장을 더 넣기보다 완성 후 개인 그릇에서 간을 조절하세요.",
      "촬영은 뜸을 마친 뚜껑 열기, 버섯의 결, 밥을 섞는 주걱 소리, 한 숟갈 순서로 연결해 보세요. 카메라와 손은 뜨거운 김이 나오는 길에서 비켜 둡니다.",
      "남은 재료는 포장의 보관 안내를 따릅니다. 식품용 온도계는 사용 전후 세척하고 제품에 더 높은 가열 기준이 있으면 그 안내를 따르세요.",
    ],
    publishedAt: "2026-09-19",
    relatedStorySlugs: [],
    sources: [
      { label: "일본 농림수산성 · Taste of Japan — 닭고기와 버섯 다키코미고항", url: "https://japan-food.jetro.go.jp/fr/recipes/detail/72.html" },
      { label: "Yutaka — 가을 버섯 다키코미고항과 밥물 계량 (2026.09.01)", url: "https://shop.yutaka.london/blogs/recipes/takikomi-gohan-recipe" },
      { label: "농촌진흥청 — 느타리버섯 재배환경과 연중 재배사 운영", url: "https://www.rda.go.kr/middlePopOpenPopNongsaroDBView.do?no=1729" },
      { label: "FoodSafety.gov — 닭고기 중심온도 74°C와 식품용 온도계", url: "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures" },
    ],
    palette: { from: "#e9dfc8", mid: "#c7bb97", to: "#87977b", ink: "#283c2b" },
  },
  {
    "slug": "mantua-inspired-pumpkin-gnocchi",
    "localTable": {
      "region": "이탈리아 · 롬바르디아 만토바",
      "ingredient": "호박 · 버터 · 숙성 치즈",
      "season": "만토바의 가을 호박 식탁",
      "note": "만토바의 가을에는 지역 호박을 뇨키와 토르텔리로 즐깁니다. 여기서는 국내 마트의 단호박을 사용하며 만토바산과 같은 품종·산지를 뜻하지 않습니다. 현지 가을 식문화와 한국의 수확·저장·수입 유통 시기는 구분하고, 구매 시 원산지와 보관 안내를 확인하세요."
    },
    "title": "단호박 버터 뇨키",
    "country": "italy",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "구운 단호박을 작은 뇨키로 빚어 버터와 치즈에 버무리는 든든한 두 사람의 저녁. 만토바의 호박 요리에서 영감을 받아 국내 단호박과 중력분으로 구성한 가정용 응용입니다.",
    "culturalNote": "만토바에서는 호박을 뇨키, 토르텔리, 리소토로 즐깁니다. 롬바르디아주의 호박 뇨키 배합을 참고한 두 사람의 저녁입니다. 국내 단호박·중력분으로 만들고, 세이지 대신 파슬리를 선택 재료로 쓰는 가정용 응용입니다.",
    "cookingTime": 85,
    "difficulty": "보통",
    "servings": 2,
    "visualLabel": "GOLDEN AUTUMN GNOCCHI",
    "visualCaption": "MANTOVA · PUMPKIN · BUTTER",
    "keywords": [
      "단호박뇨키",
      "호박뇨키",
      "만토바",
      "롬바르디아",
      "가을저녁",
      "이마트장보기"
    ],
    "ingredientGroups": [
      {
        "title": "이마트 장보기 · 구매 단위 → 2인분 사용량",
        "items": [
          "단호박 1통(약 1kg) → 껍질·씨를 뺀 생과육 600g 이상을 굽고, 익혀 수분을 줄인 과육 400g 사용",
          "중력분 1봉 → 반죽 200g + 필요 시 보정 20g 이내 + 덧가루 20g 이내",
          "달걀 1팩 → 껍데기를 뺀 달걀 1개(약 50g) 사용",
          "무염버터 1팩 → 30g 사용",
          "파르메산 또는 그라나 파다노 치즈 1팩(40g 이상) → 곱게 갈아 40g 사용",
          "건조 파슬리 1병(선택) → 1/2작은술 사용"
        ]
      },
      {
        "title": "집에서 준비할 양념과 삶는 물",
        "items": [
          "소금 2g(반죽용) + 12g(삶는 물용)",
          "물 2L(삶기용) · 완성 직전 삶은 물 30~60ml 따로 보관",
          "후추 1/4작은술 · 취향에 맞게 조절"
        ]
      },
      {
        "title": "준비 도구",
        "items": [
          "오븐 또는 에어프라이어, 오븐 장갑",
          "저울, 포크, 볼, 반죽용 판과 칼",
          "넓은 팬, 냄비, 구멍 국자, 가는 탐침의 식품용 온도계"
        ]
      }
    ],
    "steps": [
      {
        "title": "호박을 잘라 굽기",
        "description": "오븐을 200°C로 예열합니다. 단호박 겉면을 씻어 물기를 닦고 안정된 도마에서 잘라 씨와 껍질을 제거합니다. 생과육 600g 이상을 2~3cm 두께로 썰어 겹치지 않게 놓고 30~35분, 포크로 쉽게 으깨질 때까지 굽습니다.",
        "tip": "단단한 호박은 무리하게 자르지 말고 손질된 생단호박을 사용하세요. 에어프라이어는 180°C에서 20~30분을 기준으로 확인하며, 용량이 작아 나눠 구우면 총 시간이 늘어납니다."
      },
      {
        "title": "수분을 줄여 정확히 계량하기",
        "description": "구운 과육을 포크로 곱게 으깹니다. 물기가 고이면 팬의 약불에서 2~3분 저어 수분을 날린 뒤, 넓은 접시에 펴서 약 10분 미지근하게 식힙니다. 이 상태의 퓌레를 정확히 400g 계량합니다.",
        "tip": "생호박 400g을 바로 쓰는 배합이 아닙니다. 품종마다 굽고 남는 양이 달라 조금 넉넉하게 굽습니다. 뜨거운 퓌레에 달걀을 넣지 마세요."
      },
      {
        "title": "짧게 섞어 반죽하기",
        "description": "퓌레에 달걀 1개와 소금 2g을 섞고 중력분 200g을 두 번에 나눠 넣습니다. 가루가 보이지 않을 정도로 주걱으로 접어 섞습니다. 빵 반죽처럼 오래 치대지 말고, 부드럽고 약간 끈적이는 상태에서 멈춥니다.",
        "tip": "밀가루와 달걀이 들어간 생반죽은 맛보지 않습니다. 사용한 손과 도구를 씻고, 완성 음식을 담을 접시와 분리합니다."
      },
      {
        "title": "작게 빚고 한 알 먼저 확인하기",
        "description": "냄비에 물 2L와 소금 12g을 끓입니다. 판에 덧가루를 얇게 뿌리고 반죽을 나누어 지름 약 1.5cm의 줄로 만든 뒤 2cm 길이로 자릅니다. 포크 뒷면에 살짝 굴려 골을 냅니다. 먼저 한 알을 다음 단계대로 완전히 삶아 형태를 확인합니다.",
        "tip": "물에서 쉽게 풀어지면 남은 반죽에 밀가루 10g을 섞어 다시 확인하되 추가량은 20g 이내로 합니다. 반죽이 부드러워 줄로 만들기 어렵다면 작은 숟가락 두 개로 같은 크기로 떠 넣어도 됩니다."
      },
      {
        "title": "속까지 충분히 삶기",
        "description": "뇨키를 두 번으로 나눠 넣고 물이 잔잔하게 끓도록 유지합니다. 바닥에 붙지 않게 한 번 저은 뒤 떠오르면 2~3분 더 익힙니다. 큰 조각의 중심을 가는 식품용 온도계로 확인해 71°C 이상 충분히 가열하고, 부족하면 더 삶아 재확인합니다. 구멍 국자로 건져 물기를 뺍니다.",
        "tip": "떠오름이나 시간만으로 익힘을 판단하지 않습니다. 조각이 크면 더 오래 익히고, 완전히 가열한 한 알을 잘라 밀가루가 덜 익은 심이 없는지도 확인하세요. 마지막 삶은 물 60ml를 덜어 둡니다."
      },
      {
        "title": "버터와 치즈로 윤기 내기",
        "description": "넓은 팬의 중약불에서 버터 30g을 녹입니다. 뇨키와 삶은 물 30ml를 넣고 팬을 살살 흔들어 1~2분 버무립니다. 불을 끄고 치즈 40g, 후추, 선택한 파슬리를 넣습니다. 되직하면 남은 삶은 물을 조금 더 넣어 두 접시에 나눕니다.",
        "tip": "치즈를 넣은 뒤 센 불로 끓이면 뭉치기 쉽습니다. 파슬리를 쓰는 마무리는 이 레시피의 가정용 응용이며, 세이지를 쓰면 향이 달라집니다."
      }
    ],
    "substitutions": [
      "통단호박 대신 손질 생단호박 600g 이상을 써도 됩니다. 수분 많은 늙은 호박과 가당 퓌레는 같은 배합으로 대체하지 마세요.",
      "파르미자노 레자노·그라나 파다노 대신 파르메산 가루도 가능합니다. 혼합 제품은 간과 녹는 정도가 달라집니다.",
      "파슬리는 생략 가능합니다. 생세이지를 쓰면 물기를 완전히 닦은 잎 4장을 버터에 30초 데워 향을 냅니다.",
      "오븐 대신 에어프라이어를 쓰되, 제품 설명과 호박의 익힘을 함께 확인하세요.",
      "구매 단위는 예시입니다. 이마트 등 매장의 재고·포장 중량·원산지는 방문 시 확인하세요."
    ],
    "tips": [
      "총 85분은 예열·굽기·식히기·성형·삶기 포함입니다. 처음 빚거나 나눠 구우면 더 걸릴 수 있습니다.",
      "밀가루를 늘리기보다 호박의 수분을 줄여 400g을 계량하세요. 오래 치대면 식감이 무거워집니다.",
      "촬영은 주황빛 단면, 포크 자국, 떠오르는 뇨키, 내려앉는 치즈 순서로 연결하세요. 손과 카메라는 뜨거운 김을 피합니다.",
      "밀·달걀·유제품이 들어갑니다. 대체 재료의 성분 표시도 확인하세요."
    ],
    "publishedAt": "2026-09-20",
    "relatedStorySlugs": [],
    "sources": [
      {
        "label": "만토바 관광 포털 — 지역 호박과 뇨키·토르텔리·리소토",
        "url": "https://turismo.mantova.it/cosa-mangiare/171/zucca-mantovana"
      },
      {
        "label": "만토바시 — Mantova Gustosa: 지역 식문화와 가을 호박 뇨키",
        "url": "https://www.comune.mantova.it/area-documentale/turismo-allegati/3245-mantovagustosa-2025-rid/file"
      },
      {
        "label": "롬바르디아주 — 익힌 호박·밀가루·달걀을 쓰는 뇨키 배합",
        "url": "https://www.buonalombardia.regione.lombardia.it/wps/portal/site/buonalombardia/DettaglioRedazionale/ricette/gnocchi-zucca"
      },
      {
        "label": "FDA — 밀가루와 달걀이 들어간 생반죽은 먹지 않기",
        "url": "https://www.fda.gov/consumers/consumer-updates/flour-raw-food-and-other-safety-facts"
      },
      {
        "label": "FoodSafety.gov — 달걀이 들어간 요리의 중심온도 71°C",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      }
    ],
    "palette": {
      "from": "#f4dcae",
      "mid": "#d5a168",
      "to": "#ac6641",
      "ink": "#493021"
    }
  },
  {
    "slug": "auvergne-inspired-lentil-sausage-stew",
    "title": "오베르뉴풍 렌틸콩 소시지 스튜",
    "country": "france",
    "category": "main",
    "experienceStatus": "researched",
    "summary": "통렌틸콩과 향채를 은근히 끓이고 노릇하게 구운 소시지를 얹습니다. 빵으로 구수한 국물을 떠먹으며 프랑스 오베르뉴의 지역 재료에서 영감 받은 두 사람의 저녁을 차립니다.",
    "culturalNote": "오베르뉴 관광청은 르퓌 렌틸콩과 지역 샤퀴트리를 대표 식재료로 소개합니다. 이 레시피는 한국에서 구입하는 통렌틸콩과 시판 가열 소시지로 구성한 가정용 응용입니다. 일반 렌틸콩을 르퓌 원산지 제품으로 표시하지 않습니다.",
    "localTable": {
      "region": "프랑스 · 오베르뉴, 르퓌앙블레",
      "ingredient": "통렌틸콩 · 소시지 · 당근",
      "season": "현지 늦여름~초가을 수확 · 건조 콩은 연중 활용",
      "note": "오트루아르 지방정부의 통상 수확 안내는 8월부터 9월 중순까지입니다. 실제 일정은 작황에 따라 달라지며, 한국에서 유통되는 건조 렌틸콩의 산지와 수확 연도는 포장에서 확인합니다. 국내 구매 시기가 현지 햇수확 시기와 같다는 뜻은 아닙니다."
    },
    "cookingTime": 55,
    "servings": 2,
    "difficulty": "쉬움",
    "visualLabel": "AUVERGNE LENTILS",
    "visualCaption": "렌틸콩의 흙빛, 구운 소시지와 고원의 회청색",
    "keywords": [
      "프랑스",
      "오베르뉴",
      "르퓌",
      "렌틸콩",
      "소시지",
      "스튜",
      "가을",
      "저녁"
    ],
    "ingredientGroups": [
      {
        "title": "마트에서 살 재료 · 2인분 사용량",
        "items": [
          "갈색 또는 녹색 통렌틸콩 1봉(160g 이상) → 마른 상태 160g 사용",
          "이미 가열된 훈제 소시지 1팩(200g 이상) → 200g 사용 · 생소시지 제외",
          "양파 1개 → 120g, 당근 1개 → 100g 사용",
          "셀러리 1묶음 → 줄기 50g 사용 · 없으면 양파 50g 추가",
          "마늘 1망 → 2쪽(약 10g) 사용",
          "바게트 또는 식빵 1봉 → 160g 곁들이기"
        ]
      },
      {
        "title": "집에서 확인할 양념과 도구",
        "items": [
          "올리브유 또는 식용유 1큰술(15ml)",
          "물 700ml + 농도 조절용 뜨거운 물 100~200ml",
          "월계수잎 1장(선택), 후추 1/4작은술",
          "홀그레인 머스터드 2작은술(10g), 식초 1작은술(5ml) · 선택",
          "소금 1/4작은술 이내 · 마지막에 맛보고 조절",
          "지름 약 20cm의 뚜껑 있는 냄비, 프라이팬, 체, 식품용 중심온도계"
        ]
      }
    ],
    "steps": [
      {
        "title": "콩을 씻고 향채 썰기",
        "description": "렌틸콩의 이물질을 골라내고 체에 담아 흐르는 물로 씻습니다. 따로 불리지 않습니다. 양파, 당근, 셀러리는 5~7mm 크기로 썰고 마늘은 다집니다. 가열 소시지는 2cm 두께로 자릅니다.",
        "tip": "껍질을 벗긴 붉은 렌틸은 쉽게 풀어져 이 스튜의 알갱이 식감과 달라집니다. 통렌틸 제품을 고릅니다."
      },
      {
        "title": "소시지에 구운 색 내기",
        "description": "팬에 기름 절반을 두르고 중불에서 소시지를 3~4분 굴려가며 굽습니다. 노릇해지면 깨끗한 접시에 잠시 덜어 둡니다. 마지막에 냄비에서 다시 충분히 데울 예정입니다."
      },
      {
        "title": "냄비에 향채 볶기",
        "description": "냄비에 남은 기름과 양파, 당근, 셀러리를 넣고 중불에서 4~5분 볶습니다. 양파가 부드러워지면 마늘을 넣고 30초 더 볶아 향을 냅니다."
      },
      {
        "title": "렌틸콩을 은근하게 끓이기",
        "description": "렌틸콩, 물 700ml, 월계수잎을 냄비에 넣고 끓입니다. 끓어오르면 거품을 걷고 뚜껑을 조금 열어 약불에서 20~25분 끓입니다. 바닥이 붙지 않게 가끔 저으며 물이 먼저 줄면 뜨거운 물을 보충합니다.",
        "tip": "20분부터 한 알을 꺼내 확인합니다. 품종과 저장 기간에 따라 익는 시간이 달라지므로 제품 안내와 콩의 상태를 함께 봅니다. 머스터드와 식초는 아직 넣지 않습니다."
      },
      {
        "title": "소시지와 속까지 익히기",
        "description": "콩이 거의 부드러워지면 소시지를 넣고 5~10분 더 끓입니다. 콩 중심에 딱딱한 심이 없어야 하며, 소시지는 중심까지 74°C 이상 데웁니다. 콩이 단단하면 물을 보충해 더 끓입니다. 국물이 콩 사이에 촉촉하게 남도록 농도를 맞춥니다."
      },
      {
        "title": "간을 맞춰 빵과 차리기",
        "description": "월계수잎을 건져내고 불을 끕니다. 머스터드와 식초를 넣는다면 이때 섞고 후추를 더합니다. 소시지의 짠맛을 먼저 확인한 뒤 소금을 조금씩 넣습니다. 스튜가 끓는 동안 빈 팬에서 데운 빵을 두 그릇에 나누어 곁들입니다."
      }
    ],
    "substitutions": [
      "갈색 통렌틸과 녹색 통렌틸은 서로 바꿀 수 있으며 익는 시간을 조절합니다. 인증된 르퓌 렌틸콩을 구했다면 포장 조리 안내를 우선합니다.",
      "셀러리 대신 양파를 50g 더 넣고, 월계수잎·머스터드·식초는 생략해도 됩니다.",
      "빵 160g 대신 지은 밥 2공기를 곁들여도 됩니다. 밥 짓는 시간은 별도입니다.",
      "이마트 등 마트의 잡곡·수입 식품 코너와 소시지 코너에서 재료를 살펴보세요. 특정 지점의 재고·가격은 방문 전에 확인합니다."
    ],
    "tips": [
      "55분은 통렌틸콩과 이미 가열된 소시지 기준입니다. 콩의 저장 상태에 따라 시간이 더 걸릴 수 있습니다.",
      "소시지는 겉면이 갈색이어도 속까지 뜨거운지 확인합니다. 비가열 생소시지는 이 조리 시간의 대체 재료가 아닙니다.",
      "빵을 국물에 적시는 장면과 렌틸콩 알갱이가 남은 숟가락을 가까이 담으면 식감이 잘 보입니다.",
      "남은 스튜는 상온에 오래 두지 말고 소분해 냉장 보관하며, 다시 먹을 때는 중심까지 74°C 이상 재가열합니다."
    ],
    "publishedAt": "2026-09-21",
    "relatedStorySlugs": [
      "french-regional-gastronomy"
    ],
    "sources": [
      {
        "label": "오트루아르 지방정부 — 르퓌 렌틸콩의 재배 역사와 수확 시기",
        "url": "https://www.hauteloire.fr/La-Lentille-Verte-du-Puy.html"
      },
      {
        "label": "오베르뉴 관광청 — 지역 렌틸콩과 샤퀴트리 식문화",
        "url": "https://www.auvergne-destination.com/gastronomie-cuisine-et-terroir-dauvergne/"
      },
      {
        "label": "Lentils.org — 렌틸콩 세척과 익히는 방법",
        "url": "https://www.lentils.org/recipes-cooking/how-to-cook-lentils"
      },
      {
        "label": "FoodSafety.gov — 소시지와 재가열 음식의 중심온도",
        "url": "https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"
      }
    ],
    "palette": {
      "from": "#eee4cf",
      "mid": "#c2b098",
      "to": "#84989c",
      "ink": "#3b4446"
    }
  },
];
