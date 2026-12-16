"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import CountryScene from "@/components/CountryScene";
import { businesses, founder, roadmap, seasons, type Business, type BusinessId } from "@/lib/vision-content";
import Icon from "./VisionIcon";
import "./vision.css";

const Scene = dynamic(() => import("./VisionScene"), { ssr: false, loading: () => <div className="v-scene-loading"><Icon name="orbit" size={36} /><span>작은 세계를 펼치는 중</span></div> });
const names: Record<BusinessId, string> = { market: "브랜드 & 상점", table: "식당", atelier: "카페 & 바", stay: "스테이", world: "문화 테마파크" };
const smallNames: Record<BusinessId, string> = { market: "MARKET", table: "TABLE", atelier: "ATELIER", stay: "STAY", world: "WORLD" };

function Logo({ light = false }: { light?: boolean }) {
  return <span className={`v-brand ${light ? "v-brand-light" : ""}`}><svg width="39" height="39" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M7 27V18a7 7 0 0 1 14 0v9M21 27V18a6 6 0 0 1 12 0v9" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" /><path d="M6 33h28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="20" cy="6" r="2.5" fill="currentColor" /></svg><span>manna<span className="v-brand-sub">PROJECT</span></span></span>;
}

function BusinessDialog({ business, onClose }: { business: Business | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!business) return;
    const el = dialog.current;
    el?.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { el?.close(); document.body.style.overflow = before; };
  }, [business]);
  return <dialog ref={dialog} className="v-dialog" onCancel={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} aria-labelledby="business-dialog-title">
    {business && <div className="v-dialog-inner" style={{ "--accent": business.color } as CSSProperties}>
      <button type="button" className="v-icon-button v-dialog-close" onClick={onClose} aria-label="사업 상세 닫기" autoFocus><Icon name="close" /></button>
      <div className="v-detail-symbol"><Icon name={business.id} size={38} /></div>
      <p className="v-eyebrow">{business.number} / {business.englishTitle}</p>
      <h2 id="business-dialog-title">{business.title}</h2>
      <span className="v-status">{business.statusLabel}</span>
      <p className="v-dialog-description">{business.description}</p>
      <div className="v-dialog-features">{business.features.map((feature) => <div key={feature.title}><Icon name="check" size={18} /><div><h3>{feature.title}</h3><p>{feature.description}</p></div></div>)}</div>
      <dl className="v-dialog-differences"><div><dt>이 사업의 장점</dt><dd>{business.advantage}</dd></div><div><dt>만나만의 차이</dt><dd>{business.difference}</dd></div><div><dt>다른 꿈과의 연결</dt><dd>{business.connection}</dd></div></dl>
      <div className="v-next-step"><span>NEXT SMALL STEP</span><p>{business.nextStep}</p></div>
      <a className="v-button v-button-dark" href="#together" onClick={onClose}>이 꿈에 함께하기 <Icon name="arrow" size={18} /></a>
    </div>}
  </dialog>;
}

