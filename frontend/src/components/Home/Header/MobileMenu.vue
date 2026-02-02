<template>
  <transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="transform -translate-y-full opacity-0"
    enter-to-class="transform translate-y-0 opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="transform translate-y-0 opacity-100"
    leave-to-class="transform -translate-y-full opacity-0"
  >
    <div v-if="isOpen" class="lg:hidden absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-2xl max-h-[85vh] overflow-y-auto -z-50">
      <div class="px-4 py-6 space-y-6">
        <router-link to="/theory" class="block text-gray-700 font-medium" @click="$emit('close')">Teoría</router-link>
        <router-link to="/problems-set" class="block text-gray-700 font-medium" @click="$emit('close')">Ejercicios</router-link>
        <router-link to="faq" class="block text-gray-700 font-medium" @click="$emit('close')">Preguntas Frecuentes</router-link>
        <router-link v-if="user.rol === 'admin' || user.rol === 'moderator'" to="/admin" @click="$emit('close')"
        class="block text-blue-600 font-medium uppercase">
          Panel de Administración
        </router-link>
        
        <div class="pt-4 border-t border-gray-100">
          <div v-if="user" class="space-y-2">
            <p class="text-xs text-gray-400 uppercase tracking-widest font-bold mb-3">Cuenta</p>
            
            <router-link 
              :to="`/profile/${user.username}`" 
              class="block w-full py-3 px-4 bg-gray-50 rounded-xl text-gray-700 font-medium border border-gray-100"
              @click="$emit('close')"
            >
              Ver mi perfil
            </router-link>

            <button 
              @click="$emit('logout'); $emit('close')" 
              class="w-full text-center py-3 text-rose-600 font-bold text-sm uppercase"
            >
              Cerrar Sesión
            </button>
          </div>
          <router-link v-else to="/auth" @click="$emit('close')">
            <button class="w-full px-4 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg">Iniciar Sesión</button>
          </router-link>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
defineProps(['isOpen', 'user']);
defineEmits(['close', 'logout']);
</script>