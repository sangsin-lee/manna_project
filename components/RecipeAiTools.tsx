"use client";

import { memo, useMemo, useRef, useState } from "react";
import type { PresentationFrame } from "@/lib/presentation";
import { scriptFor, type DraftScene, type VideoFormat } from "@/lib/video-project";

type Props = {
  title: string;
  frames: PresentationFrame[];
  drafts: DraftScene[];
  format: VideoFormat;
  showCaptions: boolean;
  initialTool?: keyof typeof services;
};

const services = {
  chatgpt: { name: "ChatGPT", url: "https://chatgpt.com/" },
  higgsfield: { name: "Higgsfield", url: "https://higgsfield.ai/ai/video" },
} as const;

function shotsFor(frames: PresentationFrame[]) {
  const steps = new Map<string, string[]>();
  for (const frame of frames) {
    if (frame.kind !== "step" || !frame.body) continue;
    const parts = steps.get(frame.title) ?? [];
    parts.push(frame.body);
    steps.set(frame.title, parts);
  }
  return [
    { title: "완성 접시", text: "완성한 음식을 접시에 담아 재료의 색과 질감이 보이는 클로즈업으로 마무리한다." },
    ...Array.from(steps, ([title, parts]) => ({ title, text: parts.join(" ") })),
  ];
}

export default memo(function RecipeAiTools({ title, frames, drafts, format, showCaptions, initialTool }: Props) {
  const [open, setOpen] = useState(Boolean(initialTool));
  const [provider, setProvider] = useState<keyof typeof services>(initialTool ?? "chatgpt");
  const [shotIndex, setShotIndex] = useState(0);
  const [feedback, setFeedback] = useState<{ prompt: string; text: string } | null>(null);
  const promptField = useRef<HTMLTextAreaElement>(null);
  const shots = useMemo(() => shotsFor(frames), [frames]);
  const service = services[provider];
  const ratio = format === "portrait" ? "세로 9:16" : "가로 16:9";
  const prompt = useMemo(() => {
    if (!open) return "";
    const ingredients = frames.filter((frame) => frame.kind === "ingredients")
      .flatMap((frame) => frame.items ?? (frame.body ? [frame.body] : [])).join("\n");
    if (provider === "higgsfield") {
      const shot = shots[shotIndex];
      return [
        `${title} 요리 영상 · ${ratio} · 한 장면`,
        `화면에 담을 장면: ${shot.title}. ${shot.text}`,
        `재료 참고 (이 장면에 쓰이는 것만 화면에 등장):\n${ingredients}`,
        "자연광이 드는 주방. 손과 음식의 질감에 초점을 맞춘 근접 촬영. 한 동작을 끊김 없이 따라가고 음식의 색과 그릇의 모양을 일관되게 유지한다.",
        "화면에는 글자나 로고를 넣지 않는다.",
      ].join("\n\n");
    }
    return [
      `만나의 식탁 유튜브 채널에서 소개할 ‘${title}’의 ${ratio} 영상 콘티를 만들어 주세요.`,
      `편집 대본을 바탕으로 장면마다 예상 길이, 촬영 동작, 한국어 내레이션${showCaptions ? ", 짧은 한국어 자막" : ""}, Higgsfield에서 쓸 장면 생성 프롬프트를 작성해 주세요.`,
      "조리 순서·재료량·안전 기준을 유지하고, 유래와 지역에 관한 내용은 제공한 출처 안에서 설명해 주세요.",
      "콘티를 먼저 보여 주세요. 이 대화에 Higgsfield가 연결되어 있고 내가 장면과 크레딧 사용을 확인하면, 선택한 장면부터 영상 클립으로 만들어 주세요.",
      `레시피 재료\n${ingredients}`,
      `조리 순서\n${shots.slice(1).map((shot, i) => `${i + 1}. ${shot.title} — ${shot.text}`).join("\n")}`,
      `조리 메모와 대체 재료\n${frames.filter((frame) => frame.kind === "note").map((frame) => frame.body).join("\n")}`,
      `편집 대본과 출처\n${scriptFor(drafts)}`,
    ].join("\n\n");
  }, [drafts, frames, open, provider, ratio, shotIndex, shots, showCaptions, title]);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setFeedback({ prompt, text: `복사했습니다. ${service.name}의 입력창에 붙여 넣으세요.` });
    } catch {
      promptField.current?.focus();
      promptField.current?.select();
      setFeedback({ prompt, text: "아래 입력문을 선택했습니다. 기기의 복사 기능을 사용해 주세요." });
    }
  }

  return (
    <details id="ai-tools" className="studio-produce studio-ai" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>ChatGPT 대본 · Higgsfield 영상 만들기</summary>
      {open && <>
        <p className="studio-help">{title}의 제작 지시문을 복사한 뒤 사용할 서비스에 붙여 넣으세요.</p>
        <label htmlFor="studio-ai-service">제작 도구</label>
        <select id="studio-ai-service" value={provider} onChange={(event) => setProvider(event.target.value as keyof typeof services)}>
          <option value="chatgpt">ChatGPT · 한국어 대본과 장면 구성</option>
          <option value="higgsfield">Higgsfield · 음식 영상 클립</option>
        </select>
        {provider === "higgsfield" && <>
          <label htmlFor="studio-ai-shot">만들 장면</label>
          <select id="studio-ai-shot" value={shotIndex} onChange={(event) => setShotIndex(Number(event.target.value))}>
            {shots.map((shot, i) => <option key={i} value={i}>{shot.title}</option>)}
          </select>
        </>}
        <label htmlFor="studio-ai-prompt">{service.name} 입력문</label>
        <textarea id="studio-ai-prompt" ref={promptField} rows={5} readOnly value={prompt} />
        <div className="studio-export-actions">
          <button type="button" className="studio-primary" onClick={copyPrompt}>입력문 복사</button>
          <a className="studio-outline" href={service.url} target="_blank" rel="noopener noreferrer">{service.name} 열기 ↗</a>
        </div>
        <p className="studio-status" role="status">{feedback?.prompt === prompt ? feedback.text : ""}</p>
      </>}
    </details>
  );
});
