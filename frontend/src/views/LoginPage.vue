<template>
  <div class="min-w-8/12 mx-auto relative overflow-hidden rounded-xl shadow-2xl transition-all duration-700 ease-in-out" 
       :class="{'h-[480px]': !isRegisterMode, 'h-[600px]': isRegisterMode}"> 
    
    <div 
      class="absolute w-full p-8 justify-self-center bg-white transition-transform duration-700 ease-in-out"
      :class="{ 'translate-y-0': !isRegisterMode, '-translate-y-full opacity-0': isRegisterMode }"
      style="z-index: 10;"
    >
      <h2 class="text-3xl font-extrabold text-gray-800 mb-6 text-center">
        Inicio de Sesión
      </h2>
      <form @submit.prevent="login">
        <div class="mb-4">
          <label for="login-email" class="block text-gray-700 font-medium mb-2">Email</label>
          <input type="email" id="login-email" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" placeholder="tu@correo.com" required />
        </div>
        <div class="mb-6">
          <label for="login-password" class="block text-gray-700 font-medium mb-2">Contraseña</label>
          <input type="password" id="login-password" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500" placeholder="********" required />
        </div>
        <button type="submit" class="w-full bg-indigo-700 text-white font-bold py-3 rounded-lg hover:bg-indigo-500 transition duration-300">
          Ingresar
        </button>
      </form>

      <div class="mt-8 pt-4 border-t border-gray-200 text-center">
        <button @click="isRegisterMode = true" class="text-indigo-600 hover:text-indigo-800 font-semibold transition duration-300 text-lg">
          ¿No tienes cuenta? ¡Regístrate!
        </button>
      </div>
    </div>

    <div 
      class="absolute w-full p-8 bg-white overflow-hidden transition-transform duration-700 ease-in-out"
      :class="{ 'translate-y-0': isRegisterMode, 'translate-y-full': !isRegisterMode }"
      style="z-index: 20;"
    >
      <div class="mb-6 pb-4 border-b border-gray-500 text-center">
        <button @click="isRegisterMode = false" class="text-green-600 hover:text-green-800 font-semibold transition duration-300 text-lg">
            ¿Tienes cuenta? Inicia Sesión
        </button>
      </div>

      <h2 class="text-3xl font-extrabold text-gray-800 mb-6 text-center">
        Crear Cuenta
      </h2>
      <form @submit.prevent="register">
        <div class="mb-4">
          <label for="reg-name" class="block text-gray-700 font-medium mb-2">Nombre</label>
          <input type="text" id="reg-name" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" placeholder="Tu Nombre" required />
        </div>
        <div class="mb-4">
          <label for="reg-email" class="block text-gray-700 font-medium mb-2">Email</label>
          <input type="email" id="reg-email" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" placeholder="tu@correo.com" required />
        </div>
        <div class="mb-6">
          <label for="reg-password" class="block text-gray-700 font-medium mb-2">Contraseña</label>
          <input type="password" id="reg-password" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500" placeholder="********" required />
        </div>
        <button type="submit" class="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition duration-300">
          Registrarme
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// Estado para controlar qué formulario se muestra
const isRegisterMode = ref(false);

const login = () => {
  alert('Simulando Inicio de Sesión...');
  // Aquí iría la lógica de autenticación
};

const register = () => {
  alert('Simulando Registro de Usuario...');
  // Aquí iría la lógica de registro
  
  // Opcional: Volver al login después del registro
  // isRegisterMode.value = false;
};
</script>

<style scoped>
/* Estilos adicionales que pueden ayudar */
/* Asegura que el contenedor tenga posición para que los hijos absolutos funcionen */
.relative {
    position: relative;
}
/* Asegura que los formularios hijos se superpongan correctamente */
.absolute {
    top: 0;
    left: 0;
    /* Ajusta la altura máxima para que el overflow-hidden funcione */
    min-height: 100%;
}
</style>