<script setup>
// Planes del país (vienen del servidor): primero se recomienda uno según lo que vende el negocio y abajo están todos.
// Perú: planes con ciclo (mensual a anual). Ecuador: bolsas de comprobantes que valen un año, sin ciclos.
import { usePlans } from '~/composables/usePlans.js'

const emit = defineEmits(['select-plan'])
const { plans, loading, error } = usePlans()
const { cc, copy, lp } = useCountry()
const { whatsappUrl } = useContact()

// Debe coincidir con saas.PriceForCycle del backend: el precio que se ve es el que se cobra.
const CICLOS = [
  { nombre: 'Mensual', meses: 1, cada: 'al mes', campo: null },
  { nombre: 'Trimestral', meses: 3, cada: 'por trimestre', campo: 'quarterly_discount_percent' },
  { nombre: 'Semestral', meses: 6, cada: 'por semestre', campo: 'semiannual_discount_percent' },
  { nombre: 'Anual', meses: 12, cada: 'al año', campo: 'annual_discount_percent' },
]
const ciclo = shallowRef(CICLOS[0])
const esBolsa = (p) => p.quota_mode === 'bolsa'

const orden = computed(() => [...plans.value].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.id - b.id))
const pagados = computed(() => orden.value.filter((p) => p.price > 0))
const gratis = computed(() => orden.value.filter((p) => !(p.price > 0)))
const conCiclos = computed(() => pagados.value.some((p) => !esBolsa(p)))
const enBolsa = computed(() => pagados.value.length > 0 && !conCiclos.value)

