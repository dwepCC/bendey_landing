// Países de la landing. bendey.cloud/ es la portada general (todo público, cualquier país) y cada país
// tiene su sitio bajo /pe/ o /ec/: precios en su moneda, su autoridad tributaria y su registro.
// `enabled` decide qué país se genera (prerender) y cuál acepta la ruta /[country]/: uno apagado da 404.
export const COUNTRIES = {
  pe: {
    code: 'pe',
    iso: 'PE',
    name: 'Perú',
    flag: '🇵🇪',
    locale: 'es-PE',
    ogLocale: 'es_PE',
    currency: 'PEN',
    authority: 'SUNAT',
    taxId: 'RUC',
    taxIdDigits: 11,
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
    authority: 'SRI',
    taxId: 'RUC',
    taxIdDigits: 13,
    enabled: false,
  },
}

export const COUNTRY_LIST = Object.values(COUNTRIES)
export const ENABLED_COUNTRIES = COUNTRY_LIST.filter((c) => c.enabled)

export function countryByCode(code) {
  const c = COUNTRIES[String(code || '').toLowerCase()]
  return c && c.enabled ? c : null
}

// Páginas que existen dentro de cada país (sin el prefijo). Lo demás (/terminos/, /r/CODIGO) vive en la raíz.
export const COUNTRY_PAGES = [
  '/',
  '/precios',
  '/contacto',
  '/apps',
  '/facturacion-electronica-sunat',
  '/inventario',
  '/punto-de-venta-pos',
  '/restaurantes',
  '/tutorial-bendey-erp',
  '/tutorial-bendey-resto',
]

const strip = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

export function isCountryPage(path) {
  return COUNTRY_PAGES.includes(strip(path))
}

// Ruta de una página dentro de un país: ('pe', '/precios') → '/pe/precios'. Las rutas que no son de país
// (o que ya traen prefijo) se devuelven tal cual.
export function countryPath(code, path) {
  if (!code || !isCountryPage(path)) return path
  const p = strip(path)
  return p === '/' ? `/${code}/` : `/${code}${p}`
}

// País por defecto de los enlaces que salen de la portada general hacia una página de país.
export const DEFAULT_COUNTRY = 'pe'
