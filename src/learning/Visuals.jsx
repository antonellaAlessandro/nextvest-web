// Gráficos y elementos visuales de la ruta de aprendizaje.
// Todos usan los números de ejemplo del texto (los de Valen) y los colores de la app.

const money = (n) => "$ " + Math.round(n).toLocaleString("es-AR");

function Frame({ label, children, caption }) {
  return (
    <figure className="lv" aria-label={label}>
      {children}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

// Barra horizontal con etiqueta y monto.
function Bar({ name, value, max, tone = "" }) {
  return (
    <div className="lv-row">
      <span className="lv-name">{name}</span>
      <div className="lv-track">
        <span className={`lv-fill ${tone}`} style={{ width: `${(value / max) * 100}%` }} />
      </div>
      <b className="num lv-val">{money(value)}</b>
    </div>
  );
}

function Hormiga() {
  return (
    <Frame label="Gastos de una semana de Valen" caption="Ejemplo de Valen: en una semana, $ 5.000. En un mes, casi $ 20.000.">
      <Bar name="Delivery" value={2000} max={2000} />
      <Bar name="Kiosco" value={1500} max={2000} />
      <Bar name="Viajes en app" value={1500} max={2000} />
      <div className="lv-total">
        <span>Total de la semana</span>
        <b className="num">{money(5000)}</b>
      </div>
    </Frame>
  );
}

function Cuotas() {
  return (
    <Frame label="Precio de contado contra cuotas" caption="Números de ejemplo: las cuotas con interés cuestan $ 18.000 más.">
      <Bar name="De contado" value={60000} max={78000} />
      <Bar name="En 6 cuotas" value={78000} max={78000} tone="warn" />
      <div className="lv-total">
        <span>Diferencia</span>
        <b className="num lv-down">+ {money(18000)}</b>
      </div>
    </Frame>
  );
}

function Separar() {
  return (
    <Frame label="Reparto de $ 100.000" caption="Primero se separa el ahorro y después se gasta lo que queda.">
      <div className="lv-split" role="img" aria-label="30 por ciento ahorro, 70 por ciento para gastar">
        <span className="lv-seg a" style={{ width: "30%" }}>Ahorro</span>
        <span className="lv-seg b" style={{ width: "70%" }}>Para gastar</span>
      </div>
      <div className="lv-split-vals">
        <b className="num">{money(30000)}</b>
        <b className="num">{money(70000)}</b>
      </div>
    </Frame>
  );
}

function Inflacion() {
  return (
    <Frame label="Cuánto cuesta lo mismo hoy y en un año" caption="Ejemplo inventado con una inflación del 10 % anual.">
      <Bar name="Hoy" value={30000} max={33000} />
      <Bar name="En un año" value={33000} max={33000} tone="warn" />
      <div className="lv-total">
        <span>Para comprar lo mismo faltan</span>
        <b className="num lv-down">{money(3000)}</b>
      </div>
    </Frame>
  );
}

// Interés simple contra compuesto: $ 30.000 al 15 % anual durante 10 años.
function Compuesto() {
  const years = Array.from({ length: 11 }, (_, i) => i);
  const simple = years.map((t) => 30000 + 4500 * t);
  const comp = years.map((t) => 30000 * 1.15 ** t);
  const W = 420;
  const H = 210;
  const L = 14;
  const R = 14;
  const T = 16;
  const B = 34;
  const max = 125000;
  const x = (t) => L + (t / 10) * (W - L - R);
  const y = (v) => T + (1 - v / max) * (H - T - B);
  const line = (arr) => arr.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${line(comp)} L${x(10)},${y(0)} L${x(0)},${y(0)} Z`;

  return (
    <Frame label="Interés simple contra interés compuesto durante 10 años" caption="$ 30.000 al 15 % anual. Ejemplo inventado.">
      <svg viewBox={`0 0 ${W} ${H}`} className="lv-svg" role="img" aria-label="Gráfico de dos líneas: el interés compuesto crece más rápido que el simple">
        {[0, 40000, 80000, 120000].map((g) => (
          <line key={g} x1={L} x2={W - R} y1={y(g)} y2={y(g)} className="lv-grid" />
        ))}
        <path d={area} className="lv-area" />
        <path d={line(simple)} className="lv-line muted" />
        <path d={line(comp)} className="lv-line main" />
        <circle cx={x(10)} cy={y(comp[10])} r="4" className="lv-dot main" />
        <circle cx={x(10)} cy={y(simple[10])} r="4" className="lv-dot muted" />
        <text x={x(10) - 8} y={y(comp[10]) - 9} textAnchor="end" className="lv-t strong sm">Compuesto {money(comp[10])}</text>
        <text x={x(10) - 8} y={y(simple[10]) + 36} textAnchor="end" className="lv-t sm">Simple {money(simple[10])}</text>
        <text x={L} y={H - 12} className="lv-t">Hoy</text>
        <text x={x(5)} y={H - 12} textAnchor="middle" className="lv-t">5 años</text>
        <text x={W - R} y={H - 12} textAnchor="end" className="lv-t">10 años</text>
      </svg>
      <div className="lv-legend">
        <span><i className="lv-key main" /> Interés compuesto</span>
        <span><i className="lv-key muted" /> Interés simple</span>
      </div>
    </Frame>
  );
}

// Un camino con subas y bajas: $ 30.000, $ 27.000 y $ 31.000.
function Riesgo() {
  const pts = [
    { l: "Hoy", v: 30000 },
    { l: "Mes 1", v: 27000 },
    { l: "Mes 2", v: 31000 },
  ];
  const W = 420;
  const H = 190;
  const L = 40;
  const R = 40;
  const T = 30;
  const B = 34;
  const min = 25000;
  const max = 33000;
  const x = (i) => L + (i / 2) * (W - L - R);
  const y = (v) => T + (1 - (v - min) / (max - min)) * (H - T - B);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p.v)}`).join(" ");

  return (
    <Frame label="Una inversión que baja y se recupera" caption="Ejemplo inventado. Si Valen necesitara la plata en el mes 1, habría perdido $ 3.000.">
      <svg viewBox={`0 0 ${W} ${H}`} className="lv-svg" role="img" aria-label="Línea que baja de 30.000 a 27.000 y sube a 31.000">
        <line x1={L} x2={W - R} y1={y(30000)} y2={y(30000)} className="lv-grid dash" />
        <path d={d} className="lv-line main" />
        {pts.map((p, i) => (
          <g key={p.l}>
            <circle cx={x(i)} cy={y(p.v)} r="4.5" className={`lv-dot ${p.v < 30000 ? "down" : "main"}`} />
            <text x={x(i)} y={y(p.v) + (p.v < 30000 ? 20 : -11)} textAnchor="middle" className="lv-t strong">{money(p.v)}</text>
            <text x={x(i)} y={H - 10} textAnchor="middle" className="lv-t">{p.l}</text>
          </g>
        ))}
      </svg>
    </Frame>
  );
}

function Diversificar() {
  return (
    <Frame label="Todo en uno contra repartido" caption="Ejemplo inventado: en los dos casos una inversión baja un 20 %.">
      <div className="lv-two">
        <div className="lv-panel">
          <h4>Todo en una sola</h4>
          <div className="lv-blocks"><span className="lv-block lg bad">{money(30000)}</span></div>
          <p>Esa inversión baja 20 %.</p>
          <p className="lv-res">Te quedan <b className="num">{money(24000)}</b> <em className="lv-down">(− {money(6000)})</em></p>
        </div>
        <div className="lv-panel">
          <h4>Repartido en tres</h4>
          <div className="lv-blocks">
            <span className="lv-block bad">{money(10000)}</span>
            <span className="lv-block">{money(10000)}</span>
            <span className="lv-block">{money(10000)}</span>
          </div>
          <p>Una baja 20 %, las otras no.</p>
          <p className="lv-res">Te quedan <b className="num">{money(28000)}</b> <em className="lv-down">(− {money(2000)})</em></p>
        </div>
      </div>
    </Frame>
  );
}

const ICON = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };

