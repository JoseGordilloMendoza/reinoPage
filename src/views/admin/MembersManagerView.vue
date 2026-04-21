<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <h2 class="text-2xl font-bold text-slate-800">Directorio CRM</h2>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div v-if="loading" class="p-12 text-center text-slate-500">Cargando directorio...</div>
      <div v-else class="overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-200">
          <thead class="bg-slate-50">
            <tr>
              <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Registro</th>
              <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre</th>
              <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Rol</th>
              <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Teléfono</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-slate-200">
            <tr v-for="perfil in profiles" :key="perfil.id" class="hover:bg-slate-50">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                {{ new Date(perfil.fecha_registro).toLocaleDateString() }}
              </td>
              <td class="px-6 py-4 text-sm font-bold text-slate-900">{{ perfil.nombre }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <span v-if="perfil.rol === 'admin'" class="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold">Administrador</span>
                <span v-else class="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold">Visitante</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{{ perfil.whatsapp || 'No provisto' }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
                <button @click="deleteProfile(perfil.id)" class="text-red-500 hover:text-red-700 font-semibold" :disabled="perfil.rol === 'admin'" :class="{'opacity-50 cursor-not-allowed': perfil.rol === 'admin'}">
                  Eliminar
                </button>
              </td>
            </tr>
            <tr v-if="profiles.length === 0">
              <td colspan="5" class="px-6 py-12 text-center text-slate-500">No hay contactos registrados.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '@/services/supabase'

const profiles = ref([])
const loading = ref(true)

const fetchProfiles = async () => {
  loading.value = true
  const { data, error } = await supabase.from('profiles').select('*').order('fecha_registro', { ascending: false })
  if (!error) profiles.value = data || []
  loading.value = false
}

const deleteProfile = async (id) => {
  if (confirm('¿Eliminar contacto CRM de la base de datos?')) {
    const { error } = await supabase.from('profiles').delete().eq('id', id)
    if (!error) fetchProfiles()
  }
}

onMounted(() => fetchProfiles())
</script>
