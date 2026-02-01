<script setup>
import { RouterView } from 'vue-router';
import HeaderView from '@/components/Home/HeaderComponent.vue';
import FooterView from '@/components/Home/FooterComponent.vue';
</script>

<template>

  <!--Header siempre visible-->
  <HeaderView v-if="!$route.meta.hideNavigation && !$route.path.startsWith('/admin')"/>

  <!--Contenido principal-->
  <main class="grow w-full"> 
    <RouterView/>
  </main>

  <!--Footer Siempre Visible-->
  <FooterView v-if="!$route.meta.hideNavigation"/>
  
</template>
