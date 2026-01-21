<script setup>
  import { ref, onMounted } from 'vue'

  import AppLogo from '@/components/Home/Header/AppLogo.vue'
  import Desktop_head from '@/components/Home/Header/Desktop_head.vue';

  
  const ismobileMenuOpen = ref(false)
  const user = ref(null)

  onMounted(()=>{
    const savedUser=localStorage.getItem('user_data')
    if(savedUser){
      try {
        user.value = JSON.parse(savedUser)
      } catch (e) {
        localStorage.removeItem('user_data')
      }
    }
  })

  const logout = () => {
    localStorage.removeItem('user_data')
    localStorage.removeItem('user_token')
    user.value = null // Limpiamos el estado reactivo
    ismobileMenuOpen.value = false
  }
</script>

<template>
  <header class="sticky top-0 z-50 bg-gray-100/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
    <nav class="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4 flex justify-between items-center">
      
      <AppLogo />
      
      <div class="hidden md:flex items-center space-x-4">
        <Desktop_head />
        
        <div v-if="user" class="flex items-center space-x-4">
          <span class="text-sm font-medium text-gray-600">Hola, {{ user.username }}</span>
          <button @click="logout" class="text-gray-700 hover:text-red-600 transition-colors cursor-pointer">
            Logout
          </button>
        </div>
        <router-link v-else to="/auth" class="text-blue-600 font-semibold">
          Iniciar Sesión
        </router-link>
      </div>

      <button
        @click="ismobileMenuOpen = !ismobileMenuOpen"
        class="md:hidden text-gray-700 hover:text-blue-600 transition-colors p-2"
        :aria-label="ismobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path v-if="!ismobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform -translate-y-4 opacity-0"
      enter-to-class="transform translate-y-0 opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="transform translate-y-0 opacity-100"
      leave-to-class="transform -translate-y-4 opacity-0"
    >
      <div v-if="ismobileMenuOpen" class="md:hidden bg-white border-t border-gray-200 shadow-xl">
        <div class="px-4 py-6 space-y-4">
          <router-link to="/theory" class="mobile-link" @click="ismobileMenuOpen = false">
            Teoría y documentación
          </router-link>
          <router-link to="/problem-set" class="mobile-link" @click="ismobileMenuOpen = false">
            Practicar ejercicios
          </router-link>
          
          <div class="pt-4 border-t border-gray-100">
            <button v-if="user" @click="logout" class="w-full text-left px-4 py-2 text-red-600 font-bold">
              Cerrar Sesión ({{ user.username }})
            </button>
            <router-link v-else to="/auth" @click="ismobileMenuOpen = false">
              <button class="w-full px-4 py-2 bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-md">
                Iniciar Sesión
              </button>
            </router-link>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