function SeasonSection() {
  const [seasonIndex, setSeasonIndex] = useState(0);
  const season = seasons[seasonIndex];

  function moveTab(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = seasons.length;
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % count; break;
      case "ArrowLeft": next = (index + count - 1) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    setSeasonIndex(next);
    document.getElementById(`season-tab-${seasons[next].id}`)?.focus();
  }

  return (
    <section className="v-season-section" id="season" aria-labelledby="season-heading">
      <div className="v-section v-season-layout">
        <div className="v-season-heading">
          <div>
            <p className="v-eyebrow">02 — A TASTE OF THE EXPERIENCE</p>
            <h2 id="season-heading">계절이 바뀌면,<br />식탁 위의 나라도 바뀝니다.</h2>
          </div>
          <div className="v-season-tabs" role="tablist" aria-label="시즌 테마 선택">
            {seasons.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`season-tab-${item.id}`}
                aria-selected={seasonIndex === index}
                aria-controls="season-panel"
                tabIndex={seasonIndex === index ? 0 : -1}
                onClick={() => setSeasonIndex(index)}
                onKeyDown={(event) => moveTab(event, index)}
              >
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                {item.country}
              </button>
            ))}
          </div>
        </div>
        <div
          className="v-season-display"
          id="season-panel"
          role="tabpanel"
          aria-labelledby={`season-tab-${season.id}`}
          style={{ "--season-color": season.color } as CSSProperties}
        >
          <Link className="v-season-scene" href={`/countries?country=${season.id}`} aria-label={`${season.country}의 식탁 둘러보기`}>
            <CountryScene key={season.id} slug={season.id} english={season.englishCountry} variant="season" />
            <span className="v-season-jump">
              {season.country}의 식탁 둘러보기 <Icon name="arrow" size={18} />
            </span>
          </Link>
          <div className="v-season-menu" key={season.id}>
            <div>
              <p className="v-eyebrow">SEASONAL MENU / 0{seasonIndex + 1}</p>
              <h3>{season.theme}</h3>
              <p className="v-season-subtitle" lang="en">{season.subtitle}</p>
            </div>
            <dl>
              <div><dt><Icon name="table" size={16} />한 끼</dt><dd>{season.menu}</dd></div>
              <div><dt><Icon name="atelier" size={16} />한 잔</dt><dd>{season.drink}</dd></div>
              <div><dt><Icon name="market" size={16} />소품</dt><dd>{season.object}</dd></div>
              <div><dt><Icon name="leaf" size={16} />향</dt><dd>{season.scent}</dd></div>
            </dl>
            <ul className="v-season-flavors" aria-label="맛의 분포 예시">
              {season.flavors.map(({ label, value }) => (
                <li key={label}>
                  {label}<span className="sr-only"> 5점 만점에 {value}점</span>
                  <span aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((level) => <i key={level} className={level <= value ? "is-filled" : ""} />)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="v-season-note">메뉴와 맛의 분포는 창작 예시입니다. 향은 식사와 별도로 시향 카드로 즐겨요.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function VisionExperience({ youtubeUrl, contactEmail }: { youtubeUrl: string; contactEmail: string }) {
  const [selected, setSelected] = useState<BusinessId>("table");
  const [dialogId, setDialogId] = useState<BusinessId | null>(null);
  const [view, setView] = useState<"world" | "overview">("world");
  const [autoRotate, setAutoRotate] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const selectedBusiness = businesses.find((business) => business.id === selected)!;
  useEffect(() => () => { if (copyTimeout.current) clearTimeout(copyTimeout.current); }, []);

  function explore() {
    setView("world");
    document.getElementById("vision-map")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "center" });
    document.getElementById("business-table")?.focus({ preventScroll: true });
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      if (copyTimeout.current) clearTimeout(copyTimeout.current);
      copyTimeout.current = setTimeout(() => setCopied(false), 3000);
    } catch { window.location.href = `mailto:${contactEmail}`; }
  }

  return <div className="v-site">
    <header className="v-header">
      <a href="#home" aria-label="만나 프로젝트 홈"><Logo /></a>
      <nav className={menuOpen ? "v-nav v-nav-open" : "v-nav"} aria-label="만나 프로젝트 메뉴">
        {[ ["#vision-map", "만나의 세계"], ["#business", "다섯 가지 꿈"], ["#season", "나라별 식탁"], ["#journey", "꿈을 향한 여정"], ["#founder", "만드는 사람"] ].map(([href, title], i) => <a key={href} href={href} className={i === 0 ? "v-nav-active" : ""} onClick={() => setMenuOpen(false)}>{title}</a>)}
      </nav>
      <a href="#together" className="v-header-cta">함께 꿈꾸기 <Icon name="diagonal" size={16} /></a>
      <button type="button" className="v-mobile-menu v-icon-button" aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? "close" : "menu"} /></button>
    </header>

    <main id="home">
      <section className="v-hero" aria-labelledby="vision-heading">
        <div className="v-hero-copy">
          <p className="v-eyebrow"><span className="v-tiny-star">✳</span> A LITTLE TABLE. A BIGGER WORLD.</p>
          <h1 id="vision-heading">한 끼의 이야기로,<br />하나의 <span className="v-orange-word">세계를<svg viewBox="0 0 200 15" aria-hidden="true"><path d="M3 10Q90-1 197 8M30 14Q120 4 175 12" /></svg></span>.</h1>
          <p className="v-hero-description">맛있는 이야기에서 시작해<br />사람과 문화가 만나는 하나의 마을까지.<br />지금, 만나의 꿈이 자라고 있습니다.</p>
          <div className="v-hero-actions"><button type="button" className="v-button v-button-orange" onClick={explore}>나의 세계 둘러보기 <Icon name="arrow" size={18} /></button><a href="#founder" className="v-text-link">이 꿈을 꾸는 사람 <Icon name="diagonal" size={15} /></a></div>
          <div className="v-now"><span className="v-live-dot" /><span>지금은, <strong>만나의 식탁</strong>에서 시작하는 중</span><Link href="/videos" aria-label="만나의 식탁 영상 보기"><Icon name="diagonal" size={16} /></Link></div>
          <div className="v-hero-note"><span>SCROLL TO DISCOVER</span><span className="v-scroll-line" /></div>
        </div>

        <div className="v-map" id="vision-map" aria-label="만나의 3D 비전 지도">
          <div className="v-map-top"><span className="v-map-caption"><span className="v-live-dot" /> THE MANNA UNIVERSE</span><div className="v-view-toggle" aria-label="지도 보기 방식"><button type="button" aria-pressed={view === "world"} onClick={() => setView("world")}><Icon name="orbit" size={16} />3D 월드</button><button type="button" aria-pressed={view === "overview"} onClick={() => setView("overview")}><Icon name="grid" size={15} />한눈에 보기</button></div></div>
          <span className="v-map-orbit v-map-orbit-one" aria-hidden="true" /><span className="v-map-orbit v-map-orbit-two" aria-hidden="true" />
          {view === "world" ? <>
            <div className="v-canvas"><Scene activeId={selected} onSelect={(id) => { setSelected(id); setAutoRotate(false); setDialogId(id); }} autoRotate={autoRotate} resetKey={resetKey} zoom={zoom} /></div>
            <div className="v-map-label v-map-label-top"><span>05</span> 만나의 마을<small>THE BIGGEST DREAM</small></div>
            <div className="v-map-label v-map-label-side"><span className="v-label-dot" /> 다섯 가지 꿈이 연결되는 곳</div>
            <div className="v-map-bottom"><span className="v-drag-hint"><Icon name="orbit" size={16} /> 드래그로 회전 · 건물을 눌러 탐험</span><div className="v-scene-controls"><button type="button" className="v-icon-button" aria-label="3D 지도 축소" disabled={zoom <= 0.8} onClick={() => setZoom((value) => Math.max(0.8, value - 0.15))}><Icon name="minus" size={16} /></button><button type="button" className="v-icon-button" aria-label="3D 지도 확대" disabled={zoom >= 1.6} onClick={() => setZoom((value) => Math.min(1.6, value + 0.15))}><Icon name="plus" size={16} /></button><span /><button type="button" className="v-icon-button" aria-label={autoRotate ? "자동 회전 정지" : "자동 회전 시작"} aria-pressed={autoRotate} onClick={() => setAutoRotate(!autoRotate)}><Icon name={autoRotate ? "pause" : "play"} size={15} /></button><button type="button" className="v-icon-button" aria-label="3D 지도 시점 초기화" onClick={() => { setZoom(1); setResetKey((value) => value + 1); setAutoRotate(false); }}><Icon name="reset" size={16} /></button></div></div>
          </> : <div className="v-overview">{businesses.map((business) => <button type="button" key={business.id} style={{ "--accent": business.color } as CSSProperties} onClick={() => { setSelected(business.id); setDialogId(business.id); }}><span className="v-overview-icon"><Icon name={business.id} size={28} /></span><span><small>{business.number} / {business.englishTitle}</small><strong>{names[business.id]}</strong><span>{business.subtitle}</span></span><Icon name="diagonal" size={18} /></button>)}</div>}
        </div>
      </section>

      <section className="v-dock" aria-label="다섯 사업 탐색">
        {businesses.map((business) => <button type="button" key={business.id} id={`business-${business.id}`} className={selected === business.id ? "v-dock-item v-dock-active" : "v-dock-item"} aria-pressed={selected === business.id} style={{ "--accent": business.color } as CSSProperties} onClick={() => { setSelected(business.id); setDialogId(business.id); }}><span className="v-dock-number">{business.number}</span><span className="v-dock-symbol"><Icon name={business.id} size={25} /></span><span className="v-dock-text"><small>MANNA {smallNames[business.id]}</small><strong>{names[business.id]}</strong></span><Icon name="diagonal" size={16} /></button>)}
      </section>
      <div className="v-map-footnote"><span>하나의 브랜드, 다섯 가지 가능성.</span><span>이 지도는 꿈꾸는 미래를 표현한 3D 콘셉트입니다.</span></div>

      <section className="v-intro-section v-section" id="business" aria-labelledby="business-heading">
        <div className="v-section-heading"><div><p className="v-eyebrow">01 — THE CONNECTED DREAM</p><h2 id="business-heading">서로 다른 꿈이 아닌,<br />하나로 이어지는 세계.</h2></div><p>영상에서 만난 음식이 우리 집 식탁으로,<br />좋아하던 취향이 머무는 공간으로.<br />모든 시작과 끝에는 ‘만남’이 있습니다.</p></div>
        <div className="v-business-tabs" role="tablist" aria-label="사업별 특징">{businesses.map((business) => <button type="button" key={business.id} role="tab" id={`tab-${business.id}`} aria-selected={selected === business.id} aria-controls="business-panel" tabIndex={selected === business.id ? 0 : -1} onClick={() => setSelected(business.id)} onKeyDown={(event) => { const idx = businesses.findIndex((item) => item.id === selected); const next = event.key === "ArrowRight" ? (idx + 1) % 5 : event.key === "ArrowLeft" ? (idx + 4) % 5 : event.key === "Home" ? 0 : event.key === "End" ? 4 : -1; if (next >= 0) { event.preventDefault(); setSelected(businesses[next].id); document.getElementById(`tab-${businesses[next].id}`)?.focus(); } }}><Icon name={business.id} size={19} />{names[business.id]}</button>)}</div>
        <div className="v-business-panel" id="business-panel" role="tabpanel" aria-labelledby={`tab-${selected}`} style={{ "--accent": selectedBusiness.color } as CSSProperties}>
          <div className="v-business-summary"><div className="v-business-kicker"><span>{selectedBusiness.number}</span><p>{selectedBusiness.englishTitle}</p></div><h3>{selectedBusiness.title}</h3><p>{selectedBusiness.description}</p><span className="v-status">{selectedBusiness.statusLabel}</span><div className="v-tags">{selectedBusiness.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button type="button" className="v-text-link" onClick={() => setDialogId(selected)}>사업 구상 자세히 보기 <Icon name="arrow" size={17} /></button></div>
          <div className="v-business-features">{selectedBusiness.features.map((feature, index) => <div key={feature.title}><span>0{index + 1}</span><div><h4>{feature.title}</h4><p>{feature.description}</p></div></div>)}</div>
          <div className="v-difference"><Icon name="leaf" size={22} /><div><span>WHY MANNA?</span><p>{selectedBusiness.difference}</p></div></div>
        </div>
      </section>

      <SeasonSection />

      <section className="v-section v-journey-section" id="journey" aria-labelledby="journey-heading"><div className="v-section-heading"><div><p className="v-eyebrow">03 — SMALL STEPS, BIG DREAMS</p><h2 id="journey-heading">큰 꿈은,<br />작은 한 걸음에서 시작되니까.</h2></div><p>모든 것을 한 번에 만들 수는 없지만,<br />오늘의 이야기가 내일의 공간이 되도록.<br />작게 시도하고, 배우고, 이어갑니다.</p></div><div className="v-roadmap">{roadmap.map((phase, index) => <article key={phase.label} className={phase.status === "now" ? "v-phase v-phase-now" : "v-phase"}><div className="v-phase-track"><span>{String(index + 1).padStart(2, "0")}</span>{phase.status === "now" && <small>WE ARE HERE</small>}</div><p className="v-phase-label">{phase.label.split(" · ")[1]}</p><h3>{phase.title}</h3><p>{phase.description}</p><span className="v-phase-milestone">{phase.milestone}</span></article>)}</div><div className="v-journey-note"><span className="v-live-dot" />일정이 정해진 확장 계획이 아닌, 한 단계씩 검증하며 나아갈 방향입니다.</div></section>

      <section className="v-founder-section" id="founder"><div className="v-section v-founder-layout"><div className="v-founder-art"><span className="v-founder-label">THE PERSON BEHIND THE DREAM</span><div className="v-founder-emblem"><svg viewBox="0 0 240 240" fill="none" aria-hidden="true"><circle cx="120" cy="120" r="104" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 5" /><ellipse cx="120" cy="144" rx="70" ry="24" stroke="currentColor" strokeWidth="2" /><path d="M65 153v35m110-35v35M93 100c-9-9 9-15 0-24m27 24c-9-9 9-15 0-24m27 24c-9-9 9-15 0-24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><ellipse cx="120" cy="139" rx="34" ry="12" stroke="currentColor" strokeWidth="2" /><path d="M91 136c4-31 54-31 58 0" stroke="currentColor" strokeWidth="2" /><circle cx="120" cy="110" r="3" fill="currentColor" /><path d="m37 62 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Zm156 31 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill="currentColor" /></svg><span>좋은 만남은<br />한 끼에서 시작된다.</span></div><p>Food brings us together.</p></div><div className="v-founder-copy"><p className="v-eyebrow">04 — HELLO, I’M SANGSIN</p><h2>저는, 음식으로 세상을 잇는<br />꿈을 꾸는 청년입니다.</h2><p>{founder.intro}</p><p>{founder.belief}</p><div className="v-founder-sign"><span>이상신</span><div>만나 프로젝트를 만들어 가는 사람<small>FOUNDER & STORYTELLER</small></div></div><div className="v-founder-now"><span>지금 하고 있는 일</span>{founder.now.map((item) => <p key={item}><Icon name="check" size={14} />{item}</p>)}</div></div></div></section>

      <section className="v-together v-section" id="together"><p className="v-eyebrow">THE NEXT CHAPTER, TOGETHER.</p><h2>이 꿈의 다음 장면에,<br />당신을 초대합니다<span>.</span></h2><p>이야기를 즐기는 구독자로, 취향을 나누는 친구로,<br />새로운 경험을 함께 만드는 파트너로 만나고 싶습니다.</p><div className="v-together-actions"><a className="v-button v-button-orange" href={`mailto:${contactEmail}?subject=${encodeURIComponent("[만나 프로젝트] 함께 만들고 싶은 이야기")}`}>함께할 이야기 보내기 <Icon name="diagonal" size={18} /></a><a className="v-button v-button-outline" href="https://www.instagram.com/manna._.table/" target="_blank" rel="noreferrer">Instagram <Icon name="diagonal" size={17} /></a><a className="v-text-link" href={youtubeUrl || "/videos"} target={youtubeUrl ? "_blank" : undefined} rel={youtubeUrl ? "noreferrer" : undefined}>만나의 식탁 영상 <Icon name="play" size={14} /></a></div><button type="button" className="v-copy-email" onClick={copyEmail}>{contactEmail}<span aria-live="polite">{copied ? "복사했어요 ✓" : "주소 복사"}</span></button></section>
    </main>

    <footer className="v-footer"><div className="v-footer-top"><a href="#home" aria-label="맨 위로"><Logo /></a><p>한 끼로 시작하는, 더 넓은 세계.</p><Link href="/table">만나의 식탁 아카이브 <Icon name="diagonal" size={14} /></Link></div><div className="v-footer-bottom"><span>© {new Date().getFullYear()} MANNA PROJECT. ALL DREAMS START SMALL.</span><span>콘텐츠 운영 중 · 상품과 공간, 숙박, 테마파크는 사업 구상 단계입니다.</span></div></footer>
    <BusinessDialog business={businesses.find((business) => business.id === dialogId) || null} onClose={() => setDialogId(null)} />
  </div>;
}
