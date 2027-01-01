<script setup>
// Negocios reales que usan Bendey y dieron permiso para aparecer (config/portada.js).
import { CLIENTES } from '~/config/portada.js'

const { whatsappUrl } = useContact()
const enlace = computed(() => `${whatsappUrl.value.split('?')[0]}?text=${encodeURIComponent('Hola, quiero que mi negocio aparezca en la página de Bendey')}`)
const resenas = CLIENTES.filter((c) => c.resena)
</script>

<template>
  <section id="clientes" class="pt-seccion clientes">
    <div class="pt-ancho">
      <h2 class="pt-h2">Negocios que trabajan con Bendey</h2>
      <ul class="logos">
        <li v-for="c in CLIENTES" :key="c.nombre">
          <span class="logo" :style="{ background: c.fondo }"><img :src="c.logo" :alt="c.logo.endsWith('.svg') ? '' : `Logo de ${c.nombre}`" loading="lazy"></span>
          <b>{{ c.nombre }}</b>
          <small>{{ c.rubro }}</small>
        </li>
      </ul>
      <div v-if="resenas.length" class="resenas">
        <figure v-for="c in resenas" :key="c.nombre">
          <blockquote>{{ c.resena }}</blockquote>
          <figcaption><b>{{ c.autor }}</b><br>{{ c.nombre }}, {{ c.ciudad }}</figcaption>
        </figure>
      </div>
      <p>¿Ya usas Bendey? <a :href="enlace" target="_blank" rel="noopener noreferrer" class="pt-enlace">Quiero que mi negocio aparezca aquí</a></p>
    </div>
  </section>
</template>

<style scoped>
.clientes { background: #fff; }
.logos { list-style: none; margin: 36px 0 40px; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 36px 24px; }
.logos li { display: flex; flex-direction: column; }
.logo { height: 210px; display: grid; place-items: center; margin-bottom: 14px; padding: 16px; border-radius: 28px; box-shadow: inset 0 0 0 1px #dbe5f0; }
.logo img { width: 100%; height: 178px; object-fit: contain; }
.logos b { font-family: var(--titular); font-weight: 700; font-size: 22px; line-height: 1.2; }
.logos small { font-size: 16px; color: #4a5d75; }
.resenas { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 24px; align-items: start; margin-bottom: 36px; }
figure { margin: 0; padding: 26px; border-radius: 28px; background: linear-gradient(160deg, #f6f9fd, #eaf1f9); }
.clientes p { margin: 0; }
blockquote { margin: 0; font-size: 20px; line-height: 1.4; font-weight: 500; }
figcaption { padding-top: 18px; line-height: 1.4; }
@media (max-width: 640px) { .logos { grid-template-columns: 1fr 1fr; gap: 26px 14px; } .logo { height: 150px; padding: 12px; } .logo img { height: 126px; } .logos b { font-size: 19px; } }
</style>
