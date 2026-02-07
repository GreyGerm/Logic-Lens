<template>
  <section class="py-24 bg-white relative overflow-hidden">
    <div class="absolute top-0 right-0 w-125 h-125 bg-indigo-50/50 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>

    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center mb-16">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-50 border border-indigo-100 rounded-full mb-4">
          <span class="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></span>
          <span class="text-indigo-600 font-mono text-xs font-black uppercase tracking-widest">Core Engine</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter">
          Diseñado para <span class="text-indigo-600">ingenieros de élite</span>
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[18rem]">
        
        <div class="md:col-span-2 row-span-1 bg-slate-900 rounded-[2.5rem] p-10 text-white overflow-hidden relative group shadow-2xl shadow-indigo-900/20">
          <div class="absolute top-0 left-0 w-full h-full bg-linear-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          
          <div class="relative z-10 h-full flex flex-col justify-center">
            <div class="bg-indigo-500/20 w-fit p-2 rounded-lg mb-4 border border-indigo-500/30">
               <svg class="w-6 h-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
            </div>
            <h3 class="text-3xl font-black mb-4 tracking-tight">Editor Real-Time</h3>
            <p class="text-slate-400 max-w-sm leading-relaxed font-medium">Escribe, compila y analiza la complejidad espacial y temporal de tus algoritmos al instante.</p>
          </div>

          <div class="absolute -right-4 -bottom-4 bg-slate-800/80 backdrop-blur-xl p-6 rounded-3xl border border-white/10 rotate-[-5deg] group-hover:rotate-0 group-hover:scale-105 transition-all duration-700 hidden lg:block shadow-2xl">
            <div class="flex gap-1.5 mb-4">
              <div class="w-2 h-2 rounded-full bg-red-500/50"></div>
              <div class="w-2 h-2 rounded-full bg-amber-500/50"></div>
              <div class="w-2 h-2 rounded-full bg-emerald-500/50"></div>
            </div>
            <pre class="font-mono text-[11px] text-indigo-300"><code>{{ `while (left <= right) {
  let mid = Math.floor((left + right) / 2);
  if (arr[mid] === target) return mid;
}` }}</code></pre>
          </div>
        </div>

        <div class="bg-linear-to-br from-indigo-600 to-violet-700 rounded-[2.5rem] p-10 text-white flex flex-col justify-end relative overflow-hidden shadow-xl shadow-indigo-200 group">
          <div class="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors"></div>
          <div class="absolute top-8 right-8 w-12 h-12 bg-white/20 rounded-xl backdrop-blur-md flex items-center justify-center">
             <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          </div>
          
          <h3 class="text-xl font-black mb-2">Visualizador Dinámico</h3>
          <p class="text-indigo-100 text-sm font-medium leading-relaxed">Mira cómo mutan tus estructuras paso a paso con animaciones interactivas.</p>
        </div>

        <div class="bg-slate-50 rounded-[2.5rem] p-10 border-2 border-slate-100 flex flex-col justify-center group hover:bg-white hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500">
          <div class="mb-4 text-indigo-600 font-black font-mono text-2xl group-hover:scale-110 transition-transform tracking-tighter flex items-center gap-2">
            <span class="w-8 h-px bg-indigo-200"></span>
            FAANG_READY
          </div>
          <h3 class="text-xl font-black text-slate-900 mb-2">Entrevistas Técnicas</h3>
          <p class="text-slate-500 text-sm font-medium leading-relaxed">Problemas reales de Google, Meta y Amazon curados por ingenieros de la industria.</p>
        </div>

        <div class="md:col-span-2 bg-white rounded-[2.5rem] p-10 border-2 border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8 group hover:border-indigo-100 hover:shadow-2xl hover:shadow-indigo-50 transition-all duration-500 relative overflow-hidden">
          <div class="absolute bottom-0 right-0 w-32 h-32 bg-indigo-50 rounded-tl-[100px] -z-10 translate-y-8 translate-x-8"></div>
          
          <div class="max-w-md">
            <h3 class="text-3xl font-black text-slate-900 mb-4 tracking-tight">Comunidad Activa</h3>
            <p class="text-slate-600 font-medium leading-relaxed">No aprendas solo. Intercambia soluciones, comenta enfoques y mejora tu lógica con miles de desarrolladores.</p>
          </div>
          
          <div class="flex -space-x-4">
            <div v-for="i in 4" :key="i" 
                 class="w-16 h-16 rounded-2xl border-4 border-white shadow-lg flex items-center justify-center font-black text-white text-xl transform group-hover:-translate-y-2 transition-transform duration-300"
                 :style="{ backgroundColor: ['#6366f1', '#8b5cf6', '#ec4899', '#3b82f6'][i-1], transitionDelay: `${i * 50}ms` }">
              {{ ['A', 'J', 'M', 'S'][i-1] }}
            </div>
            <div class="w-16 h-16 rounded-2xl border-4 border-white bg-slate-900 flex items-center justify-center text-white text-xs font-black shadow-xl group-hover:-translate-y-2 transition-transform duration-300 delay-200">
              +9k
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>