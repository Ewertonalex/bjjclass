import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Row } from "../components/Cards";
import { BeltCloth, usePageTitle } from "../components/Chrome";
import { useSession } from "../context/Session";
import { beltMeta, categoryMeta, getTechnique, kimonoLabel, neighbors, techniques, trails } from "../data/catalog";
import { positionMeta, sideLabel } from "../data/positions";

export function TechniquePage() {
  const { id } = useParams();
  const technique = id ? getTechnique(id) : undefined;
  usePageTitle(technique?.title ?? "Aula");
  const { session, toggleFavorite, toggleStudied, markRecent } = useSession();

  useEffect(() => {
    if (technique) markRecent(technique.id);
  }, [technique, markRecent]);

  if (!technique) {
    return (
      <div className="page">
        <div className="shell empty">
          <h1>Essa posição não está na biblioteca.</h1>
          <Link className="btn btn-primary" to="/biblioteca">
            Voltar para a biblioteca
          </Link>
        </div>
      </div>
    );
  }

  const category = categoryMeta[technique.category];
  const saved = session.favorites.includes(technique.id);
  const studied = session.studied.includes(technique.id);
  const around = neighbors(technique);
  const related = techniques.filter((item) => item.category === technique.category && item.id !== technique.id).slice(0, 8);
  const trailBelt = session.belt === "todas" ? "branca" : session.belt;
  const trail = trails[trailBelt];
  const trailIndex = trail.indexOf(technique.id);
  const nextTrailId = trailIndex >= 0 ? trail[trailIndex + 1] : undefined;
  const nextTrail = nextTrailId ? getTechnique(nextTrailId) : undefined;
  const needsCare = technique.category === "finalizacao" || technique.category === "escape" || technique.id === "single-leg";

  return (
    <article className="page watch">
      <div className="shell">
        <p className="crumbs">
          <Link to="/biblioteca">Biblioteca</Link>
          <span>/</span>
          <Link to={`/biblioteca?posicao=${technique.position}&faixa=todas`}>
            {positionMeta[technique.position].label}
          </Link>
          <span>/</span>
          <Link to={`/biblioteca?tipo=${technique.category}`}>{category.label}</Link>
        </p>

        <div className="watch-grid">
          <div>
            <div className="player">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${technique.youtubeId}?rel=0&modestbranding=1`}
                title={technique.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <header className="watch-title">
              <div className="card-meta">
                <span>{positionMeta[technique.position].label}</span>
                <span className="dot" />
                <span>{sideLabel[technique.side]}</span>
                <span className="dot" />
                <span>{category.label}</span>
                <span className="dot" />
                <span>A partir da {beltMeta[technique.minBelt].label.toLowerCase()}</span>
                <span className="dot" />
                <span>{kimonoLabel[technique.kimono]}</span>
                <span className="dot" />
                <span>{technique.duration}</span>
              </div>
              <h1>{technique.title}</h1>
              <p>{technique.summary}</p>
              {technique.englishAudio ? (
                <p className="audio-note">O áudio desta aula está em inglês. O passo a passo ao lado está em português.</p>
              ) : null}
              <div className="watch-actions">
                <button className={studied ? "btn btn-primary" : "btn btn-ghost"} onClick={() => toggleStudied(technique.id)}>
                  {studied ? "Estudada" : "Marcar como estudada"}
                </button>
                <button className="btn btn-ghost" onClick={() => toggleFavorite(technique.id)}>
                  {saved ? "Salva no seu tatame" : "Salvar"}
                </button>
                <a
                  className="btn btn-ghost"
                  href={`https://www.youtube.com/watch?v=${technique.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Abrir no YouTube
                </a>
              </div>
            </header>

            <section className="steps">
              <div className="band-head tight">
                <div>
                  <p className="kicker">Passo a passo</p>
                  <h2>Acompanhe o vídeo com esta sequência.</h2>
                </div>
              </div>
              <ol>
                {technique.steps.map((step, index) => (
                  <li key={step}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="watch-side">
            <div className="cue-box">
              <p className="kicker">Gatilho</p>
              <strong>{technique.cue}</strong>
            </div>
            <section>
              <p className="kicker">Quando usar</p>
              <p>{technique.when}</p>
            </section>
            <section>
              <p className="kicker">O que quebra a técnica</p>
              <ul>
                {technique.mistakes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section className="meta-box">
              <p>
                <BeltCloth belt={technique.minBelt} /> A partir da {beltMeta[technique.minBelt].label.toLowerCase()}
              </p>
              <p>
                {positionMeta[technique.position].label} · {sideLabel[technique.side]}
              </p>
              <p>Aula de {technique.channel}, no YouTube.</p>
              <p>O Studio não substitui o professor da sua academia.</p>
            </section>
            {needsCare ? (
              <p className="care">
                No treino, finalização e queda terminam no tap ou no controle. Pare se sentir dor aguda na articulação.
              </p>
            ) : null}
            {nextTrail ? (
              <Link className="next-trail" to={`/tecnica/${nextTrail.id}`}>
                <span>Próxima da trilha</span>
                <strong>{nextTrail.title}</strong>
              </Link>
            ) : null}
          </aside>
        </div>

        <nav className="neighbors" aria-label="Aulas vizinhas">
          {around.prev ? (
            <Link to={`/tecnica/${around.prev.id}`}>
              <span>Anterior</span>
              <strong>{around.prev.title}</strong>
            </Link>
          ) : (
            <span />
          )}
          {around.next ? (
            <Link to={`/tecnica/${around.next.id}`}>
              <span>Próxima</span>
              <strong>{around.next.title}</strong>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>

      <Row
        kicker={category.label}
        title="Continua nesta família"
        action={{ href: `/biblioteca?tipo=${technique.category}&faixa=todas`, label: "Ver todas" }}
        items={related}
      />
    </article>
  );
}
