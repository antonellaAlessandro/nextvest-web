import { useEffect, useRef, useState } from "react";
import { HELP } from "./helpContent.js";
import "./Help.css";

const selector = (id) => `[data-help="${id}"]`;

// Botón "Explicame esta pantalla" + guía paso a paso.
// Recorre los elementos marcados con data-help, los resalta de a uno
// y muestra su explicación en una tarjeta fija abajo.
export default function HelpTour({ screen }) {
  const [steps, setSteps] = useState(null); // null = cerrada
  const [index, setIndex] = useState(0);
  const [atTop, setAtTop] = useState(false);
  const nextRef = useRef(null);

  const open = steps !== null;
  const step = open ? steps[index] : null;

  function start() {
    // Solo los pasos cuyo elemento está en pantalla en este momento.
    const found = (HELP[screen] ?? []).filter((s) => document.querySelector(selector(s.id)));
    if (found.length === 0) return;
    setIndex(0);
    setSteps(found);
  }

  const close = () => setSteps(null);

  // Resalta el elemento del paso actual y lo trae a la vista.
  useEffect(() => {
    if (!step) return undefined;
    const el = document.querySelector(selector(step.id));
    let timer;
    if (el) {
      el.classList.add("help-hl");
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
      // Si el elemento queda en la mitad de abajo, la tarjeta pasa arriba para no taparlo.
      // Se mide cuando termina el desplazamiento suave.
      const place = () => {
        const r = el.getBoundingClientRect();
        setAtTop(r.top + r.height / 2 > window.innerHeight * 0.55);
      };
      if (calm) place();
      else timer = window.setTimeout(place, 450);
    }
    nextRef.current?.focus({ preventScroll: true });
    return () => {
      window.clearTimeout(timer);
      el?.classList.remove("help-hl");
    };
  }, [step]);

  // Escape cierra la guía.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const last = open && index === steps.length - 1;

  return (
    <>
      <button
        type="button"
        className="help-btn"
        onClick={start}
        aria-label="Explicame esta pantalla"
        title="Explicame esta pantalla"
      >
        ?
      </button>

      {open && (
        <div className={`help-card${atTop ? " at-top" : ""}`} role="dialog" aria-modal="true" aria-label="Guía de la pantalla">
          <div className="help-top">
            <span className="help-kicker">
              GUÍA DE LA PANTALLA · PASO {index + 1} DE {steps.length}
            </span>
            <button type="button" className="help-x" onClick={close} aria-label="Cerrar la guía">
              ×
            </button>
          </div>
          <div className="help-body" key={index}>
            <h2>{step.title}</h2>
            <p>{step.body}</p>
          </div>
          <div className="help-foot">
            <button type="button" className="help-skip" onClick={close}>
              Omitir
            </button>
            <div className="help-nav">
              {index > 0 && (
                <button type="button" className="btn btn-ghost" onClick={() => setIndex(index - 1)}>
                  Anterior
                </button>
              )}
              <button
                type="button"
                className="btn btn-primary"
                ref={nextRef}
                onClick={() => (last ? close() : setIndex(index + 1))}
              >
                {last ? "Entendido" : "Siguiente"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
