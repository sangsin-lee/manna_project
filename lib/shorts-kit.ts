import type { Recipe } from "./content";
import { recipeFrames } from "./presentation";
import { getRecipeNarrative } from "./recipe-narratives";
import { siteConfig } from "./site";

export type ShortsCopy = { title: string; script: string; description: string; hashtags: string };
export type ShortsAngle = "tip" | "story";

// Keep the question and its answer together. Some recipes only have shopping,
// safety or filming notes, so their cooking cue comes from the method instead.
const closeUps: Record<string, [question: string, answer: string]> = {
  "kagawa-winter-shippoku-udon": [
    "우동 국물을 한입 가득 맛보려면 뭘 먼저 넣을까요?",
    "무와 당근을 넣을 때 길쭉하게 썬 유부도 같이 넣어 보세요. 채소의 단맛이 멸치 국물에 우러나는 동안 유부가 그 맛을 쏙 빨아들여요. 따로 데운 면에 건더기째 붓고 유부로 면을 감싸 드세요.",
  ],
  "shandong-winter-cabbage-jiaozi": [
    "배추만두를 빚다 보면 왜 자꾸 피가 젖을까요?",
    "잘게 썬 배추를 소금에 십 분만 절여 보세요. 한 줌씩 쥐어 물이 뚝뚝 떨어지지 않을 때까지 짜요. 돼지고기는 먼저 한 방향으로 저어 끈기를 내고, 배추는 마지막에 섞어야 만두를 빚기 편해요.",
  ],
  "san-francisco-winter-cod-cioppino": [
    "치오피노 속 대구살, 왜 자꾸 부서질까요?",
    "먼저 토마토를 으깨고 충분히 졸여요. 국물을 만든 뒤 두툼한 대구를 한 겹으로 놓고, 뒤집지 말고 가장자리의 국물을 끼얹어 보세요. 가장 두꺼운 곳이 63도 이상으로 익으면 넓은 국자로 떠냅니다.",
  ],
  "burgundy-beef-bourguignon": [
    "소고기를 구운 냄비, 바로 닦으시나요?",
    "바닥에 눌어붙은 갈색 자국이 소스 맛을 냅니다. 검게 타기 시작하면 불을 낮추세요. 양파와 마늘을 볶고 고기와 밀가루를 더한 뒤, 잠시 불을 끄고 와인을 부어 나무주걱으로 바닥을 긁어 주세요.",
  ],
  "japanese-beef-bean-sprout-stir-fry": [
    "숙주볶음에 자꾸 물이 고이나요?",
    "숙주 물기를 충분히 빼고 넓은 팬을 쓰세요. 차돌박이를 먼저 볶고, 마늘과 대파를 넣은 뒤 숙주를 센 불에 뒤집어 줍니다. 소고기는 완전히 익히세요.",
  ],
  "mala-tteokbokki": [
    "마라소스, 처음부터 두 큰술 다 넣으세요?",
    "제품마다 짠맛이 달라요. 두 사람 분량에 먼저 한 큰술만 풀어 주세요. 떡과 어묵을 익히고 배추와 대파까지 끓인 뒤, 국물 맛을 보며 반 큰술씩, 총 두 큰술까지만 넣어 보세요.",
  ],
  "same-day-kimjang-kimchi": [
    "절임배추로 한 시간 만에 김치통을 채우려면?",
    "받은 날 제품의 세척과 보관 안내부터 확인하세요. 배추 2kg을 채반에 놓고 30~40분 물을 빼는 동안 양념을 만듭니다. 한 잎에 먼저 발라 간을 보고, 버무린 김치는 바로 냉장하세요.",
  ],
  "punggi-ginseng-chicken-gomtang": ["수삼 향을 살리려면 간은 언제 할까요?", "수삼은 30g으로 시작하고 소금은 마지막에 넣으세요. 닭고기를 찢어 넣으면 국물과 함께 떠먹기 편합니다."],
  "uljin-red-snow-crab-egg-custard": ["게살 달걀찜, 꼭 소금을 넣어야 할까요?", "게살에 이미 간이 되어 있으면 소금은 생략하세요. 얕은 그릇에 나눠 찌면 가운데까지 익었는지 확인하기 쉽습니다."],
  "hadong-chestnut-yullan": ["율란에 꿀을 한 번에 다 넣어도 될까요?", "밤마다 수분이 달라요. 따뜻할 때 곱게 으깬 다음 꿀을 조금씩 섞어 손으로 빚을 수 있게 맞춰 주세요."],
  "goheung-yuja-salmon": ["연어에 유자청을 언제 바를까요?", "처음부터 두껍게 바르면 당분이 쉽게 타요. 연어를 먼저 굽고 소스를 얇게 발라 마저 구운 뒤 가장 두꺼운 곳이 63°C 이상인지 온도계로 확인하세요."],
  "yeongam-fig-cream-cheese-toast": ["무화과 토스트에 꿀이 꼭 필요할까요?", "무화과를 먼저 맛보세요. 충분히 달면 꿀은 건너뛰고 굵게 부순 호두를 올리세요."],
  "muan-octopus-yeonpotang": ["연포탕에 다시마를 끝까지 넣어 둘까요?", "물이 끓기 시작하고 2분 뒤 다시마를 건진 자리에 무를 넣으세요. 낙지는 가장 두꺼운 곳의 중심이 85°C에서 1분 이상 유지되는지 확인하세요."],
  "beolgyo-cockle-bibimbap": ["꼬막비빔밥, 양념을 다 넣기 전에 뭘 볼까요?", "충분히 가열한 꼬막의 물기를 빼고 짠맛에 맞춰 양념을 나눠 넣으세요. 밥 위에 오이와 부추, 김을 올려 바로 비빕니다."],
  "gochang-bokbunja-duck": ["복분자 소스에 씨가 씹힌다면?", "끓인 소스를 조심히 체에 내려 냄비에 돌려 넣으세요. 따뜻할 때 오리 위에 조금만 끼얹고 나머지는 따로 냅니다."],
  "iksan-sweet-potato-cheese-jeon": ["고구마전 속 치즈가 새어 나오나요?", "반죽 하나에 치즈를 10g씩 넣고 가장자리를 모아 틈을 꼭 붙이세요. 납작하게 누른 뒤 약불에서 천천히 익혀 주세요."],
  "jinan-shiitake-japchae": ["팬에서 당면이 뭉치기 시작한다면?", "삶은 당면에 간장 양념을 넣고 집게로 풀어 가며 볶으세요. 너무 되직하면 물을 조금씩 보충합니다."],
  "boeun-jujube-rice-porridge": ["대추죽, 어느 정도 걸쭉할 때 불을 끌까요?", "식으면서 더 되직해집니다. 주걱에서 살짝 흐를 때 불을 끄고 한김 식혀 드세요."],
  "danyang-garlic-roast-chicken": ["통마늘을 구운 팬에 마지막으로 뭘 넣을까요?", "닭이 속까지 충분히 익었는지 확인한 뒤 불을 끄세요. 버터와 레몬즙을 넣고 팬에 남은 구운 마늘과 섞어 줍니다."],
  "yesan-apple-crumble": ["크럼블 반죽은 얼마나 치대야 할까요?", "손끝으로 차가운 버터와 가루를 가볍게 비비세요. 콩알 크기의 부스러기가 되면 멈추고 사과 위에 얹어 굽습니다."],
  "hoengseong-gochujang-deodeok-gui": ["더덕을 굽기 전에 고추장부터 바르시나요?", "결이 벌어지게 가볍게 두드려 먼저 구우세요. 양념은 마지막에 양면에 얇게 바르고 약불에서 부드럽게 익힙니다."],
  "gapyeong-pine-nut-buckwheat-noodles": ["잣 소스가 너무 되직하면 어떻게 풀까요?", "차가운 물을 한 숟가락씩 넣으며 농도를 보세요. 남겨 둔 잣과 오이는 면 위에 올려 함께 먹습니다."],
  "jeju-tangerine-yogurt-cup": ["귤 요거트 컵, 비스킷까지 미리 넣어 둘까요?", "요거트와 완전히 식힌 귤 콩포트는 냉장해 두세요. 비스킷은 먹기 직전에 넣어야 바삭합니다."],
  "kyoto-inspired-yudofu": ["따뜻한 두부에 간장부터 부으시나요?", "첫 점은 그대로 맛보고 다음 점에는 갓 간 무를 얹어 보세요. 촉촉한 무가 간장을 머금어 짠맛과 산미가 한곳에 몰리지 않아요."],
  "new-orleans-red-beans-and-rice": ["콩 스튜, 콩을 얼마나 으깨야 할까요?", "익힌 콩의 3분의 1만 냄비 벽에 눌러 으깨 보세요. 바닥을 저으며 조금 더 끓이고, 너무 되직하면 물을 한 숟갈씩 더합니다."],
  "nagoya-inspired-miso-katsu": ["돈카츠에 미소 소스를 반만 붓는 이유는?", "썰어 놓은 돈카츠의 절반에만 소스를 끼얹어 보세요. 바삭한 쪽과 촉촉하게 간이 밴 쪽을 번갈아 먹을 수 있어요."],
  "carolina-inspired-bean-stuffed-sweet-potatoes": ["군고구마 안에 콩을 어떻게 채울까요?", "집게로 고구마를 잡고 길게 갈라 뜨거운 김을 빼세요. 포크로 속을 살짝 풀고 토마토와 콩으로 만든 소를 채운 뒤 치즈를 녹입니다."],
  "nagano-inspired-pumpkin-oyaki": ["오야키 반죽, 어디를 얇게 펼까요?", "둥글게 편 반죽의 가장자리만 얇게 늘려요. 식힌 단호박 소를 올리고 둘레를 모아 꼭 붙인 뒤 납작하게 눌러 줍니다."],
  "yamagata-inspired-taro-beef-imoni": ["이모니의 곤약은 어떻게 자를까요?", "숟가락으로 2cm 정도씩 얇게 뜯습니다. 데쳐야 하는 곤약은 포장 안내대로 데치고 그 물을 버린 뒤 토란과 함께 끓여 주세요."],
  "normandy-inspired-apple-cream-chicken": ["크림 소스에서 사과 모양을 살리려면?", "사과는 먼저 구워 덜어 놓으세요. 닭을 속까지 익히고 생크림을 졸인 뒤에 사과를 돌려 넣어 살짝 데웁니다."],
  "choo-inspired-garlic-butter-steak": ["마늘 버터 소스는 언제 곁들일까요?", "휴지를 마친 고기를 결 반대 방향으로 써세요. 밥과 옥수수를 곁들이고 소스를 조금씩 더해 가며 드세요."],
  "southern-style-fried-chicken": ["닭튀김을 한꺼번에 많이 넣으면 어떻게 될까요?", "튀김이 겹치면 기름 온도가 떨어지고 튀김옷이 벗겨지기 쉬워요. 튀긴 뒤 식힘망 위에서도 겹치지 않게 놓아 주세요."],
  "chipotle-inspired-chicken-rice-bowl": ["치폴레 라이스볼에 소스를 듬뿍 부으시나요?", "닭고기와 따뜻한 밥, 콩과 아삭한 양상추를 조금씩 섞어 보세요. 재료가 소스에 다 잠기지 않아야 한입에 여러 식감이 남아요."],
  "louisiana-inspired-shrimp-etouffee": ["새우 에투페의 루, 어디까지 볶을까요?", "버터와 밀가루가 연한 갈색이 될 때까지 저어 주세요. 검은 점이 보이거나 탄 냄새가 나면 루를 새로 만듭니다."],
  "verona-inspired-pumpkin-pork-risotto": ["리소토를 끓일 때 옆에 뜨거운 육수를 두는 이유는?", "차가운 육수를 계속 부으면 끓는 흐름이 끊겨요. 육수를 따뜻하게 유지하면서 쌀에 나눠 부어 익혀 주세요."],
  "juicy-pork-loin-steak": ["등심을 구운 팬으로 소스까지 만들려면?", "양파와 버섯을 부드럽게 볶고 물 두 큰술을 넣으세요. 남아 있는 갈색 육즙은 풀어 주고 탄 부분은 쓰지 않습니다."],
};

