import { useEffect, useState } from "react";
import { useSession } from "../context/Session";

const DISMISS_KEY = "studio-bjj-install-dismissed";

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

function standalone() {
  const nav = navigator as Navigator & { standalone?: boolean };
  return window.matchMedia("(display-mode: standalone)").matches || nav.standalone === true;
}

export function InstallHint() {
  const { session } = useSession();
  const [ios, setIos] = useState(false);
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!session.onboarded) return;
    if (localStorage.getItem(DISMISS_KEY) === "1") return;
    if (standalone()) return;

    const apple = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const phone = apple || /android/i.test(navigator.userAgent);
    if (!phone) return;

    if (apple) {
      setIos(true);
      setOpen(true);
      return;
    }

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
      setOpen(true);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, [session.onboarded]);

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, "1");
    setOpen(false);
  }

  async function install() {
    if (!promptEvent) return;
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    setPromptEvent(null);
    if (choice.outcome === "accepted") dismiss();
    else setOpen(false);
  }

  if (!open) return null;

  return (
    <aside className="install-banner" role="dialog" aria-label="Instalar o Studio BJJ Class">
      <img src="/icon-192.png" alt="" />
      <div>
        <strong>Instalar o Studio</strong>
        <p>
          {ios
            ? "No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início. A faixa e as aulas salvas continuam neste aparelho."
            : "Abre como um app, direto da tela inicial. A faixa e as aulas salvas continuam neste aparelho."}
        </p>
      </div>
      <div className="install-actions">
        {ios ? null : (
          <button className="btn btn-primary" onClick={install}>
            Instalar
          </button>
        )}
        <button className="btn btn-ghost" onClick={dismiss}>
          Agora não
        </button>
      </div>
    </aside>
  );
}
