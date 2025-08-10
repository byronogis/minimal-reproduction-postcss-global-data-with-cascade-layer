// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@unocss/nuxt',
  ],
  css: [
    './app/assets/styles/index.css',
  ],
  postcss: {
    plugins: {
      '@csstools/postcss-global-data': {
        files: [
          {
            file: './app/assets/styles/global/index.css',
            // uncomment the two lines below to compare button styles
            // remove: false,
            // position: 'prepend',
          }
        ],
      },
      'postcss-preset-env': { },
    },
  },
})
