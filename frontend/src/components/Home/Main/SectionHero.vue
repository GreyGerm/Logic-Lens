<script setup>
    import {ref, onMounted} from 'vue';

    const texto = "Bienvenido a Logic Lens";
    const textoEscrito = ref('');
    const velocidadEscritura = 40;

    const Escritor = (index=0) =>{
        if(index<texto.length){
            textoEscrito.value += texto.charAt(index);  
        }
        setTimeout(() => {
            Escritor(index+1);
        }, velocidadEscritura);        
    }

    onMounted(()=>{
        Escritor();
    });

</script>

<template>
    <section class="relative overflow-hidden bg-linear-to-br from-blue-50 to bg-pink-50 pt-12 md:pt-24 pb-12 md:pb-24">
      <span class="text-5xl font-semibold font-[helvetica] tracking-wide block text-center pb-10 md:pb-20 z-20">
        {{ textoEscrito }}
      </span>
      <div class="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div class="space-y-8 order-2 lg:order-1">
            
            <div class="space-y-4 flex flex-col  items-center">
              
              <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold z-20 text-gray-900 leading-tight self-start">
                Aprende sobre 
                <span class="text-transparent z-20 bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">estructuras de datos</span>
                y
                <span class="text-transparent z-20 bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">algoritmos</span>
              </h1>
              <p class="text-lg z-20 text-gray-600 leading-relaxed self-start">
                Aqui aprenderas las estructuras de datos basicas y los algoritmos mas populares mediante lecciones interactivas,
                 resolviendo ejercicios y construyendo una gran base en los fundamentos de la programacion.
              </p>
            </div>
            <div class="flex flex-col sm:flex-row gap-4">
              <router-link
                to="/theory"
                class="inline-block px-8 py-4 bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-center"
              >
                Comienza tu aprendizaje
              </router-link>
              <router-link
                to="/problem-set"
                class="inline-block px-8 py-4 border-2 border-gray-300 text-gray-800 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors duration-300 text-center"
              >
                Practica algunos problemas
              </router-link>
            </div>
            <div class="flex items-center gap-8 pt-8">
              <div class="flex items-center gap-2">
                <span class="text-3xl font-bold text-blue-600">10+</span>
                <p class="text-sm text-gray-600">Learning Resources</p>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-3xl font-bold text-purple-600">100+</span>
                <p class="text-sm text-gray-600">Practice Problems</p>
              </div>
            </div>
          </div>
          <div class="order-1 lg:order-2 flex justify-center">
            <div class="relative w-full max-w-md">
              <div class="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-3xl blur-3xl opacity-20"></div>
              <div class="relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 border border-blue-200">
                <div class="space-y-4">
                  <div class="flex justify-between items-center">
                    <div class="w-12 h-12 bg-blue-600 rounded-lg"></div>
                    <div class="w-8 h-8 bg-purple-600 rounded-full"></div>
                  </div>
                  <div class="space-y-2">
                    <div class="h-3 bg-gray-300 rounded w-3/4"></div>
                    <div class="h-3 bg-gray-300 rounded w-2/3"></div>
                    <div class="h-3 bg-gray-300 rounded w-4/5"></div>
                  </div>
                  <div class="grid grid-cols-2 gap-4 pt-8">
                    <div class="bg-white rounded-lg p-4 border border-blue-200">
                      <div class="h-4 bg-gray-300 rounded mb-2"></div>
                      <div class="h-3 bg-gray-200 rounded"></div>
                    </div>
                    <div class="bg-white rounded-lg p-4 border border-purple-200">
                      <div class="h-4 bg-gray-300 rounded mb-2"></div>
                      <div class="h-3 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
</template>