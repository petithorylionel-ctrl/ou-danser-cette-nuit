export type OpenState = "open" | "closing" | "closed" | "unknown";

type DayRule = {
  closed: boolean;
  open: number | null;
  close: number | null;
};

type ParsedHours = {
  days: DayRule[];
  uncertain: boolean[];
};

const DAY_KEYS = ["lun", "mar", "mer", "jeu", "ven", "sam", "dim"] as const;

const LAST_ENTRY_WINDOW_MINUTES = 60;
const ALL_DAYS = DAY_KEYS.map((_, index) => index);

export function openState(openingHours: string, now: Date): OpenState {
  if (!openingHours.trim()) return "unknown";
  const parsed = parseHours(openingHours);
  if (parsed === null) return "unknown";

  const months = seasonMonths(openingHours);
  if (months !== null && !months.includes(now.getMonth())) return "closed";

  const dayIndex = (now.getDay() + 6) % 7;
  const minutesNow = now.getHours() * 60 + now.getMinutes();

  const active: number[] = [];
  collectWindows(parsed.days[dayIndex], minutesNow, 0, active);
  collectWindows(parsed.days[(dayIndex + 6) % 7], minutesNow, -1440, active);

  if (active.length === 0) {
    const day = parsed.days[dayIndex];
    if (day.closed || day.open !== null || day.close !== null) return "closed";
    return parsed.uncertain[dayIndex] ? "unknown" : "closed";
  }

  const closing = Math.max(...active);
  return minutesNow >= closing - LAST_ENTRY_WINDOW_MINUTES ? "closing" : "open";
}

function collectWindows(rule: DayRule, minutesNow: number, dayOffset: number, out: number[]) {
  if (rule.closed || rule.open === null || rule.close === null) return;
  const start = rule.open + dayOffset;
  let end = rule.close + dayOffset;
  if (end <= start) end += 1440;
  if (minutesNow >= start && minutesNow < end) out.push(end);
}

function parseHours(text: string): ParsedHours | null {
  const clean = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[–—]/g, "-")
    .replace(/\s+/g, " ");

  const days: DayRule[] = DAY_KEYS.map(() => ({ closed: false, open: null, close: null }));
  const uncertain = DAY_KEYS.map(() => false);
  let anyRule = false;

  const segments = clean
    .split(/[·;]/)
    .flatMap((part) => part.split(/,\s*(?=\d|ferm|des\b|depuis|ouvre|jusqu)/));

  for (const segment of segments) {
    const targets = segmentDays(segment);
    if (targets === null) continue;

    if (/\bferm|\brepos\b/.test(segment) && !/\d{1,2}h/.test(segment)) {
      for (const day of targets) days[day].closed = true;
      anyRule = true;
      continue;
    }

    const times = extractTimes(segment);
    if (times.length === 0) {
      if (/\bouvert|\bouverture/.test(segment)) {
        for (const day of targets) {
          if (days[day].open === null && !days[day].closed) uncertain[day] = true;
        }
      }
      continue;
    }

    const { open, close } = intervalFrom(times);
    if (open === null && close === null) continue;
    for (const day of targets) {
      if (open !== null && (days[day].open === null || open < days[day].open)) {
        days[day].open = open;
      }
      if (close !== null && (days[day].close === null || close > days[day].close)) {
        days[day].close = close;
      }
      days[day].closed = false;
    }
    anyRule = true;
  }

  if (!anyRule) return null;

  const closings = days.map((day) => day.close).filter((value): value is number => value !== null);
  const fallbackClose = closings.length > 0 ? Math.min(...closings) : null;
  for (const day of days) {
    if (day.open !== null && day.close === null) day.close = fallbackClose;
  }

  return { days, uncertain };
}