function Instrumentos() {
  const items = [
    {
      name: "Acción",
      line: "Una parte de una empresa",
      icon: (
        <svg viewBox="0 0 32 32" width="30" height="30" {...ICON} aria-hidden="true">
          <circle cx="16" cy="16" r="11" />
          <path d="M16 5v11h11" />
        </svg>
      ),
    },
    {
      name: "Bono",
      line: "Un préstamo que paga intereses",
      icon: (
        <svg viewBox="0 0 32 32" width="30" height="30" {...ICON} aria-hidden="true">
          <rect x="5" y="8" width="22" height="16" rx="2.5" />
          <path d="M5 13h22M10 19h6" />
        </svg>
      ),
    },
    {
      name: "CEDEAR",
      line: "Acciones del exterior, en pesos",
      icon: (
        <svg viewBox="0 0 32 32" width="30" height="30" {...ICON} aria-hidden="true">
          <circle cx="16" cy="16" r="11" />
          <path d="M5 16h22M16 5c3.5 3.2 3.5 18.8 0 22M16 5c-3.5 3.2-3.5 18.8 0 22" />
        </svg>
      ),
    },
    {
      name: "FCI",
      line: "Un fondo de muchas personas",
      icon: (
        <svg viewBox="0 0 32 32" width="30" height="30" {...ICON} aria-hidden="true">
          <circle cx="11" cy="12" r="3.5" />
          <circle cx="21" cy="12" r="3.5" />
          <path d="M4.5 25c.6-4 3-6 6.5-6s5.9 2 6.5 6M17 25c.6-4 3-6 4-6s3.4 2 6 6" />
        </svg>
      ),
    },
  ];
  return (
    <Frame label="Los cuatro instrumentos">
      <div className="lv-tiles">
        {items.map((it) => (
          <div className="lv-tile" key={it.name}>
            <span className="lv-ico">{it.icon}</span>
            <b>{it.name}</b>
            <span>{it.line}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Variacion() {
  const rows = [
    { t: "EMPRESA A", n: "Ejemplo de una acción", p: 6455, c: 1.66 },
    { t: "EMPRESA B", n: "Ejemplo de un CEDEAR", p: 18210.5, c: -0.3 },
  ];
  const fmt = (v) => v.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <Frame label="Cómo se ve la variación en Mercado" caption="Así se ve en Mercado. Los valores son de ejemplo.">
      {rows.map((r) => (
        <div className="lv-mrow" key={r.t}>
          <div>
            <b>{r.t}</b>
            <span>{r.n}</span>
          </div>
          <div className="lv-mright">
            <b className="num">$ {fmt(r.p)}</b>
            <span className={`num ${r.c >= 0 ? "lv-up" : "lv-down"}`}>
              {r.c >= 0 ? "▲ +" : "▼ "}
              {fmt(r.c)} %
            </span>
          </div>
        </div>
      ))}
    </Frame>
  );
}

function Portafolio() {
  const parts = [
    { name: "FCI", v: 12000, cls: "c1" },
    { name: "CEDEAR", v: 10500, cls: "c2" },
    { name: "Acción", v: 7500, cls: "c3" },
  ];
  const total = parts.reduce((s, p) => s + p.v, 0);
  const r = 42;
  const C = 2 * Math.PI * r;
  let offset = 0;
  return (
    <Frame label="Portafolio de Valen" caption="Ejemplo inventado, no es una recomendación.">
      <div className="lv-donut-wrap">
        <svg viewBox="0 0 120 120" className="lv-donut" role="img" aria-label="Gráfico circular del portafolio de Valen">
          <g transform="rotate(-90 60 60)">
            {parts.map((p) => {
              const len = (p.v / total) * C;
              const el = (
                <circle
                  key={p.name}
                  cx="60"
                  cy="60"
                  r={r}
                  className={`lv-ring ${p.cls}`}
                  strokeDasharray={`${len - 1.5} ${C - len + 1.5}`}
                  strokeDashoffset={-offset}
                />
              );
              offset += len;
              return el;
            })}
          </g>
          <text x="60" y="57" textAnchor="middle" className="lv-donut-n">{money(total)}</text>
          <text x="60" y="71" textAnchor="middle" className="lv-donut-l">en total</text>
        </svg>
        <ul className="lv-donut-leg">
          {parts.map((p) => (
            <li key={p.name}>
              <i className={`lv-key ${p.cls}`} />
              <span>{p.name}</span>
              <b className="num">{money(p.v)}</b>
              <em className="num">{Math.round((p.v / total) * 100)} %</em>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

function Ganancia() {
  return (
    <Frame label="Ganancia en papel" caption="Mientras no vendas, la ganancia es solo en papel: mañana puede ser otra.">
      <div className="lv-gain">
        <div>
          <span>Compraste a</span>
          <b className="num">{money(100)}</b>
        </div>
        <span className="lv-arrow" aria-hidden="true">›</span>
        <div>
          <span>Hoy vale</span>
          <b className="num">{money(120)}</b>
        </div>
        <span className="lv-arrow" aria-hidden="true">›</span>
        <div>
          <span>Ganancia en papel</span>
          <b className="num lv-up">+ {money(20)} (+ 20 %)</b>
        </div>
      </div>
    </Frame>
  );
}

function Orden() {
  return (
    <Frame label="Resumen de una orden" caption="Ejemplo de cómo se ve antes de confirmar.">
      <div className="lv-order">
        <b>Revisá los datos de tu orden</b>
        <dl>
          <div><dt>Instrumento</dt><dd>Acción de ejemplo</dd></div>
          <div><dt>Cantidad</dt><dd className="num">10</dd></div>
          <div><dt>Precio</dt><dd className="num">$ 100,00</dd></div>
          <div className="tot"><dt>Total a debitar</dt><dd className="num">$ 1.000,00</dd></div>
        </dl>
        <span className="lv-fake-btn">Confirmá la orden</span>
      </div>
    </Frame>
  );
}

const VISUALS = {
  hormiga: Hormiga,
  cuotas: Cuotas,
  separar: Separar,
  inflacion: Inflacion,
  compuesto: Compuesto,
  riesgo: Riesgo,
  diversificar: Diversificar,
  instrumentos: Instrumentos,
  variacion: Variacion,
  portafolio: Portafolio,
  ganancia: Ganancia,
  orden: Orden,
};

export default function Visual({ id }) {
  const Comp = VISUALS[id];
  return Comp ? <Comp /> : null;
}
