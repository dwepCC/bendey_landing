// Textos que cambian por país. Perú conserva exactamente los de siempre; Ecuador solo afirma lo que
// Bendey hace hoy allí (factura, notas de crédito y débito, retención, guía de remisión, liquidación de
// compra, RIDE y ATS). La firma electrónica (.p12) se carga desde el Panel Central, no la sube el cliente.
export const COUNTRY_COPY = {
  pe: {
    adjective: 'peruano',
    heroBadge: 'Homologado SUNAT',
    billingLabel: 'Facturación electrónica SUNAT',
    billingModule: {
      tag: 'SUNAT',
      description:
        'Emite boletas, facturas, notas de crédito y débito electrónicas válidas ante SUNAT. Resúmenes diarios automáticos y control de series por sucursal.',
      details: ['Boletas y facturas electrónicas', 'Notas de crédito y débito', 'Resúmenes y bajas SUNAT', 'Series por sucursal'],
    },
    contactsSearch: 'Búsqueda por RUC o DNI',
    billingFeature: {
      title: 'Integración directa con SUNAT',
      description:
        'Facturación electrónica homologada. Emite comprobantes válidos, envía resúmenes diarios y gestiona bajas sin salir del sistema.',
      accent: 'SUNAT',
    },
    billingBenefit: {
      badge: 'SUNAT al día',
      description:
        'Emite boletas, facturas y notas electrónicas homologadas. Los resúmenes diarios y bajas se envían automáticamente. Sin multas, sin papel.',
    },
    stepRegister:
      'Ingresa el RUC de tu empresa. Lo validamos en SUNAT automáticamente y traemos tu razón social. En minutos tienes tu cuenta activa.',
    stepConfigure:
      'Agrega tus series de comprobantes, sucursales, usuarios y métodos de pago. Todo desde un panel claro y ordenado.',
    stepIssue:
      'Emite boletas y facturas electrónicas válidas ante SUNAT, registra tus ventas en el POS y controla tu inventario en tiempo real.',
    pricingDocs: 'Facturación electrónica (boletas y facturas)',
    pricingIntro:
      'Empieza con una prueba gratis de 1 mes. Sin contratos rígidos: activa solo las herramientas que necesitas, cancela cuando quieras y escala cuando tu negocio crezca.',
    trialShort: '1 mes completo',
    trialCta: '1 mes completo para probar Bendey con los datos de tu negocio. Sin instalar nada por la web.',
    appsErpGuide: 'Configura tu empresa, vende, emite comprobantes SUNAT, controla inventario y más.',
    registerHint: 'Solo empresas con RUC activo en SUNAT pueden registrarse',
    seo: {
      homeTitle: 'Facturación Electrónica SUNAT y POS para tu negocio en Perú | Bendey Cloud',
      homeDescription:
        'Bendey Cloud: facturación electrónica homologada SUNAT, POS, inventario, compras y caja en la nube. Con Bendey Resto para restaurantes. Regístrate gratis.',
      homeSchema:
        'Plataforma en la nube de facturación electrónica SUNAT, POS, inventario, compras, caja y restaurantes para negocios en Perú.',
      pricingDescription:
        'Conoce los planes de Bendey Cloud: facturación electrónica SUNAT, POS, inventario y más. Prueba gratis 1 mes y elige el plan que se ajusta a tu negocio.',
      posTitle: 'Punto de Venta (POS) para tu negocio en Perú | Bendey Cloud',
    },
  },
  ec: {
    adjective: 'ecuatoriano',
    heroBadge: 'Comprobantes autorizados por el SRI',
    billingLabel: 'Facturación electrónica SRI',
    billingModule: {
      tag: 'SRI',
      description:
        'Emite facturas, notas de crédito y débito, retenciones, guías de remisión y liquidaciones de compra electrónicas autorizadas por el SRI, con su RIDE en PDF.',
      details: ['Facturas electrónicas', 'Notas de crédito y débito', 'Retenciones y guías de remisión', 'ATS mensual'],
    },
    contactsSearch: 'Búsqueda por RUC o cédula',
    billingFeature: {
      title: 'Integración directa con el SRI',
      description:
        'Facturación electrónica autorizada por el SRI. Emite, envía y recibe la autorización de tus comprobantes sin salir del sistema.',
      accent: 'SRI',
    },
    billingBenefit: {
      badge: 'SRI al día',
      description:
        'Emite facturas, notas, retenciones y guías electrónicas autorizadas por el SRI y genera tu ATS mensual. Sin papel.',
    },
    stepRegister:
      'Ingresa el RUC de tu empresa (13 dígitos), tu razón social y tu dirección. En minutos tienes tu cuenta activa.',
    stepConfigure:
      'Agrega tus puntos de emisión, usuarios y métodos de pago. Nosotros activamos tu firma electrónica para emitir ante el SRI.',
    stepIssue:
      'Emite facturas electrónicas autorizadas por el SRI, registra tus ventas en el POS y controla tu inventario en tiempo real.',
    pricingDocs: 'Facturación electrónica (facturas, notas y retenciones)',
    pricingIntro:
      'Prueba gratis 3 meses. Después compras una bolsa de comprobantes que vale un año; si se te acaba antes, compras otra y se te suman los que te quedaban.',
    trialShort: '3 meses completos',
    trialCta: '3 meses completos para probar Bendey con los datos de tu negocio. Sin instalar nada por la web.',
    appsErpGuide: 'Configura tu empresa, vende, emite comprobantes del SRI, controla inventario y más.',
    registerHint: 'RUC de 13 dígitos registrado en el SRI',
    seo: {
      homeTitle: 'Facturación Electrónica SRI y POS para tu negocio en Ecuador | Bendey Cloud',
      homeDescription:
        'Bendey Cloud: facturación electrónica autorizada por el SRI, POS, inventario, compras y caja en la nube. Con Bendey Resto para restaurantes. Regístrate gratis.',
      homeSchema:
        'Plataforma en la nube de facturación electrónica SRI, POS, inventario, compras, caja y restaurantes para negocios en Ecuador.',
      pricingDescription:
        'Conoce los planes de Bendey Cloud en dólares: facturación electrónica SRI, POS, inventario y más. Prueba gratis 3 meses y elige el plan que se ajusta a tu negocio.',
      posTitle: 'Punto de Venta (POS) para tu negocio en Ecuador | Bendey Cloud',
    },
  },
}