function segmentDays(segment: string): number[] {
  if (/tous les jours|7j\/7|7 jours\/7/.test(segment)) return ALL_DAYS;

  const days: number[] = [];
  const push = (index: number) => {
    if (!days.includes(index)) days.push(index);
  };
  const expand = (from: number, to: number) => {
    let index = from;
    for (;;) {
      push(index);
      if (index === to) break;
      index = (index + 1) % 7;
    }
  };

  let work = segment;
  const rangeRegex = /(?:^|[^a-z])(lun|mar|mer|jeu|ven|sam|dim)[a-z]*\s*-\s*(lun|mar|mer|jeu|ven|sam|dim)[a-z]*/g;
  for (const match of work.matchAll(rangeRegex)) {
    expand(DAY_KEYS.indexOf(match[1] as (typeof DAY_KEYS)[number]), DAY_KEYS.indexOf(match[2] as (typeof DAY_KEYS)[number]));
  }
  work = work.replace(rangeRegex, " ");

  const tokenRegex = /(?:^|[^a-z])(lun|mar|mer|jeu|ven|sam|dim)[a-z]*/g;
  for (const match of work.matchAll(tokenRegex)) {
    push(DAY_KEYS.indexOf(match[1] as (typeof DAY_KEYS)[number]));
  }

  if (days.length > 0) return days;
  if (/\bsemaine\b/.test(work)) return [0, 1, 2, 3, 4];
  if (/week[- ]?end/.test(work)) return [4, 5];
  return ALL_DAYS;
}

type TimeToken = { minutes: number; kind: "open" | "close" | "neutral" };

function extractTimes(segment: string): TimeToken[] {
  const tokens: TimeToken[] = [];
  const regex = /(\d{1,2})h(\d{2})?/g;
  let previousEnd = 0;
  let previousKind: TimeToken["kind"] = "neutral";
  for (const match of segment.matchAll(regex)) {
    const hours = Number(match[1]);
    const minutes = match[2] ? Number(match[2]) : 0;
    if (hours > 23 || minutes > 59) continue;
    const gap = segment.slice(previousEnd, match.index ?? 0);
    let kind: TimeToken["kind"];
    if (/\bferm|\bjusqu\b/.test(gap)) kind = "close";
    else if (/(?:^|[^a-z])(des|depuis|ouvre|ouvert|a partir)(?:$|[^a-z])/.test(gap)) kind = "open";
    else if (/^\s*-\s*$/.test(gap)) kind = previousKind;
    else kind = "neutral";
    tokens.push({ minutes: hours * 60 + minutes, kind });
    previousEnd = (match.index ?? 0) + match[0].length;
    previousKind = kind;
  }
  return tokens;
}

function intervalFrom(times: TimeToken[]): { open: number | null; close: number | null } {
  const closeKind = times.filter((token) => token.kind === "close");
  const neutral = times.filter((token) => token.kind === "neutral");
  const openKind = times.filter((token) => token.kind === "open");

  if (closeKind.length > 0) {
    const close = Math.max(...closeKind.map((token) => token.minutes));
    const opens = [...openKind, ...neutral].map((token) => token.minutes);
    return { open: opens.length > 0 ? Math.min(...opens) : null, close };
  }

  if (neutral.length >= 2) {
    const [first, second] = neutral;
    const bothNight = first.minutes < 720 && second.minutes < 720 && second.minutes > first.minutes;
    if (bothNight && openKind.length === 0) {
      return { open: null, close: second.minutes };
    }
    return { open: first.minutes, close: second.minutes };
  }

  if (neutral.length === 1) {
    return { open: neutral[0].minutes, close: null };
  }

  if (openKind.length > 0) {
    return { open: Math.min(...openKind.map((token) => token.minutes)), close: null };
  }

  return { open: null, close: null };
}

function seasonMonths(text: string): number[] | null {
  const clean = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const match = clean.match(/(?:^|[^a-z])(avr|avril)[a-z]*\s*[-a]\s*(sep|sept|oct)[a-z]*/);
  if (!match) return null;
  const end = match[2].startsWith("sep") ? 8 : 9;
  const months: number[] = [];
  for (let month = 3; month <= end; month += 1) months.push(month);
  return months;
}
