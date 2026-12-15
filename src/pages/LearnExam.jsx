import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { request, getSession } from "../http.js";
import "./Learn.css";

export default function LearnExam() {
  const { learning, reloadLearning } = useOutletContext();
  const userId = getSession()?.id;

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  // Cada pregunta y el resultado se leen desde arriba.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [index, result]);

  useEffect(() => {
    let alive = true;
    request("/api/learning/exam/questions")
      .then((q) => alive && setQuestions(q ?? []))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  // El resultado va primero: al aprobar, el estado de la ruta cambia y esta pantalla no debe desaparecer.
  if (result) {
    const wrong = result.wrongQuestions ?? [];
    return (
      <div className="lr-card lr-narrow">
        <span className="lr-kicker">TU RESULTADO</span>
        <h2 className="lr-title">
          {result.passed ? "Completaste la ruta" : "Todavía no alcanzó"}
        </h2>
        <p className="lr-score">
          <b className="num">{result.score}</b> de {result.total} · se aprueba con {result.requiredScore}
        </p>

        {result.passed ? (
          <>
            <p className="lr-ready">Ya podés empezar a operar.</p>
            <p className="lr-muted">
              Completaste la ruta de aprendizaje: desde ahora Comprar y Vender están habilitados. Recordá que es una
              simulación con fondos virtuales: nada de lo que hagas usa dinero real.
            </p>
            <div className="lr-foot">
              <Link className="btn btn-ghost" to="/app/mercado">Ver el mercado</Link>
              <Link className="btn btn-primary" to="/app">Ir al inicio</Link>
            </div>
          </>
        ) : (
          <>
            <p className="lr-muted">
              Para volver a rendir, repasá las cinco etapas y completalas de nuevo. Estas fueron las preguntas que
              fallaste:
            </p>
            <ul className="lr-wrong">
              {wrong.map((num) => (
                <li key={num}>
                  <b className="num">{num}.</b> {questions[num - 1]?.text}
                </li>
              ))}
            </ul>
            <div className="lr-foot">
              <span />
              <Link className="btn btn-primary" to="/app/aprender/etapa/1">Repasar las etapas</Link>
            </div>
          </>
        )}
      </div>
    );
  }

  if (!learning) return <p className="lr-muted">No pudimos cargar tu ruta de aprendizaje.</p>;
  if (loading) return <p className="lr-muted">Cargando…</p>;

  if (learning.examPassed) {
    return (
      <div className="lr-card lr-narrow">
        <h3>Ya aprobaste el examen</h3>
        <p className="lr-muted">Comprar y Vender están habilitados.</p>
        <Link className="btn btn-primary" to="/app">Ir al inicio</Link>
      </div>
    );
  }

  if (!learning.examAvailable) {
    return (
      <div className="lr-card lr-narrow">
        <h3>El examen todavía no está disponible</h3>
        <p className="lr-muted">Se habilita cuando completás las cinco etapas.</p>
        <Link className="btn btn-primary" to="/app/aprender">Volver a mi ruta</Link>
      </div>
    );
  }

  if (error && questions.length === 0) return <p className="lr-error" role="alert">{error}</p>;

  const current = questions[index];
  const selected = answers[index];
  const last = index === questions.length - 1;

  function select(id) {
    const next = [...answers];
    next[index] = id;
    setAnswers(next);
  }

  async function submit() {
    setSaving(true);
    setError("");
    try {
      const res = await request(`/api/learning/user/${userId}/exam`, { method: "POST", body: { answers } });
      setResult(res);
      await reloadLearning();
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="lr-card lr-narrow">
      <h2 className="lr-title lr-exam-title">Examen final</h2>
      <div className="lr-steps" aria-hidden="true">
        {questions.map((q, i) => (
          <span key={q.number} className={i <= index ? "on" : ""} />
        ))}
      </div>
      <span className="lr-kicker">PREGUNTA {index + 1} DE {questions.length}</span>
      <h3 className="lr-q">{current.text}</h3>

      <div className="lr-opts" role="radiogroup" aria-label={current.text}>
        {current.options.map((o) => (
          <button
            type="button"
            key={o.id}
            role="radio"
            aria-checked={selected === o.id}
            className={`lr-opt${selected === o.id ? " pick" : ""}`}
            onClick={() => select(o.id)}
          >
            {o.text}
          </button>
        ))}
      </div>

      {error && <p className="lr-error" role="alert">{error}</p>}

      <div className="lr-foot">
        {index > 0 ? (
          <button type="button" className="btn btn-ghost" disabled={saving} onClick={() => setIndex(index - 1)}>
            Anterior
          </button>
        ) : (
          <span />
        )}
        <button
          type="button"
          className="btn btn-primary"
          disabled={!selected || saving}
          onClick={() => (last ? submit() : setIndex(index + 1))}
        >
          {saving ? "Corrigiendo…" : last ? "Enviar examen" : "Siguiente"}
        </button>
      </div>
    </div>
  );
}
