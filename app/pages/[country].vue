<script setup>
// Sitio de un país: /pe/…, /ec/…. Solo los países habilitados existen, y dentro de cada uno solo sus
// páginas (la de SUNAT no existe en /ec/ ni la del SRI en /pe/); lo demás da 404.
import { countryByCode, hasPage } from '~/config/countries.js'

definePageMeta({
  validate: (route) => {
    const country = countryByCode(route.params.country)
    if (!country) return false
    const inner = route.path.replace(new RegExp(`^/${route.params.country}`, 'i'), '') || '/'
    return hasPage(country, inner)
  },
})

const { country } = useCountry()
useHead({ htmlAttrs: { lang: () => country.value?.locale || 'es' } })
</script>

<template>
  <NuxtPage />
</template>
