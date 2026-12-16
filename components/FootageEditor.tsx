"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Caption, TimedScene } from "@/lib/video-project";
import { exportFootage, inspectFootage, type Footage } from "@/lib/footage-export";
import { captionAt, captionProblem, paintCaption, playCue, recipeCaptions, voiceCaptions, voiceCues } from "@/lib/footage-project";
import styles from "./FootageEditor.module.css";

type Props = {
  recipeTitle: string;
  scenes: TimedScene[];
  active?: boolean;
  onRenderingChange?: (value: boolean) => void;
};

const clock = (time: number) => {
  const t = Math.round(time * 10);
  return Math.floor(t / 600) + ":" + ((t % 600) / 10).toFixed(1).padStart(4, "0");
};
const seconds = (t: number) => Number(t.toFixed(3));

export default function FootageEditor({ recipeTitle, scenes, active = true, onRenderingChange }: Props) {
  const [footage, setFootage] = useState<Footage | null>(null);
  const [recording, setRecording] = useState<AudioBuffer | null>(null);
  const [mode, setMode] = useState<"off" | "studio" | "file">("off");
  const [offset, setOffset] = useState(0);
  const [original, setOriginal] = useState(70);
  const [narration, setNarration] = useState(100);
  const [edits, setEdits] = useState<Caption[] | null>(null);
  const [showCaptions, setShowCaptions] = useState(true);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [busy, setBusy] = useState<"loading" | "encoding" | null>(null);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{ url: string; extension: string; scenes: TimedScene[] } | null>(null);
  const [error, setError] = useState("");
  const video = useRef<HTMLVideoElement>(null);
  const rendered = useRef<HTMLVideoElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  const speaker = useRef<AudioContext | null>(null);
  const sounds = useRef<AudioBufferSourceNode[]>([]);
  const controller = useRef<AbortController | null>(null);
  const duration = footage?.duration ?? 0;
  const studio = voiceCues(scenes, offset);
  const voices = mode === "studio" ? studio : mode === "file" && recording ? [{ buffer: recording, start: offset }] : [];
  const captions = useMemo(() => edits ?? (mode === "studio"
    ? voiceCaptions(scenes, offset, duration)
    : recipeCaptions(scenes, recipeTitle, duration)), [edits, mode, scenes, offset, duration, recipeTitle]);
  const problem = showCaptions ? captionProblem(captions, duration) : "";

  const busyEncoding = busy === "encoding";

  useEffect(() => {
    const player = video.current;
    if (!player || !footage) return;
    const url = URL.createObjectURL(footage.file);
    player.src = url;
    return () => {
      player.pause();
      player.removeAttribute("src");
      player.load();
      URL.revokeObjectURL(url);
    };
  }, [footage]);
  useEffect(() => {
    const player = video.current;
    if (player) {
      player.muted = !original;
      player.volume = original / 100;
    }
  }, [footage, original]);
  useEffect(() => {
    if (!active) {
      video.current?.pause();
      rendered.current?.pause();
    }
  }, [active]);
  useEffect(() => {
    const ctx = overlay.current?.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    let lastText: string | undefined;
    const draw = () => {
      const current = video.current?.currentTime ?? 0;
      const text = showCaptions ? captionAt(captions, current) : "";
      if (lastText !== text) {
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        paintCaption(ctx, text);
        lastText = text;
      }
      if (playing) frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [captions, showCaptions, time, playing, footage]);
  useEffect(() => () => {
    controller.current?.abort();
    void speaker.current?.close();
  }, []);
  useEffect(() => () => { if (result) URL.revokeObjectURL(result.url); }, [result]);

  function silence() {
    for (const source of sounds.current) source.stop();
    sounds.current = [];
  }

  function pause() {
    video.current?.pause();
    silence();
    setPlaying(false);
  }

  function change() {
    pause();
    setError("");
    setResult(null);
  }

  async function loadFile(file: File, voice: boolean) {
    if (busy) return;
    change();
    setBusy("loading");
    try {
      if (voice) {
        const decoder = new OfflineAudioContext(1, 1, 48000);
        const buffer = await decoder.decodeAudioData(await file.arrayBuffer());
        setRecording(buffer);
        setMode("file");
        setOffset(0);
      } else {
        const clip = await inspectFootage(file);
        setFootage(clip);
        setTime(0);
        setOffset(0);
        setEdits(null);
        setMode(studio.length ? "studio" : "off");
        setOriginal(clip.canMix ? 70 : 0);
      }
    } catch (e) {
      setError(voice ? "녹음 파일을 읽지 못했습니다. MP3 또는 WAV 파일을 선택해 주세요."
        : e instanceof Error ? e.message : "동영상 파일을 읽지 못했습니다.");
    } finally {
      setBusy(null);
    }
  }

  function syncVoices() {
    silence();
    const player = video.current;
    const ctx = speaker.current;
    if (!ctx || !player || player.paused || !voices.length) return;
    const gain = ctx.createGain();
    gain.gain.value = narration / 100;
    gain.connect(ctx.destination);
    const now = ctx.currentTime;
    for (const cue of voices) {
      const node = playCue(gain, cue, player.currentTime, duration, now);
      if (node) sounds.current.push(node);
    }
  }

  async function toggle() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) return pause();
    rendered.current?.pause();
    try {
      if (voices.length) {
        speaker.current ??= new AudioContext();
        await speaker.current.resume();
      }
      if (active) await player.play();
    } catch {
      setError("미리 보기를 재생하지 못했습니다. 브라우저의 동영상 및 소리 지원을 확인해 주세요.");
    }
  }

  function seek(to: number) {
    pause();
    if (video.current) video.current.currentTime = to;
    setTime(to);
  }

  function edit(index: number, patch: Partial<Caption>) {
    change();
    setEdits(captions.map((cue, i) => i === index ? { ...cue, ...patch } : cue));
  }

  function addCaption() {
    change();
    const next = captions.slice();
    const index = next.findIndex((cue) => cue.end > time);
    const cue = next[index];
    const start = cue && time >= cue.start && time - cue.start < .1 ? (cue.start + cue.end) / 2 : time;
    if (cue && start > cue.start) next[index] = { ...cue, end: start };
    const end = cue ? (start < cue.start ? cue.start : cue.end) : Math.min(duration, start + 3);
    next.push({ start, end, text: "새 자막" });
    setEdits(next.sort((a, b) => a.start - b.start));
    seek(start);
  }

  async function render() {
    if (busy || !footage || problem) return;
    change();
    const job = new AbortController();
    controller.current = job;
    setProgress(0);
    setBusy("encoding");
    onRenderingChange?.(true);
    try {
      const mix = { original: original / 100, narration: narration / 100, voices };
      const output = await exportFootage(footage, showCaptions ? captions : [], mix, job.signal, setProgress);
      job.signal.throwIfAborted();
      setResult({ url: URL.createObjectURL(output.file), extension: output.extension, scenes });
    } catch (e) {
      if (!job.signal.aborted) setError(e instanceof Error ? e.message : "영상 저장에 실패했습니다.");
    } finally {
      controller.current = null;
      setBusy(null);
      onRenderingChange?.(false);
    }
  }

  return (
    <section className={styles.editor} aria-label="촬영 영상 편집">
      <header className={styles.heading}>
        <div>
          <h2>직접 찍은 영상에 자막과 목소리 입히기</h2>
          <p>파일은 이 탭에서만 편집합니다. 다른 레시피를 불러오거나 창을 닫기 전에 결과를 저장하세요.</p>
        </div>
      </header>
      <fieldset disabled={!!busy}>
        <div className={footage ? styles.loaded : styles.upload}>
          <label htmlFor="footage-file">
            <strong>{footage ? "영상 바꾸기" : "촬영 영상 불러오기"}</strong>
            <span>MP4 · WebM · MOV 한 편, 최대 10분</span>
          </label>
          <input id="footage-file" type="file" accept="video/*,.mov" onChange={(e) => {
            const file = e.currentTarget.files?.[0];
            if (file) void loadFile(file, false);
            e.currentTarget.value = "";
          }} />
          {footage && <span>{footage.file.name} · {clock(duration)}</span>}
        </div>
        {footage && (
          <div className={styles.grid}>
            <div className={styles.monitor}>
              <div className={styles.display} style={{ aspectRatio: footage.width / footage.height, maxWidth: 450 * footage.width / footage.height }}>
                <video ref={video} playsInline preload="auto" aria-label="원본 영상" onPlaying={() => { setPlaying(true); syncVoices(); }}
                  onPause={() => { setPlaying(false); silence(); }} onWaiting={silence}
                  onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                  onError={() => setError("원본을 재생할 수 없습니다. 이 브라우저가 지원하는 영상을 선택해 주세요.")} />
                <canvas ref={overlay} width={footage.width} height={footage.height} aria-label="자막 미리 보기" />
              </div>
              <div className={styles.playback}>
                <button className="studio-play" type="button" onClick={toggle}>{playing ? "일시정지" : "미리 보기"}</button>
                <input type="range" aria-label="영상 위치" min={0} max={duration} step={.01} value={time} onChange={(e) => seek(+e.target.value)} />
                <span>{clock(time)} / {clock(duration)}</span>
              </div>
              <h3>소리 섞기</h3>
              <label className={styles.volume}>촬영 소리
                <input disabled={!footage.canMix} type="range" min={0} max={100} value={original} onChange={(e) => { change(); setOriginal(+e.target.value); }} />
                <span>{original}%</span>
              </label>
              {!footage.canMix && <p>{footage.hasAudio ? "이 음원 형식은 지원하지 않아 원본 소리가 제외됩니다." : "원본에 소리가 없습니다."}</p>}
              <label htmlFor="footage-voice">내레이션 파일 불러오기</label>
              <input id="footage-voice" type="file" accept="audio/*,.m4a" onChange={(e) => {
                const file = e.currentTarget.files?.[0];
                if (file) void loadFile(file, true);
              }} />
              <label htmlFor="footage-mode">사용할 목소리</label>
              <select id="footage-mode" value={mode} onChange={(e) => {
                change(); setMode(e.target.value as typeof mode); setOffset(0);
              }}>
                <option value="off">내레이션 없음</option>
                <option value="file" disabled={!recording}>녹음 파일{recording && " · " + clock(recording.duration)}</option>
                <option value="studio" disabled={!studio.length}>제작실 음성 · {studio.length}장면</option>
              </select>
              {mode === "off" ? <p>녹음 파일이나 ‘슬라이드와 음성’에서 만든 내레이션을 사용할 수 있습니다.</p> : (
                <>
                  <label className={styles.volume}>목소리
                    <input type="range" min={0} max={100} value={narration} onChange={(e) => { change(); setNarration(+e.target.value); }} />
                    <span>{narration}%</span>
                  </label>
                  <label htmlFor="footage-delay">내레이션 시작 지연 (초)</label>
                  <input id="footage-delay" type="number" min={0} max={duration} step={.1} value={offset} onChange={(e) => {
                    change(); setOffset(Math.min(duration, Math.max(0, +e.target.value)));
                  }} />
                  {mode === "studio" && <p>생성된 장면만 재생됩니다. 자막을 직접 편집한 경우 시작 시간도 맞춰 주세요.</p>}
                  {voices.some((v) => v.start + v.buffer.duration > duration) && <p>영상이 끝나면 남은 목소리는 잘립니다.</p>}
                </>
              )}
            </div>
            <div className={styles.captionPanel}>
              <h3>자막 편집</h3>
              <label className={styles.switch}>
                <input type="checkbox" checked={showCaptions} onChange={(e) => { change(); setShowCaptions(e.target.checked); }} />
                영상에 자막 넣기
              </label>
              {showCaptions && (
                <>
                  <p>{mode === "studio" ? "제작실 대본 시간에 맞췄습니다." : "현재 대본을 영상 길이에 맞춰 나눴습니다."} 시작과 끝은 초 단위로 조정할 수 있습니다.</p>

                  {edits && <p>수정한 자막을 유지 중입니다. 새 대본을 반영하면 수정 내용은 사라집니다.</p>}
                  {captions.length > duration && <p>자막이 빠르게 지나갑니다. 대본을 줄이거나 자막을 일부 삭제해 주세요.</p>}
                  <div className={styles.actions}>
                    <button className="studio-outline" type="button" onClick={addCaption} disabled={time >= duration || !!problem}>현재 위치에 자막 추가</button>
                    <button className="studio-text-button" type="button" onClick={() => { change(); setEdits(null); }} disabled={!edits}>대본 다시 적용</button>
                  </div>
                  <ol className={styles.list}>
                    {captions.map((cue, index) => (
                      <li key={index} data-current={cue.start <= time && cue.end > time}>
                        <div className={styles.interval}>
                          <button type="button" className="studio-text-button" onClick={() => seek(Math.max(0, Math.min(cue.start, duration)))}>{index + 1}번 보기</button>
                          <label>시작<input type="number" min={0} max={duration} step={.001} value={seconds(cue.start)} onChange={(e) => edit(index, { start: +e.target.value })} /></label>
                          <label>끝<input type="number" min={0} max={duration} step={.001} value={seconds(cue.end)} onChange={(e) => edit(index, { end: Math.min(duration, +e.target.value) })} /></label>
                          <button type="button" className="studio-text-button" aria-label={`${index + 1}번 자막 삭제`} onClick={() => {
                            change(); setEdits(captions.filter((_, i) => i !== index));
                          }}>삭제</button>
                        </div>
                        <input type="text" aria-label={`${index + 1}번 자막`} maxLength={60} value={cue.text} onChange={(e) => edit(index, { text: e.target.value })} />
                      </li>
                    ))}
                  </ol>
                  {problem && <p className="studio-error" role="alert">{problem}</p>}
                </>
              )}
            </div>
          </div>
        )}
      </fieldset>
      {busy === "loading" && <p role="status">파일을 확인하고 있어요.</p>}
      {footage && (
        <div className={styles.export}>
          <div>
            <h3>{footage.width} × {footage.height} · 30fps</h3>
            <p>원본 비율 유지 · 최대 Full HD · MP4 우선, 미지원 시 WebM</p>
          </div>
          {busyEncoding ? (
            <div className="studio-progress">
              <progress max={100} value={progress} aria-label="영상 저장 진행률" />
              <span role="status">{progress}%</span>
              <button type="button" className="studio-outline" onClick={() => controller.current?.abort()}>취소</button>
            </div>
          ) : <button type="button" className="studio-primary" disabled={!!busy || !!problem} onClick={render}>편집 영상 만들기</button>}
        </div>
      )}
      {error && <p className="studio-error" role="alert">{error}</p>}
      {result && (
        <div className="studio-result">
          <div>
            <strong>{result.scenes === scenes ? "내보낸 영상" : "이전 대본으로 만든 영상 · 변경 사항은 다시 만들어야 적용됩니다."}</strong>
            <a className="studio-primary" href={result.url} download={`만나의식탁-${recipeTitle}.${result.extension}`}>{result.extension.toUpperCase()} 내려받기 ↓</a>
          </div>
          <video ref={rendered} controls playsInline src={result.url} onPlay={pause} aria-label="편집한 영상" />
        </div>
      )}
    </section>
  );
}
