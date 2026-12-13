import { useEffect, useMemo, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { request, getSession } from "../http.js";
import { money, pct, tone, asList, initials, normalizeInstrument, normalizePosition } from "../helpers.js";
import "./Dashboard.css";

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

const fmtDate = (iso) => {
  const [y, m, d] = iso.split("-");
  return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
};
const fmtShort = (iso) => {
  const [, m, d] = iso.split("-");
  return `${Number(d)} ${MONTHS[Number(m) - 1]}`;
};
const compact = (v) => {
  if (v >= 1e6) return `${(v / 1e6).toLocaleString("es-AR", { maximumFractionDigits: 1 })} M`;
  if (v >= 1e3) return `${Math.round(v / 1e3)} k`;
  return String(Math.round(v));
};

/* ---------- Gráfico de evolución (viene del backend, calculado con las órdenes) ---------- */

function EvolutionChart({ points }) {
  const W = 960, H = 190, top = 14, bot = 26, left = 52;
  const [hover, setHover] = useState(null);
  const n = points.length;

  const g = useMemo(() => {
    const vals = points.map((p) => p.value);
    let min = Math.min(...vals), max = Math.max(...vals);
    if (min === max) {
      const base = min || 1;
      min = base * 0.9;
      max = base * 1.1;
    }
    const pad = (max - min) * 0.1;
    min = Math.max(0, min - pad);
    max += pad;
    const xy = points.map((p, i) => [
      left + (i * (W - left)) / (n - 1),
      top + (1 - (p.value - min) / (max - min)) * (H - top - bot),
    ]);
    const d = xy.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
    const area = `${d} L${xy[n - 1][0]} ${H - bot} L${xy[0][0]} ${H - bot} Z`;
    const yLabels = [0, 1, 2, 3, 4].map((k) => ({
      y: top + (k * (H - top - bot)) / 4,
      text: compact(max - (k * (max - min)) / 4),
    }));
    const xIdx = [0, Math.floor((n - 1) / 2), n - 1];
    return { xy, d, area, yLabels, xIdx };
  }, [points, n]);

  const active = hover ?? n - 1;
  const [px, py] = g.xy[active];

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    const i = Math.round(((x - left) / (W - left)) * (n - 1));
    setHover(Math.min(n - 1, Math.max(0, i)));
  }

  return (
    <div className="dash-chart" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Evolución del valor de tus inversiones">
        <defs>
          <linearGradient id="dashArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9a8d4" stopOpacity=".45" />
            <stop offset="1" stopColor="#d9a8d4" stopOpacity="0" />
          </linearGradient>
        </defs>
        {g.yLabels.map((l) => (
          <g key={l.y}>
            <line x1={left} x2={W} y1={l.y} y2={l.y} stroke="rgba(255,255,255,.08)" />
            <text x="0" y={l.y + 4} fill="#cabfc8" fontSize="11" fontFamily="Poppins, sans-serif">{l.text}</text>
          </g>
        ))}
        {g.xIdx.map((i, k) => (
          <text
            key={i}
            x={g.xy[i][0]}
            y={H - 6}
            fill="#cabfc8"
            fontSize="11"
            textAnchor={k === 0 ? "start" : k === 2 ? "end" : "middle"}
            fontFamily="Poppins, sans-serif"
          >
            {fmtShort(points[i].date)}
          </text>
        ))}
        <path d={g.area} fill="url(#dashArea)" />
        <path d={g.d} fill="none" stroke="#e4bde0" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <line x1={px} x2={px} y1={py} y2={H - bot} stroke="rgba(255,255,255,.35)" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="dash-dot" style={{ left: `${(px / W) * 100}%`, top: `${(py / H) * 100}%` }} />
      <div
        className="dash-tip"
        style={{ left: `${Math.min(88, Math.max(12, (px / W) * 100))}%`, top: `${(py / H) * 100 - 4}%` }}
      >
        <span>{fmtDate(points[active].date)}</span>
        <b className="num">{money(points[active].value)}</b>
      </div>
    </div>
  );
}

/* ---------- Pantalla ---------- */

