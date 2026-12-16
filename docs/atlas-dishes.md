# 나라별 식탁의 음식 이미지

## 고해상도 음식 이미지

`public/atlas/dishes/hd/`와 `public/atlas/dishes/compact/`에는 나라별 음식 26개와 계절 식탁 3개의 WebP가 같은 이름으로 들어 있다. `lib/atlas.ts`의 `slug`에는 `<slug>.webp`, `lib/vision-content.ts`의 계절 식탁에는 `season-<id>.webp`를 쓴다. 사진처럼 연출한 이미지는 내장 이미지 생성 도구로 새로 제작했다. 배경 투명 옵션을 켜고 1024×1536 세로형 PNG 한 장에 접시 두 개를 배치해 각 접시의 세부 표현에 더 많은 픽셀을 썼다. 마지막 로코모코는 1536×1024 한 장에 한 접시로 제작했다.

알파 채널에서 연결된 접시의 윤곽을 찾아 가장자리 여백을 6픽셀(로코모코는 10픽셀) 포함해 분리했다. Sharp로 원본 비율을 유지한 채 같은 원본에서 두 크기의 투명 WebP를 출력했다. `hd`는 800×800에 품질 92, `compact`는 416×416에 품질 88이다. 두 버전 모두 알파 품질은 100이며 색상 세부 묘사를 위해 `smartSubsample`을 켰다. 그림자는 CSS로 처리한다.

### 두 접시용 지시문

공통 문장 다음 두 줄에 `UPPER: `와 `LOWER: `로 각 접시 설명을 붙였다. 음식별 영문 설명은 아래 초기 버전 묶음에서 같은 파일명에 해당하는 문장을 사용했다. 똠얌꿍은 네 번째 묶음의 문장을 사용했다.

```text
Use case: product-mockup. One portrait 2:3 high resolution food sprite PNG on a true transparent alpha background, two entirely separate dishes vertically stacked, one above the other with plenty of fully transparent space in between. One centered at 25% height, one centered at 75% height. Each plate fills 81% of frame width, shot from 36 degrees above horizontal so both fit easily and fully inside the frame without overlap. Clear transparent padding all around, whole plate edges visible. No surface, no cast shadow, no typography, no utensils, no extra elements. Premium editorial culinary photography, photorealistic, deep focus, crisp natural high resolution texture and rich color throughout, appetizing warm light from upper left with soft directional fill and subtle amber rim light.
UPPER: {upper}
LOWER: {lower}
```

| 위쪽 파일명 | 아래쪽 파일명 |
| --- | --- |
| `sweden` | `japan` |
| `korea` | `italy` |
| `france` | `china` |
| `hong-kong` | `macau` |
| `vietnam` | `thailand` |
| `season-korea` | `season-japan` |
| `season-thailand` | `indonesia` |
| `germany` | `switzerland` |
| `spain` | `mexico` |
| `turkiye` | `morocco` |
| `peru` | `georgia` |
| `india` | `greece` |
| `egypt` | `brazil` |
| `lebanon` | `australia` |

### 로코모코용 지시문

```text
Use case: product-mockup. One high resolution food sprite PNG on a true transparent alpha background, one whole plate centered. The plate fills 85% of frame width, shot from 36 degrees above horizontal. Clear transparent padding all around, whole plate edges visible. No surface, no cast shadow, no typography, no utensils, no extra elements. Premium editorial culinary photography, photorealistic, deep focus, crisp natural high resolution texture and rich color throughout, appetizing warm light from upper left with soft directional fill and subtle amber rim light.
Hawaiian loco moco served over white rice with one hamburger steak, rich brown gravy, topped with bright sunny-side up fried egg on ivory plate.
```

## 초기 버전 음식 이미지

초기 이미지 29개는 `public/atlas/dishes/`에 보관한다.

아래 각 묶음에서 한 장씩 투명 PNG를 생성했다. 접시마다 알파 채널에서 윤곽을 확인한 뒤 바깥쪽 3픽셀을 포함해 분리했다. Sharp로 비율을 유지하며 투명한 416×416 정사각형에 맞추고 WebP로 출력했다. 품질은 88, 알파 품질은 98이다. 그림자는 화면에서 별도로 적용할 수 있다.

### 초기 버전 생성 지시문

파일명은 각 묶음의 왼쪽 위부터 행 순서로 적었다. 첫 묶음의 똠얌꿍과 로코모코는 접시 사이 간격이 좁아 각각 네 번째와 세 번째 묶음의 결과를 채택했다.

### 1번째 묶음

`italy` · `japan` · `china` · `hong-kong` · `macau` · `vietnam` · 미사용 · 미사용 · `france`

