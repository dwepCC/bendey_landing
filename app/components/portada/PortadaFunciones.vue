<script setup>
// Todas las funciones. En computadora: lista a la izquierda y la ficha elegida a la derecha; en celular, acordeón.
// Las fichas cerradas también van en el HTML.
import { funcionesDe } from '~/config/portada.js'
import { brand } from '~/config/brand.js'

const { country, copy } = useCountry()
const funciones = computed(() => funcionesDe(country.value ? copy.value : null))
const abierta = ref(0)
</script>

<template>
  <section id="modulos" class="pt-seccion funciones">
    <div class="pt-ancho">
      <h2 class="pt-h2">Todo lo que necesita tu negocio</h2>
      <p class="pt-bajada">
        <b>Con Bendey vende más. Controla todo.</b> {{ brand.tagline }}. Escala con Bendey Resto, caja, reportes y apps
        nativas para Windows y Android. Módulos reales, operativos y conectados entre sí: empieza con lo esencial y activa más
        según crezca tu operación.
      </p>
      <div class="tablero">
        <div v-for="(f, i) in funciones" :key="f.nombre" class="funcion">
          <h3>
            <button :id="`fn-${i}`" type="button" :aria-expanded="abierta === i" :aria-controls="`ficha-${i}`" @click="abierta = i">
              <AppIcon :name="f.icono" class="icono" />{{ f.nombre }}
            </button>
          </h3>
          <div v-show="abierta === i" :id="`ficha-${i}`" class="ficha" role="region" :aria-labelledby="`fn-${i}`">
            <AppIcon :name="f.icono" class="grande" />
            <p class="texto">{{ f.texto }}</p>
            <ul v-if="f.detalles.length">
              <li v-for="d in f.detalles" :key="d">{{ d }}</li>
            </ul>
            <div v-if="f.mas?.length" class="mas">
              <p v-for="x in f.mas" :key="x.titulo"><b>{{ x.titulo }}.</b> {{ x.texto }}</p>
            </div>
          </div>
        </div>
      </div>

      <div id="caracteristicas" class="porque">
        <h2>¿Por qué Bendey Cloud?</h2>
        <div>
          <p>No es solo facturación electrónica. Es la plataforma completa para operar, controlar y crecer.</p>
          <p>
            <b>Todo en un solo sistema.</b> Activa solo las herramientas que necesitas. Inventario, compras, caja,
            restaurante y más se conectan sin duplicar datos.
          </p>
          <p>
            Diseñado para la realidad del {{ country ? `negocio ${copy.adjective}` : 'negocio' }}, desde la bodega hasta la cadena de restaurantes.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.funciones { background: linear-gradient(180deg, #fff, #f1f7fd 30%, #fff); }
.tablero { position: relative; margin-top: 40px; display: grid; grid-template-columns: 360px minmax(0, 1fr); column-gap: 44px; align-content: start; min-height: 600px; }
.funcion { grid-column: 1; }
h3 { margin: 0; }
h3 button { display: flex; align-items: center; gap: 14px; width: 100%; min-height: 56px; padding: 0 18px; text-align: left; border-radius: 18px; font-family: var(--titular); font-weight: 700; font-size: 20px; line-height: 1.2; }
h3 button:hover { background: #e6eff9; }
h3 button[aria-expanded='true'] { background: var(--marca); color: #fff; }
.icono { width: 26px; height: 26px; flex: none; }
.ficha { position: absolute; top: 0; bottom: 0; left: 404px; right: 0; display: flex; flex-direction: column; justify-content: center; gap: 24px; padding: 40px 44px; border-radius: 36px; color: #fff; overflow: hidden; background: radial-gradient(70% 60% at 92% 6%, rgba(255, 210, 90, 0.34), rgba(255, 210, 90, 0)), var(--marca); animation: entra 0.35s ease-out; }
.grande { position: absolute; right: -34px; bottom: -44px; width: 300px; height: 300px; opacity: 0.12; }
.texto { margin: 0; font-size: 24px; line-height: 1.4; font-weight: 500; text-wrap: pretty; }
ul { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; }
li { padding: 9px 16px; border-radius: 999px; background: #ffd25a; color: #0f2744; font-weight: 600; font-size: 16px; line-height: 1.3; }
.mas { display: grid; gap: 12px; padding-top: 22px; border-top: 2px dashed rgba(255, 255, 255, 0.35); max-width: 44em; }
.mas p { margin: 0; }
.porque { display: grid; grid-template-columns: 360px minmax(0, 1fr); gap: 20px 44px; margin-top: 72px; scroll-margin-top: 110px; }
.porque h2 { margin: 0; font-family: var(--titular); font-weight: 800; font-size: 34px; line-height: 1.1; }
.porque div { display: grid; gap: 14px; font-size: 19px; max-width: 42em; }
.porque p { margin: 0; }
@keyframes entra { from { opacity: 0; transform: translateX(14px); } }
@media (max-width: 1020px) {
  .tablero { grid-template-columns: minmax(0, 1fr); min-height: 0; gap: 4px; }
  .ficha { position: relative; left: auto; margin: 6px 0 14px; padding: 26px 22px; border-radius: 26px; gap: 18px; }
  .texto { font-size: 19px; }
  .porque { grid-template-columns: minmax(0, 1fr); margin-top: 48px; }
}
</style>
