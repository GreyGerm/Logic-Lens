<script setup lang="ts">
defineProps<{ modelValue: string }>();
defineEmits(['update:modelValue']);
</script>

<template>
  <section class="pt-16 pb-12 px-4 text-center border-slate-200">
    <h1 class="text-4xl font-bold mb-8">Teoría y documentación</h1>
    <div class="max-w-2xl mx-auto bg-white flex items-center px-4 py-3 rounded-xl border border-slate-200 shadow-sm">
      <input 
        :value="modelValue"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        placeholder="Buscar conceptos..."
        class="flex-1 outline-none text-lg"
      />
    </div>
  </section>
</template>