<script setup>
import { ref } from 'vue';

const faqs = ref([
  {
    id: 'general',
    category: 'General',
    icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    questions: [
      { q: "¿Qué es LogicLens Judge?", a: "Es un ecosistema de aprendizaje diseñado para evaluar algoritmos en tiempo real. Proporcionamos un entorno seguro donde tu código es probado contra múltiples datasets para garantizar que no solo funcione, sino que sea eficiente.", open: true },
      { q: "¿Cómo se calculan los puntos?", a: "Los puntos se asignan basados en la dificultad (Easy: 10, Medium: 30, Hard: 100). Además, hay bonificaciones por el tiempo de ejecución y el uso optimizado de memoria en comparación con otros usuarios.", open: false },
      { q: "¿Puedo proponer mis propios problemas?", a: "¡Por supuesto! En el panel de usuario encontrarás una sección de 'Colaboración' donde puedes enviar propuestas en formato Markdown.", open: false }
    ]
  },
  {
    id: 'reglas',
    category: 'Reglas del Juez',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    questions: [
      { q: "¿Qué es un 'Time Limit Exceeded' (TLE)?", a: "Significa que tu algoritmo es demasiado lento para los límites establecidos. Esto suele requerir un cambio de complejidad, por ejemplo, pasar de O(n²) a O(n log n).", open: false },
      { q: "¿Qué significa 'Wrong Answer' si en mi PC funciona?", a: "Probablemente no estás considerando casos borde (edge cases) como números negativos, el cero, o valores extremadamente grandes que causan desbordamiento (overflow).", open: false },
      { q: "¿Cómo se penaliza el plagio?", a: "LogicLens usa un motor de detección de similitud. Si dos códigos son idénticos en estructura lógica (aunque cambies nombres de variables), ambos serán anulados.", open: false }
    ]
  },
  {
    id: 'tecnico',
    category: 'Soporte Técnico',
    icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    questions: [
      { q: "¿Qué compiladores y versiones usan?", a: "C++ (GCC 11, -O3), Python (3.10.12), JavaScript (Node.js 18.x) y Java (OpenJDK 17).", open: false },
      { q: "¿Puedo usar librerías externas?", a: "Solo se permiten las librerías estándar de cada lenguaje (STL en C++, math/collections en Python, etc.). No hay acceso a internet durante la ejecución.", open: false }
    ]
  }
]);

const languages = [
  { name: 'Python', status: 'Online', version: '3.10', color: 'bg-green-400' },
  { name: 'C++', status: 'Online', version: 'v11', color: 'bg-blue-500' },
  { name: 'Node.js', status: 'Online', version: 'v18', color: 'bg-green-500' },
  { name: 'SandBox', status: 'Isolated', version: 'Docker', color: 'bg-purple-500' },
];

// Función para scroll suave
const scrollToCategory = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};
</script>

<template>
  <div class="min-h-screen bg-[#f8fafc] flex">
    <aside class="w-80 bg-white border-r border-slate-200 hidden lg:flex flex-col sticky top-0 h-screen p-6">
      <div class="mb-10">
        <div class="flex items-center gap-2 mb-2">
          <h2 class="text-xl font-bold text-slate-800 tracking-tight">Preguntas frecuentes</h2>
        </div>
        <p class="text-xs text-slate-400 uppercase tracking-[0.2em] font-black">Navegación Rápida</p>
      </div>
      <div></div>

      <nav class="flex-1">
        <button 
          v-for="group in faqs" 
          :key="group.id"
          @click="scrollToCategory(group.id)"
          class="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-all group"
        >
          <div class="bg-slate-100 p-2 rounded-lg group-hover:bg-blue-100 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="group.icon" />
            </svg>
          </div>
          {{ group.category }}
        </button>
      </nav>

      <div class="bg-slate-900 rounded-3xl p-5 text-white shadow-2xl shadow-blue-900/20">
        <div class="flex items-center justify-between mb-4">
          <h4 class="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Engine Status</h4>
          <span class="flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-green-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
        </div>
        <div class="space-y-3">
          <div v-for="lang in languages" :key="lang.name" class="flex items-center justify-between">
            <span class="text-[11px] font-mono text-slate-300">{{ lang.name }}</span>
            <span class="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-400">{{ lang.version }}</span>
          </div>
        </div>
        <button class="w-full mt-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-[10px] font-bold uppercase transition-colors">
          View Detailed Metrics
        </button>
      </div>
    </aside>

    <main class="flex-1 p-6 lg:p-16">
      <div class="max-w-4xl mx-auto">
        <div class="mb-16">
          <h1 class="text-4xl font-black text-slate-900 mb-4 tracking-tight">¿En qué podemos ayudarte?</h1>
          <p class="text-slate-500 text-lg max-w-2xl leading-relaxed">
            Explora nuestra documentación detallada sobre el funcionamiento del Juez de LogicLens, 
            reglas de competencia y configuraciones técnicas.
          </p>
        </div>

        <div class="relative mb-20 group">
          <div class="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-10 group-focus-within:opacity-25 transition duration-1000"></div>
          <div class="relative">
            <input 
              type="text" 
              placeholder="Ej: ¿Cómo evitar un TLE?"
              class="w-full bg-white border border-slate-200 rounded-2xl px-14 py-5 text-slate-700 outline-none focus:border-blue-500 transition-all shadow-sm"
            >
            <svg class="w-6 h-6 text-slate-400 absolute left-5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div v-for="group in faqs" :key="group.id" :id="group.id" class="mb-20 scroll-mt-10">
          <div class="flex items-center gap-4 mb-8">
            <h2 class="text-2xl font-black text-slate-800">{{ group.category }}</h2>
            <div class="h-px bg-slate-200 flex-1"></div>
          </div>

          <div class="grid gap-4">
            <div 
              v-for="item in group.questions" 
              :key="item.q"
              class="group bg-white border border-slate-200 rounded-2xl hover:border-blue-300 transition-all duration-300"
            >
              <button 
                @click="item.open = !item.open"
                class="w-full p-6 text-left flex justify-between items-center"
              >
                <span class="font-bold text-slate-700 group-hover:text-blue-600 transition-colors tracking-tight text-lg">{{ item.q }}</span>
                <div class="bg-slate-50 p-2 rounded-xl group-hover:bg-blue-50 transition-colors">
                  <svg class="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-transform duration-300" :class="{'rotate-180': item.open}" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>
              
              <transition
                enter-active-class="transition-all duration-300 ease-out"
                enter-from-class="max-h-0 opacity-0"
                enter-to-class="max-h-96 opacity-100"
                leave-active-class="transition-all duration-200 ease-in"
                leave-from-class="max-h-96 opacity-100"
                leave-to-class="max-h-0 opacity-0"
              >
                <div v-if="item.open" class="overflow-hidden">
                  <div class="px-6 pb-6 text-slate-500 text-base leading-relaxed border-t border-slate-50 pt-4 bg-slate-50/30">
                    {{ item.a }}
                  </div>
                </div>
              </transition>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>