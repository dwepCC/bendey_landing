<script setup>
defineEmits(['register'])
const { whatsappUrl, phoneDisplay } = useContact()
const { lp } = useCountry()
</script>

<template>
  <section class="cierre">
    <div class="pt-ancho">
      <p class="eslogan">Tu negocio, en orden.</p>
      <h2>Listo para modernizar la facturación de tu negocio</h2>
      <p>Regístrate ahora y accede a tu panel en minutos. Sin contratos rígidos, implementación guiada y soporte cercano.</p>
      <div>
        <button type="button" class="pt-boton" @click="$emit('register')">Registrar mi empresa gratis</button>
        <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer">¿Tienes dudas? Escríbenos por WhatsApp al {{ phoneDisplay }}</a>
        <NuxtLink :to="lp('/apps')">O descarga nuestras apps y prueba primero</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Termina en el azul del pie de página (bendey-navy) para que se lean como uno solo. */
.cierre { position: relative; margin-top: -44px; padding: 84px 24px 64px; border-radius: 44px 44px 0 0; color: #fff; background: radial-gradient(70% 90% at 80% 0, #2c5f9c, rgba(44, 95, 156, 0)), linear-gradient(180deg, #1b4474, #0f2744); }
.eslogan { margin: 0 0 30px; font-family: var(--letrero); font-size: clamp(46px, 8.5vw, 116px); line-height: 0.98; color: #ffd25a; }
h2 { margin: 0 0 8px; font-family: var(--titular); font-weight: 700; font-size: 30px; line-height: 1.15; }
p { margin: 0; font-size: 19px; max-width: 42em; }
.pt-ancho > div { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 30px; margin-top: 30px; }
.pt-boton { background: #ffd25a; color: #0f2744; }
a { font-weight: 600; text-decoration: underline; text-underline-offset: 3px; padding: 8px 0; }
.sin-solape { margin-top: 0; }
@media (max-width: 640px) { .cierre { padding: 64px 18px 48px; } }
</style>
