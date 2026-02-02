<script setup>
  import AppLogo from '@/components/Home/Header/AppLogo.vue'
</script>
<template>
    <footer class="bg-gray-900 text-gray-300">
      <div class="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-16">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <!-- Brand -->
          <div class="space-y-4">
          <AppLogo scheme="monochrome-light"/>
          <p class="text-sm leading-relaxed max-w-xs">
            Plataforma especializada en el dominio de estructuras de datos y algoritmos mediante ejecución de código en tiempo real.
          </p>
          <!--Estado para mostrar si el sistema está operativo-->
          <div class="flex items-center gap-2 text-xs font-medium text-emerald-500">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Sistema Operativo
          </div>
        </div>

          <!-- Lista de aprendizaje -->
          <div>
            <h4 class="text-white font-semibold mb-4">Aprendizaje</h4>
            <ul class="space-y-2">
              <li><router-link to="/theory" class="hover:text-blue-400 transition-colors">Teoría</router-link></li>
              <li><router-link to="/problems-set" class="hover:text-blue-400 transition-colors">Desafíos</router-link></li>
              <li><router-link to="/forum" class="hover:text-blue-400 transition-colors">Foro</router-link></li>
            </ul>
          </div>

          <!-- Lista de comunidad -->
          <div>
            <h4 class="text-white font-semibold mb-4">Comunidad</h4>
            <ul class="space-y-2">
              <li><a href="https://discord.gg/55xBpDxT" class="hover:text-blue-400 transition-colors">Discord</a></li>
              <li><router-link to="/faq" class="hover:text-blue-400 transition-colors">FAQ</router-link></li>
              <li><a href="mailto:hermesugueto@gmail.com" class="hover:text-blue-400 transition-colors">Contactos</a></li>
            </ul>
          </div>

          <!-- Legal -->
          <div>
            <h4 class="text-white font-semibold mb-4">Legal</h4>
            <ul class="space-y-2">
              <li><router-link to="/termsAndConditions" class="hover:text-blue-400 transition-colors">Privacidad</router-link></li>
              <li><router-link to="/termsAndConditions" class="hover:text-blue-400 transition-colors">Términos y condiciones</router-link></li>
              <li><router-link to="/about" class="hover:text-blue-400 transition-colors">Sobre nosotros</router-link></li>
              
            </ul>
          </div>
        </div>

        <!-- Divider -->
        <div class="border-t border-gray-800 pt-8">
          <div class="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2026 Logic Lens. Desarrollado por Hermes.</p>
            <div class="flex gap-6 mt-4 md:mt-0">
              <a href="https://github.com/greygerm" target="_blank" rel="noopener noreferrer" class="hover:text-blue-400 transition-colors">GitHub</a>
              <a href="https://linkedin.com/in/tu-perfil" target="_blank" rel="noopener noreferrer" class="hover:text-blue-400 transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
</template>