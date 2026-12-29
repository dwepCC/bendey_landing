<script setup>
// Enlace de referido bendey.cloud/r/CODIGO: valida el código, lo guarda y lleva a
// la home abriendo el registro. Autónomo (no depende del orden de montaje del
// layout). No se prerenderiza: se resuelve en el cliente vía el fallback SPA.
import { countryByCode, countryPath, DEFAULT_COUNTRY } from '~/config/countries.js'
import { normalizeReferralCode, storeReferral, validateReferral } from '~/composables/useReferral.js'

const route = useRoute()
const { openRegister } = useRegister()

// Sin contenido indexable: es una redirección funcional, fuera del sitemap.
definePageMeta({ sitemap: false })
useSeoMeta({ robots: 'noindex' })

onMounted(async () => {
  const code = normalizeReferralCode(route.params.code)
  let to = '/'
  if (code) {
    try {
      const res = await validateReferral(code)
      if (res.valid) {
        storeReferral(res.code, res.sellerName)
        // Un aliado de otro país lleva a la página de su país, con sus planes y su contacto.
        const c = countryByCode(res.country)
        if (c && c.code !== DEFAULT_COUNTRY) to = countryPath(c.code, '/')
        openRegister()
      }
    } catch {
      /* si la validación falla, igual llevamos a la home */
    }
  }
  await navigateTo(to, { replace: true })
})
</script>

<template>
  <div class="min-h-screen" />
</template>
