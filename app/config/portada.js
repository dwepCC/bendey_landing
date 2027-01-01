// Contenido de la portada interactiva: los clientes del juego, lo que piden y los cuatro momentos de cada
// aplicación. Lo que cambia por país (moneda, comprobante, medios de pago) lo decide `pais`: 'pe', 'ec' o null en
// la portada general.

const PELO_CORTO = 'M17 25c-2-13 7-18 16-18s18 5 16 18c-3-7-8-9-16-9s-13 2-16 9z'
const PELO_LARGO = 'M14 44c-3-22 3-37 19-37s22 15 19 37l-7 0c3-12 2-20-1-25-7 3-16 2-22-1-4 6-4 14-1 26z'
const foto = (n) => `/portada/${n}.webp`

const TIENDA = {
  items: [
    ['arroz', 'Arroz', 4.8],
    ['huevos', 'Huevos', 8.5],
    ['leche', 'Leche', 4.6],
    ['cafe', 'Café', 8.9],
    ['galletas', 'Galletas', 1.5],
    ['gaseosa', 'Gaseosa', 7],
    ['jugo', 'Jugo', 5.9],
    ['papel', 'Papel x 4', 6.5],
  ],
  clientes: [
    { nombre: 'Rosa', papel: 'Para Rosa', pide: ['huevos', 'leche'], dice: 'Buenos días, vecino. Deme huevos y una leche.', no: 'Eso no, vecino. Huevos y una leche.', gracias: '¡Gracias! Qué rápido.', ropa: '#c83838', piel: '#d99a6c', pelo: PELO_LARGO, colorPelo: '#2b1a12' },
    { nombre: 'Don Julio', papel: 'Para Don Julio', pide: ['arroz', 'cafe', 'galletas'], dice: 'Un arroz, un café y unas galletas, por favor.', no: 'No, joven: arroz, café y galletas.', gracias: 'Hasta mañana, vecino.', ropa: '#2f6b4f', piel: '#c98757', pelo: PELO_CORTO, colorPelo: '#8d949c' },
    { nombre: 'Camila', papel: 'Para Camila', pide: ['gaseosa', 'papel'], dice: 'Mi mamá dice que una gaseosa y papel higiénico.', no: 'Mmm, no. Una gaseosa y papel higiénico.', gracias: '¡Chao!', ropa: '#3a6fc4', piel: '#e3ab7f', pelo: PELO_LARGO, colorPelo: '#4a2a18' },
  ],
}

const RESTO = {
  items: [
    ['ceviche', 'Ceviche', 30],
    ['lomo', 'Lomo saltado', 32],
    ['aji', 'Ají de gallina', 25],
    ['chaufa', 'Arroz chaufa', 24],
    ['causa', 'Causa limeña', 14],
    ['chicha', 'Chicha', 6],
    ['limonada', 'Limonada', 9],
    ['arrozleche', 'Arroz con leche', 8],
  ],
  clientes: [
    { nombre: 'Mesa 4', papel: 'Mesa 4', pide: ['ceviche', 'causa'], dice: 'Un ceviche y una causa, por favor.', no: 'Eso no pedimos. Un ceviche y una causa.', gracias: '¡Gracias! Ya está en cocina.', ropa: '#2f6b4f', piel: '#d99a6c', pelo: PELO_LARGO, colorPelo: '#2b1a12' },
    { nombre: 'Mesa 2', papel: 'Mesa 2', pide: ['lomo', 'aji', 'chicha'], dice: 'Un lomo saltado, un ají de gallina y una chicha.', no: 'No, era lomo, ají de gallina y chicha.', gracias: 'Perfecto, muchas gracias.', ropa: '#3a6fc4', piel: '#c98757', pelo: PELO_CORTO, colorPelo: '#2b1a12' },
    { nombre: 'Mesa 7', papel: 'Mesa 7', pide: ['arrozleche', 'limonada'], dice: 'Solo un arroz con leche y una limonada.', no: 'Eso no. Arroz con leche y limonada.', gracias: '¡Qué rico!', ropa: '#d08a00', piel: '#e3ab7f', pelo: PELO_LARGO, colorPelo: '#4a2a18' },
  ],
}

