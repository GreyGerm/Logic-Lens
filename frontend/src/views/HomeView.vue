<script setup>
  import SectionHero from '@/components/Home/Main/SectionHero.vue';

</script>
<template>
  <main class="min-h-screen, bg-white">
    <!--Seccion HERO-->
    <SectionHero/>
      <div class="absolute inset-0 z-0 pointer-events-none">
        <canvas ref="canvasRef"></canvas>
      </div>
  </main>
</template>