const storyHooks: Record<string, [question: string, story: string]> = {
  "kagawa-winter-shippoku-udon": [
    "사누키에서는 한 해의 마지막 날에 어떤 면을 먹을까요?",
    "가가와현에는 해를 넘기며 메밀국수 대신 싯포쿠 우동을 먹는 집도 있어요. 겨울 손님이 오면 내던 음식이기도 합니다. 무와 당근, 유부를 푸짐하게 끓여서 따끈한 우동 위에 한 국자씩 얹어요.",
  ],
  "shandong-winter-cabbage-jiaozi": ["산둥에서 동지 만두를 반으로 가르면 뭐가 나올까요?", "산둥 북부에선 부추와 달걀, 자오둥 어촌에선 삼치와 삼겹살을 넣기도 해요. 오늘은 산둥 중부의 밥상을 따라 달큰한 배추와 돼지고기를 넣고 반달 모양으로 빚었습니다."],
  "san-francisco-winter-cod-cioppino": ["빈손으로 돌아온 어부의 냄비에는 뭐가 담겼을까요?", "샌프란시스코 부둣가에는 이웃 배에서 생선과 게를 조금씩 보태 줬다는 이야기가 전합니다. 오늘은 그 항구의 해산물 스튜에 겨울 대구와 붉은대게살을 넣고 구운 빵을 곁들였어요."],
  "burgundy-beef-bourguignon": ["목초지와 포도밭을 한 냄비에 담으면?", "프랑스 부르고뉴에는 샤롤레 소를 키우는 목초지와 와인을 빚는 포도밭이 있어요. 그 둘을 잇는 요리가 소고기를 레드와인에 푹 익히는 뵈프 부르기뇽입니다. 예전에는 농가의 잔칫상에 오르던 스튜가 오늘날엔 가족이 함께 먹는 일상식이 됐죠."],
  "japanese-beef-bean-sprout-stir-fry": ["이자카야의 작은 접시가 집밥이 되면?", "일본 이자카야에서는 하루 일을 마치고 모여 여러 요리를 조금씩 주문해 나눠 먹습니다. 그 작은 접시에서 아이디어를 얻어 차돌박이와 숙주를 간장에 볶는 집밥으로 풀어냈어요."],
  "mala-tteokbokki": ["익숙한 분식에 얼얼한 끝맛을 더하면?", "고추장 떡볶이의 떡과 어묵은 그대로 씁니다. 여기에 마라소스를 풀고 알배추와 대파를 더해 집에서 끓이는 마라떡볶이예요. 부드러운 떡 사이로 배추가 아삭하게 씹혀요."],
  "same-day-kimjang-kimchi": ["김장하는 날, 이웃과 나누던 일은?", "늦가을 김장날엔 가족과 이웃이 배추 손질과 양념 바르기를 나눠 맡습니다. 집마다 양념과 젓갈 배합도 다르죠. 오늘은 시판 절임배추로 물을 빼는 사이에 김치소를 준비해 봅니다."],
};

