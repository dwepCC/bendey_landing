<script setup>
import { ENABLED_COUNTRIES } from '~/config/countries.js'
// Schema.org global: Organization + WebSite. Se mantiene desde el index.html de la
// SPA, ahora en un solo lugar para todo el sitio. Las páginas de producto añaden
// su propio SoftwareApplication que referencia #organization.
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://bendey.cloud/#organization',
            name: 'Bendey Cloud',
            url: 'https://bendey.cloud',
            logo: { '@type': 'ImageObject', url: 'https://bendey.cloud/bendey.png' },
            description:
              'Software en la nube de punto de venta, inventario y gestión empresarial, con facturación electrónica en Perú y Ecuador.',
            areaServed: ENABLED_COUNTRIES.map((c) => ({ '@type': 'Country', name: c.name })),
            contactPoint: {
              '@type': 'ContactPoint',
              contactType: 'customer support',
              telephone: '+51931459096',
              availableLanguage: ['es'],
              areaServed: ENABLED_COUNTRIES.map((c) => c.iso),
            },
          },
          {
            '@type': 'WebSite',
            '@id': 'https://bendey.cloud/#website',
            url: 'https://bendey.cloud',
            name: 'Bendey Cloud',
            description: 'Ventas, inventario y facturación electrónica en la nube para tu negocio.',
            publisher: { '@id': 'https://bendey.cloud/#organization' },
            inLanguage: 'es',
          },
        ],
      }),
    },
  ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
