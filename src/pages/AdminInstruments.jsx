import { useEffect, useState } from "react";
import { Navigate, useOutletContext } from "react-router-dom";
import { request } from "../http.js";
import { money, initials, typeInfo, PROFILE_NAME } from "../helpers.js";
import "./Admin.css";
import "./AdminInstruments.css";

const FILTERS = [
  { key: "ALL", label: "Todos" },
  { key: "ACTIVE", label: "Activos" },
  { key: "INACTIVE", label: "Inactivos" },
];

const TYPES = [
  { value: "STOCK", label: "Acción" },
  { value: "CEDEAR", label: "CEDEAR" },
  { value: "FCI", label: "FCI" },
  { value: "BOND", label: "Bono" },
];

const PROFILES = [
  { value: "CONSERVATIVE", label: "Conservador" },
  { value: "MODERATE", label: "Moderado" },
];

const EMPTY_FORM = { ticker: "", name: "", type: "STOCK", minimumProfile: "CONSERVATIVE", description: "" };

export default function AdminInstruments() {
  const { admin } = useOutletContext();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");

  const [confirmingId, setConfirmingId] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [okMsg, setOkMsg] = useState("");

  useEffect(() => {
    if (!admin) return;
    let alive = true;
    request("/api/admin/instruments")
      .then((d) => alive && setItems(Array.isArray(d) ? d : []))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [admin]);

  if (!admin) return <Navigate to="/app" replace />;

  async function toggle(item) {
    setBusyId(item.id);
    setError("");
    try {
      await request(`/api/admin/instruments/${item.id}/toggle`, { method: "PUT" });
      setItems((list) => list.map((i) => (i.id === item.id ? { ...i, active: !i.active } : i)));
      setConfirmingId(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusyId(null);
    }
  }

  function setField(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function openForm() {
    setForm(EMPTY_FORM);
    setFormError("");
    setOkMsg("");
    setShowForm(true);
  }

  async function submit(e) {
    e.preventDefault();
    setFormError("");
    const ticker = form.ticker.trim().toUpperCase();
    const name = form.name.trim();

    if (!ticker || !name) return setFormError("Completá el ticker y el nombre.");
    if (items.some((i) => String(i.ticker).toUpperCase() === ticker)) {
      return setFormError("Ya existe un instrumento con ese ticker.");
    }

    setSaving(true);
    try {
      const created = await request("/api/admin/instruments", {
        method: "POST",
        body: {
          ticker,
          name,
          type: form.type,
          minimumProfile: form.minimumProfile,
          description: form.description.trim() || null,
        },
      });
      setItems((list) => [created, ...list]);
      setOkMsg(`Se creó ${ticker} con el precio de IOL y ya aparece en el mercado.`);
      setShowForm(false);
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="ad-muted">Cargando…</p>;

  const activeCount = items.filter((i) => i.active).length;
  const shown = items.filter((i) => (filter === "ALL" ? true : filter === "ACTIVE" ? i.active : !i.active));

  return (
    <div className="ad">
      {error && <div className="ad-error" role="alert">{error}</div>}
      {okMsg && <div className="ai-ok" role="status">{okMsg}</div>}

      <div className={`ad-grid${showForm ? "" : " one"}`}>
        <section className="ad-card">
          <div className="ad-head">
            <h3>Instrumentos</h3>
            <div className="ai-head-right">
              <div className="ad-seg" role="tablist" aria-label="Filtrar por estado">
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
                    {f.key === "ACTIVE" && <i className="num">{activeCount}</i>}
                  </button>
                ))}
              </div>
              {!showForm && (
                <button type="button" className="btn btn-primary" onClick={openForm}>
                  Nuevo instrumento
                </button>
              )}
            </div>
          </div>

          {shown.length === 0 ? (
            <div className="ad-empty">
              <b>No hay instrumentos en este estado</b>
              <span>Probá con otro filtro o creá uno nuevo.</span>
            </div>
          ) : (
            shown.map((i) => {
              const type = typeInfo(i.type);
              const profile = PROFILE_NAME[i.minimumProfile] ?? i.minimumProfile;
              return (
                <div className="ai-row" key={i.id}>
                  <div className="ad-tile">{initials(i.ticker)}</div>
                  <div className="ad-nm">
                    <b>{i.ticker}</b>
                    <span>
                      {i.name}
                      {type ? ` · ${type.label}` : ""}
                      {profile ? ` · perfil mínimo ${profile}` : ""}
                    </span>
                  </div>
                  <span className="ai-price num">{i.currentPrice == null ? "Sin precio" : money(i.currentPrice)}</span>
                  <span className={`ad-tag ${i.active ? "" : "dim"}`}>{i.active ? "Activo" : "Inactivo"}</span>
                  {confirmingId === i.id ? (
                    <div className="ai-actions">
                      <button type="button" className="btn btn-primary" disabled={busyId === i.id} onClick={() => toggle(i)}>
                        Sí, desactivar
                      </button>
                      <button type="button" className="btn btn-ghost" onClick={() => setConfirmingId(null)}>
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-ghost ai-toggle"
                      disabled={busyId === i.id}
                      onClick={() => (i.active ? setConfirmingId(i.id) : toggle(i))}
                    >
                      {i.active ? "Desactivar" : "Activar"}
                    </button>
                  )}
                </div>
              );
            })
          )}
          <p className="ad-muted ai-note">
            Un instrumento inactivo deja de aparecer en el mercado, pero no se borra: se puede volver a activar.
          </p>
        </section>

        {showForm && (
          <aside className="ad-card ad-panel">
            <h3>Nuevo instrumento</h3>
            <form className="ai-form" onSubmit={submit} noValidate>
              {formError && <p className="ad-block" role="alert">{formError}</p>}

              <label className="ai-field">
                <span>Ticker</span>
                <input value={form.ticker} maxLength={10} onChange={(e) => setField("ticker", e.target.value)} placeholder="Por ejemplo, GGAL" />
              </label>
              <label className="ai-field">
                <span>Nombre</span>
                <input value={form.name} maxLength={100} onChange={(e) => setField("name", e.target.value)} placeholder="Por ejemplo, Grupo Financiero Galicia" />
              </label>
              <div className="ai-two">
                <label className="ai-field">
                  <span>Tipo</span>
                  <select value={form.type} onChange={(e) => setField("type", e.target.value)}>
                    {TYPES.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </label>
                <label className="ai-field">
                  <span>Perfil mínimo</span>
                  <select value={form.minimumProfile} onChange={(e) => setField("minimumProfile", e.target.value)}>
                    {PROFILES.map((p) => (
                      <option key={p.value} value={p.value}>{p.label}</option>
                    ))}
                  </select>
                </label>
              </div>
              <p className="ad-muted">El precio no se carga a mano: se toma de IOL al crear el instrumento.</p>
              <label className="ai-field">
                <span>Descripción (opcional)</span>
                <textarea rows={3} value={form.description} onChange={(e) => setField("description", e.target.value)} />
              </label>

              <div className="ad-actions">
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? "Consultando IOL…" : "Crear instrumento"}
                </button>
                <button type="button" className="btn btn-ghost" disabled={saving} onClick={() => setShowForm(false)}>
                  Cancelar
                </button>
              </div>
            </form>
          </aside>
        )}
      </div>
    </div>
  );
}
