# 나라별 식탁의 거리 배경

## 화면 크기별 이미지

`components/CountryScene.tsx`는 각 나라를 떠올리며 내장 이미지 생성 도구로 연출한 가상의 골목을 보여 준다. 각 장면은 나라별로 따로 제작했다. 파일명은 `lib/atlas.ts`의 `<slug>.webp`와 일치한다.

| 위치 | 해상도 | 용도 |
| --- | --- | --- |
| `public/atlas/streets/hd/` | 1672×941 | 가로 전체 화면과 고밀도 카드 |
| `public/atlas/streets/portrait/` | 941×1672 | 가로세로비 3:4 이하의 전체 화면 및 64rem 이상에서 두 열로 나뉘는 나라 상세 표지 |
| `public/atlas/streets/compact/` | 1080×608 | 작은 카드 |

브라우저는 `picture`에서 화면 비율과 픽셀 밀도에 맞춰 배경 한 장을 고른다. 가로 원본 PNG에서 Sharp로 `hd`와 `compact`를 각각 출력했다. 세로 버전은 가로 버전을 참고해 골목 양쪽과 하늘, 바닥이 함께 보이도록 별도로 연출했다. 세로와 가로 사이에 건물이나 장식의 세부 차이가 있을 수 있다. WebP 품질은 가로 원본 92, 세로와 카드 87이며 모두 `smartSubsample`을 켰다. [음식 이미지 제작 방식](./atlas-dishes.md)도 함께 기록했다.

### 가로 이미지 지시문

아래 `LOCATION.` 자리에 이 문서의 초기 버전에서 해당 나라의 위치 표기를 뺀 영문 설명을 넣었다. 스웨덴은 초기 스웨덴 골목 이미지를 참조하고 두 번째 문단을 덧붙였다.

```text
Create a single very high definition, ultra crisp cinematic architectural photograph, native widescreen 16:9 landscape 3840x2160 if supported, full frame, single scene, no borders. LOCATION. An intimate, inviting restaurant alley at early night, just after rain, in one point perspective. The camera is at standing height right in the middle of the straight street looking toward the exact center. Luminous warm storefronts and lanterns fill both sides, leading to a deeply layered distance at the center. Beautifully lit inviting small cafe details, glowing amber interiors against a deep sapphire blue evening sky, dark teal shadows and touches of crimson. Warm light glints off wet paving stones. High-end, immersive, romantic, almost magical travel cinema with believable local character. Tactile materials, straight accurate fine lines and architectural edges, varied individual details in masonry, windows, cobbles and metalwork. Deep focus and high optical clarity across the whole frame from corner to corner, f/11 tripod, natural clean shadows, highlights controlled. No noise, painterly blur, artificial glow, haze, motion blur, bokeh, typography, signage, writing, watermarks, people, vehicles, plates or foreground food. No montage or grid.

Use the reference as a strict composition and palette guide, preserving the winter snow, tower, restaurant awnings and cafe tables. Re-render at maximum resolution with abundant real fine detail, extend horizontally for 16:9.
```

### 세로 이미지 지시문

각 나라의 가로 이미지를 참조하고 `LOCATION.`은 같은 방식으로 채웠다.

```text
Recompose this same nighttime restaurant street as ONE exceptionally sharp, detailed, immersive VERTICAL PHONE WALLPAPER. 9:16 portrait, native 1080x1920 if supported, full bleed. Preserve the original atmosphere, architecture, palette, lighting, materials and local details. LOCATION. Pull the camera back enough for both sides of the street to be visible, extend the sky at top and paving at bottom, retaining the street's iconic cafe lights on both edges even in a tall phone crop. Perfectly centered one-point perspective at eye level, street recedes to the exact center. Beautifully crisp highly detailed high-end cinematic travel photography in deep focus, wet paving in perspective reflecting warm lights. No blur, no dark overlay, vignetting, no people, vehicles, typography, letters, text, numbers, signage, watermarks, food or graphics. No phone frame, borders or multi-panels.
```

## 초기 버전

`public/atlas/streets/<slug>.webp`의 26개 배경은 각 여행지를 떠올리며 내장 이미지 생성 도구로 제작한 가상의 밤거리다. 실제 장소를 촬영한 자료가 아니다. 원본 1536×1024를 네 칸으로 나누고 경계에서 좌우 각 9px, 상하 각 10px을 덜어낸 뒤 Sharp로 WebP(품질 86)로 내보냈다. 마지막 시트에서는 위쪽 두 장만 사용한다. 요리 지시문은 [별도 파일](./atlas-dishes.md)에 있다.

## 공통 지시문

