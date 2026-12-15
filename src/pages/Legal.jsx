import { Link } from "react-router-dom";
import "./Legal.css";

const CONTACT_EMAIL = "nextvestapp@gmail.com";

const PAGES = {
  terminos: {
    title: "Términos de uso",
    sections: [
      {
        h: "Qué es NextVest",
        p: [
          "NextVest es un simulador educativo de inversiones para personas de 13 a 17 años. Se opera con saldo virtual y no se mueve dinero real en ningún momento.",
          "NextVest no es un broker, no recibe ni administra dinero de los usuarios y no permite depositar ni retirar fondos.",
        ],
      },
      {
        h: "Quién puede usarlo",
        p: [
          "El servicio está dirigido a personas de 13 a 17 años. Para registrarse hace falta completar datos verdaderos y cargar los datos de un representante legal mayor de edad, que tiene que ser una persona distinta del menor.",
        ],
      },
      {
        h: "Cuentas y autorización",
        p: [
          "Al registrarse, el representante legal recibe por correo un link para aprobar o rechazar la cuenta. El link vence a las 48 horas y solo puede usarse una vez. Hasta que el representante lo apruebe, la cuenta queda pendiente y no se puede operar. Si lo rechaza, la cuenta no se activa.",
          "El representante legal recibe además, cada semana, un resumen por correo con las operaciones y el portafolio del menor.",
          "Cada persona es responsable de mantener su contraseña en reserva y de lo que ocurra con su cuenta.",
        ],
      },
      {
        h: "Saldo virtual y operaciones",
        p: [
          "Cada cuenta empieza con $ 500.000 virtuales y recibe otros $ 500.000 el primer día de cada mes, que se suman al saldo. No es posible cargar saldo de otra forma.",
          "Las compras y ventas son simuladas, no tienen valor económico y no pueden retirarse ni canjearse. Para comprar y vender hay que completar la ruta de aprendizaje y aprobar el examen final; los instrumentos disponibles dependen del perfil de inversor.",
        ],
      },
      {
        h: "Asistente de inteligencia artificial",
        p: [
          "NextVest incluye un asistente de inteligencia artificial que explica conceptos y responde preguntas sobre el portafolio, con un límite de 3 consultas por día por usuario.",
          "El asistente puede cometer errores, no recomienda comprar ni vender instrumentos y no reemplaza el consejo de un profesional.",
        ],
      },
      {
        h: "Sin asesoramiento financiero",
        p: [
          "Los instrumentos, los precios, los resultados y los contenidos que se muestran tienen fines educativos. Nada de lo que aparece en NextVest es una recomendación de inversión ni una oferta para operar en el mercado real.",
          "Los precios se obtienen de un proveedor externo, se actualizan en intervalos y pueden tener diferencias o demoras respecto del mercado. Un resultado obtenido en la simulación no garantiza resultados futuros con dinero real.",
        ],
      },
      {
        h: "Uso adecuado",
        p: [
          "No se permite usar la plataforma para actividades ilegales, cargar datos falsos o de otras personas sin su permiso, intentar acceder a cuentas ajenas ni alterar el funcionamiento del servicio.",
          "NextVest puede suspender o rechazar cuentas que incumplan estos términos o que no cuenten con la autorización correspondiente.",
        ],
      },
      {
        h: "Disponibilidad",
        p: [
          "NextVest es un proyecto educativo. No se garantiza que el servicio esté disponible de forma continua y sus funciones pueden modificarse o discontinuarse.",
        ],
      },
      {
        h: "Cambios",
        p: ["Estos términos pueden actualizarse. Las modificaciones se publican en esta página."],
      },
      {
        h: "Consultas",
        p: ["Si tenés dudas sobre estos términos, escribinos a " + CONTACT_EMAIL + "."],
      },
    ],
  },
  privacidad: {
    title: "Política de privacidad",
    sections: [
      {
        h: "Quiénes somos",
        p: [
          "NextVest es un simulador educativo de inversiones para personas de 13 a 17 años, desarrollado como proyecto de trabajo final de carrera. Para cualquier consulta sobre tus datos podés escribirnos a " + CONTACT_EMAIL + ".",
        ],
      },
      {
        h: "Qué datos se recopilan",
        p: [
          "Del menor: nombre, apellido, DNI, fecha de nacimiento, correo electrónico y contraseña.",
          "Del representante legal: nombre, apellido, DNI y correo electrónico.",
          "Del uso del simulador: las operaciones simuladas, el saldo virtual y el portafolio, el avance en la ruta de aprendizaje, el resultado del examen, el perfil de inversor y la cantidad de consultas diarias al asistente.",
          "Los mensajes que se escriben en el chat con el asistente no se guardan.",
        ],
      },
      {
        h: "Para qué se usan",
        p: [
          "Los datos se usan para verificar la edad, gestionar la autorización del representante legal, hacer funcionar el simulador, mostrar tu actividad, aplicar el límite diario del asistente y proteger las cuentas.",
          "Los datos del representante legal se usan solo para enviarle el link de autorización y el resumen semanal de la actividad del menor.",
        ],
      },
      {
        h: "Asistente de inteligencia artificial",
        p: [
          "Para responder, se envía al proveedor de inteligencia artificial únicamente la pregunta, el tipo de perfil de inversor y la composición del portafolio expresada en proporciones.",
          "Nunca se le envían el nombre, el DNI, la fecha de nacimiento, el correo ni los datos del representante legal.",
        ],
      },
      {
        h: "Con quién se comparten",
        p: [
          "Los datos no se venden ni se ceden a terceros. Para funcionar, NextVest usa servicios de terceros: el envío de correos, el proveedor de inteligencia artificial, el proveedor de precios de mercado, que no recibe datos personales, y el alojamiento del sistema y de la base de datos.",
          "Los datos también pueden compartirse si una norma o una autoridad competente lo exige.",
        ],
      },
      {
        h: "Seguridad",
        p: [
          "La contraseña se guarda cifrada y no es visible para el equipo. La sesión se mantiene con un token guardado en el navegador del dispositivo, que se elimina al cerrar sesión.",
        ],
      },
      {
        h: "Cuánto tiempo se guardan",
        p: ["Los datos se conservan mientras la cuenta exista. Podés pedir su eliminación en cualquier momento."],
      },
      {
        h: "Tus derechos",
        p: [
          "Podés pedir acceso, corrección o eliminación de tus datos, de acuerdo con la Ley 25.326 de Protección de los Datos Personales. En el caso de los menores, también puede hacerlo el representante legal. Para ejercer estos derechos, escribinos a " + CONTACT_EMAIL + ".",
          "La Agencia de Acceso a la Información Pública es el órgano de control de la Ley 25.326 y atiende las denuncias y reclamos relacionados con el incumplimiento de las normas de protección de datos personales.",
        ],
      },
      {
        h: "Cambios",
        p: ["Esta política puede actualizarse. Las modificaciones se publican en esta página."],
      },
    ],
  },
  contacto: {
    title: "Contacto",
    sections: [
      {
        h: "Escribinos",
        p: [
          "Si tenés dudas sobre la plataforma, sobre una cuenta o sobre tus datos, escribinos a " + CONTACT_EMAIL + ".",
          "NextVest es un proyecto educativo: la respuesta puede demorar algunos días.",
        ],
      },
    ],
  },
};

export default function Legal({ page }) {
  const data = PAGES[page];
  return (
    <div className="legal">
      <header className="legal-top">
        <Link to="/" className="legal-logo">
          <img src="/nv-logo-blanco.svg" alt="" height="22" />
          <span>NextVest</span>
        </Link>
        <Link to="/" className="legal-back">← Volver al inicio</Link>
      </header>

      <main className="legal-main">
        <article className="legal-card">
          <h1>{data.title}</h1>
          {data.sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </section>
          ))}
        </article>
      </main>

      <footer className="legal-foot">NextVest · Simulador educativo. No se opera con dinero real.</footer>
    </div>
  );
}
