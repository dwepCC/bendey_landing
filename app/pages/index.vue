<script setup>
// Portada general de bendey.cloud: para cualquier negocio y cualquier país. Cada país con facturación
// electrónica tiene su sitio (/pe/, /ec/) con sus precios y su registro; fuera de ellos Bendey sirve
// como control interno (ventas, inventario, caja) sin facturación electrónica.
import { brand } from '~/config/brand.js'
import { COUNTRIES } from '~/config/countries.js'
import { WHATSAPP_URL } from '~/config/contact.js'

const { openRegister } = useRegister()
// Tarjeta de país: enlace si el país tiene sitio, bloque simple si no.
const NuxtLinkComponent = resolveComponent('NuxtLink')

const navigation = [
  { label: 'Inicio', to: '/' },
  { label: 'Funciones', section: 'funciones' },
  { label: 'Países', section: 'paises' },
  { label: 'Apps', to: '/apps' },
]

useSeo({
  title: 'Bendey Cloud | Ventas, inventario y facturación electrónica para tu negocio',
  description:
    'Bendey Cloud: punto de venta, inventario, compras, caja y restaurantes en la nube. Facturación electrónica en Perú (SUNAT) y Ecuador (SRI). En otros países, úsalo para el control interno de tu negocio.',
})
useSoftwareApplicationSchema({
  name: 'Bendey Cloud',
  description:
    'Plataforma en la nube de punto de venta, inventario, compras, caja y restaurantes, con facturación electrónica en Perú y Ecuador.',
})

const features = [
  { title: 'Punto de venta', text: 'Vende rápido desde la PC, la web o el celular, con apertura y cierre de caja.' },
  { title: 'Inventario', text: 'Stock en tiempo real por almacén, compras a proveedores y kardex.' },
  { title: 'Restaurantes', text: 'Mesas, comandas a cocina y cobro con la app Bendey Resto para Windows y Android.' },
  { title: 'Reportes', text: 'Ventas, utilidades y caja del día sin hojas de cálculo.' },
]

const countries = [
  {
    ...COUNTRIES.pe,
    title: 'Facturación electrónica SUNAT',
    text: 'Facturas, boletas, notas de crédito y guías válidas ante SUNAT. Precios en soles.',
    to: '/pe/',
  },
  {
    ...COUNTRIES.ec,
    title: 'Facturación electrónica SRI',
    text: 'Facturas, notas de crédito, retenciones y guías autorizadas por el SRI. Precios en dólares.',
    to: COUNTRIES.ec.enabled ? '/ec/' : null,
  },
]
</script>

<template>
  <div id="inicio" class="relative overflow-hidden">
    <Navbar :brand="brand" :navigation="navigation" @register="openRegister" />
    <ClientOnly>
      <CountrySuggestion />
    </ClientOnly>

    <main class="flex flex-col pt-20">
      <!-- Cabecera -->
      <section class="mx-auto max-w-5xl px-6 pt-14 pb-10 text-center sm:pt-20">
        <h1 class="text-3xl font-extrabold leading-tight tracking-tight text-bendey-navy sm:text-5xl sm:leading-[1.1]">
          Vende, controla tu inventario y factura <span class="text-bendey-gold">desde un solo lugar</span>
        </h1>
        <p class="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
          Bendey Cloud es el sistema en la nube para tiendas, comercios y restaurantes. Con facturación
          electrónica en Perú y Ecuador, y control interno para negocios de cualquier país.
        </p>
        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            class="rounded-xl bg-bendey-gold px-8 py-3.5 text-sm font-bold text-bendey-navy shadow-lg transition hover:bg-bendey-gold-dark"
            @click="openRegister()"
          >
            Comenzar gratis
          </button>
          <a
            href="#paises"
            class="rounded-xl border border-slate-300 bg-white px-8 py-3.5 text-sm font-semibold text-bendey-navy transition hover:border-slate-400"
          >
            Elegir mi país
          </a>
        </div>
      </section>

      <!-- Países -->
      <section id="paises" class="mx-auto w-full max-w-5xl scroll-mt-24 px-6 py-12" data-testid="home-countries">
        <h2 class="text-center text-2xl font-bold tracking-tight text-bendey-navy sm:text-3xl">¿Dónde está tu negocio?</h2>
        <p class="mx-auto mt-3 max-w-2xl text-center text-slate-600">
          Cada país tiene sus precios, su moneda y su facturación electrónica.
        </p>
        <div class="mt-8 grid gap-4 md:grid-cols-3">
          <component
            :is="c.to ? NuxtLinkComponent : 'div'"
            v-for="c in countries"
            :key="c.code"
            :to="c.to || undefined"
            class="group rounded-2xl bg-white p-6 shadow-[0_2px_16px_rgba(15,39,68,0.06)] ring-1 ring-slate-100 transition"
            :class="c.to ? 'hover:shadow-md hover:ring-bendey-gold/40' : ''"
          >
            <p class="text-3xl" aria-hidden="true">{{ c.flag }}</p>
            <p class="mt-2 text-lg font-bold text-bendey-navy">{{ c.name }}</p>
            <p class="mt-1 text-sm font-semibold text-bendey-gold">{{ c.title }}</p>
            <p class="mt-2 text-sm text-slate-500">{{ c.text }}</p>
            <span v-if="c.to" class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-bendey-navy group-hover:text-bendey-gold">
              Ver Bendey {{ c.name }} →
            </span>
            <a
              v-else
              :href="WHATSAPP_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:underline"
            >
              Registro en línea muy pronto · Escríbenos
            </a>
          </component>

          <div class="rounded-2xl bg-white p-6 shadow-[0_2px_16px_rgba(15,39,68,0.06)] ring-1 ring-slate-100">
            <p class="text-3xl" aria-hidden="true">🌎</p>
            <p class="mt-2 text-lg font-bold text-bendey-navy">Otro país</p>
            <p class="mt-1 text-sm font-semibold text-bendey-gold">Control interno</p>
            <p class="mt-2 text-sm text-slate-500">
              Ventas, inventario, compras y caja para tu negocio, sin facturación electrónica.
            </p>
            <a
              :href="WHATSAPP_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 hover:underline"
            >
              Escríbenos por WhatsApp →
            </a>
          </div>
        </div>
      </section>

      <!-- Funciones -->
      <section id="funciones" class="mx-auto w-full max-w-5xl scroll-mt-24 px-6 py-12">
        <h2 class="text-center text-2xl font-bold tracking-tight text-bendey-navy sm:text-3xl">Todo lo que tu negocio necesita</h2>
        <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="f in features" :key="f.title" class="rounded-2xl bg-white p-6 shadow-[0_2px_16px_rgba(15,39,68,0.06)] ring-1 ring-slate-100">
            <p class="text-base font-bold text-bendey-navy">{{ f.title }}</p>
            <p class="mt-2 text-sm leading-relaxed text-slate-500">{{ f.text }}</p>
          </div>
        </div>
      </section>

      <AppsPreview @register="openRegister" />
      <CTA @register="openRegister" />
    </main>

    <Footer :brand="brand" />
  </div>
</template>