// En Ecuador los precios del juego van en dólares y a la escala de allá.
const PRECIOS_EC = {
  arroz: 1.25, huevos: 2.1, leche: 1, cafe: 3.5, galletas: 0.5, gaseosa: 1.75, jugo: 1.5, papel: 1.8,
  ceviche: 9, lomo: 9.5, aji: 7.5, chaufa: 6.5, causa: 5, chicha: 2, limonada: 2.5, arrozleche: 2.5,
}

const NOMBRES_EC = { chaufa: 'Chaulafán' }

const FISCAL = {
  pe: 'facturación electrónica SUNAT',
  ec: 'facturación electrónica del SRI',
}

/** Símbolo de la moneda del país; la portada general no muestra ninguno. */
export const moneda = (pais) => (n) => (pais === 'pe' ? 'S/ ' : pais === 'ec' ? '$ ' : '') + n.toFixed(2)

/** Datos del juego para una aplicación ('tienda' | 'resto') y un país. */
export function juegoDe(app, pais) {
  const d = app === 'tienda' ? TIENDA : RESTO
  const fiscal = FISCAL[pais] || 'facturación electrónica en Perú y Ecuador'
  return {
    items: d.items.map(([id, nombre, precio]) => ({ id, nombre: (pais === 'ec' && NOMBRES_EC[id]) || nombre, precio: pais === 'ec' ? PRECIOS_EC[id] : precio, img: foto(id) })),
    clientes: d.clientes,
    ...(app === 'tienda'
      ? {
          papel: pais === 'pe' ? 'Boleta' : pais === 'ec' ? 'Factura' : 'Ticket',
          vacio: 'Toca los productos que te piden.',
          sello: 'Cobrado',
          texto: `Vender con Bendey es así: tocas el producto, cobras y el stock se descuenta solo. Punto de venta, inventario y ${fiscal}, todo conectado.`,
          final: 'Sin cuaderno y sin sumar a mano. En Bendey, cada una de estas ventas ya habría descontado tu stock.',
          otro: 'Ahora atiende el restaurante',
          cerrar: 'Cerrar la tienda',
        }
      : {
          papel: 'Comanda',
          vacio: 'Toca los platos que te piden.',
          sello: 'En cocina',
          texto: `Atender con Bendey Resto es así: marcas el pedido de la mesa y cocina lo ve al instante. Mesas, comandas, caja y ${fiscal}, todo conectado.`,
          final: 'Sin papelitos y sin gritar a la cocina. En Bendey Resto, cada pedido ya estaría en la pantalla del cocinero.',
          otro: 'Ahora atiende la tienda',
          cerrar: 'Cerrar el restaurante',
        }),
  }
}

// Cada captura está en varios tamaños para que el navegador use la más parecida a como se ve: una imagen mucho más
// grande, achicada dentro de un equipo en 3D, sale borrosa. Se generan desde las capturas originales de marketing.
const captura = (nombre, anchos) => ({
  src: foto(`${nombre}-${anchos[0]}`),
  srcset: anchos.map((a) => `${foto(`${nombre}-${a}`)} ${a}w`).join(', '),
})
export const capturaCel = (nombre) => captura(nombre, [360, 720, 1080])
export const capturaPc = (nombre) => captura(nombre, [860, 1720])

// Cada momento: título, texto y dónde tocar en la pantalla del celular (en %) para pasar al siguiente.
export function momentosDe(app, pais) {
  const pantallas = (letra, i) => ({ pc: capturaPc(`${letra}pc${i + 1}`), cel: capturaCel(`${letra}c${i + 1}`) })
  const lista =
    app === 'tienda'
      ? [
          ['Vende', 'Tocas el producto o lo escaneas con la cámara del celular.', 88, 95, 'Ir a cobrar'],
          ['Cobra', `Efectivo, ${pais === 'pe' ? 'Yape, Plin' : 'tarjeta, transferencia'} o varios medios en la misma venta.`, 92, 88, 'Finalizar venta'],
          ['Mira tu día', 'Cuánto vendiste, cuánto compraste y qué se está acabando.', 93, 95, 'Más'],
          ['Vende por internet', 'Tu catálogo en línea, con tus precios.', 40, 68, 'Agregar al pedido'],
        ]
      : [
          ['Mira tu salón', 'Qué mesas están libres y cuánto va cada una.', 72, 68, 'Abrir la mesa 4'],
          ['Toma el pedido', 'El mozo marca los platos en la mesa, sin papelitos.', 93, 93, 'Enviar la comanda'],
          ['Cocina lo ve al instante', 'Cada comanda con su mesa, su mozo y los minutos que lleva.', 84, 71, 'Empezar a preparar'],
          ['Cobra', 'Divide la cuenta, agrega la propina y cierra la mesa.', 73, 84, 'Confirmar cobro'],
        ]
  return lista.map(([titulo, texto, x, y, toque], i) => ({ titulo, texto, x, y, toque, ...pantallas(app === 'tienda' ? 'e' : 'r', i) }))
}

