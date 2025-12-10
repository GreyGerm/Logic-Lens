<template>
    <div class="hidden md:flex items-center gap-8">
        <RouterLink to="/problems-set" class="text-gray-700 hover:text-blue-600 transition:transition-colors duration-300">
            Problems
        </RouterLink>
        <RouterLink to="/theory" class="text-gray-700 hover:text-blue-600 transition:transition-colors duration-300">
            Theory
        </RouterLink>
        <router-link to="/faq" class="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-300" 
        active-class="text-blue-600"> 
            FAQ 
        </router-link>
        <button class="px-6 py-2 bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            Sign In
        </button>
    </div>
</template>