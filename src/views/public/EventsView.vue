<template>
  <div class="events-page relative min-h-screen overflow-hidden">
    <!-- ═══ FONDO DE HOJAS FLOTANTES (Nature & Kingdom Theme) ═══ -->
    <NatureLeavesBackground />

    <!-- ═══ CONTENIDO ═══ -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">

      <!-- ═══ ENCABEZADO ═══ -->
      <div class="text-center max-w-4xl mx-auto space-y-8 mb-20">
        <div class="inline-flex items-center bg-white/5 backdrop-blur-xl px-6 py-2.5 rounded-full border border-white/10 shadow-2xl mb-2">
          </div>

        <h2 class="text-5xl md:text-7xl font-black tracking-tighter text-white leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          Próximos <span class="text-[#d4af37] drop-shadow-[0_2px_15px_rgba(212,175,55,0.4)]">Eventos</span>
        </h2>

        <p class="text-xl md:text-2xl leading-relaxed text-white/70 max-w-3xl mx-auto font-medium">
          Descubre lo que está pasando en nuestra iglesia y sé parte de nuestra comunidad.
        </p>
      </div>

      <!-- ═══ LOADING ═══ -->
      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div v-for="i in 4" :key="i" class="animate-pulse rounded-3xl overflow-hidden bg-white/5 border border-white/10" :class="i === 1 ? 'md:col-span-2 h-[500px]' : 'h-[420px]'"></div>
      </div>

      <!-- ═══ GALERÍA DE AFICHES ═══ -->
      <div v-else>
        <template v-if="eventos.length > 0">
          
          <!-- HERO: Próximo evento (Diseño Horizontal) -->
          <div class="mb-16 event-item" style="animation-delay: 0ms">
            <div class="relative group cursor-pointer rounded-[3rem] overflow-hidden bg-white/[0.03] backdrop-blur-3xl border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] hover:border-[#d4af37]/40 transition-all duration-700 flex flex-col lg:flex-row items-stretch min-h-[500px]" @click="openModal(eventos[0])">
              
              <div class="relative w-full lg:w-[45%] overflow-hidden bg-black/40">
                <img 
                  v-if="eventos[0].imagen_url" 
                  :src="eventos[0].imagen_url" 
                  class="w-full h-full object-contain lg:object-cover group-hover:scale-[1.05] transition-transform duration-1000"
                />
                <div v-else class="w-full h-full flex items-center justify-center">
                  <svg class="w-24 h-24 text-white/10" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path></svg>
                </div>
                <div class="hidden lg:block absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0a0a0a] to-transparent"></div>
              </div>

              <div class="relative w-full lg:w-[55%] bg-[#0a0a0a]/60 p-8 md:p-16 flex flex-col justify-center space-y-8">
                <div>
                  <div class="flex items-center gap-4 mb-6">
                    <span class="bg-[#d4af37] text-black text-[11px] font-black uppercase tracking-[0.2em] px-6 py-2.5 rounded-full shadow-[0_10px_20px_rgba(212,175,55,0.3)]">
                      Evento Principal
                    </span>
                    <span class="text-[#d4af37] text-lg font-black flex items-center gap-2">
                      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                      {{ getFullDate(eventos[0].fecha_hora) }}
                    </span>
                  </div>
                  <h3 class="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tighter drop-shadow-2xl mb-6">{{ eventos[0].nombre }}</h3>
                  <div v-if="eventos[0].descripcion" class="text-white/50 text-xl leading-relaxed max-w-xl line-clamp-3 font-medium">{{ eventos[0].descripcion }}</div>
                </div>

                <div class="flex flex-wrap items-center gap-8 pt-4">
                  <div class="flex items-center gap-3 text-white/80">
                    <div class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                      <svg class="w-6 h-6 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    </div>
                    <div>
                      <p class="text-[10px] font-black uppercase tracking-widest text-[#d4af37]">Comienza</p>
                      <p class="text-xl font-bold">{{ formatTime(eventos[0].fecha_hora) }}</p>
                    </div>
                  </div>
                  <div v-if="eventos[0].ubicacion" class="flex items-center gap-3 text-white/80">
                    <div class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                      <svg class="w-6 h-6 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>
                    </div>
                    <div>
                      <p class="text-[10px] font-black uppercase tracking-widest text-[#d4af37]">Lugar</p>
                      <p class="text-xl font-bold">{{ eventos[0].ubicacion }}</p>
                    </div>
                  </div>
                </div>

                <div class="pt-4">
                  <button class="inline-flex items-center gap-4 bg-white text-black hover:bg-[#d4af37] hover:text-white font-black py-6 px-14 rounded-full transition-all duration-500 shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_25px_50px_rgba(212,175,55,0.3)] hover:-translate-y-1.5 text-sm uppercase tracking-[0.2em] group/btn">
                    Explorar Evento
                    <svg class="w-5 h-5 transform group-hover/btn:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- GRID: Resto de eventos (Diseño Horizontal Compacto) -->
          <div class="grid grid-cols-1 xl:grid-cols-2 gap-10 mb-20">
            <div 
              v-for="(evento, index) in restEventos" 
              :key="evento.id" 
              class="event-item group cursor-pointer"
              :style="{ 'animation-delay': `${(index + 1) * 100}ms` }"
              @click="openModal(evento)"
            >
              <div class="relative rounded-[2.5rem] overflow-hidden bg-white/[0.03] backdrop-blur-3xl border border-white/10 shadow-2xl hover:border-[#d4af37]/40 transition-all duration-500 hover:-translate-y-2 flex flex-col sm:flex-row items-stretch min-h-[280px]">
                
                <!-- Afiche pequeño (Lado Izquierdo) -->
                <div class="relative w-full sm:w-[40%] overflow-hidden bg-black/40">
                  <img v-if="evento.imagen_url" :src="evento.imagen_url" class="w-full h-full object-contain sm:object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div v-else class="w-full h-full flex items-center justify-center">
                    <svg class="w-16 h-16 text-white/5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path></svg>
                  </div>
                  
                  <div class="absolute top-4 left-4 bg-[#1a1508] shadow-2xl rounded-xl overflow-hidden border border-white/10 scale-90 origin-top-left">
                    <div class="bg-[#d4af37] py-1 px-4 text-center">
                      <span class="text-[9px] font-black text-black uppercase tracking-widest">{{ getMonth(evento.fecha_hora) }}</span>
                    </div>
                    <div class="py-1.5 px-4 text-center">
                      <span class="text-xl font-black text-white leading-none">{{ getDay(evento.fecha_hora) }}</span>
                    </div>
                  </div>
                </div>
                
                <!-- Info compacta (Lado Derecho) -->
                <div class="p-8 sm:p-10 flex flex-col justify-center sm:w-[60%] bg-[#0a0a0a]/40">
                  <h3 class="text-2xl md:text-3xl font-black text-white mb-6 leading-tight group-hover:text-[#d4af37] transition-colors line-clamp-2">{{ evento.nombre }}</h3>
                  
                  <div class="space-y-4">
                    <div class="flex items-center gap-3 text-sm text-white/50 font-bold">
                      <svg class="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                      {{ formatTime(evento.fecha_hora) }}
                    </div>
                    <div v-if="evento.ubicacion" class="flex items-center gap-3 text-sm text-white/50 font-bold">
                      <svg class="w-5 h-5 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>
                      <span class="truncate text-white/40">{{ evento.ubicacion }}</span>
                    </div>
                  </div>

                  <div class="mt-8 flex justify-end">
                    <span class="text-[#d4af37] text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 group-hover:gap-4 transition-all">
                      Detalles <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>

        <!-- Empty state -->
        <div v-else class="flex flex-col items-center justify-center py-24 text-white/40">
          <div class="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10">
            <svg class="w-12 h-12 text-[#d4af37]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
          </div>
          <p class="text-2xl font-bold text-white mb-2">No hay eventos programados</p>
          <p class="text-sm text-white/30">Vuelve pronto para ver nuevas actividades.</p>
        </div>
      </div>
    </div>

    <!-- ═══ MODAL DE EVENTO ═══ -->
    <Teleport to="body">
      <transition name="fade">
        <div v-if="selectedEvent" class="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div class="absolute inset-0 bg-black/90 backdrop-blur-md" @click="closeModal"></div>
          
          <div class="relative w-full max-w-4xl max-h-[90vh] bg-[#0a0a0a] rounded-[2rem] shadow-[0_0_100px_rgba(212,175,55,0.15)] overflow-hidden animate-[fade-in-up_0.3s_ease-out] border border-white/10 flex flex-col">
            <button @click="closeModal" class="absolute top-6 right-6 z-20 bg-black/50 hover:bg-[#d4af37] text-white p-3 rounded-full backdrop-blur-md transition-all border border-white/10">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            
            <div class="relative overflow-y-auto flex-grow custom-scrollbar">
              <div class="relative bg-black">
                <img v-if="selectedEvent.imagen_url" :src="selectedEvent.imagen_url" class="w-full object-contain" style="max-height: 65vh;" />
                <div v-else class="w-full h-[400px] flex items-center justify-center bg-white/5">
                  <svg class="w-24 h-24 text-white/5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path></svg>
                </div>
              </div>

              <div class="p-10 md:p-16">
                <div class="inline-flex items-center gap-3 bg-[#d4af37] text-black text-xs font-black px-6 py-3 rounded-full mb-8 shadow-2xl uppercase tracking-[0.2em]">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                  {{ getFullDate(selectedEvent.fecha_hora) }}
                </div>
                <h2 class="text-3xl md:text-5xl font-black text-white mb-10 leading-tight tracking-tighter">{{ selectedEvent.nombre }}</h2>
                
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                  <div class="flex items-center gap-5 p-6 rounded-3xl bg-white/5 border border-white/10">
                    <span class="w-14 h-14 rounded-2xl bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                      <svg class="w-7 h-7 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </span>
                    <div>
                      <p class="text-[10px] font-black text-[#d4af37] uppercase tracking-[0.3em] mb-1">Hora del Encuentro</p>
                      <p class="font-bold text-white text-xl">{{ formatTime(selectedEvent.fecha_hora) }}</p>
                    </div>
                  </div>
                  <div class="flex items-center gap-5 p-6 rounded-3xl bg-white/5 border border-white/10">
                    <span class="w-14 h-14 rounded-2xl bg-[#d4af37]/10 flex items-center justify-center flex-shrink-0">
                      <svg class="w-7 h-7 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    </span>
                    <div>
                      <p class="text-[10px] font-black text-[#d4af37] uppercase tracking-[0.3em] mb-1">Ubicación</p>
                      <p class="font-bold text-white text-xl">{{ selectedEvent.ubicacion || 'Iglesia Reino' }}</p>
                    </div>
                  </div>
                </div>

                <div v-if="selectedEvent.descripcion" class="text-white/60 leading-relaxed text-xl font-medium border-l-4 border-[#d4af37] pl-8 py-4 bg-white/5 rounded-r-3xl">
                  <p>{{ selectedEvent.descripcion }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { supabase } from '@/services/supabase'
import NatureLeavesBackground from '@/components/common/NatureLeavesBackground.vue'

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

const restEventos = computed(() => eventos.value.slice(1))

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
.event-item {
  animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.fade-enter-active { transition: all 0.4s ease-out; }
.fade-leave-active { transition: all 0.3s ease-in; }
.fade-enter-from, .fade-leave-to { opacity: 0; transform: scale(1.05); }

@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(40px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: #000; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: #d4af37; border-radius: 10px; }
</style>