// Portada general: sin país elegido no se habla de una sola entidad tributaria.
const COPY_GENERAL = {
  billingModule: {
    description: 'En Perú emites facturas, boletas, notas de crédito y guías válidas ante SUNAT. En Ecuador, facturas, notas de crédito, retenciones y guías autorizadas por el SRI.',
    details: ['Perú: SUNAT', 'Ecuador: SRI'],
  },
  contactsSearch: 'Búsqueda por documento',
}

/**
 * Funciones del sistema. Junta en un solo lugar lo que antes se repetía en «Módulos», «Características» y «¿Por qué
 * Bendey Cloud?»: `mas` lleva los textos de esas dos secciones en la función que les toca.
 */
export function funcionesDe(copyPais) {
  const copy = copyPais || COPY_GENERAL
  const general = (titulo, texto) => (copyPais ? [] : [{ titulo, texto }])
  return [
    {
      nombre: 'Facturación electrónica',
      icono: 'invoice',
      texto: copy.billingModule.description,
      detalles: copy.billingModule.details,
      mas: copyPais
        ? [
            { titulo: copy.billingFeature.title, texto: copy.billingFeature.description },
            { titulo: 'Cumple sin complicarte', texto: copy.billingBenefit.description },
          ]
        : [{ titulo: 'En otros países', texto: 'Úsalo para el control interno de tu negocio: ventas, inventario, compras y caja.' }],
    },
    {
      nombre: 'Punto de venta (POS)',
      icono: 'cart',
      texto: 'Registra ventas rápidamente desde cualquier dispositivo. Integrado con inventario y facturación electrónica en un solo flujo.',
      detalles: ['Venta rápida con buscador', 'Múltiples métodos de pago', 'Descuentos y promociones', 'Historial de ventas'],
      mas: general('Desde donde estés', 'Vende rápido desde la PC, la web o el celular, con apertura y cierre de caja.'),
    },
    {
      nombre: 'Inventario',
      icono: 'boxes',
      texto: 'Control de stock en tiempo real con kardex, movimientos y transferencias entre sucursales. Alertas de stock mínimo.',
      detalles: ['Kardex por producto', 'Transferencias entre sedes', 'Ajustes de inventario', 'Reportes de movimientos'],
      mas: general('Por almacén', 'Stock en tiempo real por almacén, compras a proveedores y kardex.'),
    },
    {
      nombre: 'Compras',
      icono: 'packageIn',
      texto: 'Gestiona órdenes de compra a proveedores y registra ingresos de mercadería con actualización automática del stock.',
      detalles: ['Órdenes de compra', 'Registro de ingresos', 'Vinculación con inventario', 'Historial por proveedor'],
    },
    {
      nombre: 'Caja y bancos',
      icono: 'banknote',
      texto: 'Controla el flujo de efectivo diario, apertura y cierre de caja, movimientos bancarios y métodos de pago.',
      detalles: ['Apertura y cierre de caja', 'Movimientos bancarios', 'Reportes de caja', 'Múltiples métodos de pago'],
    },
    {
      nombre: 'Reportes',
      icono: 'chart',
      texto: 'Toma decisiones con datos reales. Reportes de ventas, compras, kardex, rentabilidad por producto y más.',
      detalles: ['Reporte de ventas diarias', 'Ventas por producto', 'Reporte de compras', 'Kardex valorizado'],
      mas: [
        { titulo: 'Reportes en tiempo real', texto: 'Ventas del día, stock actual, compras del mes, rentabilidad por producto. Información disponible en el momento que la necesitas.' },
        { titulo: 'Sabe qué pasa en tu negocio', texto: 'Dashboard con ventas del día, stock actual, compras pendientes y caja en tiempo real. Todo en una sola pantalla, sin exportar a Excel.' },
        ...general('Sin hojas de cálculo', 'Ventas, utilidades y caja del día.'),
      ],
    },
    {
      nombre: 'Clientes y proveedores',
      icono: 'users',
      texto: 'Directorio centralizado de clientes y proveedores con historial de transacciones, RUC y datos de facturación.',
      detalles: [copy.contactsSearch, 'Historial de compras/ventas', 'Datos para comprobantes', 'Segmentación'],
    },
    {
      nombre: 'Usuarios y roles',
      icono: 'idBadge',
      texto: 'Define qué puede hacer cada usuario en el sistema. Roles personalizables con permisos granulares por módulo y sucursal.',
      detalles: ['Roles personalizables', 'Permisos por módulo', 'Acceso multi sucursal', 'Auditoría de acciones'],
      mas: [{ titulo: 'Control de acceso por roles', texto: 'Define exactamente qué puede ver y hacer cada usuario. Permisos granulares por módulo, acción y sucursal.' }],
    },
    {
      nombre: 'Varias sucursales',
      icono: 'branches',
      texto: 'Administra varias sedes o tiendas desde una sola cuenta. Cada sucursal tiene sus propias series, caja y usuarios asignados.',
      detalles: [],
      mas: [{ titulo: 'Crece sin cambiar de sistema', texto: 'Agrega sucursales, nuevos usuarios y activa módulos cuando los necesites. Un sistema que escala contigo sin migraciones.' }],
    },
    {
      nombre: 'Bendey Resto',
      icono: 'plate',
      texto: 'Módulo especializado para restaurantes y cafeterías. Gestiona mesas, órdenes de cocina y carta digital integrada con facturación.',
      detalles: ['Gestión de mesas por piso', 'Pantallas de cocina en tiempo real', 'Carta digital configurable', 'Integrado con facturación'],
      mas: [
        { titulo: 'Especializado para restaurantes', texto: 'Bendey Resto conecta mesas, cocina y facturación en un flujo continuo. Ideal para restaurantes, cafeterías y dark kitchens.' },
        { titulo: 'Diseñado para gastronomía', texto: 'Bendey Resto integra mesas, cocina y caja en un solo flujo. Atiende más rápido, reduce errores y factura desde la misma pantalla.' },
        ...general('En Windows y Android', 'Mesas, comandas a cocina y cobro con la app Bendey Resto.'),
      ],
    },
  ]
}

