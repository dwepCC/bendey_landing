import { countryByCode } from '~/config/countries.js'

// País sugerido para quien entra a la portada general. Solo SUGIERE: nunca redirige (el robot de Google
// entra desde EE. UU. y alguien con VPN quedaría atrapado en el país equivocado). Orden:
//   1. el país que la persona ya eligió (visitó /pe/ o /ec/): se guarda en localStorage;
//   2. el país de su IP según Cloudflare (bendey.cloud/cdn-cgi/trace → «loc=PE»), sin backend;
//   3. la zona horaria del navegador (America/Lima, America/Guayaquil), sin red.
// Solo corre en el cliente; en el HTML estático no hay sugerencia.
const STORAGE_KEY = 'bendey-country'
const TIMEZONES = { 'America/Lima': 'pe', 'America/Guayaquil': 'ec', 'Pacific/Galapagos': 'ec' }

export function rememberCountry(code) {
  try {
    if (countryByCode(code)) localStorage.setItem(STORAGE_KEY, code)
  } catch {
    /* modo privado o almacenamiento bloqueado: no se recuerda */
  }
}

function storedCountry() {
  try {
    return countryByCode(localStorage.getItem(STORAGE_KEY))?.code || null
  } catch {
    return null
  }
}

async function cloudflareCountry() {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 1500)
  try {
    const res = await fetch('/cdn-cgi/trace', { signal: ctrl.signal, cache: 'no-store' })
    if (!res.ok) return null
    const loc = (await res.text()).match(/^loc=([A-Z]{2})$/m)?.[1]
    return loc ? loc.toLowerCase() : null
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

function timezoneCountry() {
  try {
    return TIMEZONES[Intl.DateTimeFormat().resolvedOptions().timeZone] || null
  } catch {
    return null
  }
}

// Estado compartido: { code: 'pe' | 'ec' | null, source: 'stored' | 'ip' | 'timezone' | null,
// raw: código ISO de la IP aunque no tenga sitio (p. ej. 'co') }.
export function useDetectedCountry() {
  const detected = useState('detected-country', () => ({ code: null, source: null, raw: null, done: false }))

  async function detect() {
    if (import.meta.server) return detected.value
    // La elección guardada manda siempre (puede haber cambiado navegando sin recargar); la IP y la zona
    // horaria se consultan una sola vez por visita.
    const stored = storedCountry()
    if (!stored && detected.value.done) return detected.value
    if (stored) {
      detected.value = { code: stored, source: 'stored', raw: stored, done: true }
      return detected.value
    }
    const ip = await cloudflareCountry()
    if (ip) {
      detected.value = { code: countryByCode(ip)?.code || null, source: 'ip', raw: ip, done: true }
      return detected.value
    }
    const tz = timezoneCountry()
    detected.value = { code: tz, source: tz ? 'timezone' : null, raw: tz, done: true }
    return detected.value
  }

  return { detected, detect }
}
