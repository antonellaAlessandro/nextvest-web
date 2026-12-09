// Contenido de la ruta de aprendizaje: 5 etapas.
// Para cambiar un texto, se edita acá. Lo que va entre ** se muestra en negrita.
// El examen final NO está acá: sus preguntas y respuestas viven en el backend.

export const TOTAL_STAGES = 5;

export const STAGES = [
  {
    n: 1,
    title: "Ahorrar",
    short: "En qué se va tu plata y cómo separar una parte",
    intro:
      "Ahorrar es guardar una parte de lo que recibimos hoy para usarla después. Para seguir el hilo de todo el recorrido vas a acompañar a Valen, que entre regalos y changas juntó $ 100.000. Todo empieza con una pregunta simple: ¿en qué se va la plata?",
    sections: [
      {
        title: "Primero, mirar en qué se va",
        text: "Valen anotó durante una semana todo lo que gastó. Descubrió que entre delivery, kiosco y viajes en app se le iban unos $ 5.000 por semana, casi $ 20.000 al mes, sin darse cuenta. Eso son los **gastos hormiga**: gastos chicos y repetidos que parecen no pesar, pero sumados pesan. Para detectarlos, anotá una semana todo lo que gastás y mirá cuáles eran evitables.",
      },
      {
        title: "Después, pensar antes de comprar",
        text: "Valen quiere unos auriculares de $ 60.000 y en la tienda le ofrecen 6 cuotas que suman $ 78.000 (números de ejemplo). Comprar a cuotas algo caro cuando hay una opción más barata que cumple la misma función significa pagar de más: las cuotas suelen incluir intereses. Antes de comprar, conviene preguntarse si lo necesitás, si hay una alternativa más económica y cuánto terminás pagando en total.",
      },
      {
        title: "Una regla simple",
        text: "Valen decide separar primero $ 30.000 de sus $ 100.000 y vivir con el resto. Separar primero una parte de lo que recibís, aunque sea chica, y gastar lo que queda. Ahorrar lo que sobra casi nunca funciona.",
      },
    ],
    nextvest:
      "Tu **saldo virtual** es plata para practicar: no se gasta ni se puede perder dinero real. Aun así, conviene tratarlo como si fuera tuyo: decidir cuánto asignar a cada compra es el mismo hábito que ahorrar. Además, en las pantallas de la app vas a ver arriba a la derecha un botón **?**: tocalo y te explica, paso a paso, cada parte de lo que estás viendo.",
    takeaways: [
      "Los gastos chicos y repetidos también suman.",
      "Antes de comprar a cuotas, mirá cuánto pagás en total.",
      "Separar primero funciona mejor que ahorrar lo que sobra.",
    ],
    next: "Valen ya tiene $ 30.000 separados. Pero ¿alcanza con guardarlos? ¿Qué les pasa con el paso del tiempo? Eso lo vemos en la etapa 2.",
    quick: {
      question: "Valen recibe $ 100.000. ¿Cuándo conviene que separe el ahorro?",
      options: [
        { id: "A", text: "Al final del mes, con lo que sobre" },
        { id: "B", text: "Apenas cobra, antes de gastar" },
        { id: "C", text: "Cuando tenga una meta grande" },
      ],
      correct: "B",
      explanation:
        "Ahorrar lo que sobra casi nunca funciona. Separar primero hace que el ahorro sea una decisión.",
    },
  },
  {
    n: 2,
    title: "El dinero y el tiempo",
    short: "Inflación, costo del dinero e interés compuesto",
    previously:
      "En la etapa 1, Valen separó $ 30.000. Ahora la pregunta es qué les pasa a esos $ 30.000 con el paso del tiempo.",
    intro:
      "El dinero no vale lo mismo a lo largo del tiempo. Con $ 10.000 hoy se compra más que con $ 10.000 dentro de un año si los precios suben.",
    sections: [
      {
        title: "Inflación: guardar no alcanza",
        text: "Es el aumento general de los precios. Supongamos, como ejemplo inventado, que en un año los precios suben un 10 %: lo que hoy cuesta $ 30.000 pasa a costar $ 33.000. Si Valen deja sus $ 30.000 guardados sin hacerles nada, dentro de un año le alcanzan para comprar menos. Por eso no alcanza con guardar: hay que pensar en que el dinero no pierda valor.",
      },
      {
        title: "Costo del dinero",
        text: "Tener plata tiene un costo de oportunidad: lo que podrías haber ganado si la hubieras puesto a trabajar. Y pedir plata prestada tiene un costo real: el interés que se paga, como en las cuotas de los auriculares de la etapa 1.",
      },
      {
        title: "Interés compuesto: poner el dinero a trabajar",
        text: "Es cuando los intereses que ganaste se suman al capital y, a partir de ahí, generan nuevos intereses. Ejemplo con una tasa anual inventada del 15 %: los $ 30.000 de Valen se convierten en $ 34.500 al primer año. Al segundo año el 15 % se calcula sobre $ 34.500 y llega a $ 39.675. Con interés simple, el segundo año ganaría otra vez $ 4.500 y tendría $ 39.000. La diferencia parece chica al principio y crece con los años. Cuanto antes empieza, más tiempo tiene para crecer. Y para ganarle a la inflación, la tasa tiene que superarla: en el ejemplo, 15 % contra 10 %.",
      },
    ],
    nextvest:
      "Por eso el simulador existe: para practicar cómo hacer que el dinero trabaje antes de usar dinero real, viendo cómo cambian los precios en el tiempo.",
    takeaways: [
      "La inflación hace que el dinero guardado compre menos con el tiempo.",
      "Pedir plata prestada tiene un costo: el interés.",
      "El interés compuesto hace crecer el dinero y, cuanto antes empieza, mejor.",
    ],
    next: "Para que la plata de Valen crezca hay que ponerla donde pueda ganar. Eso es invertir, y viene con una condición: el riesgo. Lo vemos en la etapa 3.",
    quick: {
      question:
        "Valen tiene $ 30.000 a una tasa anual del 15 % con interés compuesto. ¿Cuánto tiene a los dos años?",
      options: [
        { id: "A", text: "$ 39.000" },
        { id: "B", text: "$ 34.500" },
        { id: "C", text: "$ 39.675" },
      ],
      correct: "C",
      explanation:
        "El segundo año el 15 % se calcula sobre $ 34.500, no sobre $ 30.000. Con interés simple tendría $ 39.000.",
    },
  },
  {
    n: 3,
    title: "De ahorrar a invertir",
    short: "Riesgo, diversificación y perfil de inversor",
    previously:
      "En la etapa 2, Valen vio que guardar no alcanza y que el interés compuesto hace crecer la plata. Ahora toca ver cómo se logra eso.",
    intro:
      "Ahorrar es guardar. Invertir es poner ese dinero en algo que puede crecer, aceptando que también puede bajar.",
    sections: [
      {
        title: "Riesgo y rendimiento",
        text: "Van juntos. Valen quiere que sus $ 30.000 crezcan, pero tiene que aceptar que también pueden bajar. Lo que promete ganar más suele tener más chances de perder valor en el camino. No existe una inversión que dé mucho y sin riesgo: si alguien lo promete, hay que desconfiar.",
      },
      {
        title: "Diversificar",
        text: "Para cuidarse del riesgo, Valen puede repartir sus $ 30.000 en distintas cosas en lugar de ponerlos todos en una sola. Diversificar es repartir el dinero para que un mal resultado no lo afecte todo. Es la idea de no poner todos los huevos en la misma canasta.",
      },
      {
        title: "Perfil de inversor",
        text: "¿Cuánto riesgo acepta cada uno? El perfil de inversor es una forma de describir cuánto riesgo estás dispuesto a aceptar y cuánto tiempo podés esperar. En NextVest hay dos:",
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
    takeaways: [
      "Más rendimiento suele traer más riesgo.",
      "Diversificar es repartir para que un mal resultado no lo afecte todo.",
      "Tu perfil de inversor define qué instrumentos podés operar.",
    ],
    next: "Con su perfil definido, Valen necesita saber qué opciones tiene para invertir. Esas opciones se llaman instrumentos y las vemos en la etapa 4.",
    quick: {
      question: "Alguien le promete a Valen mucho rendimiento y sin ningún riesgo. ¿Qué conviene hacer?",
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
    title: "Los instrumentos",
    short: "Acciones, bonos, CEDEARs y FCI",
    previously:
      "En la etapa 3, Valen supo que invertir implica riesgo y definió su perfil. Ahora mira qué puede comprar.",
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
            text: "un fondo donde muchas personas juntan su dinero y profesionales lo invierten en distintos instrumentos. Permite diversificar con poca plata, algo útil para alguien que, como Valen, empieza con $ 30.000.",
          },
        ],
      },
      {
        title: "Cada perfil, sus instrumentos",
        text: "No todos los instrumentos están disponibles para todos los perfiles: algunos solo para el perfil moderado. Si intentás comprar uno que no corresponde al tuyo, la app te avisa y bloquea la compra.",
      },
      {
        title: "Variación",
        text: "Es cuánto cambió el precio respecto de antes, en porcentaje. Una flecha hacia arriba y un número positivo indican que subió; hacia abajo, que bajó. Una variación de un día no dice nada sobre el futuro.",
      },
    ],
    nextvest:
      "La pantalla **Mercado** muestra los instrumentos con precios reales tomados del mercado argentino. Cada fila tiene el ticker (el código corto), el nombre, el precio y la variación, con los botones Comprar y Vender.",
    takeaways: [
      "Acción, bono, CEDEAR y FCI son formas distintas de invertir.",
      "Algunos instrumentos solo están disponibles para el perfil moderado.",
      "La variación dice cuánto cambió el precio, pero un día no predice el futuro.",
    ],
    next: "Valen elige dónde invertir y compra. ¿Y después? Hay que saber leer lo que se tiene. Eso lo vemos en la etapa 5.",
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
    short: "Cómo leer lo que comprás y tu primera orden",
    previously:
      "En la etapa 4, Valen conoció los instrumentos y eligió dónde poner sus $ 30.000. Ahora mira cómo queda todo junto.",
    intro:
      "El portafolio es el conjunto de todo lo que compraste. Cada instrumento que tenés es una posición: cuántas unidades tenés y a qué precio promedio las compraste.",
    sections: [
      {
        title: "Ganancia y pérdida",
        text: "Se calcula comparando lo que vale hoy lo que tenés con lo que pagaste por eso. Si Valen compró una acción a $ 100 y hoy vale $ 120, tiene una ganancia de $ 20 por unidad. Si vale menos, hay pérdida. Mientras no vendés, esa ganancia o pérdida es solo \"en papel\": puede cambiar al día siguiente.",
      },
      {
        title: "Diversificar en la práctica",
        text: "Volvemos a la idea de la etapa 3. Mirar tu portafolio sirve para ver si todo tu dinero está en un solo instrumento o repartido. Si un solo instrumento pesa casi todo, un mal día de ese instrumento te afecta mucho.",
      },
      {
        title: "Antes de operar",
        text: "Revisá el resumen de la orden, que muestra instrumento, cantidad, precio y total. Verificá que coincida con lo que querés hacer antes de confirmar.",
      },
    ],
    nextvest:
      "La pantalla **Portafolio** muestra tus posiciones con su valor actual y su ganancia o pérdida. La pantalla **Actividad** lista las operaciones que hiciste. Tu **saldo** es lo que te queda disponible para operar.",
    takeaways: [
      "Una posición es cuántas unidades tenés y a qué precio promedio las compraste.",
      "Mientras no vendés, ganar o perder es solo en papel.",
      "Revisá el resumen de la orden antes de confirmar.",
    ],
    next: "Cerraste el recorrido: de ahorrar a leer tu portafolio. Lo que sigue es el examen final. Si lo aprobás, se habilitan Comprar y Vender.",
    quick: {
      question:
        "Si un solo instrumento pesa casi todo el portafolio de Valen, ¿qué pasa en un mal día de ese instrumento?",
      options: [
        { id: "A", text: "No lo afecta" },
        { id: "B", text: "Lo afecta mucho" },
        { id: "C", text: "Se compensa solo" },
      ],
      correct: "B",
      explanation:
        "Si un solo instrumento pesa casi todo, un mal día de ese instrumento afecta mucho. Por eso conviene diversificar.",
    },
  },
];

export function getStage(n) {
  return STAGES.find((s) => s.n === Number(n)) ?? null;
}
