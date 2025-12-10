<script setup>
import { RouterView } from 'vue-router';
import HeaderView from '@/components/Home/HeaderComponent.vue';
import FooterView from '@/components/Home/FooterComponent.vue';
</script>

<template>
  <body class="min-h-screen flex flex-col">
    <HeaderView/>
    <!--main content-->
    <main class="grow"> 
      <RouterView/>
    </main>
    <FooterView/>
  </body>
</template>

<style scoped>
</style>
