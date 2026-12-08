import { useEffect, useRef, useState } from "react";
import { request } from "../http.js";
import "./ChatPanel.css";

const ASSISTANT_NAME = "Nexi";

const WELCOME = `Hola, soy ${ASSISTANT_NAME}, el asistente de NextVest. Preguntame lo que necesites saber sobre inversiones o sobre cómo usar la plataforma.`;

function BotIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="8" width="16" height="11" rx="3.5" />
      <path d="M12 8V5" />
      <circle cx="12" cy="4" r="1" />
      <path d="M2 13v2M22 13v2" />
      <circle cx="9" cy="13.5" r="1" fill="currentColor" />
      <circle cx="15" cy="13.5" r="1" fill="currentColor" />
      <path d="M9.5 16.5h5" />
    </svg>
  );
}

export default function ChatPanel({ userId }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [usage, setUsage] = useState(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (!open || usage) return;
    request(`/api/chat/user/${userId}/usage`)
      .then(setUsage)
      .catch(() => {});
  }, [open, usage, userId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, sending]);

  const noQueries = usage && usage.remainingToday <= 0;

  async function send(e) {
    e.preventDefault();
    const message = text.trim();
    if (!message || sending || noQueries) return;
    setError("");
    setSending(true);
    setMessages((m) => [...m, { from: "user", text: message }]);
    setText("");
    try {
      const res = await request(`/api/chat/user/${userId}`, { method: "POST", body: { message } });
      setMessages((m) => [...m, { from: "bot", text: res.reply }]);
      setUsage({
        usedToday: res.dailyLimit - res.remainingToday,
        remainingToday: res.remainingToday,
        dailyLimit: res.dailyLimit,
      });
    } catch (err) {
      setError(err.message);
      // Si falló, la consulta no se descontó: se actualiza el contador real.
      request(`/api/chat/user/${userId}/usage`).then(setUsage).catch(() => {});
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      {!open && (
        <button type="button" className="chat-fab" onClick={() => setOpen(true)} aria-label={`Abrir el asistente ${ASSISTANT_NAME}`}>
          <BotIcon />
        </button>
      )}

      {open && (
        <section className="chat-panel" aria-label={`Asistente ${ASSISTANT_NAME}`}>
          <header className="chat-head">
            <div className="chat-who">
              <span className="chat-avatar"><BotIcon /></span>
              <div>
                <b>{ASSISTANT_NAME}</b>
                <span>
                  {usage
                    ? `${usage.usedToday} de ${usage.dailyLimit} consultas hoy`
                    : "Consultas de hoy"}
                </span>
              </div>
            </div>
            <button type="button" className="chat-close" onClick={() => setOpen(false)} aria-label="Cerrar">
              ×
            </button>
          </header>

          <div className="chat-body">
            <p className="chat-msg bot">{WELCOME}</p>
            {messages.map((m, i) => (
              <p key={i} className={`chat-msg ${m.from}`}>
                {m.text}
              </p>
            ))}
            {sending && <p className="chat-msg bot chat-typing">Escribiendo…</p>}
            {error && <p className="chat-error" role="alert">{error}</p>}
            <div ref={endRef} />
          </div>

          <form className="chat-form" onSubmit={send}>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={500}
              placeholder={noQueries ? "Volvé mañana para más consultas" : "Escribí tu consulta"}
              disabled={sending || noQueries}
            />
            <button type="submit" disabled={sending || noQueries || !text.trim()}>
              Enviar
            </button>
          </form>
          <p className="chat-note">Simulación educativa. No es asesoramiento financiero.</p>
        </section>
      )}
    </>
  );
}