<script setup>
  import {ref, onMounted} from 'vue';

  //variables para texto escrito en pantalla
  const texto = "Bienvenido a Logic Lens";
  const textoEscrito = ref('');
  const velocidadEscritura = 40;

  //escritor del texto
  const Escritor = (index=0) =>{
    //si index no tiene la longitud del texto, va agregandole al texto escrito
    if(index<texto.length){
      textoEscrito.value += texto.charAt(index);  
    
      setTimeout(() => Escritor(index+1), velocidadEscritura);
    }
  }
  
  onMounted(()=>{
      Escritor();
  });

</script>

<template>
  <section class="overflow-hidden bg-linear-to-br from-blue-50 to bg-pink-50 py-12 md:py-24 px-4">

    <!-- Texto de bienvenida -->
    <header class="text-center mb-16">
      <span class="text-3xl md:text-5xl font-bold tracking-tight text-center text-gray-900">
        {{ textoEscrito }}
      </span>
    </header>

    <div class="mx-auto max-w-7xl grid lg:grid-cols-1 gap-1 items center px-4 md:px-6 lg:px-8">
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <div class="space-y-8 order-2 lg:order-1">
          
          <div class="space-y-4 flex flex-col  items-center">
            
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold z-20 text-gray-900 leading-tight self-start">
              Aprende sobre 
              <span class="text-transparent z-20 bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">estructuras de datos</span>
              y
              <span class="text-transparent z-20 bg-clip-text bg-linear-to-r from-blue-600 to-purple-600">algoritmos</span>
            </h1>
            <br>
            <p class="text-lg z-20 text-gray-600 leading-relaxed self-start">
              Aqui aprenderas las estructuras de datos basicas y los algoritmos mas populares mediante lecciones interactivas,
                resolviendo ejercicios y construyendo una gran base en los fundamentos de la programacion.
            </p>
          </div>
          <div class="flex flex-col sm:flex-row gap-4">
            <router-link
              to="/theory"
              class="inline-block px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 text-center"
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
              <p class="text-sm text-gray-600">Recursos de aprendizaje</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-3xl font-bold text-purple-600">50+</span>
              <p class="text-sm text-gray-600">Problemas practicos</p>
            </div>
          </div>
        </div>
        
        
      </div>
    </div>
  </section>
</template>