<script setup>
import { ref, computed } from 'vue';
import { useRegisterForm } from '@/utils/RegisterForm';
import AppLogo from '../Home/Header/AppLogo.vue';

const { formData, passwordsMatch, handleSubmit, notification } = useRegisterForm();

const showPassword = ref(false);
const showConfirmPassword = ref(false);

const checks = computed(() => [
  { label: '8+ Caracteres', met: formData.value.password?.length >= 8 },
  { label: 'Mayúscula', met: /[A-Z]/.test(formData.value.password || '') },
  { label: 'Número', met: /[0-9]/.test(formData.value.password || '') },
  { label: 'Coinciden', met: passwordsMatch.value && formData.value.confirmPassword }
]);

const isFormValid = computed(() => {
  return formData.value.username &&
    formData.value.email &&
    checks.value.every(c => c.met);
});
</script>

<template>
  <div class="max-w-4xl mx-auto p-4 md:p-8">
    <div class="flex flex-col lg:flex-row gap-8 items-start">

      <div class="flex-1 space-y-6 w-full">
        <div class="text-center">
          <AppLogo :showText="false" class="inline-block mb-2" iconSizeClass="w-20 h-20" />
          <h1 class="text-2xl font-bold text-gray-900 tracking-tight">Crea una cuenta</h1>
          <p class="text-sm text-gray-500">Únete para dominar las estructuras de datos</p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-neutral-800 uppercase mb-1 ml-1 tracking-widest">Nombre de usuario</label>
            <input v-model="formData.username" type="text" required placeholder="Usuario"
              class="w-full px-4 py-3 border border-neutral-500/40 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-sm bg-transparent" />
          </div>

          <div>
            <label class="block text-xs font-bold text-neutral-800 uppercase mb-1 ml-1 tracking-widest">Email</label>
            <input v-model="formData.email" type="email" required placeholder="tu@correo.com"
              class="w-full px-4 py-3 border border-neutral-500/40 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-sm bg-transparent" />
          </div>

          <div>
            <label class="block text-xs font-bold text-neutral-800 uppercase mb-1 ml-1">Contraseña</label>
            <div class="relative">
              <input v-model="formData.password" :type="showPassword ? 'text' : 'password'" required
                class="w-full px-4 py-3 border border-neutral-500/40 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-sm bg-transparent" />
              <button type="button" @click="showPassword = !showPassword" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors">
                <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z"/><path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0"/></svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7 7 0 0 0-2.79.588l.77.771A6 6 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755q-.247.248-.517.486z"/><path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829"/><path d="M3.35 5.47q-.27.24-.518.487A13 13 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7 7 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12z"/></svg>
              </button>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-neutral-800 uppercase mb-1 ml-1">Confirmar</label>
            <div class="relative">
              <input v-model="formData.confirmPassword" :type="showConfirmPassword ? 'text' : 'password'" required
                class="w-full px-4 py-3 border border-neutral-500/40 rounded-xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none text-sm bg-transparent" />
              <button type="button" @click="showConfirmPassword = !showConfirmPassword" class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-600 transition-colors">
                <svg v-if="!showConfirmPassword" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z"/><path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0"/></svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7 7 0 0 0-2.79.588l.77.771A6 6 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755q-.247.248-.517.486z"/><path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829"/><path d="M3.35 5.47q-.27.24-.518.487A13 13 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7 7 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12z"/></svg>
              </button>
            </div>
          </div>

          <button type="submit"
            :disabled="!isFormValid"
            class="w-full py-4 bg-indigo-500 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all active:scale-95 text-sm uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed">
            Crear cuenta
          </button>
        </form>

        <p class="text-center text-sm text-gray-500">
          ¿Ya tienes cuenta? <button @click="$emit('switchToLogin')" class="text-indigo-600 font-bold hover:underline">Inicia sesión</button>
        </p>
      </div>

      <div class="w-full lg:w-64">
  <div class="bg-transparent border border-gray-200 rounded-xl p-6 lg:mt-48 sticky top-8 transition-all duration-300">

    <h3 class="text-[10px] font-black uppercase tracking-[0.2em] text-gray-600 mb-6 flex items-center gap-2">
      <span class="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
      Seguridad
    </h3>

    <div class="space-y-5">
      <div v-for="check in checks" :key="check.label"
        class="flex items-center gap-3 transition-all duration-500"
        :class="check.met ? 'opacity-100' : 'opacity-60'">

        <div class="shrink-0 w-5 h-5 rounded-lg flex items-center justify-center transition-all shadow-sm"
          :class="check.met ? 'bg-emerald-500 shadow-emerald-200' : 'bg-gray-100 border border-gray-200'">
          <svg v-if="check.met" class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
          </svg>
          <div v-else class="w-1 h-1 bg-gray-400 rounded-full"></div>
        </div>

        <span class="text-[10px] font-extrabold uppercase tracking-tight"
          :class="check.met ? 'text-emerald-700' : 'text-gray-500'">
          {{ check.label }}
        </span>
      </div>
    </div>

    <div class="mt-6 pt-5 border-t border-gray-200">
      <p class="text-[9px] text-gray-500 leading-relaxed font-bold italic">
        Asegura tu progreso con una contraseña robusta.
      </p>
    </div>
  </div>
</div>

    </div>

    <Teleport to="body">
      <Transition name="notification">
        <div v-if="notification.show" class="fixed top-10 left-1/2 -translate-x-1/2 z-100 flex items-center p-4 rounded-2xl shadow-2xl min-w-[320px] bg-white border border-gray-100"
        :class="notification.type === 'success' ? 'text-green-800' : 'text-red-800'">
          <div class="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center mr-3 shadow-sm" :class="notification.type === 'success' ? 'bg-green-100' : 'bg-red-100'">
            <svg v-if="notification.type === 'success'" class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            <svg v-else class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </div>
          <div class="flex-1">
            <p class="text-xs font-bold uppercase tracking-wider opacity-60">{{ notification.type === 'success' ? 'Éxito' : 'Atención' }}</p>
            <p class="text-sm font-semibold">{{ notification.message }}</p>
          </div>
          <button @click="notification.show = false" class="ml-4 text-gray-400 hover:text-gray-600 text-xl">&times;</button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.notification-enter-active, .notification-leave-active { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
.notification-enter-from, .notification-leave-to { opacity: 0; transform: translate(-50%, -40px); }
</style>
