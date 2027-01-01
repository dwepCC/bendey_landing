<script setup>
// Aplicaciones para instalar. Los enlaces, las versiones y los tamaños vienen del servidor.
import { useApplications } from '~/composables/useApplications.js'
import { buildDownloadRows } from '~/composables/applicationDownloads.js'
import { capturaCel } from '~/config/portada.js'

defineEmits(['register'])
const { lp } = useCountry()
const { applications, resolvePublicUrl, formatFileSize } = useApplications()

const FICHAS = [
  { code: 'bendey-erp', clase: 'erp', nombre: 'Bendey', logo: '/portada/logoerp.png', qr: '/portada/qrerp.png', cel: capturaCel('ec1'), alt: 'Bendey en el celular: escaneando un producto para venderlo', titulo: 'Para tiendas, bodegas y comercios', texto: 'Vende con el escáner de tu celular, controla el stock y emite tus comprobantes electrónicos.' },
  { code: 'bendey-resto', clase: 'res', nombre: 'Bendey Resto', logo: '/portada/logoresto.png', qr: '/portada/qrresto.png', cel: capturaCel('rc2'), alt: 'Bendey Resto en el celular: tomando el pedido de la mesa 4', titulo: 'Para restaurantes, pollerías y cafés', texto: 'El mozo toma el pedido en su celular, cocina lo ve al instante y caja cobra.' },
]
const apps = computed(() =>
  FICHAS.map((f) => {
    const app = applications.value.find((a) => a.code === f.code)
    return {
      ...f,
      descripcion: app?.description?.replaceAll('Bendey ERP', 'Bendey') || '',
      filas: app ? buildDownloadRows(app, resolvePublicUrl, formatFileSize) : [],
      enPlay: Boolean(app?.android_store_url),
    }
  }),
)
const detalle = (d) => [d.version && `versión ${d.version}`, d.size].filter(Boolean).join(', ')
</script>

<template>
  <section id="descargas" class="pt-seccion descargas">
    <div class="pt-ancho">
      <h2 class="pt-h2">Instálalo hoy en lo que ya tienes</h2>
      <p class="pt-bajada">
        Un celular Android o una computadora con Windows. Lo que vendes en uno lo ves en el otro. Descarga directa o
        desde la tienda oficial, con enlaces siempre actualizados. Y si prefieres, entra por la web sin instalar nada.
      </p>
      <div class="apps">
        <article v-for="a in apps" :key="a.code" :class="a.clase">
          <div class="datos">
            <div class="logo"><img :src="a.logo" alt="Bendey" loading="lazy"><template v-if="a.clase === 'res'">Resto</template></div>
            <h3>{{ a.titulo }}</h3>
            <p>{{ a.texto }}</p>
            <template v-for="f in a.filas" :key="f.key">
              <a v-if="f.store" :href="f.store.href" target="_blank" rel="noopener noreferrer" class="bajar lleno">
                <svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true"><path d="M1 1l18 10L1 21z" fill="currentColor" /></svg>{{ f.store.label }} para {{ f.meta.label }}
              </a>
              <a v-if="f.direct" :href="f.direct.href" target="_blank" rel="noopener noreferrer" class="bajar">
                <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M0 0h9.300v9.300H0zM10.700 0H20v9.300h-9.300zM0 10.700h9.300V20H0zM10.700 10.700H20V20h-9.300z" fill="currentColor" /></svg>
                <span>{{ f.meta.directLabel }}<small v-if="detalle(f.direct)">{{ detalle(f.direct) }}</small></span>
              </a>
            </template>
            <NuxtLink v-if="!a.filas.length" :to="lp('/apps')" class="bajar lleno">Ir a descargas</NuxtLink>
            <div v-if="a.enPlay" class="qr">
              <img :src="a.qr" :alt="`Código QR para instalar ${a.nombre} desde Google Play`" width="96" height="96" loading="lazy">
              <span>Apunta con tu cámara y se abre en Google Play</span>
            </div>
          </div>
          <div class="movil"><img v-bind="a.cel" sizes="250px" :alt="a.alt" loading="lazy"></div>
          <details v-if="a.descripcion"><summary>Conocer más de {{ a.nombre }}</summary><p>{{ a.descripcion }}</p></details>
        </article>
      </div>
      <p class="enlaces">
        <NuxtLink :to="lp('/apps')" class="pt-enlace">Ver todas las apps</NuxtLink>
        <button type="button" class="pt-enlace" @click="$emit('register')">Crear cuenta gratis</button>
      </p>
    </div>
  </section>
