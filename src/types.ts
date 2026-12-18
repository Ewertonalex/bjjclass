export type Belt = "branca" | "azul" | "roxa" | "marrom" | "preta";
export type BeltChoice = Belt | "todas";
export type BeltMode = "ate" | "exata";
export type Category =
  | "fundamentos"
  | "guarda"
  | "passagem"
  | "raspagem"
  | "finalizacao"
  | "escape";
export type Kimono = "gi" | "nogi" | "ambos";
export type PositionId =
  | "costas"
  | "montada"
  | "joelho"
  | "cem-quilos"
  | "guarda-fechada"
  | "meia"
  | "guarda-aberta"
  | "em-pe"
  | "movimento";
export type Side = "cima" | "baixo" | "neutro";
export type Level = "iniciante" | "intermediario" | "avancado";

export interface Technique {
  id: string;
  title: string;
  category: Category;
  minBelt: Belt;
  position: PositionId;
  side: Side;
  kimono: Kimono;
  duration: string;
  youtubeId: string;
  channel: string;
  englishAudio?: boolean;
  cue: string;
  summary: string;
  when: string;
  steps: string[];
  mistakes: string[];
}

export interface Situation {
  id: string;
  title: string;
  text: string;
  techniqueId: string;
}

export interface Session {
  name: string;
  belt: BeltChoice;
  mode: BeltMode;
  favorites: string[];
  studied: string[];
  recent: string[];
  onboarded: boolean;
}
