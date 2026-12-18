import { useEffect, useState } from "react";
import { StudioMark } from "./StudioMark";

type Phase = "studio" | "oss" | "leave" | "done";

export function Welcome() {
  const [phase, setPhase] = useState<Phase>("studio");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const studio = reduce ? 280 : 1500;
    const oss = reduce ? 220 : 460;
    const leave = reduce ? 180 : 340;
    const timers = [
      window.setTimeout(() => setPhase("oss"), studio),
      window.setTimeout(() => setPhase("leave"), studio + oss),
      window.setTimeout(() => setPhase("done"), studio + oss + leave),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`welcome welcome-${phase}`} role="status" aria-label="Abrindo o Studio BJJ Class">
      <div className="welcome-cluster">
        <StudioMark />
        <div className="welcome-load" aria-hidden="true">
          <span />
        </div>
      </div>
      <img className="oss-mark" src="/oss.png?v=2" alt="" />
    </div>
  );
}
