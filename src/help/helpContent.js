// Textos de la guía "Explicame esta pantalla".
// Cada paso apunta a un elemento de la pantalla marcado con data-help="id".
// Si un elemento no está en pantalla (por ejemplo, un portafolio vacío), ese paso se saltea.

export const HELP = {
  inicio: [
    {
      id: "valor",
      title: "Valor del portafolio",
      body: "Es lo que valen hoy todas tus inversiones juntas. Debajo ves cuánto ganaste o perdiste respecto de lo que pagaste, en pesos y en porcentaje.",
    },
    {
      id: "saldo",
      title: "Saldo disponible",
      body: "Es dinero virtual para practicar. Empezás con $ 500.000 y cada mes se suman otros $ 500.000, como una mesada. Baja cuando comprás y sube cuando vendés, así que conviene decidir cuánto asignar a cada compra.",
    },
    {
      id: "mercado",
      title: "Mercado",
      body: "Algunos instrumentos con su precio y su variación. Con Comprar abrís el detalle de la orden.",
    },
    {
      id: "portafolio",
      title: "Mi portafolio",
      body: "Lo que ya tenés, con su valor actual. Con Vender abrís la orden de venta.",
    },
    {
      id: "evolucion",
      title: "Evolución del portafolio",
      body: "Muestra cómo fue cambiando el valor de tus inversiones día a día, calculado con las operaciones que hiciste. El último punto es el valor de hoy. Pasá el mouse por la línea para ver cada día.",
    },
  ],
  mercado: [
    {
      id: "lista",
      title: "Instrumentos disponibles",
      body: "Acá están los instrumentos que podés ver: acciones, bonos, CEDEARs y FCI, con precios reales del mercado argentino.",
    },
    {
      id: "filtros",
      title: "Filtros",
      body: "Filtrá por tipo de instrumento para ver solo los que te interesan.",
    },
    {
      id: "fila",
      title: "Cómo leer una fila",
      body: "Cada fila muestra el ticker (el código corto), el nombre, el precio y la variación. Con Comprar abrís la orden. Vender aparece si ya tenés ese instrumento.",
    },
    {
      id: "orden",
      title: "Tu orden",
      body: "Acá aparece el detalle de la orden. Primero elegís la cantidad, después revisás el resumen (instrumento, cantidad, precio y total) y recién ahí confirmás. Si el instrumento no corresponde a tu perfil, la app te avisa y lo bloquea.",
    },
  ],
  portafolio: [
    {
      id: "vacio",
      title: "Tu portafolio está vacío",
      body: "Cuando hagas tu primera compra, tus instrumentos van a aparecer acá.",
    },
    {
      id: "total",
      title: "Valor total y resultado",
      body: "Es el valor de todo lo que tenés y cuánto ganaste o perdiste respecto de lo que pagaste. Mientras no vendas, es solo ganancia o pérdida en papel: puede cambiar mañana.",
    },
    {
      id: "posiciones",
      title: "Tus posiciones",
      body: "Cada fila es una posición: cuántas unidades tenés de un instrumento y cuánto valen hoy. Con Vender abrís la orden de venta.",
    },
    {
      id: "distribucion",
      title: "Distribución",
      body: "El gráfico circular muestra cuánto pesa cada instrumento. Sirve para ver si tu dinero está repartido o concentrado en uno solo.",
    },
  ],
  actividad: [
    {
      id: "vacio",
      title: "Todavía no hiciste operaciones",
      body: "Cuando compres o vendas un instrumento, vas a verlo acá.",
    },
    {
      id: "historial",
      title: "Historial de operaciones",
      body: "Acá quedan registradas todas las operaciones que hiciste.",
    },
    {
      id: "filtros",
      title: "Filtros",
      body: "Filtrá para ver solo las compras o solo las ventas.",
    },
    {
      id: "fila",
      title: "Cómo leer una operación",
      body: "Cada fila muestra el instrumento, si fue compra o venta, la fecha, la cantidad por el precio de cada unidad y el total.",
    },
  ],
};
