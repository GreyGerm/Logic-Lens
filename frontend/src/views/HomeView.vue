<script setup>
import {ref, onMounted} from 'vue'
import axios from 'axios';

const mensajeBackend = ref('Conectando con el backend...');

onMounted(async () => {
    try{
        const response = await axios.get('http://localhost:8000/');
        mensajeBackend.value = response.data;   
    } catch (error){
        console.error('Error al conectar con el servidor:', error);
        mensajeBackend.value = 'Error de conexion Asegurate que el servidor este corriendo en el puerto 8000.';
    }
});
</script>

<template>
    <main class="home-view">
        <h1>Conexion Vue y Express</h1>
        <p>
            Estado de la conexion:
            <strong :style="{color: mensajeBackend.includes('ERROR') ? 'red' : 'green'}">
                {{mensajeBackend}}
            </strong>
        </p>
        <div v-if="mensajeBackend === 'Hello!'">
            <p>El frontend de Vue recibió el mensaje "Hello!" del servidor.</p>
        </div>
    </main>
</template>

<style>
.home-view {
  padding: 20px;
}
</style>