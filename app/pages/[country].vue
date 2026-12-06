<script setup>
// Sitio de un país: /pe/…, /ec/…. Solo los países habilitados existen; cualquier otro código da 404.
import { countryByCode } from '~/config/countries.js'

definePageMeta({
  validate: (route) => countryByCode(route.params.country) !== null,
})

const { country } = useCountry()
useHead({ htmlAttrs: { lang: () => country.value?.locale || 'es' } })
</script>

<template>
  <NuxtPage />
</template>
