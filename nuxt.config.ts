// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/hints',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/test-utils',
    '@artmizu/nuxt-prometheus',
    '@nuxtjs/eslint-module',
    '@nuxtjs/google-adsense',
    '@nuxtjs/google-fonts',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    '@peterbud/nuxt-query',
    '@pinia/nuxt',
    '@vueuse/nuxt',
  ]
})