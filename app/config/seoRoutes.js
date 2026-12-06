// Fuente única de las páginas SEO por intención de búsqueda. La usan el Footer
// (enlazado interno site-wide) y el cross-link entre páginas hermanas. Las rutas van sin el prefijo del
// país: los enlaces se arman con useCountry().lp(), y la de facturación es la del país (SUNAT / SRI).
import { COUNTRIES, DEFAULT_COUNTRY } from './countries.js'
import { COUNTRY_COPY } from './countryCopy.js'

export function solutionRoutesFor(country = COUNTRIES[DEFAULT_COUNTRY]) {
  return [
    { to: country.billingPage, label: COUNTRY_COPY[country.code].billingLabel },
    { to: '/punto-de-venta-pos', label: 'Punto de venta (POS)' },
    { to: '/restaurantes', label: 'Sistema para restaurantes' },
    { to: '/inventario', label: 'Control de inventario' },
    { to: '/precios', label: 'Planes y precios' },
    { to: '/contacto', label: 'Contacto' },
  ]
}

// Guías/tutoriales de uso de cada aplicación (solo en los países que las tienen: hoy hablan de SUNAT).
const TUTORIALS = [
  { to: '/tutorial-bendey-erp', label: 'Cómo usar Bendey ERP' },
  { to: '/tutorial-bendey-resto', label: 'Cómo usar Bendey Resto' },
]

export function tutorialRoutesFor(country = COUNTRIES[DEFAULT_COUNTRY]) {
  return TUTORIALS.filter((t) => country.pages.includes(t.to))
}

// Enlaces a las hermanas de una página (excluye la actual).
export function relatedTo(currentPath, country) {
  return solutionRoutesFor(country).filter((r) => r.to !== currentPath)
}
