<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
    <div class="text-center max-w-3xl mx-auto space-y-6 mb-16">
      <h2 class="text-5xl md:text-6xl font-extrabold tracking-tight text-brand-on-surface">Próximos Eventos</h2>
      <p class="text-xl leading-relaxed text-brand-on-surface-variant">Descubre lo que está pasando en nuestra iglesia y sé parte de nuestra comunidad activa.</p>
    </div>

    <!-- Skeletons durante carga inicial -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      <div v-for="i in 3" :key="i" class="bg-brand-surface-lowest rounded-[2.5rem] p-8 border border-brand-outline-variant/10 shadow-sm animate-pulse h-96">
         <div class="h-48 bg-brand-surface-low rounded-[1.5rem] w-full mb-6 relative overflow-hidden"></div>
         <div class="h-6 bg-brand-surface-low rounded w-1/2 mb-4"></div>
         <div class="h-4 bg-brand-surface-low rounded w-full mb-3"></div>
      </div>
    </div>

    <!-- Grid de Eventos -->
    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      <div v-for="evento in eventos" :key="evento.id" class="bg-brand-surface-lowest rounded-[2.5rem] shadow-[0_20px_40px_-5px_rgba(121,89,0,0.04)] border border-brand-outline-variant/20 hover:shadow-[0_30px_60px_-10px_rgba(121,89,0,0.1)] transition-all duration-300 flex flex-col overflow-hidden group cursor-pointer" @click="openModal(evento)">
        
        <!-- Imagen de Portada -->
        <div class="h-56 relative overflow-hidden bg-brand-surface-low">
          <img v-if="evento.imagen_url" :src="evento.imagen_url" :alt="evento.nombre" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div v-else class="absolute inset-0 flex items-center justify-center">
            <svg class="w-16 h-16 text-brand-primary/20" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path></svg>
          </div>
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          
          <!-- Badge de Fecha Flotante -->
          <div class="absolute top-4 right-4 bg-brand-surface-lowest/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg flex flex-col items-center">
             <span class="text-xs font-bold text-brand-on-surface-variant uppercase">{{ getMonth(evento.fecha_hora) }}</span>
             <span class="text-2xl font-black text-brand-primary leading-none">{{ getDay(evento.fecha_hora) }}</span>
          </div>
        </div>

        <!-- Contenido -->
        <div class="p-8 flex-grow">
          <h3 class="text-2xl font-bold text-brand-on-surface mb-3 group-hover:text-brand-primary transition-colors">{{ evento.nombre }}</h3>
          
          <div class="space-y-2 mb-6">
            <p class="text-brand-on-surface-variant text-sm font-semibold flex items-center gap-2">
              <svg class="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              {{ formatTime(evento.fecha_hora) }}
            </p>
            <p v-if="evento.ubicacion" class="text-brand-on-surface-variant text-sm font-semibold flex items-center gap-2">
              <svg class="w-5 h-5 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <span class="truncate">{{ evento.ubicacion }}</span>
            </p>
          </div>
          
          <p class="text-brand-on-surface-variant line-clamp-2 leading-relaxed">{{ evento.descripcion }}</p>
        </div>
      </div>

      <div v-if="eventos.length === 0" class="col-span-full flex flex-col items-center justify-center py-20 text-brand-on-surface-variant">
        <svg class="w-16 h-16 text-brand-outline-variant/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
        <p class="text-lg font-medium">No hay eventos programados cercanos.</p>
      </div>
    </div>

    <!-- Modal de Evento Interactivo -->
    <Teleport to="body">
      <transition name="fade">
        <div v-if="selectedEvent" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div class="absolute inset-0 bg-brand-background/80 backdrop-blur-sm" @click="closeModal"></div>
          
          <div class="relative w-full max-w-2xl bg-brand-surface-lowest rounded-[2rem] shadow-2xl overflow-hidden animate-[fade-in-up_0.3s_ease-out]">
            <button @click="closeModal" class="absolute top-4 right-4 z-10 bg-black/40 hover:bg-black/80 text-white p-2 rounded-full backdrop-blur-md transition-colors">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            
            <div class="h-64 relative bg-brand-surface-low">
               <img v-if="selectedEvent.imagen_url" :src="selectedEvent.imagen_url" class="w-full h-full object-cover" />
               <div class="absolute inset-0 bg-gradient-to-t from-brand-surface-lowest to-transparent"></div>
            </div>

            <div class="p-8 md:p-12 -mt-20 relative z-10">
              <div class="inline-block bg-brand-primary-container text-white text-sm font-bold px-4 py-2 rounded-full mb-4 shadow-lg">
                 {{ getFullDate(selectedEvent.fecha_hora) }}
              </div>
              <h2 class="text-3xl md:text-4xl font-extrabold text-brand-on-surface mb-6">{{ selectedEvent.nombre }}</h2>
              
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 bg-brand-surface-low/50 p-6 rounded-2xl border border-brand-outline-variant/20">
                <div>
                  <p class="text-xs font-bold text-brand-on-surface-variant uppercase tracking-wider mb-1">Hora</p>
                  <p class="font-semibold text-brand-on-surface">{{ formatTime(selectedEvent.fecha_hora) }}</p>
                </div>
                <div>
                  <p class="text-xs font-bold text-brand-on-surface-variant uppercase tracking-wider mb-1">Ubicación</p>
                  <p class="font-semibold text-brand-on-surface">{{ selectedEvent.ubicacion || 'Iglesia Reino Base' }}</p>
                </div>
              </div>

              <div class="text-brand-on-surface-variant leading-relaxed max-h-48 overflow-y-auto pr-4 custom-scrollbar">
                <p>{{ selectedEvent.descripcion }}</p>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '@/services/supabase'

const eventos = ref([])
const loading = ref(true)
const selectedEvent = ref(null)

const fetchEventos = async () => {
  loading.value = true
  const hoy = new Date().toISOString()
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .gte('fecha_hora', hoy)
    .order('fecha_hora', { ascending: true })
  
  if (!error) eventos.value = data || []
  loading.value = false
}

const openModal = (ev) => {
  selectedEvent.value = ev
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  selectedEvent.value = null
  document.body.style.overflow = ''
}

const getMonth = (dateStr) => {
  if(!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('es-PE', { month: 'short' })
}

const getDay = (dateStr) => {
  if(!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('es-PE', { day: '2-digit' })
}

const formatTime = (dateStr) => {
  if(!dateStr) return ''
  return new Date(dateStr).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })
}

const getFullDate = (dateStr) => {
  if(!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('es-PE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
}

onMounted(() => {
  fetchEventos()
})
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: var(--color-brand-outline-variant); border-radius: 10px; }
</style>
