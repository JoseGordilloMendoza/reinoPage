<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <h2 class="text-2xl font-bold text-slate-800">Peticiones de Oración</h2>
    </div>

    <!-- Tabla -->
    <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div v-if="loading" class="p-12 text-center text-slate-500">Cargando oraciones...</div>
      <div v-else class="overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-200">
          <thead class="bg-slate-50">
            <tr>
              <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Fecha</th>
              <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Solicitante</th>
              <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Petición</th>
              <th scope="col" class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Estado</th>
              <th scope="col" class="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-slate-200">
            <tr v-for="req in requests" :key="req.id" class="hover:bg-slate-50" :class="{'bg-slate-50 opacity-60': req.estado === 'orado'}">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                {{ new Date(req.fecha_creacion).toLocaleDateString() }}
              </td>
              <td class="px-6 py-4 text-sm font-bold text-slate-900">
                {{ req.solicitante }}
                <span v-if="req.es_privado" class="ml-2 text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full">Privado</span>
              </td>
              <td class="px-6 py-4 text-sm text-slate-600">{{ req.peticion }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <span v-if="req.estado === 'pendiente'" class="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-semibold">Pendiente</span>
                <span v-else class="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold">Orado</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
                <button v-if="req.estado === 'pendiente'" @click="markAsPrayed(req.id)" class="text-blue-600 hover:text-blue-800 font-semibold mr-4">Marcar Orado</button>
                <button @click="deleteRequest(req.id)" class="text-red-500 hover:text-red-700 font-semibold">Eliminar</button>
              </td>
            </tr>
            <tr v-if="requests.length === 0">
              <td colspan="5" class="px-6 py-12 text-center text-slate-500">Ninguna petición de oración encontrada.</td>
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

const requests = ref([])
const loading = ref(true)

const fetchRequests = async () => {
  loading.value = true
  const { data, error } = await supabase.from('prayer_requests').select('*').order('fecha_creacion', { ascending: false })
  if (!error) requests.value = data || []
  loading.value = false
}

const markAsPrayed = async (id) => {
  const { error } = await supabase.from('prayer_requests').update({ estado: 'orado' }).eq('id', id)
  if (!error) fetchRequests()
}

const deleteRequest = async (id) => {
  if (confirm('Eliminar esta petición?')) {
    const { error } = await supabase.from('prayer_requests').delete().eq('id', id)
    if (!error) fetchRequests()
  }
}

onMounted(() => fetchRequests())
</script>
