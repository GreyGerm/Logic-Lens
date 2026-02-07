/**
 * @file vite.config.js
 * @description Configuración central de Vite para el frontend de Logic Lens.
 * Gestiona la compilación de Vue 3, la integración de Tailwind CSS v4 y los alias de rutas.
 */
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/

export default defineConfig({
  /** @description Plugins activos en el ecosistema de desarrollo */
  plugins: [
    vue(),
    vueDevTools(),
    tailwindcss(),
  ],
  resolve: {
    /** * Configuración de alias para evitar rutas relativas complejas (../../)
     * El alias '@' apunta directamente a la carpeta 'src'.
     */
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  // #region servidor de desarrollo de vue
  server: {
    port: 5173,
    strictPort: true,
  }
  // #endregion
})
