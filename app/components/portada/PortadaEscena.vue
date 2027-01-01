<script setup>
// Cabecera interactiva: una tienda o un restaurante en 3D con la cortina cerrada. El visitante la levanta, atiende a
// tres clientes y puede volver a cerrarla. El título, el texto y los botones salen en el HTML para Google.
import { juegoDe, moneda } from '~/config/portada.js'
import { trackEvent } from '~/config/analytics.js'
import { sinMovimiento } from '~/composables/usePortada.js'

const props = defineProps({
  titulo: { type: String, required: true }, // h1 con lo que la gente busca
  sellos: { type: Array, default: () => [] },
})
defineEmits(['register'])

const { modo, esTienda, pais } = usePortada()
const { copy, lp } = useCountry()
const { whatsappUrl } = useContact()
const juego = computed(() => juegoDe(modo.value, pais.value))
const precio = computed(() => moneda(pais.value))

// ——— Juego ———
const abierta = ref(false)
const panel = ref(false)
const turno = ref(0)
const marcados = ref([])
const queja = ref(false)
const cobrado = ref(false)
const ventas = ref([])
const segundos = ref(0)
const suena = ref(false)
let inicio = 0
let reloj
let entrada
let audio

const cliente = computed(() => juego.value.clientes[turno.value])
const faltan = computed(() => cliente.value.pide.length - marcados.value.length)
const lineas = computed(() => juego.value.items.filter((i) => marcados.value.includes(i.id)))
const total = computed(() => lineas.value.reduce((a, i) => a + i.precio, 0))
const vendido = computed(() => ventas.value.reduce((a, v) => a + v.total, 0))
const dice = computed(() => (cobrado.value ? cliente.value.gracias : queja.value ? cliente.value.no : cliente.value.dice))
const bloqueado = computed(() => faltan.value > 0 || cobrado.value)
const botonTexto = computed(() => {
  if (cobrado.value) return 'Listo'
  if (faltan.value > 0) return faltan.value === 1 ? 'Falta 1' : `Faltan ${faltan.value}`
  return esTienda.value ? `Cobrar ${precio.value(total.value)}` : 'Enviar a cocina'
})

function reiniciar() {
  clearTimeout(reloj)
  turno.value = 0
  marcados.value = []
  queja.value = false
  cobrado.value = false
  ventas.value = []
  segundos.value = 0
}

function pita(frecuencia, dura) {
  if (!suena.value) return
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)()
    const o = audio.createOscillator()
    const g = audio.createGain()
    o.frequency.value = frecuencia
    g.gain.value = 0.06
    o.connect(g)
    g.connect(audio.destination)
    o.start()
    o.stop(audio.currentTime + dura)
  } catch {
    /* sin sonido */
  }
}

function toca(id) {
  if (cobrado.value) return
  if (marcados.value.includes(id)) {
    marcados.value = marcados.value.filter((x) => x !== id)
  } else if (!cliente.value.pide.includes(id)) {
    pita(180, 0.16)
    queja.value = true
  } else {
    pita(1250, 0.07)
    marcados.value = [...marcados.value, id]
    queja.value = false
  }
}

function cobra() {
  if (bloqueado.value) return
  pita(900, 0.18)
  cobrado.value = true
  queja.value = false
  ventas.value = [...ventas.value, { quien: cliente.value.nombre, total: total.value }]
  reloj = setTimeout(() => {
    if (turno.value === 2) {
      segundos.value = Math.max(1, Math.round((Date.now() - inicio) / 1000))
      trackEvent('PortadaJuegoCompleto', { app: modo.value })
    } else {
      turno.value += 1
      marcados.value = []
      cobrado.value = false
    }
  }, 1100)
}

function otraVez() {
  reiniciar()
  inicio = Date.now()
}

// ——— Maqueta 3D ———
const caja = ref(null)
const lienzo = ref(null)
const viva = ref(false)
const medida = reactive({ alto: 0, sangria: 60, ancho: 0, arriba: 0 })
let escena = null
let quieto = false
let anchoCaja = 0
let muerta = false
let observador
let vigia

