import type { Player } from "./engine";

const REQUIRED = ["name","age","position","club","overall","potential","value","wage","pace","shooting","passing","dribbling","defending","physical"] as const;
const OPTIONAL = ["nationality","preferredfoot","weakfoot","skillmoves","playstyles"] as const;

function parseRows(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], cell = "", quoted = false;
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    if (char === '"') {
      if (quoted && input[i + 1] === '"') { cell += '"'; i++; }
      else quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(cell); cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && input[i + 1] === "\n") i++;
      row.push(cell); cell = "";
      if (row.some(value => value.trim() !== "")) rows.push(row);
      row = [];
    } else cell += char;
  }
  if (quoted) throw new Error("CSV contains an unclosed quoted field.");
  row.push(cell);
  if (row.some(value => value.trim() !== "")) rows.push(row);
  return rows;
}

export function parseFootballCsv(input: string): Player[] {
  const rows = parseRows(input.replace(/^\uFEFF/, ""));
  if (rows.length < 2) throw new Error("CSV needs a header and at least one player row.");
  const headers = rows[0].map(value => value.trim().toLowerCase().replace(/[ _-]/g, ""));
  const duplicates = headers.filter((value, index) => headers.indexOf(value) !== index);
  if (duplicates.length) throw new Error("Duplicate CSV column: " + [...new Set(duplicates)].join(", "));
  const missing = REQUIRED.filter(key => !headers.includes(key));
  if (missing.length) throw new Error("Missing CSV columns: " + missing.join(", "));
  const index = (key: string) => headers.indexOf(key.replace(/[ _-]/g, ""));
  const read = (cells: string[], key: string) => (cells[index(key)] ?? "").trim();
  const numeric = (cells: string[], key: string, rowNumber: number, min = 0, max = 99) => {
    const raw = read(cells, key);
    const value = Number(raw);
    if (raw === "" || !Number.isFinite(value) || value < min || value > max)
      throw new Error("Row " + rowNumber + ": " + key + " must be a number from " + min + " to " + max + ".");
    return value;
  };
  return rows.slice(1).map((cells, offset) => {
    const rowNumber = offset + 2;
    if (cells.length > headers.length && cells.slice(headers.length).some(v => v.trim()))
      throw new Error("Row " + rowNumber + " has more values than the header.");
    const name = read(cells, "name");
    if (!name) throw new Error("Row " + rowNumber + " has no player name.");
    const positions = read(cells, "position").split("|").map(v => v.trim().toUpperCase()).filter(Boolean);
    if (!positions.length) throw new Error("Row " + rowNumber + " has no position.");
    const rating = (key: string) => numeric(cells, key, rowNumber, 1, 99);
    const age = numeric(cells, "age", rowNumber, 12, 60);
    const overall = rating("overall"), potential = rating("potential");
    const value = numeric(cells, "value", rowNumber, 0, Number.MAX_SAFE_INTEGER);
    const wage = numeric(cells, "wage", rowNumber, 0, Number.MAX_SAFE_INTEGER);
    return {
      id: globalThis.crypto?.randomUUID?.() ?? "import-" + Date.now() + "-" + offset,
      name, age, position: [...new Set(positions)], club: read(cells, "club") || "Unassigned",
      overall, potential, value, wage,
      pace: rating("pace"), shooting: rating("shooting"), passing: rating("passing"),
      dribbling: rating("dribbling"), defending: rating("defending"), physical: rating("physical"),
      nationality: read(cells, "nationality"),
      preferredFoot: read(cells, "preferredfoot") || "Right",
      weakFoot: OPTIONAL.includes("weakfoot") && read(cells, "weakfoot") ? numeric(cells, "weakfoot", rowNumber, 1, 5) : 3,
      skillMoves: read(cells, "skillmoves") ? numeric(cells, "skillmoves", rowNumber, 1, 5) : 3,
      playstyles: read(cells, "playstyles"), shortlisted: false
    };
  });
}
