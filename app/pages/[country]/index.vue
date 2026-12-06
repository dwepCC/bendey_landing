<script setup>
import { brand, homeNavigation } from '~/config/brand.js'

// Estado del modal de registro (compartido, sin encadenar emits por el layout).
const { openRegister } = useRegister()
const { copy } = useCountry()

useSeo({ title: copy.value.seo.homeTitle, description: copy.value.seo.homeDescription })
useSoftwareApplicationSchema({ name: 'Bendey Cloud', description: copy.value.seo.homeSchema })
</script>

<template>
  <div id="inicio" class="relative overflow-hidden">
    <Navbar :brand="brand" :navigation="homeNavigation" @register="openRegister" />

    <main class="flex flex-col pt-20">
      <Hero :brand="brand" @register="openRegister" />
      <AppsPreview @register="openRegister" />
      <Modules />
      <Features />
      <HowItWorks />
      <Benefits />
      <DownloadsTeaser @register="openRegister" />
      <Pricing @select-plan="openRegister" />
      <CTA @register="openRegister" />
    </main>

    <Footer :brand="brand" />
  </div>
</template>
