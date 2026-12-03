"use client";

import { memo, useEffect, useRef, useState } from "react";
import type { VideoFormat } from "@/lib/video-project";

type Job = { requestId: string; format: VideoFormat; preparationToken?: string; script?: string; jobId?: string };
type Setup = { ready: boolean; missing: string[] };
type Result = { script: string; videoUrl?: string; status: "queued" | "running" | "completed" | "failed" };
type Props = {
  recipes: { slug: string; title: string }[];
  initialRecipe: string;
  password: string;
  onPassword: (password: string) => void;
};

const messages = {
  queued: "제작 요청이 대기 중입니다.",
  running: "음식 영상을 만들고 있습니다.",
  completed: "영상이 완성됐습니다.",
  failed: "영상 생성에 실패했습니다.",
};
const storageKey = (slug: string) => `manna:ai-video:v1:${slug}`;

function readJob(slug: string): Job | null {
  try {
    const job = JSON.parse(localStorage.getItem(storageKey(slug)) ?? "null");
    if (typeof job?.requestId !== "string" || !["landscape", "portrait"].includes(job.format)) return null;
    if (job.jobId !== undefined && typeof job.jobId !== "string") return null;
    if (job.preparationToken !== undefined && typeof job.preparationToken !== "string") return null;
    if (job.script !== undefined && typeof job.script !== "string") return null;
    return job;
  } catch {
    return null;
  }
}

function saveJob(slug: string, job: Job | null) {
  try {
    if (job) localStorage.setItem(storageKey(slug), JSON.stringify(job));
    else localStorage.removeItem(storageKey(slug));
  } catch { /* Private browsing can disable persistence. The current job is still available in memory. */ }
}

function errorText(cause: unknown) {
  return cause instanceof Error ? cause.message : "서버에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.";
}

async function readResponse(response: Response) {
  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    throw new Error(typeof data?.error === "string" ? data.error : `서버 응답을 확인하지 못했습니다 (HTTP ${response.status}).`);
  }
  return data;
}

