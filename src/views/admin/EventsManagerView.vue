<template>
  <div class="space-y-8 animate-[fade-in-up_0.6s_ease-out_forwards]">
    <div class="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <h2 class="text-3xl font-extrabold text-brand-on-surface">Gestor de Eventos</h2>
      <button @click="toggleForm" class="bg-gradient-to-r from-brand-primary to-brand-primary-container hover:from-black hover:to-black text-white px-6 py-3 rounded-[1rem] font-bold transition-all duration-300 shadow-[0_10px_20px_-5px_rgba(121,89,0,0.3)] hover:shadow-lg flex items-center gap-2">
        <svg v-if="!showForm" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
        <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        {{ showForm ? 'Cancelar' : 'Nuevo Evento' }}
      </button>
    </div>

    <div v-if="showForm" class="bg-brand-surface-lowest p-8 md:p-10 rounded-[1.5rem] shadow-[0_20px_40px_-5px_rgba(121,89,0,0.05)] border border-brand-outline-variant/30 animate-[fade-in-up_0.4s_ease-out_both]">
      <h3 class="text-xl font-bold mb-8 text-brand-on-surface flex items-center gap-2">
        <span class="w-2 h-6 rounded-full bg-brand-primary"></span>
        {{ editMode ? 'Editar Evento' : 'Agregar Nuevo Evento' }}
      </h3>
      <form @submit.prevent="saveEvent" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">Nombre del Evento</label>
            <input v-model="form.nombre" type="text" required class="w-full bg-brand-surface-low border border-brand-outline-variant/50 rounded-[1rem] px-5 py-3 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all">
          </div>
          <div>
            <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">Fecha y Hora</label>
            <input v-model="form.fecha_hora" type="datetime-local" required class="w-full bg-brand-surface-low border border-brand-outline-variant/50 rounded-[1rem] px-5 py-3 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all">
          </div>
          <div>
            <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">Ubicación</label>
            <input v-model="form.ubicacion" type="text" class="w-full bg-brand-surface-low border border-brand-outline-variant/50 rounded-[1rem] px-5 py-3 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all">
          </div>
          <div>
            <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">Imagen del Evento</label>
            <div class="flex flex-col gap-4">
              <!-- Preview si existe imagen_url -->
              <div v-if="form.imagen_url" class="relative w-full h-40 rounded-[1rem] overflow-hidden border border-brand-outline-variant/30 group">
                <img :src="form.imagen_url" class="w-full h-full object-cover" alt="Vista previa">
                <button @click="form.imagen_url = ''" type="button" class="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
              </div>
              
              <!-- Input de Archivo -->
              <div class="relative">
                <input 
                  type="file" 
                  @change="handleImageUpload" 
                  accept="image/*" 
                  :disabled="uploading"
                  class="hidden" 
                  id="image-upload"
                >
                <label 
                  for="image-upload" 
                  class="flex items-center justify-center gap-3 w-full bg-brand-surface-low border-2 border-dashed border-brand-outline-variant/50 rounded-[1rem] px-5 py-6 hover:border-brand-primary/50 hover:bg-brand-primary/5 cursor-pointer transition-all text-brand-on-surface-variant font-medium"
                >
                  <svg v-if="!uploading" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  <div v-else class="animate-spin rounded-full h-5 w-5 border-b-2 border-brand-primary"></div>
                  {{ uploading ? 'Subiendo imagen...' : 'Click para subir imagen o arrastra' }}
                </label>
              </div>
              
              <div class="flex items-center gap-2 text-[10px] text-brand-on-surface-variant/60 font-medium px-2">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path></svg>
                <span>Formatos aceptados: JPG, PNG, WEBP. Máx 2MB.</span>
              </div>
            </div>
          </div>
          <div class="md:col-span-2">
            <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">Descripción Completa</label>
            <textarea v-model="form.descripcion" rows="3" class="w-full bg-brand-surface-low border border-brand-outline-variant/50 rounded-[1rem] px-5 py-3 focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"></textarea>
          </div>
        </div>
        <div class="flex justify-end pt-4">
          <button type="submit" :disabled="saving" class="bg-brand-on-surface text-brand-surface-lowest px-10 py-3 rounded-[1rem] font-bold hover:bg-black disabled:bg-brand-outline-variant transition-all hover:shadow-lg hover:-translate-y-0.5">
            {{ saving ? 'Guardando...' : (editMode ? 'Actualizar Evento' : 'Publicar Evento') }}
          </button>
        </div>
      </form>
    </div>

    <div class="bg-brand-surface-lowest rounded-[1.5rem] shadow-[0_20px_40px_-5px_rgba(121,89,0,0.03)] border border-brand-outline-variant/20 overflow-hidden">
      <div v-if="loading" class="p-16 text-center text-brand-on-surface-variant flex flex-col items-center">
        <div class="animate-spin rounded-full h-12 w-12 border-b-4 border-brand-primary mb-4"></div>
        <span class="font-bold">Cargando eventos...</span>
      </div>
      <div v-else class="overflow-x-auto">
        <table class="min-w-full divide-y divide-brand-outline-variant/20">
          <thead class="bg-brand-surface-low/50">
            <tr>
              <th scope="col" class="px-8 py-5 text-left text-xs font-black text-brand-on-surface-variant uppercase tracking-widest">Fecha y Hora</th>
              <th scope="col" class="px-8 py-5 text-left text-xs font-black text-brand-on-surface-variant uppercase tracking-widest">Evento</th>
              <th scope="col" class="px-8 py-5 text-left text-xs font-black text-brand-on-surface-variant uppercase tracking-widest">Ubicación</th>
              <th scope="col" class="px-8 py-5 text-right text-xs font-black text-brand-on-surface-variant uppercase tracking-widest">Acciones</th>
            </tr>
          </thead>
          <tbody class="bg-brand-surface-lowest divide-y divide-brand-outline-variant/10">
            <tr v-for="evento in events" :key="evento.id" class="hover:bg-brand-surface-low/30 transition-colors group">
              <td class="px-8 py-6 whitespace-nowrap text-sm text-brand-on-surface-variant font-semibold">
                {{ new Date(evento.fecha_hora).toLocaleString('es-PE', { dateStyle: 'medium', timeStyle: 'short' }) }}
              </td>
              <td class="px-8 py-6 text-base font-bold text-brand-on-surface group-hover:text-brand-primary transition-colors">{{ evento.nombre }}</td>
              <td class="px-8 py-6 whitespace-nowrap text-sm text-brand-on-surface-variant font-medium">{{ evento.ubicacion || 'N/A' }}</td>
              <td class="px-8 py-6 whitespace-nowrap text-right text-sm">
                <button @click="editEvent(evento)" class="text-blue-500 hover:text-blue-700 font-bold transition-colors mr-4 hover:underline">Editar</button>
                <button @click="deleteEvent(evento.id)" class="text-red-500 hover:text-red-700 font-bold transition-colors hover:underline">Eliminar</button>
              </td>
            </tr>
            <tr v-if="events.length === 0">
              <td colspan="4" class="px-8 py-20 text-center text-brand-on-surface-variant font-medium">
                No hay eventos registrados. Haz clic en "Nuevo Evento" para programar uno.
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