function mide() {
  const w = caja.value?.clientWidth
  if (!w || w === anchoCaja) return
  anchoCaja = w
  const movil = w < 560
  medida.alto = movil ? 330 : 620
  medida.sangria = movil ? 24 : 60
  medida.ancho = Math.min(w, movil ? w : 620)
  medida.arriba = escena ? escena.tamano(w + 2 * medida.sangria, medida.alto, medida.ancho).arriba : movil ? 167 : 243
}

async function enciende() {
  try {
    const [{ crear }] = await Promise.all([
      import('~/lib/escena3d.js'),
      Promise.race([document.fonts?.load('40px "Lilita One"').catch(() => 0), new Promise((r) => setTimeout(r, 2500))]),
    ])
    if (muerta) return
    escena = crear(lienzo.value, { modo: modo.value, quieto })
    anchoCaja = 0
    mide()
    if (abierta.value) escena.abre(true)
    viva.value = true
  } catch {
    escena = null // sin WebGL se queda la foto de la maqueta; el juego funciona igual
  }
}

function abre() {
  if (abierta.value) return
  const espera = quieto || !escena ? 50 : 1250
  inicio = Date.now() + espera
  escena?.abre(true)
  abierta.value = true
  entrada = setTimeout(() => (panel.value = true), espera)
  trackEvent('PortadaCortina', { app: modo.value })
}

function cierra() {
  clearTimeout(entrada)
  escena?.abre(false)
  abierta.value = false
  panel.value = false
  reiniciar()
  if (caja.value?.getBoundingClientRect().top < 0) {
    caja.value.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth', block: 'start' })
  }
}

watch(modo, (m) => {
  clearTimeout(entrada)
  abierta.value = false
  panel.value = false
  reiniciar()
  escena?.modo(m)
})
watch(() => ventas.value.length, (n) => escena?.servido(n))

// La cortina también se puede jalar hacia arriba.
let desde = null
let jalado = 0
function agarra(e) {
  desde = e.clientY
  jalado = 0
  try {
    e.currentTarget.setPointerCapture(e.pointerId)
  } catch {
    /* sin captura */
  }
}
function jala(e) {
  if (desde == null || abierta.value) return
  jalado = Math.max(0, desde - e.clientY)
  escena?.jala(jalado)
}
function suelta() {
  desde = null
  if (jalado > 60) abre()
  else escena?.jala(0)
}
function apunta(e) {
  if (e.pointerType === 'mouse') escena?.apunta((e.clientX / window.innerWidth) * 2 - 1, Math.min(1, e.clientY / 700) * 2 - 1)
}

// Mientras se juega, los botones flotantes no tapan los productos (ver portada.css).
const aLaVista = ref(true)
watch(
  () => panel.value && aLaVista.value,
  (si) => document.documentElement.toggleAttribute('data-jugando', si),
)

let arranque
onMounted(() => {
  quieto = sinMovimiento()
  mide()
  observador = new ResizeObserver(mide)
  observador.observe(caja.value)
  vigia = new IntersectionObserver((x) => {
    aLaVista.value = x[0].isIntersecting
    escena?.ve(aLaVista.value)
  })
  vigia.observe(caja.value)
  // Primero la página, después el 3D.
  arranque = setTimeout(enciende, 200)
})
onBeforeUnmount(() => {
  muerta = true
  document.documentElement.removeAttribute('data-jugando')
  clearTimeout(arranque)
  clearTimeout(reloj)
  clearTimeout(entrada)
  observador?.disconnect()
  vigia?.disconnect()
  escena?.fin()
  escena = null
})
</script>