Create ONE 3:2 LANDSCAPE background sprite atlas for an immersive food travel website. Exactly FOUR different continuous full-bleed rectangular cinematic environment paintings in a strict 2 x 2 grid of equal size with hard cuts, NO gutters, borders, labels or margins. Each of the four scenes uses the same locked single point perspective, an eye-level camera right in the middle of a cobblestone street looking straight ahead toward the center of the panel. The storefront facades line both outer edges and recede precisely towards that center. Deeply layered, luscious and almost photorealistic 3D animation film environments. Early NIGHT after rain. Glowing jewel-toned golden amber light emanating from cozy dining windows and street lights contrasts a midnight ink blue sky, rippling warm orange reflections on wet paving stones, visible architectural details, hanging decorations, perspective lines leading into the distance, romantic captivating night ambience, soft bloom, deep teal shadows, warm crimson accents. The street is completely empty, NO people, no vehicles, NO words, absolutely NO readable signage, no typography, no logos or watermarks. No plates or food in foreground. Do not add a frame. Four panels:

## japan · italy · korea · france

Top left: Kyoto Japan izakaya alley with a canopy of glowing rich scarlet lanterns at various distances, wooden lattice restaurants, navy noren, power lines, little moon above far roofs.

Top right: Italy Bologna. Venetian red terra cotta buildings, long porticos of warmly lit arches on both sides, outdoor trattoria tables with checkered cloth, beautiful strung lights.

Bottom left: Old Seoul Korea hanok neighborhood, swooping tiled roofs, golden lit paper screen doors, pretty warm lanterns, autumn tree and lit N Seoul tower in the distance.

Bottom right: Romantic French bistro street with a pavement cafe on each side, red awnings, bentwood chairs, cast iron amber streetlamps, cream tall shuttered French facades and mansard slate roofs.

## china · hong-kong · macau · vietnam

Top left: Old Shanghai Nanxiang China teahouse lane at night, rows of crimson round lanterns, white walls, ornate Chinese tiled roofs, distant temple.

Top right: A narrow high-rise Hong Kong restaurant lane, rain, vibrant neon pink, ruby and teal light, dense hanging blank lightbox signs and wires, side food stands, red stools.

Bottom left: Macau old town evening cafe lane, Portuguese turquoise doors and yellow and pink stucco, black and white wave stone pavement, a Chinese red lantern on each side.

Bottom right: Vietnam night market street, gold low shuttered shophouses, canopy of enchanting colorful silk lanterns in many shapes, little wooden dining tables and baskets.

## thailand · indonesia · india · usa

Top left: A bustling looking but empty Bangkok Thai street market lined with food stalls, red umbrellas, incandescent lights, temple spire in the distance.

Top right: Jakarta, greenery in abundance, warm Indonesian street restaurants, Batavia shophouses and many little bamboo-woven overhead lights.

Bottom left: Karnataka India old coastal market, colorfully painted verandahs, strings of marigolds, brass lamps, small spice shops, distant palm trees.

Bottom right: Hilo Hawaii ocean town, nostalgic American painted wooden restaurants, bright pastel turquoise and pink neon, glowing cafe lights, palms on the street, distant ocean.

## germany · switzerland · sweden · georgia

Top left: Swabian German old town, ornate half-timbered houses with sharply pitched roofs and gold bakery windows.

Top right: Swiss Alpine village with dark wood chalets, bright windows, snow-covered firs, moonlit snowy mountains in distance.

Bottom left: Stockholm Sweden Gamla Stan, slender, tall mustard ochre and terracotta houses, little candlelit cafes, decorative brass wall lamps, winter light.

Bottom right: Old Tbilisi Georgia, colorful carved wooden balconies on old brick restaurants, fairy lights and grapevines, warm lit hillside in distance.

## greece · turkiye · morocco · egypt

Top left: Greek island taverna street, white stucco and cobalt blue windows, bougainvillea, outdoor chairs, festoon lights, distant sea.

Top right: Kayseri old Turkish food district with cut stone buildings, Ottoman struts, warmly lit shops with Turkish mosaic lamps, minaret in the far distance.

Bottom left: Moroccan medina at night, warm spice market lined with ornate glowing Moroccan perforated brass lanterns, red plaster buildings, green arched doors, vivid carpets.

Bottom right: Cairo Egyptian bazaar lane at night old stone walls, carved mashrabiyas, coffee stands, richly illuminated medieval minarets in the distance.

## spain · mexico · peru · brazil

Top left: Valencia Spain lane with orange trees, wrought iron balconies, narrow ochre buildings, glowing small tapas bar canopies.

Top right: Oaxaca Mexico market, colorful cut paper flags strung overhead, deep terracotta and cobalt Mexican stucco buildings, golden marigolds, iron lanterns.

Bottom left: Lima Peru colonial street elegant yellow ochre white stucco archways and distinctive dark brown boxed balconies, gaslight, outdoor restaurant.

Bottom right: Minas Gerais Brazil hilly street, colorful colonial buildings with green shutters, hanging lightbulbs, palms, brightly lit twin church towers in distance.

## lebanon · australia

Top left: Beirut Lebanon warmly illuminated restaurants, historic triple-arched Levantine windows, hanging bougainvillea and trees, brass lights.

Top right: Australia Canberra modern cafe lane with wide glass storefronts, eucalyptus trees, red brick and timber, dinner tables, overhead string lights.

Bottom left: A close up on a cozy dining room glowing with copper and candle light, dark wood.

Bottom right: candlelit mid century cooking class venue with the camera pointed at a long wood kitchen counter, beautiful copper pots and pans hanging from above, firelight.
