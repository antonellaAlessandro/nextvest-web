import { Link, useOutletContext } from "react-router-dom";
import { STAGES, TOTAL_STAGES } from "../learning/content.js";
import "./Learn.css";

function Lock() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2.5" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12l4 4 10-10" />
    </svg>
  );
}

export default function Learn() {
  const { learning } = useOutletContext();

  if (!learning) {
    return <p className="lr-muted">No pudimos cargar tu ruta de aprendizaje. Probá de nuevo en un rato.</p>;
  }

  const done = learning.completedStages ?? [];
  const count = done.length;
  const nextStage = STAGES.find((s) => !done.includes(s.n));
  const allDone = count === TOTAL_STAGES;
  const failedBefore = learning.attempts > 0 && !learning.examPassed;

  let cta;
  if (learning.enabled) cta = { to: "/app/mercado", label: "Ir al mercado" };
  else if (allDone) cta = { to: "/app/aprender/examen", label: "Rendir el examen" };
  else cta = { to: `/app/aprender/etapa/${nextStage.n}`, label: count === 0 ? "Empezar la etapa 1" : `Continuar con la etapa ${nextStage.n}` };

  return (
    <div className="lr">
      <section className="lr-hero">
        <div className="lr-hero-text">
          <span className="lr-kicker">{learning.enabled ? "RUTA COMPLETA" : "ETAPAS COMPLETAS"}</span>
          <div className="lr-count">
            <b className="num">{count}</b>
            <span>de {TOTAL_STAGES}</span>
          </div>
          <div className="lr-bar" aria-hidden="true">
            <span style={{ width: `${(count / TOTAL_STAGES) * 100}%` }} />
          </div>
          {learning.enabled ? (
            <p>Ya podés comprar y vender. Si querés, repasá cualquier etapa cuando quieras.</p>
          ) : (
            <p>
              Antes de comprar y vender, recorré cinco etapas cortas. Empezás por lo que ya conocés de tu día a día y
              llegás a las inversiones.
            </p>
          )}
          {failedBefore && (
            <p className="lr-warn" role="status">
              En tu último intento sacaste {learning.lastScore} de 10 y necesitás {learning.requiredScore}. Repasá las
              etapas y volvé a rendir.
            </p>
          )}
        </div>
        <Link className="btn btn-primary lr-cta" to={cta.to}>
          {cta.label}
        </Link>
      </section>

      <section className="lr-hint">
        <span className="lr-hint-btn" aria-hidden="true">?</span>
        <p>
          Cuando entres a la app vas a ver este botón arriba a la derecha. Tocalo y te explica, paso a paso, cada
          parte de la pantalla en la que estás.
        </p>
      </section>

      <section>
        <div className="lr-axis">
          <span>Cerca de tu día a día</span>
          <i aria-hidden="true" />
          <span>Más lejos: las inversiones</span>
        </div>
        <div className="lr-stages">
          {STAGES.map((s) => {
            const isDone = done.includes(s.n);
            const open = isDone || s.n === nextStage?.n;
            const state = isDone ? "done" : open ? "open" : "locked";
            const inner = (
              <>
                <div className="lr-stage-top">
                  <span className="lr-num">{s.n}</span>
                  {isDone && <span className="lr-tag ok"><Check /> Completa</span>}
                  {state === "open" && <span className="lr-tag">Disponible</span>}
                  {state === "locked" && <span className="lr-lock"><Lock /></span>}
                </div>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
              </>
            );
            return open ? (
              <Link key={s.n} className={`lr-stage ${state}`} to={`/app/aprender/etapa/${s.n}`}>
                {inner}
              </Link>
            ) : (
              <div key={s.n} className="lr-stage locked" aria-disabled="true">
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      <section className="lr-exam">
        <span className={`lr-exam-ico${learning.examPassed ? " ok" : ""}`}>
          {allDone || learning.examPassed ? <Check /> : <Lock />}
        </span>
        <div>
          <h3>Examen final</h3>
          <p>
            {learning.examPassed
              ? "Aprobado. Comprar y Vender están habilitados."
              : `Diez preguntas. Se aprueba con ${learning.requiredScore}. Se habilita al completar las cinco etapas y desbloquea Comprar y Vender.`}
          </p>
        </div>
        {allDone && !learning.examPassed && (
          <Link className="btn btn-primary" to="/app/aprender/examen">Rendir el examen</Link>
        )}
      </section>
    </div>
  );
}
