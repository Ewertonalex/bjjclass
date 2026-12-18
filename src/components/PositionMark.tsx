import type { ReactNode } from "react";
import type { PositionId } from "../types";

const light = "#f4f4f1";
const dark = "#8d8d86";

export function PositionMark({ id }: { id: PositionId }) {
  return (
    <svg className="mark" viewBox="0 0 200 120" aria-hidden="true">
      <rect width="200" height="120" rx="10" fill="#141416" />
      {figures[id]}
    </svg>
  );
}

const figures: Record<PositionId, ReactNode> = {
  costas: (
    <>
      <Body x={78} y={62} rotate={-8} fill={dark} />
      <Body x={96} y={46} rotate={-8} fill={light} />
    </>
  ),
  montada: (
    <>
      <Body x={100} y={72} rotate={0} fill={dark} wide />
      <Body x={100} y={48} rotate={90} fill={light} />
    </>
  ),
  joelho: (
    <>
      <Body x={96} y={68} rotate={0} fill={dark} wide />
      <ellipse cx="118" cy="58" rx="11" ry="18" fill={light} />
      <circle cx="146" cy="42" r="11" fill={light} />
    </>
  ),
  "cem-quilos": (
    <>
      <Body x={100} y={70} rotate={0} fill={dark} wide />
      <Body x={118} y={42} rotate={8} fill={light} />
    </>
  ),
  "guarda-fechada": (
    <>
      <Body x={108} y={58} rotate={-70} fill={dark} />
      <path d="M78 78c18 22 52 24 70 6" fill="none" stroke={light} strokeWidth="10" strokeLinecap="round" />
      <path d="M86 86c8 16 36 22 54 8" fill="none" stroke={light} strokeWidth="8" strokeLinecap="round" />
      <circle cx="62" cy="78" r="11" fill={light} />
    </>
  ),
  meia: (
    <>
      <Body x={112} y={46} rotate={-16} fill={dark} />
      <Body x={96} y={74} rotate={8} fill={light} wide />
      <path d="M78 70c8-18 22-22 30-8" fill="none" stroke={light} strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  "guarda-aberta": (
    <>
      <Body x={132} y={58} rotate={-78} fill={dark} />
      <circle cx="58" cy="78" r="11" fill={light} />
      <path d="M68 76c26-8 40-28 58-34" fill="none" stroke={light} strokeWidth="8" strokeLinecap="round" />
      <path d="M70 84c30 0 48-16 62-18" fill="none" stroke={light} strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  "em-pe": (
    <>
      <Body x={70} y={62} rotate={78} fill={light} />
      <Body x={128} y={62} rotate={-78} fill={dark} />
    </>
  ),
  movimento: (
    <>
      <circle cx="48" cy="46" r="11" fill={light} />
      <ellipse cx="78" cy="62" rx="28" ry="13" transform="rotate(-28 78 62)" fill={light} />
      <path d="M96 70c28 18 52 10 70-16" fill="none" stroke={dark} strokeWidth="3" strokeDasharray="5 5" />
    </>
  ),
};

function Body({
  x,
  y,
  rotate,
  fill,
  wide,
}: {
  x: number;
  y: number;
  rotate: number;
  fill: string;
  wide?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <ellipse cx="0" cy="0" rx={wide ? 46 : 38} ry="14" fill={fill} />
      <circle cx={wide ? -40 : -32} cy="-8" r="11" fill={fill} />
    </g>
  );
}
