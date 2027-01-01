<script setup>
// Selector de aplicación con los logos: Bendey o Bendey Resto.
const { modo, esTienda } = usePortada()
</script>

<template>
  <div class="marcas" role="group" aria-label="Qué aplicación quieres ver">
    <button type="button" :aria-pressed="esTienda" @click="modo = 'tienda'">
      <img src="/portada/logoerp.png" alt="Bendey, para tiendas" loading="lazy">
    </button>
    <button type="button" :aria-pressed="!esTienda" @click="modo = 'resto'">
      <img src="/portada/logoresto.png" alt="Bendey" loading="lazy">Resto
    </button>
  </div>
</template>

<style scoped>
.marcas { display: flex; flex-wrap: wrap; gap: 10px; }
button { display: flex; align-items: center; gap: 10px; min-height: 60px; padding: 0 24px; border-radius: 999px; background: #fff; border: 3px solid #e3eaf2; font-family: var(--titular); font-weight: 700; font-size: 20px; color: #b32a2a; }
button[aria-pressed='true'] { border-color: var(--cta); }
img { height: 28px; width: auto; }
@media (max-width: 640px) { button { padding: 0 14px; } }
</style>