function sentences(text: string) {
  // Preserve decimal quantities such as 1.5 and 0.5.
  return text.trim().split(/(?<=[.!?。])\s+/u).filter(Boolean);
}

function cookingTip(recipe: Recipe) {
  const options = [...recipe.steps.map((step) => step.tip || ""), ...recipe.tips];
  const tips = options.filter((text) =>
    text.length >= 15 && text.length <= 90 && /[.!?。]$/u.test(text)
    && !/촬영|장면|화면|보여|잘 드러|찍으면|담으면|담아 보세요|영상|표지|장보기|→|시간은|분은 |분에는|인분|재고|구입|기준|응용|다음 단계|소개합니다|해동|알레르기|표시|보관|별도|°|냉장|상온|손·|세제|비누|생닭|생밀가루|조리 시간|생고기|중심|맛보지|장갑/u.test(text)
  );
  return tips.find((text) => /면 |므로 |해야 |어야 |아야 |때문|기보다 |하려면 |쉽습/u.test(text))
    || tips[0] || sentences(recipe.steps.at(-1)?.description || recipe.summary)[0];
}

function hashtag(text: string) {
  return text.replace(/[^\p{L}\p{N}_]/gu, "");
}

// Each paragraph becomes a scene. Keep complete sentences within the video's
// time budget instead of clipping text (especially historical qualifications).
export function makeShortsCopy(recipe: Recipe, angle: ShortsAngle): ShortsCopy {
  const { title, slug, summary, culturalNote, keywords } = recipe;
  const [origin, culture, taste] = getRecipeNarrative(recipe)?.chapters || [];
  const isTip = angle === "tip";
  const [question, answer] = closeUps[slug] || [];
  const [storyHook, story] = storyHooks[slug] || [];
  const hook = isTip ? question : storyHook;
  const headline = hook || (isTip ? taste?.title : origin?.title);
  const detail = isTip ? answer || cookingTip(recipe) : story || origin?.body || culturalNote;
  const ending = "재료와 조리 순서는 만나의 식탁에서 확인하세요.";
  const tasting = sentences(taste?.body || summary);
  // The recipe title is also displayed on every scene. Lead with a question
  // or a concrete detail instead of reading the same introduction each time.
  const scenes = [hook, ...sentences(detail)].filter(Boolean);
  const extras = isTip || story ? tasting : [sentences(culture?.body || "")[0], ...tasting];
  let characters = scenes.join("").length;
  for (const line of extras) {
    if (characters >= 113) break;
    if (line && !scenes.includes(line) && characters + line.length <= 156) {
      scenes.push(line);
      characters += line.length;
    }
  }
  scenes.push(characters > 163 ? ending : `${title}, ${ending}`);

  const subjects = [title, ...keywords].map(hashtag).filter((tag) => tag && tag.length <= 12);
  const tags = new Set(Array.from(new Set(subjects)).slice(0, 4));
  tags.add(isTip ? "요리팁" : "음식이야기").add("만나의식탁").add("Shorts");
  return {
    title: headline ? `${headline} | ${title}` : title,
    script: scenes.join("\n\n"),
    description: `${title} · ${recipe.servings}인분 · ${recipe.cookingTime}분 · 난이도 ${recipe.difficulty}\n${detail}\n\n${sentences(summary)[0]}\n\n재료와 조리 순서\n${siteConfig.url}/recipes/${slug}#ingredients\n\n만나의 식탁 쇼츠 모음\n${siteConfig.url}/shorts`,
    hashtags: Array.from(tags, (tag) => "#" + tag).join(" "),
  };
}

export function studioRecipe(recipe: Recipe) {
  return {
    slug: recipe.slug, title: recipe.title, country: recipe.country,
    frames: recipeFrames(recipe),
    shorts: {
      tip: makeShortsCopy(recipe, "tip"),
      story: makeShortsCopy(recipe, "story"),
    },
  };
}
export type StudioRecipe = ReturnType<typeof studioRecipe>;