const events = ref([])
const loading = ref(true)
const showForm = ref(false)
const saving = ref(false)
const uploading = ref(false)
const editMode = ref(false)
const selectedId = ref(null)

const form = ref({ nombre: '', fecha_hora: '', ubicacion: '', descripcion: '', imagen_url: '' })

const handleImageUpload = async (event) => {
  const file = event.target.files[0]
  if (!file) return

  // Validaciones básicas
  if (file.size > 2 * 1024 * 1024) {
    alert('La imagen es muy pesada (máximo 2MB)')
    return
  }

  uploading.value = true
  try {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`
    const filePath = `events/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('events')
      .upload(filePath, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage
      .from('events')
      .getPublicUrl(filePath)

    form.value.imagen_url = data.publicUrl
  } catch (error) {
    alert('Error al subir imagen: ' + error.message)
  } finally {
    uploading.value = false
  }
}

const resetForm = () => {
  form.value = { nombre: '', fecha_hora: '', ubicacion: '', descripcion: '', imagen_url: '' }
  editMode.value = false
  selectedId.value = null
}

const toggleForm = () => {
  if (showForm.value) { showForm.value = false; resetForm() }
  else showForm.value = true
}

const fetchEvents = async () => {
  loading.value = true
  const { data, error } = await supabase.from('events').select('*').order('fecha_hora', { ascending: true })
  if (!error) events.value = data || []
  loading.value = false
}

const saveEvent = async () => {
  saving.value = true
  try {
    if (editMode.value) {
      const { error } = await supabase.from('events').update(form.value).eq('id', selectedId.value)
      if (error) throw error
    } else {
      const { error } = await supabase.from('events').insert([form.value])
      if (error) throw error
    }
    showForm.value = false
    resetForm()
    await fetchEvents()
  } catch (err) {
    alert('Error al guardar el evento: ' + err.message)
  } finally {
    saving.value = false
  }
}

const editEvent = (evento) => {
  editMode.value = true
  selectedId.value = evento.id
  let dateFormatted = ''
  if (evento.fecha_hora) {
    const dateObj = new Date(evento.fecha_hora)
    const offset = dateObj.getTimezoneOffset()
    dateFormatted = (new Date(dateObj.getTime() - (offset * 60 * 1000))).toISOString().slice(0, 16)
  }
  form.value = { nombre: evento.nombre, fecha_hora: dateFormatted, ubicacion: evento.ubicacion || '', descripcion: evento.descripcion || '', imagen_url: evento.imagen_url || '' }
  showForm.value = true
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const deleteEvent = async (id) => {
  if (confirm('¿Eliminar este evento definitivamente?')) {
    const { error } = await supabase.from('events').delete().eq('id', id)
    if (!error) await fetchEvents()
    else alert('Error: ' + error.message)
  }
}

onMounted(() => fetchEvents())
</script>