const descuento = (p, c) => (c.campo && !esBolsa(p) && p[c.campo]) || 0
const precio = (p) => (esBolsa(p) ? p.price : p.price * ciclo.value.meses * (1 - descuento(p, ciclo.value) / 100))
function plata(n) {
  const centavos = Math.round(n * 100) % 100 !== 0
  return new Intl.NumberFormat(cc.value.locale, {
    style: 'currency',
    currency: cc.value.currency,
    minimumFractionDigits: centavos ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(n)
}
/** Ahorro del ciclo si es el mismo en todos los planes. */
function ahorro(c) {
  const d = new Set(pagados.value.map((p) => descuento(p, c)))
  return d.size === 1 && [...d][0] > 0 ? `Ahorras ${[...d][0]}%` : ''
}

const numero = (n) => n.toLocaleString(cc.value.locale)
function comprobantes(p) {
  if (p.is_unlimited_documents) return 'Comprobantes electrónicos ilimitados'
  if (!p.monthly_documents_limit) return ''
  const n = numero(p.monthly_documents_limit)
  if (esBolsa(p)) return `${n} comprobantes electrónicos, vencen al año`
  return p.price > 0 ? `Hasta ${n} comprobantes electrónicos al mes` : `${n} comprobantes electrónicos de prueba`
}
const sucursales = (p) => (p.max_branches ? `Hasta ${p.max_branches} ${p.max_branches === 1 ? 'sucursal' : 'sucursales'}` : 'Sucursales ilimitadas')
const usuarios = (p) => (p.max_users ? `Hasta ${p.max_users} ${p.max_users === 1 ? 'usuario' : 'usuarios'}` : 'Usuarios ilimitados')
function prueba(p) {
  const d = p.trial_days || 30
  return d % 30 ? `${d} días` : d === 30 ? '1 mes' : `${d / 30} meses`
}

// ——— Qué incluye: lo que tienen todos los planes de pago va junto; lo que no, en cada ficha ———
const MODULOS = { sales: 'Punto de venta', inventory: 'Inventario y kardex', purchases: 'Compras a proveedores', cashbank: 'Caja y bancos', contacts: 'Clientes y proveedores', restaurant: 'Restaurante: mesas, comandas y mozos', memberships: 'Cuotas y membresías' }
function incluyeDe(p) {
  const keys = (p.modules || []).map((m) => m.key)
  return [
    p.includes_billing && copy.value.pricingDocs,
    ...Object.keys(MODULOS).filter((k) => keys.includes(k)).map((k) => MODULOS[k]),
    keys.includes('ecommerce') && 'Tienda online con pedidos por WhatsApp',
    p.allows_report_export && 'Exportación de reportes a Excel / PDF',
    p.removes_bendey_branding && 'Sin marca Bendey en tu carta y tickets',
  ].filter(Boolean)
}
const comunes = computed(() => {
  const [uno, ...otros] = pagados.value.map(incluyeDe)
  return uno ? uno.filter((x) => otros.every((o) => o.includes(x))) : []
})
const propios = (p) => incluyeDe(p).filter((x) => !comunes.value.includes(x))

// ——— Recomendador ———
const docs = ref(200)
const locales = ref(1)
const tope = computed(() => (enBolsa.value ? 1000 : 1500))
const maxLocales = computed(() => Math.max(0, ...pagados.value.map((p) => p.max_branches)))
const docsTexto = computed(() => (docs.value >= tope.value ? `${numero(tope.value)} o más` : numero(docs.value)))
const alcanza = (p) =>
  (p.is_unlimited_documents || (p.monthly_documents_limit >= docs.value && docs.value < tope.value)) &&
  (!p.max_branches || p.max_branches >= locales.value)
const plan = computed(() => pagados.value.find(alcanza) || pagados.value.at(-1))
const quedaCorto = computed(() => plan.value && !alcanza(plan.value))
</script>

<template>
  <section id="precios" class="pt-seccion precios">
    <div class="pt-ancho">
      <p v-if="error" class="aviso">
        No pudimos cargar los planes. <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="pt-enlace">Escríbenos por WhatsApp</a> y te los pasamos.
      </p>
      <div class="ayuda">
        <div>
          <h2 class="pt-h2">{{ enBolsa ? 'Dinos cuánto facturas y te decimos tu bolsa' : 'Dinos cuánto vendes y te decimos tu plan' }}</h2>
          <label for="pt-docs"><span>{{ enBolsa ? 'Comprobantes al año' : 'Comprobantes al mes' }}</span><b>{{ docsTexto }}</b></label>
          <input id="pt-docs" v-model.number="docs" type="range" min="50" :max="tope" step="50">
          <template v-if="maxLocales > 1">
            <label for="pt-locales"><span>Locales que tienes</span><b>{{ locales }}</b></label>
            <input id="pt-locales" v-model.number="locales" type="range" min="1" :max="maxLocales" step="1">
          </template>
          <p>{{ copy.pricingIntro }}</p>
        </div>
        <div class="boleta" aria-live="polite">
          <template v-if="plan">
            <div class="nombre">{{ plan.name }}</div>
            <div class="monto">{{ plata(plan.price) }} <span>{{ esBolsa(plan) ? 'al año' : 'al mes' }} {{ cc.priceNote }}</span></div>
            <span>{{ comprobantes(plan) }}</span><span>{{ sucursales(plan) }}</span><span>{{ usuarios(plan) }}</span>
            <span v-if="quedaCorto"><b>{{ enBolsa ? 'Cuando se te acabe, compras otra bolsa.' : 'Si necesitas más, escríbenos y lo vemos contigo.' }}</b></span>
            <button type="button" class="pt-boton" @click="emit('select-plan', plan)">Prueba gratis {{ copy.trialShort }}</button>
          </template>
          <p v-else class="cargando">{{ loading ? 'Cargando los planes…' : 'Planes no disponibles por ahora.' }}</p>
        </div>
      </div>

      <div id="planes" class="todos">
        <h2 class="pt-h2">Todos los planes</h2>
        <p class="pt-bajada">Sin contratos rígidos. Cancela cuando quieras.</p>
        <div v-if="conCiclos" class="pt-opciones ciclos" role="group" aria-label="Cada cuánto pagas">
          <button v-for="c in CICLOS" :key="c.nombre" type="button" :aria-pressed="c === ciclo" @click="ciclo = c">{{ c.nombre }}<small>{{ c.campo ? ahorro(c) : 'Mes a mes' }}</small></button>
        </div>
        <div class="tarifas" :style="{ '--n': pagados.length || 4 }">
          <article v-for="(p, i) in pagados" :key="p.id" :class="{ mio: p === plan }">
            <div class="senal">{{ p === plan ? 'El que te toca' : p.featured ? 'Más popular' : '' }}</div>
            <div class="dibujo" aria-hidden="true">
              <svg v-if="esBolsa(p)" :width="32 + i * 9" :height="32 + i * 9" viewBox="0 0 36 36"><path d="M12 12V9a6 6 0 0 1 12 0v3" fill="none" stroke="#c98d2b" stroke-width="2.500" /><path d="M5 11h26l2.500 21a2 2 0 0 1-2 2.200h-27a2 2 0 0 1-2-2.200z" fill="#ffd25a" /><path d="M12 20h12M12 26h8" stroke="#0f2744" stroke-width="2.200" stroke-linecap="round" /></svg>
              <template v-else>
                <svg v-for="k in p.max_branches || 1" :key="k" width="36" height="36" viewBox="0 0 36 36"><path d="M5 15h26v17a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" fill="#ffd778" /><rect class="puerta" x="10" y="20" width="16" height="14" rx="1.500" /><path class="toldo" d="M5 4h26l4.500 10v1a3.500 3.500 0 0 1-7 0 3.500 3.500 0 0 1-7 0 3.500 3.500 0 0 1-7 0 3.500 3.500 0 0 1-7 0 3.500 3.500 0 0 1-7 0v-1z" /><path d="M10.200 4h5.200l-.9 10v1a3.500 3.500 0 0 1-7 0v-1zM20.600 4h5.200l2.700 10v1a3.500 3.500 0 0 1-7 0v-1z" fill="#fff" /></svg>
              </template>
            </div>
            <h3>{{ p.name }}</h3>
            <p v-if="p.description">{{ p.description }}</p>
            <div class="precio">{{ plata(precio(p)) }}</div>
            <div class="cada">
              {{ esBolsa(p) ? 'al año' : ciclo.cada }} {{ cc.priceNote }}
              <span v-if="!esBolsa(p) && ciclo.meses > 1">Sale a {{ plata(precio(p) / ciclo.meses) }} al mes<template v-if="descuento(p, ciclo)">, ahorras {{ descuento(p, ciclo) }}%</template></span>
            </div>
            <ul>
              <li v-if="comprobantes(p)"><b>{{ comprobantes(p) }}</b></li>
              <li>{{ sucursales(p) }}</li>
              <li>{{ usuarios(p) }}</li>
              <li v-for="x in propios(p)" :key="x">{{ x }}</li>
            </ul>
            <button type="button" @click="emit('select-plan', p)">Comenzar con {{ p.name }}</button>
          </article>
        </div>
        <div v-for="p in gratis" :key="p.id" class="gratis">
          <div>
            <h3>{{ p.name }}: {{ plata(0) }} por {{ prueba(p) }}</h3>
            <p>{{ [p.description, !p.description?.includes(p.monthly_documents_limit || '-') && comprobantes(p), sucursales(p), usuarios(p)].filter(Boolean).join('. ') }}.</p>
          </div>
          <button type="button" class="pt-boton" @click="emit('select-plan', p)">Comenzar con {{ p.name }}</button>
        </div>
        <template v-if="comunes.length">
          <h3 class="incluyen">Todos los planes de pago incluyen</h3>
          <ul class="incluye">
            <li v-for="x in comunes" :key="x">
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="11" fill="#1f8a55" /><path d="M6.500 11.300l3 3 6-6.300" fill="none" stroke="#fff" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round" /></svg>{{ x }}
            </li>
          </ul>
        </template>
        <p class="enlace">
          <NuxtLink :to="lp('/precios')" class="pt-enlace">Precios y comparación</NuxtLink>
          <span>¿Necesitas algo personalizado? <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="pt-enlace">Habla con nuestro equipo</a></span>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.precios { background: radial-gradient(60% 290px at 82% 300px, #ffdf82, rgba(255, 223, 130, 0)), radial-gradient(50% 400px at 8% 520px, #d6eaff, rgba(214, 234, 255, 0)), linear-gradient(180deg, #fff, #fff7df 300px, #fff3d0 640px, #fff 900px, #eaf3fd 78%, #dcebfb); padding-bottom: 150px; }
.aviso { padding: 16px 20px; border-radius: 18px; background: #fff; }
.ayuda { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 390px); gap: 64px; align-items: center; }
.ayuda .pt-h2 { margin-bottom: 34px; }
label { display: flex; justify-content: space-between; gap: 16px; align-items: baseline; font-weight: 600; font-size: 19px; }
label b { font-family: var(--titular); font-weight: 800; font-size: 32px; white-space: nowrap; }
input { width: 100%; height: 44px; margin: 4px 0 18px; accent-color: #0f2744; cursor: pointer; }
.ayuda p { margin: 8px 0 0; max-width: 40em; }
.boleta { display: flex; flex-direction: column; gap: 6px; min-height: 350px; padding: 32px 26px 28px; border-radius: 28px; background: #fff; box-shadow: 0 34px 60px -26px rgba(120, 85, 0, 0.5); }
.nombre { font-family: var(--letrero); font-size: 28px; line-height: 1.1; }
.monto { padding: 6px 0 14px; margin-bottom: 8px; border-bottom: 2px dashed #b9c5d3; font-family: var(--titular); font-weight: 800; font-size: 60px; line-height: 1.1; letter-spacing: -0.02em; }
.monto span { font-family: 'IBM Plex Sans', sans-serif; font-weight: 500; font-size: 18px; letter-spacing: 0; white-space: nowrap; }
.boleta > .pt-boton { margin-top: auto; padding: 0 14px; font-size: 17px; background: #0f2744; }
.boleta > span:last-of-type { margin-bottom: 18px; }
.cargando { margin: auto; color: #4a5d75; }
.todos { padding-top: 110px; scroll-margin-top: 20px; }
.ciclos { margin-top: 26px; }
.ciclos button { min-height: 52px; }
.ciclos button[aria-pressed='true'] { background: linear-gradient(160deg, #2c5f9c, #17406f); }
.ciclos small { display: block; min-height: 15px; font-size: 13px; font-weight: 500; }
.tarifas { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 18px; margin-top: 52px; min-height: 460px; }
article { display: flex; flex-direction: column; padding: 30px 24px 26px; border-radius: 30px; background: linear-gradient(180deg, #fff, #f8fbff); box-shadow: 0 20px 44px -28px rgba(15, 39, 68, 0.5); }
article.mio { margin-top: -18px; color: #fff; background: radial-gradient(90% 60% at 90% 0, #3f7fc8, rgba(63, 127, 200, 0)), linear-gradient(165deg, #24558d, #0f2744); box-shadow: 0 34px 60px -24px rgba(15, 39, 68, 0.75); }
.senal { min-height: 26px; font-size: 15px; font-weight: 600; color: #8a5a00; }
.mio .senal { color: #ffd25a; }
.dibujo { display: flex; align-items: flex-end; gap: 3px; height: 54px; margin-bottom: 14px; }
.toldo { fill: #2b5f9e; } .puerta { fill: #bcd6ef; }
.mio .toldo { fill: #e25b45; } .mio .puerta { fill: #9fc3ea; }
article h3 { margin: 0; font-family: var(--letrero); font-weight: 400; font-size: 27px; line-height: 1.1; }
article p { margin: 6px 0 0; font-size: 16px; line-height: 1.4; }
.precio { margin-top: auto; padding-top: 12px; font-family: var(--titular); font-weight: 800; font-size: 44px; line-height: 1.1; letter-spacing: -0.02em; white-space: nowrap; }
.cada { min-height: 46px; font-size: 16px; line-height: 1.4; }
.cada span { display: block; }
article ul { list-style: none; margin: 14px 0 24px; padding: 16px 0 0; display: grid; gap: 9px; border-top: 2px dashed #c6d2df; font-size: 16px; line-height: 1.35; }
.mio ul { border-color: rgba(255, 255, 255, 0.35); }
article button { min-height: 52px; padding: 8px 12px; border-radius: 999px; background: #e6eff9; color: #0f2744; font-weight: 700; line-height: 1.2; }
.mio button { background: #ffd25a; }
.gratis { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 18px 32px; margin-top: 24px; padding: 26px 30px; border-radius: 30px; background: #fff; }
.gratis > div { flex: 1 1 420px; }
.gratis h3, .incluyen { margin: 0; font-family: var(--titular); font-weight: 700; font-size: 25px; line-height: 1.15; }
.gratis p { margin: 6px 0 0; }
.gratis .pt-boton { font-size: 17px; background: linear-gradient(160deg, #2c5f9c, #17406f); }
.incluyen { margin: 52px 0 18px; }
.incluye { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr)); gap: 12px 28px; }
.incluye li { display: flex; gap: 11px; line-height: 1.4; }
.incluye svg { flex: none; margin-top: 1px; }
.enlace { display: flex; flex-wrap: wrap; gap: 10px 28px; margin: 30px 0 0; }
@media (max-width: 1020px) {
  .ayuda { grid-template-columns: minmax(0, 1fr); gap: 32px; }
  .tarifas { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  article.mio { margin-top: 0; }
}
@media (max-width: 640px) {
  .tarifas { grid-template-columns: minmax(0, 1fr); min-height: 0; margin-top: 30px; }
  .ciclos { display: grid; grid-template-columns: 1fr 1fr; border-radius: 32px; }
  .precio { margin-top: 0; }
}
</style>