export default memo(function RecipeAiTools({ recipes, initialRecipe, password, onPassword }: Props) {
  const [slug, setSlug] = useState(initialRecipe);
  const [format, setFormat] = useState<VideoFormat>("portrait");
  const [setup, setSetup] = useState<Setup | null>(null);
  const [setupError, setSetupError] = useState(false);
  const [setupAttempt, setSetupAttempt] = useState(0);
  const [job, setJob] = useState<Job | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [watchPassword, setWatchPassword] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [downloading, setDownloading] = useState(false);
  const createLock = useRef(false);
  const memory = useRef(new Map<string, Job>());
  const jobId = job?.jobId;

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      if (setupAttempt === 0) {
        const restored = readJob(initialRecipe);
        setJob(restored);
        if (restored) setFormat(restored.format);
      }
      try {
        const response = await fetch("/api/video/create", { cache: "no-store", signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]) });
        const configuration = await readResponse(response);
        if (!controller.signal.aborted) setSetup(configuration);
      } catch { if (!controller.signal.aborted) setSetupError(true); }
    })();
    return () => controller.abort();
  }, [initialRecipe, setupAttempt]);

  useEffect(() => {
    if (!jobId || !watchPassword) return;
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    let attempts = 0;
    const controller = new AbortController();
    const poll = async () => {
      try {
        const response = await fetch(`/api/video/create/status?jobId=${encodeURIComponent(jobId)}`, {
          cache: "no-store", headers: { "x-studio-password": watchPassword },
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(20000)]),
        });
        const data = await readResponse(response);
        if (!active) return;
        if (!Object.hasOwn(messages, data.status)) throw new Error("알 수 없는 작업 상태입니다. 잠시 후 다시 확인해 주세요.");
        if (data.status === "completed" && (typeof data.videoUrl !== "string" || !data.videoUrl.startsWith("https://"))) {
          throw new Error("영상 주소를 아직 확인하지 못했습니다. 잠시 후 결과를 다시 확인해 주세요.");
        }
        setResult((previous) => ({ status: data.status, script: data.script || previous?.script || "", videoUrl: data.videoUrl }));
        if (data.status === "failed" || data.status === "completed") {
          setWatchPassword(null);
          if (data.status === "failed") setError(data.error || messages.failed);
        } else if (++attempts >= 120) {
          setWatchPassword(null);
        } else {
          timer = setTimeout(poll, 5000);
        }
      } catch (cause) {
        if (!active) return;
        setWatchPassword(null);
        setError(errorText(cause));
      }
    };
    void poll();
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, [jobId, watchPassword]);

  function remember(nextJob: Job | null) {
    if (nextJob) memory.current.set(slug, nextJob);
    else memory.current.delete(slug);
    saveJob(slug, nextJob);
    setJob(nextJob);
  }

  function chooseRecipe(nextSlug: string) {
    const saved = memory.current.get(nextSlug) ?? readJob(nextSlug);
    setSlug(nextSlug);
    setJob(saved);
    if (saved) setFormat(saved.format);
    setResult(null);
    setWatchPassword(null);
    setError("");
    const url = new URL(window.location.href);
    url.searchParams.set("recipe", nextSlug);
    window.history.replaceState(window.history.state, "", url);
  }

  async function createVideo() {
    if (createLock.current || !password || !setup?.ready) return;
    createLock.current = true;
    setSubmitting(true);
    setError("");
    try {
      let pending = job ?? { requestId: crypto.randomUUID(), format };
      remember(pending);
      const submit = async (current: Job) => readResponse(await fetch("/api/video/create", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-studio-password": password },
        body: JSON.stringify({ recipeSlug: slug, format: current.format, requestId: current.requestId, preparationToken: current.preparationToken }),
        signal: AbortSignal.timeout(120000),
      }));
      let data = await submit(pending);
      if (!pending.preparationToken && typeof data.preparationToken === "string" && data.preparationToken) {
        pending = { ...pending, preparationToken: data.preparationToken, script: data.script };
        remember(pending);
        data = await submit(pending);
      }
      if (typeof data.jobId !== "string" || !data.jobId) throw new Error("요청 번호를 확인하지 못했습니다. 같은 요청을 다시 확인해 주세요.");
      const script = data.script || pending.script || "";
      remember({ requestId: pending.requestId, format: pending.format, script, jobId: data.jobId });
      setResult({ script, status: "queued" });
      setWatchPassword(password);
    } catch (cause) {
      setError(errorText(cause));
    } finally {
      createLock.current = false;
      setSubmitting(false);
    }
  }

  async function downloadVideo() {
    if (!result?.videoUrl) return;
    setDownloading(true);
    setError("");
    try {
      const response = await fetch(result.videoUrl, { credentials: "omit", signal: AbortSignal.timeout(90000) });
      if (!response.ok) throw new Error();
      const url = URL.createObjectURL(await response.blob());
      const link = document.createElement("a");
      link.href = url;
      link.download = `${slug}-ai.mp4`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      setError("자동 다운로드가 어려운 환경입니다. 영상 원본을 열고 플레이어 메뉴에서 저장해 주세요.");
    } finally {
      setDownloading(false);
    }
  }

  const terminal = result?.status === "completed" || result?.status === "failed";
  function clearJob() {
    if (!terminal && !window.confirm("이 기기에서 작업 기록을 지울까요? 서버에 접수된 영상은 계속 생성될 수 있습니다.")) return;
    remember(null); setResult(null); setError("");
  }

  return (
    <section id="ai-tools" className="studio-produce studio-ai" aria-labelledby="clip-heading">
      <h2 id="clip-heading">레시피로 AI 영상 만들기</h2>
      <p className="studio-help">레시피를 고르면 OpenAI가 한국어 대본을 쓰고 Higgsfield가 8초 음식 영상을 만듭니다. 생성 시 연결한 계정에 이용료가 발생할 수 있습니다.</p>
      <div className="studio-ai-fields">
        <div><label htmlFor="clip-recipe">음식</label>
          <select id="clip-recipe" disabled={submitting || downloading || !setup && !setupError} value={slug} onChange={(event) => chooseRecipe(event.target.value)}>
            {recipes.map((recipe) => <option key={recipe.slug} value={recipe.slug}>{recipe.title}</option>)}
          </select>
        </div>
        <div><label htmlFor="clip-format">화면 비율</label>
          <select id="clip-format" value={format} disabled={!!job || submitting} onChange={(event) => setFormat(event.target.value as VideoFormat)}>
            <option value="portrait">세로 9:16 · 쇼츠</option><option value="landscape">가로 16:9</option>
          </select>
        </div>
      </div>
      {setupError ? <p role="alert" className="studio-error">연결 상태를 확인하지 못했습니다. <button type="button" onClick={() => { setSetupError(false); setSetupAttempt((n) => n + 1); }}>다시 확인</button></p>
        : !setup ? <p className="studio-help" role="status">연결 확인 중…</p>
        : !setup.ready && <div className="studio-connection-note">
          <strong>운영자 설정이 필요합니다.</strong>
          <p>프로젝트의 Production 환경에 {setup.missing.join(", ")} 값을 저장하고 다시 배포해 주세요.</p>
          <a href="https://vercel.com/sangsin-lee/manna-project/settings/environment-variables" target="_blank" rel="noopener noreferrer">Vercel 환경 변수 설정 열기 ↗</a>
        </div>}
      {(setup?.ready || job?.jobId) && <>
        <label htmlFor="clip-password">제작실 비밀번호</label>
        <input type="password" id="clip-password" autoComplete="off" maxLength={256} value={password} onChange={(event) => onPassword(event.target.value)} />
      </>}
      <div className="studio-export-actions">
        {!job?.jobId && <button type="button" className="studio-primary" disabled={!setup?.ready || !password || submitting} onClick={createVideo}>
          {submitting ? "대본 준비 및 영상 요청 중…" : job ? "같은 제작 요청 이어가기" : "대본과 8초 영상 생성"}
        </button>}
        {watchPassword && <button type="button" className="studio-outline" onClick={() => setWatchPassword(null)}>상태 확인 일시 정지</button>}
        {job?.jobId && !watchPassword && <button type="button" className="studio-outline" disabled={!password} onClick={() => { setError(""); setWatchPassword(password); }}>기존 영상 결과 확인</button>}
        {job && !watchPassword && !submitting && <button type="button" className="studio-text-button" onClick={clearJob}>{terminal ? "새 영상 준비" : "이 기기의 작업 기록 지우기"}</button>}
      </div>
      <p className="studio-status" role="status">{watchPassword && result ? messages[result.status] : result?.status === "completed" ? messages.completed : job?.jobId ? "저장된 작업의 진행 상태와 결과를 다시 확인할 수 있습니다." : ""}</p>
      {job && <p className="studio-help">{job.jobId ? "작업 번호로 결과를 다시 확인할 수 있는 기간은 7일입니다. 완성한 영상은 파일로 저장해 주세요." : job.preparationToken ? "준비된 대본으로 1시간 안에 영상 요청을 이어갈 수 있습니다." : ""}</p>}
      {error && <p className="studio-error" role="alert">{error}</p>}
      {(result?.script || job?.script) && <details className="studio-ai-script" open><summary>한국어 대본</summary><p>{result?.script || job?.script}</p></details>}
      {result?.videoUrl && <div className="studio-result">
        <video controls playsInline preload="metadata" src={result.videoUrl} aria-label="AI 음식 영상" />
        <div className="studio-export-actions">
          <button type="button" className="studio-primary" disabled={downloading} onClick={downloadVideo}>{downloading ? "저장 준비 중…" : "영상 내려받기"}</button>
          <a href={result.videoUrl} target="_blank" rel="noopener noreferrer" className="studio-outline">영상 원본 열기 ↗</a>
        </div>
      </div>}
    </section>
  );
});
