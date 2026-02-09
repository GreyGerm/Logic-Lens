<template>
  <div class="legal-container">
    <aside class="sidebar">
      <h3>Contenido</h3>
      <ul>
        <li v-for="section in data.sections" :key="section.id">
          <a :href="'#' + section.id">{{ section.title }}</a>
        </li>
      </ul>
    </aside>

    <main class="content">
      <h1>{{ data.title }}</h1>
      <p class="last-updated">Última actualización: {{ data.lastUpdated }}</p>

      <section v-for="section in data.sections" :key="section.id" :id="section.id">
        <h2>{{ section.title }}</h2>
        <p>{{ section.content }}</p>
      </section>
    </main>
  </div>
</template>

<script setup>
import { termsAndConditions } from '../utils/legalData';
// Aquí podrías usar una prop para decidir si mostrar términos o privacidad
const data = termsAndConditions; 
</script>

<style scoped>

html {
  scroll-behavior: smooth;
}

.sidebar a {
  transition: all 0.2s ease;
  border-left: 2px solid transparent;
  padding-left: 10px;
}

/* Para que el contenido no quede pegado al borde en móviles */
.content section {
  margin-bottom: 60px;
}


.legal-container {
  display: flex;
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
  gap: 40px;
}

.sidebar {
  width: 250px;
  position: sticky;
  top: 20px;
  height: fit-content;
}

.sidebar ul {
  list-style: none;
  padding: 0;
}

.sidebar a {
  text-decoration: none;
  color: #666;
  display: block;
  padding: 8px 0;
  font-size: 0.9rem;
}

.sidebar a:hover {
  color: #42b883;
}

.content {
  flex: 1;
  line-height: 1.6;
  color: #2c3e50;
}

h1 { font-size: 2.5rem; margin-bottom: 10px; }
h2 { margin-top: 30px; border-bottom: 1px solid #eee; padding-bottom: 10px; }
.last-updated { color: #999; font-style: italic; margin-bottom: 40px; }

@media (max-width: 768px) {
  .legal-container { flex-direction: column; }
  .sidebar { display: none; } /* Ocultar sidebar en móviles */
}
</style>