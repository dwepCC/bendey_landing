/** Contacto público — única fuente para teléfono / WhatsApp en la landing. */
export const PHONE_E164 = '+51947385219'
export const PHONE_DISPLAY = '+51 947 385 219'
export const PHONE_WA = '51947385219'

const defaultWaText = encodeURIComponent(
  'Hola, quiero información sobre Bendey Cloud',
)

export const WHATSAPP_URL = `https://wa.me/${PHONE_WA}?text=${defaultWaText}`
export const TEL_URL = `tel:${PHONE_E164}`