</template>

<style scoped>
.descargas { background: linear-gradient(180deg, #fff, #e9f2fb 22%, #f3f0fb 70%, #fff); }
.apps { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 480px), 1fr)); gap: 24px; margin-top: 34px; }
article { display: grid; grid-template-rows: 1fr auto; grid-template-columns: minmax(0, 1fr) 210px; column-gap: 28px; color: #fff; border-radius: 36px; padding: 38px 38px 0; overflow: hidden; }
.erp { background: radial-gradient(80% 70% at 90% 10%, #3f7fc8, rgba(63, 127, 200, 0)), linear-gradient(160deg, #24558d, #0f2744); --borde: #7f96b1; --suave: #d5dfeb; }
.res { background: radial-gradient(80% 70% at 90% 10%, #e8735c, rgba(232, 115, 92, 0)), linear-gradient(160deg, #b43c3a, #64181c); --borde: #d69a9b; --suave: #f7dcdc; }
.datos { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; padding-bottom: 30px; }
.logo { display: flex; align-items: center; gap: 8px; background: #fff; border-radius: 10px; padding: 11px 14px; font-family: var(--titular); font-weight: 700; font-size: 19px; line-height: 26px; color: #b32a2a; }
.logo img { height: 26px; width: auto; }
article h3 { margin: 0; font-family: var(--titular); font-weight: 700; font-size: 28px; line-height: 1.12; }
article p { margin: 0; color: var(--suave); }
.bajar { display: flex; align-items: center; gap: 12px; width: 100%; min-height: 56px; padding: 7px 20px; border: 2px solid var(--borde); border-radius: 999px; font-weight: 700; line-height: 1.2; }
.bajar.lleno { background: #f5b800; border-color: #f5b800; color: #0f2744; }
.bajar svg { flex: none; }
.bajar small { display: block; font-size: 14px; font-weight: 500; }
.qr { display: flex; align-items: center; gap: 14px; margin-top: 6px; }
.qr img { border-radius: 8px; }
.qr span { max-width: 11em; line-height: 1.35; }
.movil { align-self: end; width: 100%; max-width: 260px; margin: 0 auto; padding: 7px 7px 0; border-radius: 28px 28px 0 0; background: #0a0f16; transform: perspective(900px) rotateY(-16deg) rotateX(4deg) rotateZ(2deg); transform-origin: bottom; box-shadow: -10px 8px 0 -2px rgba(0, 0, 0, 0.38), -34px 20px 50px rgba(0, 0, 0, 0.35); }
.movil img { display: block; width: 100%; aspect-ratio: 9 / 17; object-fit: cover; object-position: top; border-radius: 22px 22px 0 0; }
details { grid-column: 1 / -1; position: relative; margin: 0 -38px; padding: 16px 38px 18px; background: rgba(0, 0, 0, 0.28); }
summary { cursor: pointer; font-weight: 600; min-height: 28px; }
details p { padding-top: 10px; white-space: pre-line; }
.enlaces { display: flex; flex-wrap: wrap; gap: 10px 28px; margin: 30px 0 0; }
@media (max-width: 640px) {
  article { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; padding: 28px 22px 0; }
  details { margin: 0 -22px; padding: 16px 22px 18px; }
  .qr { display: none; }
  .movil img { aspect-ratio: 9 / 11; }
}
</style>
