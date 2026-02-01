<script setup>
import { ref } from 'vue';

// Simulamos los usuarios de tu tabla
const users = ref([
  { uuid: '123-abc', nombre: 'Paul Dev', correo: 'paul@example.com', rol: 'Admin', fecha_creacion: '2025-05-19' },
  { uuid: '456-def', nombre: 'Juan Perez', correo: 'juan@test.com', rol: 'Standard', fecha_creacion: '2025-06-01' },
  { uuid: '789-ghi', nombre: 'Maria Mod', correo: 'maria@logic.com', rol: 'Moderator', fecha_creacion: '2025-06-05' },
]);

const banUser = (uuid) => {
  if(confirm("¿Estás seguro de banear a este usuario?")) {
    console.log("Baneando usuario:", uuid);
    // Aquí iría tu llamada a Axios: api.delete(`/admin/users/${uuid}`)
  }
};

const changeRol = (uuid, nuevoRol) => {
  console.log(`Cambiando rol de ${uuid} a ${nuevoRol}`);
};
</script>

<template>
  <div class="p-8 bg-slate-50 min-h-screen">
    <div class="flex justify-between items-center mb-8">
      <div>
        <h1 class="text-2xl font-black text-slate-800">Gestión de Usuarios</h1>
        <p class="text-slate-500 text-sm">Administra los accesos y roles de la plataforma.</p>
      </div>
      <button class="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-blue-200">
        Exportar Datos
      </button>
    </div>

    <div class="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
      <table class="w-full text-left">
        <thead class="bg-slate-50 border-b border-slate-200">
          <tr>
            <th class="px-6 py-4 text-[11px] font-bold uppercase text-slate-400">Usuario</th>
            <th class="px-6 py-4 text-[11px] font-bold uppercase text-slate-400">Rol</th>
            <th class="px-6 py-4 text-[11px] font-bold uppercase text-slate-400">Registro</th>
            <th class="px-6 py-4 text-[11px] font-bold uppercase text-slate-400 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          <tr v-for="user in users" :key="user.uuid" class="hover:bg-slate-50/50 transition-colors">
            <td class="px-6 py-4">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">
                  {{ user.nombre.charAt(0) }}
                </div>
                <div>
                  <p class="text-sm font-bold text-slate-700">{{ user.nombre }}</p>
                  <p class="text-xs text-slate-400 font-mono">{{ user.correo }}</p>
                </div>
              </div>
            </td>
            <td class="px-6 py-4">
              <span 
                :class="{
                  'bg-purple-100 text-purple-700': user.rol === 'Admin',
                  'bg-blue-100 text-blue-700': user.rol === 'Moderator',
                  'bg-slate-100 text-slate-600': user.rol === 'Standard'
                }"
                class="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider"
              >
                {{ user.rol }}
              </span>
            </td>
            <td class="px-6 py-4 text-sm text-slate-500">
              {{ user.fecha_creacion }}
            </td>
            <td class="px-6 py-4 text-right space-x-2">
              <button @click="changeRol(user.uuid, 'Moderator')" class="p-2 text-slate-400 hover:text-blue-600 transition-colors" title="Editar Rol">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
              </button>
              <button @click="banUser(user.uuid)" class="p-2 text-slate-400 hover:text-red-600 transition-colors" title="Banear">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>