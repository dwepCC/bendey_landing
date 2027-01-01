<script setup>
// Negocios que usan Bendey (config/portada.js, solo con permiso escrito). Mientras no haya ninguno, la sección
// invita a aparecer: nunca se muestran negocios ni reseñas de ejemplo como si fueran reales.
import { CLIENTES } from '~/config/portada.js'

const { whatsappUrl } = useContact()
const enlace = computed(() => `${whatsappUrl.value.split('?')[0]}?text=${encodeURIComponent('Hola, quiero que mi negocio aparezca en la página de Bendey')}`)
const resenas = CLIENTES.filter((c) => c.resena)
const INVITA = [
  ['Tu logo', 'Lo ven todos los que visitan esta página.'],
  ['Tu reseña', 'Cuentas con tus palabras cómo te va con Bendey.'],
  ['Tu permiso', 'Publicamos solo lo que tú apruebes.'],
]
</script>

<template>
  <section id="clientes" class="pt-seccion clientes">
    <div class="pt-ancho">
      <h2 class="pt-h2">Negocios que trabajan con Bendey</h2>
      <template v-if="CLIENTES.length">
        <ul class="logos">
          <li v-for="c in CLIENTES" :key="c.nombre"><img :src="c.logo" :alt="c.nombre" loading="lazy"></li>
        </ul>
        <div v-if="resenas.length" class="resenas">
          <figure v-for="c in resenas" :key="c.nombre">
            <blockquote>{{ c.resena }}</blockquote>
            <figcaption><b>{{ c.autor }}</b><br>{{ c.nombre }}, {{ c.ciudad }}</figcaption>
          </figure>
        </div>
      </template>
      <template v-else>
        <p class="pt-bajada">Estamos pidiendo permiso a nuestros clientes para mostrarlos aquí. Tu negocio puede ser uno de los primeros.</p>
        <ul class="logos" aria-hidden="true">
          <li v-for="n in 6" :key="n" class="libre">Tu logo aquí</li>
        </ul>
        <div class="resenas">
          <figure v-for="[titulo, texto] in INVITA" :key="titulo"><h3>{{ titulo }}</h3><p>{{ texto }}</p></figure>
        </div>
      </template>
      <p>¿Ya usas Bendey? <a :href="enlace" target="_blank" rel="noopener noreferrer" class="pt-enlace">Quiero que mi negocio aparezca aquí</a></p>
    </div>
  </section>
</template>

<style scoped>
.clientes { background: #fff; }
.logos { list-style: none; margin: 32px 0 40px; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px; }
.logos li { height: 104px; display: grid; place-items: center; padding: 14px; border-radius: 24px; background: linear-gradient(160deg, #f4f8fc, #e8eff7); }
.logos .libre { border: 2px dashed #9db4cd; background: none; color: #4a5d75; font-weight: 500; font-size: 16px; }
.logos img { max-width: 100%; max-height: 76px; object-fit: contain; }
.resenas { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 290px), 1fr)); gap: 24px; align-items: start; margin-bottom: 36px; }
figure { margin: 0; padding: 26px; border-radius: 28px; background: linear-gradient(160deg, #f6f9fd, #eaf1f9); }
figure h3 { margin: 0 0 4px; font-family: var(--titular); font-weight: 700; font-size: 23px; line-height: 1.2; }
p { margin: 0; }
.pt-bajada { margin-top: 14px; }
blockquote { margin: 0; font-size: 20px; line-height: 1.4; font-weight: 500; }
figcaption { padding-top: 18px; line-height: 1.4; }
@media (max-width: 640px) { .logos { grid-template-columns: 1fr 1fr; } }
</style>
