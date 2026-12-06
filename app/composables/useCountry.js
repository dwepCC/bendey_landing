import { computed } from 'vue'
import { countryByCode, countryPath, DEFAULT_COUNTRY } from '~/config/countries.js'

// País de la página actual (/pe/…, /ec/…) o null en la portada general y en las páginas de la raíz.
// `lp(path)` arma los enlaces internos para que la navegación no salga del país; fuera de un país
// apunta al país por defecto.
export function useCountry() {
  const route = useRoute()
  const country = computed(() => countryByCode(route.params.country))
  const code = computed(() => country.value?.code || null)
  const lp = (path) => {
    // En la portada general, «Inicio» es la propia portada; el resto va al país por defecto.
    if (!code.value && (path === '/' || path === '')) return '/'
    return countryPath(code.value || DEFAULT_COUNTRY, path)
  }
  return { country, code, lp }
}
