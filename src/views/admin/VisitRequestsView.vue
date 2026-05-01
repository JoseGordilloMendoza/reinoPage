<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <div>
        <h2 class="text-2xl font-bold text-slate-800">Solicitudes de Visita</h2>
        <p class="text-sm text-slate-500 mt-1">Personas que quieren visitarnos desde la web.</p>
      </div>
      <div class="flex items-center gap-3">
        <span class="text-sm font-bold text-slate-500">{{ pendingCount }} pendientes</span>
        <select v-model="filterEstado" class="text-sm border border-slate-200 rounded-xl px-4 py-2 font-semibold text-slate-700 focus:ring-2 focus:ring-brand-primary/20 outline-none">
          <option value="todos">Todos</option>
          <option value="pendiente">🟡 Pendientes</option>
          <option value="contactado">🔵 Contactados</option>
          <option value="asistió">🟢 Asistieron</option>
        </select>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div v-if="loading" class="p-12 text-center text-slate-500">Cargando solicitudes...</div>
      
      <div v-else-if="filtered.length === 0" class="p-12 text-center text-slate-400">
        <svg class="w-12 h-12 mx-auto mb-3 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/></svg>
        <p class="font-medium">No hay solicitudes {{ filterEstado !== 'todos' ? 'con ese estado' : '' }}.</p>
      </div>

      <div v-else class="divide-y divide-slate-100">
        <div v-for="req in filtered" :key="req.id" class="p-5 hover:bg-slate-50/50 transition-colors">
          <div class="flex flex-col md:flex-row md:items-center gap-4">
            
            <!-- Info principal -->
            <div class="flex-grow min-w-0">
              <div class="flex items-center gap-3 mb-1">
                <h3 class="font-bold text-slate-900 text-lg truncate">{{ req.nombre }}</h3>
                <span class="flex-shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider"
                  :class="estadoBadge(req.estado)">
                  {{ req.estado || 'pendiente' }}
                </span>
              </div>
              <div class="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                <span v-if="req.whatsapp" class="flex items-center gap-1">
                  <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
                  {{ req.whatsapp }}
                </span>
                <span class="flex items-center gap-1">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                  {{ req.cuando || 'Sin especificar' }}
                </span>
                <span class="flex items-center gap-1 text-slate-400">
                  {{ formatDate(req.created_at) }}
                </span>
              </div>
              <p v-if="req.mensaje" class="text-sm text-slate-600 mt-2 bg-slate-50 p-3 rounded-lg border border-slate-100 italic">"{{ req.mensaje }}"</p>
            </div>

            <!-- Acciones -->
            <div class="flex items-center gap-2 flex-shrink-0">
              <button v-if="req.estado !== 'contactado'" @click="updateEstado(req.id, 'contactado')" 
                class="px-4 py-2 rounded-lg bg-blue-50 text-blue-600 text-sm font-bold hover:bg-blue-100 transition-colors" title="Marcar como contactado">
                📞 Contactado
              </button>
              <button v-if="req.estado !== 'asistió'" @click="markAsAttended(req)" 
                class="px-4 py-2 rounded-lg bg-green-50 text-green-600 text-sm font-bold hover:bg-green-100 transition-colors" title="Asistió → crear en directorio">
                ✅ Asistió
              </button>
              <button @click="deleteRequest(req.id)" 
                class="px-3 py-2 rounded-lg bg-red-50 text-red-500 text-sm font-bold hover:bg-red-100 transition-colors" title="Eliminar">
                🗑️
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { supabase } from '@/services/supabase'

const requests = ref([])
const loading = ref(true)
const filterEstado = ref('todos')

const fetchRequests = async () => {
  loading.value = true
  const { data, error } = await supabase
    .from('visit_requests')
    .select('*')
    .order('created_at', { ascending: false })
  if (!error) requests.value = data || []
  loading.value = false
}

const filtered = computed(() => {
  if (filterEstado.value === 'todos') return requests.value
  return requests.value.filter(r => (r.estado || 'pendiente') === filterEstado.value)
})

const pendingCount = computed(() => requests.value.filter(r => !r.estado || r.estado === 'pendiente').length)

const estadoBadge = (estado) => {
  switch (estado) {
    case 'contactado': return 'bg-blue-100 text-blue-700'
    case 'asistió': return 'bg-green-100 text-green-700'
    default: return 'bg-amber-100 text-amber-700'
  }
}

const updateEstado = async (id, estado) => {
  const { error } = await supabase.from('visit_requests').update({ estado }).eq('id', id)
  if (!error) {
    const req = requests.value.find(r => r.id === id)
    if (req) req.estado = estado
  }
}

/** Marca como asistió + crea perfil en directorio CRM */
const markAsAttended = async (req) => {
  // 1. Actualizar estado
  await supabase.from('visit_requests').update({ estado: 'asistió' }).eq('id', req.id)
  
  // 2. Crear perfil en directorio (si no existe ya por whatsapp)
  const { data: existing } = await supabase
    .from('profiles')
    .select('id')
    .eq('nombre', req.nombre)
    .maybeSingle()

  if (!existing) {
    await supabase.from('profiles').insert([{
      nombre: req.nombre,
      whatsapp: req.whatsapp || null,
      rol: 'visitante',
      fecha_registro: new Date().toISOString()
    }])
  }
  
  // 3. Refrescar lista
  const found = requests.value.find(r => r.id === req.id)
  if (found) found.estado = 'asistió'
}

const deleteRequest = async (id) => {
  if (!confirm('¿Eliminar esta solicitud?')) return
  const { error } = await supabase.from('visit_requests').delete().eq('id', id)
  if (!error) requests.value = requests.value.filter(r => r.id !== id)
}

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

onMounted(() => fetchRequests())
</script>
