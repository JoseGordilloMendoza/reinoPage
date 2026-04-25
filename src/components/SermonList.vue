<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
    <div class="text-center max-w-3xl mx-auto space-y-6 mb-16">
      <h2 class="text-5xl md:text-6xl font-extrabold tracking-tight text-brand-on-surface">Nuestras Prédicas</h2>
      <p class="text-xl leading-relaxed text-brand-on-surface-variant">Mensajes edificantes para fortalecer tu fe y conectarte con el propósito de Dios.</p>
    </div>
    
    <div class="mb-12 flex justify-center">
      <div class="relative w-full max-w-2xl">
        <div class="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
          <svg class="h-6 w-6 text-brand-primary/70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
        <input v-model="searchQuery" type="text" placeholder="Buscar un mensaje por título o pastor..." class="block w-full pl-14 pr-6 py-4 rounded-[2.5rem] border border-brand-outline-variant/30 focus:border-brand-primary focus:ring focus:ring-brand-primary/20 bg-brand-surface-lowest text-lg outline-none transition-all duration-300 text-brand-on-surface shadow-[0_15px_30px_-10px_rgba(121,89,0,0.05)] hover:shadow-[0_20px_40px_-5px_rgba(121,89,0,0.08)]">
      </div>
    </div>

    <div v-if="loading" class="flex flex-col justify-center items-center py-20 space-y-4">
      <div class="animate-spin rounded-full h-14 w-14 border-b-2 border-brand-primary"></div>
      <p class="text-brand-on-surface-variant font-medium">Buscando prédicas...</p>
    </div>

    <div v-else-if="error" class="bg-red-50/50 text-red-700 p-6 rounded-2xl text-center max-w-2xl mx-auto border border-red-100 flex items-center justify-center">
      <svg class="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" /></svg>
      {{ error }}
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      <div v-for="sermon in filteredSermons" :key="sermon.id" class="bg-brand-surface-lowest rounded-[2rem] shadow-[0_20px_40px_-5px_rgba(121,89,0,0.04)] border border-brand-outline-variant/20 hover:shadow-[0_30px_60px_-10px_rgba(121,89,0,0.08)] transition-all duration-300 flex flex-col overflow-hidden group">

        <!-- Miniatura de YouTube -->
        <div class="relative h-48 bg-brand-surface-low overflow-hidden cursor-pointer" @click="playerStore.playSermon(sermon)">
          <img
            v-if="getThumb(sermon.media_url)"
            :src="getThumb(sermon.media_url)"
            :alt="sermon.titulo"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div v-else class="w-full h-full flex items-center justify-center">
            <svg class="w-12 h-12 text-brand-primary/20" fill="currentColor" viewBox="0 0 20 20"><path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z"/></svg>
          </div>
          <!-- Overlay play -->
          <div class="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div class="w-14 h-14 rounded-full bg-brand-primary/90 flex items-center justify-center shadow-lg">
              <svg class="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"/></svg>
            </div>
          </div>
          <!-- Badge de fecha -->
          <span class="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider text-white bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
            {{ formatDate(sermon.fecha_publicacion) }}
          </span>
        </div>

        <div class="p-6 md:p-8 flex-grow">
          <h3 class="text-xl md:text-2xl font-bold text-brand-on-surface mb-2 leading-tight group-hover:text-brand-primary transition-colors">{{ sermon.titulo }}</h3>
          <p class="text-brand-on-surface-variant font-semibold mb-4 flex items-center text-sm">
             <svg class="w-4 h-4 mr-2 text-brand-primary/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
            {{ sermon.pastor }}
          </p>
          <p class="text-brand-on-surface-variant text-sm mb-4 line-clamp-2 leading-relaxed">{{ sermon.descripcion }}</p>
        </div>
        <div class="p-8 md:p-10 pt-0 mt-auto">
           <button @click="playerStore.playSermon(sermon)" class="inline-flex items-center justify-center w-full bg-brand-surface-low text-brand-primary font-bold py-4 px-6 rounded-full group-hover:bg-brand-primary-container/10 transition-colors cursor-pointer">
            <span v-if="playerStore.currentSermon?.id === sermon.id && playerStore.isPlaying" class="flex items-center gap-2">
              <span class="animate-pulse">Reproduciendo...</span>
            </span>
            <span v-else class="flex items-center gap-2">
              Escuchar Prédica
              <svg class="w-6 h-6 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </span>
          </button>
        </div>
      </div>
      
      <div v-if="filteredSermons.length === 0" class="col-span-full flex flex-col items-center justify-center py-16 text-brand-on-surface-variant">
        <svg class="w-16 h-16 text-brand-outline-variant/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
        <p class="text-lg font-medium">No se encontraron prédicas.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { supabase } from '../services/supabase'
import { usePlayerStore } from '@/stores/player'
import { extractVideoId, getThumbnailUrl } from '@/services/youtube'

/** Genera URL de miniatura de YouTube a partir del media_url */
const getThumb = (url) => {
  const id = extractVideoId(url)
  return id ? getThumbnailUrl(id) : null
}

const sermons = ref([])
const loading = ref(true)
const error = ref(null)
const searchQuery = ref('')
const playerStore = usePlayerStore()

const fetchSermons = async () => {
  try {
    loading.value = true
    const { data, error: sbError } = await supabase
      .from('sermons')
      .select('*')
      .order('fecha_publicacion', { ascending: false })
      
    if (sbError) throw sbError
    sermons.value = data || []
  } catch (e) {
    error.value = 'Error al conectarse con la Base de Datos.'
    console.error(e)
  } finally {
    loading.value = false
  }
}

const filteredSermons = computed(() => {
  if (!searchQuery.value) return sermons.value
  const query = searchQuery.value.toLowerCase()
  return sermons.value.filter(s => 
    (s.titulo && s.titulo.toLowerCase().includes(query)) || 
    (s.pastor && s.pastor.toLowerCase().includes(query))
  )
})

const formatDate = (dateString) => {
  if (!dateString) return 'S/F'
  const options = { year: 'numeric', month: 'short', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('es-PE', options)
}

onMounted(() => {
  fetchSermons()
})
</script>
