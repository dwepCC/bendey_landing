import { computed } from 'vue'
import { COUNTRIES, countryByCode, countryPath, DEFAULT_COUNTRY } from '~/config/countries.js'
import { COUNTRY_COPY } from '~/config/countryCopy.js'

// País de la página actual (/pe/…, /ec/…) o null en la portada general y en las páginas de la raíz.
// `lp(path)` arma los enlaces internos para que la navegación no salga del país; fuera de un país
// apunta al país por defecto. `cc` es el país de los textos (el de la página o, fuera de un país, el
// por defecto) y `copy` sus textos.
export function useCountry() {
  const route = useRoute()
  const country = computed(() => countryByCode(route.params.country))
  const code = computed(() => country.value?.code || null)
  const cc = computed(() => country.value || COUNTRIES[DEFAULT_COUNTRY])
  const copy = computed(() => COUNTRY_COPY[cc.value.code])
  const lp = (path) => {
    // En la portada general, «Inicio» es la propia portada; el resto va al país por defecto.
    if (!code.value && (path === '/' || path === '')) return '/'
    return countryPath(code.value || DEFAULT_COUNTRY, path)
  }
  return { country, code, cc, copy, lp }
}
