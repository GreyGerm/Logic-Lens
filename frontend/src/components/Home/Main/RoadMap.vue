<template>
  <section class="py-24 bg-slate-50 relative overflow-hidden">
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-30 pointer-events-none">
      <div class="absolute top-10 left-10 w-64 h-64 bg-indigo-100 rounded-full blur-3xl"></div>
    </div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="mb-20 text-center lg:text-left">
        <span class="text-indigo-600 font-mono text-sm font-black uppercase tracking-[0.3em]">Learning Path</span>
        <h2 class="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mt-4">Ruta de Aprendizaje</h2>
        <p class="text-slate-600 mt-4 text-lg max-w-2xl font-medium">Un camino estructurado desde el "Hola Mundo" hasta la optimización asintótica.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-2">
        <div v-for="(step, index) in steps" :key="index" class="group relative">
          <div v-if="index < 3" class="hidden lg:block absolute top-16 left-3/4 w-full h-0.5 bg-slate-200 z-0">
            <div class="w-0 group-hover:w-full h-full bg-indigo-500 transition-all duration-700"></div>
          </div>

          <div class="relative z-10 p-8 bg-white rounded-4xl border border-slate-200 shadow-sm group-hover:shadow-xl group-hover:-translate-y-2 transition-all duration-500 mr-4">
            <div :class="step.colorClass" class="w-14 h-14 mb-8 flex items-center justify-center rounded-2xl font-mono text-2xl font-black shadow-inner">
              {{ index + 1 }}
            </div>
            
            <h3 class="text-xl font-black text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">
              {{ step.title }}
            </h3>
            <p class="text-slate-600 text-sm leading-relaxed font-medium mb-6">
              {{ step.desc }}
            </p>
            
            <div class="pt-6 border-t border-slate-50 flex items-center justify-between">
              <span class="text-[10px] font-black text-slate-400 uppercase tracking-widest">{{ step.stats }}</span>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-slate-300 group-hover:text-indigo-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  { title: 'Fundamentos', desc: 'Complejidad Big O y gestión de memoria estática.', stats: '3 Módulos • 12 Retos', colorClass: 'bg-blue-50 text-blue-600' },
  { title: 'Lineales', desc: 'Listas enlazadas, Pilas y Colas. Estructuras secuenciales.', stats: '4 Módulos • 15 Retos', colorClass: 'bg-indigo-50 text-indigo-600' },
  { title: 'No Lineales', desc: 'Árboles, Heaps y Mapas de Hash para búsquedas.', stats: '3 Módulos • 10 Retos', colorClass: 'bg-purple-50 text-purple-600' },
  { title: 'Grafos', desc: 'Algoritmos de recorrido y caminos mínimos (Dijkstra).', stats: '2 Módulos • 8 Retos', colorClass: 'bg-emerald-50 text-emerald-600' }
]
</script>