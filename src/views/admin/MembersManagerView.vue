<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <div>
        <h2 class="text-2xl font-bold text-slate-800">Miembros de la iglesia</h2>
        <p class="text-sm text-slate-500 mt-1">{{ profiles.length }} contactos registrados</p>
      </div>
      <div class="flex items-center gap-3">
        <!-- Buscador -->
        <div class="relative">
          <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          <input v-model="search" type="text" placeholder="Buscar..." class="pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 outline-none w-48">
        </div>
        <!-- Filtro por rol -->
        <select v-model="filterRol" class="text-sm border border-slate-200 rounded-xl px-4 py-2 font-semibold text-slate-700 focus:ring-2 focus:ring-brand-primary/20 outline-none">
          <option value="todos">Todos</option>
          <option value="miembro">Miembros</option>
          <option value="visitante">Visitantes</option>
          <option value="admin">Admins</option>
        </select>
        <!-- Botón agregar -->
        <button @click="showAddModal = true" class="bg-brand-primary hover:bg-brand-primary-container text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm transition-colors flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 4v16m8-8H4"/></svg>
          Agregar
        </button>
      </div>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div v-if="loading" class="p-12 text-center text-slate-500">Cargando directorio...</div>
      <div v-else class="overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-200">
          <thead class="bg-slate-50">
            <tr>
              <th class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre</th>
              <th class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Rol</th>
              <th class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">WhatsApp</th>
              <th class="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Registrado</th>
              <th class="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-slate-100">
            <tr v-for="p in filtered" :key="p.id" class="hover:bg-slate-50/50 transition-colors">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm text-white" 
                    :class="p.rol === 'admin' ? 'bg-indigo-500' : p.rol === 'miembro' ? 'bg-brand-primary' : 'bg-slate-400'">
                    {{ p.nombre?.charAt(0)?.toUpperCase() || '?' }}
                  </div>
                  <span class="font-bold text-slate-900">{{ p.nombre }}</span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <select :value="p.rol" @change="updateRol(p.id, $event.target.value)" 
                  class="text-xs font-bold rounded-lg px-3 py-1.5 border-0 cursor-pointer"
                  :class="p.rol === 'admin' ? 'bg-indigo-100 text-indigo-700' : p.rol === 'miembro' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'"
                  :disabled="p.rol === 'admin'">
                  <option value="visitante">Visitante</option>
                  <option value="miembro">Miembro</option>
                  <option value="admin">Admin</option>
                </select>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                <a v-if="p.whatsapp" :href="'https://wa.me/' + p.whatsapp.replace(/[^0-9]/g, '')" target="_blank" class="text-green-600 hover:underline font-medium">
                  {{ p.whatsapp }}
                </a>
                <span v-else class="text-slate-400">—</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                {{ formatDate(p.fecha_registro) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right">
                <button @click="deleteProfile(p.id)" 
                  class="text-red-400 hover:text-red-600 transition-colors p-1" 
                  :disabled="p.rol === 'admin'" 
                  :class="{'opacity-30 cursor-not-allowed': p.rol === 'admin'}"
                  title="Eliminar">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              </td>
            </tr>
            <tr v-if="filtered.length === 0">
              <td colspan="5" class="px-6 py-12 text-center text-slate-400 font-medium">No se encontraron contactos.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal Agregar Contacto -->
    <Teleport to="body">
      <transition name="fade">
        <div v-if="showAddModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="showAddModal = false"></div>
          <div class="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 animate-[fade-in-up_0.3s_ease-out]">
            <h3 class="text-xl font-bold text-slate-800 mb-6">Agregar Contacto</h3>
            <form @submit.prevent="addProfile" class="space-y-4">
              <div>
                <label class="block text-sm font-bold text-slate-600 mb-1.5">Nombre *</label>
                <input v-model="newProfile.nombre" type="text" required placeholder="Nombre completo" class="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary/20 outline-none">
              </div>
              <div>
                <label class="block text-sm font-bold text-slate-600 mb-1.5">WhatsApp</label>
                <input v-model="newProfile.whatsapp" type="tel" placeholder="+51 999 999 999" class="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary/20 outline-none">
              </div>
              <div>
                <label class="block text-sm font-bold text-slate-600 mb-1.5">Rol</label>
                <select v-model="newProfile.rol" class="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary/20 outline-none">
                  <option value="visitante">Visitante</option>
                  <option value="miembro">Miembro</option>
                </select>
              </div>
              <div class="flex gap-3 pt-2">
                <button type="button" @click="showAddModal = false" class="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50 transition-colors">Cancelar</button>
                <button type="submit" :disabled="addingProfile" class="flex-1 py-3 rounded-xl bg-brand-primary text-white font-bold text-sm hover:bg-brand-primary-container transition-colors shadow-sm disabled:opacity-50">
                  {{ addingProfile ? 'Guardando...' : 'Guardar' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { supabase } from '@/services/supabase'

const profiles = ref([])
const loading = ref(true)
const search = ref('')
const filterRol = ref('todos')
const showAddModal = ref(false)
const addingProfile = ref(false)
const newProfile = ref({ nombre: '', whatsapp: '', rol: 'visitante' })

const fetchProfiles = async () => {
  loading.value = true
  const { data, error } = await supabase.from('profiles').select('*').order('fecha_registro', { ascending: false })
  if (!error) profiles.value = data || []
  loading.value = false
}

const filtered = computed(() => {
  let result = profiles.value
  if (filterRol.value !== 'todos') {
    result = result.filter(p => p.rol === filterRol.value)
  }
  if (search.value) {
    const q = search.value.toLowerCase()
    result = result.filter(p => 
      (p.nombre && p.nombre.toLowerCase().includes(q)) ||
      (p.whatsapp && p.whatsapp.includes(q))
    )
  }
  return result
})

const addProfile = async () => {
  if (!newProfile.value.nombre) return
  addingProfile.value = true
  const { error } = await supabase.from('profiles').insert([{
    nombre: newProfile.value.nombre,
    whatsapp: newProfile.value.whatsapp || null,
    rol: newProfile.value.rol,
    fecha_registro: new Date().toISOString()
  }])
  if (!error) {
    await fetchProfiles()
    showAddModal.value = false
    newProfile.value = { nombre: '', whatsapp: '', rol: 'visitante' }
  }
  addingProfile.value = false
}

const updateRol = async (id, newRol) => {
  const { error } = await supabase.from('profiles').update({ rol: newRol }).eq('id', id)
  if (!error) {
    const p = profiles.value.find(x => x.id === id)
    if (p) p.rol = newRol
  }
}

const deleteProfile = async (id) => {
  if (!confirm('¿Eliminar este contacto del directorio?')) return
  const { error } = await supabase.from('profiles').delete().eq('id', id)
  if (!error) profiles.value = profiles.value.filter(p => p.id !== id)
}

const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('es-PE', { day: '2-digit', month: 'short', year: 'numeric' })
}

onMounted(() => fetchProfiles())
</script>

<style scoped>
.fade-enter-active { transition: all 0.3s ease-out; }
.fade-leave-active { transition: all 0.2s ease-in; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