export default function Dashboard() {
  const { profile } = useOutletContext();
  const session = getSession();
  const userId = session?.id;

  const [wallet, setWallet] = useState(null);
  const [positions, setPositions] = useState([]);
  const [evolution, setEvolution] = useState([]);
  const [market, setMarket] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const [adding, setAdding] = useState(false);
  const [amount, setAmount] = useState("");
  const [saving, setSaving] = useState(false);
  const [addError, setAddError] = useState("");

  const hasProfile = Boolean(profile);

  async function loadWallet() {
    setWallet(await request(`/api/wallets/user/${userId}`));
  }

  useEffect(() => {
    let alive = true;
    // La evolución se pide aparte: si falla, el resto de la pantalla sigue funcionando.
    request(`/api/portfolios/user/${userId}/evolution`)
      .then((e) => { if (alive) setEvolution(asList(e, "evolution")); })
      .catch(() => {});
    (async () => {
      const [w, p, m] = await Promise.allSettled([
        request(`/api/wallets/user/${userId}`),
        request(`/api/portfolios/user/${userId}/positions`),
        request("/api/instruments/market"),
      ]);
      if (!alive) return;
      if (w.status === "fulfilled") setWallet(w.value);
      if (p.status === "fulfilled") setPositions(asList(p.value, "positions").map(normalizePosition));
      if (m.status === "fulfilled") setMarket(asList(m.value, "instruments").map(normalizeInstrument));
      const failed = [w, p, m].find((r) => r.status === "rejected");
      if (failed) setError(failed.reason?.message || "No pudimos cargar algunos datos.");
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [userId]);

  const balance = Number(wallet?.availableBalance ?? wallet?.balance ?? wallet?.amount ?? 0);
  const totalValue = positions.reduce((s, p) => s + p.value, 0);
  const totalCost = positions.reduce((s, p) => s + p.cost, 0);
  const totalGain = totalCost > 0 ? totalValue - totalCost : null;
  const totalPct = totalCost > 0 ? (totalGain / totalCost) * 100 : null;

  async function submitFunds(e) {
    e.preventDefault();
    const value = Number(String(amount).replace(",", "."));
    if (!value || value <= 0) {
      setAddError("Ingresá un monto mayor a cero.");
      return;
    }
    setSaving(true);
    setAddError("");
    try {
      await request(`/api/wallets/user/${userId}/add`, { method: "POST", body: value });
      await loadWallet();
      setAmount("");
      setAdding(false);
    } catch (err) {
      setAddError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="dash-muted">Cargando…</p>;

  const shownMarket = market.slice(0, 3);
  const hasEvolution = evolution.length >= 2;
  const shownPositions = positions.slice(0, 3);

  return (
    <div className="dash">
      {error && <div className="dash-error" role="alert">{error}</div>}

      <div className="dash-grid">
        {/* Valor del portafolio */}
        <section className="dash-card dash-total" data-help="valor">
          <h3>Valor del portafolio</h3>
          <div className="dash-amt num">{money(totalValue)}</div>
          {positions.length === 0 ? (
            <div className="dash-delta dash-muted">Todavía no tenés inversiones</div>
          ) : totalGain !== null ? (
            <div className={`dash-delta num ${tone(totalGain)}`}>
              <div>{totalGain < 0 ? "− " : totalGain > 0 ? "+ " : ""}{money(Math.abs(totalGain))}</div>
              <div>{pct(totalPct)}</div>
            </div>
          ) : null}
        </section>

        {/* Saldo, o primeros pasos si todavía no hay perfil */}
        {hasProfile ? (
          <section className="dash-card dash-cash" data-help="saldo">
            <h3>Saldo disponible</h3>
            <div className="dash-amt-sm num">{money(balance)}</div>
            {adding ? (
              <form className="dash-form" onSubmit={submitFunds}>
                <input
                  type="text"
                  inputMode="decimal"
                  placeholder="Monto"
                  aria-label="Monto a cargar"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="btn btn-primary dash-sm" disabled={saving}>
                  {saving ? "Cargando…" : "Confirmar"}
                </button>
                <button type="button" className="btn btn-ghost dash-sm" onClick={() => { setAdding(false); setAddError(""); }}>
                  Cancelar
                </button>
              </form>
            ) : (
              <button type="button" className="btn btn-primary dash-cta" onClick={() => setAdding(true)}>
                Cargar saldo
              </button>
            )}
            {addError && <div className="dash-form-error" role="alert">{addError}</div>}
          </section>
        ) : (
          <section className="dash-card dash-steps">
            <h3>Primeros pasos</h3>
            <div className="dash-step">
              <span className="dash-n">1</span>
              <span className="dash-step-tx">Test de perfil de inversor</span>
            </div>
            <div className="dash-step off"><span className="dash-n">2</span><span className="dash-step-tx">Cargar saldo</span></div>
            <div className="dash-step off"><span className="dash-n">3</span><span className="dash-step-tx">Primera compra</span></div>
            <Link to="/app/perfil" className="btn btn-primary dash-start">Hacer el test</Link>
          </section>
        )}

        {/* Mercado */}
        <section className="dash-card dash-watch" data-help="mercado">
          <h3>Mercado</h3>
          {shownMarket.length === 0 && <p className="dash-muted">No hay instrumentos para mostrar.</p>}
          {shownMarket.map((i) => (
            <div className="dash-row" key={i.id ?? i.ticker}>
              <div className="dash-tile">{initials(i.ticker)}</div>
              <div className="dash-nm">
                <b>{i.ticker}</b>
                <span className="dash-sub">
                  {i.type && (<>{i.type.label} · </>)}
                  {i.name}
                </span>
              </div>
              <div className="dash-pv">
                <b className="num">{money(i.price)}</b>
                {i.change != null && <span className={`num ${tone(i.change)}`}>{pct(i.change)}</span>}
              </div>
              {hasProfile ? (
                <Link className="dash-act buy" to={`/app/mercado?instrumento=${i.id}&accion=comprar`}>Comprar</Link>
              ) : (
                <span className="dash-act buy off" aria-disabled="true">Comprar</span>
              )}
            </div>
          ))}
          {!hasProfile && <p className="dash-lock">Completá el test de perfil para habilitar las compras.</p>}
          {hasProfile && <Link className="dash-more" to="/app/mercado">Ver mercado completo</Link>}
        </section>

        {/* Mi portafolio */}
        <section className="dash-card dash-port" data-help="portafolio">
          <h3>Mi portafolio</h3>
          {shownPositions.length === 0 ? (
            <div className="dash-empty">
              <b>Tu portafolio está vacío</b>
              <span>Cuando hagas tu primera compra, tus instrumentos van a aparecer acá.</span>
            </div>
          ) : (
            <>
              {shownPositions.map((p) => (
                <div className="dash-row" key={p.id ?? p.ticker}>
                  <div className="dash-tile">{initials(p.ticker)}</div>
                  <div className="dash-nm">
                    <b>{p.ticker}</b>
                    <span className="dash-sub">Cant. <span className="num">{p.qty}</span></span>
                  </div>
                  <div className="dash-pv">
                    <b className="num">{money(p.value)}</b>
                    {p.change !== null && <span className={`num ${tone(p.change)}`}>{pct(p.change)}</span>}
                  </div>
                  <Link className="dash-act" to={`/app/mercado?${p.instrumentId ? `instrumento=${p.instrumentId}` : `ticker=${p.ticker}`}&accion=vender`}>Vender</Link>
                </div>
              ))}
              <Link className="dash-more" to="/app/portafolio">Ver portafolio completo</Link>
            </>
          )}
        </section>
      </div>

      {/* Evolución */}
      <section className="dash-card dash-perf" data-help="evolucion">
        <div className="dash-perf-head">
          <h3>Evolución del portafolio</h3>
          {hasEvolution && <small>Valor estimado según tus operaciones</small>}
        </div>
        {hasEvolution ? (
          <EvolutionChart points={evolution} />
        ) : (
          <div className="dash-empty">
            <b>Todavía no hay datos para mostrar</b>
            <span>El gráfico se arma con tus operaciones. Con más de un día de actividad vas a ver la línea.</span>
          </div>
        )}
      </section>
    </div>
  );
}