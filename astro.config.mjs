import { defineConfig } from 'astro/config'
import { redirecciones } from './scripts/redirecciones.mjs'

// Sitio estático: no hay servidor que reciba ni guarde los datos de quien escribe.
export default defineConfig({
  site: 'https://contactdpo.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [redirecciones()],
  build: { inlineStylesheets: 'never' },
  // La CSP solo admite scripts propios en archivo: nada en línea.
  vite: { build: { assetsInlineLimit: 0 } },
})
