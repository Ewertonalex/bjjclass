import { Link } from "react-router-dom";
import { Row, Thumb } from "../components/Cards";
import { StudioMark } from "../components/StudioMark";
import { BeltCloth, usePageTitle } from "../components/Chrome";
import { PositionMark } from "../components/PositionMark";
import { useSession } from "../context/Session";
import {
  beltMeta,
  beltOrder,
  categoryMeta,
  categoryOrder,
  featuredId,
  getTechnique,
  situations,
  techniques,
  trails,
  trendingIds,
} from "../data/catalog";
import { positionMeta, positionOrder } from "../data/positions";
import { matchesBelt } from "../lib/filter";
import { Visit } from "./Studio";
import type { Belt } from "../types";

export function Home() {
  usePageTitle("Início");
  const { session, setBelt } = useSession();
  const featured = getTechnique(featuredId)!;
  const trending = trendingIds.map((id) => getTechnique(id)!);
  const recent = session.recent.map((id) => getTechnique(id)).filter((item) => item !== undefined);
  const trailBelt: Belt = session.belt === "todas" ? "branca" : session.belt;
  const trail = trails[trailBelt].map((id) => getTechnique(id)!);
  const studiedInTrail = trail.filter((item) => session.studied.includes(item.id)).length;
  const spotlight = recent[0] ?? featured;
  const returning = Boolean(recent[0]);

  return (
    <>
      <section className="billboard">
        <Thumb id={spotlight.youtubeId} alt="" />
        <div className="billboard-shade" />
        <div className="shell billboard-layout">
          <div className="billboard-copy">
            <p className="kicker">
              {returning ? "Continuar" : "Em destaque"} · {categoryMeta[spotlight.category].label} · {spotlight.duration}
            </p>
            <h1>{spotlight.title}</h1>
            <p className="lede">{spotlight.cue}</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to={`/tecnica/${spotlight.id}`}>
                <span className="btn-play" aria-hidden="true" />
                Assistir
              </Link>
              <Link className="btn btn-ghost" to="/biblioteca">
                Biblioteca
              </Link>
            </div>
          </div>
          <div className="billboard-mark">
            <StudioMark />
          </div>
        </div>
      </section>

      <section className="belt-strip">
        <div className="shell">
          <div className="band-head tight">
            <div>
              <p className="kicker">Sua faixa</p>
              <h2>Marca a faixa. A biblioteca filtra.</h2>
            </div>
          </div>
          <div className="belts">
            {beltOrder.map((belt) => (
              <button
                key={belt}
                className={session.belt === belt ? "is-on" : ""}
                onClick={() => setBelt(belt)}
              >
                <span className={`belt-cloth belt-${belt}`} />
                <span>
                  <strong>{beltMeta[belt].label}</strong>
                  <small>{session.belt === belt ? "Filtrando agora" : "Estudar esta faixa"}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <Row
        kicker="Continuar"
        title="De onde você parou"
        items={recent}
      />

      <section className="band">
        <div className="shell">
          <div className="band-head">
            <div>
              <p className="kicker">Trilha · {beltMeta[trailBelt].label}</p>
              <h2>
                {session.belt === "marrom" || session.belt === "preta"
                  ? "Refinar, não colecionar."
                  : "O caminho desta faixa."}
              </h2>
            </div>
            <p className="trail-count">
              {studiedInTrail} de {trail.length} estudadas
            </p>
          </div>
          <ol className="trail">
            {trail.map((item, index) => {
              const done = session.studied.includes(item.id);
              return (
                <li key={item.id} className={done ? "is-done" : ""}>
                  <Link to={`/tecnica/${item.id}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <BeltCloth belt={item.minBelt} />
                    <strong>{item.title}</strong>
                    <em>{done ? "Estudada" : `Semana ${index + 1} · ${item.duration}`}</em>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <div className="band-head">
            <div>
              <p className="kicker">Hierarquia</p>
              <h2>Onde você está muda a aula.</h2>
            </div>
            <Link to="/posicoes">Ver as posições</Link>
          </div>
          <div className="hierarchy">
            {positionOrder.map((id) => {
              const count = techniques.filter(
                (item) => item.position === id && matchesBelt(item, session.belt, session.mode),
              ).length;
              return (
                <Link key={id} to={`/biblioteca?posicao=${id}`} className={`hier-card tone-${positionMeta[id].tone}`}>
                  <PositionMark id={id} />
                  <strong>{positionMeta[id].label}</strong>
                  <em>
                    {count} {count === 1 ? "aula" : "aulas"}
                  </em>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Row
        kicker="Em alta no tatame"
        title="As que mais destravam o rola"
        action={{ href: "/biblioteca", label: "Ver a biblioteca" }}
        items={trending}
      />

      {categoryOrder.map((category) => {
        const info = categoryMeta[category];
        const items = techniques.filter(
          (item) => item.category === category && matchesBelt(item, session.belt, session.mode),
        );
        return (
          <Row
            key={category}
            kicker={info.kicker}
            title={info.label}
            note={info.text}
            action={{ href: `/biblioteca?tipo=${category}&faixa=todas`, label: "Família inteira" }}
            items={items}
          />
        );
      })}

      <section className="band">
        <div className="shell">
          <div className="band-head">
            <div>
              <p className="kicker">Travou no rola</p>
              <h2>A situação primeiro. A técnica depois.</h2>
            </div>
          </div>
          <div className="situations">
            {situations.map((item, index) => {
              const technique = getTechnique(item.techniqueId)!;
              return (
                <Link key={item.id} to={`/tecnica/${technique.id}`} className="situation">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                  <em>{technique.title}</em>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band method">
        <div className="shell">
          <div className="band-head">
            <div>
              <p className="kicker">Como estudar</p>
              <h2>Quatro passos, depois o treino.</h2>
            </div>
          </div>
          <div className="method-grid">
            {[
              ["Observar", "Reconheça a posição antes de inventar movimento. Montada é montada. Meia é meia."],
              ["Interpretar", "Veja o que a posição pede: espaço, peso ou ângulo. O gatilho da aula cabe numa frase."],
              ["Decidir", "Escolha uma resposta só. Quem tenta três técnicas ao mesmo tempo não faz nenhuma."],
              ["Repetir", "Volte no vídeo, marque como estudada e teste aquele detalhe no próximo rola."],
            ].map(([title, text], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Visit embedded />

      <section className="closing">
        <div className="shell closing-box">
          <div>
            <p className="kicker">No seu aparelho</p>
            <h2>Abre de novo amanhã. A faixa continua aqui.</h2>
          </div>
          <Link className="btn btn-primary" to="/biblioteca">
            Entrar na biblioteca
          </Link>
        </div>
      </section>
    </>
  );
}
