<template>
    <!--Vista de escritorio del Header-->
    <div class="hidden lg:flex items-center gap-8">
        
        <RouterLink to="/problems-set" class="text-gray-800 hover:text-blue-600 transition:transition-colors duration-300">
            Practicas
        </RouterLink>
        <RouterLink to="/theory" class="text-gray-800 hover:text-blue-600 transition:transition-colors duration-300">
            Teoría
        </RouterLink>
        <RouterLink to="/faq" class="text-gray-800 hover:text-blue-600 font-medium transition-colors duration-300" 
        active-class="text-blue-600"> 
            FAQ 
        </RouterLink>
        <RouterLink 
            v-if="user && (user.rol === 'admin' || user.rol === 'moderator')" 
            to="/admin" 
            class="text-gray-800 hover:text-blue-600 font-medium transition-colors duration-300" 
        
        >
            Panel de administrador
        </RouterLink>
        <div v-if="user" class="flex items-center space-x-4 ml-4">
        <RouterLink 
            :to="`/profile/${user.username}`" 
            class="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors group"
        >
            <div class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center border border-gray-300 group-hover:border-blue-400">
            <span class="text-xs font-bold uppercase">{{ user.username.charAt(0) }}</span>
            </div>
            <span class="text-sm font-semibold">Mi Perfil</span>
        </RouterLink>

        <button @click="$emit('logout')" class="text-slate-700 border-2 border-rose-700/70 rounded-4xl px-2 py-1 hover:bg-red-700/80 hover:text-gray-50 transition-colors cursor-pointer text-sm font-bold">
            Cerrar sesion
            </button>
        </div>
        
        <RouterLink v-else to="/auth" class="px-6 py-2 text-gray-800 font-semibold rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            Iniciar Sesion
        </RouterLink>
    </div>
</template>

<script setup>
defineProps(['user']);
defineEmits(['logout'])
</script>