<template>
  <Transition name="fade">
    <div v-if="loadingState.isLoading" class="loader-overlay">
      <div class="loader-container">
        <div class="spinner"></div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { loadingState } from '@/utils/loadingState';
</script>

<style scoped>
.loader-overlay {
  /* Posicionamiento absoluto respecto a la ventana (viewport) */
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  
  /* Estética gris moderna */
  background-color: rgba(243, 244, 246, 0.7); /* Gris muy claro con transparencia */
  backdrop-filter: blur(12px) saturate(180%); /* Desenfoque más profundo y limpio */
  
  display: flex;
  align-items: center;
  justify-content: center;
  
  /* Asegura que esté por encima de headers, modales y cualquier otro elemento */
  z-index: 99999;
  pointer-events: all; /* Bloquea clics en el fondo mientras carga */
}

.spinner {
  width: 44px;
  height: 44px;
  border: 3px solid rgba(0, 0, 0, 0.1); /* Anillo base casi invisible */
  border-top: 3px solid #374151; /* Gris oscuro "charcoal" para el giro */
  border-radius: 50%;
  animation: spin 0.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Transición suave */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>