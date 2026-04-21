<template>
  <div class="space-y-8 animate-[fade-in-up_0.6s_ease-out_forwards]">
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <h2 class="text-3xl font-extrabold text-brand-on-surface">Gestor de Prédicas</h2>
      <button @click="toggleForm" class="bg-gradient-to-r from-brand-primary to-brand-primary-container hover:from-black hover:to-black text-white px-6 py-3 rounded-[1rem] font-bold transition-all duration-300 shadow-[0_10px_20px_-5px_rgba(121,89,0,0.3)] hover:shadow-lg flex items-center gap-2">
        <svg v-if="!showForm" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
        <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        {{ showForm ? 'Cancelar' : 'Nueva Prédica' }}
      </button>
    </div>

    <!-- Formulario agregar / editar -->
    <div v-if="showForm" class="bg-brand-surface-lowest p-8 md:p-10 rounded-[1.5rem] shadow-[0_20px_40px_-5px_rgba(121,89,0,0.05)] border border-brand-outline-variant/30 animate-[fade-in-up_0.4s_ease-out_both]">
      <h3 class="text-xl font-bold mb-8 text-brand-on-surface flex items-center gap-2">
        <span class="w-2 h-6 rounded-full bg-brand-primary"></span>
        {{ editMode ? 'Editar Prédica' : 'Agregar Nueva Prédica' }}
      </h3>
      <form @submit.prevent="saveSermon" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">Título del Mensaje</label>
            <input v-model="form.titulo" type="text" required class="w-full bg-brand-surface-low border border-brand-outline-variant/50 rounded-[1rem] px-5 py-3 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all placeholder:text-brand-on-surface-variant/50">
          </div>
          <div>
            <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">Pastor / Orador</label>
            <input v-model="form.pastor" type="text" required class="w-full bg-brand-surface-low border border-brand-outline-variant/50 rounded-[1rem] px-5 py-3 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all placeholder:text-brand-on-surface-variant/50">
          </div>
          <div class="md:col-span-2">
            <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">Enlace de Youtube o Audio URL</label>
            <input v-model="form.media_url" type="url" class="w-full bg-brand-surface-low border border-brand-outline-variant/50 rounded-[1rem] px-5 py-3 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all placeholder:text-brand-on-surface-variant/50" placeholder="https://youtube.com/watch?v=...">
          </div>
          <div class="md:col-span-2">
            <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">Descripción Breve</label>
            <textarea v-model="form.descripcion" rows="3" class="w-full bg-brand-surface-low border border-brand-outline-variant/50 rounded-[1rem] px-5 py-3 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all placeholder:text-brand-on-surface-variant/50" placeholder="Resumen o tema central de la prédica..."></textarea>
          </div>
        </div>
        <div class="flex justify-end pt-4">
          <button type="submit" :disabled="saving" class="bg-brand-on-surface text-brand-surface-lowest px-10 py-3 rounded-[1rem] font-bold hover:bg-black disabled:bg-brand-outline-variant transition-all hover:shadow-lg hover:-translate-y-0.5">
            {{ saving ? 'Procesando...' : (editMode ? 'Actualizar Prédica' : 'Publicar Prédica') }}
          </button>
        </div>
      </form>
    </div>

    <!-- Tabla -->
    <div class="bg-brand-surface-lowest rounded-[1.5rem] shadow-[0_20px_40px_-5px_rgba(121,89,0,0.03)] border border-brand-outline-variant/20 overflow-hidden">
      <div v-if="loading" class="p-16 text-center text-brand-on-surface-variant flex flex-col items-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-4 border-brand-primary mb-4"></div>
        <span class="font-bold">Cargando prédicas...</span>
      </div>
      
      <div v-else class="overflow-x-auto">
        <table class="min-w-full divide-y divide-brand-outline-variant/20">
          <thead class="bg-brand-surface-low/50">
            <tr>
              <th scope="col" class="px-8 py-5 text-left text-xs font-black text-brand-on-surface-variant uppercase tracking-widest">Fecha Pub.</th>
              <th scope="col" class="px-8 py-5 text-left text-xs font-black text-brand-on-surface-variant uppercase tracking-widest">Título de Prédica</th>
              <th scope="col" class="px-8 py-5 text-left text-xs font-black text-brand-on-surface-variant uppercase tracking-widest">Pastor</th>
              <th scope="col" class="px-8 py-5 text-right text-xs font-black text-brand-on-surface-variant uppercase tracking-widest">Acciones</th>
            </tr>
          </thead>
          <tbody class="bg-brand-surface-lowest divide-y divide-brand-outline-variant/10">
            <tr v-for="sermon in sermons" :key="sermon.id" class="hover:bg-brand-surface-low/30 transition-colors group">
              <td class="px-8 py-6 whitespace-nowrap text-sm text-brand-on-surface-variant font-semibold">
                {{ new Date(sermon.fecha_publicacion).toLocaleDateString('es-PE', { day:'2-digit', month:'short', year:'numeric'}) }}
              </td>
              <td class="px-8 py-6 text-base font-bold text-brand-on-surface group-hover:text-brand-primary transition-colors">{{ sermon.titulo }}</td>
              <td class="px-8 py-6 whitespace-nowrap text-sm text-brand-on-surface-variant font-medium">{{ sermon.pastor }}</td>
              <td class="px-8 py-6 whitespace-nowrap text-right text-sm">
                <button @click="editSermon(sermon)" class="text-blue-500 hover:text-blue-700 font-bold transition-colors mr-4 hover:underline">Editar</button>
                <button @click="deleteSermon(sermon.id)" class="text-red-500 hover:text-red-700 font-bold transition-colors hover:underline">Eliminar</button>
              </td>
            </tr>
            <tr v-if="sermons.length === 0">
              <td colspan="4" class="px-8 py-20 text-center text-brand-on-surface-variant font-medium">
                No hay prédicas registradas. Haz clic en "Nueva Prédica" para comenzar.
              </td>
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

