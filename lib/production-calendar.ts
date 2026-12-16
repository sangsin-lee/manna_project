export const stages = ["기획", "촬영", "편집", "게시"] as const;
export type Stage = typeof stages[number];
export type Plan = {
  id: string;
  title: string;
  recipe: string;
  day: string;
  stage: Stage;
  note: string;
  done: boolean;
};

export function addDays(day: string, offset: number) {
  const date = new Date(day + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

export function monthGrid(month: string) {
  const start = month + "-01";
  const first = new Date(start + "T00:00:00Z").getUTCDay();
  const count = new Date(Date.UTC(Number(month.slice(0,4)), Number(month.slice(5)), 0)).getUTCDate();
  return Array.from({ length: Math.ceil((count + first) / 7) * 7 }, (_, index) => addDays(start, index - first));
}

export function readPlans(source: string | null): Plan[] {
  const plans = JSON.parse(source ?? "[]");
  if (!Array.isArray(plans) || !plans.every(plan => plan &&
    ["id", "title", "recipe", "day", "note"].every(key => typeof plan[key] === "string") &&
    typeof plan.done === "boolean" && stages.includes(plan.stage) &&
    /^\d{4}-\d{2}-\d{2}$/.test(plan.day) && addDays(plan.day, 0) === plan.day
  )) throw new Error("저장된 일정의 형식을 확인해 주세요.");
  return plans;
}

function escapeText(value: string) {
  return value.replace(/([\\;,])/g, "\\$1").replace(/\r\n?|\n/g, "\\n");
}

// iCalendar limits physical lines to 75 octets. Keep multibyte Korean characters intact.
function fold(line: string) {
  const encoder = new TextEncoder();
  let size = 0;
  let result = "";
  for (const char of line) {
    const length = encoder.encode(char).length;
    if (size + length > 75) { result += "\r\n "; size = 1; }
    size += length;
    result += char;
  }
  return result;
}

export function calendarFile(plans: Plan[], now = new Date()) {
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Manna Table//Production Calendar//KO",
    ...plans.flatMap(plan => [
      "BEGIN:VEVENT", "UID:" + escapeText(plan.id) + "@mannatable", "DTSTAMP:" + stamp,
      "DTSTART;VALUE=DATE:" + plan.day.replaceAll("-", ""),
      "DTEND;VALUE=DATE:" + addDays(plan.day, 1).replaceAll("-", ""),
      "SUMMARY:" + escapeText(`[${plan.stage}${plan.done ? " 완료" : ""}] ${plan.title}`),
      "DESCRIPTION:" + escapeText(plan.note), "END:VEVENT",
    ]),
    "END:VCALENDAR", "",
  ].map(fold).join("\r\n");
}
