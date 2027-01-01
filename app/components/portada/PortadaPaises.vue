<script setup>
import { COUNTRIES } from '~/config/countries.js'
import { WHATSAPP_URL } from '~/config/contact.js'

const paises = [
  { ...COUNTRIES.pe, titulo: 'Facturación electrónica SUNAT', texto: 'Facturas, boletas, notas de crédito y guías válidas ante SUNAT. Precios en soles.' },
  { ...COUNTRIES.ec, titulo: 'Facturación electrónica SRI', texto: 'Facturas, notas de crédito, retenciones y guías autorizadas por el SRI. Precios en dólares.' },
]
</script>

<template>
  <section id="paises" class="pt-seccion" data-testid="home-countries">
    <div class="pt-ancho">
      <h2 class="pt-h2">¿Dónde está tu negocio?</h2>
      <p class="pt-bajada">
        Bendey Cloud es el sistema en la nube para tiendas, comercios y restaurantes. Con facturación electrónica en
        Perú y Ecuador, y control interno para negocios de cualquier país. Cada país tiene sus precios, su moneda y su
        facturación electrónica.
      </p>
      <div class="paises">
        <article v-for="c in paises" :key="c.code" :class="c.code">
          <span aria-hidden="true">{{ c.flag }}</span>
          <h3>{{ c.name }}</h3>
          <b>{{ c.titulo }}</b>
          <p>{{ c.texto }}</p>
          <NuxtLink v-if="c.enabled" :to="`/${c.code}/`">Ver Bendey {{ c.name }}</NuxtLink>
          <a v-else :href="WHATSAPP_URL" target="_blank" rel="noopener noreferrer">Registro en línea muy pronto. Escríbenos</a>
        </article>
        <article class="otro">
          <span aria-hidden="true">🌎</span>
          <h3>Otro país</h3>
          <b>Control interno</b>
          <p>Ventas, inventario, compras y caja para tu negocio, sin facturación electrónica.</p>
          <a :href="WHATSAPP_URL" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.paises { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-top: 36px; }
article { position: relative; display: flex; flex-direction: column; align-items: flex-start; padding: 30px 28px; border-radius: 32px; }
.pe { background: linear-gradient(165deg, #fff0ee, #fbd3cd); }
.ec { background: linear-gradient(165deg, #fff8dc, #ffe08a); }
.otro { background: linear-gradient(165deg, #eef6ff, #cfe3f8); }
span { font-size: 46px; line-height: 1; }
h3 { margin: 14px 0 2px; font-family: var(--letrero); font-weight: 400; font-size: 34px; line-height: 1.1; }
article p { margin: 8px 0 22px; }
a { margin-top: auto; display: inline-flex; align-items: center; min-height: 50px; padding: 0 22px; border-radius: 999px; background: #0f2744; color: #fff; font-weight: 700; }
/* Toda la tarjeta lleva al enlace. */
a::after { content: ''; position: absolute; inset: 0; border-radius: 32px; }
@media (max-width: 860px) { .paises { grid-template-columns: minmax(0, 1fr); } }
</style>
