// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: false },
  
  future: {
    compatibilityVersion: 4
  },
  
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
    '@vueuse/nuxt',
    '@nuxtjs/sitemap'
  ],

  googleFonts: {
    families: {
      Inter: [300, 400, 500, 600, 700, 800, 900],
      Poppins: [300, 400, 500, 600, 700, 800, 900]
    }
  },

  app: {
    head: {
      title: 'POS Masters - #1 Cloud POS Software in Sri Lanka | Retail POS System',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { 
          name: 'description', 
          content: 'POS Masters offers the best cloud-based POS software solutions in Sri Lanka. Retail POS, Restaurant POS, ERP systems for supermarkets, clothing stores, hardware shops. Contact: 0712793594' 
        },
        { 
          name: 'keywords', 
          content: 'POS software Sri Lanka, retail POS system, cloud POS software, ERP system Sri Lanka, software development Sri Lanka, point of sale system, inventory management software, restaurant POS, mobile shop POS, supermarket POS software' 
        },
        { name: 'author', content: 'POS Masters' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:title', content: 'POS Masters - #1 Cloud POS Software in Sri Lanka' },
        { property: 'og:description', content: 'Leading POS software solutions for retail businesses in Sri Lanka. Cloud-based, user-friendly, and feature-rich POS systems.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'en_US' },
        { property: 'og:image', content: '/pos-master-logo.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: '/pos-master-logo.png' },
        { name: 'geo.region', content: 'LK' },
        { name: 'geo.placename', content: 'Sri Lanka' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'canonical', href: 'https://posmasters.lk' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  tailwindcss: {
    cssPath: '~/assets/css/main.css'
  },

  // Sitemap configuration
  sitemap: {
    hostname: 'https://posmasters.lk',
    gzip: true,
    exclude: [
      '/test-sms'
    ],
    defaults: {
      changefreq: 'monthly',
      priority: 0.8,
      lastmod: new Date()
    }
  },

  // Ensure proper SSR handling
  ssr: true,
  
  // Optimize hydration
  experimental: {
    payloadExtraction: false
  },

  // Ensure proper client-side hydration
  nitro: {
    compressPublicAssets: true
  }
})