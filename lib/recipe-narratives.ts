import type { Recipe, SourceLink } from "./content";
import { burgundyBeefSources, cioppinoSources, hanoiShrimpFritterSources, jiaoziSources, shippokuSources } from "./daily-sources";
import { hanjeongseonSources } from "./hanjeongseon-sources";
import { genevaEscaladeSoupSources, toyamaBuriDaikonSources, palermoArancineSources, beijingLambHotpotSources, tongyeongOysterRiceSources, oldenburgKaleSources, bagnaCaudaSources, oyakiSources, clamChowderSources, radishCakeSources, papetSources, broccoliPastaSources, riceSteamedPorkSources } from "./daily-sources";
import { usMexicanSources } from "./us-mexican-sources";
import { usChickenSources } from "./us-chicken-sources";
import { alpineMacaroniSources, barleySoupSources, bavarianDumplingSources, buckwheatGaletteSources, cabbageRollSources, calabacitasSources, chaCaSources, chanchanyakiSources, crabCurrySources, imoniSources, kiritanpoSources, lotusRibSoupSources, normandyChickenSources, onionTartSources, pumpkinRisottoSources, ribollitaSources, shrimpEtouffeeSources } from "./daily-sources";
import { koreaSources } from "./korea-sources";
import { gyeonggiSources } from "./gyeonggi-sources";
import { gangwonSources } from "./gangwon-sources";
import { chungnamSources } from "./chungnam-sources";
import { chungbukSources } from "./chungbuk-sources";
import { jeonbukSources } from "./jeonbuk-sources";
import { jeonnamSources } from "./jeonnam-sources";
import { gyeongbukSources } from "./gyeongbuk-sources";
import { gyeongnamSources } from "./gyeongnam-sources";

export type RecipeNarrativeChapter = {
  section: string;
  kicker: string;
  title: string;
  body: string;
};

type RecipeNarrative = {
  chapters: RecipeNarrativeChapter[];
  sources: SourceLink[];
};

type SceneCopy = [title: string, body: string];

// Keep historical claims separate from our interpretation of this recipe's taste.
function narrative(origin: SceneCopy, culture: SceneCopy, taste: SceneCopy, sources: SourceLink[]): RecipeNarrative {
  return {
    chapters: [origin, culture, taste].map(([title, body], index) => ({
      section: ["음식의 유래", "시대와 문화", "맛과 식감"][index],
      kicker: ["01 / ORIGIN", "02 / CULTURE", "03 / TASTE"][index],
      title,
      body,
    })),
    sources,
  };
}

const references = {
  hongKong: { label: "홍콩관광청 — 차찬텡의 역사와 아침 식사", url: "https://www.discoverhongkong.com/eng/food-and-drink/must-visit-cha-chaan-tengs.html" },
  izakaya: { label: "일본정부관광국 — 이자카야의 음식과 생활 문화", url: "https://www.japan.travel/de/de/guide/izakaya-japan-essen/" },
  macao: { label: "마카오정부관광청 — 매캐니즈 요리와 디저트", url: "https://www.macaotourism.gov.mo/en/dining/taste-of-macao/macanese-and-portuguese-dishes" },
  hawaii: { label: "하와이관광청 — 포케와 이주민의 식문화", url: "https://www.gohawaii.com/culinary-experiences-in-hawaii" },
  swabia: { label: "슈투트가르트관광청 — 슈바벤 음식과 마울타셴 설화", url: "https://presse.stuttgart-tourist.de/en/genuss/genuss-region-stuttgart" },
  swiss: { label: "스위스관광청 — 지역 음식, 퐁뒤와 뢰스티", url: "https://www.myswitzerland.com/en-us/planning/about-switzerland/custom-and-tradition/typical-food/" },
  pecorino: { label: "로마관광청 — 페코리노와 로마의 파스타 문화", url: "https://www.turismoroma.it/en/node/77583" },
} satisfies Record<string, SourceLink>;

