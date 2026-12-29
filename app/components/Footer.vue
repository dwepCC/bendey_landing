<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useContact } from '~/composables/useContact.js'
import { solutionRoutesFor, tutorialRoutesFor } from '../config/seoRoutes.js'
import { ENABLED_COUNTRIES, DEFAULT_COUNTRY } from '../config/countries.js'

const { phoneDisplay, telUrl, whatsappUrl } = useContact()

defineProps({
  brand: { type: Object, required: true },
})

const route = useRoute()
const router = useRouter()
const nuxtApp = useNuxtApp()
const { lp, country, cc } = useCountry()
const solutionRoutes = computed(() => solutionRoutesFor(cc.value))
const tutorialRoutes = computed(() => tutorialRoutesFor(cc.value))

// Scroll suave a una sección de la home sin poner el # en la URL (igual que el Navbar).
function scrollToId(id, attempts = 12) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  else if (attempts > 0) requestAnimationFrame(() => scrollToId(id, attempts - 1))
}
async function goToSection(id) {
  // Módulos y Características están en la portada de cada país; desde la general se va a la del país
  // por defecto.
  const home = country.value ? lp('/') : `/${DEFAULT_COUNTRY}/`
  if (route.path !== home) {
    // El router sube al inicio cuando termina de montar la página nueva; recién después se baja a la sección.
    await new Promise((resolve) => {
      nuxtApp.hooks.hookOnce('page:finish', () => setTimeout(resolve, 150))
      router.push(home)
    })
  }
  scrollToId(id)
}
</script>

<template>
  <footer
    id="contacto"
    class="bg-bendey-navy px-4 py-12 sm:px-6 lg:px-8"
  >
    <div class="mx-auto max-w-6xl">
      <div class="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div class="flex items-center gap-4">
          <img
            v-if="brand.logoSrc"
            :src="brand.logoSrc"
            :alt="brand.fullName"
            loading="lazy"
            width="56"
            height="56"
            class="h-14 w-auto object-contain"
          />
          <div class="flex flex-col">
            <span class="text-xl font-bold text-white">{{ brand.name }} <span class="text-base font-semibold text-bendey-gold">{{ brand.subname }}</span></span>
            <p v-if="country?.code === 'pe'" class="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
              Gestiona, factura y crece desde un solo lugar. Bendey Cloud integra
              facturación electrónica SUNAT, punto de venta, inventario, compras,
              caja y restaurantes en una plataforma en la nube diseñada para empresas
              peruanas que buscan orden, control y crecimiento sin complicaciones.
            </p>
            <p v-else-if="country?.code === 'ec'" class="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
              Gestiona, factura y crece desde un solo lugar. Bendey Cloud integra
              facturación electrónica del SRI, punto de venta, inventario, compras,
              caja y restaurantes en una plataforma en la nube para negocios en Ecuador.
            </p>
            <p v-else class="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
              Gestiona, factura y crece desde un solo lugar. Bendey Cloud integra
              punto de venta, inventario, compras, caja y restaurantes en una plataforma
              en la nube, con facturación electrónica en Perú y Ecuador.
            </p>
            <div class="mt-3 flex flex-wrap gap-3 text-xs">
              <NuxtLink
                v-for="c in ENABLED_COUNTRIES"
                :key="c.code"
                :to="`/${c.code}/`"
                class="text-slate-300 transition hover:text-bendey-gold"
              >
                {{ c.flag }} Bendey {{ c.name }}
              </NuxtLink>
              <NuxtLink to="/" class="text-slate-300 transition hover:text-bendey-gold">🌎 Otros países</NuxtLink>
            </div>
          </div>
        </div>

        <div class="grid gap-8 sm:grid-cols-2 md:flex md:gap-16">
          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">
              Soluciones
            </h3>
            <ul class="mt-4 space-y-2">
              <li v-for="r in solutionRoutes" :key="r.to">
                <NuxtLink :to="lp(r.to)" class="text-slate-300 transition hover:text-bendey-gold">{{ r.label }}</NuxtLink>
              </li>
            </ul>
          </div>

          <div v-if="tutorialRoutes.length">
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">
              Guías
            </h3>
            <ul class="mt-4 space-y-2">
              <li v-for="r in tutorialRoutes" :key="r.to">
                <NuxtLink :to="lp(r.to)" class="text-slate-300 transition hover:text-bendey-gold">{{ r.label }}</NuxtLink>
              </li>
            </ul>
          </div>

          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">
              Navegación
            </h3>
            <ul class="mt-4 space-y-2">
              <li><NuxtLink :to="lp('/')" class="text-slate-300 transition hover:text-bendey-gold">Inicio</NuxtLink></li>
              <li><button type="button" class="cursor-pointer text-slate-300 transition hover:text-bendey-gold" @click="goToSection('modulos')">Módulos</button></li>
              <li><button type="button" class="cursor-pointer text-slate-300 transition hover:text-bendey-gold" @click="goToSection('caracteristicas')">Características</button></li>
              <li><NuxtLink :to="lp('/apps')" class="text-slate-300 transition hover:text-bendey-gold">Descargar apps</NuxtLink></li>
              <li><NuxtLink :to="lp('/precios')" class="text-slate-300 transition hover:text-bendey-gold">Precios</NuxtLink></li>
              <li><NuxtLink :to="lp('/contacto')" class="text-slate-300 transition hover:text-bendey-gold">Contacto</NuxtLink></li>
            </ul>
          </div>

          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">
              Contacto
            </h3>
            <ul class="mt-4 space-y-2 text-slate-300">
              <li>
                <a :href="telUrl" class="transition hover:text-amber-400">
                  Teléfono: {{ phoneDisplay }}
                </a>
              </li>
              <li>
                <a
                  :href="whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="transition hover:text-emerald-400"
                >
                  WhatsApp: {{ phoneDisplay }}
                </a>
              </li>
              <li>
                <a href="mailto:hola@gestionweb.cloud" class="transition hover:text-amber-400">
                  Correo: hola@gestionweb.cloud
                </a>
              </li>
              <li>Atención: Lunes a Sábado</li>
            </ul>
          </div>

          <div>
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-400">
              Legal
            </h3>
            <ul class="mt-4 space-y-2">
              <li>
                <NuxtLink to="/terminos" class="text-slate-300 transition hover:text-bendey-gold">
                  Términos y Condiciones
                </NuxtLink>
              </li>
              <li>
                <a
                  href="https://gestionweb.cloud/privacidad"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-slate-300 transition hover:text-bendey-gold"
                >
                  Política de privacidad
                </a>
              </li>
              <li>
                <a
                  href="https://gestionweb.cloud/eliminacion-datos"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-slate-300 transition hover:text-bendey-gold"
                >
                  Eliminación de datos
                </a>
              </li>
              <li>
                <a
                  href="https://gestionweb.cloud/"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-slate-300 transition hover:text-bendey-gold"
                >
                  Plataforma GestionWeb Cloud
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="mt-10 border-t border-slate-700 pt-6 text-center text-sm text-slate-400">
        <p>© {{ new Date().getFullYear() }} {{ brand.fullName }}</p>
        <p class="mt-1 text-xs text-slate-500">
          Un producto de Gestión Web — GestionWeb Cloud, operado por sermush E.I.R.L. · RUC 20612129712
        </p>
      </div>
    </div>
  </footer>
</template>
