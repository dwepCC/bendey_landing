// Países de la landing. bendey.cloud/ es la portada general (todo público, cualquier país) y cada país
// tiene su sitio bajo /pe/ o /ec/: precios en su moneda, su autoridad tributaria y su registro.
// `enabled` decide qué país se genera (prerender) y cuál acepta la ruta /[country]/: uno apagado da 404.
// `pages` son las páginas que existen en ese país (sin el prefijo); una que no esté da 404.
const COMMON_PAGES = ['/', '/precios', '/contacto', '/apps', '/inventario', '/punto-de-venta-pos', '/restaurantes']

export const COUNTRIES = {
  pe: {
    code: 'pe',
    iso: 'PE',
    name: 'Perú',
    flag: '🇵🇪',
    locale: 'es-PE',
    ogLocale: 'es_PE',
    currency: 'PEN',
    // Lo que se agrega al precio de un plan de pago (Ecuador cobra los planes + IVA).
    priceNote: '',
    authority: 'SUNAT',
    taxId: 'RUC',
    taxIdDigits: 11,
    taxIdPlaceholder: '20123456789',
    phonePlaceholder: '999 000 000',
    // Perú consulta el RUC en SUNAT y trae razón social y dirección; Ecuador no tiene consulta (D9).
    taxIdLookup: true,
    selfService: true,
    // El asistente del chat solo atiende Perú (internal/agent/actions/country.go en el backend).
    assistant: true,
    billingPage: '/facturacion-electronica-sunat',
    pages: [...COMMON_PAGES, '/facturacion-electronica-sunat', '/tutorial-bendey-erp', '/tutorial-bendey-resto'],
    enabled: true,
  },
  ec: {
    code: 'ec',
    iso: 'EC',
    name: 'Ecuador',
    flag: '🇪🇨',
    locale: 'es-EC',
    ogLocale: 'es_EC',
    currency: 'USD',
    priceNote: '+ IVA',
    authority: 'SRI',
    taxId: 'RUC',
    taxIdDigits: 13,
    taxIdPlaceholder: '1790012345001',
    phonePlaceholder: '099 123 4567',
    taxIdLookup: false,
    selfService: true,
    assistant: false,
    billingPage: '/facturacion-electronica-sri',
    pages: [...COMMON_PAGES, '/facturacion-electronica-sri'],
    enabled: true,
  },
}

export const COUNTRY_LIST = Object.values(COUNTRIES)
export const ENABLED_COUNTRIES = COUNTRY_LIST.filter((c) => c.enabled)

export function countryByCode(code) {
  const c = COUNTRIES[String(code || '').toLowerCase()]
  return c && c.enabled ? c : null
}

const strip = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

// Todas las páginas de país (de cualquier país), sin el prefijo. Lo demás (/terminos/, /r/CODIGO) vive en
// la raíz.
export const COUNTRY_PAGES = [...new Set(COUNTRY_LIST.flatMap((c) => c.pages))]

export function isCountryPage(path) {
  return COUNTRY_PAGES.includes(strip(path))
}

export function hasPage(country, path) {
  return !!country && country.pages.includes(strip(path))
}

// Ruta de una página dentro de un país: ('pe', '/precios') → '/pe/precios'. La página de facturación
// electrónica de otro país se traduce a la del país (SUNAT ↔ SRI). Las rutas que no son de país se
// devuelven tal cual.
export function countryPath(code, path) {
  const country = COUNTRIES[code]
  if (!country || !isCountryPage(path)) return path
  let p = strip(path)
  if (!country.pages.includes(p) && COUNTRY_LIST.some((c) => c.billingPage === p)) p = country.billingPage
  return p === '/' ? `/${code}/` : `/${code}${p}`
}

// País por defecto de los enlaces que salen de la portada general hacia una página de país.
export const DEFAULT_COUNTRY = 'pe'

// Páginas de Perú que antes vivían en la raíz (/precios → /pe/precios/), mudadas el 6-dic-2026.
export const MOVED_TO_PE = COUNTRIES.pe.pages.filter((p) => p !== '/')
