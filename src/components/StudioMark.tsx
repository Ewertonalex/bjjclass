import { useEffect, useRef } from "react";

const layers = Array.from({ length: 16 }, (_, index) => index);

export function StudioMark() {
  const stageRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLSpanElement>(null);
  const hintRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const plate = plateRef.current;
    const glare = glareRef.current;
    if (!stage || !plate) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = {
      rx: 14,
      ry: -18,
      vx: 0,
      vy: 0,
      drag: false,
      idle: !reduce,
      lastX: 0,
      lastY: 0,
      moved: 0,
    };
    let raf = 0;

    const paint = (time: number) => {
      if (!motion.drag) {
        motion.rx += motion.vx;
        motion.ry += motion.vy;
        motion.vx *= 0.92;
        motion.vy *= 0.92;
      }
      const calm = !motion.drag && motion.idle && Math.abs(motion.vx) < 0.08 && Math.abs(motion.vy) < 0.08;
      const swayY = calm ? Math.sin(time / 1500) * 26 : 0;
      const swayX = calm ? Math.sin(time / 1900) * 8 : 0;
      const showX = motion.rx + swayX;
      const showY = motion.ry + swayY;
      plate.style.transform = `rotateX(${showX.toFixed(2)}deg) rotateY(${showY.toFixed(2)}deg)`;
      if (glare) {
        const x = 48 + Math.sin((showY * Math.PI) / 180) * 26;
        const y = 36 - Math.sin((showX * Math.PI) / 180) * 20;
        glare.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.62), rgba(255,255,255,0.08) 34%, transparent 58%)`;
      }
      raf = requestAnimationFrame(paint);
    };

    const down = (event: PointerEvent) => {
      motion.drag = true;
      motion.idle = false;
      motion.vx = 0;
      motion.vy = 0;
      motion.moved = 0;
      motion.lastX = event.clientX;
      motion.lastY = event.clientY;
      try {
        stage.setPointerCapture(event.pointerId);
      } catch {
        /* o arrasto segue mesmo se o navegador recusar a captura */
      }
      if (hintRef.current) hintRef.current.dataset.gone = "true";
    };

    const move = (event: PointerEvent) => {
      if (!motion.drag) return;
      const dx = event.clientX - motion.lastX;
      const dy = event.clientY - motion.lastY;
      motion.lastX = event.clientX;
      motion.lastY = event.clientY;
      motion.moved += Math.abs(dx) + Math.abs(dy);
      motion.ry += dx * 0.7;
      motion.rx -= dy * 0.7;
      motion.vy = dx * 0.42;
      motion.vx = -dy * 0.42;
    };

    const up = (event: PointerEvent) => {
      if (!motion.drag) return;
      motion.drag = false;
      if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
      if (motion.moved < 8) {
        motion.vy += 18;
        motion.vx += -8;
      }
      window.setTimeout(() => {
        if (!motion.drag) motion.idle = !reduce;
      }, 1400);
    };

    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    raf = requestAnimationFrame(paint);

    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div
      className="mark-stage"
      ref={stageRef}
      role="img"
      aria-label="Logo do Studio BJJ Class. Arraste para girar em qualquer direção."
    >
      <div className="mark-plate" ref={plateRef}>
        {layers.map((layer) => (
          <img
            key={layer}
            src="/logo-diamond.png"
            alt=""
            draggable={false}
            style={{ transform: `translateZ(${(layer - 8) * 1.7}px)` }}
          />
        ))}
        <span className="mark-glare" ref={glareRef} />
      </div>
      <span className="mark-hint" ref={hintRef}>
        Arraste para girar
      </span>
    </div>
  );
}
