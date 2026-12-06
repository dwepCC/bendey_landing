<script setup>
// Aviso de la portada general: «Parece que estás en Ecuador → Ver Bendey Ecuador». Solo sugiere, no
// redirige. Flota sobre la página (sin mover el contenido) y se puede cerrar; cerrado no vuelve en esta
// visita. Fuera de Perú y Ecuador no aparece: la portada ya ofrece «otro país».
import { COUNTRIES } from '~/config/countries.js'

const { detected, detect } = useDetectedCountry()
const closed = ref(false)
const route = useRoute()

onMounted(() => {
  // Quien llega desde «cambiar de país» (/#paises) ya está eligiendo: no se le sugiere nada.
  if (route.hash === '#paises') closed.value = true
  try {
    if (sessionStorage.getItem('bendey-country-hint-closed') === '1') closed.value = true
  } catch {
    /* sin almacenamiento: se muestra */
  }
  detect()
})

const country = computed(() => (detected.value.code ? COUNTRIES[detected.value.code] : null))

function close() {
  closed.value = true
  try {
    sessionStorage.setItem('bendey-country-hint-closed', '1')
  } catch {
    /* sin almacenamiento */
  }
}
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="-translate-y-2 opacity-0"
    leave-active-class="transition duration-200 ease-in"
    leave-to-class="-translate-y-2 opacity-0"
  >
    <div
      v-if="country && !closed"
      class="fixed inset-x-0 top-20 z-30 flex justify-center px-4"
      role="status"
      data-testid="country-suggestion"
    >
      <div class="flex max-w-xl items-center gap-3 rounded-2xl bg-bendey-navy px-4 py-3 text-sm text-white shadow-xl">
        <span class="text-xl" aria-hidden="true">{{ country.flag }}</span>
        <p class="min-w-0 flex-1">
          <template v-if="detected.source === 'stored'">¿Sigues en {{ country.name }}?</template>
          <template v-else>Parece que estás en {{ country.name }}.</template>
          <span class="text-white/70"> Precios en {{ country.currency === 'USD' ? 'dólares' : 'soles' }} y facturación {{ country.authority }}.</span>
        </p>
        <NuxtLink
          :to="`/${country.code}/`"
          class="shrink-0 rounded-lg bg-bendey-gold px-3 py-1.5 text-xs font-bold text-bendey-navy transition hover:bg-bendey-gold-dark"
        >
          Ver Bendey {{ country.name }}
        </NuxtLink>
        <button type="button" class="shrink-0 rounded-lg p-1 text-white/60 hover:text-white" aria-label="Cerrar" @click="close">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  </Transition>
</template>
