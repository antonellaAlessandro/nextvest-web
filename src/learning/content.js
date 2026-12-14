// Contenido de la ruta de aprendizaje: 5 etapas.
// Para cambiar un texto, se edita acá. Lo que va entre ** se muestra en negrita.
// Cada sección puede llevar un "visual": el nombre de un gráfico de learning/Visuals.jsx.
// El examen final NO está acá: sus preguntas y respuestas viven en el backend.

export const TOTAL_STAGES = 5;

export const STAGES = [
  {
    n: 1,
    title: "Ahorrar",
    short: "En qué se va tu plata y cómo separar una parte",
    intro:
      "Ahorrar es guardar una parte del dinero que recibís (una mesada, un regalo, un trabajo) en lugar de gastarlo todo, para usarlo más adelante en algo que querés o necesitás. Para seguir el hilo de todo el recorrido vas a acompañar a Delfi, que entre regalos y trabajos ocasionales juntó $ 100.000. Todo empieza con una pregunta simple: ¿en qué se va el dinero?",
    sections: [
      {
        title: "Primero, mirar en qué se va",
        text: "Delfi anotó durante una semana todo lo que gastó. Entre delivery, kiosco y viajes en app se le iban unos $ 5.000 por semana, casi $ 20.000 al mes, sin darse cuenta. Eso son los **gastos hormiga**: gastos chicos y repetidos que parecen no pesar, pero sumados pesan. Para detectarlos, anotá una semana todo lo que gastás y mirá cuáles eran evitables.",
        visual: "hormiga",
      },
      {
        title: "Después, pensar antes de comprar",
        text: "Delfi quiere unos auriculares de $ 60.000 y en la tienda le ofrecen 6 cuotas que suman $ 78.000 (números de ejemplo). Cuando las cuotas llevan interés, terminás pagando de más. A veces hay cuotas sin interés, pero igual conviene comparar con el precio de contado. Antes de comprar, preguntate si lo necesitás, si hay una alternativa más económica y cuánto terminás pagando en total.",
        visual: "cuotas",
      },
      {
        title: "Una regla simple",
        text: "Lo recomendado es reservar como mínimo el 10 % de lo que recibís. Delfi decide separar primero ese 10 % de sus $ 100.000, es decir $ 10.000, y vivir con el resto. Separar primero, aunque sea una parte chica, funciona mejor que ahorrar lo que sobra, porque lo que sobra casi nunca alcanza. Además, conviene tener una reserva aparte para imprevistos. En el resto de la ruta, todos los números de Delfi parten de esos $ 10.000.",
        visual: "separar",
      },
    ],
    nextvest:
      "Tu **saldo virtual** arranca en $ 500.000 y cada mes se suman otros $ 500.000, como una mesada: es plata para practicar, no se gasta ni se puede perder dinero real. Aun así, conviene tratarlo como si fuera tuyo: decidir cuánto asignar a cada compra es el mismo hábito que ahorrar. Además, en las pantallas de la app vas a ver arriba a la derecha un botón **?**: tocalo y te explica, paso a paso, cada parte de lo que estás viendo.",
    takeaways: [
      "Los gastos chicos y repetidos también suman.",
      "Antes de comprar a cuotas, mirá cuánto pagás en total.",
      "Separar primero funciona mejor que ahorrar lo que sobra.",
    ],
    next: "Delfi ya tiene $ 10.000 separados. Pero ¿alcanza con guardarlos? ¿Qué les pasa con el paso del tiempo? Eso lo vemos en la etapa 2.",
  },
  {
    n: 2,
    title: "El dinero y el tiempo",
    short: "Inflación, costo del dinero e interés compuesto",
    previously:
      "En la etapa 1, Delfi separó $ 10.000. Ahora la pregunta es qué les pasa a esos $ 10.000 con el paso del tiempo.",
    intro:
      "En esta etapa vemos qué le pasa al dinero ahorrado con el paso del tiempo. Una palabra que vas a escuchar mucho es **capital**: es el dinero con el que empezás. En este caso, los $ 10.000 que separó Delfi.",
    sections: [
      {
        title: "Inflación: guardar no alcanza",
        text: "Es el aumento general de los precios. Con $ 10.000 hoy se compra más que con los mismos $ 10.000 dentro de un año, si los precios suben. Supongamos, como ejemplo, que en un año los precios suben un 10 %: lo que hoy cuesta $ 10.000 pasa a costar $ 11.000. Si Delfi deja sus $ 10.000 guardados sin hacerles nada, dentro de un año le alcanzan para comprar menos. Por eso no alcanza con guardar: hay que pensar en que el dinero no pierda valor. En Argentina, por la inflación, mucha gente piensa sus ahorros en dólares. Pero el dólar también cambia de precio, así que tampoco es una garantía.",
        visual: "inflacion",
      },
      {
        title: "Costo del dinero",
        text: "Tener la plata quieta tiene un costo: lo que podrías haber ganado si la hubieras puesto a trabajar. Y pedir plata prestada tiene un costo real: el interés que se paga, como en las cuotas de los auriculares de la etapa 1.",
      },
      {
        title: "Interés compuesto: poner el dinero a trabajar",
        text: "La **tasa de interés** es el porcentaje que se paga o se gana por usar el dinero durante un período, normalmente un año. Hay dos formas de calcular el interés. Con **interés simple**, el interés se calcula siempre sobre el capital inicial, así que ganás lo mismo todos los años. Con **interés compuesto**, los intereses que ganaste se suman al capital y, a partir de ahí, generan nuevos intereses. Ejemplo con una tasa de interés anual del 15 % sobre los $ 10.000 de Delfi: con interés simple gana $ 1.500 por año; con interés compuesto, termina el primer año con $ 11.500 y el segundo año el 15 % se calcula sobre $ 11.500, así que llega a $ 13.225.",
        visual: "compuesto",
      },
      {
        title: "Por qué importa empezar temprano",
        text: "Con interés simple, el segundo año Delfi ganaría otra vez $ 1.500 y tendría $ 13.000, contra $ 13.225 con interés compuesto. La diferencia parece chica al principio y crece con los años: en el gráfico, a los 10 años es de más de $ 15.000. Cuanto antes empieza, más tiempo tiene para crecer. Y para ganarle a la inflación, la tasa tiene que superarla: en el ejemplo, 15 % contra 10 %.",
      },
    ],
    nextvest:
      "Por eso el simulador existe: para practicar cómo hacer que el dinero trabaje antes de usar dinero real, viendo cómo cambian los precios en el tiempo.",
    takeaways: [
      "La inflación hace que el dinero guardado compre menos con el tiempo.",
      "Pedir plata prestada tiene un costo: el interés.",
      "El interés compuesto hace crecer el dinero y, cuanto antes empieza, mejor.",
    ],
    next: "Para que el dinero de Delfi crezca hay que ponerla donde pueda ganar. Eso es invertir, y viene con una condición: el riesgo. Lo vemos en la etapa 3.",
  },
  {
    n: 3,
    title: "De ahorrar a invertir",
    short: "Riesgo, diversificación y perfil de inversor",
    previously:
      "En la etapa 2, Delfi vio que guardar no alcanza y que el interés compuesto hace crecer la plata. Ahora toca ver cómo se logra eso.",
    intro:
      "Ahorrar es guardar. Invertir es poner ese dinero en algo que puede crecer, aceptando que también puede bajar.",
    sections: [
      {
        title: "Riesgo y rendimiento",
        text: "El **rendimiento** es lo que ganás o perdés con una inversión, en porcentaje. Rendimiento y riesgo van juntos: lo que promete ganar más suele tener más chances de perder valor en el camino. Imaginá que los $ 10.000 de Delfi bajan a $ 9.000 en el primer mes y después se recuperan hasta $ 10.300. Eso es riesgo: el camino no es una línea recta. No existe una inversión que dé mucho y sin riesgo: si alguien lo promete, hay que desconfiar.",
        visual: "riesgo",
      },
      {
        title: "Invertí solo lo que podés dejar quieto",
        text: "El valor de una inversión sube y baja. Si necesitás la plata pronto, podés tener que vender justo cuando está más baja. Por eso Delfi invierte solo lo que no va a necesitar en un tiempo: sus gastos del mes y su reserva para imprevistos quedan aparte.",
      },
      {
        title: "Diversificar",
        text: "Para cuidarse del riesgo, Delfi puede repartir sus $ 10.000 en distintas cosas en lugar de ponerlos todos en una sola. Diversificar es repartir el dinero para que un mal resultado no lo afecte todo: la idea de no poner todos los huevos en la misma canasta. Reduce el riesgo, pero no lo elimina.",
        visual: "diversificar",
      },
      {
        title: "Perfil de inversor",
        text: "¿Cuánto riesgo acepta cada uno? El perfil de inversor describe cuánto riesgo estás dispuesto a aceptar y cuánto tiempo podés esperar. En general existen tres:",
        items: [
          {
            term: "Conservador",
            text: "prioriza que el dinero se mantenga estable, aunque gane menos. Prefiere instrumentos de menor variación y tolera poco las caídas.",
          },
          {
            term: "Moderado",
            text: "acepta variaciones mayores a cambio de buscar más rendimiento a mediano plazo. Por ejemplo, ver que una acción baja un 5 % en una semana no lo hace salir corriendo.",
          },
          {
            term: "Arriesgado",
            text: "busca el mayor rendimiento posible y acepta perder una parte importante de lo invertido, incluso en poco tiempo. Suele operar instrumentos muy cambiantes.",
          },
        ],
      },
      {
        title: "Por qué NextVest tiene solo dos",
        text: "En los brokers reales el perfil arriesgado existe, pero NextVest es una plataforma para adolescentes de 13 a 17 años. A esta edad todavía se está aprendiendo cómo se mueven los precios, y no tiene sentido practicar con instrumentos pensados para perder mucho en poco tiempo. Por eso la app ofrece solo Conservador y Moderado: alcanzan para aprender a invertir sin exponerte a riesgos extremos. Cuando seas adulto y operes con dinero real, vas a poder elegir entre los tres.",
      },
    ],
    nextvest:
      "Al final de esta etapa hacés el **test de perfil de inversor**. Su resultado define qué instrumentos podés operar. Es una guía para practicar, no un asesoramiento financiero.",
    needsProfile: true,
    takeaways: [
      "Más rendimiento suele traer más riesgo.",
      "Nadie puede asegurar ganancias sin riesgo.",
      "Diversificar es repartir para que un mal resultado no lo afecte todo.",
      "Tu perfil de inversor define qué instrumentos podés operar.",
    ],
    next: "Con su perfil definido, Delfi necesita saber qué opciones tiene para invertir. Esas opciones se llaman instrumentos y las vemos en la etapa 4.",
  },
  {
    n: 4,
    title: "Los instrumentos",
    short: "Acciones, bonos, CEDEARs y FCI",
    previously:
      "En la etapa 3, Delfi supo que invertir implica riesgo y definió su perfil. Ahora mira qué puede comprar.",
    intro:
      "El mercado es el lugar donde se compran y se venden instrumentos financieros. Los precios cambian durante el día según cuánta gente quiere comprar y cuánta quiere vender.",
    sections: [
      {
        title: "Los cuatro instrumentos que vas a ver",
        visual: "instrumentos",
        items: [
          {
            term: "Acción",
            text: "una parte pequeña de una empresa. Si a la empresa le va bien, su valor puede subir; si le va mal, puede bajar.",
          },
          {
            term: "Bono",
            text: "un préstamo que le hacés a un gobierno o a una empresa. Te pagan intereses y, en la fecha de vencimiento, te devuelven el dinero, si quien lo emitió cumple. Antes de esa fecha, su precio en el mercado puede subir o bajar. Cada bono tiene sus propios riesgos.",
          },
          {
            term: "CEDEAR",
            text: "un certificado que representa acciones de empresas del exterior y se compra en pesos en el mercado argentino. Su precio depende de la empresa y también del tipo de cambio: puede moverse aunque la empresa no cambie.",
          },
          {
            term: "FCI (fondo común de inversión)",
            text: "un fondo donde muchas personas juntan su dinero y profesionales lo invierten en distintos instrumentos. Permite diversificar con poca plata, algo útil para alguien que, como Delfi, empieza con $ 10.000. Hay fondos muy distintos entre sí: unos son más estables y otros más variables.",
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
        visual: "variacion",
      },
      {
        title: "Lo que hizo Delfi",
        text: "Con perfil moderado, Delfi reparte sus $ 10.000 entre tres instrumentos: $ 4.000 en un FCI, $ 3.500 en un CEDEAR y $ 2.500 en una acción. Es un ejemplo para seguir la historia, no una recomendación.",
      },
    ],
    nextvest:
      "La pantalla **Mercado** muestra los instrumentos con precios reales tomados del mercado argentino. Cada fila tiene el **ticker**, el nombre, el precio y la variación, con los botones Comprar y Vender. El ticker es la abreviatura de un instrumento: un código corto, de pocas letras, que lo identifica en el mercado, igual que una sigla. Por ejemplo, MELI es el ticker de las acciones de Mercado Libre.",
    takeaways: [
      "Acción, bono, CEDEAR y FCI son formas distintas de invertir, cada una con sus riesgos.",
      "Algunos instrumentos solo están disponibles para el perfil moderado.",
      "La variación dice cuánto cambió el precio, pero un día no predice el futuro.",
    ],
    next: "Delfi ya eligió dónde invertir. ¿Y después? Hay que saber leer lo que se tiene. Eso lo vemos en la etapa 5.",
  },
  {
    n: 5,
    title: "Tu portafolio",
    short: "Cómo leer lo que comprás y tu primera orden",
    previously:
      "En la etapa 4, Delfi conoció los instrumentos y repartió sus $ 10.000. Ahora mira cómo queda todo junto.",
    intro:
      "El portafolio es el conjunto de todo lo que compraste. Cada instrumento que tenés es una posición: cuántas unidades tenés y a qué precio promedio las compraste.",
    sections: [
      {
        title: "El portafolio de Delfi",
        text: "Así queda lo que Delfi compró. Un gráfico circular muestra cuánto pesa cada instrumento sobre el total: es la forma más rápida de ver si tu plata está repartida.",
        visual: "portafolio",
      },
      {
        title: "Ganancia y pérdida",
        text: "Se calcula comparando lo que vale hoy lo que tenés con lo que pagaste por eso. Si Delfi compró una acción a $ 100 y hoy vale $ 120, tiene una ganancia de $ 20 por unidad. Si vale menos, hay pérdida. Mientras no vendés, esa ganancia o pérdida es solo \"en papel\": puede cambiar al día siguiente.",
        visual: "ganancia",
      },
      {
        title: "Diversificar en la práctica",
        text: "Volvemos a la idea de la etapa 3. Mirar tu portafolio sirve para ver si todo tu dinero está en un solo instrumento o repartido. Si un solo instrumento pesa casi todo, un mal día de ese instrumento te afecta mucho.",
      },
      {
        title: "Antes de operar",
        text: "Revisá el resumen de la orden, que muestra instrumento, cantidad, precio y total. Verificá que coincida con lo que querés hacer antes de confirmar. No hace falta operar todos los días: comprar y vender muy seguido no te hace ganar más. En un broker real, además, cada operación suele tener comisiones e impuestos; en NextVest no se cobran, para que practiques sin esa parte.",
        visual: "orden",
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
  },
];

export function getStage(n) {
  return STAGES.find((s) => s.n === Number(n)) ?? null;
}