<template>
  <section class="cabecera" :class="modo" @pointermove="apunta">
    <div class="hero">
      <div class="dicho">
        <p class="lema">Levanta la cortina y atiende a tu primer cliente</p>
        <div class="elige" role="group" aria-label="Qué tipo de negocio tienes">
          <button type="button" :aria-pressed="esTienda" @click="modo = 'tienda'">Tengo una tienda</button>
          <button type="button" :aria-pressed="!esTienda" @click="modo = 'resto'">Tengo un restaurante</button>
        </div>
        <div class="tras">
          <h1>{{ titulo }}</h1>
          <p class="texto">{{ juego.texto }}</p>
          <div class="acciones">
            <slot name="acciones">
              <button type="button" class="pt-boton" @click="$emit('register')">
                Prueba gratis <small>{{ copy.trialShort }}</small>
              </button>
              <NuxtLink :to="lp('/precios')">Ver planes</NuxtLink>
              <NuxtLink :to="lp('/apps')">Descargar apps</NuxtLink>
              <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </slot>
          </div>
          <ul class="sellos">
            <li v-for="s in sellos" :key="s">
              <svg width="18" height="18" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="11" fill="#1f8a55" /><path d="M6.5 11.3l3 3 6-6.3" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" /></svg>{{ s }}
            </li>
          </ul>
        </div>
      </div>

      <div ref="caja" class="escena" :class="{ abierta }" :style="medida.alto ? { '--alto': medida.alto + 'px', '--sangria': medida.sangria + 'px' } : null">
        <img
          class="foto"
          :class="{ oculta: viva }"
          :src="esTienda ? '/portada/maqueta-tienda.webp' : '/portada/maqueta-resto.webp'"
          width="890"
          height="620"
          fetchpriority="high"
          alt=""
        >
        <canvas ref="lienzo" aria-hidden="true" />

        <div v-if="panel" class="panel" :style="{ width: medida.ancho + 'px', marginTop: medida.arriba + 'px' }">
          <template v-if="!segundos">
            <div :key="modo + turno" class="cliente">
              <svg width="66" height="76" viewBox="0 0 66 76" aria-hidden="true">
                <path d="M4 76c0-20 12-29 29-29s29 9 29 29z" :fill="cliente.ropa" />
                <rect x="26" y="38" width="14" height="14" rx="6" :fill="cliente.piel" />
                <circle cx="33" cy="26" r="16" :fill="cliente.piel" />
                <path :d="cliente.pelo" :fill="cliente.colorPelo" />
                <circle cx="27.5" cy="28" r="1.8" fill="#1b1b1b" /><circle cx="38.5" cy="28" r="1.8" fill="#1b1b1b" />
                <path d="M28 34q5 4 10 0" stroke="#1b1b1b" stroke-width="1.8" fill="none" stroke-linecap="round" />
              </svg>
              <div class="globo" aria-live="polite">
                <div class="quien">{{ cliente.nombre }}</div>
                <div class="dice">{{ dice }}</div>
              </div>
            </div>
            <div class="mostrador">
              <div class="productos">
                <button
                  v-for="p in juego.items"
                  :key="p.id"
                  type="button"
                  class="prod"
                  :aria-label="`${marcados.includes(p.id) ? 'Quitar' : 'Agregar'} ${p.nombre}, ${precio(p.precio)}`"
                  @click="toca(p.id)"
                >
                  <img :src="p.img" alt="" draggable="false">
                  <span class="repisa" />
                  <span class="etiqueta">{{ precio(p.precio) }}</span>
                  <span class="nombre">{{ p.nombre }}</span>
                  <span v-if="marcados.includes(p.id)" class="visto" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7.5l3.5 3.5L12 3.5" /></svg>
                  </span>
                </button>
              </div>
              <div class="cuenta">
                <div class="papel">
                  <span v-if="cobrado" class="sello">{{ juego.sello }}</span>
                  <div class="papel-titulo">{{ juego.papel }}</div>
                  <div class="papel-quien">{{ cliente.papel }}</div>
                  <div class="papel-lineas">
                    <p v-if="!lineas.length">{{ juego.vacio }}</p>
                    <div v-for="l in lineas" :key="l.id"><span>{{ l.nombre }}</span><span>{{ precio(l.precio) }}</span></div>
                  </div>
                  <div class="papel-total"><span>Total</span><span>{{ precio(total) }}</span></div>
                </div>
                <button type="button" class="cobrar" :disabled="bloqueado" @click="cobra">{{ botonTexto }}</button>
                <div class="pie">
                  <span>Cliente {{ turno + 1 }} de 3</span>
                  <button type="button" :aria-pressed="suena" @click="suena = !suena">{{ suena ? 'Quitar sonido' : 'Activar sonido' }}</button>
                </div>
              </div>
            </div>
          </template>

          <div v-else class="cierre">
            <h2>Atendiste a 3 clientes en {{ segundos }} segundos</h2>
            <div class="papel">
              <div class="papel-titulo raya">Cierre de caja</div>
              <div v-for="v in ventas" :key="v.quien" class="fila"><span>{{ v.quien }}</span><span>{{ precio(v.total) }}</span></div>
              <div class="papel-total"><span>Vendiste</span><span>{{ precio(vendido) }}</span></div>
            </div>
            <p>{{ juego.final }}</p>
            <div class="cierre-acciones">
              <button type="button" class="pt-boton" @click="$emit('register')">Hacerlo en mi negocio</button>
              <button type="button" @click="modo = esTienda ? 'resto' : 'tienda'">{{ juego.otro }}</button>
              <button type="button" @click="otraVez">Jugar otra vez</button>
              <button type="button" @click="cierra">{{ juego.cerrar }}</button>
            </div>
          </div>
        </div>

        <button v-if="panel" type="button" class="cierra" :aria-label="juego.cerrar" @click="cierra">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" /></svg>
          <span>{{ juego.cerrar }}</span>
        </button>

        <button v-if="!abierta" type="button" class="cortina" aria-label="Levantar la cortina" @click="abre" @pointerdown="agarra" @pointermove="jala" @pointerup="suelta" @pointercancel="suelta">
          <span class="jalador">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 16V3M3.5 8.5L9 3l5.5 5.5" /></svg>
            Levanta la cortina
            <span class="onda" aria-hidden="true" />
            <svg class="mano" width="46" height="50" viewBox="0 0 46 50" aria-hidden="true"><path d="M19 4c-2.3 0-4 1.7-4 4v19l-3.6-3c-2-1.5-4.6-1.1-5.9.7-1.1 1.6-.7 3.5.7 5l9.6 10.7c2 2.2 4.2 3.1 7.4 3.1h6.3c6 0 10-4.1 10-10V22.5c0-2-1.5-3.5-3.4-3.5-1.1 0-2 .4-2.6 1.100-.4-1.900-1.800-3-3.500-3-1.300 0-2.300.5-2.900 1.300-.6-1.500-1.700-2.300-3.200-2.300-.3 0-.6 0-.9.1V8c0-2.300-1.700-4-4-4z" fill="#fff" stroke="#0f2744" stroke-width="2.6" stroke-linejoin="round" /></svg>
          </span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cabecera { overflow: clip; }
