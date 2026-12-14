// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-30',


  /*
  * Default
  * SSR - Server-side Rendering
  */
  modules: [
    '@nuxtjs/tailwindcss',
    'photo-service-vue/nuxt'
  ],
  photoService: {
    baseUrl: process.env.PHOTO_SERVICE_BASE_URL || 'https://photoservice.ibexel.com',
    tenantId: process.env.PHOTO_SERVICE_TENANT_ID || '1',
  },

  /*
  * SPA - Single-page App
  * Photos are fetched in the browser on every visit. The API returns presigned
  * S3 URLs that expire after 1 hour, so they must not be baked in at build time.
  * Deploy with `npm run generate` and serve .output/public as a static site.
  */
  ssr: false,

  /*
  * SSG - Static Site Generation
  * Add this in addition to the modules and photoService
  */
  // nitro: {
  //   prerender: {
  //     crawlLinks: true,
  //   },
  // },


  build: {
    transpile: ['photo-service-vue'],
  },

  devtools: { enabled: true },
})
