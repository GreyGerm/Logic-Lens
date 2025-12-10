<script setup>
  /**
 * @fileoverview App.vue es el componente de layout principal de la aplicación
 * Define la estructura global con el header, main, footer y maneja el enrutamiento
 */

 //Importaciones necesarias para el App.vue
import { RouterView } from 'vue-router';
import HeaderView from '@/components/Home/HeaderComponent.vue';
import FooterView from '@/components/Home/FooterComponent.vue';
</script>

<template>
  <div class="min-h-screen flex flex-col">

    <!--Header siempre visible-->
    <HeaderView/>

    <!--Contenido principal-->
    <main class="grow"> 
      <RouterView/>
    </main>

    <!--Footer Siempre Visible-->
    <FooterView/>
  </div>
</template>

<style scoped>
</style>
