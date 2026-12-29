/** Contacto público — el de Bendey. Por país: composables/useContact.js. */
export const PHONE_E164 = '+51947385219'
export const PHONE_DISPLAY = '+51 947 385 219'
export const PHONE_WA = '51947385219'

const defaultWaText = encodeURIComponent(
  'Hola, quiero información sobre Bendey Cloud',
)

export const whatsappUrlFor = (phone) => `https://wa.me/${phone.replace(/\D/g, '')}?text=${defaultWaText}`
export const WHATSAPP_URL = whatsappUrlFor(PHONE_WA)
export const TEL_URL = `tel:${PHONE_E164}`
