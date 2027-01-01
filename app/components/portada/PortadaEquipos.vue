<script setup>
// Computadora y celular con las pantallas reales. Se cambia de momento desde la lista o tocando la pantalla del
// celular, se agranda un equipo y se puede girar arrastrando.
import { momentosDe } from '~/config/portada.js'
import { sinMovimiento } from '~/composables/usePortada.js'

const { modo, nombreApp, pais } = usePortada()
const momentos = computed(() => momentosDe(modo.value, pais.value))
const actual = ref(0)
const foco = ref('ambos')
const m = computed(() => momentos.value[actual.value])
watch(modo, () => (actual.value = 0))

const VISTAS = [['ambos', 'Los dos'], ['pc', 'Computadora'], ['cel', 'Celular']]
// El punto se da en % de la pantalla; el botón se ubica sobre el marco del celular (5 % de borde, proporción 9:20).
const punto = computed(() => ({ left: `${5 + m.value.x * 0.9}%`, top: `${(5 + m.value.y * 2) / 2.1}%` }))

const equipos = ref(null)
let quieto = false
let mx = 0
let my = 0
let vuelta = 0
let toma = null
let girando = false
function ladea() {
  if (!equipos.value) return
  // Con un equipo elegido se ve de frente y quieto, para poder leer la pantalla; solo gira si lo arrastran.
  const junto = foco.value === 'ambos'
  const x = junto ? 3 - my * 1.2 : 0
  const y = (junto ? -11 + mx * 2.5 : 0) + vuelta
  equipos.value.style.transform = x || y ? `rotateX(${x.toFixed(2)}deg) rotateY(${y.toFixed(2)}deg)` : 'none'
}
function inclina(e) {
  if (e.pointerType !== 'mouse' || quieto || toma != null) return
  mx = (e.clientX / window.innerWidth) * 2 - 1
  my = (e.clientY / window.innerHeight) * 2 - 1
  ladea()
}
function agarra(e) {
  toma = e.clientX
  girando = false
}
function gira(e) {
  if (toma == null) return
  const dx = e.clientX - toma
  if (!girando && Math.abs(dx) < 8) return
  if (!girando) {
    girando = true
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      /* sin captura */
    }
  }
  vuelta = Math.max(-24, Math.min(34, dx / 9))
  ladea()
}
function suelta() {
  toma = null
  vuelta = 0
  ladea()
  setTimeout(() => (girando = false), 60)
}
function enfoca(q) {
  if (!girando) foco.value = foco.value === q ? 'ambos' : q
}
function sigue() {
  if (!girando) actual.value = (actual.value + 1) % momentos.value.length
}
watch(foco, ladea)
onMounted(() => {
  quieto = sinMovimiento()
  // En pantallas chicas los dos juntos no se alcanzan a leer: se empieza por el celular.
  if (window.innerWidth <= 640) foco.value = 'cel'
})
</script>

