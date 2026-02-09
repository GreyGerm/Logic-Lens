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

const novedades = [
  { id: 1, date: '09 FEB', title: 'Bugs arreglados del compilador', desc: 'Arreglamos los errores más comunes del compilador.' },
  { id: 2, date: '08 FEB', title: 'Soporte Javascript', desc: 'Nueva implementación de javascript en los desafios.' },
  { id: 3, date: '05 FEB', title: 'Agregamos mas desafios!', desc: 'Se agregaron desafios mas difíciles y complejos.' },
  { id: 4, date: '01 FEB', title: 'Nueva Sandbox C++', desc: 'Ejecución optimizada con aislamiento total.' },
  { id: 5, date: '28 ENE', title: 'Soporte Python 3.12', desc: 'Nuevas librerías de análisis de datos incluidas.' }
]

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
  intervaloFondo = setInterval(cambiarFondo, 10000);
});

onUnmounted(() => {
  if (intervaloFondo) clearInterval(intervaloFondo);
});
</script>

<template>
  <section class="relative min-h-screen flex items-center bg-slate-50 overflow-hidden pt-12 pb-12 md:pt-6 md:pb-32">

    <div class="absolute inset-0 z-0">
      <div class="absolute inset-0 bg-linear-to-r from-blue-100/95 via-slate-100/60 to-indigo-300/60 z-10"></div>
      <img :src="fondos[fondoActualIndex]" class="w-full h-full object-cover opacity-50 transition-opacity duration-1000" alt="Background" />
    </div>

    <div class="relative z-20 max-w-7xl mx-auto px-4 md:px-6 w-full">

      <div class="flex justify-center lg:justify-start mb-6 md:mb-10">
        <div class="inline-flex items-center gap-2 md:gap-3 px-3 py-1.5 md:px-4 md:py-2 bg-white/90 border border-slate-200 rounded-full md:rounded-xl backdrop-blur-md shadow-lg shadow-indigo-100/50">
          <span class="relative flex h-2 w-2 md:h-3 md:w-3">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 md:h-3 md:w-3 bg-indigo-600"></span>
          </span>
          <span class="text-slate-800 text-[10px] md:text-xs font-black uppercase tracking-widest">Beta 2.2</span>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

        <div class="lg:col-span-7 text-center lg:text-left">
          <h2 class="text-indigo-600 font-mono pb-2 md:pb-6 text-xl md:text-4xl font-black tracking-tight drop-shadow-sm min-h-12">
            {{ textoEscrito }}<span class="animate-pulse">|</span>
          </h2>

          <h1 class="animate-slide-in-left text-4xl md:text-6xl lg:text-[72px] font-black text-slate-900 leading-[1.1] mb-6 md:mb-8 tracking-tighter">
            Domina las <br class="hidden md:block"/>
            <span class="text-indigo-500">Estructuras de Datos</span> <br class="hidden md:block"/>
            y <span class="text-indigo-500">Algoritmos</span>
          </h1>

          <p class="text-base md:text-xl text-slate-800 leading-relaxed mb-8 md:mb-10 max-w-2xl mx-auto lg:mx-0 font-bold">
            Aprende los fundamentos sólidos mediante lecciones y soluciones de ejercicios prácticos.
          </p>

          <div class="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <router-link to="/theory" class="px-8 py-4 bg-slate-900 text-white text-center font-bold rounded-2xl hover:bg-blue-600 transition-all shadow-xl shadow-slate-400/40">
              Comenzar ahora
            </router-link>
            <router-link to="/problems-set" class="px-8 py-4 bg-white text-slate-700 text-center border-2 border-slate-100 font-bold rounded-2xl hover:bg-slate-50 transition-all shadow-sm">
              Ver desafios
            </router-link>
          </div>
        </div>

        <div class="lg:col-span-5 flex justify-center lg:justify-end items-start w-full">
          <div class="animate-fade-in bg-white/95 border-2 md:border-4 border-slate-200 rounded-3xl md:rounded-[2.5rem] p-5 md:p-8 backdrop-blur-xl shadow-2xl shadow-indigo-200/40 w-full max-w-md">

            <div class="flex items-center justify-between mb-6 md:mb-8 border-b border-slate-100 pb-4 md:pb-5">
              <h3 class="text-slate-800 font-bold text-base md:text-lg">
                Novedades del Sistema
              </h3>
              <span class="text-indigo-600 text-[10px] md:text-xs font-bold font-mono bg-indigo-50 px-2 py-1 rounded-full border border-indigo-100">v2.2.0</span>
            </div>

            <ul class="space-y-4 md:space-y-6 max-h-64 md:max-h-80 overflow-y-auto pr-2 md:pr-4 custom-scrollbar">
              <li v-for="news in novedades.slice(0, 4)" :key="news.id" class="flex gap-3 md:gap-5 group">
                <div class="shrink-0 w-1 h-auto bg-slate-200 group-hover:bg-indigo-500 transition-all duration-500 rounded-full"></div>
                <div>
                  <div class="flex items-center gap-2 mb-1 md:mb-2">
                    <span class="text-indigo-500 font-mono text-[10px] md:text-xs font-black bg-indigo-50 px-1.5 py-0.5 rounded">{{ news.date }}</span>
                    <h4 class="text-slate-900 text-sm md:text-lg font-bold group-hover:text-indigo-600 transition-colors">{{ news.title }}</h4>
                  </div>
                  <p class="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">{{ news.desc }}</p>
                </div>
              </li>
            </ul>

            <button class="w-full mt-6 md:mt-10 py-3 md:py-4 text-slate-400 text-[10px] md:text-xs font-black border-2 border-dashed border-slate-200 rounded-xl md:rounded-2xl hover:bg-indigo-50 hover:text-indigo-600 transition-all uppercase tracking-widest">
              Explorar historial completo
            </button>
          </div>
        </div>

      </div>
    </div>
    <div class="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-slate-50 via-slate-50/40 to-transparent z-30"></div>
  </section>

</template>

<style scoped>
/* Animaciones de texto del titulo */
.animate-slide-in-left {
  animation: slideInLeft 1s ease both;
}
/* Animacion de texto del subtitulo */
.animate-fade-in {
  animation: fadeIn 1s ease-out 1s both;
}

@keyframes slideInLeft {
  from { opacity: 0; transform: translateX(-40px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
.custom-scrollbar::-webkit-scrollbar { width: 4px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
.custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #000000; }
</style>
