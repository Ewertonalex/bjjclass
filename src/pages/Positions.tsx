import { Link } from "react-router-dom";
import { PositionMark } from "../components/PositionMark";
import { usePageTitle } from "../components/Chrome";
import { techniques } from "../data/catalog";
import { positionMeta, positionOrder, sideLabel } from "../data/positions";
import type { Side } from "../types";

const tones: Record<string, string> = {
  dominante: "Quem está por cima manda",
  neutra: "Ainda dá jogo dos dois lados",
  base: "Antes da posição",
};

export function Positions() {
  usePageTitle("Posições");

  return (
    <div className="page">
      <div className="shell">
        <header className="page-head">
          <p className="kicker">Hierarquia do rola</p>
          <h1>Onde você está muda o que você faz.</h1>
          <p>
            Costas e montada pedem controle. Guarda ainda é ataque. Por baixo do 100kg, a primeira tarefa é criar
            espaço. Escolhe o lugar da luta e a biblioteca abre só ali.
          </p>
        </header>

        <ol className="ladder">
          {positionOrder.map((id) => {
            const meta = positionMeta[id];
            const related = techniques.filter((item) => item.position === id);
            const sides = (["cima", "baixo", "neutro"] as Side[]).filter((side) =>
              related.some((item) => item.side === side),
            );
            return (
              <li key={id}>
                <Link to={`/biblioteca?posicao=${id}&faixa=todas`} className={`ladder-card tone-${meta.tone}`}>
                  <PositionMark id={id} />
                  <div>
                    <p className="kicker">
                      {meta.rank === "00" ? "Base" : `Posto ${meta.rank}`} · {tones[meta.tone]}
                    </p>
                    <h2>{meta.label}</h2>
                    <p>{meta.text}</p>
                    <p className="ladder-goal">{meta.goal}</p>
                    <div className="ladder-sides">
                      {sides.map((side) => (
                        <span key={side}>
                          {sideLabel[side]} · {related.filter((item) => item.side === side).length}
                        </span>
                      ))}
                    </div>
                  </div>
                  <strong>{related.length} aulas</strong>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
