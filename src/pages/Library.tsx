import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Card } from "../components/Cards";
import { usePageTitle } from "../components/Chrome";
import { useSession } from "../context/Session";
import { beltMeta, beltOrder, categoryMeta, categoryOrder, techniques } from "../data/catalog";
import { levelMeta, positionMeta, positionOrder } from "../data/positions";
import { matchesBelt, matchesKimono, matchesLevel, matchesPosition, matchesQuery } from "../lib/filter";
import type { BeltChoice, BeltMode, Category, Kimono, Level, PositionId } from "../types";

const kimonoFilters: { id: "todos" | Exclude<Kimono, "ambos">; label: string }[] = [
  { id: "todos", label: "Gi e no-gi" },
  { id: "gi", label: "Com kimono" },
  { id: "nogi", label: "Sem kimono" },
];

export function Library() {
  usePageTitle("Biblioteca");
  const { session } = useSession();
  const [params, setParams] = useSearchParams();

  const busca = params.get("busca") ?? "";
  const tipo = params.get("tipo");
  const category = categoryOrder.includes(tipo as Category) ? (tipo as Category) : null;
  const faixaParam = params.get("faixa");
  const faixaIsKnown = beltOrder.some((belt) => belt === faixaParam);
  const faixa: BeltChoice = faixaParam === "todas" || faixaIsKnown ? (faixaParam as BeltChoice) : session.belt;
  const modoParam = params.get("modo");
  const modo: BeltMode = modoParam === "exata" || modoParam === "ate" ? modoParam : session.mode;
  const kimonoParam = params.get("kimono");
  const kimono = kimonoParam === "gi" || kimonoParam === "nogi" ? kimonoParam : "todos";
  const posicaoParam = params.get("posicao");
  const position = positionOrder.includes(posicaoParam as PositionId) ? (posicaoParam as PositionId) : null;
  const nivelParam = params.get("nivel");
  const nivel: Level | null =
    nivelParam === "iniciante" || nivelParam === "intermediario" || nivelParam === "avancado" ? nivelParam : null;

  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (!value) next.delete(key);
    else next.set(key, value);
    if (key === "nivel" && value) next.delete("faixa");
    if (key === "faixa") next.delete("nivel");
    setParams(next, { replace: true });
  }

  const items = useMemo(() => {
    return techniques.filter((item) => {
      if (category && item.category !== category) return false;
      if (!matchesPosition(item, position)) return false;
      if (nivel) {
        if (!matchesLevel(item, nivel)) return false;
      } else if (!matchesBelt(item, faixa, modo)) return false;
      if (!matchesKimono(item, kimono)) return false;
      if (!matchesQuery(item, busca)) return false;
      return true;
    });
  }, [busca, category, faixa, kimono, modo, nivel, position]);

  const heading = position ? positionMeta[position].label : category ? categoryMeta[category].label : "Biblioteca";
  const intro = position
    ? positionMeta[position].text
    : category
      ? categoryMeta[category].text
      : "Tudo o que o tatame pede, separado por família, por posição e por faixa.";

  return (
    <div className="page">
      <div className="shell">
        <header className="page-head">
          <p className="kicker">Acervo gratuito · {techniques.length} aulas</p>
          <h1>{heading}</h1>
          <p>{intro}</p>
        </header>

        <div className="filters">
          <label className="filter-search">
            <span>Busca</span>
            <input
              value={busca}
              placeholder="Tesoura, montada, De la Riva..."
              onChange={(event) => update("busca", event.target.value)}
            />
          </label>

          <div className="filter-block">
            <span>Nível</span>
            <div className="chips">
              <button className={!nivel ? "is-on" : ""} onClick={() => update("nivel", "")}>
                Todos
              </button>
              {(Object.keys(levelMeta) as Level[]).map((item) => (
                <button key={item} className={nivel === item ? "is-on" : ""} onClick={() => update("nivel", item)}>
                  {levelMeta[item].label}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-block">
            <span>Posição</span>
            <div className="chips">
              <button className={!position ? "is-on" : ""} onClick={() => update("posicao", "")}>
                Todas
              </button>
              {positionOrder.map((item) => (
                <button
                  key={item}
                  className={position === item ? "is-on" : ""}
                  onClick={() => update("posicao", item)}
                >
                  {positionMeta[item].label}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-block">
            <span>Família</span>
            <div className="chips">
              <button className={!category ? "is-on" : ""} onClick={() => update("tipo", "")}>
                Todas
              </button>
              {categoryOrder.map((item) => (
                <button
                  key={item}
                  className={category === item ? "is-on" : ""}
                  onClick={() => update("tipo", item)}
                >
                  {categoryMeta[item].label}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-block">
            <span>Faixa</span>
            <div className="chips">
              <button className={!nivel && faixa === "todas" ? "is-on" : ""} onClick={() => update("faixa", "todas")}>
                Todas
              </button>
              {beltOrder.map((belt) => (
                <button
                  key={belt}
                  className={!nivel && faixa === belt ? "is-on" : ""}
                  onClick={() => update("faixa", belt)}
                >
                  {beltMeta[belt].short}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-block">
            <span>Recorte</span>
            <div className="chips">
              <button
                className={modo === "ate" ? "is-on" : ""}
                disabled={faixa === "todas"}
                onClick={() => update("modo", "ate")}
              >
                Até esta faixa
              </button>
              <button
                className={modo === "exata" ? "is-on" : ""}
                disabled={faixa === "todas"}
                onClick={() => update("modo", "exata")}
              >
                Só desta faixa
              </button>
              {kimonoFilters.map((item) => (
                <button
                  key={item.id}
                  className={kimono === item.id ? "is-on" : ""}
                  onClick={() => update("kimono", item.id === "todos" ? "" : item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="result-count">
          {items.length} {items.length === 1 ? "aula" : "aulas"}
          {nivel ? ` · ${levelMeta[nivel].label}` : faixa !== "todas" ? ` · ${beltMeta[faixa].label}` : ""}
          {!nivel && session.belt !== "todas" && faixa === session.belt && !faixaParam ? " · faixa do seu perfil" : ""}
          {position ? ` · ${positionMeta[position].label}` : ""}
        </p>

        {items.length === 0 ? (
          <div className="empty">
            <h2>Nada com esse recorte.</h2>
            <p>
              {faixa === "marrom" || faixa === "preta"
                ? "Na marrom e na preta quase não estreia posição nova. O jogo é refinar o que já está até aqui."
                : "Solte um filtro ou volte para a família inteira."}
            </p>
            <button
              className="btn btn-primary"
              onClick={() => {
                const next = new URLSearchParams();
                if (category) next.set("tipo", category);
                if (position) next.set("posicao", position);
                next.set("faixa", "todas");
                setParams(next, { replace: true });
              }}
            >
              Ver sem filtro de faixa
            </button>
          </div>
        ) : (
          <div className="grid">
            {items.map((item) => (
              <Card key={item.id} technique={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
