import { defineConfig } from 'astro/config'

// Sitio estático: no hay servidor que reciba ni guarde los datos de quien escribe.
export default defineConfig({
  site: 'https://reclamaciones-dpd.example',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  // La CSP solo admite scripts propios en archivo: nada en línea.
  vite: { build: { assetsInlineLimit: 0 } },
})
