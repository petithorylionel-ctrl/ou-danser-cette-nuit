import type { Club } from "@/types";

export type ParsedRow =
  | { data: Omit<Club, "id" | "updatedAt"> }
  | { error: string };

export function parseCsv(text: string): ParsedRow[] {
  const rows: ParsedRow[] = [];
  const lines = text.split(/\r?\n/);

  for (const [index, rawLine] of lines.entries()) {
    const line = rawLine.trim();
    if (!line) continue;
    if (index === 0 && /^nom\s*;/i.test(line)) continue;

    const cells = line.split(";").map((cell) => cell.trim());
    const name = cells[0] ?? "";
    if (!name) {
      rows.push({ error: `Ligne ${index + 1} : nom manquant` });
      continue;
    }

    const latitude = parseNumber(cells[2]);
    const longitude = parseNumber(cells[3]);
    if (cells[2] && latitude === null) {
      rows.push({ error: `Ligne ${index + 1} : latitude invalide` });
      continue;
    }
    if (cells[3] && longitude === null) {
      rows.push({ error: `Ligne ${index + 1} : longitude invalide` });
      continue;
    }

    rows.push({
      data: {
        name,
        address: cells[1] ?? "",
        latitude,
        longitude,
        openingHours: cells[4] ?? "",
        entryPrice: parseNumber(cells[5]),
        beerPrice: parseNumber(cells[6]),
        restrictions: (cells[7] ?? "")
          .split(",")
          .map((restriction) => restriction.trim())
          .filter(Boolean),
        phone: cells[8] ?? "",
        website: cells[9] ?? "",
        notes: cells[10] ?? "",
      },
    });
  }

  return rows;
}

function parseNumber(value: string | undefined): number | null {
  if (!value) return null;
  const cleaned = value.replace("€", "").replace(",", ".").trim();
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}
