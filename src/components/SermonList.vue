<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">

    <!-- ═══ ENCABEZADO CON AISLAMIENTO ═══ -->
    <div class="text-center max-w-4xl mx-auto space-y-8 mb-20 relative">
      <div class="absolute inset-0 bg-[#0c0a06]/50 blur-[80px] -z-10 rounded-full scale-150"></div>

      <div class="inline-flex items-center bg-white/5 backdrop-blur-md px-6 py-2.5 rounded-full border border-[#d4af37]/25 shadow-[0_0_30px_rgba(212,175,55,0.1)] mb-2">
        
      </div>

      <h2 class="text-6xl md:text-8xl font-black tracking-tight text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.9)]">
        Nuestras <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] via-[#f3e5ab] to-[#d4af37]">Prédicas</span>
      </h2>

      <p class="text-xl md:text-2xl leading-relaxed text-slate-300 max-w-3xl mx-auto font-medium drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
        Mensajes edificantes para fortalecer tu fe y conectarte con el propósito de Dios.
      </p>
    </div>

    <!-- ═══ BARRA DE BÚSQUEDA (Tema Oscuro Dorado) ═══ -->
    <div class="mb-16 flex justify-center">
      <div class="relative w-full max-w-2xl group">
        <div class="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
          <svg class="h-6 w-6 text-[#d4af37]/50 group-focus-within:text-[#ffd700] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
        <input v-model="searchQuery" type="text" placeholder="Buscar por título o pastor..." class="block w-full pl-14 pr-6 py-5 rounded-2xl border border-white/10 focus:border-[#d4af37]/40 focus:ring focus:ring-[#d4af37]/15 bg-white/5 backdrop-blur-md text-lg outline-none transition-all duration-300 text-white placeholder-slate-500 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.4)]">
      </div>
    </div>

    <!-- ═══ LOADING ═══ -->
    <div v-if="loading" class="flex flex-col justify-center items-center py-20 space-y-4">
      <div class="relative w-16 h-16">
        <div class="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#ffd700] border-r-[#ffd700]/30"></div>
        <div class="absolute inset-2 animate-spin rounded-full border-2 border-transparent border-b-[#d4af37] border-l-[#d4af37]/30" style="animation-direction: reverse; animation-duration: 1.5s;"></div>
      </div>
      <p class="text-slate-400 font-medium">Cargando prédicas...</p>
    </div>

    <!-- ═══ ERROR ═══ -->
    <div v-else-if="error" class="bg-red-500/10 text-red-300 p-6 rounded-2xl text-center max-w-2xl mx-auto border border-red-500/20 flex items-center justify-center backdrop-blur-md">
      <svg class="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" /></svg>
      {{ error }}
    </div>

    <!-- ═══ HERO CARD: PRÉDICA MÁS RECIENTE ═══ -->
    <div v-else>
      <div v-if="heroSermon" class="mb-20">
        <p class="text-xs font-black uppercase tracking-[0.3em] text-[#d4af37] mb-6 flex items-center gap-2">
          <span class="w-8 h-px bg-[#d4af37]"></span>
          Último Mensaje
        </p>
        <div class="relative rounded-3xl overflow-hidden group cursor-pointer bg-white/[0.03] border border-[#d4af37]/10 backdrop-blur-sm hover:border-[#d4af37]/25 transition-all duration-500" @click="playerStore.playSermon(heroSermon)">
          <div class="grid md:grid-cols-5 gap-0">
            <!-- Thumbnail gigante -->
            <div class="relative md:col-span-3 h-64 md:h-[420px] overflow-hidden">
              <img
                v-if="getThumb(heroSermon.media_url)"
                :src="getThumb(heroSermon.media_url)"
                :alt="heroSermon.titulo"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              />
              <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1a1508]/60 to-[#0d0b06]/60">
                <svg class="w-20 h-20 text-[#d4af37]/15" fill="currentColor" viewBox="0 0 20 20"><path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z"/></svg>
              </div>
              <!-- Gradiente lateral oscuro -->
              <div class="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0c0a06]/90 hidden md:block"></div>
              <div class="absolute inset-0 bg-gradient-to-t from-[#0c0a06] via-transparent to-transparent md:hidden"></div>
              <!-- Botón play grande -->
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="w-20 h-20 rounded-full bg-[#d4af37]/80 backdrop-blur-sm flex items-center justify-center shadow-[0_0_60px_rgba(212,175,55,0.4)] opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-100 scale-75">
                  <svg class="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>
            </div>
            <!-- Info del hero -->
            <div class="md:col-span-2 p-8 md:p-10 flex flex-col justify-center">
              <span class="inline-flex items-center gap-2 text-[#d4af37]/70 text-xs font-bold uppercase tracking-widest mb-4">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                {{ formatDate(heroSermon.fecha_publicacion) }}
              </span>
              <h3 class="text-3xl md:text-4xl font-black text-white leading-tight mb-4 drop-shadow-lg">{{ heroSermon.titulo }}</h3>
              <p class="flex items-center gap-2 text-[#f3e5ab] font-bold text-lg mb-6">
                <svg class="w-5 h-5 text-[#d4af37]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                {{ heroSermon.pastor }}
              </p>
              <p class="text-slate-400 leading-relaxed mb-8 line-clamp-3">{{ heroSermon.descripcion }}</p>
              <button class="inline-flex items-center gap-3 bg-gradient-to-r from-[#d4af37] to-[#b8860b] hover:from-[#ffd700] hover:to-[#d4af37] text-[#1a1508] font-extrabold py-4 px-8 rounded-full transition-all duration-300 shadow-[0_10px_40px_-5px_rgba(212,175,55,0.4)] hover:shadow-[0_15px_50px_-5px_rgba(212,175,55,0.6)] group/btn self-start">
                <span v-if="playerStore.currentSermon?.id === heroSermon.id && playerStore.isPlaying" class="flex items-center gap-2">
                  <span class="eq-bars flex items-end gap-[3px] h-5">
                    <span class="w-[3px] bg-[#1a1508] rounded-full animate-eq1"></span>
                    <span class="w-[3px] bg-[#1a1508] rounded-full animate-eq2"></span>
                    <span class="w-[3px] bg-[#1a1508] rounded-full animate-eq3"></span>
                    <span class="w-[3px] bg-[#1a1508] rounded-full animate-eq4"></span>
                  </span>
                  Reproduciendo...
                </span>
                <span v-else class="flex items-center gap-2">
                  Escuchar Ahora
                  <svg class="w-5 h-5 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- ═══ GRID DE PRÉDICAS RESTANTES ═══ -->
      <div v-if="restSermons.length > 0">
        <p class="text-xs font-black uppercase tracking-[0.3em] text-slate-500 mb-8 flex items-center gap-2">
          <span class="w-8 h-px bg-slate-600"></span>
          Archivo de Mensajes
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="(sermon, index) in restSermons" 
          :key="sermon.id" 
          class="sermon-card group relative"
          :style="{ 'animation-delay': `${index * 80}ms` }"
        >
          <div class="relative bg-white/[0.04] backdrop-blur-sm rounded-2xl border border-white/[0.07] overflow-hidden hover:border-[#d4af37]/25 hover:bg-white/[0.06] transition-all duration-500 hover:shadow-[0_20px_60px_-15px_rgba(212,175,55,0.12)] flex flex-col h-full">

            <!-- Thumbnail -->
            <div class="relative h-52 overflow-hidden cursor-pointer" @click="playerStore.playSermon(sermon)">
              <img
                v-if="getThumb(sermon.media_url)"
                :src="getThumb(sermon.media_url)"
                :alt="sermon.titulo"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#1a1508]/40 to-[#0d0b06]/40">
                <svg class="w-14 h-14 text-[#d4af37]/12" fill="currentColor" viewBox="0 0 20 20"><path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z"/></svg>
              </div>

              <!-- Overlay gradiente inferior -->
              <div class="absolute inset-0 bg-gradient-to-t from-[#0c0a06] via-[#0c0a06]/30 to-transparent"></div>

              <!-- Botón play flotante -->
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="w-14 h-14 rounded-full bg-[#d4af37]/70 backdrop-blur-sm flex items-center justify-center shadow-[0_0_40px_rgba(212,175,55,0.25)] opacity-0 group-hover:opacity-100 transition-all duration-400 scale-75 group-hover:scale-100">
                  <svg class="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
              </div>

              <!-- Badge fecha -->
              <span class="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider text-white/90 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/10">
                {{ formatDate(sermon.fecha_publicacion) }}
              </span>

              <!-- Ondas decorativas hover -->
              <div class="absolute bottom-3 right-4 flex items-end gap-[2px] opacity-0 group-hover:opacity-50 transition-opacity duration-500">
                <span class="w-[2px] h-2 bg-[#ffd700] rounded-full animate-eq1"></span>
                <span class="w-[2px] h-3 bg-[#ffd700] rounded-full animate-eq2"></span>
                <span class="w-[2px] h-4 bg-[#ffd700] rounded-full animate-eq3"></span>
                <span class="w-[2px] h-2 bg-[#ffd700] rounded-full animate-eq4"></span>
                <span class="w-[2px] h-3 bg-[#ffd700] rounded-full animate-eq1"></span>
              </div>
            </div>

            <!-- Info -->
            <div class="p-6 md:p-7 flex-grow flex flex-col">
              <h3 class="text-xl md:text-2xl font-bold text-white mb-3 leading-tight group-hover:text-[#f3e5ab] transition-colors line-clamp-2">{{ sermon.titulo }}</h3>
              <p class="text-[#d4af37]/60 font-semibold mb-3 flex items-center text-sm">
                <svg class="w-4 h-4 mr-2 text-[#d4af37]/35" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                {{ sermon.pastor }}
              </p>
              <p class="text-slate-400/80 text-sm mb-5 line-clamp-2 leading-relaxed flex-grow">{{ sermon.descripcion }}</p>
            </div>

            <!-- Botón inferior -->
            <div class="px-6 md:px-7 pb-6 md:pb-7 mt-auto">
              <button @click="playerStore.playSermon(sermon)" class="inline-flex items-center justify-center w-full bg-white/[0.05] hover:bg-[#d4af37]/15 text-[#f3e5ab] hover:text-[#ffd700] font-bold py-3.5 px-6 rounded-xl border border-white/[0.08] hover:border-[#d4af37]/30 transition-all duration-300 cursor-pointer group/btn">
                <span v-if="playerStore.currentSermon?.id === sermon.id && playerStore.isPlaying" class="flex items-center gap-2">
                  <span class="eq-bars flex items-end gap-[3px] h-4">
                    <span class="w-[2px] bg-[#ffd700] rounded-full animate-eq1"></span>
                    <span class="w-[2px] bg-[#ffd700] rounded-full animate-eq2"></span>
                    <span class="w-[2px] bg-[#ffd700] rounded-full animate-eq3"></span>
                  </span>
                  Reproduciendo...
                </span>
                <span v-else class="flex items-center gap-2">
                  Escuchar Prédica
                  <svg class="w-5 h-5 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- Empty state -->
        <div v-if="filteredSermons.length === 0" class="col-span-full flex flex-col items-center justify-center py-20 text-slate-500">
          <div class="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
            <svg class="w-10 h-10 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <p class="text-lg font-medium">No se encontraron prédicas.</p>
          <p class="text-sm text-slate-600 mt-1">Intenta con otro término de búsqueda.</p>
        </div>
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

/** La prédica más reciente se muestra como Hero */
const heroSermon = computed(() => filteredSermons.value[0] || null)

/** El resto se muestra en el grid */
const restSermons = computed(() => filteredSermons.value.slice(1))

const formatDate = (dateString) => {
  if (!dateString) return 'S/F'
  const options = { year: 'numeric', month: 'short', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('es-PE', options)
}

onMounted(() => {
  fetchSermons()
})
</script>

<style scoped>
/* ═══ Animaciones de barras de ecualización ═══ */
@keyframes eq1 {
  0%, 100% { height: 6px; }
  50% { height: 18px; }
}
@keyframes eq2 {
  0%, 100% { height: 14px; }
  50% { height: 6px; }
}
@keyframes eq3 {
  0%, 100% { height: 10px; }
  50% { height: 20px; }
}
@keyframes eq4 {
  0%, 100% { height: 16px; }
  50% { height: 8px; }
}

.animate-eq1 { animation: eq1 0.8s ease-in-out infinite; }
.animate-eq2 { animation: eq2 0.6s ease-in-out infinite; }
.animate-eq3 { animation: eq3 0.9s ease-in-out infinite; }
.animate-eq4 { animation: eq4 0.7s ease-in-out infinite; }

/* ═══ Entrada animada escalonada ═══ */
.sermon-card {
  animation: slideUp 0.6s ease-out both;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
