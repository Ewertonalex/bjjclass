import { useState } from "react";
import { Link } from "react-router-dom";
import { BeltCloth, usePageTitle } from "../components/Chrome";
import { useSession } from "../context/Session";
import { beltMeta, beltOrder, getTechnique, techniques, trails } from "../data/catalog";
import type { Belt, BeltMode } from "../types";

export function Profile() {
  usePageTitle("Meu tatame");
  const { session, setName, setBelt, setMode, reset } = useSession();
  const [name, setDraft] = useState(session.name);
  const favorites = session.favorites.map((id) => getTechnique(id)).filter((item) => item !== undefined);
  const recent = session.recent.map((id) => getTechnique(id)).filter((item) => item !== undefined);
  const trailBelt: Belt = session.belt === "todas" ? "branca" : session.belt;
  const trail = trails[trailBelt];
  const studiedTrail = trail.filter((id) => session.studied.includes(id)).length;

  return (
    <div className="page">
      <div className="shell profile">
        <header className="page-head">
          <p className="kicker">Sessão neste aparelho</p>
          <h1>{session.name ? `Tatame de ${session.name.split(" ")[0]}` : "Meu tatame"}</h1>
          <p>A faixa que você marca aqui filtra a biblioteca. Nada disso sai do navegador.</p>
        </header>

        <section className="profile-card">
          <label className="name-field">
            Nome
            <input
              value={name}
              maxLength={32}
              placeholder="Como te chamam no tatame"
              onChange={(event) => setDraft(event.target.value)}
              onBlur={() => setName(name)}
            />
          </label>

          <div className="profile-stats">
            <div>
              <strong>{session.studied.length}</strong>
              <span>estudadas</span>
            </div>
            <div>
              <strong>{favorites.length}</strong>
              <span>salvas</span>
            </div>
            <div>
              <strong>
                {studiedTrail}/{trail.length}
              </strong>
              <span>da trilha</span>
            </div>
            <div>
              <strong>{techniques.length}</strong>
              <span>no acervo</span>
            </div>
          </div>
        </section>

        <section>
          <div className="band-head tight">
            <div>
              <p className="kicker">Faixa</p>
              <h2>O que a biblioteca mostra.</h2>
            </div>
          </div>
          <div className="belts">
            {beltOrder.map((belt) => (
              <button key={belt} className={session.belt === belt ? "is-on" : ""} onClick={() => setBelt(belt)}>
                <span className={`belt-cloth belt-${belt}`} />
                <span>
                  <strong>{beltMeta[belt].label}</strong>
                  <small>{session.belt === belt ? "Faixa ativa" : "Usar esta faixa"}</small>
                </span>
              </button>
            ))}
            <button className={session.belt === "todas" ? "is-on" : ""} onClick={() => setBelt("todas")}>
              <span className="belt-cloth belt-all" />
              <span>
                <strong>Todas as faixas</strong>
                <small>Sem filtro</small>
              </span>
            </button>
          </div>
          {session.belt !== "todas" ? (
            <div className="chips mode-chips">
              {(
                [
                  ["ate", "Até esta faixa, com a base que veio antes"],
                  ["exata", "Só o que estreia nesta faixa"],
                ] as [BeltMode, string][]
              ).map(([mode, label]) => (
                <button key={mode} className={session.mode === mode ? "is-on" : ""} onClick={() => setMode(mode)}>
                  {label}
                </button>
              ))}
            </div>
          ) : null}
        </section>

        <section className="profile-lists">
          <List title="Salvas" empty="Nenhuma aula salva ainda." items={favorites} />
          <List title="Vistas por último" empty="Abra uma aula para ela aparecer aqui." items={recent} />
        </section>

        <button
          className="text-danger"
          onClick={() => {
            if (window.confirm("Apagar a faixa, os salvos e o que você marcou como estudado neste aparelho?")) {
              reset();
              setDraft("");
            }
          }}
        >
          Limpar sessão deste aparelho
        </button>
      </div>
    </div>
  );
}

function List({
  title,
  empty,
  items,
}: {
  title: string;
  empty: string;
  items: { id: string; title: string; minBelt: Belt; duration: string }[];
}) {
  return (
    <section>
      <h2>{title}</h2>
      {items.length === 0 ? (
        <p className="muted">{empty}</p>
      ) : (
        <ul className="plain-list">
          {items.map((item) => (
            <li key={item.id}>
              <Link to={`/tecnica/${item.id}`}>
                <BeltCloth belt={item.minBelt} />
                <strong>{item.title}</strong>
                <em>{item.duration}</em>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