const sermons = ref([])
const loading = ref(true)
const showForm = ref(false)
const saving = ref(false)
const editMode = ref(false)
const selectedId = ref(null)

const form = ref({ titulo: '', pastor: '', media_url: '', descripcion: '' })

const resetForm = () => {
  form.value = { titulo: '', pastor: '', media_url: '', descripcion: '' }
  editMode.value = false
  selectedId.value = null
}

const toggleForm = () => {
  if (showForm.value) { showForm.value = false; resetForm() }
  else showForm.value = true
}

const fetchSermons = async () => {
  loading.value = true
  try {
    const { data, error } = await supabase.from('sermons').select('*').order('fecha_publicacion', { ascending: false })
    if (!error) sermons.value = data || []
  } catch (err) {
    console.error(err)
  } finally {
    loading.value = false
  }
}

const saveSermon = async () => {
  saving.value = true
  try {
    if (editMode.value) {
      const { error } = await supabase.from('sermons').update(form.value).eq('id', selectedId.value)
      if (error) throw error
    } else {
      const { error } = await supabase.from('sermons').insert([form.value])
      if (error) throw error
    }
    showForm.value = false
    resetForm()
    await fetchSermons()
  } catch (err) {
    alert('Error guardando en la BD: ' + err.message)
  } finally {
    saving.value = false
  }
}

const editSermon = (sermon) => {
  editMode.value = true
  selectedId.value = sermon.id
  form.value = { titulo: sermon.titulo, pastor: sermon.pastor, media_url: sermon.media_url || '', descripcion: sermon.descripcion || '' }
  showForm.value = true
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const deleteSermon = async (id) => {
  if (confirm('¿Eliminar esta prédica definitivamente?')) {
    const { error } = await supabase.from('sermons').delete().eq('id', id)
    if (!error) await fetchSermons()
    else alert('Error: ' + error.message)
  }
}

onMounted(() => { fetchSermons() })
</script>
