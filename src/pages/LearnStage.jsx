import { Fragment, useEffect, useState } from "react";
import { Link, Navigate, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { request, getSession } from "../http.js";
import { getStage, STAGES, TOTAL_STAGES } from "../learning/content.js";
import "./Learn.css";

// Muestra en negrita lo que está entre **
function Rich({ text }) {
  return text.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>));
}

function QuickQuestion({ quick }) {
  const [picked, setPicked] = useState(null);
  const answered = picked !== null;
  const right = picked === quick.correct;

  return (
    <section className="lr-card">
      <span className="lr-kicker">PREGUNTA RÁPIDA</span>
      <h3 className="lr-q">{quick.question}</h3>
      <div className="lr-opts">
        {quick.options.map((o) => {
          const cls = !answered ? "" : o.id === quick.correct ? " good" : o.id === picked ? " bad" : "";
          return (
            <button
              type="button"
              key={o.id}
              className={`lr-opt${cls}`}
              disabled={answered && right}
              onClick={() => setPicked(o.id)}
            >
              {o.text}
            </button>
          );
        })}
      </div>
      {answered && (
        <p className={`lr-feedback ${right ? "good" : "bad"}`} role="status">
          <strong>{right ? "Correcto. " : "Todavía no. "}</strong>
          {right ? quick.explanation : "Releé la etapa y probá con otra opción."}
        </p>
      )}
    </section>
  );
}

export default function LearnStage() {
  const { n } = useParams();
  const navigate = useNavigate();
  const { learning, profile, reloadLearning } = useOutletContext();
  const userId = getSession()?.id;

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Al entrar a una etapa se vuelve a leer el estado de la ruta (por ejemplo, al volver del test de perfil).
  useEffect(() => {
    reloadLearning();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  const stage = getStage(n);
  if (!stage) return <Navigate to="/app/aprender" replace />;
  if (!learning) return <p className="lr-muted">No pudimos cargar tu ruta de aprendizaje.</p>;

  const done = learning.completedStages ?? [];
  const isDone = done.includes(stage.n);
  const unlocked = isDone || stage.n === 1 || done.includes(stage.n - 1);

  if (!unlocked) {
    return (
      <div className="lr-card lr-narrow">
        <h3>Esta etapa todavía está bloqueada</h3>
        <p className="lr-muted">Completá primero la etapa {stage.n - 1}.</p>
        <Link className="btn btn-primary" to="/app/aprender">Volver a mi ruta</Link>
      </div>
    );
  }

  const hasProfile = Boolean(profile) || learning.profileDone;
  const needsTest = stage.needsProfile && !hasProfile;

  async function complete() {
    setSaving(true);
    setError("");
    try {
      await request(`/api/learning/user/${userId}/stages/${stage.n}/complete`, { method: "POST" });
      await reloadLearning();
      navigate(stage.n === TOTAL_STAGES ? "/app/aprender/examen" : `/app/aprender/etapa/${stage.n + 1}`);
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="lr-stage-page">
      <Link className="lr-back" to="/app/aprender">← Mi ruta de aprendizaje</Link>

      <header>
        <span className="lr-kicker">ETAPA {stage.n} DE {TOTAL_STAGES}</span>
        <h2 className="lr-title">{stage.title}</h2>
        <div className="lr-steps" aria-hidden="true">
          {STAGES.map((s) => (
            <span key={s.n} className={done.includes(s.n) || s.n === stage.n ? "on" : ""} />
          ))}
        </div>
      </header>

      {stage.previously && <p className="lr-prev">{stage.previously}</p>}

      <article className="lr-card">
        <p className="lr-intro">{stage.intro}</p>
        {stage.sections.map((s) => (
          <div key={s.title} className="lr-sec">
            <h3>{s.title}</h3>
            {s.text && <p><Rich text={s.text} /></p>}
            {s.items && (
              <ul>
                {s.items.map((it) => (
                  <li key={it.term}>
                    <strong>{it.term}:</strong> {it.text}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </article>

      <aside className="lr-nv">
        <span className="lr-kicker">EN NEXTVEST</span>
        <p><Rich text={stage.nextvest} /></p>
      </aside>

      {stage.takeaways && (
        <section className="lr-take">
          <span className="lr-kicker">LO QUE TE LLEVÁS</span>
          <ul>
            {stage.takeaways.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
      )}

      {stage.quick && <QuickQuestion key={stage.n} quick={stage.quick} />}

      {stage.next && (
        <section className="lr-next">
          <span className="lr-kicker">LO QUE SIGUE</span>
          <p>{stage.next}</p>
        </section>
      )}

      {error && <p className="lr-error" role="alert">{error}</p>}

      <footer className="lr-foot">
        {stage.n > 1 ? (
          <Link className="btn btn-ghost" to={`/app/aprender/etapa/${stage.n - 1}`}>Anterior</Link>
        ) : (
          <span />
        )}

        {isDone ? (
          <Link
            className="btn btn-primary"
            to={stage.n === TOTAL_STAGES ? "/app/aprender/examen" : `/app/aprender/etapa/${stage.n + 1}`}
          >
            {stage.n === TOTAL_STAGES ? "Ir al examen" : "Siguiente etapa"}
          </Link>
        ) : needsTest ? (
          <div className="lr-test">
            <span>Para completar esta etapa, hacé el test de perfil de inversor.</span>
            <Link className="btn btn-primary" to="/app/perfil">Hacer el test de perfil</Link>
          </div>
        ) : (
          <button type="button" className="btn btn-primary" disabled={saving} onClick={complete}>
            {saving ? "Guardando…" : "Completar etapa"}
          </button>
        )}
      </footer>
    </div>
  );
}
