<script setup>
// Envuelve las portadas: tipografías, colores y el color de la aplicación elegida.
import '~/assets/css/portada.css'

const { modo } = usePortada()
</script>

<template>
  <div class="portada" :class="modo"><slot /></div>
</template>
