import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { beltMeta, beltOrder, categoryMeta, categoryOrder, techniques } from "../data/catalog";
import { positionMeta } from "../data/positions";
import { studio } from "../data/studio";
import { useSession } from "../context/Session";
import { matchesQuery } from "../lib/filter";
import type { Belt, BeltChoice } from "../types";

export function BeltCloth({ belt }: { belt: Belt }) {
  const meta = beltMeta[belt];
  return (
    <span className={`cloth cloth-${belt}`} style={{ background: meta.color }} aria-hidden="true">
      {belt === "preta" ? <i /> : null}
    </span>
  );
}

export function Header() {
  const { session, setBelt } = useSession();
  const [stuck, setStuck] = useState(false);
  const [query, setQuery] = useState("");
  const [beltOpen, setBeltOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  const beltRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      if (beltRef.current && !beltRef.current.contains(event.target as Node)) setBeltOpen(false);
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) setSearchOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setBeltOpen(false);
        setSearchOpen(false);
        setMenuOpen(false);
      }
      if (event.key === "/" && !(event.target instanceof HTMLInputElement) && !(event.target instanceof HTMLTextAreaElement)) {
        event.preventDefault();
        document.getElementById("busca-geral")?.focus();
      }
    };
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const results = query.trim().length < 2 ? [] : techniques.filter((item) => matchesQuery(item, query)).slice(0, 6);
  const beltLabel = session.belt === "todas" ? "Todas as faixas" : beltMeta[session.belt].label;

  function chooseBelt(belt: BeltChoice) {
    setBelt(belt);
    setBeltOpen(false);
  }

  return (
    <header className={stuck ? "site-header is-stuck" : "site-header"}>
      <div className="shell header-bar">
        <Link to="/" className="brand" aria-label="Studio BJJ Class, início">
          <img src="/logo-checkmat.png?v=2" alt="" />
          <img src="/logo-studio.png?v=2" alt="" />
        </Link>

        <nav className="desk-nav" aria-label="Principal">
          <NavLink to="/" end>
            Início
          </NavLink>
          <NavLink to="/biblioteca">Biblioteca</NavLink>
          <NavLink to="/posicoes">Posições</NavLink>
          <NavLink to="/estudio">O Studio</NavLink>
          <NavLink to="/perfil">Meu tatame</NavLink>
        </nav>

        <div className="search" ref={searchRef}>
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              setSearchOpen(false);
              navigate(`/biblioteca?busca=${encodeURIComponent(query.trim())}`);
            }}
          >
            <input
              id="busca-geral"
              value={query}
              placeholder="Buscar posição"
              aria-label="Buscar posição"
              autoComplete="off"
              onFocus={() => setSearchOpen(true)}
              onChange={(event) => {
                setQuery(event.target.value);
                setSearchOpen(true);
              }}
            />
          </form>
          {searchOpen && results.length > 0 ? (
            <div className="search-panel" role="listbox">
              {results.map((item) => (
                <Link
                  key={item.id}
                  to={`/tecnica/${item.id}`}
                  onClick={() => setSearchOpen(false)}
                >
                  <strong>{item.title}</strong>
                  <span>
                    {positionMeta[item.position].label} · {categoryMeta[item.category].label}
                  </span>
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        <div className="belt-slot" ref={beltRef}>
          <button
            className="belt-trigger"
            aria-expanded={beltOpen}
            aria-haspopup="listbox"
            onClick={() => setBeltOpen((open) => !open)}
          >
            {session.belt !== "todas" ? <BeltCloth belt={session.belt} /> : <span className="cloth cloth-all" />}
            <span>{beltLabel}</span>
          </button>
          {beltOpen ? (
            <div className="belt-pop" role="listbox" aria-label="Escolher faixa">
              {beltOrder.map((belt) => (
                <button key={belt} onClick={() => chooseBelt(belt)} className={session.belt === belt ? "is-on" : ""}>
                  <BeltCloth belt={belt} />
                  {beltMeta[belt].label}
                </button>
              ))}
              <button onClick={() => chooseBelt("todas")} className={session.belt === "todas" ? "is-on" : ""}>
                <span className="cloth cloth-all" />
                Ver todas
              </button>
            </div>
          ) : null}
        </div>

        <button
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      {menuOpen ? (
        <div className="drawer">
          <div className="shell drawer-grid">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Início
            </Link>
            <Link to="/biblioteca" onClick={() => setMenuOpen(false)}>
              Biblioteca
            </Link>
            <Link to="/posicoes" onClick={() => setMenuOpen(false)}>
              Posições
            </Link>
            <Link to="/estudio" onClick={() => setMenuOpen(false)}>
              O Studio
            </Link>
            <Link to="/perfil" onClick={() => setMenuOpen(false)}>
              Meu tatame
            </Link>
            {categoryOrder.map((category) => (
              <Link
                key={category}
                to={`/biblioteca?tipo=${category}`}
                onClick={() => setMenuOpen(false)}
              >
                {categoryMeta[category].label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <img src="/logo-checkmat.png?v=2" alt="Checkmat Altiplano" />
          <img src="/logo-studio.png?v=2" alt="Studio BJJ Class" />
        </div>
        <div>
          <p className="footer-kicker">Biblioteca gratuita</p>
          <p>
            Guarda, passagem, raspagem, finalização e escape num lugar só. As aulas continuam nos canais de quem as
            gravou. O Studio organiza o estudo.
          </p>
          <a
            className="footer-credit"
            href="https://www.linkedin.com/in/ewertonalexander/"
            target="_blank"
            rel="noreferrer"
          >
            Produto criado por Ewerton Alexander
          </a>
          <div className="footer-links">
            <Link to="/estudio">Venha conhecer</Link>
            <a href={studio.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={studio.maps} target="_blank" rel="noreferrer">
              Localização
            </a>
            <a href={studio.senseiInstagram} target="_blank" rel="noreferrer">
              Sensei {studio.sensei}
            </a>
          </div>
        </div>
        <nav aria-label="Famílias">
          <Link to="/posicoes">Posições</Link>
          {categoryOrder.map((category) => (
            <Link key={category} to={`/biblioteca?tipo=${category}`}>
              {categoryMeta[category].label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export function Onboarding() {
  const { session, finishOnboarding } = useSession();
  const [belt, setBelt] = useState<Belt | null>(null);
  const [name, setName] = useState("");

  useEffect(() => {
    document.body.classList.toggle("is-locked", !session.onboarded);
    return () => document.body.classList.remove("is-locked");
  }, [session.onboarded]);

  if (session.onboarded) return null;

  return (
    <div className="onboarding" role="dialog" aria-modal="true" aria-labelledby="onboarding-title">
      <div className="onboarding-card">
        <div className="onboarding-logos">
          <img src="/logo-checkmat.png?v=2" alt="Checkmat Altiplano" />
          <img src="/logo-studio.png?v=2" alt="Studio BJJ Class" />
        </div>
        <p className="kicker">Antes de subir no tatame</p>
        <h2 id="onboarding-title">Qual faixa você quer estudar?</h2>
        <p className="onboarding-copy">
          A biblioteca abre na sua faixa e em tudo que veio antes. Dá para ver o acervo inteiro quando quiser. Fica
          salvo neste aparelho.
        </p>
        <div className="onboarding-belts">
          {beltOrder.map((item) => (
            <button
              key={item}
              className={belt === item ? "is-on" : ""}
              onClick={() => setBelt(item)}
              style={{ ["--belt" as string]: beltMeta[item].color }}
            >
              <BeltCloth belt={item} />
              <strong>{beltMeta[item].short}</strong>
            </button>
          ))}
        </div>
        <label className="name-field">
          Nome no tatame
          <input
            value={name}
            maxLength={32}
            placeholder="Opcional"
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <div className="onboarding-actions">
          <button className="btn btn-primary" disabled={!belt} onClick={() => belt && finishOnboarding(belt, name)}>
            Entrar na biblioteca
          </button>
          <button className="btn btn-ghost" onClick={() => finishOnboarding("todas", name)}>
            Ver todas as faixas
          </button>
        </div>
      </div>
    </div>
  );
}

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title === "Início" ? "Studio BJJ Class — Biblioteca do tatame" : `${title} — Studio BJJ Class`;
  }, [title]);
}
