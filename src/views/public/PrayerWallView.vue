<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
    <div class="text-center max-w-3xl mx-auto space-y-6 mb-16">
      <h2 class="text-5xl md:text-6xl font-extrabold tracking-tight text-brand-on-surface">Muro de Oración</h2>
      <p class="text-xl leading-relaxed text-brand-on-surface-variant">Únete en fe con nuestra comunidad. "Porque donde están dos o tres congregados en mi nombre, allí estoy yo en medio de ellos".</p>
    </div>

    <!-- Indicador Global de Estado -->
    <div class="flex justify-center mb-10">
      <div class="inline-flex items-center bg-brand-surface-low px-5 py-2.5 rounded-full border border-brand-outline-variant/30">
        <span class="relative flex h-3 w-3 mr-3">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
          <span class="relative inline-flex rounded-full h-3 w-3 bg-brand-primary"></span>
        </span>
        <span class="text-brand-on-surface-variant font-bold text-sm uppercase tracking-wider">Conectado en Vivo</span>
      </div>
    </div>

    <!-- Skeletons durante la carga inicial -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div v-for="i in 6" :key="i" class="bg-brand-surface-lowest rounded-3xl p-8 border border-brand-outline-variant/10 shadow-sm animate-pulse">
        <div class="h-6 bg-brand-surface-low rounded w-1/3 mb-4"></div>
        <div class="h-4 bg-brand-surface-low rounded w-full mb-3"></div>
        <div class="h-4 bg-brand-surface-low rounded w-4/5 mb-8"></div>
        <div class="h-10 bg-brand-surface-low rounded-full w-full"></div>
      </div>
    </div>

    <!-- Grid Muro de Oración -->
    <transition-group v-else name="list" tag="div" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div v-for="req in prayerRequests" :key="req.id" class="relative overflow-hidden bg-brand-surface-lowest rounded-[2rem] shadow-[0_15px_30px_-10px_rgba(121,89,0,0.05)] border border-brand-outline-variant/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_25px_50px_-12px_rgba(121,89,0,0.1)] flex flex-col group">
        
        <div class="p-8 flex-grow relative z-10">
          <div class="flex justify-between items-start mb-6">
            <h3 class="text-xl font-bold text-brand-on-surface">{{ req.solicitante }}</h3>
            <span class="text-xs font-bold text-brand-on-surface-variant/60 bg-brand-surface-low px-3 py-1 rounded-full">{{ timeAgo(req.fecha_creacion) }}</span>
          </div>
          <p class="text-brand-on-surface-variant text-base leading-relaxed mb-6">{{ req.peticion }}</p>
        </div>

        <div class="p-8 pt-0 mt-auto relative z-10">
          <button @click="prayFor(req.id)" class="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-surface-low to-brand-surface-low hover:from-brand-primary hover:to-brand-primary-container text-brand-on-surface font-bold py-4 rounded-full transition-all duration-300 group-hover:shadow-md cursor-pointer border border-brand-outline-variant/20 hover:border-transparent">
            <svg class="w-5 h-5 text-brand-primary group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path></svg>
            <span class="group-hover:text-white transition-colors">Me uno en oración</span>
          </button>
        </div>

        <!-- Efecto decorativo de fondo -->
        <div class="absolute -bottom-24 -right-24 w-48 h-48 bg-brand-primary-container/10 rounded-full blur-3xl group-hover:bg-brand-primary-container/20 transition-all duration-700"></div>
      </div>
      
      <div v-if="prayerRequests.length === 0" key="empty" class="col-span-full flex flex-col items-center justify-center py-20 text-brand-on-surface-variant text-center">
        <div class="w-20 h-20 bg-brand-surface-low rounded-full flex items-center justify-center mb-6">
          <svg class="w-10 h-10 text-brand-primary/60" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path></svg>
        </div>
        <h3 class="text-2xl font-bold text-brand-on-surface mb-2">Muro Atendido</h3>
        <p class="text-lg">No hay peticiones de oración pendientes en este momento.<br>La comunidad ha traído todas las necesidades al Señor.</p>
      </div>
    </transition-group>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { supabase } from '@/services/supabase'

const prayerRequests = ref([])
const loading = ref(true)
let realtimeChannel = null

const fetchRequests = async () => {
  loading.value = true
  const { data, error } = await supabase
    .from('prayer_requests')
    .select('*')
    .eq('es_privado', false)
    .eq('estado', 'pendiente')
    .order('fecha_creacion', { ascending: false })
  
  if (!error) prayerRequests.value = data || []
  loading.value = false
}

const setupRealtime = () => {
  realtimeChannel = supabase.channel('public:prayer_requests')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'prayer_requests' }, payload => {
      if (payload.eventType === 'DELETE' || (payload.eventType === 'UPDATE' && payload.new.estado === 'orado')) {
         prayerRequests.value = prayerRequests.value.filter(req => req.id !== payload.old.id)
      } else if (payload.eventType === 'INSERT' && !payload.new.es_privado && payload.new.estado === 'pendiente') {
         prayerRequests.value.unshift(payload.new)
      }
    })
    .subscribe()
}

const prayFor = async (id) => {
  prayerRequests.value = prayerRequests.value.filter(req => req.id !== id)
  await supabase.from('prayer_requests').update({ estado: 'orado' }).eq('id', id)
}

const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime()
  const hs = Math.floor(diff / (1000 * 60 * 60))
  if (hs < 1) return 'Hace menos de una hora'
  if (hs < 24) return `Hace ${hs} horas`
  return `Hace ${Math.floor(hs / 24)} días`
}

onMounted(() => {
  fetchRequests()
  setupRealtime()
})

onUnmounted(() => {
  if (realtimeChannel) supabase.removeChannel(realtimeChannel)
})
</script>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.95);
}
.list-leave-to {
  opacity: 0;
  transform: translateY(-30px) scale(0.95);
}
.list-leave-active {
  position: absolute;
}
</style>
