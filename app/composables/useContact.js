import { computed, onMounted, watch } from 'vue'
import { DEFAULT_COUNTRY, COUNTRIES } from '~/config/countries.js'
import { PHONE_E164, whatsappUrlFor } from '~/config/contact.js'
import { apiFetch } from './useApi.js'

// Contacto según el país de la página. En el país por defecto y en la portada general es el de Bendey
// (config/contact.js); en otro país lo da el servidor, porque puede atenderlo un aliado. Si el servidor no
// responde se queda el de Bendey, así que nunca falta un número.
export function useContact() {
  const { cc } = useCountry()
  const byCountry = useState('contact-by-country', () => ({}))
  const phone = computed(() => byCountry.value[cc.value.iso] || PHONE_E164)

  async function load() {
    const iso = cc.value.iso
    if (iso === COUNTRIES[DEFAULT_COUNTRY].iso || iso in byCountry.value) return
    byCountry.value = { ...byCountry.value, [iso]: '' } // varios componentes lo piden a la vez: una sola consulta
    try {
      const s = await apiFetch(`/api/public/support?country=${iso}`)
      const digits = String(s.whatsapp || '').replace(/\D/g, '')
      // Sin código de país (el soporte general se guarda así) el enlace no abriría: se queda el de Bendey.
      if (/^[1-9]\d{10,14}$/.test(digits)) byCountry.value = { ...byCountry.value, [iso]: `+${digits}` }
    } catch {
      /* se queda el de Bendey */
    }
  }
  onMounted(load)
  watch(() => cc.value.iso, load)

  return {
    phoneDisplay: computed(() => displayPhone(phone.value)),
    telUrl: computed(() => `tel:${phone.value}`),
    whatsappUrl: computed(() => whatsappUrlFor(phone.value)),
  }
}

/** +593991234567 → +593 99 123 4567; +51947385219 → +51 947 385 219. */
export function displayPhone(e164) {
  const m = /^\+(51|593)(\d+)$/.exec(e164)
  if (!m) return e164
  const parts = m[1] === '593' ? /^(\d{2})(\d{3})(\d+)$/.exec(m[2]) : /^(\d{3})(\d{3})(\d+)$/.exec(m[2])
  return parts ? `+${m[1]} ${parts.slice(1).join(' ')}` : e164
}
