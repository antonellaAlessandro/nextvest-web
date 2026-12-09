// Contenido de la ruta de aprendizaje: 5 etapas.
// Para cambiar un texto, se edita acá. Lo que va entre ** se muestra en negrita.
// El examen final NO está acá: sus preguntas y respuestas viven en el backend.

export const TOTAL_STAGES = 5;

export const STAGES = [
  {
    n: 1,
    title: "Ahorrar",
    short: "Gastos hormiga, consumo y deudas",
    intro:
      "Ahorrar es guardar una parte de lo que ganamos hoy para usarla después. Antes de pensar en invertir, hay que tener algo para invertir, y eso empieza por mirar en qué se va la plata.",
    sections: [
      {
        title: "Gastos hormiga",
        text: "Son gastos chicos y repetidos que parecen no pesar: un delivery, un viaje en Uber, una gaseosa, una suscripción que no usamos. Cada uno es poco, pero sumados al mes pueden ser una parte importante de lo que tenés. Para detectarlos, anotá una semana todo lo que gastás y mirá cuáles eran evitables.",
      },
      {
        title: "Consumo y deudas",
        text: "Comprar a cuotas algo caro cuando hay una opción más barata que cumple la misma función significa pagar de más: las cuotas suelen incluir intereses. Antes de comprar, conviene preguntarse si lo necesitás, si hay una alternativa más económica y cuánto terminás pagando en total.",
      },
      {
        title: "Una regla simple",
        text: "Separar primero una parte de lo que recibís, aunque sea chica, y gastar lo que queda. Ahorrar lo que sobra casi nunca funciona.",
      },
    ],
    nextvest:
      "Tu **saldo virtual** es plata para practicar: no se gasta ni se puede perder dinero real. Aun así, conviene tratarlo como si fuera tuyo: decidir cuánto asignar a cada compra es el mismo hábito que ahorrar.",
    quick: {
      question: "Cobrás $ 100.000. ¿Cuándo conviene separar el ahorro?",
      options: [
        { id: "A", text: "Al final del mes, con lo que sobre" },
        { id: "B", text: "Apenas cobro, antes de gastar" },
        { id: "C", text: "Cuando tenga una meta grande" },
      ],
      correct: "B",
      explanation:
        "Ahorrar lo que sobra casi nunca funciona. Separar primero hace que el ahorro sea una decisión.",
    },
  },
  {
    n: 2,
    title: "El valor del dinero",
    short: "Inflación, costo del dinero e interés compuesto",
    intro:
      "El dinero no vale lo mismo a lo largo del tiempo. Con $ 10.000 hoy se compra más que con $ 10.000 dentro de un año si los precios suben.",
    sections: [
      {
        title: "Inflación",
        text: "Es el aumento general de los precios. Si ahorrás plata y no le pasás nada, con el tiempo alcanza para comprar menos. Por eso no alcanza con guardar: hay que pensar en que el dinero no pierda valor.",
      },
      {
        title: "Costo del dinero",
        text: "Tener plata tiene un costo de oportunidad: lo que podrías haber ganado si la hubieras puesto a trabajar. Y pedir plata prestada tiene un costo real: el interés que se paga.",
      },
      {
        title: "Interés compuesto",
        text: "Es cuando los intereses que ganaste se suman al capital y, a partir de ahí, generan nuevos intereses. Ejemplo simple, con una tasa anual inventada del 10 %: si invertís $ 1.000, al año tenés $ 1.100. Al segundo año el 10 % se calcula sobre $ 1.100, y tenés $ 1.210. Con el interés simple, el segundo año ganarías otra vez $ 100 y tendrías $ 1.200. La diferencia parece chica al principio y crece con los años. Cuanto antes empieza, más tiempo tiene para crecer.",
      },
    ],
    nextvest:
      "Por eso el simulador existe: para practicar cómo hacer que el dinero trabaje antes de usar dinero real, viendo cómo cambian los precios en el tiempo.",
    quick: {
      question:
        "Con una tasa anual del 10 %, invertís $ 1.000 con interés compuesto. ¿Cuánto tenés a los dos años?",
      options: [
        { id: "A", text: "$ 1.200" },
        { id: "B", text: "$ 1.210" },
        { id: "C", text: "$ 1.100" },
      ],
      correct: "B",
      explanation:
        "El segundo año el 10 % se calcula sobre $ 1.100, no sobre $ 1.000. Con interés simple tendrías $ 1.200.",
    },
  },
  {
    n: 3,
    title: "De ahorrar a invertir",
    short: "Riesgo, diversificación y perfil de inversor",
    intro:
      "Ahorrar es guardar. Invertir es poner ese dinero en algo que puede crecer, aceptando que también puede bajar.",
    sections: [
      {
        title: "Riesgo y rendimiento",
        text: "Van juntos. Lo que promete ganar más suele tener más chances de perder valor en el camino. No existe una inversión que dé mucho y sin riesgo: si alguien lo promete, hay que desconfiar.",
      },
      {
        title: "Diversificar",
        text: "Es repartir el dinero en distintas cosas para que un mal resultado no lo afecte todo. Es la idea de no poner todos los huevos en la misma canasta.",
      },
      {
        title: "Perfil de inversor",
        text: "Es una forma de describir cuánto riesgo estás dispuesto a aceptar y cuánto tiempo podés esperar. En NextVest hay dos:",
        items: [
          {
            term: "Conservador",
            text: "prioriza que el dinero se mantenga estable, aunque gane menos. Prefiere instrumentos de menor variación y tolera poco las caídas.",
          },
          {
            term: "Moderado",
            text: "acepta variaciones mayores a cambio de buscar más rendimiento a mediano plazo. Puede tener más instrumentos que suben y bajan con más fuerza. Por ejemplo, ver que una acción baja un 5 % en una semana no lo hace salir corriendo.",
          },
        ],
      },
    ],
    nextvest:
      "Al terminar esta etapa hacés el **test de perfil de inversor**. Tu resultado define qué instrumentos podés operar: si intentás comprar uno que no corresponde a tu perfil, la app te avisa y lo bloquea.",
    needsProfile: true,
    quick: {
      question: "Alguien te promete mucho rendimiento y sin ningún riesgo. ¿Qué conviene hacer?",
      options: [
        { id: "A", text: "Invertir todo enseguida" },
        { id: "B", text: "Desconfiar" },
        { id: "C", text: "Invertir solo una parte" },
      ],
      correct: "B",
      explanation:
        "No existe una inversión que dé mucho y sin riesgo: si alguien lo promete, hay que desconfiar.",
    },
  },
  {
    n: 4,
    title: "El mercado",
    short: "Acciones, bonos, CEDEARs y FCI",
    intro:
      "El mercado es el lugar donde se compran y se venden instrumentos financieros. Los precios cambian durante el día según cuánta gente quiere comprar y cuánta quiere vender.",
    sections: [
      {
        title: "Los cuatro instrumentos que vas a ver",
        items: [
          {
            term: "Acción",
            text: "una parte pequeña de una empresa. Si a la empresa le va bien, su valor puede subir; si le va mal, puede bajar.",
          },
          {
            term: "Bono",
            text: "un préstamo que le hacés a un gobierno o a una empresa. Te pagan intereses y, al vencimiento, te devuelven el capital. Cada bono tiene sus propios riesgos.",
          },
          {
            term: "CEDEAR",
            text: "un certificado que representa acciones de empresas del exterior y se compra en pesos en el mercado argentino.",
          },
          {
            term: "FCI (fondo común de inversión)",
            text: "un fondo donde muchas personas juntan su dinero y profesionales lo invierten en distintos instrumentos. Permite diversificar con poca plata.",
          },
        ],
      },
      {
        title: "Variación",
        text: "Es cuánto cambió el precio respecto de antes, en porcentaje. Una flecha hacia arriba y un número positivo indican que subió; hacia abajo, que bajó. Una variación de un día no dice nada sobre el futuro.",
      },
    ],
    nextvest:
      "La pantalla **Mercado** muestra los instrumentos con precios reales tomados del mercado argentino. Cada fila tiene el ticker (el código corto), el nombre, el precio y la variación, con los botones Comprar y Vender. Algunos instrumentos solo están disponibles para el perfil moderado.",
    quick: {
      question: "¿Qué es un CEDEAR?",
      options: [
        { id: "A", text: "Una parte pequeña de una empresa argentina" },
        {
          id: "B",
          text: "Un certificado que representa acciones de empresas del exterior y se compra en pesos",
        },
        { id: "C", text: "Un préstamo a un gobierno" },
      ],
      correct: "B",
      explanation:
        "Un CEDEAR representa acciones de empresas del exterior y se compra en pesos en el mercado argentino.",
    },
  },
  {
    n: 5,
    title: "Tu portafolio",
    short: "Cómo leer lo que comprás",
    intro:
      "El portafolio es el conjunto de todo lo que compraste. Cada instrumento que tenés es una posición: cuántas unidades tenés y a qué precio promedio las compraste.",
    sections: [
      {
        title: "Ganancia y pérdida",
        text: "Se calcula comparando lo que vale hoy lo que tenés con lo que pagaste por eso. Si vale más, hay ganancia; si vale menos, hay pérdida. Mientras no vendés, esa ganancia o pérdida es solo \"en papel\": puede cambiar al día siguiente.",
      },
      {
        title: "Diversificar en la práctica",
        text: "Mirar tu portafolio sirve para ver si todo tu dinero está en un solo instrumento o repartido. Si un solo instrumento pesa casi todo, un mal día de ese instrumento te afecta mucho.",
      },
      {
        title: "Antes de operar",
        text: "Revisá el resumen de la orden, que muestra instrumento, cantidad, precio y total. Verificá que coincida con lo que querés hacer antes de confirmar.",
      },
    ],
    nextvest:
      "La pantalla **Portafolio** muestra tus posiciones con su valor actual y su ganancia o pérdida. La pantalla **Actividad** lista las operaciones que hiciste. Tu **saldo** es lo que te queda disponible para operar.",
    quick: {
      question:
        "Si un solo instrumento pesa casi todo tu portafolio, ¿qué pasa en un mal día de ese instrumento?",
      options: [
        { id: "A", text: "No te afecta" },
        { id: "B", text: "Te afecta mucho" },
        { id: "C", text: "Se compensa solo" },
      ],
      correct: "B",
      explanation:
        "Si un solo instrumento pesa casi todo, un mal día de ese instrumento te afecta mucho. Por eso conviene diversificar.",
    },
  },
];

export function getStage(n) {
  return STAGES.find((s) => s.n === Number(n)) ?? null;
}
