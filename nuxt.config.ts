import tailwindcss from '@tailwindcss/vite'
import { COUNTRY_PAGES, ENABLED_COUNTRIES } from './app/config/countries.js'

// Páginas que antes vivían en la raíz y ahora son de Perú (/precios → /pe/precios/).
const MOVED_TO_PE = COUNTRY_PAGES.filter((p) => p !== '/')

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  devtools: { enabled: false },

  // SSG: `nuxi generate` prerenderiza cada ruta a HTML estático (el objetivo del
  // proyecto: entregarle a Google el contenido ya renderizado, sin depender de JS).
  ssr: true,

  modules: ['@nuxtjs/sitemap', '@nuxt/image'],

  css: ['~/assets/css/main.css'],

  // Tailwind v4 igual que en el proyecto Vite original: plugin de Vite + @import
  // 'tailwindcss' en el CSS. Los tokens @theme (navy/gold) se conservan intactos.
  vite: {
    plugins: [tailwindcss()],
  },

  // Base del sitio para canonical, OG y sitemap automático (@nuxtjs/sitemap).
  // trailingSlash: el hosting de bendey.cloud sirve cada página en su carpeta y
  // redirige /precios -> /precios/ (301). Sitemap, canonical y enlaces internos
  // usan la forma con barra para que Google no vea redirecciones ni canónicas
  // que apuntan a una URL que redirige (avisos de Search Console del 26-oct/9-nov).
  site: {
    url: 'https://bendey.cloud',
    name: 'Bendey Cloud',
    trailingSlash: true,
  },

  experimental: {
    defaults: {
      nuxtLink: { trailingSlash: 'append' },
    },
  },

  runtimeConfig: {
    public: {
      // Vacío en dev (rutas relativas → devProxy). En prod, NUXT_PUBLIC_API_BASE=https://api.bendey.cloud
      apiBase: '',
    },
  },

  // Redirects (en estático, página con refresh inmediato a la nueva URL). Las páginas de Perú se mudaron a
  // /pe/ el 6-dic-2026 al abrir bendey.cloud/ como portada general: las URLs viejas ya indexadas llevan a
  // su versión /pe/. public/_redirects repite estas reglas como 301 para hostings que lo leen.
  routeRules: {
    '/descargas': { redirect: '/pe/apps/' },
    '/terminos-y-condiciones': { redirect: '/terminos/' },
    ...Object.fromEntries(
      MOVED_TO_PE.map((p) => [p, { redirect: { to: `/pe${p}/`, statusCode: 301 } }]),
    ),
  },

  nitro: {
    // Los países se generan explícitamente (también los que no tengan enlace desde la portada).
    prerender: {
      routes: ['/', ...ENABLED_COUNTRIES.map((c) => `/${c.code}/`), ...MOVED_TO_PE],
    },
    // Proxy de desarrollo: replica el proxy de Vite hacia el backend Go local,
    // así el chat, los planes y el registro funcionan sin CORS en dev.
    devProxy: {
      '/api': { target: 'http://localhost:3000/api', changeOrigin: true, ws: true },
      '/downloads': { target: 'http://localhost:3000/downloads', changeOrigin: true },
      '/storage': { target: 'http://localhost:3000/storage', changeOrigin: true },
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'es' },
      link: [
        { rel: 'icon', type: 'image/png', href: '/bendey.png' },
        { rel: 'apple-touch-icon', href: '/bendey.png' },
      ],
    },
  },
})
