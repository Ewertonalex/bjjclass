import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { beltMeta, categoryMeta, kimonoLabel } from "../data/catalog";
import { positionMeta } from "../data/positions";
import { useSession } from "../context/Session";
import type { Technique } from "../types";

export function Thumb({ id, alt }: { id: string; alt: string }) {
  const [src, setSrc] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);
  return (
    <img
      src={src}
      alt={alt}
      onLoad={(event) => {
        if (event.currentTarget.naturalWidth < 400 && !event.currentTarget.src.includes("hqdefault")) {
          setSrc(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
        }
      }}
      onError={() => setSrc(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`)}
    />
  );
}

export function Card({ technique }: { technique: Technique }) {
  const { session, toggleFavorite } = useSession();
  const saved = session.favorites.includes(technique.id);
  const studied = session.studied.includes(technique.id);
  const category = categoryMeta[technique.category];

  return (
    <article className="card">
      <Link to={`/tecnica/${technique.id}`} className="card-link">
        <div className="card-media">
          <Thumb id={technique.youtubeId} alt="" />
          <span className="card-time">{technique.duration}</span>
          {studied ? <span className="card-studied">Estudada</span> : null}
          <span className="card-play" aria-hidden="true">
            <i />
          </span>
        </div>
        <div className="card-body">
          <div className="card-meta">
            <span>{positionMeta[technique.position].label}</span>
            <span className="dot" />
            <span>{category.label}</span>
            <span className="dot" />
            <span>{beltMeta[technique.minBelt].short}</span>
            <span className="dot" />
            <span>{kimonoLabel[technique.kimono]}</span>
          </div>
          <h3>{technique.title}</h3>
          <p>{technique.cue}</p>
          <p className="card-channel">{technique.channel}</p>
        </div>
      </Link>
      <button
        className={saved ? "card-save is-on" : "card-save"}
        aria-label={saved ? "Remover dos salvos" : "Salvar aula"}
        aria-pressed={saved}
        onClick={() => toggleFavorite(technique.id)}
      >
        <Heart filled={saved} />
      </button>
    </article>
  );
}

export function Row({
  kicker,
  title,
  note,
  action,
  items,
}: {
  kicker?: string;
  title: string;
  note?: string;
  action?: { href: string; label: string };
  items: Technique[];
}) {
  const scroller = useRef<HTMLDivElement>(null);
  if (items.length === 0) return null;

  function move(direction: number) {
    const node = scroller.current;
    if (!node) return;
    node.scrollBy({ left: direction * Math.max(node.clientWidth * 0.8, 280), behavior: "smooth" });
  }

  return (
    <section className="band">
      <div className="shell">
        <div className="band-head">
          <div>
            {kicker ? <p className="kicker">{kicker}</p> : null}
            <h2>{title}</h2>
            {note ? <p className="band-note">{note}</p> : null}
          </div>
          <div className="band-tools">
            {action ? <Link to={action.href}>{action.label}</Link> : null}
            <button aria-label="Anterior" onClick={() => move(-1)}>
              ‹
            </button>
            <button aria-label="Próxima" onClick={() => move(1)}>
              ›
            </button>
          </div>
        </div>
        <div className="row-track" ref={scroller}>
          {items.map((item) => (
            <Card key={item.id} technique={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Heart({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 20s-7-4.4-7-9.1C5 8 6.8 6.2 9 6.2c1.3 0 2.4.6 3 1.6.6-1 1.7-1.6 3-1.6 2.2 0 4 1.8 4 4.7C19 15.6 12 20 12 20Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}
