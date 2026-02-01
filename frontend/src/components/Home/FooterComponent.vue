<script setup>
  import AppLogo from '@/components/Home/Header/AppLogo.vue'
</script>
<template>
    <footer class="bg-gray-900 text-gray-300">
      <div class="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-16">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <!-- Brand -->
          <div>
            <AppLogo scheme="monochrome-light"/>
            <p class="text-gray-400 text-sm">Domina las estructuras de datos con un aprendizaje interactivo y practicando problemas.</p>
          </div>

          <!-- Learning -->
          <div>
            <h4 class="text-white font-semibold mb-4">Aprendizaje</h4>
            <ul class="space-y-2">
              <li><router-link to="/theory" class="hover:text-blue-400 transition-colors">Teoría</router-link></li>
              <li><router-link to="/problems-set" class="hover:text-blue-400 transition-colors">Problemas</router-link></li>
              <li><a href="#" class="hover:text-blue-400 transition-colors">Tutoriales</a></li>
              <li><a href="#" class="hover:text-blue-400 transition-colors">Visualizaciones</a></li>
            </ul>
          </div>

          <!-- Community -->
          <div>
            <h4 class="text-white font-semibold mb-4">Comunidad</h4>
            <ul class="space-y-2">
              <li><a href="#" class="hover:text-blue-400 transition-colors">Foro</a></li>
              <li><a href="#" class="hover:text-blue-400 transition-colors">Discord</a></li>
              <li><router-link to="/faq" class="hover:text-blue-400 transition-colors">FAQ</router-link></li>
              <li><a href="#" class="hover:text-blue-400 transition-colors">Contactos</a></li>
            </ul>
          </div>

          <!-- Legal -->
          <div>
            <h4 class="text-white font-semibold mb-4">Legal</h4>
            <ul class="space-y-2">
              <li><a href="#" class="hover:text-blue-400 transition-colors">Privacidad</a></li>
              <li><router-link to="/termsAndConditions" class="hover:text-blue-400 transition-colors">Terminos y condiciones</router-link></li>
              <li><a href="#" class="hover:text-blue-400 transition-colors">Sobre nosotros</a></li>
              
            </ul>
          </div>
        </div>

        <!-- Divider -->
        <div class="border-t border-gray-800 pt-8">
          <div class="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2025 Logic Lens. All rights reserved.</p>
            <div class="flex gap-6 mt-4 md:mt-0">
              <a href="#" class="hover:text-blue-400 transition-colors">Twitter</a>
              <a href="#" class="hover:text-blue-400 transition-colors">GitHub</a>
              <a href="#" class="hover:text-blue-400 transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
</template>