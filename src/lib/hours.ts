const LATE_CLOSING_MINUTES = 4 * 60;
const MAX_LATE_MINUTES = 9 * 60;

const rangeRegex = /(\d{1,2})h(\d{2})?\s*[-–—]\s*(\d{1,2})h(\d{2})?/g;
const closingRegex = /(?:ferme\s+à|jusqu['’]à|ouvre\s+jusqu['’]à)\s*(\d{1,2})h(\d{2})?/gi;

export type LateClosing = { label: string; minutes: number };

export function latestClosing(openingHours: string): LateClosing | null {
  if (!openingHours) return null;
  let latest: number | null = null;

  const consider = (minutes: number) => {
    if (minutes < LATE_CLOSING_MINUTES || minutes > MAX_LATE_MINUTES) return;
    if (latest === null || minutes > latest) latest = minutes;
  };

  for (const match of openingHours.matchAll(rangeRegex)) {
    const hours = Number(match[3]);
    const minutes = match[4] ? Number(match[4]) : 0;
    if (hours < 0 || hours > 23 || minutes > 59) continue;
    consider(hours * 60 + minutes);
  }

  for (const match of openingHours.matchAll(closingRegex)) {
    const hours = Number(match[1]);
    const minutes = match[2] ? Number(match[2]) : 0;
    if (hours < 0 || hours > 23 || minutes > 59) continue;
    consider(hours * 60 + minutes);
  }

  if (latest === null) return null;
  return { label: formatClosing(latest), minutes: latest };
}

function formatClosing(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return minutes === 0 ? `${hours}h` : `${hours}h${String(minutes).padStart(2, "0")}`;
}
