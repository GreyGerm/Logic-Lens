<template>
  <div class="min-h-screen bg-gray-50 py-12 px-4">
    <div class="max-w-4xl mx-auto">
      <header class="flex justify-between items-center mb-8">
        <div>
          <h1 class="text-3xl font-bold text-slate-900">Foro de Comunidad</h1>
          <p class="text-slate-500">Discute algoritmos y comparte soluciones con otros desarrolladores.</p>
        </div>
        <button class="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-all">
          Nueva Discusión
        </button>
      </header>

      <div class="space-y-4">
        <div v-for="n in 3" :key="n" class="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <div class="flex justify-between items-start">
            <div>
              <span class="text-xs font-bold text-blue-600 uppercase tracking-widest">Algoritmos</span>
              <h3 class="text-lg font-bold text-slate-800 mt-1">¿Cómo optimizar una búsqueda en grafos con pesos negativos?</h3>
              <p class="text-sm text-slate-500 mt-2 line-clamp-1">Estoy intentando implementar Dijkstra pero me di cuenta que no funciona con pesos negativos...</p>
            </div>
            <div class="text-right">
              <span class="block text-xl font-bold text-slate-700">12</span>
              <span class="text-xs text-slate-400 uppercase">Respuestas</span>
            </div>
          </div>
          <div class="mt-4 pt-4 border-t border-gray-50 flex items-center gap-3 text-xs text-slate-400">
            <div class="w-6 h-6 rounded-full bg-slate-200"></div>
            <span>Publicado por <strong>User_{{n}}</strong></span>
            <span>•</span>
            <span>Hace 2 horas</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>