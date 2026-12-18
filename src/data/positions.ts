import type { Belt, Level, PositionId, Side } from "../types";

export const sideLabel: Record<Side, string> = {
  cima: "Por cima",
  baixo: "Por baixo",
  neutro: "Os dois",
};

export const levelMeta: Record<Level, { label: string; text: string }> = {
  iniciante: { label: "Iniciante", text: "O que a faixa branca precisa repetir até sair sem pensar." },
  intermediario: { label: "Intermediário", text: "A faixa azul: meia, guarda aberta, pressão e costas." },
  avancado: { label: "Avançado", text: "Roxa em diante. Lapela, berimbolo, triângulo de mão, refino." },
};

export function levelOf(belt: Belt): Level {
  if (belt === "branca") return "iniciante";
  if (belt === "azul") return "intermediario";
  return "avancado";
}

export const positionOrder: PositionId[] = [
  "costas",
  "montada",
  "joelho",
  "cem-quilos",
  "guarda-fechada",
  "meia",
  "guarda-aberta",
  "em-pe",
  "movimento",
];

export const positionMeta: Record<
  PositionId,
  { label: string; rank: string; tone: "dominante" | "neutra" | "base"; text: string; goal: string }
> = {
  costas: {
    label: "Costas",
    rank: "01",
    tone: "dominante",
    text: "O lugar mais alto do rola. Peito colado e gancho valem mais do que o pescoço apressado.",
    goal: "Ficar nas costas. Se tomaram as suas, o pescoço vem antes do gancho.",
  },
  montada: {
    label: "Montada",
    rank: "02",
    tone: "dominante",
    text: "Peso no peito, joelho no chão. Daqui saem americana, ezequiel e armlock.",
    goal: "Segurar antes de finalizar. Por baixo, uma upa com lado escolhido.",
  },
  joelho: {
    label: "Joelho na barriga",
    rank: "03",
    tone: "dominante",
    text: "A montada técnica. O joelho corta a cintura e o quadril de baixo precisa fugir para os pés.",
    goal: "Não deixar o joelho assentar. Empurra a canela e faz o camarão para baixo.",
  },
  "cem-quilos": {
    label: "100kg",
    rank: "04",
    tone: "dominante",
    text: "O controle lateral. Frames no pescoço e no quadril. Sem isso, a passagem já acabou.",
    goal: "Por cima, peito baixo. Por baixo, antebraço, camarão e joelho de volta.",
  },
  "guarda-fechada": {
    label: "Guarda fechada",
    rank: "05",
    tone: "neutra",
    text: "Quem está por baixo ainda ataca. Postura quebrada abre tesoura, triângulo, armlock e kimura.",
    goal: "Por baixo, ângulo. Por cima, postura alta e um joelho no chão.",
  },
  meia: {
    label: "Meia-guarda",
    rank: "06",
    tone: "neutra",
    text: "Um jogo inteiro numa perna só. Underhook por baixo, joelho livre por cima.",
    goal: "Não fique achatado. Quadril para fora ou o joelho de cima no tatame.",
  },
  "guarda-aberta": {
    label: "Guarda aberta",
    rank: "07",
    tone: "neutra",
    text: "Aranha, De la Riva, X e lapela. Distância na mão e no pé, não na esperança.",
    goal: "Por baixo, um gancho firme. Por cima, torre, joelho ou pressão, sem presentear a perna.",
  },
  "em-pe": {
    label: "Em pé",
    rank: "08",
    tone: "neutra",
    text: "A luta antes do chão. A single leg é a queda que a faixa branca consegue terminar.",
    goal: "Cabeça no lugar certo e a queda acaba no tatame, não no abraço.",
  },
  movimento: {
    label: "Movimento",
    rank: "00",
    tone: "base",
    text: "Camarão, ponte e o primeiro dia. Sem quadril, a posição vira força.",
    goal: "Dez repetições devagar antes de acelerar. O corpo aprende o caminho.",
  },
};

export const placement: Record<string, { position: PositionId; side: Side }> = {
  "primeiros-passos": { position: "movimento", side: "neutro" },
  camarao: { position: "movimento", side: "baixo" },
  ponte: { position: "movimento", side: "baixo" },
  "single-leg": { position: "em-pe", side: "neutro" },
  "dominio-montada": { position: "montada", side: "cima" },
  "pegada-costas": { position: "costas", side: "cima" },
  "quebra-postura": { position: "guarda-fechada", side: "baixo" },
  "meia-guarda": { position: "meia", side: "baixo" },
  "guarda-aranha": { position: "guarda-aberta", side: "baixo" },
  "dela-riva": { position: "guarda-aberta", side: "baixo" },
  "guarda-x": { position: "guarda-aberta", side: "baixo" },
  "guarda-lapela": { position: "guarda-aberta", side: "baixo" },
  berimbolo: { position: "guarda-aberta", side: "baixo" },
  "abrir-guarda": { position: "guarda-fechada", side: "cima" },
  toreando: { position: "guarda-aberta", side: "cima" },
  "knee-cut": { position: "meia", side: "cima" },
  "over-under": { position: "guarda-aberta", side: "cima" },
  "passagem-pressao": { position: "guarda-aberta", side: "cima" },
  "passar-meia": { position: "meia", side: "cima" },
  "passar-aranha": { position: "guarda-aberta", side: "cima" },
  tesoura: { position: "guarda-fechada", side: "baixo" },
  quadril: { position: "guarda-fechada", side: "baixo" },
  flor: { position: "guarda-fechada", side: "baixo" },
  balao: { position: "guarda-aberta", side: "baixo" },
  "raspar-meia": { position: "meia", side: "baixo" },
  "raspar-x": { position: "guarda-aberta", side: "baixo" },
  "armlock-guarda": { position: "guarda-fechada", side: "baixo" },
  triangulo: { position: "guarda-fechada", side: "baixo" },
  omoplata: { position: "guarda-fechada", side: "baixo" },
  kimura: { position: "guarda-fechada", side: "baixo" },
  guilhotina: { position: "guarda-fechada", side: "baixo" },
  americana: { position: "montada", side: "cima" },
  ezequiel: { position: "montada", side: "cima" },
  "montada-finalizacoes": { position: "montada", side: "cima" },
  "mata-leao": { position: "costas", side: "cima" },
  "costas-finalizacoes": { position: "costas", side: "cima" },
  "triangulo-mao": { position: "cem-quilos", side: "cima" },
  "loop-choke": { position: "guarda-fechada", side: "baixo" },
  "saida-montada": { position: "montada", side: "baixo" },
  upa: { position: "montada", side: "baixo" },
  "saida-100kg": { position: "cem-quilos", side: "baixo" },
  "saida-costas": { position: "costas", side: "baixo" },
  "joelho-barriga": { position: "joelho", side: "baixo" },
  "defesa-armlock": { position: "guarda-fechada", side: "cima" },
};
