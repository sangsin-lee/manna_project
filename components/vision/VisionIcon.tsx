import type { CSSProperties, ReactNode } from "react";

export default function VisionIcon({ name, size = 22, style }: { name: string; size?: number; style?: CSSProperties }) {
  const paths: Record<string, ReactNode> = {
    market: <><path d="M4 9h16l-2-5H6L4 9Zm1 0v11h14V9M9 20v-6h6v6M4 9c0 4 4 4 4 0 0 4 4 4 4 0 0 4 4 4 4 0 0 4 4 4 4 0" /></>,
    table: <><path d="M5 3v5a3 3 0 0 0 6 0V3M8 3v18M19 21V3c-4 3-4 9 0 10" /></>,
    atelier: <><path d="m4 4 8 9 8-9H4Zm8 9v8m-5 0h10M7 8h10" /></>,
    stay: <><path d="m3 11 9-8 9 8M5 10v11h14V10M9 21v-8h6v8M15 5V3h3v5" /></>,
    world: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18M5 6.5h14M5 17.5h14" /></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
    diagonal: <path d="M6 18 18 6M6 6h12v12" />,
    orbit: <><ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(-30 12 12)" /><circle cx="12" cy="12" r="3" /></>,
    grid: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
    reset: <path d="M4 10a8 8 0 1 1 1 8M4 4v6h6" />,
    pause: <path d="M8 5v14M16 5v14" />,
    play: <path d="m8 4 12 8-12 8V4Z" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    leaf: <><path d="M5 19c-5-12 5-14 15-15 0 10-2 20-14 15L16 8M5 19l-2 3" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={style}>{paths[name] || paths.world}</svg>;
}
