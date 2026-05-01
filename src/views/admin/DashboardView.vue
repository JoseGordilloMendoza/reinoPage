<template>
  <div class="animate-[fade-in-up_0.6s_ease-out_forwards]">
    <h2 class="text-3xl font-extrabold mb-8 text-brand-on-surface">Dashboard Resumen</h2>
    
    <!-- Widgets principales -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      
      <!-- Widget Prédicas -->
      <div class="bg-brand-surface-lowest p-7 rounded-[1.5rem] shadow-[0_20px_40px_-5px_rgba(121,89,0,0.05)] border border-brand-outline-variant/30 hover:shadow-[0_20px_40px_-5px_rgba(121,89,0,0.1)] transition-all duration-300">
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 rounded-[1rem] bg-brand-primary-container/20 flex items-center justify-center">
            <svg class="w-6 h-6 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664zM21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
        </div>
        <div class="text-4xl font-black text-brand-primary">{{ stats.predicas }}</div>
        <div class="text-brand-on-surface-variant text-sm font-bold mt-1">Prédicas</div>
      </div>
      
      <!-- Widget Directorio -->
      <router-link to="/admin/miembros" class="bg-brand-surface-lowest p-7 rounded-[1.5rem] shadow-[0_20px_40px_-5px_rgba(121,89,0,0.05)] border border-brand-outline-variant/30 hover:shadow-[0_20px_40px_-5px_rgba(121,89,0,0.1)] transition-all duration-300 group cursor-pointer block">
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 rounded-[1rem] bg-[#5a6b31]/10 flex items-center justify-center">
            <svg class="w-6 h-6 text-[#5a6b31]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          </div>
        </div>
        <div class="text-4xl font-black text-[#5a6b31]">{{ stats.contactos }}</div>
        <div class="text-brand-on-surface-variant text-sm font-bold mt-1">Contactos CRM</div>
      </router-link>
      
      <!-- Widget Visitas Pendientes -->
      <router-link to="/admin/visitas" class="bg-brand-surface-lowest p-7 rounded-[1.5rem] shadow-[0_20px_40px_-5px_rgba(121,89,0,0.05)] border border-brand-outline-variant/30 hover:shadow-[0_20px_40px_-5px_rgba(121,89,0,0.1)] transition-all duration-300 group cursor-pointer block relative">
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 rounded-[1rem] bg-orange-100 flex items-center justify-center">
            <svg class="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/></svg>
          </div>
          <!-- Notificación si hay pendientes -->
          <span v-if="stats.visitasPendientes > 0" class="absolute top-4 right-4 w-3 h-3 rounded-full bg-red-500 animate-pulse"></span>
        </div>
        <div class="text-4xl font-black text-orange-500">{{ stats.visitasPendientes }}</div>
        <div class="text-brand-on-surface-variant text-sm font-bold mt-1">Visitas Pendientes</div>
      </router-link>
      
      <!-- Widget Peticiones -->
      <div class="bg-brand-surface-lowest p-7 rounded-[1.5rem] shadow-[0_20px_40px_-5px_rgba(121,89,0,0.05)] border border-brand-outline-variant/30 hover:shadow-[0_20px_40px_-5px_rgba(121,89,0,0.1)] transition-all duration-300">
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 rounded-[1rem] bg-[#8b5a2b]/10 flex items-center justify-center">
            <svg class="w-6 h-6 text-[#8b5a2b]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
          </div>
        </div>
        <div class="text-4xl font-black text-[#8b5a2b]">{{ stats.peticiones }}</div>
        <div class="text-brand-on-surface-variant text-sm font-bold mt-1">Peticiones Oración</div>
      </div>
    </div>

    <!-- Módulo de asistencia (En desarrollo) -->
    <div class="bg-brand-surface-lowest p-8 rounded-[1.5rem] border border-dashed border-brand-outline-variant/40 flex items-center gap-6">
      <div class="w-14 h-14 rounded-[1.25rem] bg-slate-100 flex items-center justify-center flex-shrink-0">
        <svg class="w-7 h-7 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>
      </div>
      <div>
        <h3 class="font-bold text-slate-800 text-lg">Control de Asistencia</h3>
        <p class="text-slate-500 text-sm">Módulo en desarrollo — pronto podrás registrar asistencia por servicio y fecha.</p>
      </div>
      <span class="ml-auto bg-slate-100 text-slate-500 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider flex-shrink-0">Próximamente</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '@/services/supabase'

const stats = ref({ contactos: 0, predicas: 0, peticiones: 0, visitasPendientes: 0 })

const loadStats = async () => {
  try {
    const { count: cPredicas } = await supabase.from('sermons').select('*', { count: 'exact', head: true })
    const { count: cPeticiones } = await supabase.from('prayer_requests').select('*', { count: 'exact', head: true })
    const { count: cContactos } = await supabase.from('profiles').select('*', { count: 'exact', head: true })
    const { count: cVisitas } = await supabase.from('visit_requests').select('*', { count: 'exact', head: true }).or('estado.is.null,estado.eq.pendiente')
    
    if (cPredicas !== null) stats.value.predicas = cPredicas
    if (cPeticiones !== null) stats.value.peticiones = cPeticiones
    if (cContactos !== null) stats.value.contactos = cContactos
    if (cVisitas !== null) stats.value.visitasPendientes = cVisitas
  } catch (err) {
    console.error('Error loading stats:', err)
  }
}

onMounted(() => {
  loadStats()
})
</script>
