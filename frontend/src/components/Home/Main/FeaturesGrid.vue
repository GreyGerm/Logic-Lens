<template>
  <section class="py-24 bg-white">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-blue-600 font-semibold tracking-wide uppercase">¿Por qué Logic Lens?</h2>
        <p class="mt-2 text-4xl font-extrabold text-slate-900">Diseñado para ingenieros de élite</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div class="md:col-span-2 bg-slate-900 rounded-3xl p-8 text-white overflow-hidden relative group">
          <div class="relative z-10">
            <h3 class="text-2xl font-bold mb-4">Editor de Código Real-Time</h3>
            <p class="text-slate-400 max-w-xs">Escribe, compila y testea tus algoritmos con soporte para múltiples lenguajes y análisis de complejidad.</p>
          </div>
          <div class="absolute -right-10 -bottom-10 bg-slate-800 p-4 rounded-xl rotate-3 group-hover:rotate-0 transition-transform duration-500">
             <pre class="text-xs text-blue-400"><code>function solve(n) {<br>  return n * solve(n-1);<br>}</code></pre>
          </div>
        </div>

        <div class="bg-blue-600 rounded-3xl p-8 text-white">
          <h3 class="text-xl font-bold mb-4">Visualizador de Datos</h3>
          <p class="text-blue-100">Mira cómo mutan tus arrays y árboles binarios paso a paso en tiempo real.</p>
        </div>

        <div class="bg-slate-100 rounded-3xl p-8 border border-slate-200">
          <h3 class="text-xl font-bold text-slate-900 mb-4">Preparación FAANG</h3>
          <p class="text-slate-600">Curaduría de problemas específicos utilizados en entrevistas de Google, Amazon y Meta.</p>
        </div>

        <div class="md:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 flex items-center justify-between">
          <div>
            <h3 class="text-2xl font-bold text-slate-900 mb-2">Comunidad Activa</h3>
            <p class="text-slate-600">Comenta soluciones y aprende de los mejores enfoques de la comunidad.</p>
          </div>
          <div class="flex -space-x-2">
            <div v-for="i in 4" :key="i" class="w-12 h-12 rounded-full border-4 border-white bg-slate-300"></div>
            <div class="w-12 h-12 rounded-full border-4 border-white bg-blue-600 flex items-center justify-center text-white text-xs">+99</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>