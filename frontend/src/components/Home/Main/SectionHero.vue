<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

// 1. Importación de tus assets
import gif1 from '@/assets/gifs/gif2.gif';
import gif2 from '@/assets/gifs/gif.gif';

const fondos = [gif1, gif2];
const fondoActualIndex = ref(0);
let intervaloFondo = null;

// Variables para texto escrito
const texto = "Bienvenido a Logic Lens";
const textoEscrito = ref('');
const velocidadEscritura = 65;

const Escritor = (index = 0) => {
  if (index < texto.length) {
    textoEscrito.value += texto.charAt(index);
    setTimeout(() => Escritor(index + 1), velocidadEscritura);
  }
}

const cambiarFondo = () => {
  fondoActualIndex.value = (fondoActualIndex.value + 1) % fondos.length;
};

onMounted(() => {
  Escritor();
  // Cambiar fondo cada 10 segundos
  intervaloFondo = setInterval(cambiarFondo, 10000);
});

onUnmounted(() => {
  if (intervaloFondo) clearInterval(intervaloFondo);
});
</script>

<template>
  <section class="relative min-h-screen flex items-center justify-center pt-10 pb-24 overflow-hidden">
    
    <div class="absolute inset-0 -z-10">
      <div class="absolute inset-0 bg-slate-300/60 z-10"></div> <img 
        :src="fondos[fondoActualIndex]" 
        class="w-full h-full object-cover opacity-40 grayscale" 
        alt="Background"
      />
    </div>

    <div class="relative z-20 text-center mx-auto max-w-7xl px-6 lg:px-8">
      <header class="mb-12">
        <span class="text-3xl md:text-5xl font-bold text-slate-900 custom-shadow">
          {{ textoEscrito }}<span class="text-blue-600 animate-pulse">|</span>
        </span>
      </header>

      <div class="max-w-4xl mx-auto">
        <h1 class="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter mb-8 leading-[1.1] drop-shadow-2xl">
          Domina las 
          <span class="text-indigo-500 title-glow">Estructuras de Datos</span> 
          y 
          <span class="text-indigo-500 title-glow">Algoritmos</span>
        </h1>

        <p class="text-lg md:text-xl text-slate-800 leading-relaxed mb-12 max-w-2xl mx-auto font-bold drop-shadow-md">
          Aprende los fundamentos sólidos mediante lecciones y soluciones de ejercicios prácticos.
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20">
          <router-link
            to="/theory"
            class="w-full sm:w-auto px-10 py-4 bg-slate-900 text-white font-bold rounded-2xl transition-all hover:bg-blue-600 hover:shadow-[0_20px_50px_rgba(37,99,235,0.3)]"
          >
            Comenzar ahora
          </router-link>
          
          <router-link
            to="/problems-set"
            class="w-full sm:w-auto px-10 py-4 bg-slate-50 text-slate-600 font-bold rounded-2xl transition-all hover:bg-slate-800 hover:text-slate-50 hover:shadow-[0_20px_50px_rgba(37,99,235,0.3)]"
          >
            Ver problemas
          </router-link>
        </div>

        <div class="max-w-full flex justify-center gap-x-48 gap-y-6 pt-8 border-t border-slate-100">
          <div class="text-center">
            <p class="text-3xl font-bold text-slate-900">12</p>
            <p class="text-sm text-slate-500 uppercase tracking-wide font-medium">Lecciones</p>
          </div>
          <div class="text-center">
            <p class="text-3xl font-bold text-slate-900">48</p>
            <p class="text-sm text-slate-500 uppercase tracking-wide font-medium">Ejercicios</p>
          </div>
          <div class="text-center">
            <p class="text-3xl font-bold text-slate-900">100%</p>
            <p class="text-sm text-slate-500 uppercase tracking-wide font-medium">Interactivo</p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 1.5s ease;
}

.fade-leave-active {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>