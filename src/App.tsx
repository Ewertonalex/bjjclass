import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { Footer, Header, Onboarding } from "./components/Chrome";
import { InstallHint } from "./components/InstallHint";
import { Welcome } from "./components/Welcome";
import { SessionProvider, useSession } from "./context/Session";
import { Home } from "./pages/Home";
import { Library } from "./pages/Library";
import { Positions } from "./pages/Positions";
import { Profile } from "./pages/Profile";
import { Studio } from "./pages/Studio";
import { TechniquePage } from "./pages/Technique";

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Frame() {
  const { session } = useSession();
  return (
    <div className="app" data-belt={session.belt}>
      <div className="belt-rail" />
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/biblioteca" element={<Library />} />
          <Route path="/posicoes" element={<Positions />} />
          <Route path="/estudio" element={<Studio />} />
          <Route path="/tecnica/:id" element={<TechniquePage />} />
          <Route path="/perfil" element={<Profile />} />
          <Route
            path="*"
            element={
              <div className="page">
                <div className="shell empty">
                  <h1>Essa página não existe.</h1>
                  <Link className="btn btn-primary" to="/">
                    Voltar ao tatame
                  </Link>
                </div>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
      <InstallHint />
      <Onboarding />
      <Welcome />
    </div>
  );
}

export default function App() {
  return (
    <SessionProvider>
      <BrowserRouter>
        <ScrollTop />
        <Frame />
      </BrowserRouter>
    </SessionProvider>
  );
}
