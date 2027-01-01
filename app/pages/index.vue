<script setup>
// Portada general de bendey.cloud: para cualquier negocio y cualquier país. Cada país con facturación
// electrónica tiene su sitio (/pe/, /ec/) con sus precios y su registro; fuera de ellos Bendey sirve
// como control interno (ventas, inventario, caja) sin facturación electrónica.
import { brand } from '~/config/brand.js'

const { openRegister } = useRegister()

const navigation = [
  { label: 'Inicio', to: '/' },
  { label: 'Funciones', section: 'modulos' },
  { label: 'Países', section: 'paises' },
  { label: 'Videos', section: 'videos' },
  { label: 'Apps', to: '/apps' },
]

useSeo({
  title: 'Bendey Cloud | Ventas, inventario y facturación electrónica para tu negocio',
  description:
    'Bendey Cloud: punto de venta, inventario, compras, caja y restaurantes en la nube. Facturación electrónica en Perú (SUNAT) y Ecuador (SRI). En otros países, úsalo para el control interno de tu negocio.',
})
useSoftwareApplicationSchema({
  name: 'Bendey Cloud',
  description:
    'Plataforma en la nube de punto de venta, inventario, compras, caja y restaurantes, con facturación electrónica en Perú y Ecuador.',
})

const sellos = [
  'Facturación electrónica en Perú y Ecuador',
  'Inventario en tiempo real',
  'Reportes y estadísticas',
  'PC, web y celular',
]
</script>

<template>
  <div id="inicio" class="relative overflow-hidden">
    <Navbar :brand="brand" :navigation="navigation" @register="openRegister" />
    <ClientOnly>
      <CountrySuggestion />
    </ClientOnly>

    <main class="pt-16 sm:pt-20">
      <PortadaMarco>
        <PortadaEscena titulo="Vende, controla tu inventario y factura desde un solo lugar" :sellos="sellos" @register="openRegister()">
          <template #acciones>
            <button type="button" class="pt-boton" @click="openRegister()">Comenzar gratis</button>
            <a href="#paises">Elegir mi país</a>
          </template>
        </PortadaEscena>
        <PortadaPaises />
        <PortadaEquipos />
        <PortadaFunciones />
        <PortadaVideos />
        <PortadaDescargas @register="openRegister()" />
        <PortadaClientes />
        <PortadaCierre class="sin-solape" @register="openRegister()" />
      </PortadaMarco>
    </main>

    <Footer :brand="brand" />
  </div>
</template>