.cabecera.tienda { background: radial-gradient(42% 60% at 74% 40%, #fff6d9, rgba(255, 246, 217, 0)), radial-gradient(30% 22% at 16% 12%, #fff, rgba(255, 255, 255, 0)), linear-gradient(180deg, #c9e2ff 0%, #e2effe 34%, #fff2d2 82%, #fff 100%); }
.cabecera.resto { background: radial-gradient(42% 60% at 74% 42%, #fff1d6, rgba(255, 241, 214, 0)), radial-gradient(34% 26% at 14% 10%, #ffe9e6, rgba(255, 233, 230, 0)), linear-gradient(180deg, #f9c6c0 0%, #fddccb 36%, #fff0da 82%, #fff 100%); }
.hero { max-width: 1240px; margin: 0 auto; padding: 0 24px 56px; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 8fr); gap: 32px; align-items: start; color: var(--tinta); }
.dicho { padding-top: 44px; display: flex; flex-direction: column; align-items: flex-start; gap: 20px; }
.lema { margin: 0; font-family: var(--titular); font-weight: 800; font-size: clamp(36px, 3.9vw, 54px); line-height: 1.03; letter-spacing: -0.02em; text-wrap: balance; }
h1 { margin: 0 0 10px; font-family: var(--titular); font-weight: 700; font-size: 22px; line-height: 1.25; text-wrap: balance; }
.texto { margin: 0; font-size: 18px; }
.sellos { list-style: none; margin: 18px 0 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px 16px; font-size: 15px; font-weight: 600; line-height: 1.3; }
.sellos li { display: flex; gap: 8px; align-items: flex-start; }
.sellos svg { flex: none; }
.elige { display: inline-flex; gap: 4px; padding: 6px; border-radius: 999px; background: rgba(255, 255, 255, 0.62); }
.elige button { min-height: 46px; padding: 0 18px; border-radius: 999px; font-weight: 600; white-space: nowrap; color: var(--tinta); }
.elige button[aria-pressed='true'] { background: var(--cta); color: #fff; box-shadow: 0 8px 16px -8px var(--brillo); }
.acciones { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 20px; margin-top: 18px; }
.acciones :deep(a:not(.pt-boton)) { color: var(--tinta); font-weight: 600; text-decoration: underline; text-underline-offset: 3px; padding: 11px 0; }

.escena { --alto: 620px; --sangria: 60px; position: relative; min-width: 0; min-height: var(--alto); scroll-margin-top: 84px; }
.foto { position: absolute; left: 50%; top: 0; height: var(--alto); width: auto; max-width: none; transform: translateX(-50%); }
.foto.oculta { opacity: 0; }
canvas { position: absolute; top: 0; left: calc(var(--sangria) * -1); width: calc(100% + var(--sangria) * 2); height: var(--alto); max-width: none; pointer-events: none; }
.abierta canvas { -webkit-mask-image: linear-gradient(180deg, #000 62%, transparent 97%), linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); mask-image: linear-gradient(180deg, #000 62%, transparent 97%), linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); -webkit-mask-composite: source-in; mask-composite: intersect; }

.cortina { position: absolute; inset: 0 0 auto; width: 100%; height: var(--alto); padding-bottom: 6px; cursor: grab; touch-action: manipulation; display: flex; align-items: flex-end; justify-content: center; }
.jalador { position: relative; display: inline-flex; align-items: center; gap: 10px; background: var(--cta); color: #fff; font-weight: 700; font-size: 18px; padding: 16px 28px; border-radius: 999px; box-shadow: 0 14px 26px -10px var(--brillo); }
.onda { position: absolute; inset: 0; border-radius: 999px; border: 3px solid var(--cta); animation: onda 1.6s ease-out infinite; }
.mano { position: absolute; right: 2px; bottom: -34px; transform-origin: 40% 0; animation: toca 1.6s ease-in-out infinite; filter: drop-shadow(0 5px 6px rgba(15, 39, 68, 0.35)); }
.cierra { position: absolute; z-index: 3; top: 54px; right: -26px; display: flex; align-items: center; gap: 8px; min-height: 46px; padding: 0 17px; font-size: 16px; font-weight: 700; color: var(--cta); background: #fff; border-radius: 999px; box-shadow: 0 12px 24px -10px rgba(40, 25, 10, 0.6); animation: aparece 0.4s ease-out; }

.panel { position: relative; margin: 0 auto; padding: 20px 18px 16px; color: #0f2744; border-radius: 0 0 26px 26px; background: linear-gradient(180deg, #f2f7fc, #e3ecf6); box-shadow: 0 26px 50px -18px rgba(60, 40, 20, 0.45); animation: abre 0.45s cubic-bezier(0.2, 0.8, 0.3, 1); }
.resto .panel { background: linear-gradient(180deg, #fff8f3, #fcebe3); }
.cliente { display: flex; align-items: flex-end; gap: 12px; margin-bottom: 14px; min-height: 84px; animation: saluda 0.35s ease-out; }
.cliente > svg { flex: none; }
.globo { background: #fff; border-radius: 16px 16px 16px 3px; padding: 11px 16px; max-width: 480px; box-shadow: 0 2px 0 rgba(15, 39, 68, 0.14); }
.quien { font-size: 14px; font-weight: 600; color: #4a5d75; }
.dice { font-size: 18px; font-weight: 600; line-height: 1.3; }
.mostrador { display: grid; grid-template-columns: minmax(0, 1fr) 204px; gap: 16px; }
.productos { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px 0; align-content: start; }
.prod { position: relative; min-width: 0; text-align: center; align-self: start; }
.prod img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; mix-blend-mode: multiply; filter: brightness(1.09); transition: transform 0.18s; }
.prod:hover img { transform: translateY(-6px); }
.repisa { display: block; height: 9px; background: #c98d2b; box-shadow: 0 3px 0 #99651a; }
.etiqueta { display: inline-block; position: relative; margin-top: -3px; padding: 5px 7px; border-radius: 3px; background: #ffd25a; font-weight: 700; font-size: 14px; line-height: 1; white-space: nowrap; }
.nombre { display: block; font-size: 14px; font-weight: 500; line-height: 1.2; padding: 5px 2px 10px; }
.visto { position: absolute; top: 4px; right: 4px; width: 26px; height: 26px; border-radius: 50%; background: #14803c; color: #fff; display: grid; place-items: center; }
.resto .productos { gap: 6px 8px; }
.resto .prod img { mix-blend-mode: normal; filter: none; border-radius: 16px; }
.resto .repisa { display: none; }
.resto .etiqueta { margin-top: -13px; background: #b32a2a; color: #fff; }
.cuenta { display: flex; flex-direction: column; gap: 10px; }
.papel { position: relative; background: #fff; padding: 14px; min-height: 176px; border-radius: 14px; display: flex; flex-direction: column; box-shadow: 0 10px 22px -12px rgba(15, 39, 68, 0.35); }
.papel-titulo { font-family: var(--letrero); font-size: 20px; line-height: 1.2; }
.papel-quien { font-size: 14px; color: #4a5d75; padding-bottom: 9px; border-bottom: 2px dashed #b9c5d3; margin-bottom: 9px; }
.papel-lineas { flex: 1; font-size: 15px; line-height: 1.5; }
.papel-lineas p { margin: 0; color: #4a5d75; }
.papel-lineas div, .papel-total, .fila { display: flex; justify-content: space-between; gap: 8px; }
.papel-total { font-weight: 700; font-size: 18px; padding-top: 8px; }
.sello { position: absolute; top: 12px; right: 8px; padding: 3px 8px; border: 3px solid #14803c; border-radius: 6px; color: #14803c; background: #fff; font-family: var(--letrero); font-size: 16px; line-height: 1.2; transform: rotate(-9deg); animation: sello 0.25s ease-out; }
.cobrar { min-height: 52px; border-radius: 999px; background: #ffd25a; font-weight: 700; font-size: 17px; }
.resto .cobrar { background: #b32a2a; color: #fff; }
.cobrar:disabled { background: #c9d4e0; color: #0f2744; cursor: default; }
.pie { display: flex; justify-content: space-between; align-items: center; font-size: 14px; color: #33475f; }
.pie button { min-height: 44px; padding: 0 4px; font-weight: 600; color: #0f2744; text-decoration: underline; }
.cierre { min-height: 440px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; gap: 18px; padding: 10px 22px; }
.cierre h2 { margin: 0; font-family: var(--titular); font-weight: 800; font-size: clamp(30px, 3.4vw, 44px); line-height: 1.05; }
.cierre p { margin: 0; max-width: 36em; }
.cierre .papel { width: min(100%, 380px); min-height: 0; padding: 18px 20px; }
.raya { padding-bottom: 8px; border-bottom: 2px dashed #b9c5d3; margin-bottom: 8px; }
.cierre-acciones { display: flex; flex-wrap: wrap; gap: 4px 20px; align-items: center; }
.cierre-acciones button:not(.pt-boton) { min-height: 44px; font-weight: 600; text-decoration: underline; }

@keyframes abre { from { transform: scale(0.94) translateY(14px); opacity: 0; } }
@keyframes saluda { from { transform: translateY(24px); opacity: 0; } }
@keyframes aparece { from { opacity: 0; } }
@keyframes sello { from { transform: rotate(-9deg) scale(2); opacity: 0; } }
@keyframes toca { 0%, 100% { transform: translate(7px, 9px); } 45%, 60% { transform: scale(0.9); } }
@keyframes onda { 0%, 45% { transform: none; opacity: 0; } 50% { opacity: 0.8; } 100% { transform: scale(1.16, 1.5); opacity: 0; } }

@media (max-width: 1020px) {
  .hero { grid-template-columns: minmax(0, 1fr); gap: 18px; padding-top: 28px; }
  .dicho { display: contents; }
  .elige { justify-self: start; }
  .tras { order: 3; padding-top: 14px; }
}
@media (max-width: 640px) {
  .escena { --alto: 330px; --sangria: 24px; }
  .elige { justify-self: stretch; }
  .elige button { flex: 1; font-size: 15px; padding: 0 8px; }
  .panel { padding: 16px 10px 10px; }
  .mostrador { grid-template-columns: minmax(0, 1fr); }
  .cierra { top: 8px; right: -14px; width: 46px; padding: 0; justify-content: center; }
  .cierra span { display: none; }
}
</style>
