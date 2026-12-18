import { beltOrder, categoryMeta } from "../data/catalog";
import { levelOf, positionMeta, sideLabel } from "../data/positions";
import type { BeltChoice, BeltMode, Kimono, Level, PositionId, Technique } from "../types";

export function matchesBelt(technique: Technique, belt: BeltChoice, mode: BeltMode) {
  if (belt === "todas") return true;
  const techniqueRank = beltOrder.indexOf(technique.minBelt);
  const userRank = beltOrder.indexOf(belt);
  return mode === "exata" ? techniqueRank === userRank : techniqueRank <= userRank;
}

export function matchesKimono(technique: Technique, kimono: "todos" | Exclude<Kimono, "ambos"> | Kimono) {
  if (kimono === "todos") return true;
  return technique.kimono === "ambos" || technique.kimono === kimono;
}

export function matchesLevel(technique: Technique, level: Level | null) {
  if (!level) return true;
  return levelOf(technique.minBelt) === level;
}

export function matchesPosition(technique: Technique, position: PositionId | null) {
  if (!position) return true;
  return technique.position === position;
}

export function matchesQuery(technique: Technique, query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  const haystack = [
    technique.title,
    technique.cue,
    technique.summary,
    technique.channel,
    categoryMeta[technique.category].label,
    positionMeta[technique.position].label,
    sideLabel[technique.side],
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(needle);
}
