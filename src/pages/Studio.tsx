import { studio } from "../data/studio";
import { usePageTitle } from "../components/Chrome";

function InstagramMark() {
  return (
    <svg className="ig-mark" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.4" cy="6.6" r="1.05" fill="currentColor" />
    </svg>
  );
}

export function Studio() {
  usePageTitle("O Studio");
  return (
    <div className="page">
      <Visit />
    </div>
  );
}

export function Visit({ embedded = false }: { embedded?: boolean }) {
  return (
    <section className={embedded ? "band" : undefined} id="venha-conhecer">
      <div className="shell">
        <header className={embedded ? "band-head" : "page-head"}>
          <div>
            <p className="kicker">Checkmat Altiplano · João Pessoa</p>
            {embedded ? <h2>Venha conhecer.</h2> : <h1>Venha conhecer.</h1>}
            {!embedded ? (
              <p>
                O tatame fica no Altiplano Cabo Branco. A biblioteca daqui é o estudo. A aula acontece com o sensei.
              </p>
            ) : null}
          </div>
        </header>

        <div className="visit-grid">
          <article className="visit-card visit-about">
            <p className="kicker">Sobre</p>
            <h3>{studio.name}</h3>
            <p>
              Academia de jiu-jitsu no Altiplano Cabo Branco, em João Pessoa. A equipe é Checkmat. Esta página organiza
              o estudo de graça. O treino de verdade é no tatame.
            </p>
            <div className="visit-links">
              <a className="ig-link" href={studio.instagram} target="_blank" rel="noreferrer">
                <InstagramMark />
                <span>{studio.instagramHandle}</span>
              </a>
            </div>
          </article>

          <article className="visit-card visit-sensei">
            <p className="kicker">Sensei</p>
            <h3>{studio.sensei}</h3>
            <p>Professor do Studio BJJ Class. O horário da aula você confirma com ele ou no Instagram.</p>
            <div className="visit-links">
              <a className="ig-link" href={studio.senseiInstagram} target="_blank" rel="noreferrer">
                <InstagramMark />
                <span>{studio.senseiHandle}</span>
              </a>
            </div>
          </article>

          <article className="visit-card visit-place">
            <div>
              <p className="kicker">Localização</p>
              <h3>{studio.neighborhood}</h3>
              <address>
                {studio.street}
                <br />
                {studio.city}
              </address>
              <div className="visit-links">
                <a href={studio.maps} target="_blank" rel="noreferrer">
                  Como chegar
                </a>
                <a href={studio.google} target="_blank" rel="noreferrer">
                  Studio no Google
                </a>
                <a href={`tel:${studio.phoneTel}`}>{studio.phoneDisplay}</a>
              </div>
            </div>
            <div className="visit-map">
              <iframe
                title="Mapa do Studio BJJ Class no Google Maps"
                src={studio.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </article>
        </div>

        <div className="visit-actions">
          <a className="btn btn-primary ig-link" href={studio.instagram} target="_blank" rel="noreferrer">
            <InstagramMark />
            Instagram {studio.instagramHandle}
          </a>
          <a className="btn btn-ghost" href={studio.maps} target="_blank" rel="noreferrer">
            Venha treinar
          </a>
        </div>
      </div>
    </section>
  );
}