```text
Use case: product-mockup.
Asset: one professional culinary photography sprite atlas PNG, true transparent background with 9 distinct isolated plates of food.
Make a high-resolution, square, evenly spaced 3 by 3 invisible grid. In EACH tile center one whole dish, on a beautiful rustic ceramic plate or in a bowl or steamer. Equal scales: each dish takes about 85% of its tile's width. Keep transparent padding all around every dish and all around the outer frame so nothing touches, no cut-off edges, no visible grid. No utensils or hands or side items, no separate garnish pieces, absolutely no lettering, numbers, labels or design elements.
Camera 42 degrees above the horizon looking down to see the contents with volume and depth. Exquisite, appetizing, photorealistic culinary magazine editorial photos, tactile textures, finely resolved sharp details, each traditionally plated. Warm directional amber key light from high left, warm highlights, dimensional deep rich shadows, subtle rim light. No ground, no cast shadow, transparent outside the actual object silhouette. Place one in each of the nine positions, in exactly this order:
TOP LEFT Italian tagliatelle pasta with Bolognese minced meat ragu, parmesan and a basil leaf in an ivory bowl. TOP CENTER two upright triangular Japanese white rice onigiri with black nori rectangles and umeboshi on a dark plate. TOP RIGHT Chinese xiaolongbao pale pleated soup dumplings in a round bamboo steamer.
MIDDLE LEFT Hong Kong yellow open topped shumai dumplings with orange garnish in a round bamboo steamer. MIDDLE CENTER three Portuguese egg custard tarts with burnished spots on a white plate with cobalt blue rim. MIDDLE RIGHT slender Vietnamese fresh spring rolls with coral shrimp and green herbs visible through translucent rice paper on a celadon plate.
BOTTOM LEFT Thai tom yum soup with whole shrimp, bright orange broth, lime and green herbs in a dark bowl. BOTTOM CENTER Hawaiian loco moco dish on an ivory plate with a visible browned hamburger patty over rice, brown gravy, sunny side up egg on top. BOTTOM RIGHT one Breton buckwheat galette, square folded edges with ham and fried egg in center on a dark plate.
```

### 2번째 묶음

`germany` · `switzerland` · `korea` · `spain` · `mexico` · `turkiye` · `indonesia` · `morocco` · `peru`

```text
Use case: product-mockup.
Asset: one professional culinary photography sprite atlas PNG, true transparent background with 9 distinct isolated plates of food.
Make a high-resolution, square, evenly spaced 3 by 3 invisible grid. In EACH tile center one whole dish, on a beautiful rustic ceramic plate or in a bowl or steamer. Equal scales: each dish takes about 75% of its tile's width. Keep generously spaced transparent padding all around every dish and all around the outer frame so nothing touches, no cut-off edges, no visible grid. No utensils or hands or side items, no separate garnish pieces, absolutely no lettering, numbers, labels or design elements.
Camera 42 degrees above the horizon looking down to see the contents with volume and depth. Exquisite, appetizing, photorealistic culinary magazine editorial photos, tactile textures, finely resolved sharp details, each traditionally plated. Warm directional amber key light from high left, warm highlights, dimensional deep rich shadows, subtle rim light. No ground, no cast shadow, transparent outside the actual object silhouette. Place one in each of the nine positions, in exactly this order:
TOP LEFT German Swabian Maultaschen, rectangular filled pasta pockets sliced to show dark spinach and mince filling, parsley and caramelized onions, ivory plate. TOP CENTER Swiss cheese fondue melted cheese in a small round red fondue pot with a few bread cubes partly dipped in the cheese. TOP RIGHT Korean napa cabbage kimchi, whole folded napa cabbage leaves richly coated in red chili, thin sliced radish and spring onions on a jade ceramic dish.
MIDDLE LEFT Spanish paella Valenciana with browned chicken chunks, flat green beans and saffron rice in a dark paella pan with little loop handles. MIDDLE CENTER Mexican handmade corn tortillas in a stack topped with black beans and fresh red salsa on a blue plate. MIDDLE RIGHT tiny Turkish Kayseri manti dumplings drizzled with white garlic yogurt and red spiced butter and mint on white plate.
BOTTOM LEFT Indonesian gado gado with tempeh, tofu, greens, boiled egg, peanut sauce and crackers on a dark plate. BOTTOM CENTER Moroccan couscous with chickpeas, carrots, zucchini and golden pumpkin on a terracotta dish. BOTTOM RIGHT Peruvian ceviche with small chunks of white fish, slivers of red onion, red chili, green cilantro and lime wedges in a white bowl.
```

### 3번째 묶음

