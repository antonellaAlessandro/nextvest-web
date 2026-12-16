import { useEffect, useState } from "react";
import { request, getSession } from "../http.js";
import { money, asList, initials } from "../helpers.js";
import "./Activity.css";

const FILTERS = [
  { key: "ALL", label: "Todas" },
  { key: "BUY", label: "Compras" },
  { key: "SELL", label: "Ventas" },
];

const TYPES = {
  BUY: { label: "Compra", cls: "buy" },
  SELL: { label: "Venta", cls: "" },
};

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

// "16 dic 2026 · 14:32": corta y de ancho parejo, para que entre completa en la fila.
function formatDateTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()} · ${hh}:${mm}`;
}

export default function Activity() {
  const userId = getSession()?.id;
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    request(`/api/orders/user/${userId}`)
      .then((d) => alive && setOrders(asList(d, "orders")))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [userId]);

  if (loading) return <p className="ac-muted">Cargando…</p>;

  const shown = filter === "ALL" ? orders : orders.filter((o) => o.type === filter);

  return (
    <div className="ac">
      {error && <div className="ac-error" role="alert">{error}</div>}

      <section className="ac-card" data-help="historial">
        <div className="ac-head">
          <h3>Historial de operaciones</h3>
          <div className="ac-seg" role="tablist" aria-label="Filtrar por tipo" data-help="filtros">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={filter === f.key}
                className={filter === f.key ? "on" : ""}
                onClick={() => setFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {shown.length === 0 ? (
          <div className="ac-empty" data-help="vacio">
            <b>{orders.length === 0 ? "Todavía no hiciste operaciones" : "No hay operaciones de este tipo"}</b>
            <span>
              {orders.length === 0
                ? "Cuando compres o vendas un instrumento, vas a verlo acá."
                : "Probá con otro filtro."}
            </span>
          </div>
        ) : (
          shown.map((o, idx) => {
            const t = TYPES[o.type] ?? { label: o.type, cls: "" };
            return (
              <div className="ac-row" key={o.id} data-help={idx === 0 ? "fila" : undefined}>
                <div className="ac-tile">{initials(o.ticker)}</div>
                <div className="ac-nm">
                  <b>{o.ticker}</b>
                  <span>{o.instrumentName}</span>
                </div>
                <div className="ac-when">
                  <span className={`ac-tag ${t.cls}`}>{t.label}</span>
                  <small>{formatDateTime(o.dateTime)}</small>
                </div>
                <div className="ac-detail num">
                  {o.units} × {money(o.unitPrice)}
                </div>
                <div className="ac-total num">{money(o.totalAmount)}</div>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
}