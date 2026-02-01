<script setup>
import { ref, onMounted } from 'vue';
import { useLoginForm } from '@/utils/LoginForm';
import AppLogo from '../Home/Header/AppLogo.vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const showPassword = ref(false);
const { formData, handleSubmit, authError, isLoading } = useLoginForm();

onMounted(() => {
  if (localStorage.getItem('user_token')) router.push('/');
});
</script>

<template>
  <div class="p-8 space-y-4">
    <div class="text-center">
      <AppLogo :showText="false" class="inline-block mb-2" iconSizeClass="w-20 h-20" />
      <h1 class="text-2xl font-bold text-gray-900">Bienvenido</h1>
      <p class="text-sm text-gray-500">Inicia sesión para continuar</p>
    </div>

    <div v-if="authError" class="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
      <div class="bg-red-500 p-1 rounded-full">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </div>
      <p class="text-xs font-semibold text-red-700">{{ authError }}</p>
    </div>

    <form @submit.prevent="handleSubmit" class="space-y-5">
      <div>
        <label class="block text-xs font-bold text-gray-700 uppercase mb-1 ml-1">Usuario</label>
        <input v-model="formData.username" type="text" required placeholder="Usuario o correo"
          class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-sm bg-gray-50/50" />
      </div>

      <div>
        <label class="block text-xs font-bold text-gray-700 uppercase mb-1 ml-1">Contraseña</label>
        <div class="relative">
          <input v-model="formData.password" :type="showPassword ? 'text' : 'password'" required placeholder="******"
            class="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-sm bg-gray-50/50" />
          <button type="button" @click="showPassword = !showPassword" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors">
            <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
               <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z"/>
               <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0"/>
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7 7 0 0 0-2.79.588l.77.771A6 6 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755q-.247.248-.517.486z"/>
              <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829"/>
              <path d="M3.35 5.47q-.27.24-.518.487A13 13 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7 7 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12z"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="flex items-center justify-between">
        <label class="flex items-center gap-2 cursor-pointer group">
          <input v-model="formData.rememberMe" type="checkbox" class="w-4 h-4 border-gray-300 rounded text-blue-600 focus:ring-blue-500" />
          <span class="text-xs text-gray-500 group-hover:text-gray-700">Recordarme</span>
        </label>
        <a @click.prevent="$emit('forgotPassword')" class="text-xs text-blue-600 font-bold hover:underline cursor-pointer">¿Olvidaste la clave?</a>
      </div>

      <button 
        type="submit" 
        :disabled="isLoading"
        class="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-blue-500/30 transition-all active:scale-95 text-sm uppercase tracking-widest flex items-center justify-center gap-2"
      >
        <span v-if="isLoading" class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
        {{ isLoading ? 'Cargando...' : 'Iniciar Sesión' }}
      </button>
    </form>

    <p class="text-center text-sm text-gray-500">
      ¿No tienes cuenta? <button @click="$emit('switchToRegister')" class="text-blue-600 font-bold hover:underline">Crea una</button>
    </p>
  </div>
</template>