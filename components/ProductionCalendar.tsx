"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { calendarFile, monthGrid, readPlans, stages, type Plan } from "@/lib/production-calendar";
import css from "./ProductionCalendar.module.css";

const storageKey = "manna:production:v1";
type Option = { slug: string; title: string };

function newPlan(day: string, recipe?: Option): Plan {
  return { id: "", day, title: recipe?.title ?? "", recipe: recipe?.slug ?? "", stage: "기획", done: false, note: "" };
}

export default function ProductionCalendar({ today, initialRecipe, recipes }: {
  today: string; initialRecipe?: string; recipes: Option[];
}) {
  const preset = recipes.find(item => item.slug === initialRecipe);
  const [day, setDay] = useState(today);
  const [editor, setEditor] = useState(() => newPlan(today, preset));
  const [plans, setPlans] = useState<Plan[]>([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const month = day.slice(0, 7);
  const [year, monthNumber, date] = day.split("-").map(Number);
  const monthly = plans.filter(item => item.day.startsWith(month));
  const selected = monthly.filter(plan => plan.day === day);
  const grid = monthGrid(month);

  useEffect(() => {
    function sync(event?: StorageEvent) {
      if (event && event.key && event.key !== storageKey) return;
      try {
        setPlans(readPlans(localStorage.getItem(storageKey)));
        setError("");
      } catch { setError("이 브라우저에서 일정을 읽을 수 없습니다. 저장 공간 설정을 확인해 주세요."); }
    }
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function selectDay(value: string) {
    setDay(value);
    setEditor(newPlan(value, preset));
    setMessage("");
  }

  function shiftMonth(offset: number) {
    const next = new Date(Date.UTC(year, monthNumber - 1 + offset, 1));
    if (next.getUTCFullYear() >= 1900 && next.getUTCFullYear() <= 9999) {
      selectDay(next.toISOString().slice(0, 10));
    }
  }

  function save(plan: Plan, remove = false) {
    if (!remove && !plan.title.trim()) { setError("영상 제목을 입력해 주세요."); return; }
    try {
      const current = readPlans(localStorage.getItem(storageKey));
      const rest = current.filter(item => item.id !== plan.id);
      if (plan.id && current.length === rest.length) {
        setError("다른 창에서 삭제된 일정입니다. 날짜를 다시 선택해 주세요.");
        return;
      }
      if (!remove) rest.push({ ...plan, id: plan.id || crypto.randomUUID(), title: plan.title.trim() });
      localStorage.setItem(storageKey, JSON.stringify(rest));
      setPlans(rest);
      selectDay(remove ? day : plan.day);
      setMessage(remove ? "일정을 삭제했습니다." : "이 브라우저에 저장했습니다.");
      setError("");
    } catch { setError("일정을 저장할 수 없습니다. 브라우저 저장 공간과 권한을 확인해 주세요."); }
  }

  function download() {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([calendarFile(plans)], { type: "text/calendar;charset=utf-8" }));
    link.download = "manna-calendar.ics";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1500);
  }

  return <main className={css.root}>
    <div className={css.wrap}>
      <nav><Link href="/videos">← 영상 홈</Link><Link href={preset ? "/videos/studio?recipe=" + preset.slug : "/videos/studio"}>유튜브 제작실 →</Link></nav>
      <header className={css.header}>
        <div><small>MANNA TABLE / PLANNER</small><h1>콘텐츠 제작 달력</h1></div>
        <button type="button" disabled={!plans.length} onClick={download}>전체 일정 저장 .ics ↓</button>
      </header>
      <div className={css.layout}>
        <section className={css.calendar} aria-label="월별 일정">
          <div className={css.bar}>
            <button type="button" aria-label="이전 달" onClick={() => shiftMonth(-1)}>‹</button>
            <h2>{year}년 {monthNumber}월</h2>
            <button type="button" aria-label="다음 달" onClick={() => shiftMonth(1)}>›</button>
            <button type="button" onClick={() => selectDay(today)}>오늘</button>
          </div>
          <div className={css.legend}>
            {stages.map(stage => <span data-step={stage} key={stage}>{stage} {monthly.filter(item => item.stage === stage).length}</span>)}
          </div>
          <div className={css.grid}>
            {Array.from("일월화수목금토", name => <b key={name}>{name}</b>)}
            {grid.map(value => {
              const entries = plans.filter(plan => plan.day === value);
              return <button key={value} type="button" aria-pressed={value === day} aria-current={value === today ? "date" : undefined}
                aria-label={`${value} 일정 ${entries.length}개`} data-off={!value.startsWith(month)}
                onClick={() => selectDay(value)}>
                <span>{Number(value.slice(-2))}</span>
                {entries.slice(0, 2).map(item => <i data-step={item.stage} data-done={item.done} key={item.id}>
                  {item.done ? "✓ " : ""}{item.stage}<em> · {item.title}</em>
                </i>)}
                {entries.length > 2 && <small>+{entries.length - 2}</small>}
              </button>;
            })}
          </div>
          <p className={css.hint}>한국 날짜 기준 · 일정은 이 브라우저에만 저장됩니다. 영상은 유튜브에서 직접 게시해 주세요.</p>
        </section>
        <section className={css.detail} aria-label="선택한 날의 제작 일정">
          <h2>{monthNumber}월 {date}일 <small>일정 {selected.length}개</small></h2>
          {selected.map(plan => <div key={plan.id} className={css.item}>
            <button type="button" aria-pressed={plan.done} aria-label={plan.title + " 완료 표시"}
              onClick={() => save({ ...plan, done: !plan.done })}>{plan.done ? "✓" : "○"}</button>
            <button type="button" onClick={() => { setEditor(plan); setMessage(""); }} data-done={plan.done}>
              <strong data-step={plan.stage}>{plan.stage}</strong>{plan.title}<small>수정</small>
            </button>
          </div>)}
          <form onSubmit={event => { event.preventDefault(); save(editor); }}>
            <div className={css.row}><h3>{editor.id ? "일정 수정" : "새 일정"}</h3>
              {editor.id && <button type="button" onClick={() => selectDay(day)}>+ 새 일정</button>}
            </div>
            <label>연결할 레시피
              <select value={editor.recipe} onChange={event => {
                const chosen = recipes.find(r => r.slug === event.target.value);
                const prev = recipes.find(r => r.slug === editor.recipe);
                setEditor({ ...editor, recipe: chosen?.slug ?? "", title: !editor.title || editor.title === prev?.title ? chosen?.title ?? "" : editor.title });
              }}><option value="">직접 기획한 영상</option>
                {recipes.map(r => <option key={r.slug} value={r.slug}>{r.title}</option>)}
              </select>
            </label>
            <label>영상 제목<input required maxLength={120} value={editor.title} placeholder="예) 한입으로 만나는 스웨덴"
              onChange={event => setEditor({ ...editor, title: event.target.value })}/></label>
            <label>날짜<input type="date" min="1900-01-01" max="9999-12-31" required value={editor.day}
              onChange={event => setEditor({ ...editor, day: event.target.value })}/></label>
            <fieldset><legend>제작 단계</legend>
              {stages.map(stage => <button type="button" aria-pressed={stage === editor.stage} key={stage}
                onClick={() => setEditor({ ...editor, stage })}>{stage}</button>)}
            </fieldset>
            <label>메모<textarea rows={2} maxLength={1000} placeholder="촬영할 장면이나 준비물을 적어 두세요."
              value={editor.note} onChange={event => setEditor({ ...editor, note: event.target.value })}/></label>
            <div className={css.row}>
              <button type="submit">{editor.id ? "변경 저장" : "일정 추가"}</button>
              {editor.id && <button type="button" onClick={() => { if (window.confirm("저장한 일정을 삭제할까요?")) save(editor, true); }}>삭제</button>}
            </div>
            {editor.recipe && <Link href={"/videos/studio?recipe=" + editor.recipe} target="_blank" rel="noopener">이 레시피로 영상 만들기 ↗</Link>}
            <p role="status" className={css.hint}>{error || message}</p>
          </form>
        </section>
      </div>
    </div>
  </main>;
}