`georgia` · `india` · `greece` · `sweden` · `egypt` · `brazil` · `lebanon` · `australia` · `usa`

```text
Use case: product-mockup.
Asset: one professional culinary photography sprite atlas PNG, true transparent background with 9 distinct isolated plates of food.
Make a high-resolution, square, evenly spaced 3 by 3 invisible grid. In EACH tile center one whole dish, on a beautiful rustic ceramic plate or in a bowl or steamer. Equal scales: each dish takes about 75% of its tile's width. Keep generously spaced transparent padding all around every dish and all around the outer frame so nothing touches, no cut-off edges, no visible grid. No utensils or hands or side items, no separate garnish pieces, absolutely no lettering, numbers, labels or design elements.
Camera 42 degrees above the horizon looking down to see the contents with volume and depth. Exquisite, appetizing, photorealistic culinary magazine editorial photos, tactile textures, finely resolved sharp details, each traditionally plated. Warm directional amber key light from high left, warm highlights, dimensional deep rich shadows, subtle rim light. No ground, no cast shadow, transparent outside the actual object silhouette. Place one in each of the nine positions, in exactly this order:
TOP LEFT Georgian khinkali, a cluster of large white pleated boiled dumplings with knotted tops dusted with black pepper on a dark ceramic plate. TOP CENTER South Indian neer dosa, thin white lacy steamed rice pancakes folded into triangles served with white grated coconut and dark golden jaggery on a green banana leaf on a round plate. TOP RIGHT Greek Dakos barley rusks topped with ripe chopped tomatoes, crumbled white feta, olives and herbs on blue pottery.
MIDDLE LEFT Swedish kanelbullar, three spiraling cinnamon buns topped with pearl sugar on an ivory plate. MIDDLE CENTER Egyptian koshari rice and lentils mixed with small macaroni, red sauce, chickpeas and crisp fried onion on top in a dark bowl. MIDDLE RIGHT Brazilian pão de queijo, six pale golden round cheese bread puffs in small shallow woven basket.
BOTTOM LEFT Lebanese tabbouleh bright green finely chopped parsley salad studded with red diced tomatoes and a little bulgur wheat in a blue bowl. BOTTOM CENTER Australian Anzac biscuits, a stack of thin golden round rustic toasted oat and coconut cookies on a dark plate. BOTTOM RIGHT Hawaiian loco moco served over white rice with one hamburger steak, rich brown gravy, topped with bright sunny-side up fried egg on ivory plate.
```

### 4번째 묶음

`season-thailand` · `season-japan` · `season-korea` · `thailand`

```text
Use case: product-mockup.
Asset: one professional culinary photography sprite atlas PNG, true transparent background with 4 distinct isolated plates of food.
Make a high-resolution, square, evenly spaced 2 by 2 invisible grid. In EACH tile center one whole dish, on a beautiful rustic ceramic plate or in a bowl or steamer. Equal scales: each dish takes about 75% of its tile's width. Keep generously spaced transparent padding all around every dish and all around the outer frame so nothing touches, no cut-off edges, no visible grid. No utensils or hands or side items, no separate garnish pieces, absolutely no lettering, numbers, labels or design elements.
Camera 42 degrees above the horizon looking down to see the contents with volume and depth. Exquisite, appetizing, photorealistic culinary magazine editorial photos, tactile textures, finely resolved sharp details, each traditionally plated. Warm directional amber key light from high left, warm highlights, dimensional deep rich shadows, subtle rim light. No ground, no cast shadow, transparent outside the actual object silhouette. Place one in each of the four positions, in exactly this order:
TOP LEFT Thai lime grilled chicken and herb rice. A round jade ceramic plate of glistening grilled golden chicken thighs cut into strips with grill marks and two wedges of fresh green lime and herbs, alongside a generous mound of white jasmine rice scattered with freshly chopped green herbs and Thai basil.
TOP RIGHT Japanese yuzu-soy glazed chicken and rice balls. A round indigo ceramic plate with juicy bite-sized grilled chicken pieces coated in rich mahogany soy sauce lacquer, tiny yellow flecks of yuzu zest and scallion, and two clearly recognizable triangular white rice onigiri with black nori strips.
BOTTOM LEFT Korean mushroom pot rice with soy beef bulgogi. A black Korean earthenware pot full of glistening short grain steamed white rice covered on one side with brown cap shiitakes with decorative star cuts and oyster mushrooms, on the other side thin slices of glossy caramelized Korean beef bulgogi with scallions and sesame seeds.
BOTTOM RIGHT Thai tom yum soup with whole shrimp, bright orange-red broth, lime and green herbs in a dark celadon bowl.
```