// Every published recipe has an individually written opening. A new recipe can
// still render its existing culturalNote until its sourced narrative is added.
export const recipeNarratives: Record<string, RecipeNarrative> = {
  "kagawa-winter-shippoku-udon": narrative(
    ["에도 시대 병풍 속 우동 가게", "가가와현의 옛 사누키 땅에는 비가 적어 밀이 잘 자랐고, 앞바다의 이부키섬 일대에서는 국물을 낼 멸치가 많이 잡혔습니다. 에도 시대에 그린 곤피라 축제 병풍에도 우동 가게가 보여요. 당시 우동이 얼마나 친숙했는지 짐작할 수 있지만, 싯포쿠 우동을 처음 만든 시기는 분명하지 않습니다."],
    ["한 해의 마지막 날에도 우동 한 그릇", "가가와에서는 겨울 손님을 맞을 때 무와 당근을 넉넉히 썰고 유부와 함께 끓여 우동 위에 얹어 내곤 합니다. 섣달그믐이면 해를 넘기며 먹는 메밀국수 대신 이 싯포쿠 우동을 차리는 집도 있어요. 식당에서 겨울 한정 메뉴로 만날 수 있는 이유도 이맘때 나는 채소에 있습니다."],
    ["같은 국물을 품은 유부와 두부", "얇게 썬 무를 깨물면 달큰한 즙이 배어 나와요. 곁에 있는 유부를 살짝 누르면 구멍마다 머금었던 멸치 국물이 퍼지고, 도톰한 두부는 혀끝에서 부드럽게 부서집니다. 유부 한 조각으로 매끈한 면을 감싸면 사누키 우동의 탄력이 한층 또렷해져요."],
    shippokuSources,
  ),
  "shandong-winter-cabbage-jiaozi": narrative(
    ["당나라 무덤에서 나온 만두 한 그릇", "1960년대에 중국 투루판의 당나라 무덤을 발굴하던 사람들이 나무 그릇 하나를 발견했습니다. 그 안에는 오늘날 우리가 빚는 만두와 모양이 비슷한 음식이 담겨 있었어요. 당시 만두의 생김새를 짐작할 수 있지만, 그 안에 오늘과 같은 배추소를 넣었는지는 알 수 없습니다."],
    ["같은 산둥에서도 동지 만두는 제각각", "산둥 중부에서는 서리 맞아 달큰해진 배추를 돼지고기와 섞어 동지 만두를 빚습니다. 북부에서는 부추와 달걀을, 자오둥의 어촌에서는 잘게 다진 삼치와 삼겹살을 넣기도 해요. 만두 하나를 갈라 보면 그 집 가까이에 밭이 있었는지, 바다가 있었는지 상상하게 됩니다."],
    ["주름부터 한입, 다음엔 생강채와 함께", "두 겹으로 접힌 가장자리는 쫀득하고 얇은 가운데는 부드럽게 터집니다. 배추 줄기가 사각거리며 돼지고기의 고소한 육즙에 단맛을 보태요. 두 번째 만두에 가느다란 생강채를 얹으면 알싸한 향과 식초의 산미가 입안에 남습니다."],
    jiaoziSources,
  ),
  "san-francisco-winter-cod-cioppino": narrative(
    ["제노바에서 샌프란시스코로 건너간 생선 수프", "샌프란시스코 관광청은 치오피노의 뿌리를 19세기 말 노스비치에서 일하던 이탈리아 제노바 출신 어부들에게서 찾습니다. 그날 잡고 남은 해산물로 저녁을 끓이니 냄비에 들어가는 생선은 날마다 달라졌겠지요."],
    ["빈손으로 돌아온 어부의 냄비", "부둣가에는 빈손으로 돌아온 동료를 위해 이웃 배에서 생선 한 마리, 게 한 마리씩 보탰다는 이야기가 전합니다. 이름도 조금씩 보탠다는 영어 표현에서 왔다는 설과 제노바의 생선 수프 ‘추핀’에서 왔다는 설이 있어요. 오늘날 피셔맨스 워프에서는 이 스튜에 따뜻한 사워도우를 곁들입니다."],
    ["빵 끝으로 건져 먹는 게살", "먼저 졸인 토마토에는 새콤한 맛이 남고 잘게 풀어진 게살이 국물에 단맛을 보탭니다. 숟가락을 대면 대구는 넓은 결을 따라 갈라지고 새우는 탱글하게 씹혀요. 빵 한쪽만 담그면 촉촉한 속과 바삭한 가장자리를 한입에 맛볼 수 있습니다."],
    cioppinoSources,
  ),
  "burgundy-beef-bourguignon": narrative(
    ["목초지와 포도밭이 만나는 냄비", "프랑스 부르고뉴에는 샤롤레 소를 키우는 목초지와 와인을 빚는 포도밭이 있습니다. 두 곳의 먹거리를 한 냄비에 담은 요리가 뵈프 부르기뇽입니다. 큼직하게 썬 소고기의 겉을 갈색으로 구운 뒤 레드와인을 부어 고기 결이 풀릴 때까지 천천히 익힙니다."],
    ["농가의 잔칫상에서 가족의 식탁으로", "예전 부르고뉴 농가에서는 잔칫날 이 스튜를 끓였다고 합니다. 오늘날에는 가족이 함께 먹는 일상 식탁에도 오릅니다. 2026년 입소스 조사에서 프랑스 사람들이 해외에서 프랑스를 가장 잘 대표하는 요리로 꼽은 음식도 뵈프 부르기뇽이었습니다."],
    ["바게트로 훑어 먹는 마지막 한 숟갈", "집에서는 소고기 앞다리살을 푹 익히고 겨울 당근은 나중에 넣어 모양을 살립니다. 와인의 산미에 당근과 양파의 단맛이 어우러지고, 따로 구운 양송이와 베이컨이 씹힙니다. 포크로 고기를 갈라 소스를 얹고 접시 바닥에 남은 소스는 바게트로 훑어 드세요."],
    burgundyBeefSources,
  ),
  "hanoi-west-lake-shrimp-fritters": narrative(
    ["서호에서 건져 올린 한 입", "1930년대 하노이에서는 노점상들이 서호에서 잡은 새우로 튀김을 만들어 팔았습니다. 노점이 서던 옛 꼬응으 길은 지금의 타인니엔 거리입니다. 새우를 통째로 고구마 반죽 위에 얹어 튀긴 이 간식의 이름에는 호수 이름인 '호떠이'가 남아 있습니다."],
    ["호숫가에서 뜨거울 때 먹는 간식", "하노이에서는 서호 둘레를 걷다 갓 튀긴 반똠을 시켜 향채, 새콤달콤한 생선 소스와 함께 먹습니다. 베트남 관광청이 소개하는 풍경은 선선해지는 초가을 저녁입니다. 한국의 12월 식탁에서는 가을에 수확해 저장해 둔 고구마를 얇게 채 썰어 그 바삭한 가장자리를 만듭니다."],
    ["고구마채의 가장자리부터", "고구마채가 듬성듬성 삐져나온 가장자리는 얇고 바삭합니다. 집에서는 껍질을 벗긴 냉동 새우를 해동해 두 마리씩 얹습니다. 가운데를 베어 물면 부드러운 고구마의 단맛 뒤로 탱글한 새우가 씹힙니다. 상추에 한 조각을 얹고 라임 향이 나는 느억쩜을 조금씩 찍어 드세요."],
    hanoiShrimpFritterSources,
  ),
  "geneva-escalade-vegetable-soup": narrative(
    ["메르 루아욤의 수프 솥", "1602년 12월 11일에서 12일로 넘어가던 밤, 사보이군이 사다리를 타고 제네바 성벽에 오르자 시민들이 공격을 막아냈습니다. 그날 메르 루아욤이라는 여성이 성벽을 오르던 병사에게 채소 수프 솥을 던졌다는 전설이 전해집니다. 오늘날 제네바에서는 에스칼라드 축제 때 채소 수프를 나누고, 마지팬으로 빚은 작은 채소가 든 초콜릿 솥도 함께 깹니다."],
    ["옛 무기고 앞에서 먹는 겨울 점심", "2026년 12월 12일 토요일, 제네바 구시가지 옛 무기고 앞 장터의 메뉴에는 메르 루아욤의 수프와 빵, 치즈가 나란히 적혀 있습니다. 제네바의 채소 생산자들이 지역 신문과 함께 소개한 수프에는 잘게 썬 리크와 당근, 양배추, 감자가 들어갑니다. 국내에서도 제주 햇당근이 나오기 시작하는 때라 한 냄비의 단맛을 내기에 좋습니다."],
    ["국자 아래서 풀어지는 감자", "집에서는 버터에 대파를 익히고 양배추와 당근을 넣어 끓입니다. 감자 몇 조각만 국자로 눌러 풀면 맑던 국물에 농도가 생기고, 숟가락에는 당근과 양배추가 모양을 살린 채 올라옵니다. 바삭하게 구운 치즈 토스트는 옆 접시에 두고 먹을 만큼씩 뜯어 따뜻한 수프에 찍어 보세요."],
    genevaEscaladeSoupSources,
  ),
  "toyama-buri-daikon": narrative(
    ["방어 한 마리에서 나온 겨울 조림", "도야마에서는 늦가을부터 초겨울 사이에 천둥과 거센 바람이 몰아치는 날씨를 ‘부리오코시’라고 합니다. 방어잡이가 한창일 무렵입니다. 방어 한 마리를 알뜰히 쓰던 이곳 부엌에서는 뼈에 붙은 살까지 두툼한 무와 함께 푹 조려 부리다이콘을 만듭니다."],
    ["산을 넘고 두 집을 잇는 방어", "에도 시대에는 도야마의 방어를 내륙의 히다와 신슈까지 날랐습니다. 이 길을 ‘부리 가도’라 불렀습니다. 히미 등 일부 해안마을에는 결혼한 해 연말에 신부의 친정에서 시댁으로 방어 한 마리를 보내면 시댁에서 그중 반을 돌려보내는 풍습도 남아 있습니다."],
    ["무 한 조각에 밴 방어의 감칠맛", "집에서는 뼈를 발라낸 두툼한 방어살을 씁니다. 먼저 삶아 둔 무에 방어의 기름과 생강 향이 밴 간장 국물이 스며듭니다. 젓가락으로 무를 갈라 따뜻한 흰밥에 얹고, 결을 따라 부드럽게 갈라지는 방어살을 곁들여 보세요."],
    toyamaBuriDaikonSources,
  ),
  "palermo-ham-cheese-arancine": narrative(
    ["오렌지를 닮은 팔레르모의 거리 음식", "팔레르모에서는 속을 넣어 튀긴 둥근 밥이 오렌지를 닮아 아란치나라고 부릅니다. 예전에는 상인들이 노점을 끌고 시내를 돌며 팔았습니다. 햄과 치즈, 되직한 베샤멜을 넣는 ‘알 부로’는 고기 라구를 넣은 것보다 조금 길쭉하게 빚습니다."],
    ["12월 13일, 손으로 빚는 축일 음식", "팔레르모에는 성녀 루치아를 기리는 12월 13일에 빵과 파스타 대신 아란치네를 먹는 풍습이 있습니다. 2026년에는 팔레르모 몬델로의 한 요리 교실이 축일 아침에 밥을 손바닥에 펴고 소를 넣어 직접 빚는 수업을 예고했습니다."],
    ["따끈한 치즈 한입, 서늘한 오렌지 한 조각", "집에서는 빵가루에 기름을 살짝 묻혀 오븐에 굽습니다. 막 구운 아란치네를 가르면 바삭한 껍질 안쪽에서 모차렐라가 늘어나고 작은 햄 조각이 보입니다. 얇게 썬 적양파와 오렌지를 곁들이면 달고 새콤한 과즙이 진한 베샤멜과 어울립니다."],
    palermoArancineSources,
  ),
  "beijing-lamb-hotpot": narrative(
    ["접시 무늬가 비칠 만큼 얇은 양고기", "베이징의 둥라이순은 1903년 둥안시장 북문에서 죽을 팔던 가게로 출발했습니다. 훗날 이 집 요리사는 푸른 무늬가 새겨진 접시에 양고기를 깔면 그 무늬가 비칠 만큼 얇게 썰었습니다. 둥라이순의 솬양러우 조리 기술은 2008년 중국의 국가급 무형문화유산에 올랐습니다."],
    ["구리 냄비 곁에 놓인 겨울 배추", "베이징에서는 가족이 구리 냄비를 둘러싸고 양고기와 배추를 익혀 참깨장에 찍어 먹습니다. 이 지역에서 겨우내 저장할 배추는 입동 무렵에 거둡니다. 한국에서는 12월부터 겨울배추 출하가 본격화돼 집에서도 단단한 흰 줄기까지 넉넉히 써 볼 만합니다."],
    ["마지막 당면 한 젓가락", "집에서는 생강을 띄운 맑은 물에 배추와 얇은 양고기를 익힙니다. 양고기 한 점으로 배춧잎을 감싸 참깨 양념에 찍으면, 부드러운 고기 사이로 배추의 단물이 배어 나옵니다. 마지막에는 고구마 당면을 넣어 고기와 채소 맛이 밴 국물까지 즐깁니다."],
    beijingLambHotpotSources,
  ),
  "tongyeong-oyster-radish-pot-rice": narrative(
    ["통영 바다에 줄을 드리워 기른 굴", "가리비나 굴의 빈 껍데기에 어린 굴을 붙여 바닷속에 매달아 키우는 방식을 수하식이라고 합니다. 1960년 무렵 남해안에 이 방식이 자리 잡으면서 통영은 굴의 주요 산지가 됐습니다. 통영에서는 10월 말부터 햇굴 출하가 본격화됩니다."],
    ["도남동 뚝배기에서 집 냄비로", "통영 도남동에는 굴밥을 지어 뚝배기째 내는 식당이 있습니다. 굴을 맛보기 좋은 12월이면 제주에서도 밭에서 겨울을 나는 무를 출하하기 시작합니다. 이 두 재료가 만나는 철에 맞춰 집에서는 채 썬 무를 쌀 위에 펴 얹고 냄비밥을 짓습니다."],
    ["밥물에 남겨 두는 굴 향", "굴을 먼저 속까지 익혀 건져 두고 그 국물로 쌀과 무를 익힙니다. 뜸을 들일 때 굴을 다시 얹으면 밥알에는 굴 향이 배고 굴살은 오래 끓여 질겨지는 일을 피할 수 있습니다. 양념간장을 넣기 전에 무채와 밥을 한술 떠 보세요. 부드러워진 무의 단맛 뒤에 바다 향이 남습니다."],
    tongyeongOysterRiceSources,
  ),
  "oldenburg-inspired-gruenkohl": narrative(
    ["1889년부터 케일을 끓여 온 주방", "독일 북서부 올덴부르크에는 1889년부터 인근에서 난 케일을 요리해 온 식당이 있습니다. 이 집 주방에서는 지금도 케일 잎을 양파와 굵게 부순 귀리, 머스터드, 육수와 함께 오래 조립니다. 접시에는 곡물이 든 지역 소시지 핑켈과 감자를 곁들입니다."],
    ["겨울 산책 끝에 기다리는 식사", "올덴부르크에서는 여럿이 겨울 길을 걷고 나서 따뜻한 케일 요리로 허기를 달래는 나들이를 ‘콜투어’라고 부릅니다. 이곳의 케일 식사철은 11월 초부터 3월 말까지입니다. 2026년 11월 8일 시청 광장의 시즌 개막 행사에도 케일을 맛보는 자리가 마련됐습니다."],
    ["포슬한 감자 위에 케일 한 술", "집에서는 다 익혀 판매하는 훈제 소시지로 핑켈의 자리를 채우고, 케일에는 납작하게 누른 압착 귀리를 넣습니다. 귀리가 국물을 머금으면 부드러워진 잎이 한 숟가락에 모입니다. 삶은 감자를 반으로 갈라 조림을 얹으면 소시지의 훈연 향 사이로 머스터드 향이 올라옵니다."],
    oldenburgKaleSources,
  ),
  "piemontese-inspired-bagna-cauda": narrative(
    ["18세기 요리책에 남은 한입", "18세기 피에몬테의 요리책에는 기름에 마늘과 소금을 넣고 앤초비를 풀어 카르도 줄기를 찍어 먹는 법이 나옵니다. 지금도 니차 몬페라토에서는 카르도를 흙으로 덮어 기릅니다. 빛을 찾아 휘어진 줄기는 희고 연해서 생으로도 아삭합니다."],
    ["따뜻한 소스가 식탁에 오르면", "피에몬테에서는 따뜻한 마늘 소스 곁에 생채소와 익힌 채소를 펼쳐 놓습니다. 먹고 싶은 채소를 찍고 빵으로 기름을 받아 먹습니다. 2026년 11월 아스티에서 열린 제14회 바냐 카우다 축제에서도 작은 토기 화로에 소스를 데워 이 식사를 함께 즐겼습니다."],
    ["배추 속대에 묻어나는 마늘 소스", "마늘이 숟가락에 쉽게 으깨질 만큼 익으면 매운 향이 누그러지고, 앤초비는 따뜻한 기름에 풀려 짭짤한 감칠맛을 냅니다. 집에서는 국내 가을배추의 흰 속대를 찍어 보세요. 씹을 때 배어 나오는 단물이 소스와 어울리고, 포슬하게 갈라진 감자에는 마늘이 소복하게 묻습니다."],
    bagnaCaudaSources,
  ),
  "kyoto-inspired-yudofu": narrative(
    ["절의 식탁에서 겨울의 교토로","일본 농림수산성은 두부가 나라 시대에 중국에서 전해져 사찰과 신사에 올리는 음식으로 쓰였다고 설명합니다. 교토의 불교 음식 문화에는 두부를 여러 방식으로 즐기는 전통이 남아 있고, 겨울이면 따뜻한 유도후가 그중 한 자리를 차지합니다."],
    ["냄비와 종지가 나뉘는 까닭","교토의 유도후는 다시마물에 두부를 데우고 양념을 곁에 내는 음식입니다. 냄비의 간을 순하게 두면 같은 두부라도 각자 한 점씩 건져 취향에 맞게 맛을 더할 수 있습니다."],
    ["무를 간 직후의 한 숟갈","먼저 따뜻한 두부 한 점을 혀로 눌러 콩의 은은한 단맛을 느껴 보세요. 다음 점에는 간 무를 조금 얹습니다. 촉촉한 무가 간장을 머금고 부드러운 두부에 닿으면 짠맛과 산미가 한 곳에 몰리지 않습니다."],
    [{"label":"교토시 관광 안내 · 겨울의 유도후","url":"https://kyoto.travel/en/food-and-drink/"},{"label":"일본정부관광국 · 교토의 두부와 사찰 음식","url":"https://www.japan.travel/en/destinations/kansai/kyoto/"},{"label":"일본 농림수산성 · 교토 두부의 역사","url":"https://www.maff.go.jp/j/keikaku/syokubunka/traditional-foods/menu/kyo_dohu.html"}],
  ),
  "lyon-inspired-winter-spinach-salad": narrative(
    ["리옹 부숑의 첫 접시","리옹의 전통 식당인 부숑에서는 프리제 잎에 도톰한 라르동과 구운 빵, 수란을 얹어 전채로 냅니다. 리옹 관광청의 2026년 봄·여름 안내서에도 이 조합이 도시의 식당에서 만날 수 있는 대표 음식으로 실려 있습니다."],
    ["겨울에는 시금치를 한 단","리옹의 여름 접시에서 곱슬곱슬한 프리제가 맡던 자리에 국내 겨울 시금치를 담습니다. 남해에서는 시금치를 겨울 작물로 재배해 왔습니다. 연한 줄기를 조금 남기면 잎이 따뜻한 드레싱에 숨이 죽어도 씹는 맛이 살아 있습니다."],
    ["빵을 맨 마지막에 올리는 이유","접시 아래에는 식초와 겨자 향이 밴 시금치를, 위에는 구운 빵과 베이컨을 둡니다. 포크로 달걀노른자를 조금 부숴 잎과 함께 먹으면 새콤한 드레싱이 부드러워지고, 마지막에 얹은 빵은 가장자리가 바삭합니다."],
    [{"label":"리옹 관광청 · 부숑의 리옹식 샐러드","url":"https://pro.lyon-france.com/content/download/49408/1075072?version=1#page=13"},{"label":"남해군의회 · 남해 시금치의 겨울 재배","url":"https://council.namhae.go.kr/CLRecords/Retrieval2/index.php?daesu=7&hfile=7E0110197041.html"}],
  ),
  "chiang-mai-inspired-chicken-khao-soi": narrative(
    ["치앙마이의 시장과 국수 그릇","치앙마이의 카오소이가 지금의 지역 대표 음식으로 자리 잡은 과정을 두고, 현지 대학 학술대회에서는 상업과 관광의 변화, 도시 사람들의 식사 경험을 함께 살폈습니다. 가게마다 다른 한 그릇에는 이 도시에서 먹고 장사한 사람들의 기억이 담겨 있습니다."],
    ["절인 채소를 곁에 두는 이유","치앙마이에서는 카오소이에 절인 갓과 샬롯, 라임을 곁들입니다. 집에서는 얇게 썬 가을무를 잠깐 초절임해 그 자리에 놓습니다. 국물을 먼저 맛본 뒤 무 한 점과 라임즙을 보태면 산미를 조절하기 쉽습니다."],
    ["첫 젓가락과 마지막 젓가락","처음에는 바삭한 면 끝을 부러뜨려 닭고기와 함께 맛봅니다. 국물에 잠긴 면은 코코넛 향을 머금고 부드러워져, 같은 면 한 줌으로도 한 그릇 안에서 식감이 달라집니다."],
    [{"label":"치앙마이대학교 · 현지 카오소이와 곁들임","url":"https://www.law.cmu.ac.th/lasc/conference/life-in-chiang-mai-2/"},{"label":"치앙마이대학교 학술대회 · 도시 식문화와 카오소이","url":"https://www.soc.cmu.ac.th/images/lanna_and_beyond/2025-Lan-Na-and-Beyond-Proceedings.pdf"}],
  ),
  "valais-inspired-potato-raclette": narrative(
    ["발레의 불가에서 녹인 치즈","발레주 관광 자료에는 이 지역에서 녹인 치즈를 먹었다는 기록이 적어도 1574년까지 거슬러 올라간다고 나옵니다. 커다란 치즈 덩이의 자른 면을 불 가까이 대고, 열을 받아 말랑해진 겉층부터 접시로 긁어 냅니다."],
    ["한 번에 한 접시씩","발레에서는 삶은 감자와 작은 오이피클, 절인 양파 등을 식탁에 올립니다. 한 사람이 막 녹인 치즈를 받아 먹는 동안 다음 몫이 익습니다. 집에서도 작은 팬에 치즈를 나눠 녹이면 그 속도에 맞춰 먹을 수 있습니다."],
    ["치즈가 감자의 틈을 채울 때","칼로 반듯하게 자르는 대신 포크로 감자를 벌려 보세요. 부스러진 단면에 치즈가 걸려 한 입에 함께 떠집니다. 따뜻하고 짭짤한 한 입 뒤에 차가운 피클을 씹으면 입안에 산뜻한 신맛이 남습니다."],
    [{"label":"발레주 관광청 · 라클렛의 역사와 식탁","url":"https://discover.valais.ch/hubfs/Brochures/Brochure%20Restaurants%20Saveurs%20du%20Valais%20EN.pdf?hsLang=en"},{"label":"농촌진흥청 농사로 · 국내 감자의 작형별 수확기","url":"https://www.nongsaro.go.kr/portal/ps/psb/psbl/workScheduleDtl.ps?cntntsNo=30699&menuId=PS00087&sKidofcomdtySeCode=210005&totalSearchYn=Y"}],
  ),
  "new-orleans-red-beans-and-rice": narrative(
    ["빨래하던 월요일의 냄비","뉴올리언스에서는 월요일에 빨래를 하는 동안 붉은콩 냄비를 약한 불에 올려 두곤 했습니다. 손이 바쁜 날에도 천천히 익힐 수 있는 음식이어서 오늘날까지 월요일 식탁과 식당 메뉴에 남아 있습니다."],
    ["집집마다 다른 돼지고기 한 조각","어떤 집은 햄 뼈를, 어떤 집은 소시지를 넣어 콩에 짭짤한 맛을 냅니다. 여기서는 완숙 콩과 훈제 소시지를 써서 오래 끓이는 과정을 줄이고 양파·피망·셀러리를 충분히 볶아 향을 냅니다."],
    ["한 냄비 안의 두 가지 콩 식감","냄비 벽에 누른 콩은 국물에 풀려 밥알을 감싸고, 남겨 둔 통콩은 껍질이 톡 터집니다. 그 사이에서 구운 소시지 가장자리가 씹히도록 얇게 썹니다."],
    [{"label":"뉴올리언스 관광청 · 레드 빈스 앤 라이스","url":"https://www.neworleans.com/restaurants/traditional-new-orleans-foods/red-beans-and-rice/"},{"label":"루이지애나주립대 농업센터 · 남서부 벼 수확기","url":"https://www.lsuagcenter.com/nr/rdonlyres/4f633421-ec5c-4bf6-b3d6-5889bd117f83/44934/ricecrawfishrotationstaffreport200804.pdf"}],
  ),
  "nagoya-inspired-miso-katsu": narrative(
    ["나고야의 돈카츠에 미소를 얹다","나고야에서는 빵가루 입힌 돼지고기 튀김에 콩미소 소스를 끼얹습니다. 나고야 관광 안내에 소개된 전문점 야바톤은 1947년에 문을 열어 전후 이 도시의 미소카츠 식문화를 이어 왔습니다."],
    ["콩미소가 빚는 짙은 맛","아이치현 오카자키의 핫초미소는 이 지역의 대표적인 콩 발효 양념입니다. 집에서는 구하기 쉬운 적미소에 물과 설탕을 조금 넣어 숟가락에서 천천히 흐르는 소스를 만듭니다."],
    ["소스를 반쪽에만 끼얹는 즐거움","갓 튀긴 빵가루는 결이 살아 있고, 미소가 스민 쪽은 촉촉하고 짭짤합니다. 한 조각에 가늘게 채 친 양배추를 조금 얹으면 아삭한 단맛이 더해집니다."],
    [
      {
        "label": "나고야 관광 안내 · 1947년에 문을 연 야바톤과 콩미소",
        "url": "https://www.nagoya-info.jp/en/gourmet/detail/24/"
      },
      {
        "label": "일본 농림수산성 · 아이치의 지역 요리와 핫초미소",
        "url": "https://www.maff.go.jp/e/policies/market/k_ryouri/areastory/1168/index.html"
      }
    ]
  ),
  "hamburg-inspired-beet-labskaus": narrative(
    ["배에서 항구의 식탁으로","독일 북부 함부르크에서는 선원들이 먹던 랍스카우스를 지금도 향토 음식으로 소개합니다. 항해 중 보관하기 좋은 소금에 절인 쇠고기와 감자를 한 접시에 담던 식문화가 배경입니다."],
    ["분홍빛 감자 옆에 놓이는 것들","함부르크에서는 으깬 감자와 고기에 비트를 섞고 달걀프라이, 오이피클, 돌돌 만 절임 청어를 곁들입니다. 집에서 만들기 쉽도록 이번에는 볶은 소고기 다짐육을 사용하고 곁들임은 달걀과 피클로 꾸렸습니다."],
    ["포크 한 번에 달라지는 식감","감자는 포슬하게 으깨고 비트는 작은 알갱이를 남깁니다. 비트의 단맛이 밴 감자에 짭짤한 고기와 아삭한 오이피클을 조금씩 얹으면 한입마다 맛이 달라집니다."],
    [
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
      }
    ]
  ),
  "yau-ma-tei-inspired-claypot-rice": narrative(
    ["템플 스트리트에서 만나는 솥밥","홍콩 구룡의 야우마테이에서는 템플 스트리트를 걷다 작은 솥에 지은 밥을 만날 수 있습니다. 홍콩관광청은 뽀짜이판을 이 거리에서 맛볼 수 있는 음식으로 소개합니다."],
    ["서늘한 날 꺼내는 보존육","광둥식 보존육인 랍메이에는 말린 소시지와 절인 고기가 있습니다. 서늘한 계절에 보존육을 쌀 위에 얹어 짓는 식습관이 오늘날 홍콩의 겨울 별미로 이어집니다. 집에서는 익힌 돼지고기 소시지를 써서 짭짤한 맛을 살립니다."],
    ["한 냄비에 담긴 두 가지 식감","윗밥은 뜸을 들여 촉촉하게 두고 바닥은 얇게 눌립니다. 먹기 직전에 생강 간장을 둘러 섞으면 부드러운 밥알 사이에서 고소한 누룽지가 씹힙니다. 데친 시금치를 곁들여 한입씩 번갈아 먹습니다."],
    [
      {
        "label": "홍콩관광청 · 템플 스트리트의 뽀짜이판",
        "url": "https://www.discoverhongkong.com/eng/food-and-drink/local-cuisine-to-try-on-temple-street.html"
      },
      {
        "label": "홍콩 식품안전센터 · 겨울 솥밥과 광둥식 보존육",
        "url": "https://www.cfs.gov.hk/english/multimedia/multimedia_pub/multimedia_pub_fsf_233_03.html"
      }
    ]
  ),
  "teglio-inspired-buckwheat-pizzoccheri": narrative(
    ["발텔리나 골짜기의 메밀 면","이탈리아 롬바르디아주 테글리오에서는 메밀 반죽을 짧은 띠 모양으로 잘라 피초케리를 만듭니다. 지역 아카데미가 소개하는 19세기 말 기록에는 메밀 음식이 농가의 손님상에도 올랐다는 이야기가 남아 있습니다."],
    ["한 냄비에서 익는 면과 채소","테글리오에서는 감자와 잎채소를 면과 함께 삶아 건진 뒤 뜨거울 때 치즈를 켜켜이 얹습니다. 이 가정용 배합은 주름양배추와 현지 치즈 대신 국내 가을 양배추와 고다를 쓰고, 반죽을 밀기 쉽도록 밀가루 비율을 높였습니다."],
    ["면 사이로 녹아드는 치즈","짧고 넓은 면은 씹을수록 메밀 향이 납니다. 포슬한 감자와 부드러운 양배추 사이로 치즈가 녹고, 마지막에 부은 마늘 버터가 면의 거친 표면을 얇게 감쌉니다."],
    [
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
      }
    ]
  ),
  "aubrac-inspired-aligot-sausage": narrative(
    ["산막에서 먹던 치즈와 감자","오브라크의 생산자 협동조합은 산막에서 일하던 사람들이 신선한 치즈를 빵과 함께 먹다가 18세기에 으깬 감자를 쓰게 되었다고 전합니다. 오늘날에도 가축을 여름 목초지로 올려보내는 축제에서 알리고를 나눕니다."],
    ["오브라크에서 온 신선한 치즈","현지에서는 숙성 전의 톰 프레슈를 감자에 섞습니다. 1960년 지역 낙농가들이 협동조합을 세우면서 치즈와 알리고를 만드는 기술도 이어졌습니다. 이 가정용 배합은 국내에서 구하기 쉬운 모차렐라를 씁니다."],
    ["주걱을 들면 보이는 익힘","감자를 먼저 곱게 으깨 두면 치즈가 녹을 때 덩어리 없이 섞입니다. 들어 올린 퓌레가 넓은 띠처럼 이어질 때 한 숟갈 떠서, 가장자리가 노릇한 소시지와 함께 먹습니다."],
    [
      {
        "label": "오브라크 생산자 협동조합 · 알리고와 여름 산지 방목",
        "url": "https://www.jeune-montagne-aubrac.fr/aligot-aubrac/histoire-aligot/"
      },
      {
        "label": "프랑스 농업부 · 오브라크의 낙농과 알리고",
        "url": "https://agriculture.gouv.fr/laligot-la-bonne-etoile-de-laubrac"
      }
    ]
  ),
  "hiroshima-inspired-layered-okonomiyaki": narrative(
    ["철판 위에서 자란 히로시마의 한 끼","일본 농림수산성은 전쟁 전 얇은 밀반죽을 구워 팔던 잇센요쇼쿠를 이 음식의 뿌리로 소개합니다. 전후에는 허기를 채우는 한 끼로 자리 잡으면서 고기와 면 같은 재료가 더해졌습니다."],
    ["양배추를 반죽 위에 쌓는 이유","히로시마에서는 철판에 얇은 반죽을 펴고 채 썬 양배추를 수북하게 얹습니다. 이번에는 집에 있는 팬 두 개를 철판처럼 써서 양배추가 익는 동안 옆에서 면을 굽습니다."],
    ["칼끝에 드러나는 세 겹","처음에는 달짝지근한 소스와 달걀 맛이 나고, 그 아래에서 노릇한 면과 촉촉한 양배추가 씹힙니다. 가운데를 잘라 면과 채소의 층이 보이도록 따뜻할 때 냅니다."],
    [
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
      }
    ]
  ),
  "yangzhou-inspired-lions-head-meatballs": narrative(
    ["양저우의 큼직한 완자", "사자머리 완자는 장쑤성 양저우의 화이양 요리입니다. 이름은 큼직한 완자의 모습에 빗댄 표현입니다. 옛 황제와 관련된 탄생 이야기는 전설로 전해지므로 확정된 기원으로 소개하지 않습니다."],
    ["계절마다 달라지는 곁재료", "양저우 요리협회 표준에는 계절에 따라 곁재료가 달라지는 음식으로 설명되어 있습니다. 여기서는 국내 김장철에 출하하는 가을배추를 쓰고, 게살 없이 완자 네 개로 만드는 가정용 조리법으로 바꿨습니다."],
    ["부드러운 완자와 달큰한 국물", "완자는 끈기를 내어 빚고 잔잔하게 끓여 모양을 지킵니다. 고기 맛이 밴 배추와 생강 향 국물이 어우러지고 밥이 한 끼를 채웁니다. 다짐육의 속은 온도계로 확인해 충분히 익힙니다."],
    [{"label":"베이징시 문화관광국 · 사자머리 완자의 이름과 조리 방식","url":"https://english.visitbeijing.com.cn/article/47OOONu1vPi"},{"label":"양저우 요리협회 · 삼두연 조리기술 단체표준","url":"https://www.ttbz.org.cn/Home/PdfFileStreamGet/c3QsMjIyOTQ%28eq%29"},{"label":"농촌진흥청 · 가을배추의 수확과 김장철 출하","url":"https://www.nongsaro.go.kr/mfood/kfi/foodMonth/view?cntntsNo=209115&code=&dtlCode=2&menuId=PS03599&month=11&tabCode=1"},{"label":"미국 식품안전정보 · 다짐육 중심온도","url":"https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures"},{"label":"미국 외식업협회 · 2026 세계 가정식 전망","url":"https://restaurant.org/education-and-resources/resource-library/what%E2%80%99s-hot-in-2026-comfort-health-and-value/"}]
  ),
  "carolina-inspired-bean-stuffed-sweet-potatoes": narrative(
    ["노스캐롤라이나의 고구마 식탁","노스캐롤라이나 농업부는 가을에 거둔 고구마가 큐어링과 저장을 거쳐 연중 식탁에 오르는 과정을 소개합니다. 생산자 협회는 속을 채워 먹는 군고구마도 제안합니다."],
    ["달큰한 작물로 만드는 짭짤한 한 끼","속을 채운 군고구마는 고구마를 식사의 그릇처럼 활용합니다. 이번 배합은 국내 고구마에 콩과 토마토를 채우고 치즈를 녹여 만드는 가정용 응용입니다."],
    ["부드러운 속과 씹히는 콩","포슬한 군고구마 안에 콩의 씹는 맛이 더해집니다. 토마토와 요거트의 산미가 단맛을 잡고 치즈가 짭조름함을 보탭니다."],
    [{"label":"노스캐롤라이나 농업부 · 고구마 수확과 연중 유통","url":"https://blog.ncagr.gov/2019/12/13/not-just-for-holidays-sweet-potatoes-make-it-from-field-to-fork-in-a-simple-process/"},{"label":"노스캐롤라이나 고구마 생산자 협회 · 속 채운 고구마 요리","url":"https://ncsweetpotatoes.com/recipes/"}],
  ),
  "chengdu-inspired-mapo-tofu": narrative(
    ["청두 식당에서 전해지는 두부 이야기","중국 상무부의 진마파 브랜드 기록은 1862년 청두 완푸교 곁의 식당 이야기를 전합니다. 이 레시피는 그 조리법을 그대로 재현한 배합이 아닌 가정용 응용입니다."],
    ["피두의 발효 두반장","청두 피두구의 두반장은 쓰촨 요리에 감칠맛과 매운맛을 보태는 지역 특산품입니다. 발효해 저장하는 양념이라 계절에 관계없이 사용할 수 있습니다."],
    ["부드러운 두부와 걸쭉한 양념","두부는 부드럽게 부서지고 다짐육이 씹는 맛을 더합니다. 두반장 소스가 밥알에 묻고, 찐 배추의 단맛이 한입 사이를 이어 줍니다."],
    [{"label":"중국 상무부 · 진마파두부의 지역과 역사","url":"https://lzhbwg.mofcom.gov.cn/edi_ecms_web_front/thb/detail/f7ab3a6e7ea0426d8fd104fc7c93df79"},{"label":"주EU 중국대표부 · 청두 피두의 두반장","url":"https://eu.china-mission.gov.cn/eng/zgggfz/cega/202301/t20230103_11000269.htm"}],
  ),
  "isan-inspired-pork-larb": narrative(
    ["이산과 라오스의 다진 고기 요리","라프는 라오스와 태국 북동부 이산에서 다양한 이름과 재료로 만납니다. 이산식에서는 볶아 빻은 쌀이 고기 양념에 고소함을 더합니다."],
    ["찹쌀밥과 함께 나누는 식탁","이산 음식문화 연구는 산미와 매운맛이 또렷한 라프를 찹쌀밥과 함께 나누는 식탁을 설명합니다. 집에서 만드는 이번 배합에는 일반 밥과 양배추를 곁들입니다."],
    ["라임의 산미와 볶은 쌀의 고소함","라임과 민트가 한입을 산뜻하게 하고, 굵게 빻은 쌀이 씹힙니다. 양배추 잎에 밥과 고기를 함께 올리면 아삭한 식감이 더해집니다."],
    [{"label":"태국 국가연구위원회 자료 · 이산 라프와 찹쌀 식탁","url":"https://doi.nrct.go.th/ListDoi/Download/477917?Resolve_DOI=10.14457%2FCU.the.2011.251"},{"label":"태국 국가연구위원회 자료 · 라프와 볶은 쌀가루","url":"https://doi.nrct.go.th/ListDoi/Download/157913?Resolve_DOI=10.14457%2FCMU.the.2009.542"}],
  ),
  "naples-inspired-spinach-pasta-frittata": narrative(
    ["나폴리에서 면을 부쳐 먹는 법","나폴리에서는 삶은 파스타를 굳혀 부치거나 튀겨 먹습니다. 관광청은 작은 길거리 버전도 소개하며, 이 집밥 버전은 면을 달걀에 섞어 둥글게 부칩니다."],
    ["그라냐노의 건면과 나폴리의 한 끼","캄파니아의 그라냐노 건파스타는 2013년 유럽 지리적 표시를 받았습니다. 나폴리시 급식 자료에도 달걀로 굳힌 마카로니 프리타타가 실려 있습니다."],
    ["바삭한 면과 부드러운 시금치","팬에 닿은 면은 노릇해지고 가운데는 달걀이 면과 시금치를 부드럽게 묶습니다. 치즈의 짭조름한 맛이 시금치의 단맛과 어울립니다."],
    [{"label":"이탈리아 관광청 · 나폴리의 파스타 프리타타","url":"https://www.italia.it/en/campania/naples/things-to-do/best-streetfood-naples"},{"label":"나폴리시 · 급식용 마카로니 프리타타","url":"https://static-www.comune.napoli.it/wp-content/uploads/2025/07/MENU_Ricettario_Tabelle_Merceologiche.pdf"},{"label":"그라냐노 파스타 생산자 협회 · 지역 파스타의 역사","url":"https://www.consorziogragnanocittadellapasta.it/la-storia/"}],
  ),
  "okinawa-inspired-carrot-shirishiri": narrative(
    ["강판에서 시작하는 당근 요리","오키나와의 시리시리는 당근을 전용 강판에 갈아 볶고 달걀을 더하는 요리입니다. 이름은 가는 동작이나 그때 나는 소리와 연결됩니다."],
    ["오키나와에서 평소에 먹는 반찬","일본 농림수산성은 시리시리를 오키나와 전역의 일상 가정식으로 소개합니다. 우루마시 쓰켄섬은 당근 산지이며, 이 덮밥은 국내 가을 당근으로 만듭니다."],
    ["당근의 단맛과 달걀의 부드러움","가늘게 썬 당근이 익으면서 부드러워지고 단맛이 살아납니다. 달걀이 당근채에 엉기고 참치의 감칠맛이 밥에 이어집니다."],
    [{"label":"일본 농림수산성 · 당근 시리시리","url":"https://www.maff.go.jp/j/keikaku/syokubunka/k_ryouri/search_menu/menu/47_13_okinawa.html"},{"label":"오키나와 관광정보 · 쓰켄섬 당근","url":"https://www.okinawastory.jp/about/around_area/tsuken"}],
  ),
  "mekong-inspired-canh-chua": narrative(
    ["메콩의 새콤한 생선국","깐쭈아까는 베트남 남부 식탁에서 먹는 생선국입니다. 타마린드의 신맛에 파인애플과 토마토를 더하는 식으로 재료를 조합합니다."],
    ["메콩 삼각주의 파인애플 산지","베트남 산업무역부는 떤프억의 파인애플 재배가 지역 농업에 자리 잡은 사례를 소개합니다. 가정용 배합에는 국내 가을무도 넣습니다."],
    ["달큰하고 새콤한 한 숟갈","파인애플의 단맛과 라임의 산미가 국물에 겹칩니다. 무는 부드럽게 익고, 대구는 숟가락을 대면 결을 따라 갈라집니다."],
    [{"label":"베트남 국영방송 · 깐쭈아의 국물과 재료","url":"https://vov.gov.vn/vietnamese-sweet-and-sour-soup-listed-among-top-84-sea-seafood-dishes-dtnew-861356"},{"label":"베트남 산업무역부 · 떤프억 파인애플 재배","url":"https://thuongmaibiengioimiennui.gov.vn/san-xuat-tieu-thu/2022/12/huyen-tan-phuoc-tien-giang-mo-hinh-san-xuat-chuyen-canh-khom-mang-lai-qua-kinh-te-cao"}],
  ),
  "savoie-inspired-tartiflette": narrative(
    ["사부아의 감자 오븐구이","감자와 양파, 훈연 돼지고기 위에 르블로숑을 올려 굽는 사부아 요리입니다. 생산자 협회는 오늘날의 타르티플레트를 1980년대에 등장한 요리로 소개합니다."],
    ["겨울에 나눠 먹는 한 그릇","사부아에서는 따뜻한 타르티플레트를 여럿이 나누며, 스키를 즐긴 뒤 먹는 음식으로도 소개합니다. 이번에는 브리와 국내 감자를 사용합니다."],
    ["녹은 치즈 아래 포슬한 감자","브리가 감자 사이로 흐르고 가장자리에 구운 향이 납니다. 부드러운 감자와 달큰한 양파 사이로 베이컨의 짭짤한 맛이 들어옵니다."],
    [{"label":"르블로숑 생산자 협회 · 타르티플레트의 역사","url":"https://www.reblochon.fr/le-deguster/la-tartiflette/"},{"label":"르블로숑 생산자 협회 · 사부아식 배합","url":"https://www.reblochon.fr/nos-recettes/tartiflette-reblochon-de-savoie/"}],
  ),
  "same-day-kimjang-kimchi": narrative(
    ["겨울을 준비하는 김장", "늦가을에 배추에 양념을 넣고 겨울 동안 먹을 김치를 담급니다. 집마다 양념과 젓갈의 배합이 다릅니다."],
    ["함께 담그고 나누는 날", "김장에서는 가족과 이웃이 손질과 양념 바르기를 나눠 맡습니다. 시판 절임배추를 쓰면 물을 빼는 동안 김치소를 준비할 수 있습니다."],
    ["아삭한 배추와 익어가는 산미", "당일에는 배추 줄기의 아삭함과 무채의 단맛이 두드러집니다. 냉장 숙성이 진행되면서 산미가 더해집니다."],
    [{ label: "유네스코 · 김장 문화", url: "https://ich.unesco.org/en/RL/kimjang-making-and-sharing-kimchi-in-the-republic-of-korea-00881" }],
  ),
  "mala-tteokbokki": narrative(
    ["떡볶이에 마라를 더한 한 냄비", "고추장 떡볶이 국물에 마라소스를 풀어 만드는 가정용 응용입니다. 마라소스를 넣는 양에 따라 얼얼함이 달라집니다."],
    ["분식 재료로 만드는 집밥", "떡과 어묵은 그대로 쓰고, 배추와 대파로 국물 맛을 더합니다. 분모자를 함께 넣으면 씹는 느낌이 달라집니다."],
    ["달큰한 국물과 얼얼한 끝맛", "고추장과 설탕의 단맛 뒤로 마라의 향이 남습니다. 부드러운 떡과 살짝 아삭한 배추를 한입에 먹어 보세요."],
    [{ label: "한국관광공사 · 떡볶이의 기본 재료와 분식 문화", url: "https://english.visitkorea.or.kr/svc/thingsToDo/foodTrip/special_view.do?vcontsId=178955" }],
  ),
  "holstein-inspired-pear-bean-stew": narrative(
    ["북독일의 늦여름 냄비","슐레스비히홀슈타인에서는 단단한 조리용 배와 그린빈을 훈연 돼지고기와 함께 익혀 삶은 감자와 먹습니다. 주정부는 이를 늦여름에 지역 재료로 차리는 식탁으로 소개합니다."],
    ["단맛을 국물에 들이는 식탁","과일의 단맛과 고기의 짭조름한 맛을 한 접시에 담는 방식은 이 지역 요리의 특징입니다. 집에서는 국내 배와 얇은 베이컨을 사용하고 배를 마지막에 넣습니다."],
    ["훈연 향과 포슬한 감자","익힌 배의 달큰한 즙이 국물에 퍼집니다. 그린빈은 충분히 삶아 부드럽게 익히고, 포슬한 감자에 국물을 묻혀 훈연 향을 함께 맛봅니다."],
    [{"url":"https://www.schleswig-holstein.de/DE/landesportal/land-und-leute/typisch-sh/die-traditionelle-norddeutsche-kueche/deftiges/_documents/birnen_bohnen_speck","label":"슐레스비히홀슈타인 주정부 · 배, 콩, 훈연 돼지고기"},{"url":"https://www.nihhs.go.kr/usr/nihhs/news_Press_view.do?dataNo=100000785514","label":"국립원예특작과학원 · 국내 배 품종과 수확기"}],
  ),
  "nagano-inspired-pumpkin-oyaki": narrative(
    ["산간의 곡식 한 줌이 식사가 되기까지", "나가노 산간에는 논을 내기 어려운 비탈이 많았습니다. 밀이나 메밀을 가루 내고 얇게 편 피에 그때 나는 채소를 담으면, 밥 대신 손에 들고 먹을 한 끼가 됐습니다. 가을 호박은 그렇게 오야키 안에 들어가는 여러 소 중 하나입니다."],
    ["화롯가에서 굽던 오야키", "니시야마에서는 쇠솥에 겉을 구운 뒤 화롯재 속의 열기로 속을 익히기도 했습니다. 집마다 굽거나 찌는 법이 달랐고, 북부에서는 오봉에 오야키를 빚어 조상에게 올리는 풍습도 전해집니다. 오늘의 주방에서는 팬과 찜기가 화로의 두 가지 일을 나눠 맡습니다."],
    ["구운 피를 가르면 나오는 단호박", "먼저 팬에 닿았던 면에서 구수한 냄새가 나고, 씹으면 김을 머금은 피가 부드럽게 늘어납니다. 호박을 완전히 갈지 않아 포슬한 덩어리가 남습니다. 미소가 호박의 단맛을 받쳐 주고 맑은 두부국이 다음 한입을 가볍게 이어 줍니다."],
    [oyakiSources.oyaki, oyakiSources.autumn, oyakiSources.harvest],
  ),
  "massachusetts-inspired-clam-chowder": narrative(
    ["매사추세츠 해안에서 떠올린 한 그릇", "뉴잉글랜드 해안의 클램 차우더를 국내 바지락으로 응용합니다. 매사추세츠 노스쇼어에는 조개잡이와 조개 요리가 지역 생활에 이어져 온 이야기가 남아 있습니다. 특정 발명자나 연도를 단정하지 않고, 오늘은 감자와 우유를 더한 가정용 한 그릇으로 풀어냅니다."],
    ["철도가 바닷가 식탁으로 이끈 사람들", "Historic New England의 전시는 1870~1880년대 철도로 매사추세츠 해안을 찾던 여름 휴양객과 조개 요리를 소개합니다. 조개는 해안의 일과 여행의 식탁을 잇는 재료였습니다. 이 시기는 차우더의 탄생 연도가 아니라, 지역 조개 식문화가 넓어지는 배경으로 읽습니다."],
    ["짭짤한 바다 향을 감싸는 우유", "거른 조개 국물의 감칠맛에 우유와 크림이 부드러움을 더합니다. 감자는 숟가락에 덩어리로 남아 포슬하게 부서지고, 베이컨은 은은한 훈연 향을 보탭니다. 구운 빵을 찍어 먹으면 바삭한 가장자리와 따뜻한 수프가 한입 안에서 만납니다."],
    [clamChowderSources.region, clamChowderSources.season, clamChowderSources.korea],
  ),
  "hong-kong-inspired-radish-cake": narrative(
    ["차와 함께 나누는 짭짤한 무떡", "로박고는 무와 멥쌀가루를 쪄 만드는 광둥식 딤섬입니다. 홍콩관광청은 중환의 무떡구이와 케네디타운의 무떡 요리를 소개합니다. 오늘은 그 식탁에서 영감을 받아 국내 가을무로 만들어 봅니다."],
    ["명절의 음식이 오늘의 한 접시로", "홍콩의 설 식탁에서도 무떡을 만납니다. 2016년 홍콩 교육국 실습 교재에는 무와 쌀가루를 섞어 찌는 방법이 담겨 있습니다. 이는 교육 자료의 발행 시점으로, 요리의 탄생 연도를 뜻하지 않습니다. 이번 저녁에는 달걀과 채소를 곁들입니다."],
    ["바삭한 구운 면, 부드러운 무채", "겉면에는 얇은 구운 층이 생기고 안쪽에는 달큼한 무채가 남습니다. 건새우의 짭짤함과 표고의 구수한 향이 쌀가루 반죽에 스밉니다. 충분히 식힌 뒤 썰면 모양이 단정하고, 다시 구우면 따뜻한 속과 노릇한 면을 함께 즐길 수 있습니다."],
    [radishCakeSources.region, radishCakeSources.neighborhood, radishCakeSources.culture, radishCakeSources.recipe, radishCakeSources.korea],
  ),
  "hanjeongseon-inspired-fruit-mochi": narrative(
    ["성수동의 작은 과일 디저트", "서울관광재단은 한정선을 생과일과 다양한 속재료를 담는 찹쌀떡 가게로 소개합니다. 오늘은 작은 딸기와 팥앙금으로 응용합니다. 매장의 공식 배합이 아닌 만나의 식탁이 구성한 가정용 레시피입니다."],
    ["과일 다이후쿠와 오늘의 선물 문화", "일본의 나미사토는 딸기 다이후쿠가 1985년 무렵 알려졌고 여러 기원설이 있다고 설명합니다. 과일 떡 전체의 발명자를 단정하지 않습니다. 서울의 오늘날 디저트 문화에서는 개별 포장과 선물이라는 즐거움도 함께 만납니다."],
    ["산뜻한 과일, 달콤한 앙금, 쫀득한 떡", "딸기의 과즙과 팥앙금의 단맛을 얇은 찹쌀피가 감쌉니다. 떡을 세로로 자르면 세 겹의 색이 드러납니다. 과일의 물기를 잘 닦고 반죽을 완전히 익혀 감싼 뒤, 만든 날 차갑게 보관하며 즐겨 보세요."],
    [hanjeongseonSources.shop, hanjeongseonSources.fruitHistory, hanjeongseonSources.dough],
  ),
  "hanjeongseon-inspired-dubai-chocolate-mochi": narrative(
    ["두바이의 맛 조합, 서울의 찹쌀떡", "한정선의 두바이 스타일 찹쌀떡은 서울관광재단의 안내에서 확인할 수 있습니다. 이번에는 피스타치오와 구운 카다이프를 코코아 떡에 담습니다. 매장의 공식 배합이나 두바이의 전통 찹쌀떡을 재현한 것은 아닙니다."],
    ["초콜릿에서 다른 디저트로", "게티 미술관은 2025년 피스타치오와 카다이프를 활용한 초콜릿과 치즈케이크를 소개했습니다. 현대의 두바이 초콜릿 조합이 여러 형태로 응용된 사례입니다. 중동의 전통 디저트와 오늘의 응용 메뉴를 구분해 읽어 봅니다."],
    ["부드러운 겉과 바삭한 속의 대비", "코코아 반죽의 쌉싸름한 맛 안에 피스타치오 크림의 고소함과 카다이프의 바삭한 결이 들어갑니다. 갈색 떡을 자르면 연두빛 속이 드러납니다. 시간이 지나면 바삭함이 줄어들므로 만든 날의 식감 대비를 담아 보세요."],
    [hanjeongseonSources.shop, hanjeongseonSources.dubaiCulture, hanjeongseonSources.filling],
  ),
  "vaud-inspired-leek-potato-sausage": narrative(
    ["레만호 곁, 감자와 리크의 한 접시", "파페 보두아는 스위스 보주에서 감자와 리크를 부드럽게 익혀 양배추 소시지와 곁들이는 음식입니다. 오늘은 국내 대파와 완전히 익힌 소시지로 응용합니다. 현지 특산 소시지의 재료와 맛을 그대로 옮긴 것은 아닙니다."],
    ["오랜 설화와 확인 가능한 역사를 나누어", "로잔대학교가 소개한 연구자는 파페가 19세기 후반에 널리 퍼졌다고 설명하면서, 소시지와 언제 짝을 이루었는지는 확정하지 않습니다. 보주에서는 2009년부터 10월에 파페의 날을 열어 지역의 식탁을 나눕니다."],
    ["달큼한 파, 포슬한 감자, 짭짤한 한입", "천천히 익힌 대파는 매운 향이 누그러지고 감자 일부가 풀려 부드러운 바탕이 됩니다. 남겨 둔 감자 덩어리와 소시지의 탄력이 한입에서 대비됩니다. 마지막 식초의 작은 산미가 크림과 버터의 고소한 맛을 산뜻하게 마무리합니다."],
    [papetSources.region, papetSources.history, papetSources.recipe, papetSources.season, papetSources.korea],
  ),
  "puglia-inspired-broccoli-anchovy-pasta": narrative(
    ["풀리아의 밭에서 파스타 냄비로", "풀리아에서는 치메 디 라파라는 채소를 오레키에테와 함께 삶아 마늘·앤초비 오일에 버무립니다. 오늘은 서로 다른 채소인 국내 브로콜리와 짧은 건조 파스타로 응용합니다. 지역의 조리법을 우리 장보기로 옮긴 한 접시입니다."],
    ["오래된 기록 속 바리의 식탁", "풀리아 PAT 아틀라스는 1967년 요리책과 1987년 농업 간행물에 이 조합이 등장한다고 소개합니다. 후자는 앤초비와 빵 부스러기를 곁들이는 바리의 요리를 설명합니다. 이 연도들은 탄생 시점이 아닌 문헌으로 확인되는 흔적입니다."],
    ["부드러운 채소, 마지막 한 숟갈의 바삭함", "충분히 익힌 브로콜리는 달큰하고 면의 홈 사이로 스며듭니다. 앤초비는 작은 조각으로 풀려 짭짤한 감칠맛을, 마늘 오일은 향과 윤기를 더합니다. 따로 볶은 빵가루를 마지막에 뿌려 부드러운 면과 바삭한 표면이 함께 느껴지도록 했습니다."],
    [broccoliPastaSources.region, broccoliPastaSources.season, broccoliPastaSources.korea],
  ),
  "nanchang-inspired-rice-powder-steamed-pork": narrative(
    ["쌀옷을 입혀 찌는 난창의 맛", "장시성 난창의 쑹후에서는 양념한 돼지고기에 쌀가루를 입혀 부드럽게 찌는 미펀러우를 만납니다. 난창시 정부는 이 조리 기술을 지역 무형문화유산 소개에 담고 있습니다. 오늘은 그 방식에 국내 고구마와 멥쌀을 더한 가정용 응용입니다."],
    ["입하의 풍습에서 가을 식탁으로", "난창에는 여름이 시작되는 절기인 입하 무렵 쌀가루 돼지고기찜을 먹는 풍습이 전해집니다. 2019년 시 정부 자료에도 이 풍습이 소개되지만, 그해 요리가 시작되었다는 뜻은 아닙니다. 이번에는 장시성과 한국의 가을 고구마 수확을 참고해 계절을 달리한 식탁을 차립니다."],
    ["구수한 쌀옷 아래 달큼한 고구마", "볶은 쌀의 작은 알갱이가 증기와 육즙을 받아 부드러워집니다. 고기에는 생강과 간장의 향이 배고, 바닥의 고구마는 짭짤한 맛을 머금어 달콤함과 균형을 이룹니다. 튀김처럼 바삭한 껍질이 아니라 촉촉하고 알갱이감 있는 쌀옷을 즐기는 요리입니다."],
    [riceSteamedPorkSources.region, riceSteamedPorkSources.season, riceSteamedPorkSources.korea, riceSteamedPorkSources.recipe],
  ),
  "brittany-inspired-buckwheat-galette": narrative(
    ["메밀 한 장에 담은 브르타뉴", "프랑스 북서부 브르타뉴에서는 메밀을 갈아 짭짤한 갈레트를 굽습니다. 모르비앙관광청은 햄·달걀·치즈를 채운 조합을 갈레트 콩플레트로 소개합니다. 지역마다 반죽과 이름의 관습이 달라 하나의 배합만을 정답으로 보지는 않습니다."],
    ["다시 이어진 밭과 제분소", "브르타뉴의 메밀 생산은 1980년대부터 다시 활기를 얻었고, 지역 메밀가루는 2010년 IGP 인증을 받았습니다. 현지의 9~10월 수확은 농가와 제분소, 크레프 식당을 잇습니다. 인증은 해당 산지 가루에 관한 것이며 국내 가루로 만든 이 접시의 인증을 뜻하지 않습니다."],
    ["바삭한 네 귀, 따뜻한 가운데", "팬에 얇게 편 메밀 반죽은 구수하고 가장자리는 바삭해집니다. 안쪽에는 녹은 치즈와 햄의 짭짤함, 완전히 익힌 달걀의 부드러움이 모입니다. 산뜻한 샐러드를 곁들여 한 장씩 따뜻할 때 먹는 맛을 살렸습니다."],
    [buckwheatGaletteSources.region, buckwheatGaletteSources.recipe, buckwheatGaletteSources.season, buckwheatGaletteSources.korea],
  ),
  "dithmarschen-inspired-cabbage-rolls": narrative(
    ["북해의 양배추밭에서 만나는 한 접시", "디트마르셴은 독일 북해 연안의 양배추 산지입니다. 지역 관광청은 양배추 잎에 다진 고기를 싸서 익히는 콜루라덴을 대표 음식 중 하나로 소개합니다. 이 지역이 모든 양배추말이의 유일한 발상지라는 뜻은 아닙니다."],
    ["수확이 지역의 축제가 되다", "1986년부터 이어진 디트마르셴 양배추 축제에서는 지역 농산물과 다양한 양배추 요리를 만납니다. 북해 바람이 드는 밭에서 거둔 채소가 가정과 식당의 식탁으로 이어집니다. 축제의 시작 연도를 요리의 탄생 연도로 보지는 않습니다."],
    ["달큼한 잎 안에 촉촉한 고기소", "먼저 구운 잎의 고소함 뒤로 오래 익혀 부드러워진 양배추의 단맛이 이어집니다. 빵가루와 달걀을 섞은 고기소는 촉촉하게 뭉쳐지고, 포슬한 감자가 구운 향이 밴 소스를 받아 줍니다. 칼로 가르면 잎과 속의 결이 나란히 드러납니다."],
    [cabbageRollSources.region, cabbageRollSources.culture, cabbageRollSources.recipe, cabbageRollSources.season],
  ),
  "akita-inspired-kiritanpo-chicken-hotpot": narrative(
    ["산에서 구워 먹던 밥의 이야기", "일본 농림수산성은 아키타 북부 오다테·가즈노의 음식으로 키리탄포를 소개합니다. 숯을 굽거나 벌목하던 사람들이 남은 밥을 으깨 꼬치에 구워 먹고 새고기 전골에 넣었다는 이야기가 전해집니다. 이는 전승이며 한 사람의 발명이나 정확한 시작 연도로 확정하지 않습니다."],
    ["햅쌀 수확 뒤 함께 둘러앉아", "아키타 북부에서는 쌀 수확을 마친 가족이 모여 노고를 나누는 식탁에 키리탄포를 올립니다. 손님을 대접할 때도 즐기는 음식입니다. 오늘은 히나이 닭·잎새버섯 대신 국내 닭다리살·느타리를 쓰고, 꼬치 없이 팬에 구워 그 식탁을 응용합니다."],
    ["구운 밥에 맑은 국물이 스미면", "바깥은 노릇하고 속에는 밥알의 탄력이 남습니다. 닭고기의 감칠맛에 우엉과 버섯 향이 겹치고 미나리가 끝맛을 밝힙니다. 구운 밥을 마지막에 짧게 끓여 겉의 고소함과 국물을 머금은 부드러움을 함께 즐깁니다."],
    [kiritanpoSources.region, kiritanpoSources.korea],
  ),
  "louisiana-inspired-shrimp-etouffee": narrative(
    ["소스로 감싸는 루이지애나의 식탁", "에투페는 프랑스어로 재료를 덮어 익히는 뜻과 연결됩니다. 루이지애나 남부에서는 가재나 새우를 진한 소스와 함께 즐깁니다. 오늘은 관광청의 가재 요리 구성을 참고해, 국내에서 구하기 쉬운 생새우와 밥으로 응용합니다."],
    ["브로브리지에 전해지는 식당 이야기", "라파예트관광청은 1940년대 브로브리지 인근 식당의 가재 요리를 손님이 맛보고 동료들을 데려왔다는 구전을 소개합니다. 이야기의 세부는 전하는 사람마다 달라 유일한 발명 시점으로 확정하지 않습니다. 에투페의 재료와 농도도 가정과 식당마다 다르게 이어집니다."],
    ["고소한 소스, 탄력 있는 새우", "연한 갈색 루의 구운 향 위에 양파의 단맛과 셀러리·피망의 향이 포개집니다. 새우는 소스가 완성된 뒤 넣어 익히고, 레몬으로 끝맛을 밝힙니다. 밥이 소스를 받아 부드러워지는 한입과 통통한 새우의 식감이 대비됩니다."],
    [shrimpEtouffeeSources.history, shrimpEtouffeeSources.recipe, shrimpEtouffeeSources.season],
  ),
  "lucerne-inspired-alpine-macaroni": narrative(
    ["치즈 냄비에 감자와 마카로니를", "엘플러마그로넨은 감자·마카로니·치즈·크림을 한데 담는 스위스 알프스 음식입니다. 루체른 지역의 생산자도 현지 우유로 만든 치즈와 이 요리를 소개합니다. 오늘은 국내에서 구하기 쉬운 치즈로 그 식탁을 응용합니다."],
    ["산지의 음식에서 오늘의 상품으로", "오브발덴관광청 소식지에서 파스타 생산자 케른서는 1965년부터 ‘오리지널 엘플러마그로넨’ 제품을 생산했다고 기록합니다. 이는 상품의 이력이며 요리의 발명 연도가 아닙니다. 지역 낙농 음식은 오늘날 가정과 산장 식탁에서도 이어집니다."],
    ["짭짤함 곁에 놓는 사과의 산미", "면의 탄력과 감자의 포슬함을 녹은 치즈가 감쌉니다. 양파의 구운 단맛 뒤에 사과소스 한입을 곁들이면 산뜻한 산미가 이어집니다. 사과를 모두 섞기보다 따로 내어 한입마다 맛의 균형을 고릅니다."],
    [alpineMacaroniSources.region, alpineMacaroniSources.dairy, alpineMacaroniSources.history, alpineMacaroniSources.recipe],
  ),
  "hanoi-inspired-turmeric-mackerel-noodles": narrative(
    ["음식 이름이 남은 하노이의 거리", "하노이 구시가지에는 짜까의 이름을 딴 거리가 있습니다. 베트남 국가관광 포털은 도안 가문이 1871년부터 이곳에서 생선 요리를 팔았다고 소개합니다. 판매 기록을 모든 짜까의 유일한 발명 시점으로 단정하지 않습니다."],
    ["골목의 생선 팬에서 우리 집으로", "강황 생선에 딜·쌀국수·땅콩을 곁들이는 하노이의 식탁. 현지의 민물생선과 발효 새우 양념 맘똠 대신, 오늘은 국내 가을 고등어와 새콤한 피시소스 양념을 면에 섞어 먹습니다."],
    ["노란 생선, 향긋한 잎, 고소한 한입", "고등어의 고소함에 강황·생강과 딜·쪽파의 향이 겹칩니다. 부드러운 면과 아삭한 오이, 바삭한 땅콩이 대비되고 레몬의 산미가 생선의 지방 맛을 정리합니다."],
    [chaCaSources.history, chaCaSources.table, chaCaSources.season],
  ),
  "verona-inspired-pumpkin-pork-risotto": narrative(
    ["파스타 너머, 베로나 평야의 쌀", "베로나 남부 평야는 비알로네 나노 쌀의 산지입니다. 베로나 관광청은 이 쌀을 호박과 살시차 등 다양한 재료와 리소토로 즐긴다고 소개합니다. 이번에는 국내 멥쌀과 단호박·다진 돼지고기로 그 조합을 집 식탁에 옮깁니다."],
    ["1945년 들어온 품종, 가을의 수확", "유럽연합 집행위에 따르면 비알로네 나노 품종은 1945년 베로나 지역에 도입됐습니다. 생산자 협회는 초가을 수확을 설명합니다. 이 연도는 품종의 지역 도입 기록이며 호박 리소토가 탄생한 해라는 뜻은 아닙니다. 오늘의 가정용 배합에도 별도의 발명 이야기를 붙이지 않습니다."],
    ["호박의 단맛을 감싸는 쌀알", "볶은 돼지고기의 고소한 맛 위로 호박의 단맛이 번집니다. 육수를 조금씩 흡수한 쌀에 버터와 숙성 치즈를 섞으면 윤기가 돌고, 남겨 둔 호박 조각이 부드럽게 씹힙니다. 팬을 기울일 때 천천히 흐르는 농도로 마무리합니다."],
    [pumpkinRisottoSources.table, pumpkinRisottoSources.history, pumpkinRisottoSources.rice, pumpkinRisottoSources.korea],
  ),
  "bangkok-inspired-crab-curry-egg": narrative(
    ["방콕 삼얀의 작은 식당에서", "Somboon Seafood의 자체 연혁은 1969년 방콕 삼얀의 작은 상가에서 시작해 커리 게 요리로 알려진 과정을 소개합니다. 한 식당의 기록을 음식 전체의 유일한 기원으로 단정하지 않고, 오늘은 그 도시의 한 접시에서 출발합니다."],
    ["동네의 맛이 여행자의 한 끼로", "이 식당은 1990년 수라웡 분점, 1991년 반탓통으로의 본점 이전을 기록합니다. 동네 손님과 여행자가 만나는 방콕의 식탁을 떠올리며, 한국에서는 가을 꽃게를 골라 만듭니다. 국내 꽃게의 제철을 태국산 게의 어기와 혼동하지 않습니다."],
    ["금빛 달걀 사이로 달큰한 게살", "커리 가루를 기름에 짧게 볶으면 향이 퍼지고, 달걀과 우유가 소스를 촉촉하게 만듭니다. 게살의 단맛에 셀러리의 향과 파프리카의 씹는 맛이 더해집니다. 충분히 익힌 노란 소스를 밥에 얹으면 향긋한 한입이 됩니다."],
    [crabCurrySources.history, crabCurrySources.recipe, crabCurrySources.season],
  ),
  "yamagata-inspired-taro-beef-imoni": narrative(
    ["강가의 냄비에서 전해진 이야기", "이모니에는 모가미강에서 짐을 기다리던 뱃사람들이 토란을 끓여 나눴다는 이야기가 전해집니다. 일본 농림수산성도 이를 기원 전승으로 소개하며, 오늘의 소고기 배합이 처음부터 같았다고 보지는 않습니다. 이번에는 야마가타 내륙의 간장 맛을 집 냄비로 옮깁니다."],
    ["가을에 함께 끓이는 한 끼", "토란 철이면 가족과 친구가 강가에 모여 이모니를 끓입니다. 야마가타시가 소개하는 시기는 9월 초부터 10월 말입니다. 같은 현 안에서도 내륙은 소고기·간장, 바닷가 쇼나이는 돼지고기·된장이 대표적이라 한 냄비에서 지역의 차이를 읽을 수 있습니다."],
    ["매끄러운 토란, 탄력 있는 곤약", "충분히 익힌 토란은 매끄러운 겉과 부드러운 속을 지니고, 곤약은 그 사이에 탄력을 보탭니다. 소고기의 감칠맛에 간장의 짭짤함과 대파의 단맛이 겹칩니다. 국물에 밥을 조금 곁들이며 재료마다 다른 한입을 천천히 즐깁니다."],
    [imoniSources.culture, imoniSources.season, imoniSources.korea],
  ),
  "bavarian-inspired-mushroom-bread-dumplings": narrative(
    ["밀빵이 동그란 한 끼가 되는 곳", "바이에른의 제멜크뇌델은 빵 조각에 우유·달걀·양파를 더해 빚고 물에서 익히는 경단입니다. 버섯을 크림에 담은 람슈바멀과 함께 먹기도 합니다. 오늘은 국내 바게트와 재배 버섯에 맞춘 가정용 배합입니다."],
    ["19세기 뮌헨의 빵집을 떠올리며", "바이에른 식문화 유산 자료는 19세기 초 뮌헨에서 더 좋은 밀가루로 만든 문트제멜이 궁정에서 다른 빵집으로 퍼진 이야기를 소개합니다. 이는 지역 밀빵 문화의 배경이며 경단의 발명 시기를 뜻하지 않습니다. 조금 마른 빵도 다시 식탁에 오릅니다."],
    ["폭신한 빵결, 도톰한 버섯", "경단은 빵결을 남겨 뭉치면 촉촉하고 부드럽게 잘립니다. 먼저 볶은 버섯은 고소한 향과 씹는 맛을 내고, 크림소스가 경단의 단면에 스며듭니다. 레몬의 가벼운 산미와 곁들인 잎채소가 접시에 산뜻함을 더합니다."],
    [bavarianDumplingSources.culture, bavarianDumplingSources.bread, bavarianDumplingSources.mushrooms],
  ),
  "hubei-inspired-lotus-root-pork-rib-soup": narrative(
    ["차이뎬의 연근이 국물에 담기면", "후베이 우한에서는 돼지갈비와 연근을 오래 끓이는 파이구 어우탕을 즐깁니다. 차이뎬의 연근은 지역의 대표 산물로 소개됩니다. 오늘은 현지 품종이나 가게의 배합을 재현하지 않고 국내 생연근과 작은 냄비로 옮긴 가정용 응용입니다."],
    ["명절의 기억, 오늘의 식탁", "우한시 농업농촌국이 게재한 2025년 취재에는 어린 시절 명절의 연근탕을 기억하는 조리사와 귀향한 가족의 식사가 등장합니다. 오래 쓰던 탕 냄비에 천천히 끓이는 음식은 오늘도 가을 저녁과 가족 모임을 잇습니다. 정확한 발명 시기는 단정하지 않습니다."],
    ["연근의 은은한 단맛, 갈비의 감칠맛", "연근을 두껍게 썰어 오래 끓이면 고기 국물을 머금고 은은한 단맛을 냅니다. 품종에 따라 포슬해지거나 아삭함이 남을 수 있습니다. 생강과 후추가 갈비 국물에 향을 더하고, 따뜻한 밥을 곁들이면 한 끼가 완성됩니다."],
    [lotusRibSoupSources.autumn, lotusRibSoupSources.region, lotusRibSoupSources.korea],
  ),
  "normandy-inspired-apple-cream-chicken": narrative(
    ["과수원과 목장의 재료가 만날 때", "노르망디에서는 사과와 크림·버터가 지역의 식탁을 설명하는 재료입니다. 닭을 사과·시드르·칼바도스·크림과 익히는 푸레 발레 도주에서도 이 조합을 만납니다. 오늘은 술을 생략하고 순살과 국내 사과로 만든 가정용 응용입니다."],
    ["중세의 정원에서 가을의 식탁으로", "노르망디관광청은 중세 수도원 정원의 사과 재배와 19세기에 넓어진 과수원을 소개합니다. 보통 9~12월에 사과가 익지만 식용과 양조용 품종은 다릅니다. 이는 사과 문화의 역사이며 이 닭 요리의 발명 시기를 뜻하지 않습니다."],
    ["사과의 단맛, 크림의 부드러움", "먼저 구운 사과는 가장자리의 고소한 향과 과육의 단맛을 남깁니다. 양송이는 도톰하게 씹히고 닭고기에는 부드러운 크림 소스가 묻습니다. 소량의 식초가 맛을 정리하고 따뜻한 빵이 남은 소스를 받아 줍니다."],
    [normandyChickenSources.apples, normandyChickenSources.regional, normandyChickenSources.recipe],
  ),
  "tuscan-inspired-ribollita": narrative(
    ["다시 끓이는 토스카나의 한 그릇", "리볼리타는 다시 끓인다는 뜻을 지닌 토스카나의 빵 수프입니다. 농가에서는 남은 채소·콩 수프와 빵을 다음 끼니로 이어 갔습니다. 한 발명 연도를 정하기보다 남은 재료를 아껴 쓰던 생활 속 음식으로 소개합니다."],
    ["가을의 냄비, 겨울의 잎채소", "토스카나관광청은 가을 메뉴에 리볼리타를 소개하고, 피렌체 안내에서는 겨울 서리 뒤 카볼로 네로의 맛을 강조합니다. 오늘은 국내 케일과 익힌 통조림 콩으로 당일 완성합니다. 현지 품종과 제철을 그대로 재현하는 배합은 아닙니다."],
    ["콩은 포근하게, 빵은 국물 속으로", "콩 절반을 으깨면 국물이 부드러워지고 남은 통콩은 포근하게 씹힙니다. 빵이 채소 국물을 머금으며 수프 전체에 농도를 더합니다. 잎채소의 향, 당근의 단맛에 마지막 올리브유 한 줄이 고소한 향을 보탭니다."],
    [ribollitaSources.recipe, ribollitaSources.autumn, ribollitaSources.florence, ribollitaSources.kale],
  ),
  "southern-style-fried-chicken": narrative(
    ["남부의 식탁을 읽는 한 가지 기록", "미국 남부의 닭튀김 문화에는 아프리카계 미국인 상인과 요리사의 역사가 함께 있습니다. 1872년 고든스빌 철도역을 그린 목판화에도 닭튀김과 커피를 파는 흑인 남성과 여성이 등장합니다. 닭튀김 전체의 발명자를 뜻하는 기록은 아닙니다."],
    ["기차 여행의 한 끼, 지역의 생업", "버지니아 오렌지카운티는 철도 승객에게 음식을 팔던 흑인 여성들의 이야기를 기억합니다. 이동하는 사람들의 식사가 지역의 생업과 만났습니다. 오늘의 순살·요거트 배합은 그 역사적 조리법을 복원한 것이 아니라 가정용 응용입니다."],
    ["거친 금빛 껍질과 촉촉한 속", "양념 가루를 눌러 묻히면 표면에 작은 굴곡이 생깁니다. 그 결은 바삭하고 속의 닭다리살은 촉촉합니다. 튀긴 뒤 겹쳐 쌓지 않고 식힘망에 두세요. 차가운 콜슬로의 아삭함을 곁들이면 따뜻한 튀김과 대비됩니다."],
    [usChickenSources.southernHistory, usChickenSources.southernCulture],
  ),
  "oven-buffalo-wings": narrative(
    ["버팔로는 뉴욕주의 도시 이름", "버팔로 윙에는 뉴욕주 버팔로의 1964년 앵커 바 이야기가 널리 알려져 있습니다. 핫소스와 버터에 버무리는 구성이 특징입니다. 여기서는 튀김옷 없는 윙을 오븐에 굽는 방식으로 응용합니다."],
    ["한 도시 안의 여러 윙 이야기", "버팔로의 존 영은 1960년대에 통날개와 튀김옷, 맘보 소스를 쓰는 다른 요리를 선보였습니다. 지역 관광청은 이 역사도 함께 소개합니다. 닭날개 요리 전체를 한 사람의 발명으로 단정하지 않고 서로 다른 방식을 구분해 읽습니다."],
    ["매콤한 산미에 차가운 아삭함", "식초 기반 핫소스의 산미와 매운맛을 녹인 버터가 감쌉니다. 익힌 윙을 소스에 버무리는 순간 윤기가 생깁니다. 셀러리의 아삭함과 블루치즈 딥의 짭짤한 크림맛은 따뜻한 윙과 선명한 대비를 만듭니다."],
    [usChickenSources.buffalo, usChickenSources.wingPioneer, usChickenSources.wingRecipe],
  ),
  "tortilla-mushroom-cheese-quesadilla": narrative(
    ["멕시코의 토르티야에서 시작해", "옥수수 토르티야는 멕시코·메소아메리카의 오래된 식문화와 연결됩니다. 토르티야에 속을 넣는 퀘사디아 역시 멕시코 유래 음식입니다. 이 페이지는 미국에서 즐기는 멕시코계 식탁을 소개하며, 조리에는 시판 밀 토르티야를 씁니다."],
    ["부엌과 식료품점이 이어 온 음식", "스미스소니언은 미국으로 이주한 산체스 가족의 토르티야 제조와 시카고 Azteca의 유통 이야기를 기록합니다. 이주 공동체의 식사와 상업의 역사가 함께 흐릅니다. 오늘은 국내 버섯과 치즈로 작은 프라이팬 한 끼를 만듭니다."],
    ["바삭한 겉, 치즈를 머금은 속", "버섯의 수분을 먼저 날리면 고소한 향이 모이고 토르티야는 덜 눅눅해집니다. 얇게 넣은 치즈가 속을 붙잡고, 중약불에 구운 겉면은 바삭해집니다. 차가운 토마토 살사의 산미가 따뜻한 치즈와 대비됩니다."],
    [usMexicanSources.tortilla, usMexicanSources.migration, usMexicanSources.quesadilla],
  ),
  "chipotle-inspired-chicken-rice-bowl": narrative(
    ["치폴레, 훈연 고추의 이름", "치폴레는 멕시코 식문화에서 할라페뇨를 훈연·건조해 만드는 재료입니다. 붉은 고추의 매운맛에 연기의 향이 겹칩니다. 미국 외식 브랜드의 이름과 같지만, 고추 자체의 유래를 그 회사의 역사와 같게 보지는 않습니다."],
    ["1993년 덴버에서 시작한 브랜드", "Chipotle Mexican Grill의 첫 매장은 1993년 덴버에서 문을 열었습니다. 회사는 샌프란시스코 미션 지구의 식당들에서 받은 영향을 설명합니다. 이 치킨볼은 그 외식 구성에서 영감을 받은 집밥이며 공식 레시피 재현은 아닙니다."],
    ["훈연 향, 포근한 콩, 산뜻한 살사", "닭고기의 구운 향에 치폴레의 훈연 향과 라임의 산미가 겹칩니다. 포근한 콩과 따뜻한 밥, 아삭한 양상추를 한 숟가락에 조금씩 섞어 보세요. 재료를 전부 같은 소스에 잠기게 하지 않아야 각 식감이 남습니다."],
    [usMexicanSources.pepper, usMexicanSources.brand, usMexicanSources.migration],
  ),
  "new-mexico-inspired-calabacitas": narrative(
    ["밭의 재료가 한 팬으로", "칼라바시타스는 뉴멕시코의 호박 채소 요리입니다. NMFMA는 멕시코 원주민 농업의 밀파와 연결해 소개합니다. 옥수수·콩·호박을 함께 기르는 밭의 관계가 그 배경이며, 오늘의 통조림 콩과 토르티야 한 상까지 오래된 전통 배합이라는 뜻은 아닙니다."],
    ["수확철 시장에서 오늘의 부엌으로", "2026년 8월 NMFMA는 풋고추 수확과 시장의 로스팅 시즌 소식을 전했습니다. 가족들은 고추를 구워 보관하며 계절의 맛을 이어 갑니다. 집마다 다른 칼라바시타스도 이런 수확 식탁의 한 장면입니다. 여기서는 국내 애호박과 피망으로 그 구성을 응용합니다."],
    ["달큰한 호박, 톡 터지는 옥수수", "살짝 노릇해진 호박은 속이 촉촉하고 옥수수는 씹을 때 단맛을 보탭니다. 피망의 풋향과 토마토의 산미를 치즈가 부드럽게 감쌉니다. 포근한 콩과 따뜻한 토르티야를 번갈아 먹으면 채소의 가벼운 식감에 든든함이 더해집니다."],
    [calabacitasSources.recipe, calabacitasSources.culture, calabacitasSources.season, calabacitasSources.seasonalMenu],
  ),
  "ishikari-inspired-salmon-chanchanyaki": narrative(
    ["이시카리 어부들의 철판에서", "일본 농림수산성은 찬찬야키의 주요 전승 지역을 홋카이도 이시카리로 소개합니다. 쇼와 초기, 어부들이 배 위에서 드럼통으로 만든 철판에 연어를 구워 먹었다는 이야기가 전해집니다. 확정된 발명 기록으로 보지는 않으며, 이름의 유래에도 여러 설이 있습니다."],
    ["큰 철판에서 집의 프라이팬으로", "큰 연어를 나눠 먹던 방식은 오늘날 토막 생선과 가정용 팬으로 이어집니다. 홋카이도청이 안내하는 이시카리 백연어의 어획기는 9~11월입니다. 오늘의 팬에는 한국에서 구한 연어를 쓰며, 수입·양식 연어를 현지 가을 백연어로 소개하지 않습니다."],
    ["미소 향을 머금은 연어와 채소", "뚜껑 안에서 양배추와 양파가 부드러워지고, 연어의 감칠맛이 채소와 어우러집니다. 미소의 짭짤함을 버터가 감싸고 버섯은 씹는 맛을 보탭니다. 익힌 살을 너무 잘게 부수지 않고 굵게 풀면 한입마다 촉촉한 결이 살아납니다."],
    [chanchanyakiSources.culture, chanchanyakiSources.season, chanchanyakiSources.recipe],
  ),
  "graubunden-inspired-barley-soup": narrative(
    ["그라우뷘덴의 곡물 한 그릇", "뷘트너 게르슈텐주페는 스위스 그라우뷘덴의 보리 수프입니다. 지역 관광청은 보리와 채소, 여러 육류를 오래 끓이는 배합을 소개합니다. 만드는 집에 따라 재료가 달라지는 음식으로, 하나의 발명 연도나 유일한 원조를 단정하지 않습니다."],
    ["오늘도 이어지는 산지 농업", "생산자협동조합 Gran Alpin은 지금도 그라우뷘덴의 산지 곡물을 가공하고 보리를 판매합니다. 산지 경작은 농가의 소득과 자급, 다양한 경관을 이어 주는 일이라고 설명합니다. 이 식탁을 참고해 국내 쌀보리와 대파로 작은 한 냄비를 끓입니다."],
    ["통통한 보리와 부드러운 국물", "오래 끓인 보리는 속까지 부드러우면서 알갱이의 씹는 맛을 남깁니다. 채소의 단맛과 베이컨의 짭짤한 향이 어우러지고, 마지막 크림이 국물을 둥글게 감쌉니다. 바삭하게 데운 빵을 번갈아 먹으면 식감의 차이가 살아납니다."],
    [barleySoupSources.region, barleySoupSources.farming, barleySoupSources.barley, barleySoupSources.leek, barleySoupSources.celeriac],
  ),
  "swabian-inspired-onion-tart": narrative(
    ["빵 굽는 날의 양파 한 판", "슈투트가르트관광청이 소개하는 슈바벤의 츠비벨쿠헨은 짭짤한 양파 타르트입니다. 지역 식문화 자료에는 빵 반죽이 부푸는 동안 양파 타르트를 구워 한 끼를 마련했다는 이야기가 나옵니다. 특정 연도나 한 사람을 발명자로 단정하지 않습니다."],
    ["포도 수확기의 따뜻한 식탁", "독일와인협회는 가을 포도 수확기에 새 와인과 양파 타르트를 함께 즐기는 문화를 소개합니다. 양파 자체는 저장을 거쳐 연중 유통됩니다. 오늘은 국내 양파와 인스턴트 드라이이스트로 작은 한 판을 만들고 샐러드와 저녁으로 나눕니다."],
    ["부드러운 양파, 노릇한 가장자리", "천천히 볶은 양파의 달큰함을 달걀과 크림이 부드럽게 감싸고, 베이컨이 짭짤한 맛을 보탭니다. 발효 반죽의 포근한 바닥과 노릇한 가장자리가 대조됩니다. 구운 뒤 잠시 식혀야 속이 안정되어 단면을 깔끔하게 자를 수 있습니다."],
    [onionTartSources.region, onionTartSources.history, onionTartSources.culture, onionTartSources.season],
  ),
  "cheongsong-apple-oat-pancakes": narrative(
    ["청송의 계곡과 과수원", "한국문화원연합회는 산과 계곡이 어우러진 청송의 풍경과 사과 산지를 함께 소개합니다. 오늘은 그 과일을 작게 썰어 귀리 반죽에 넣습니다. 지역의 전통 조리법이 아닌 가정용 아침 메뉴입니다."],
    ["품종에 따라 달라지는 가을", "농촌진흥청이 안내하는 홍로의 수확기는 9월입니다. 다른 품종은 익는 때가 달라 과일의 이름과 출하 정보를 함께 봅니다. 저장 사과가 식탁을 이어 주는 계절과 햇사과가 나오는 때를 구분합니다."],
    ["포근한 귀리와 달큰한 과육", "작게 썬 사과가 익으면서 귀리 반죽 사이에 촉촉한 조각을 남깁니다. 가장자리는 노릇하게, 가운데는 충분히 익혀 부드럽게 만듭니다. 생사과를 곁들이면 아삭함과 포근함이 한 접시에 대비됩니다."],
    [gyeongbukSources.apple, gyeongbukSources.appleSeason],
  ),
  "punggi-ginseng-chicken-gomtang": narrative(
    ["풍기 인삼을 기록하는 공간", "한국관광공사가 소개하는 영주 풍기 인삼박물관은 2013년 문을 열어 지역 인삼의 역사와 생활 문화를 전합니다. 재배와 사람의 이야기가 담긴 재료를 오늘은 닭국물의 은은한 향으로 만납니다."],
    ["수확의 계절에서 집밥으로", "영주시의회 회의록은 가을 축제용 인삼의 채굴과 농장 사정에 따른 다른 계절 수확을 함께 설명합니다. 수삼을 넣은 오늘의 닭곰탕은 손질 닭고기로 끓이는 가정용 응용입니다. 인삼은 효능 대신 음식의 향과 맛으로 즐깁니다."],
    ["은은한 쌉싸름함과 담백한 국물", "수삼의 향과 가벼운 쌉싸름함에 무의 단맛, 닭고기의 담백함이 겹칩니다. 고기를 찢어 넣으면 국물과 함께 떠먹기 편합니다. 소금은 마지막에 맞춰 수삼 향이 지나친 간에 가려지지 않게 합니다."],
    [gyeongbukSources.ginseng, gyeongbukSources.ginsengHarvest],
  ),
  "yeongyang-chili-oil-tteokbokki": narrative(
    ["고추의 이야기를 담은 영양", "영양고추홍보전시관은 고추 재배가 변화해 온 과정과 생활 속 고추 문화를 소개합니다. 붉게 익은 열매를 수확하고 말려 쓰는 과정은 밭과 부엌을 이어 주는 지역의 한 장면입니다."],
    ["수확한 고추를 양념으로", "여름과 가을에 수확한 홍고추는 건조·분쇄해 수확철 밖에도 사용할 수 있습니다. 오늘은 영양 고춧가루를 떡에 얇게 입힙니다. 떡볶이의 유래를 영양에 연결하는 것이 아니라 지역 양념을 활용한 집밥 응용입니다."],
    ["쫀득한 떡에 얇게 입힌 붉은빛", "국물이 없는 떡 위에 고추 향과 간장의 짭짤함, 가벼운 단맛이 붙습니다. 양념을 약불에서 짧게 볶으면 검게 타는 것을 줄일 수 있습니다. 참기름과 깨는 마지막에 더해 고소함을 남깁니다."],
    [gyeongbukSources.chili, gyeongbukSources.chiliHarvest],
  ),
  "uljin-red-snow-crab-egg-custard": narrative(
    ["울진 바다에서 손질 게살까지", "울진군은 지역 붉은대게로 만드는 다리살과 몸통살 가공품을 소개합니다. 껍데기를 발라내는 작업을 거친 식재료가 집에서 쓰기 쉬운 형태로 이어집니다. 여기서는 완전히 익힌 자숙 게살을 사용합니다."],
    ["겨울 별미를 작은 그릇에", "해양수산부는 붉은대게를 겨울 별미인 12월 수산물로 선정했습니다. 계절 밖의 냉동품은 생물과 구분합니다. 달걀찜은 이 지역 게살을 활용한 가정용 응용이며, 붉은대게와 어육으로 만든 게맛살도 구별합니다."],
    ["부드러운 달걀 사이 게살의 결", "연노랑 달걀찜 사이로 산호빛 게살이 보이고, 숟가락을 뜨면 부드러운 달걀과 가는 살결이 함께 올라옵니다. 게살의 염도를 먼저 살펴 소금을 줄이고, 작은 그릇에 나눠 중심까지 충분히 찝니다."],
    [gyeongbukSources.crab, gyeongbukSources.crabSeason],
  ),
  "jinyeong-persimmon-chicken-curry": narrative(
    ["진영 과수원의 가을", "디지털김해문화대전은 지역 단감을 알리고 농민의 판로를 넓히려 1985년 시작한 진영단감제를 기록합니다. 단감은 가을 과수원의 수확과 지역의 만남을 함께 보여 주는 재료입니다."],
    ["과일을 저녁 식탁으로", "단감은 품종마다 익는 때가 달라집니다. 서촌조생의 9월 하순과 부유의 늦가을을 구분하고 단단한 과육을 고릅니다. 오늘의 카레는 지역 과일을 활용한 현대적인 집밥 응용입니다."],
    ["주홍빛 한입과 부드러운 카레", "카레의 향신료 향 사이로 단감의 달큰함이 드러납니다. 충분히 익힌 닭고기와 부드러운 감자에 단감을 마지막에 넣어 식감의 차이를 남깁니다. 설탕을 더하기 전에 과일의 단맛을 살펴보세요."],
    [gyeongnamSources.persimmon, gyeongnamSources.persimmonHarvest],
  ),
  "hadong-chestnut-yullan": narrative(
    ["지리산 자락에서 만나는 밤", "하동군 농특산물 쇼핑몰의 생산자 소개는 지리산 자락과 섬진강이 만나는 하동의 밤 유통과 가공 이야기를 전합니다. 가을에 맺힌 밤은 삶아 먹기도 하고 여러 다과의 재료가 되기도 합니다."],
    ["익힌 밤을 다시 빚는 다과", "한식진흥원이 소개하는 율란은 익힌 밤을 으깨 꿀과 섞고 작은 밤 모양으로 빚는 음식입니다. 여기서는 하동의 밤으로 가정용 분량을 구성합니다. 율란의 발상지가 하동이라고 단정하지 않습니다."],
    ["포슬한 밤이 촉촉한 한입으로", "밤을 곱게 내리면 작은 덩어리가 줄고 꿀과 함께 부드럽게 뭉쳐집니다. 아랫부분에 묻힌 잣가루는 고소한 향과 가벼운 입자감을 더합니다. 꿀은 밤의 수분과 단맛을 보며 나눠 넣습니다."],
    [gyeongnamSources.chestnut, gyeongnamSources.yullan],
  ),
  "tongyeong-oyster-jeon": narrative(
    ["통영의 바다와 굴 식탁", "한국관광공사는 통영의 수하식 굴 양식과 다양한 굴 요리를 함께 소개합니다. 굴 유생을 붙인 껍데기를 바다에 내려 기르는 방식은 지역의 생산과 겨울 식탁을 연결합니다."],
    ["찬바람 부는 계절의 전", "10월 말 무렵 본격 출하하는 굴은 겨울에 즐기기 좋은 재료입니다. 통영의 굴 요리 가운데 전을 골라 집에서 부칩니다. 이번 조리법은 먼저 충분히 삶아 익힘을 확인한 뒤 달걀옷을 입히는 응용입니다."],
    ["바다 향에 입힌 노란 달걀옷", "굴의 감칠맛을 얇은 달걀옷이 감싸고 쪽파가 향을 더합니다. 표면의 노릇한 색만으로 속의 익힘을 판단하지 않습니다. 굴 자체의 짠맛을 먼저 맛보고 간장은 조금씩 곁들입니다."],
    [gyeongnamSources.oyster],
  ),
  "namhae-spinach-tofu-doenjang-soup": narrative(
    ["남해 겨울 밭의 보물초", "남해군은 지역의 노지 시금치를 보물초라는 이름으로 소개합니다. 차가운 계절의 밭에서 거두는 잎채소가 포장과 유통에서도 지역 이름을 전하는 재료가 됩니다."],
    ["수확 체험에서 일상의 국으로", "남해 신흥해바리마을은 11~2월 시금치 수확 체험을 안내합니다. 한 마을의 체험 일정과 농장별 수확을 구분하며 제철을 읽습니다. 오늘은 그 채소를 두부와 된장국에 넣는 가정용 배합으로 즐깁니다."],
    ["구수한 국물과 부드러운 잎", "된장의 구수함 사이로 시금치의 향이 이어지고 두부가 부드러운 한입을 만듭니다. 시금치는 조리 마지막에 넣어 잎이 지나치게 풀어지지 않게 합니다. 된장의 염도에 맞춰 간을 조금씩 더합니다."],
    [gyeongnamSources.spinach, gyeongnamSources.spinachSeason],
  ),
  "goheung-yuja-salmon": narrative(
    ["고흥 과수원의 노란 향", "한국관광공사는 11월 고흥의 유자밭과 수확 체험을 소개합니다. 유자 껍질의 향을 청에 담아 두면 생과가 없는 계절에도 차와 요리에 조금씩 사용할 수 있습니다."],
    ["유자청이 구이 소스가 되다", "차로 익숙한 유자청을 오늘은 생선 위에 얇게 바릅니다. 지역 재료를 새로운 집밥에 연결한 가정용 응용입니다. 연어는 고흥 특산물로 다루지 않고 실제 구매한 제품의 산지를 따릅니다."],
    ["산호색 살결과 향긋한 단맛", "연어의 부드러운 살결에 유자청의 달큰함과 껍질 향이 어울립니다. 간장과 레몬즙으로 간과 산미를 가볍게 맞추고, 청이 타지 않도록 굽기 마지막에 발라 마무리합니다."],
    [jeonnamSources.yuja],
  ),
  "yeongam-fig-cream-cheese-toast": narrative(
    ["영암의 무화과 농장", "전남농업기술원은 영암 무화과를 지역특화 과수로 소개합니다. 늦여름부터 만나는 부드러운 생과를 잘라, 과육의 색과 씨의 식감을 보여 주는 간단한 토스트로 즐깁니다."],
    ["재배 기술이 넓히는 계절", "무화과는 8월 중·하순부터 본격 수확하며, 시설재배로 수확 시기를 늦춘 사례도 있습니다. 농장마다 달라지는 계절을 읽고 신선한 생과를 고릅니다. 치즈 토스트는 지역 전통 음식이 아닌 현대적인 응용입니다."],
    ["작은 씨, 부드러운 치즈, 바삭한 빵", "잘 익은 무화과는 부드러운 과육 사이로 작은 씨가 씹힙니다. 크림치즈의 은근한 산미와 빵의 바삭함이 서로 다른 식감을 만듭니다. 과일이 충분히 달면 꿀을 더하지 않아도 좋습니다."],
    [jeonnamSources.fig],
  ),
  "muan-octopus-yeonpotang": narrative(
    ["무안의 낙지골목에서", "무안의 낙지 식탁은 연포탕부터 볶음, 무침, 호롱까지 여러 모습으로 이어집니다. 한국관광공사가 소개한 이 지역 먹거리에서 출발해, 집에서는 손질 낙지로 맑은 국물을 끓입니다."],
    ["가을 갯벌을 식탁으로", "해양수산부는 낙지를 가을을 대표하는 10월 수산물로 소개했습니다. 실제 어획은 해황에 따라 달라집니다. 무안산과 다른 산지의 제품을 구분하고, 이번에는 무와 다시마로 가정용 육수를 냅니다."],
    ["맑은 국물과 쫄깃한 한입", "무가 부드럽게 익은 국물에 낙지의 맛이 더해지고, 미나리는 산뜻한 향을 보탭니다. 낙지를 중심까지 충분히 익힌 뒤 따뜻한 밥과 함께 먹습니다. 간은 마지막에 조금씩 맞춥니다."],
    [jeonnamSources.octopus, jeonnamSources.octopusSeason],
  ),
  "beolgyo-cockle-bibimbap": narrative(
    ["찬바람과 함께 찾는 벌교", "한국관광공사는 늦가을과 겨울에 즐기는 벌교 꼬막의 식문화를 소개합니다. 갯벌에서 온 재료의 씹는 맛을 이번에는 따뜻한 밥과 채소가 함께 담긴 한 그릇으로 옮겼습니다."],
    ["제철의 꼬막과 냉동 꼬막살", "참꼬막과 새꼬막은 종류가 다르므로 포장의 종명과 원산지를 확인합니다. 이 레시피는 자숙 꼬막살로 손질을 줄인 가정용 배합입니다. 냉동 제품의 연중 판매와 갓 잡는 제철은 구분합니다."],
    ["쫄깃함 사이로 아삭한 채소", "충분히 익힌 꼬막의 쫄깃함에 오이와 부추, 김을 더합니다. 간장과 참기름은 밥과 재료를 이어 주며 고춧가루는 은근한 매운맛을 보탭니다. 꼬막의 염도에 따라 양념은 나눠 넣습니다."],
    [jeonnamSources.cockle],
  ),
  "gochang-bokbunja-duck": narrative(
    ["고창의 짙은 열매", "전북농업기술원은 고창을 복분자의 주요 산지로 소개합니다. 검붉게 익는 작은 열매를 푹 끓여, 오늘은 고기 옆에 놓는 새콤달콤한 소스로 만듭니다."],
    ["초여름의 색을 가을에도", "복분자는 6월 무렵 수확합니다. 가을 식탁에서는 무가당 냉동 과육으로 그 색과 향을 이어갑니다. 훈제오리와의 조합은 지역 열매를 활용한 가정용 응용이며 전통 향토요리의 재현은 아닙니다."],
    ["짙은 산미와 노릇한 오리", "복분자의 산미와 단맛이 훈제오리의 짭짤함에 대비를 만듭니다. 거친 씨를 체에 거르면 소스가 매끄러워지고, 아삭한 오이와 잎채소를 곁들이면 한입마다 씹는 맛이 달라집니다."],
    [jeonbukSources.berry],
  ),
  "iksan-sweet-potato-cheese-jeon": narrative(
    ["익산의 밭에서 캐는 고구마", "익산 삼기면의 죽청대파니마을은 직접 재배한 고구마를 캐는 체험을 소개합니다. 흙 속에서 꺼낸 지역 재료를 찌고 으깨, 손바닥보다 작은 전으로 옮겨 봅니다."],
    ["수확 경험에서 집의 팬으로", "마을의 2026년 수확 체험 안내는 8월부터 10월까지입니다. 한 농장의 운영 기간으로 품종 전체의 수확 달력과는 다릅니다. 치즈를 채워 굽는 방식은 오늘의 가정용 조합입니다."],
    ["포슬한 속과 늘어나는 치즈", "찐 고구마는 포슬하고 달큰하며, 팬에 닿은 겉면은 얇게 구워집니다. 가운데 치즈는 짭짤하고 부드러운 대비를 줍니다. 잠깐 식힌 뒤 반으로 열면 따뜻한 속의 질감을 볼 수 있습니다."],
    [jeonbukSources.sweetPotato],
  ),
  "jinan-shiitake-japchae": narrative(
    ["진안의 표고 재배 이야기", "진안군 성수면은 표고버섯을 지역 특산품으로 소개합니다. 나무에서 자라는 버섯의 이야기를 식탁으로 가져와, 도톰하게 썬 표고가 중심이 되는 잡채를 만듭니다."],
    ["계절과 재배 방식을 함께 읽기", "표고는 품종과 원목·톱밥 재배 방식에 따라 생산 시기가 달라집니다. 시설을 갖추면 연중 생산할 수 있어 가을에만 나는 버섯은 아닙니다. 이번 잡채는 지역 재료를 활용한 집밥 응용입니다."],
    ["쫄깃한 갓, 매끄러운 당면", "충분히 볶은 표고는 부드러우면서도 쫄깃합니다. 당면에 간장 양념을 가볍게 배게 하고 시금치와 당근으로 색을 보탭니다. 마지막 참기름은 표고 향 위에 고소한 여운을 남깁니다."],
    [jeonbukSources.mushroom, jeonbukSources.mushroomGrowing],
  ),
  "jangsu-apple-pork-rolls": narrative(
    ["장수 고원의 사과밭", "장수군은 고원 지역에서 자라는 사과와 큰 일교차를 지역 재배의 특징으로 소개합니다. 생과로 즐기는 사과를 얇은 고기에 말아 익혀 과즙을 따뜻한 요리 속에 담았습니다."],
    ["추석 사과의 새로운 쓰임", "장수군의 홍로 출하 사례와 농촌진흥청 자료는 9월의 홍로 수확기를 보여 줍니다. 다른 품종은 시기가 다릅니다. 사과를 돼지고기에 말아 굽는 배합은 전통 음식의 재현이 아닌 가정용 응용입니다."],
    ["부드러운 과즙과 간장의 윤기", "가늘게 썬 사과는 고기 안에서 익으며 부드러워지고, 간장 양념은 바깥에 가벼운 윤기를 남깁니다. 두껍게 말지 않고 중심까지 충분히 익힌 뒤 밥과 함께 먹으면 달큰함과 짭짤함이 어울립니다."],
    [jeonbukSources.apple, jeonbukSources.appleSeason],
  ),
  "boeun-jujube-rice-porridge": narrative(
    ["보은의 대추가 한 그릇으로", "한국문화원연합회는 보은대추를 조선시대부터 알려진 토산물로 소개합니다. 오래된 지역 재료의 이야기에서 출발해, 이번에는 말린 대추를 푹 끓이고 체에 내린 부드러운 죽을 만듭니다."],
    ["가을 열매를 다른 계절에도", "생대추는 가을 수확의 즐거움을, 건대추는 보관하며 쓰는 편리함을 줍니다. 이 죽은 무가당 건대추와 찹쌀가루를 쓰는 가정용 배합입니다. 옛 문헌에 실린 보은 향토죽의 조리법을 재현한 것은 아닙니다."],
    ["은근한 단맛과 매끄러운 질감", "대추 과육을 눌러 내리면 거친 껍질은 줄고 향은 국물에 남습니다. 찹쌀가루는 부드러운 농도를 만들며, 작은 소금 한 꼬집이 대추의 단맛을 또렷하게 합니다. 따뜻한 간식으로 천천히 떠먹습니다."],
    [chungbukSources.jujube, chungbukSources.jujubeSeason],
  ),
  "danyang-garlic-roast-chicken": narrative(
    ["단양의 밭에서 온 통마늘", "단양군은 지역 마늘이 석회암 지대의 토양과 큰 일교차 속에서 자란다고 소개합니다. 통마늘을 넉넉하게 넣고 닭다리살과 함께 구워 재료의 향을 식탁의 중심에 둡니다."],
    ["여름 수확을 가을의 팬으로", "단양의 마늘 수확은 하지 무렵 이어집니다. 가을에 이 요리를 만들 때는 여름에 거둔 저장 마늘을 사용합니다. 지역의 전통 닭요리라는 설명 대신, 산지 재료를 활용한 오늘의 집밥으로 소개합니다."],
    ["바삭한 껍질, 부드러운 마늘", "노릇한 닭 껍질과 속까지 익혀 촉촉한 살에 구운 마늘이 어울립니다. 마늘은 충분히 익으면 으깨 먹기 부드러워지고, 마지막의 레몬즙이 버터 향에 산뜻함을 보탭니다."],
    [chungbukSources.garlic],
  ),
  "goesan-cabbage-perilla-kalguksu": narrative(
    ["김장 산지의 배추를 국수에", "괴산군농업기술센터는 절임배추를 지역의 대표 특산물로 소개합니다. 이 칼국수는 같은 산지의 절이지 않은 배추를 선택해, 줄기와 잎이 가진 달큰한 맛을 국물로 옮긴 응용입니다."],
    ["늦가을의 밭과 집의 냄비", "김장배추의 가을 출하는 10월 중·하순부터 이어집니다. 산지와 품종에 따라 차이가 있으므로 초가을의 배추와 구분합니다. 배추를 김치로 저장하는 쓰임에서 한 걸음 넓혀 따뜻한 국수 한 끼로 즐깁니다."],
    ["달큰한 배추와 고소한 들깨", "배추 줄기는 얇게 썰어 부드럽게 익히고 잎은 국물의 단맛을 보탭니다. 들깨가루와 면의 전분이 크림빛 국물을 만들며, 버섯이 사이사이에 씹는 맛을 더합니다."],
    [chungbukSources.cabbage, chungbukSources.cabbageCulture, chungbukSources.cabbageSeason],
  ),
  "yeongdong-grape-ricotta-salad": narrative(
    ["포도밭에서 접시까지", "영동군의 관광 안내에는 포도를 재배하는 농장과 와인 만들기 체험이 함께 등장합니다. 생과와 가공으로 이어지는 지역 재료를 이번에는 익히지 않은 포도 샐러드로 맛봅니다."],
    ["품종을 읽으면 계절이 보입니다", "영동군이 소개한 농장 사례의 수확기는 늦여름에서 초가을입니다. 모든 포도가 같은 때 익는 것은 아니므로 품종과 산지를 살펴 고릅니다. 리코타를 곁들이는 조합은 만나의 식탁의 가정용 응용입니다."],
    ["과즙과 치즈 사이의 대비", "반으로 자른 포도에서 새콤달콤한 과즙이 퍼지고, 리코타는 부드러운 우유 맛으로 받쳐 줍니다. 잎채소와 호두, 구운 빵이 서로 다른 씹는 맛을 더합니다. 드레싱은 먹기 직전에 가볍게 더합니다."],
    [chungbukSources.grape],
  ),
  "auvergne-inspired-lentil-sausage-stew": narrative(
    ["벨레 고원의 작은 렌틸콩","프랑스 오트루아르의 벨레 고원은 르퓌 렌틸콩으로 알려져 있습니다. 지방정부는 지역의 재배 흔적을 갈로로마 시대로 거슬러 소개합니다. 오래된 것은 이 재료의 지역 역사이며, 오늘의 소시지 스튜 배합이 그때부터 전해졌다는 뜻은 아닙니다."],
    ["수확한 콩이 일상의 식탁으로","현지의 렌틸 수확은 통상 늦여름부터 초가을까지 이어집니다. 건조해 보관하는 콩은 이후 계절에도 요리에 쓰입니다. 오베르뉴의 렌틸콩과 샤퀴트리 식문화에서 출발해, 여기서는 통렌틸콩과 시판 가열 소시지로 집밥을 구성했습니다."],
    ["작은 알갱이와 구운 소시지의 대비","완전히 익힌 통렌틸은 구수하면서도 알갱이가 남고, 양파와 당근은 국물에 단맛을 보탭니다. 구운 소시지의 짭짤함 위에 머스터드를 조금 더하면 은근한 산미가 생깁니다. 빵으로 국물을 떠먹으며 두 식감을 함께 즐깁니다."],
    [{"label":"오트루아르 지방정부 — 르퓌 렌틸콩의 재배 역사와 수확 시기","url":"https://www.hauteloire.fr/La-Lentille-Verte-du-Puy.html"},{"label":"오베르뉴 관광청 — 지역 렌틸콩과 샤퀴트리 식문화","url":"https://www.auvergne-destination.com/gastronomie-cuisine-et-terroir-dauvergne/"}],
  ),
  "gongju-chestnut-cream-pasta": narrative(
    ["공주의 가을을 크림에 담다", "공주에서는 가을 알밤 수확 체험을 만날 수 있습니다. 숲에서 거둔 밤의 포슬포슬한 속살에 주목해, 이번에는 익힌 밤을 으깨 파스타 소스에 넣었습니다."],
    ["지역 재료의 새로운 쓰임", "알밤을 줍는 계절의 풍경을 집의 식탁으로 가져오는 방법입니다. 공주 전통 음식의 재현이 아니라 지역 재료를 오늘의 파스타에 연결한 가정용 응용입니다."],
    ["포슬한 밤, 매끄러운 면", "으깬 밤은 크림에 은은한 단맛과 입자감을 더합니다. 반으로 남긴 밤은 씹는 맛을, 볶은 버섯은 고소한 향을 보태며 후추가 부드러운 소스에 작은 대비를 만듭니다."],
    [chungnamSources.chestnut],
  ),
  "taean-salt-roasted-prawns": narrative(
    ["백사장항에서 만나는 가을", "태안 안면도 백사장항은 가을 대하를 즐기는 식문화로 알려져 있습니다. 여기서는 새우를 굵은소금 위에 올려 익히는 간결한 방식으로 서해의 한 접시를 차립니다."],
    ["같은 새우처럼 보여도", "해양수산부는 가을 음식으로 대하와 흰다리새우 소금구이를 소개합니다. 서로 다른 종이므로 장바구니에서는 종명과 원산지를 읽고, 흰다리새우로 만들 때는 그 이름을 그대로 밝혀 둡니다."],
    ["껍질 안에 남은 촉촉함", "두꺼운 소금 바닥과 뚜껑을 이용해 새우를 속까지 익힙니다. 껍질을 벗기면 드러나는 단맛과 탱글한 살이 중심입니다. 레몬은 먹기 직전 조금만 더해 향을 살립니다."],
    [chungnamSources.shrimp, chungnamSources.shrimpSeason],
  ),
  "seosan-ginger-pork-rice-bowl": narrative(
    ["서산의 밭에서 자란 알싸함", "충남농업기술원은 1930년대 서산 부석면에서 시작된 지역 생강 재배를 소개합니다. 오랫동안 이어진 밭의 재료를 이번에는 간장 돼지고기 덮밥에 활용합니다."],
    ["늦가을 수확, 계절을 잇는 양념", "노지 생강은 주로 10월 하순부터 11월 상순에 거둡니다. 햇생강과 저장 생강을 구분해 읽으면 작은 양념 하나에도 계절이 보입니다. 이 덮밥은 그 재료에서 출발한 만나의 식탁의 집밥입니다."],
    ["달큰한 양파 사이로 생강 향", "곱게 간 생강은 간장 소스에 고르게 퍼지고, 볶은 양파의 단맛이 알싸함을 받쳐 줍니다. 얇은 고기에 소스를 가볍게 입혀 따뜻한 밥과 함께 먹습니다."],
    [chungnamSources.ginger, chungnamSources.gingerHarvest],
  ),
  "yesan-apple-crumble": narrative(
    ["예산 과수원의 사과를 굽다", "예산군은 홍로 사과를 명절 무렵 만나는 지역의 햇과일로 소개합니다. 아삭한 사과를 얇게 썰어 굽고, 버터 부스러기를 얹어 따뜻한 디저트로 바꾸었습니다."],
    ["품종을 따라 달라지는 가을", "홍로의 수확 시기는 늦여름부터 초가을까지 이어집니다. 사과마다 숙기가 달라 품종 이름을 확인하는 일이 계절을 읽는 단서가 됩니다. 이 크럼블은 예산의 사과를 활용한 현대적인 가정용 응용입니다."],
    ["바삭한 윗면, 부드러운 과육", "오븐에서는 사과가 부드러워지고 버터와 밀가루 부스러기가 노릇해집니다. 숟가락으로 두 층을 함께 뜨면 사과의 단맛과 산미, 구운 버터 향을 한 입에 느낄 수 있습니다."],
    [chungnamSources.apple],
  ),
  "pyeongchang-potato-ongsimi": narrative(
    ["감자를 갈아 한 알씩 빚다", "평창에서는 직접 재배한 감자를 갈아 옹심이로 만드는 식탁을 만날 수 있습니다. 삶은 감자를 으깨는 요리와 달리, 생감자를 갈아 건더기와 가라앉힌 전분을 모아 반죽하는 방식입니다."],
    ["지역의 밭에서 오늘의 한 그릇으로", "평창군의 음식 안내에는 맑은 멸치육수의 옹심이와 장칼국수 등 여러 구성이 등장합니다. 여기서는 감자 맛을 살리는 맑은 국물로 집밥을 구성했습니다. 특정 식당의 배합을 그대로 재현한 것은 아닙니다."],
    ["맑은 국물 속 쫀득한 감자", "감자 건더기는 소박한 입자감을, 전분은 쫀득함을 만듭니다. 애호박과 양파의 은은한 단맛을 더하고 옹심이를 작게 빚어, 중심까지 익은 따뜻한 한 입으로 즐깁니다."],
    [gangwonSources.ongsimi, gangwonSources.potatoHarvest],
  ),
  "bongpyeong-buckwheat-cabbage-jeon": narrative(
    ["봉평의 메밀을 얇게 부치다", "봉평 장터에서는 메밀국수와 메밀전, 만두 등 여러 메밀 음식을 만납니다. 이번에는 얇게 편 배추 잎에 메밀 반죽을 입혀, 집의 팬에서 굽기 쉬운 작은 전으로 만들었습니다."],
    ["문학 속 장터에서 이어지는 음식", "봉평장은 이효석의 소설 『메밀꽃 필 무렵』의 배경과 연결됩니다. 장터를 오가던 삶의 이야기와 메밀 음식이 함께 남은 곳입니다. 꽃이 피는 풍경과 곡식을 거두어 먹는 시기는 구분해 살펴봅니다."],
    ["구수한 가장자리, 달큰한 잎맥", "메밀의 구수함 사이로 배추 줄기의 단맛이 드러납니다. 반죽은 얇게, 배추는 미리 부드럽게 준비하면 가장자리는 바삭하고 안쪽은 촉촉한 대비를 만들기 좋습니다."],
    [gangwonSources.market, gangwonSources.buckwheatHarvest],
  ),
  "hoengseong-gochujang-deodeok-gui": narrative(
    ["횡성 밭에서 만나는 뿌리의 향", "횡성 청일면의 농가 식탁은 직접 재배한 더덕을 여러 요리로 활용합니다. 껍질을 벗기면 드러나는 흰 속살과 특유의 향을 살려, 이번에는 고추장구이로 차립니다."],
    ["산의 재료를 밭과 식탁으로", "농촌진흥청은 더덕의 밭 재배와 수확을 소개하며 구이·장아찌 등 다양한 쓰임을 설명합니다. 몇 해 자란 뿌리를 가을 이후 거두는 식문화에서 출발해, 집에서는 손질한 더덕과 프라이팬으로 간편하게 준비합니다."],
    ["향긋한 결에 얇게 입힌 양념", "더덕을 가볍게 두드리면 결 사이에 양념이 스며듭니다. 향긋하면서 쌉싸름한 맛을 고추장의 단맛과 매운맛이 받치도록, 더덕을 먼저 굽고 양념은 마지막에 얇게 바릅니다."],
    [gangwonSources.deodeok, gangwonSources.deodeokHarvest],
  ),
  "hongcheon-waxy-corn-soup": narrative(
    ["홍천의 차진 옥수수 한 알", "홍천의 찰옥수수는 지역을 대표하는 농산물입니다. 홍천군은 지역 시험장과의 종자 개발을 소개합니다. 이번 수프는 그 찰옥수수를 우유와 함께 즐기는 가정용 응용입니다."],
    ["여름의 수확을 다른 계절에도", "홍천군은 생물 찰옥수수의 구매 시기와 냉동·진공 포장 제품의 연중 유통을 구분합니다. 여름의 재료를 보관해 가을과 겨울에도 즐기는 방법입니다. 수프에는 생것 대신 충분히 익힌 알갱이를 씁니다."],
    ["부드러운 바탕, 쫀득한 고명", "찰옥수수는 스위트콘과 달리 차진 식감이 중심입니다. 대부분은 우유와 갈아 부드럽게 만들고 일부는 알갱이로 남겨 씹는 재미를 줍니다. 옅은 크림빛에 버터와 양파의 고소한 향이 겹칩니다."],
    [gangwonSources.corn],
  ),
  "yeoju-sweet-potato-chicken-jorim": narrative(
    ["여주 밭에서 온 달큰한 한 입", "여주는 이천과 함께 경기도의 고구마 주산지로 소개됩니다. 이 레시피는 그 고구마를 닭다리살과 조려, 지역의 가을 재료를 두 사람의 저녁으로 옮긴 가정용 응용입니다."],
    ["수확의 가을, 저장으로 잇는 계절", "고구마의 보통재배 수확기는 대체로 9월 하순부터 10월 중순입니다. 농촌진흥청은 수확 뒤 관리도 중요하게 다룹니다. 지금 캐낸 고구마와 저장해 두었다 먹는 고구마를 구분하면 한 재료의 계절을 더 정확히 읽을 수 있습니다."],
    ["포슬한 고구마에 배어든 간장", "고구마의 단맛에 간장의 짭짤함과 닭다리살의 감칠맛이 겹칩니다. 보랏빛 껍질과 노란 단면을 남기고, 국물을 조금만 졸여 밥에 곁들이기 좋은 윤기를 만듭니다."],
    [gyeonggiSources.sweetPotato, gyeonggiSources.sweetPotatoHarvest],
  ),
  "anseong-pear-shrimp-salad": narrative(
    ["과수원의 배를 식사로", "안성의 배는 지역을 대표하는 과일 가운데 하나입니다. 가을에 만나는 과즙 많은 배를 새우와 채소에 곁들여, 후식 과일을 한 접시의 식사로 응용했습니다."],
    ["과일이 모이던 안성장", "경기도는 안성장을 조선 시대의 큰 시장 중 하나로 소개하며, 9~10월에 지역의 배와 포도를 만날 수 있다고 안내합니다. 오래된 장터의 이야기와 오늘의 배 요리를 연결하되, 이 냉채의 기원이 안성장이라는 뜻은 아닙니다."],
    ["아삭함, 탱글함, 알싸함", "배의 시원한 단맛이 겨자의 알싸함과 식초의 산미를 부드럽게 잇습니다. 충분히 익힌 새우는 탱글하게, 배는 먹기 직전에 썰어 아삭하게 대비시킵니다."],
    [gyeonggiSources.pear],
  ),
  "gapyeong-pine-nut-buckwheat-noodles": narrative(
    ["잣나무 숲에서 시작되는 맛", "가평을 대표하는 재료인 잣은 작은 알갱이에 짙은 고소함을 품고 있습니다. 가을 잣 수확의 풍경에서 출발해, 껍질을 벗겨 유통하는 잣을 집에서 다루기 쉬운 소스로 만듭니다."],
    ["죽과 국수에서 카페의 디저트까지", "경기도의 지역 음식 소개에는 가평 잣을 활용한 두부, 죽, 국수와 디저트가 함께 등장합니다. 전통적으로 귀하게 쓰던 재료를 여러 방식으로 즐기는 흐름을 따라, 여기서는 메밀면과 무가당 두유를 조합했습니다."],
    ["크림빛 소스와 메밀의 향", "곱게 간 잣은 두유와 만나 면에 부드럽게 달라붙습니다. 메밀의 구수함과 오이의 산뜻함을 살리려면 소금은 조금씩 넣고, 면의 물기를 충분히 빼 소스가 묽어지지 않게 합니다."],
    [gyeonggiSources.pineNut, gyeonggiSources.pineNutHarvest],
  ),
  "paju-jangdan-tofu-mushroom-hotpot": narrative(
    ["장단은 콩이 자라는 곳의 이름", "파주 장단콩의 장단은 특정 품종이 아니라 지역에서 온 이름입니다. 두부를 고를 때도 제품 이름만 보기보다 어떤 산지의 콩을 사용했는지 표시를 확인하면 지역 식탁과 더 정확히 연결됩니다."],
    ["콩을 갈고 두부와 장으로 잇다", "지역 체험 자료는 늦가을 콩 수확과 함께 두부 만들기, 장 담그기 문화를 소개합니다. 수확한 콩을 가공해 다른 계절에도 먹는 방식입니다. 이 전골은 구입한 두부로 그 식탁을 간편하게 응용했습니다."],
    ["담백한 두부, 버섯의 깊은 향", "맑은 국물에 두부와 버섯을 끓이면 콩의 고소함과 버섯의 향을 함께 느낄 수 있습니다. 들깨가루를 마지막에 풀면 국물이 조금 되직해지고, 아이보리색 재료 사이로 대파의 초록이 드러납니다."],
    [gyeonggiSources.jangdan, gyeonggiSources.beanHarvest],
  ),
  "mantua-inspired-pumpkin-gnocchi": narrative(
    ["호박을 빚는 만토바의 가을", "호박은 이탈리아 만토바의 대표 식재료입니다. 지역에서는 속을 채우는 토르텔리뿐 아니라, 호박을 반죽에 섞는 뇨키로도 즐깁니다. 이 한 접시는 국내 단호박으로 그 가을 식탁을 응용했습니다."],
    ["궁정의 기록에서 오늘의 식탁으로", "만토바시 안내서는 곤차가 궁정의 요리사 바르톨로메오 스테파니가 1662년 요리서에 지역의 식문화를 기록했다고 설명합니다. 호박 뇨키도 지역 음식으로 소개하지만, 특정 인물이 처음 발명한 요리라고 단정하지는 않습니다."],
    ["호박의 단맛, 버터의 고소함", "구운 단호박의 부드러운 단맛을 버터가 감싸고, 숙성 치즈의 짭짤한 맛이 뒤를 받칩니다. 반죽을 짧게 섞고 속까지 익히면, 포크로 나눠 먹기 좋은 작은 한 입이 됩니다. 파슬리는 향을 가볍게 더하는 선택 재료입니다."],
    [
      { label: "만토바 관광 포털 — 호박과 지역 요리", url: "https://turismo.mantova.it/cosa-mangiare/171/zucca-mantovana" },
      { label: "만토바시 — Mantova Gustosa의 궁정 식문화와 호박 뇨키", url: "https://www.comune.mantova.it/area-documentale/turismo-allegati/3245-mantovagustosa-2025-rid/file" },
    ],
  ),
  "jeju-dombe-guksu": narrative(
    ["도마에서 시작하는 한 상", "돔베고기는 삶은 돼지고기를 도마에 썰어 내는 제주 음식입니다. ‘돔베’라는 이름에는 고기를 담는 도구와 먹는 풍경이 함께 남아 있습니다."],
    ["고기와 국수를 함께 나누다", "제주의 국수 이야기는 함께 음식을 나누는 자리와 연결됩니다. 오늘날에는 고기국수와 돔베고기를 한 끼로 함께 내는 식탁도 만날 수 있습니다. 이번에는 그 구성을 두 사람의 집밥으로 옮겼습니다."],
    ["부드러운 고기, 따뜻한 국물", "통삼겹의 부드러운 지방과 앞다리살의 담백함은 서로 다른 인상을 줍니다. 우윳빛 육수에 중면을 담고 쪽파와 후추로 향을 더하면, 도마 위 고기와 국수를 번갈아 즐기기 좋습니다."],
    [koreaSources.dombe, koreaSources.noodle],
  ),
  "jeju-galchi-jorim": narrative(
    ["제주 바다의 은빛 생선", "갈치는 제주를 대표하는 수산물 가운데 하나입니다. 제주관광공사는 가을 갈치를 소개하며, 낚시로 잡아 은빛 표면이 잘 남는 제주 갈치를 은갈치라고도 설명합니다."],
    ["구이와 국, 조림으로 이어지는 맛", "제주의 갈치 식탁은 한 가지 조리법에 머물지 않습니다. 굽거나 국을 끓이고, 무와 함께 조려 밥에 곁들이기도 합니다. 여기서는 집에서 다루기 좋은 토막 갈치와 넓은 팬을 사용합니다."],
    ["부드러운 살과 달큰한 무", "고춧가루의 붉은 향, 간장의 감칠맛, 무에서 나오는 단맛이 어우러집니다. 무를 먼저 익히고 갈치에는 국물을 끼얹어 조리면, 살을 부수지 않고 양념을 입힐 수 있습니다."],
    [koreaSources.jejuFood],
  ),
  "jeju-grilled-fish-platter": narrative(
    ["말려 굽기도 하는 옥돔", "옥돔구이는 제주를 대표하는 생선 요리입니다. 생물을 굽는 것뿐 아니라 말린 옥돔을 구워 먹는 방식도 알려져 있습니다. 건조와 염장 여부에 따라 필요한 간과 굽는 시간이 달라집니다."],
    ["서로 다른 생선을 한 상에", "제주 바다의 식재료를 구이로 만나는 데서 출발해 옥돔, 갈치, 고등어를 함께 담았습니다. 이 모둠의 구성은 가정용 제안이며, 세 어종이 모두 같은 계절이나 같은 바다에서 잡혔다는 의미는 아닙니다."],
    ["껍질은 노릇하게, 속살은 촉촉하게", "옥돔의 담백한 살과 갈치의 부드러운 결, 고등어의 진한 지방 맛을 비교하는 재미가 있습니다. 크기별로 익은 생선부터 꺼내면 한 접시 안에서도 각각의 식감을 살릴 수 있습니다."],
    [koreaSources.jejuFood],
  ),
  "jeju-tangerine-yogurt-cup": narrative(
    ["제주의 감귤을 새로운 디저트로", "감귤은 제주의 대표 특산물입니다. 이 컵은 지역의 과일을 요거트와 비스킷에 연결한 현대적인 가정용 디저트로, 오래된 제주 향토 디저트의 재현은 아닙니다."],
    ["같은 귤도 다른 달에 익습니다", "노지감귤과 월동감귤, 하우스감귤은 수확과 출하 시기가 다릅니다. 늦가을의 노지감귤을 떠올리되, 장볼 때에는 품종과 재배 방식에 따라 달라지는 계절을 함께 읽어 보세요."],
    ["새콤달콤한 층, 바삭한 한 입", "귤을 가볍게 졸이면 과즙의 단맛과 산미가 모입니다. 되직한 플레인 요거트가 맛을 부드럽게 잇고, 마지막에 넣은 비스킷이 바삭한 대비를 만듭니다."],
    [koreaSources.citrus],
  ),
  "chicken-mushroom-takikomi-gohan": narrative(
    ["쌀과 재료가 함께 익는 밥", "일본의 다키코미고항은 쌀에 채소나 고기, 양념을 함께 넣어 짓는 밥입니다. 닭고기와 버섯을 쓰는 형태도 있으며, 이번에는 표고와 느타리로 가정용 솥밥을 구성했습니다."],
    ["행사의 밥에서 일상의 한 끼로", "일본 시가현의 쇼이메시는 축제 때 먹던 양념밥에서 오늘날 급식과 역 도시락으로 이어졌습니다. 재료를 함께 짓는 밥이 지역의 일상에 남은 사례입니다. 이번 닭고기 솥밥과는 별도의 향토 음식입니다."],
    ["버섯 향이 밥알 사이에", "이 레시피에서는 표고의 짙은 향과 느타리의 부드러운 결이 닭고기의 고소함을 만납니다. 간장 밥물이 스민 밥알과 쫄깃한 버섯을 함께 씹고, 마지막 쪽파로 산뜻한 향을 더합니다."],
    [
      { label: "일본 농림수산성 · Taste of Japan — 닭고기와 버섯 다키코미고항", url: "https://japan-food.jetro.go.jp/fr/recipes/detail/72.html" },
      { label: "일본 농림수산성 — 시가현 쇼이메시의 행사식과 일상식 문화", url: "https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/6700/index.html" },
    ],
  ),
  "choo-inspired-garlic-butter-steak": narrative(
    ["도쿄의 한 접시에서 시작해", "추성훈이 영상에서 소개한 곳은 도쿄의 리베라 스테이크 하우스. 고기에 특제 소스를 곁들여 먹는 장면에서 이번 메뉴의 아이디어를 얻었습니다."],
    ["영상 속 외식이 오늘의 집밥으로", "2025년 소개 기사에도 등장한 리베라 방문 영상은 식당의 한 끼가 온라인에서 공유되는 사례입니다. 여기서는 그 즐거움을 간장·마늘·버터로 풀어낸 가정용 응용을 만듭니다."],
    ["구운 향, 버터, 가벼운 산미", "이 레시피는 고기 표면의 구운 향에 버터의 고소함을 겹칩니다. 간장과 양파가 감칠맛과 단맛을 더하고, 소량의 식초가 소스의 끝맛을 가볍게 잡아 줍니다."],
    [{ label: "마리끌레르 코리아 — 2025년 추성훈의 리베라 소개", url: "https://www.marieclairekorea.com/celebrity/2025/02/choosunghoon/" }],
  ),
  "juicy-pork-loin-steak": narrative(
    ["돼지 등심을 두툼한 한 접시로", "마트에서 구한 통등심을 팬에 굽고 버섯과 밥을 곁들이는 가정용 메뉴입니다. 특정 지역의 전통 요리나 유명 식당의 배합을 재현한 레시피는 아닙니다."],
    ["색보다 온도로 읽는 익힘", "이 요리의 포인트는 색을 목표로 삼지 않는 것입니다. 일반 통근육 돼지고기는 불에서 내리기 전 중심 63°C 이상, 이후 최소 3분 휴지가 USDA 기준이며 핑크빛만으로 익힘을 판단하지 않습니다."],
    ["구운 겉면과 촉촉한 속살", "이 레시피가 지향하는 맛은 등심의 담백함과 버터·버섯의 구수함입니다. 온도를 확인하며 익혀 수분 손실을 줄이고, 홀그레인 머스터드의 산미와 알갱이로 끝맛을 살립니다."],
    [{ label: "USDA FSIS — 돼지고기의 익힘과 휴지 시간", url: "https://www.fsis.usda.gov/es/node/3364" }],
  ),
  "hong-kong-macaroni-soup": narrative(
    ["파스타가 국물 속으로", "홍콩식 마카로니 수프는 서양의 파스타를 따뜻한 국물과 햄, 달걀에 연결한 차찬텡 메뉴입니다. 식재료가 다른 도시의 일상에 들어와 새로운 한 끼가 된 모습을 보여 줍니다."],
    ["1950년대의 찻집, 오늘의 아침", "홍콩관광청은 차찬텡의 뿌리를 1950년대 빙실 문화와 연결합니다. 음료와 간단한 먹거리를 내던 공간이 식당으로 확장되면서 마카로니와 달걀도 아침 식탁에 함께 놓였습니다."],
    ["부드러운 면과 맑은 감칠맛", "이 버전은 닭 또는 채소 육수의 순한 맛을 바탕으로 합니다. 마카로니는 국물을 머금어 부드럽고, 햄의 짭짤함과 달걀의 고소함이 맛을 채웁니다. 흰후추는 은근한 향을 남깁니다."],
    [references.hongKong],
  ),
  "japanese-beef-bean-sprout-stir-fry": narrative(
    ["작은 접시에서 얻은 아이디어", "차돌박이와 숙주를 간장 양념에 볶은 이 메뉴는 일본식 작은 접시 요리에서 영감을 받았습니다. 특정 시대에 탄생한 일본 향토 음식으로 보기보다 집에서 구성한 응용 요리입니다."],
    ["하루 끝, 나누어 먹는 식탁", "이자카야는 일을 마친 사람들이 음식과 술을 곁들이며 모이는 공간으로 자리 잡았습니다. 여러 요리를 조금씩 주문하는 식탁에 맞춰, 이 볶음도 여럿이 나눌 한 접시로 준비할 수 있습니다."],
    ["고소한 차돌과 아삭한 숙주", "얇은 고기의 지방이 간장과 마늘 향을 받아내고, 숙주는 씹을 때 산뜻한 수분을 보탭니다. 오래 볶지 않아 숙주의 아삭함을 남기는 것이 이 조합의 핵심입니다."],
    [references.izakaya],
  ),
  "mala-xiang-guo": narrative(
    ["마라의 풍미를 한 팬에", "마라샹궈는 고기와 채소를 마라 양념에 볶아 한데 담는 음식입니다. 이야기의 출발점은 쓰촨 음식과 연결되는 마라 풍미이며, 특정 창시자나 탄생 연도를 단정하지 않습니다."],
    ["취향대로 채우는 한 접시", "여러 재료가 같은 양념을 만나도 식감은 다르게 남습니다. 이번 가정용 구성은 고기, 연근, 버섯, 두부를 함께 담아 한 가지 양념 안에서 재료마다 다른 매력을 나누도록 했습니다."],
    ["얼얼함과 매운맛은 다르게", "마라의 ‘마’는 화자오의 얼얼함, ‘라’는 고추의 매운맛을 가리킵니다. 이 레시피에서는 연근의 아삭함과 목이버섯의 탄력까지 더해집니다. 시판 소스에 따라 강도는 달라집니다."],
    [{ label: "위스콘신대 유제품연구센터 — 마라 향신료의 맛", url: "https://www.cdr.wisc.edu/assets/files/Attachment-1_2022-Asian-Market-Grant-Final-Report_Trials.pdf" }],
  ),
  "osam-bulgogi": narrative(
    ["오징어와 삼겹살의 만남", "오삼불고기는 오징어와 삼겹살을 달고 매운 고추장 양념으로 볶는 음식입니다. 서로 다른 식감을 한 팬에 담는 조합이 이름과 맛을 함께 만듭니다."],
    ["한 팬을 나누는 한 끼", "한국 식탁의 밥과 곁들임을 떠올리며 만든 구성입니다. 큰 접시의 볶음을 나누고, 각자의 밥과 함께 먹습니다. 이 버전은 양배추와 양파를 더해 채소도 넉넉하게 담았습니다."],
    ["쫄깃함과 고소함 사이", "오징어의 탄력과 삼겹살의 고소한 지방이 대비를 이룹니다. 고추장의 매콤달콤함을 양파의 단맛이 받쳐 주고, 마지막 깻잎이 향긋한 여운을 보탭니다."],
    [{ label: "한국관광공사 — 오삼불고기의 재료와 특징", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=179571" }],
  ),
  "vietnamese-banh-mi": narrative(
    ["바게트에 담긴 베트남의 맛", "100여 년 전 베트남에 들어온 프랑스 바게트는 현지에서 새로운 조합을 만났습니다. 고기와 절임 채소, 허브를 채운 반미는 그 빵이 베트남의 거리 음식으로 바뀐 모습입니다."],
    ["동네마다 달라지는 한 손의 식사", "반미는 한 가지 속재료로 고정되지 않습니다. 구운 돼지고기, 달걀, 다양한 소스를 쓰는 지역별 형태가 있습니다. 우리 버전은 한국에서 구하기 쉬운 돼지고기와 무·당근 절임을 담습니다."],
    ["바삭, 새콤, 향긋한 한입", "바게트의 바삭한 껍질 뒤로 짭짤한 고기와 새콤달콤한 절임이 이어집니다. 오이는 수분을, 고수와 라임은 산뜻한 향을 보태고 마요네즈가 맛을 부드럽게 연결합니다."],
    [{ label: "베트남관광청 — 반미의 배경과 다양한 형태", url: "https://vietnam.travel/node/1167" }],
  ),
  "italian-tiramisu": narrative(
    ["1972년의 디저트 메뉴", "트레비소의 레 베케리에 식당은 티라미수가 1972년 자사 메뉴에 올랐다고 소개합니다. 이는 그 식당이 전하는 역사이며, 티라미수 전체의 기원을 하나로 확정하는 설명은 아닙니다."],
    ["식당의 기억이 된 디저트", "레 베케리에는 커피에 적신 비스킷과 마스카르포네 크림을 겹치는 조리법을 이어 갑니다. 이 사이트에서는 그 층의 매력을 살리되, 생달걀 대신 생크림을 쓰는 가정용 버전을 만듭니다."],
    ["커피의 쌉쌀함, 크림의 포근함", "커피를 머금은 레이디핑거와 마스카르포네 크림이 촉촉하게 어우러집니다. 코코아의 쌉쌀함이 단맛을 받쳐 주며, 차갑게 두면 층마다 맛이 한층 고르게 이어집니다."],
    [{ label: "레 베케리에 — 식당이 전하는 티라미수의 역사", url: "https://www.lebeccherie.it/it" }],
  ),
  "korean-sundae-bokkeum": narrative(
    ["신림동 철판에서 우리 집 팬으로", "신림동 순대마을의 대표 메뉴는 백순대와 양념순대입니다. 백순대는 담백하게 볶아 별도 양념장에 찍고, 양념순대는 매콤한 소스를 함께 볶습니다. 오늘은 시판 순대와 채소로 만드는 양념 버전입니다."],
    ["노점이 모여 동네의 식탁이 되다", "관악구의 소개에 따르면 1960년대 후반 신림동에 순대 노점이 모였고, 1992년부터 시장의 순대집들이 순대타운 건물에 입주했습니다. 이는 동네 상권의 역사이며 순대볶음 전체의 최초 발명 시기를 뜻하지 않습니다."],
    ["쫀득한 한입 뒤에 남는 들깨 향", "도톰한 순대와 탄력 있는 쫄면에 양배추의 아삭함이 겹칩니다. 고추장 양념의 매콤달콤함은 들깨가루를 만나 구수해지고, 마지막에 넣은 깻잎이 산뜻한 향을 더합니다. 순대는 따로 데워 짧게 섞어야 모양을 지키기 쉽습니다."],
    [koreaSources.sundaeTown],
  ),
  "hong-kong-milk-tea": narrative(
    ["차찬텡을 담은 한 잔", "홍콩식 밀크티는 진한 홍차에 농축 우유를 더한 음료입니다. 동서양 재료가 만나는 차찬텡에서 토스트, 달걀 요리와 함께 마시는 일상의 맛으로 자리합니다."],
    ["1950년대 찻집의 기억", "홍콩에는 1950년대부터 이어 온 차찬텡이 남아 있습니다. 천 필터로 차를 거르는 점포의 방식과 진한 밀크티는 이 도시의 오래된 식당 문화를 보여 주는 장면입니다."],
    ["진한 차 향을 우유로 감싸기", "이 버전은 홍차의 쌉쌀함과 묵직한 우유 맛을 함께 살립니다. 무가당 농축 우유를 사용해 단맛은 설탕으로 조절합니다. 찻잎을 충분히 우려야 우유를 넣어도 향이 남습니다."],
    [references.hongKong, { label: "홍콩관광청 — 란퐁위엔의 밀크티와 천 필터", url: "https://www.discoverhongkong.com/eng/place-to-go/travel.guide-lan-fong-yuen.html" }],
  ),
  "macau-minchi": narrative(
    ["다진 고기와 감자의 마카오식 만남", "민치는 다진 고기와 감자, 양파를 중심으로 구성하는 마카오 음식입니다. 포르투갈과 중국의 음식이 함께 보이는 도시의 식탁에서, 한 접시의 든든한 가정식으로 만납니다."],
    ["집집마다 달라지는 가정식", "마카오관광청은 볶은 감자와 다진 고기에 달걀을 곁들여 섞어 먹는 민치를 소개합니다. 이번 버전은 간장과 우스터소스를 쓰고 따뜻한 밥 위에 담아 한 끼로 구성했습니다."],
    ["포슬한 감자에 고기의 감칠맛", "볶은 고기의 짭짤한 맛을 감자가 받아내고 양파가 단맛을 보탭니다. 우스터소스의 산미와 향이 맛을 깊게 하며, 달걀이 재료 사이를 부드럽게 연결합니다."],
    [references.macao],
  ),
  "macau-portuguese-egg-tart": narrative(
    ["포르투갈의 타르트, 마카오의 해석", "포르투갈의 커스터드 타르트가 마카오에서 현지의 디저트로 자리했습니다. 영국 출신 앤드루 스토는 포르투갈 타르트에서 영감을 받아 자신만의 에그타르트를 만들었습니다."],
    ["1989년, 콜로안의 빵집", "로드 스토의 공식 소개에 따르면 빵집은 1989년 마카오 콜로안에 문을 열었습니다. 오늘의 마카오식 에그타르트 이야기는 오래된 포르투갈 제과와 현대 빵집의 해석을 함께 담습니다."],
    ["바삭한 겹 속 부드러운 커스터드", "버터 향의 페이스트리는 얇은 겹으로 부서지고, 노른자와 우유의 커스터드는 부드럽게 이어집니다. 윗면의 노릇한 구운 향이 달콤함에 깊이를 더합니다."],
    [references.macao, { label: "로드 스토 베이커리 — 앤드루 스토와 1989년 개점", url: "https://www.lordstow.com/about-andrew/" }],
  ),
  "hawaii-loco-moco": narrative(
    ["햄버거 패티가 밥을 만날 때", "로코모코는 밥에 햄버거 패티, 달걀, 그레이비를 올리는 하와이의 로컬 음식입니다. 여러 문화의 익숙한 재료를 한 접시에 담아 든든한 한 끼로 만드는 조합입니다."],
    ["이주민의 식탁이 남긴 풍경", "19세기와 20세기 초 하와이 농장으로 이주한 여러 공동체는 각자의 음식을 가져왔습니다. 로코모코는 이런 다문화적 배경 속 로컬 식탁을 보여 주며, 원주민 전통 음식 전체를 대표하지는 않습니다."],
    ["밥에 스며드는 진한 그레이비", "구운 소고기 패티에 양파·버섯 그레이비를 더해 감칠맛을 쌓습니다. 소스가 밥 사이로 스며들고 달걀의 고소함이 더해져, 따로 놓인 재료가 한입 안에서 어우러집니다."],
    [references.hawaii],
  ),
  "hawaii-poke-bowl": narrative(
    ["잘라 양념하는 하와이의 생선", "포케는 하와이어로 자르거나 썬다는 뜻과 연결됩니다. 전통적으로 생선에 소금, 해조류, 볶은 쿠쿠이 열매 양념 등을 더해 먹던 음식에서 이야기가 시작됩니다."],
    ["포케에서 현대의 포케볼로", "오늘날 포케에는 간장, 참기름, 파 같은 다양한 양념도 쓰입니다. 밥과 아보카도, 여러 채소를 채운 이 레시피는 현대적인 볼 구성으로, 전통 포케와 구분해 소개합니다."],
    ["부드러운 참치와 산뜻한 곁들임", "참치의 부드러운 살에 간장과 참기름이 짭짤하고 고소한 맛을 입힙니다. 아보카도는 크리미함을, 오이와 라임은 아삭함과 산미를 보태는 구성입니다."],
    [references.hawaii],
  ),
  "thai-pad-thai": narrative(
    ["태국의 한 접시 볶음 쌀국수", "팟타이는 쌀국수에 달걀, 두부, 숙주와 단백질 재료를 더해 볶는 태국 음식입니다. 이번 버전은 타마린드를 중심으로 소스를 만들어 새콤달콤한 맛의 균형을 잡습니다."],
    ["거리의 팬에서 식당의 접시까지", "태국 농업진흥청은 팟타이를 노점부터 고급 식당까지 만날 수 있는 대표 음식으로 소개합니다. 같은 이름의 요리라도 면의 굵기와 곁들임, 조리하는 사람의 손길에 따라 달라집니다."],
    ["새콤달콤함 뒤의 고소함", "타마린드의 산미, 설탕의 단맛, 피시소스의 짠맛이 쌀국수를 감쌉니다. 땅콩의 고소함과 숙주의 아삭함이 대비를 만들고, 마지막 라임이 향을 선명하게 합니다."],
    [{ label: "태국 농업진흥청 — 팟타이의 재료와 식문화", url: "https://www.doae.go.th/en/pad-thai/" }],
  ),
  "thai-som-tam": narrative(
    ["익기 전 파파야를 먹는 방법", "쏨땀은 단단한 그린 파파야를 채 썰어 양념과 버무리는 음식입니다. 태국 북동부 이산의 식문화와 깊이 연결되며, 지역과 가게에 따라 다양한 형태로 만날 수 있습니다."],
    ["이산의 식탁을 만나는 샐러드", "태국관광청은 이산 지역 부리람의 대표적인 먹거리로 쏨땀과 구운 닭을 함께 소개합니다. 우리 버전은 라임과 피시소스, 땅콩을 사용해 비교적 간단하게 구성했습니다."],
    ["아삭한 바탕에 겹치는 네 가지 맛", "그린 파파야의 아삭함 위로 라임의 신맛, 피시소스의 짠맛, 설탕의 단맛과 고추의 매운맛이 겹칩니다. 살짝 두드리면 양념이 배면서도 단단한 식감이 남습니다."],
    [{ label: "태국관광청 — 이산 부리람의 쏨땀과 음식", url: "https://www.tourismthailand.org/Articles/https-www-tourismthailand-org-articles-enjoy5signaturedishesofburiram" }],
  ),
  "french-croque-monsieur": narrative(
    ["파리 비스트로의 따뜻한 샌드위치", "크로크무슈는 햄과 치즈를 넣어 구운 프랑스식 샌드위치입니다. 파리관광청은 비스트로에서 시작된 간단한 식사의 한 형태로 소개합니다."],
    ["카페와 빵집을 잇는 한 끼", "브라스리에서도 빵집에서도 만날 수 있는 음식입니다. 위에 달걀 프라이를 올리면 크로크마담이라는 이름으로 불립니다. 이번에는 베샤멜을 더한 크로크무슈를 만듭니다."],
    ["바삭한 빵, 부드러운 베샤멜", "구운 빵과 녹은 치즈가 겉과 속의 대비를 만듭니다. 햄의 짭짤함을 우유 베샤멜이 감싸고, 디종 머스터드가 은근한 산미와 알싸함을 보탭니다."],
    [{ label: "파리관광청 — 크로크무슈와 파리의 음식", url: "https://parisjetaime.com/article/cuisine-paris-en-10-specialites-a682" }, { label: "파리관광청 — 비스트로와 샌드위치 문화", url: "https://parisjetaime.com/eng/article/the-24-sandwiches-that-make-paris-a1684" }],
  ),
  "french-onion-soup": narrative(
    ["양파에 시간을 더한 수프", "프렌치 어니언 수프는 볶은 양파와 육수에 빵, 치즈를 더해 내는 프랑스 음식입니다. 소박한 재료를 오래 볶고 끓여 깊은 맛으로 바꾸는 요리입니다."],
    ["레알의 브라스리에서 만나는 맛", "파리 레알에 1947년 문을 연 오 피에 드 코숑은 양파 수프 그라탱을 메뉴로 소개합니다. 이는 수프의 탄생 연도가 아니라, 파리 식당 문화 속에서 이 음식을 만나는 한 사례입니다."],
    ["양파의 단맛과 치즈의 짭짤함", "충분히 볶은 양파의 깊은 단맛에 육수의 감칠맛이 겹칩니다. 빵은 국물을 머금고, 윗면 치즈는 고소하게 구워져 한 그릇 안에 촉촉함과 구운 향이 함께 남습니다."],
    [{ label: "오 피에 드 코숑 — 레알의 식당 이야기", url: "https://www.pieddecochon.com/a-propos/" }, { label: "오 피에 드 코숑 — 양파 수프 그라탱 메뉴", url: "https://www.pieddecochon.com/menus-carte/" }],
  ),
  "swabian-maultaschen": narrative(
    ["반죽 주머니 속 슈바벤의 맛", "마울타셴은 속재료를 반죽으로 감싼 독일 슈바벤 지역의 음식입니다. 고기와 시금치를 넣거나 육수에 담아 먹는 등 집과 식당에 따라 여러 모습으로 만납니다."],
    ["수도원의 이야기는 설화로", "사순절에 고기를 먹고 싶었던 마울브론 수도사들이 반죽 안에 숨겼다는 이야기가 전해집니다. 슈투트가르트관광청도 여러 기원설 중 하나로 소개하며, 확인된 탄생 사실과는 구분합니다."],
    ["쫄깃한 반죽 안의 부드러운 속", "이 버전은 다진 고기에 시금치와 불린 빵을 섞어 속을 부드럽게 만듭니다. 반죽의 탄력과 육수의 구수함이 이어지고, 넛맥과 파슬리가 은은한 향을 보탭니다."],
    [references.swabia],
  ),
  "swabian-potato-salad": narrative(
    ["슈바벤의 감자 샐러드", "감자 샐러드는 독일 안에서도 지역에 따라 다릅니다. 이 레시피는 슈투트가르트가 있는 슈바벤 지역의 식탁에서 볼 수 있는 육수와 식초 중심의 조합을 따릅니다."],
    ["주인공 곁을 채우는 감자", "슈투트가르트관광청은 감자 샐러드를 마울타셴, 슈페츨레 등과 함께 슈바벤의 대표 음식으로 소개합니다. 고기나 반죽 요리 옆에 놓으면 한 접시의 맛과 식감을 넓혀 줍니다."],
    ["포슬함에 스며든 새콤함", "따뜻한 감자에 육수와 식초 드레싱을 넣으면 단면이 맛을 머금습니다. 마요네즈의 묵직함 대신 산뜻한 산미가 중심이 되고, 양파와 머스터드가 알싸한 여운을 줍니다."],
    [references.swabia],
  ),
  "swiss-cheese-fondue": narrative(
    ["녹인 치즈를 나누는 스위스의 식사", "치즈 퐁뒤는 녹인 치즈에 빵을 찍어 먹는 음식입니다. 스위스의 지역 음식들은 언어권마다 다른 전통을 가지며, 퐁뒤처럼 지역을 넘어 널리 먹는 요리도 있습니다."],
    ["한 냄비를 가운데 두고", "카클롱이라 부르는 퐁뒤 냄비와 긴 포크가 식탁의 중심이 됩니다. 각자 빵을 치즈에 찍으며 같은 냄비를 나누는 방식 자체가 이 음식의 문화이자 즐거움입니다."],
    ["진한 치즈와 와인의 산미", "이 레시피는 그뤼예르와 에멘탈의 고소하고 짭짤한 맛을 겹칩니다. 와인과 레몬의 산미가 균형을 잡고, 단단한 빵이 치즈를 머금어 부드러운 한입이 됩니다."],
    [references.swiss],
  ),
  "swiss-rosti": narrative(
    ["감자를 둥글고 바삭하게", "뢰스티는 채 썬 감자를 둥글게 모아 지방에 구워 내는 스위스 음식입니다. 생감자를 쓰거나 미리 익힌 감자를 쓰는 방식이 모두 있으며, 여기서는 삶은 감자를 사용합니다."],
    ["곁들임이 되는 감자 한 판", "스위스관광청은 뢰스티를 고기나 달걀 프라이와 함께 먹는 음식으로 소개합니다. 이번 식탁에서는 달걀과 사워크림을 곁들여 감자 한 판을 든든한 메뉴로 구성할 수 있습니다."],
    ["가장자리와 가운데의 대비", "바깥쪽은 얇게 바삭하고, 가운데는 감자의 포슬한 식감을 남기는 것이 목표입니다. 버터의 구운 향과 소금만으로 감자 맛을 살리고, 사워크림을 더하면 산뜻해집니다."],
    [references.swiss],
  ),
  "roman-cacio-e-pepe": narrative(
    ["치즈와 후추로 만드는 로마의 맛", "카초 에 페페는 치즈와 후추가 중심인 로마 파스타입니다. 로마 주변 목축과 치즈 생산의 배경을 지닌 음식 문화에서, 양젖 치즈 페코리노의 진한 맛을 만납니다."],
    ["적은 재료를 다루는 기술", "페코리노 로마노는 로마의 대표 파스타들에 쓰이는 치즈입니다. 이 요리는 치즈를 뿌리는 데서 끝나지 않고 전분이 있는 면수와 섞어 소스로 만드는 조리가 중요합니다."],
    ["짭짤한 치즈에 후추의 향", "페코리노의 짭짤하고 진한 풍미 뒤로 갓 빻은 후추의 알싸한 향이 퍼집니다. 면수와 치즈가 매끈하게 어우러지면 생크림 없이도 면을 감싸는 부드러운 소스가 됩니다."],
    [references.pecorino, { label: "로마관광청 — 카초 에 페페와 면수 조리법", url: "https://www.turismoroma.it/en/1042013-spaghetti-cacio-e-pepe" }],
  ),
  "roman-carbonara": narrative(
    ["여러 이야기를 가진 카르보나라", "카르보나라의 정확한 기원은 확정되지 않았습니다. 숯을 만들던 사람들의 치즈·달걀 요리와 연결하는 설, 제2차 세계대전 당시 미군의 식재료와 연결하는 설 등이 전해집니다."],
    ["1944년 이야기는 하나의 설", "로마관광청은 1944년 미군이 익숙한 달걀과 베이컨의 맛을 파스타에서 만났다는 이야기도 소개합니다. 오늘의 로마식 조합은 구안찰레, 달걀, 페코리노, 후추가 중심입니다."],
    ["달걀과 치즈로 만드는 크리미함", "구안찰레의 고소한 지방과 달걀·치즈가 만나 진한 소스를 만듭니다. 생크림을 쓰지 않는 이 버전은 온도를 조절해 달걀이 덩어리로 굳지 않게 섞고 후추로 향을 마무리합니다."],
    [{ label: "로마관광청 — 카르보나라의 여러 기원설과 조리법", url: "https://www.turismoroma.it/en/page/tradititional-carbonara" }],
  ),
  "club-suyuk-platter": narrative(
    ["삶은 고기를 썰어 나누는 수육", "수육은 고기 덩어리를 삶아 썰어 내는 한국 음식입니다. 이번에는 삼겹살과 앞다리살 또는 목살을 함께 준비해, 서로 다른 부위의 맛을 한 상에서 나눕니다."],
    ["함께 만드는 15명의 한 상", "이 버전의 이야기는 요리동아리의 공동 식탁입니다. 고기를 삶는 팀과 채소·곁들임을 준비하는 팀이 한 끼를 함께 완성합니다. 김치, 쌈장, 새우젓으로 각자 한입을 구성합니다."],
    ["부위마다 다른 고소함", "삼겹살은 지방의 부드러운 고소함을, 앞다리살이나 목살은 살코기의 씹는 맛을 보탭니다. 김치의 산미와 새우젓의 짠맛이 고기 맛을 살리고 배추쌈이 아삭함을 더합니다."],
    [{ label: "한국관광공사 — 수육의 구성과 먹는 방법", url: "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=178486" }],
  ),
  "club-bean-sprout-egg-ramyeon": narrative(
    ["1963년부터 이어진 한국의 라면", "삼양식품은 1963년 9월 국내 최초의 라면을 출시했다고 기록합니다. 숙주 계란 라면은 그 첫 제품의 재현이 아니라, 오늘의 봉지라면에 취향과 인원을 더한 생활 요리입니다."],
    ["한 봉지에서 함께 먹는 냄비로", "이번 버전은 요리동아리가 수육과 함께 먹는 식사에 맞췄습니다. 숙주와 계란을 더하고 몇 번에 나누어 끓여, 여러 사람이 함께 먹어도 면의 식감을 살리도록 구성했습니다."],
    ["면, 숙주, 계란의 세 가지 식감", "라면의 탄력 있는 면발에 숙주의 아삭함과 계란의 부드러움이 겹칩니다. 대파가 향을 보태며, 국물의 매운맛과 짠맛은 사용하는 제품에 따라 달라집니다."],
    [{ label: "삼양식품 — 1963년 라면 출시 연혁", url: "https://www.samyangfoods.com/kor/information/company/index.do" }],
  ),
};

export function getRecipeNarrative(recipe: Recipe): RecipeNarrative | undefined {
  return recipeNarratives[recipe.slug];
}

export function getRecipeSources(recipe: Recipe): SourceLink[] {
  const sources = [...recipe.sources, ...(getRecipeNarrative(recipe)?.sources ?? [])];
  return Array.from(new Map(sources.map((source) => [source.url, source])).values());
}
