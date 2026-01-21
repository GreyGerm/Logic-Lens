<template>
    <!--Vista de escritorio del Header-->
    <div class="hidden md:flex items-center gap-8">
        
        <RouterLink to="/problems-set" class="text-gray-800 hover:text-blue-600 transition:transition-colors duration-300">
            Problemas
        </RouterLink>
        <RouterLink to="/theory" class="text-gray-800 hover:text-blue-600 transition:transition-colors duration-300">
            Teoría
        </RouterLink>
        <RouterLink to="/faq" class="text-gray-800 hover:text-blue-600 font-medium transition-colors duration-300" 
        active-class="text-blue-600"> 
            FAQ 
        </RouterLink>
        <RouterLink to="/auth" class="px-6 py-2 text-gray-800 font-semibold rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            Iniciar Sesion
        </RouterLink>
    </div>
</template>