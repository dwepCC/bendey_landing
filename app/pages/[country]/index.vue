<script setup>
import { brand, homeNavigation } from '~/config/brand.js'

// Estado del modal de registro (compartido, sin encadenar emits por el layout).
const { openRegister } = useRegister()
const { cc, copy } = useCountry()

useSeo({ title: copy.value.seo.homeTitle, description: copy.value.seo.homeDescription })
useSoftwareApplicationSchema({ name: 'Bendey Cloud', description: copy.value.seo.homeSchema })

// El h1 lleva lo que la gente busca; la frase de la cortina es la que se ve más grande.
const titulo = computed(() => `Facturación Electrónica ${cc.value.authority} y POS para tu negocio en ${cc.value.name}`)
const sellos = computed(() => [
  copy.value.heroBadge,
  'Facturación electrónica',
  'Inventario en tiempo real',
  'Reportes y estadísticas',
  'PC, web y celular',
  'Apps para Windows y Android',
])
</script>

<template>
  <div id="inicio" class="relative overflow-hidden">
    <Navbar :brand="brand" :navigation="homeNavigation" @register="openRegister" />

    <main class="pt-16 sm:pt-20">
      <PortadaMarco>
        <PortadaEscena :titulo="titulo" :sellos="sellos" @register="openRegister" />
        <PortadaEquipos />
        <PortadaFunciones />
        <PortadaPasos />
        <PortadaVideos />
        <PortadaDescargas @register="openRegister" />
        <PortadaClientes />
        <PortadaPlanes @select-plan="openRegister" />
        <PortadaCierre @register="openRegister" />
      </PortadaMarco>
    </main>

    <Footer :brand="brand" />
  </div>
</template>
