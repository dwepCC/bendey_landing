// Tutoriales de YouTube (canal @bendeycloud) que muestra la portada. Es la misma lista que sirve el backend a
// las aplicaciones (backend_go/internal/tutorials/catalog.go): al agregar un video allá, agregar la línea acá.
// Cada video: [código de YouTube, segundos, título, descripción, soloPeru]. Los de soloPeru muestran boletas y
// SUNAT, así que no salen en otro país.
export const CANAL_YOUTUBE = 'https://www.youtube.com/@bendeycloud'

const VIDEOS = {
  tienda: [
    {
      grupo: 'Primeros pasos',
      videos: [
        ['COWMyob9PQI', 75, 'Instala Bendey en Windows y entra a tu empresa', 'Descarga la aplicación, instálala y entra con tu cuenta.'],
        ['cY17eQYW2yM', 83, 'Conoce tu panel', 'Recorre el menú, el resumen del día y los accesos rápidos.'],
        ['XJLIZVceRus', 79, 'Configura tu empresa', 'Tus datos, tu logo y lo que sale en tus comprobantes.'],
        ['lodJoFViu_0', 106, 'Registra tus productos y servicios', 'Crea productos con precio, código y stock, y también servicios.'],
        ['7v3yPkdtCFk', 95, 'Registra tus clientes y proveedores', 'Guarda sus datos una vez y úsalos en cada venta o compra.'],
      ],
    },
    {
      grupo: 'Vender',
      videos: [
        ['Jstb4MvTopw', 109, 'Tu primera venta', 'Vende desde el punto de venta: productos, cobro y ticket.'],
        ['6hUHfkg7rPA', 99, 'Emite una factura electrónica', 'Boletas y facturas con el cliente, los productos y el cobro.', true],
        ['ESi-bIA2KD8', 113, 'Vende a crédito en cuotas', 'Reparte el pago en cuotas y deja registrada la deuda.'],
        ['1J2q2RNnufQ', 115, 'Cotizaciones que se vuelven ventas', 'Envía una cotización y conviértela en venta cuando te digan que sí.'],
        ['kwOGUDHUTBo', 72, 'Revisa tus notas de venta', 'Fíltralas, envíalas por WhatsApp y conviértelas en boleta o factura.', true],
      ],
    },
    {
      grupo: 'Comprobantes',
      videos: [
        ['5zKKm-82o3k', 82, 'Tus facturas y boletas en SUNAT', 'Mira el estado de cada comprobante y descarga PDF, XML y constancia.', true],
        ['CzT58iu7GVg', 69, 'Anula una venta con nota de crédito', 'Anula una factura aceptada: vuelve el stock y se registra la devolución.', true],
      ],
    },
    {
      grupo: 'Comprar e inventario',
      videos: [
        ['DugCFFm7eyc', 108, 'Registra una compra y sube tu stock', 'Anota lo que compras y el stock se actualiza solo.'],
        ['sFff6Ee1obg', 114, 'Compras a crédito y cuentas por pagar', 'Controla lo que debes a tus proveedores y registra cada pago.'],
        ['dvd4wjwuXR4', 78, 'Stock y ajustes de inventario', 'Revisa cuánto tienes y corrige las diferencias.'],
        ['hZ1fFKPhWIU', 56, 'El kardex de tus productos', 'Mira cada entrada y salida de un producto.'],
        ['8FOAW8hoSK0', 81, 'Transferencias entre sucursales', 'Mueve productos de un local a otro sin perder el control.'],
      ],
    },
    {
      grupo: 'Dinero',
      videos: [
        ['E233jeyVP9I', 87, 'Abre y cierra tu caja', 'Empieza el turno con tu monto inicial y ciérralo contando el dinero.'],
        ['guNkV7fpMV0', 69, 'Cobra a tus clientes', 'Registra los pagos de quienes te deben.'],
        ['jjH9UB72i2k', 58, 'Cuentas, bancos y métodos de pago', 'Ordena a dónde llega cada pago.'],
        ['YL6AE4fILps', 51, 'El reporte de caja', 'Revisa lo que entró y salió en cada turno.'],
      ],
    },
    {
      grupo: 'Reportes',
      videos: [
        ['UteFV6JNIb8', 80, 'El análisis de tu negocio', 'Tus ventas, tus productos y tus clientes en gráficos.'],
        ['49jRIw4fq5o', 68, 'Ventas por vendedor y por producto', 'Descubre quién vende más y qué se vende más.'],
        ['FuMoLoWD5gY', 59, 'El reporte para tu contador', 'Comprobantes, compras e inventario listos para exportar.', true],
      ],
    },
    {
      grupo: 'Tu equipo y tu cuenta',
      videos: [
        ['d6Qu0V1rAB0', 82, 'Sucursales y usuarios', 'Crea tus locales y da acceso a tu equipo.'],
        ['Xeo6DbgQPjw', 58, 'Roles y permisos', 'Decide qué puede ver y hacer cada persona.'],
        ['_6MqOU0VAfs', 61, 'La impresora de este equipo', 'Conecta tu ticketera y haz una prueba.'],
        ['BVLLN6W2Yx0', 51, 'Tu plan y tu perfil', 'Revisa tu plan, tus pagos y tus datos.'],
      ],
    },
  ],
  resto: [
    {
      grupo: 'Primeros pasos',
      videos: [
        ['muSwidUhbf4', 88, 'Tu primera venta', 'Abre caja, elige los platos y cobra.'],
        ['V6xUs0DzD4A', 78, 'Agrega tus platos a la carta', 'Crea platos con su precio, categoría y foto.'],
        ['-HHcdMJqA4s', 97, 'Agrega a tu equipo', 'Registra a tu personal y dale su PIN.'],
        ['LLJ2fGEp9fg', 111, 'Activa tu carta QR', 'Tus clientes ven la carta desde su celular.'],
      ],
    },
    {
      grupo: 'Mesas y pedidos',
      videos: [
        ['cHB0ZLsKPsE', 110, 'Abre una mesa y envía el pedido a cocina', 'Toma el pedido y mándalo a cocina al instante.'],
        ['QCGYVmsvkCM', 92, 'Cobra la cuenta de una mesa', 'Muestra la cuenta, cobra y libera la mesa.'],
        ['UVc1UmcQBPU', 67, 'Divide la cuenta de una mesa', 'Cada quien paga lo suyo, sin sacar cuentas a mano.'],
        ['mHZLyxK15zs', 85, 'Extras y adicionales', 'Término de cocción, sin cebolla, con más queso.'],
        ['NK6JOgSwVk8', 68, 'Arma tus combos', 'Junta varios platos en un solo precio.'],
      ],
    },
    {
      grupo: 'Para llevar y delivery',
      videos: [
        ['rFOfV9kfdig', 72, 'Pedidos para llevar', 'Registra y cobra un pedido que recogen en tu local.'],
        ['5AyErLTy9Os', 73, 'Pedidos de delivery', 'Anota la dirección, el costo de envío y el pago.'],
        ['46W8Lm95Vf8', 76, 'Asigna el pedido a tu repartidor', 'Elige quién lo lleva y sigue la entrega.'],
      ],
    },
    {
      grupo: 'Caja y ventas',
      videos: [
        ['Lvs-hABfhN0', 79, 'Revisa tus ventas del día', 'Encuentra cualquier venta y mira su detalle.'],
        ['X_J4WnIltEs', 91, 'Cierra tu caja al final del turno', 'Cuenta el dinero y cierra con todo cuadrado.'],
        ['PVm9XZRhI0Q', 80, 'Anula una venta con tu PIN', 'Corrige un cobro equivocado con tu autorización.'],
        ['0K3RdW5ADfQ', 64, 'Propinas para tu equipo', 'Registra las propinas y repártelas.'],
      ],
    },
    {
      grupo: 'Tu negocio',
      videos: [
        ['Df-RgzQ3UeA', 58, 'Mira cómo va tu día', 'Ingresos, pedidos y mesas en una sola pantalla.'],
        ['v28Xm6VwU9Y', 57, 'Tus reportes de ventas', 'Consulta tus ventas por fecha y descárgalas.'],
        ['SikbG6s0zsk', 128, 'Controla tu stock con compras', 'Registra tus compras y mantén tu stock al día.'],
        ['snHuwp7C8TE', 106, 'Registra a tus clientes', 'Guarda sus datos para la próxima venta.'],
      ],
    },
  ],
}

const duracion = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

/** Cursos de una aplicación ('tienda' | 'resto') para el país de la página (null en la portada general). */
export function cursosDe(app, pais) {
  return VIDEOS[app]
    .map((c) => ({
      grupo: c.grupo,
      videos: c.videos
        .filter((v) => !v[4] || pais === 'pe')
        .map(([id, segundos, titulo, texto]) => ({ id, titulo, texto, duracion: duracion(segundos) })),
    }))
    .filter((c) => c.videos.length)
}