<template>
  <section id="equipos" class="sala" @pointermove="inclina">
    <div class="pt-ancho">
      <h2 class="pt-h2">Así se ve de verdad, en tu computadora y en tu celular</h2>
      <PortadaMarcas class="elige" />
      <div class="vitrina">
        <div class="lista">
          <button v-for="(x, i) in momentos" :key="x.titulo" type="button" :aria-pressed="i === actual" @click="actual = i">
            <b>{{ x.titulo }}</b><span>{{ x.texto }}</span>
          </button>
        </div>
        <div class="escenario">
          <div class="mesa" aria-hidden="true" />
          <img class="adorno" :src="`/portada/adorno-${modo}.webp`" alt="" loading="lazy">
          <div class="giro" @pointerdown="agarra" @pointermove="gira" @pointerup="suelta" @pointercancel="suelta">
            <div ref="equipos" class="equipos" :class="`ve-${foco}`">
              <div class="sombra" aria-hidden="true" />
              <div class="pc" @click="enfoca('pc')">
                <div class="monitor">
                  <i style="transform: translateZ(-9px); background: #0c131b" /><i style="transform: translateZ(-18px); background: #27313d" /><i style="transform: translateZ(-27px); background: #3a4653" />
                  <div class="marco"><img :key="m.pc.src" v-bind="m.pc" sizes="(max-width: 1020px) 90vw, 830px" :alt="`${nombreApp} en computadora: ${m.titulo}`" draggable="false" loading="lazy"></div>
                </div>
                <div class="cuello" aria-hidden="true" /><div class="base" aria-hidden="true" />
              </div>
              <div class="cel" @click="enfoca('cel')">
                <i style="transform: translateZ(-7px); background: #4b5866" /><i class="fondo" style="transform: translateZ(-14px); background: #2c3743" />
                <div class="marco"><img :key="m.cel.src" v-bind="m.cel" sizes="280px" :alt="`${nombreApp} en celular: ${m.titulo}`" draggable="false" loading="lazy"></div>
                <button type="button" class="toque" :style="punto" :aria-label="m.toque" @click.stop="sigue"><span /></button>
              </div>
            </div>
          </div>
          <div class="vistas">
            <div class="pt-opciones" role="group" aria-label="Qué equipo ver más grande">
              <button v-for="[q, n] in VISTAS" :key="q" type="button" :aria-pressed="foco === q" @click="foco = q">{{ n }}</button>
            </div>
            <p v-if="pais === 'ec'">Pantallas de ejemplo de negocios en Perú. En Ecuador verás dólares y comprobantes del SRI.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sala { position: relative; padding: 88px 24px 0; overflow: clip; background: radial-gradient(46% 52% at 64% 46%, #fff, rgba(255, 255, 255, 0)), linear-gradient(180deg, #fff 0%, #dcebfb 34%, #c3dcf5 100%); }
.resto .sala { background: radial-gradient(46% 52% at 64% 46%, #fffaf3, rgba(255, 250, 243, 0)), linear-gradient(180deg, #fff 0%, #fde3d8 34%, #f8c9b9 100%); }
.pt-h2 { max-width: 17em; }
.elige { margin: 26px 0 30px; }
.vitrina { display: grid; grid-template-columns: minmax(0, 270px) minmax(0, 1fr); gap: 56px; align-items: start; }
.lista { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 4px; }
.lista button { text-align: left; border-radius: 20px; padding: 15px 20px; }
.lista b { display: block; font-family: var(--titular); font-size: 21px; line-height: 1.2; }
.lista span { display: none; font-size: 16px; line-height: 1.45; padding-top: 5px; }
.lista button[aria-pressed='true'] { background: var(--marca); color: #fff; }
.lista button[aria-pressed='true'] span { display: block; }
.escenario { position: relative; min-width: 0; }
.mesa { position: absolute; left: -100vw; right: -100vw; top: 72%; bottom: 0; border-top: 7px solid rgba(255, 255, 255, 0.35); box-shadow: 0 -18px 40px -14px rgba(60, 35, 10, 0.22); background: linear-gradient(180deg, #e9bd85 0%, #d9a468 30%, #c48c50 100%); }
.resto .mesa { background: linear-gradient(180deg, #b9774a 0%, #9c5c36 32%, #7f4527 100%); }
.adorno { position: absolute; right: calc(100% + 92px); bottom: 118px; height: 172px; width: auto; max-width: none; }
.giro { position: relative; perspective: 1900px; touch-action: pan-y; cursor: grab; user-select: none; -webkit-user-select: none; }
.equipos { position: relative; padding: 0 13% 5% 0; transform-style: preserve-3d; transform: rotateX(3deg) rotateY(-11deg); transition: transform 1s cubic-bezier(0.2, 0.7, 0.2, 1); }
.sombra { position: absolute; left: 12%; right: 0; bottom: -4%; height: 64px; border-radius: 50%; background: radial-gradient(closest-side, rgba(70, 35, 10, 0.5), rgba(70, 35, 10, 0)); transform: translateZ(-60px); }
.pc, .cel, .monitor { transform-style: preserve-3d; }
.pc, .cel { transition: transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1), width 0.8s cubic-bezier(0.2, 0.8, 0.2, 1); }
.pc { position: relative; }
.monitor { position: relative; }
.monitor i, .cel i { position: absolute; inset: 0; border-radius: 18px; }
.marco { position: relative; background: #17202b; }
.monitor .marco { padding: 1.4%; border-radius: 18px; }
.marco img { display: block; width: 100%; object-fit: cover; object-position: top; animation: aparece 0.4s ease-out; }
.monitor .marco img { aspect-ratio: 16 / 9; border-radius: 9px; }
.cuello { width: 24%; height: 26px; margin: 0 auto; background: linear-gradient(90deg, #2b3745, #465462, #2b3745); }
.base { width: 40%; height: 10px; margin: 0 auto; background: #17202b; border-radius: 8px 8px 2px 2px; }
.cel { position: absolute; right: 0; bottom: 0; width: 26%; min-width: 104px; transform: translateZ(60px) rotateY(7deg); }
.cel i, .cel .marco { border-radius: clamp(14px, 2.2vw, 28px); }
.cel .fondo { box-shadow: 0 30px 44px -10px rgba(60, 30, 10, 0.6); }
.cel .marco { padding: 5%; }
.cel .marco img { aspect-ratio: 9 / 20; border-radius: clamp(10px, 1.7vw, 22px); }
.ve-pc > .pc { transform: translateX(6%); }
.ve-pc > .cel { transform: translateZ(-70px) translate(26%, 0) scale(0.8); }
.ve-cel > .pc { transform: translateZ(-130px); }
/* De frente y sin escalar: es lo que mantiene nítida la pantalla. */
.ve-cel > .cel { width: 310px; transform: translateX(-45%); }
.ve-cel > .cel :is(i, .marco) { border-radius: 32px; }
.ve-cel > .cel .marco img { border-radius: 20px; }
.toque { position: absolute; width: 56px; height: 56px; margin: -28px 0 0 -28px; transform: translateZ(8px); }
.toque span, .toque span::after { position: absolute; inset: 17px; border-radius: 50%; }
.toque span { background: #fff; border: 5px solid #1f6fd6; box-shadow: 0 3px 10px rgba(10, 20, 40, 0.5); }
.toque span::after { content: ''; inset: -5px; border: 4px solid #1f6fd6; animation: onda 1.6s ease-out infinite; }
.vistas { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 54px 0 44px; }
.vistas p { margin: 0; text-align: center; font-weight: 500; color: #2a1606; background: rgba(255, 255, 255, 0.82); padding: 8px 18px; border-radius: 18px; }
.vistas button { white-space: nowrap; }
@keyframes aparece { from { opacity: 0; } }
@keyframes onda { 0% { transform: scale(1); opacity: 0.9; } 75%, 100% { transform: scale(2.3); opacity: 0; } }
@media (max-width: 1020px) {
  .adorno { display: none; }
  .vitrina { grid-template-columns: minmax(0, 1fr); gap: 20px; }
  .escenario { display: flex; flex-direction: column; }
  .vistas { order: -1; padding: 0 0 34px; }
  .giro { margin-bottom: 60px; }
  .equipos { display: flex; flex-direction: column; justify-content: flex-end; }
  .ve-cel { min-height: 680px; }
}
@media (max-width: 640px) { .sala { padding: 64px 18px 0; } .ve-cel > .cel { width: min(320px, 84vw); right: 50%; transform: translateX(50%); } .ve-cel > .pc { opacity: 0; } .ve-cel { min-height: 690px; } }
</style>
