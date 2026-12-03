import { randomUUID } from "node:crypto";
import { isIP } from "node:net";

const api = "https://api.higgsfield.ai";
const model = "kling-video/v3.0/std/text-to-video";
const requestIdPattern = /^[A-Za-z0-9_-]{1,128}$/;

export class HiggsfieldError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
  }
}

function credentials(): string | undefined {
  const env = process.env;
  const combined = [env.HIGGSFIELD_API_KEY, env.HF_CREDENTIALS, env.HF_KEY, env.HF_API_KEY]
    .map(value => value?.trim()).find(value => value && /^[^:\s]+:[^:\s]+$/.test(value));
  if (combined) return combined;
  const id = (env.HF_API_KEY_ID || env.HF_API_KEY)?.trim();
  const secret = (env.HF_API_KEY_SECRET || env.HF_API_SECRET)?.trim();
  if (id && secret && !/[:\s]/.test(id + secret)) return `${id}:${secret}`;
}

export function hasHiggsfieldCredentials() {
  return Boolean(credentials());
}

const httpErrors: Record<number, string> = {
  400: "Higgsfield가 영상 요청을 받아들이지 않았습니다.",
  401: "Higgsfield API 인증 정보를 확인해 주세요.",
  403: "Higgsfield의 사용 권한과 잔액을 확인해 주세요.",
  404: "Higgsfield에서 모델이나 생성 기록을 찾지 못했습니다.",
  422: "영상 입력이나 요청 식별자를 확인해 주세요.",
  423: "Higgsfield 모델이 일시적으로 잠겨 있습니다.",
  429: "Higgsfield 대기열이 가득 찼습니다. 잠시 뒤 확인해 주세요.",
};

type Job = { request_id?: unknown; status?: unknown; video?: { url?: unknown } };

async function request(path: string, init: RequestInit, signal?: AbortSignal): Promise<Job> {
  const key = credentials();
  if (!key) throw new HiggsfieldError(503, "서버에 Higgsfield API 인증 정보를 설정해 주세요.");
  const timeout = AbortSignal.timeout(15_000);
  try {
    const res = await fetch(`${api}/${path}`, {
      ...init,
      cache: "no-store",
      redirect: "error",
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
      headers: { ...init.headers, Authorization: `Key ${key}`, Accept: "application/json" },
    });
    if (!res.ok) {
      throw new HiggsfieldError(res.status, httpErrors[res.status] ?? "Higgsfield 요청을 처리하지 못했습니다.");
    }
    const job = await res.json();
    if (!job || typeof job !== "object") throw new Error("Invalid job");
    return job;
  } catch (error) {
    if (error instanceof HiggsfieldError) throw error;
    throw new HiggsfieldError(502, "Higgsfield 응답을 확인하지 못했습니다.");
  }
}

type VideoInput = {
  prompt: string;
  aspectRatio: "16:9" | "9:16";
  duration: number;
  idempotencyKey?: string;
};

export async function submitHiggsfieldVideo(input: VideoInput, signal?: AbortSignal): Promise<string> {
  const prompt = input.prompt.trim();
  const key = input.idempotencyKey ?? randomUUID();
  if (!prompt || !["16:9", "9:16"].includes(input.aspectRatio)
    || !Number.isInteger(input.duration) || input.duration < 3 || input.duration > 15
    || !/^[!-~]{1,255}$/.test(key)) {
    throw new HiggsfieldError(400, "장면 대본, 화면 비율과 영상 길이를 확인해 주세요.");
  }
  const job = await request(model, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Idempotency-Key": key },
    body: JSON.stringify({ prompt, sound: "on", aspect_ratio: input.aspectRatio, duration: input.duration }),
  }, signal);
  if (typeof job.request_id !== "string" || !requestIdPattern.test(job.request_id)) {
    throw new HiggsfieldError(502, "Higgsfield가 생성 식별자를 반환하지 않았습니다.");
  }
  return job.request_id;
}

function mediaUrl(value: unknown): string | undefined {
  if (typeof value !== "string" || !URL.canParse(value)) return;
  const url = new URL(value);
  const host = url.hostname.toLowerCase().replace(/\.$/, "");
  // Output CDNs can change. Use only HTTPS URLs in authenticated provider responses.
  // The browser plays the file directly; the server never forwards credentials to it.
  if (url.protocol !== "https:" || url.username || url.password || url.port ||
    !host.includes(".") || isIP(host) || host.startsWith("[") ||
    /\.(localhost|local|internal)$/.test(host)) return;
  return url.href;
}

type VideoStatus =
  | { status: "queued" | "in_progress" }
  | { status: "completed"; videoUrl: string }
  | { status: "failed"; message: string };

export async function getHiggsfieldVideoStatus(id: string, signal?: AbortSignal): Promise<VideoStatus> {
  if (!requestIdPattern.test(id)) throw new HiggsfieldError(400, "영상 생성 식별자가 올바르지 않습니다.");
  const job = await request(`requests/${id}/status`, { method: "GET" }, signal);
  if (job.request_id !== undefined && job.request_id !== id) {
    throw new HiggsfieldError(502, "Higgsfield 응답의 영상 식별자가 일치하지 않습니다.");
  }
  switch (job.status) {
    case "queued":
    case "in_progress":
      return { status: job.status };
    case "completed": {
      const videoUrl = mediaUrl(job.video?.url);
      if (!videoUrl) throw new HiggsfieldError(502, "완료된 영상의 재생 주소를 확인하지 못했습니다.");
      return { status: "completed", videoUrl };
    }
    case "failed": return { status: "failed", message: "Higgsfield에서 영상 생성에 실패했습니다." };
    case "nsfw": return { status: "failed", message: "Higgsfield 콘텐츠 검토에서 요청이 거절되었습니다." };
    case "canceled": return { status: "failed", message: "Higgsfield에서 영상 생성이 취소되었습니다." };
    default: throw new HiggsfieldError(502, "Higgsfield의 생성 상태를 확인하지 못했습니다.");
  }
}