/**
 * Negocios que trabajan con Bendey: clientes reales que dieron permiso (31-dic-2026) para mostrar su logo.
 * Se muestra solo el nombre comercial, nunca la razón social ni el nombre del titular.
 * `fondo`: color del propio logo, para que no se vea recortado. Los .svg son dibujos del rubro, para quien no tiene logo.
 * Reseña, opcional y solo escrita por el cliente: { resena: '…', autor: 'Nombre, cargo', ciudad: 'Cusco' }
 */
const logo = (archivo) => `/portada/clientes/${archivo}`
export const CLIENTES = [
  { nombre: 'Caldoso AQP', rubro: 'Restaurante', logo: logo('caldoso.webp'), fondo: '#fdfeff' },
  { nombre: 'El Braserito', rubro: 'Anticuchos y parrillas', logo: logo('el-braserito.webp'), fondo: '#ffffff' },
  { nombre: 'Noba Coffe', rubro: 'Café de especialidad', logo: logo('noba-coffe.webp'), fondo: '#fbf2eb' },
  { nombre: 'Vani Café & Pastel', rubro: 'Cafetería y pastelería', logo: logo('vani.webp'), fondo: '#ffffff' },
  { nombre: 'Sabores', rubro: 'Restaurante y cafetería', logo: logo('sabores.webp'), fondo: '#000000' },
  { nombre: 'Adrial', rubro: 'Suministros y calzados', logo: logo('calzado.svg'), fondo: '#e9f1fa' },
]
