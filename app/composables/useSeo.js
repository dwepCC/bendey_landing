// SEO por página en una sola llamada: title, description, canonical propio, Open
// Graph y Twitter Card. Antes solo existían meta globales en index.html; ahora
// cada ruta tiene los suyos. La imagen OG es la global del sitio salvo override.
import { ENABLED_COUNTRIES, countryByCode, countryPath, isCountryPage } from '~/config/countries.js'

const SITE_URL = 'https://bendey.cloud'
const OG_IMAGE = `${SITE_URL}/og-image.png`

const withSlash = (p) => (p.endsWith('/') ? p : `${p}/`)

// Versiones de la misma página en cada país (hreflang). La portada general es la x-default: es la que
// ve quien no es de ningún país con sitio propio. Las páginas de país sin versión general no la llevan.
function alternates(countryCode, path) {
  const inner = countryCode ? path.replace(new RegExp(`^/${countryCode}(?=/|$)`), '') || '/' : path
  const isHome = inner === '/' || inner === ''
  if (countryCode ? !isCountryPage(inner) : !isHome) return []
  const links = ENABLED_COUNTRIES.map((c) => ({
    rel: 'alternate',
    hreflang: c.locale,
    href: `${SITE_URL}${withSlash(countryPath(c.code, inner))}`,
  }))
  if (isHome) links.push({ rel: 'alternate', hreflang: 'x-default', href: `${SITE_URL}/` })
  return links
}

export function useSeo({ title, description, image = OG_IMAGE, type = 'website' } = {}) {
  const route = useRoute()
  const country = countryByCode(route.params.country)
  // Con barra final: es la URL que el hosting sirve con 200 (sin barra redirige).
  const path = withSlash(route.path)
  const url = `${SITE_URL}${path}`

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: type,
    ogUrl: url,
    ogImage: image,
    ogSiteName: 'Bendey Cloud',
    ogLocale: country?.ogLocale || 'es_LA',
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: image,
  })

  // Canonical propio por ruta (Google trata cada URL como única y evita duplicados) y sus versiones por país.
  useHead({
    link: [{ rel: 'canonical', href: url }, ...alternates(country?.code, route.path)],
  })
}

// Bloque JSON-LD SoftwareApplication para las páginas de producto. Datos reales:
// Bendey es una BusinessApplication en la nube (web); el país es el de la página.
export function useSoftwareApplicationSchema({ name, description }) {
  const route = useRoute()
  const country = countryByCode(route.params.country)
  const areaServed = country
    ? { '@type': 'Country', name: country.name }
    : ENABLED_COUNTRIES.map((c) => ({ '@type': 'Country', name: c.name }))
  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name,
          description,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, Windows, Android',
          publisher: { '@id': `${SITE_URL}/#organization` },
          areaServed,
        }),
      },
    ],
  })
}
