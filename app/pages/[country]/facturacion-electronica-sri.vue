<script setup>
import { relatedTo } from '~/config/seoRoutes.js'

const { cc } = useCountry()

// Solo lo que Bendey hace hoy en Ecuador: comprobantes del SRI (pkg/country/ec en el backend), RIDE,
// comprobantes recibidos y ATS (pantallas del ERP). La página existe solo en /ec/.
useSeo({
  title: 'Facturación Electrónica SRI en Ecuador | Bendey Cloud',
  description:
    'Emite facturas, notas de crédito y débito, retenciones, guías de remisión y liquidaciones de compra electrónicas autorizadas por el SRI. RIDE en PDF y ATS mensual.',
})
useSoftwareApplicationSchema({
  name: 'Bendey Cloud — Facturación electrónica SRI',
  description:
    'Facturación electrónica autorizada por el SRI para negocios en Ecuador: facturas, notas, retenciones, guías, liquidaciones de compra y ATS.',
})
</script>

<template>
  <SeoLanding
    eyebrow="SRI"
    h1="Facturación Electrónica SRI para tu negocio en Ecuador"
    lead="Emite facturas, notas de crédito y débito, retenciones, guías de remisión y liquidaciones de compra electrónicas autorizadas por el SRI, sin salir del sistema."
    :blocks="[
      {
        title: 'Integración directa con el SRI',
        description:
          'Bendey firma, envía y consulta la autorización de cada comprobante. Tu cliente recibe el RIDE en PDF.',
      },
      {
        title: 'Compras y ATS',
        description:
          'Registra tus compras desde los comprobantes recibidos del SRI y genera el ATS mensual con tus ventas, compras y retenciones.',
      },
    ]"
    :bullets="[
      'Facturas electrónicas',
      'Notas de crédito y débito',
      'Retenciones y guías de remisión',
      'Liquidaciones de compra',
      'Comprobantes recibidos del SRI',
      'ATS mensual',
    ]"
    :related="relatedTo('/facturacion-electronica-sri', cc)"
  />
</template>
