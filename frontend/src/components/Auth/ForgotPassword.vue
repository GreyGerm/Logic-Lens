<script setup>
import { ref } from 'vue';
import Axios from 'axios';
import AppLogo from '@/components/Home/Header/AppLogo.vue';

const email = ref('');
const isSent = ref(false);
const isLoading = ref(false);
const errorMsg = ref(null);


const handleReset = () => {
  // Aquí iría tu lógica de API
  console.log("Enviando reset a:", email.value);
  isSent.value = true;
};
</script>

<template>
  <div class="p-8 space-y-6">
    <div class="text-center">
      <AppLogo :showText="false" class="inline-block mb-2" iconSizeClass="w-20 h-20" />
      <h1 class="text-2xl font-bold text-gray-900">Recuperar acceso</h1>
      <p class="text-sm text-gray-500 mt-2">
        {{ isSent ? 'Revisa tu bandeja de entrada' : 'Introduce tu correo y te ayudaremos a volver.' }}
      </p>
    </div>

    <form v-if="!isSent" @submit.prevent="handleReset" class="space-y-5">
      <div>
        <label class="block text-[11px] font-bold text-gray-700 uppercase mb-1 ml-1 tracking-wider">Tu correo electrónico</label>
        <input 
          v-model="email" 
          type="email" 
          required 
          placeholder="ejemplo@correo.com"
          class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-sm bg-gray-50/50" 
        />
      </div>

      <button type="submit" class="w-full py-3 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-all active:scale-95 text-sm uppercase tracking-widest shadow-lg">
        Enviar instrucciones
      </button>
    </form>

    <div v-else class="bg-green-50 border border-green-100 p-4 rounded-xl text-center">
      <p class="text-sm text-green-700 font-medium">
        Hemos enviado un enlace a <strong>{{ email }}</strong>. El enlace expirará en 60 minutos.
      </p>
    </div>

    <p class="text-center text-sm">
      <button @click="$emit('switchToLogin')" class="text-blue-600 font-bold hover:underline flex items-center justify-center gap-1 mx-auto">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Volver al inicio de sesión
      </button>
    </p>
  </div>
</template>