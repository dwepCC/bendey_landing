<script setup>
// Tutoriales de YouTube. Al inicio solo se pide la miniatura; el reproductor carga al darle play.
import { cursosDe, CANAL_YOUTUBE } from '~/config/videos.js'
import { tutorialRoutesFor } from '~/config/seoRoutes.js'
import { trackEvent } from '~/config/analytics.js'

const { modo, pais, nombreApp } = usePortada()
const { country, lp } = useCountry()
const cursos = computed(() => cursosDe(modo.value, pais.value))
const todos = computed(() => cursos.value.flatMap((c) => c.videos))
const guias = computed(() => (country.value ? tutorialRoutesFor(country.value) : []))
const elegido = ref(null)
const suena = ref(false)
const pantalla = ref(null)
const video = computed(() => todos.value.find((v) => v.id === elegido.value) || todos.value[0])
watch(modo, () => {
  elegido.value = null
  suena.value = false
})

function pon(id) {
  elegido.value = id
  suena.value = true
  trackEvent('PortadaVideo', { video: video.value.titulo })
  // En el celular la lista queda debajo: se vuelve a mostrar la pantalla.
  const caja = pantalla.value.getBoundingClientRect()
  if (caja.top < 60 || caja.top > window.innerHeight * 0.6) pantalla.value.scrollIntoView({ behavior: 'smooth', block: 'center' })
}
</script>

<template>
  <section id="videos" class="pt-seccion videos">
    <div class="pt-ancho">
      <h2 class="pt-h2">Apréndelo en videos de un minuto</h2>
      <p class="pt-bajada">{{ todos.length }} tutoriales de {{ nombreApp }}, paso a paso y sin palabras raras. Míralos antes de empezar o cuando tengas una duda.</p>
      <PortadaMarcas class="elige" />
      <div class="sala">
        <div class="tele">
          <div ref="pantalla" class="pantalla">
            <iframe
              v-if="suena"
              :key="video.id"
              :src="`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`"
              :title="video.titulo"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            />
            <button v-else type="button" :aria-label="`Ver el video: ${video.titulo}`" @click="pon(video.id)">
              <img :src="`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`" alt="" loading="lazy">
              <span aria-hidden="true"><svg width="34" height="38" viewBox="0 0 20 22"><path d="M1 1l18 10L1 21z" fill="currentColor" /></svg></span>
            </button>
          </div>
          <div class="pie">
            <h3>{{ video.titulo }}</h3>
            <p>{{ video.texto }}</p>
          </div>
        </div>
        <div class="lista" tabindex="0" role="group" aria-label="Lista de tutoriales">
          <div v-for="c in cursos" :key="c.grupo">
            <h3>{{ c.grupo }}</h3>
            <button v-for="v in c.videos" :key="v.id" type="button" :aria-pressed="v.id === video.id" @click="pon(v.id)">
              <svg width="12" height="14" viewBox="0 0 20 22" aria-hidden="true"><path d="M1 1l18 10L1 21z" fill="currentColor" /></svg>
              <span>{{ v.titulo }}</span><time>{{ v.duracion }}</time>
            </button>
          </div>
        </div>
      </div>
      <p class="enlaces">
        <a :href="CANAL_YOUTUBE" target="_blank" rel="noopener noreferrer" class="pt-enlace">Ver el canal en YouTube</a>
        <NuxtLink v-for="g in guias" :key="g.to" :to="lp(g.to)" class="pt-enlace">{{ g.label }}</NuxtLink>
      </p>
    </div>
  </section>
</template>

<style scoped>
.videos { background: radial-gradient(50% 50% at 12% 20%, #fff, rgba(255, 255, 255, 0)), linear-gradient(180deg, #fff, #e4eefb 26%, #d4e5f8 74%, #fff); }
.resto .videos { background: radial-gradient(50% 50% at 12% 20%, #fff, rgba(255, 255, 255, 0)), linear-gradient(180deg, #fff, #fdeae1 26%, #fbdccf 74%, #fff); }
.elige { margin: 26px 0 30px; }
.sala { display: grid; grid-template-columns: minmax(0, 1fr) 390px; gap: 32px; align-items: stretch; }
.tele { background: linear-gradient(170deg, #2a3645, #121b26); border-radius: 34px; padding: 16px; color: #fff; box-shadow: 0 34px 60px -28px rgba(15, 39, 68, 0.75); }
.pantalla { position: relative; aspect-ratio: 16 / 9; border-radius: 22px; overflow: hidden; background: #000; }
.pantalla iframe, .pantalla button, .pantalla img { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; object-fit: cover; }
.pantalla button span { position: absolute; left: 50%; top: 50%; width: 92px; height: 92px; margin: -46px 0 0 -46px; padding-left: 8px; display: grid; place-items: center; border-radius: 50%; background: #ffd25a; color: #0f2744; box-shadow: 0 16px 34px -8px rgba(0, 0, 0, 0.7); transition: transform 0.2s; }
.pantalla button:hover span { transform: scale(1.08); }
.pie { padding: 20px 14px 10px; }
.pie h3 { margin: 0; font-family: var(--titular); font-weight: 700; font-size: 25px; line-height: 1.15; }
.pie p { margin: 6px 0 0; color: #cfdae6; }
.lista { position: relative; max-height: 590px; overflow-y: auto; padding-right: 8px; scrollbar-width: thin; }
.lista h3 { position: sticky; top: 0; margin: 0; padding: 12px 14px 8px; font-family: var(--titular); font-weight: 700; font-size: 19px; line-height: 1.2; background: #d9e8f9; border-radius: 12px; }
.resto .lista h3 { background: #fbded2; }
.lista div + div { margin-top: 14px; }
.lista button { display: grid; grid-template-columns: 12px minmax(0, 1fr) auto; gap: 12px; align-items: center; width: 100%; min-height: 48px; padding: 8px 14px; text-align: left; line-height: 1.3; font-size: 16px; border-radius: 14px; }
.lista button:hover { background: rgba(255, 255, 255, 0.7); }
.lista button[aria-pressed='true'] { background: var(--marca); color: #fff; font-weight: 600; }
time { font-variant-numeric: tabular-nums; font-size: 15px; }
.enlaces { display: flex; flex-wrap: wrap; gap: 10px 28px; margin: 30px 0 0; }
@media (max-width: 1020px) {
  .sala { grid-template-columns: minmax(0, 1fr); }
  .lista { max-height: 380px; }
}
@media (max-width: 640px) {
  .tele { padding: 10px; border-radius: 26px; }
  .pantalla { border-radius: 18px; }
  .pantalla button span { width: 70px; height: 70px; margin: -35px 0 0 -35px; }
}
</style>
