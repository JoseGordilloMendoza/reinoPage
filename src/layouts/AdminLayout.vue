<template>
  <div class="min-h-screen bg-brand-background flex">
    <aside class="w-64 bg-brand-surface-lowest border-r border-brand-outline-variant/30 hidden md:flex flex-col shadow-[4px_0_24px_rgba(121,89,0,0.02)] z-10">
      <div class="h-20 flex items-center px-8 border-b border-brand-outline-variant/20">
        <span class="text-2xl font-extrabold text-brand-on-surface tracking-tight">Panel <span class="text-brand-primary">Reino</span></span>
      </div>
      <div class="flex-1 py-8 px-4 space-y-3">
        <router-link to="/admin" class="flex items-center px-4 py-3 rounded-[1rem] font-medium text-brand-on-surface-variant hover:bg-brand-surface-low hover:text-brand-primary transition-all duration-300" exact-active-class="bg-brand-primary-container/20 text-brand-primary font-bold shadow-sm">
           Dashboard
        </router-link>
        <router-link to="/admin/predicas" class="flex items-center px-4 py-3 rounded-[1rem] font-medium text-brand-on-surface-variant hover:bg-brand-surface-low hover:text-brand-primary transition-all duration-300" active-class="bg-brand-primary-container/20 text-brand-primary font-bold shadow-sm">
           Prédicas
        </router-link>
        <router-link to="/admin/eventos" class="flex items-center px-4 py-3 rounded-[1rem] font-medium text-brand-on-surface-variant hover:bg-brand-surface-low hover:text-brand-primary transition-all duration-300" active-class="bg-brand-primary-container/20 text-brand-primary font-bold shadow-sm">
           Eventos
        </router-link>
        <router-link to="/admin/oraciones" class="flex items-center px-4 py-3 rounded-[1rem] font-medium text-brand-on-surface-variant hover:bg-brand-surface-low hover:text-brand-primary transition-all duration-300" active-class="bg-brand-primary-container/20 text-brand-primary font-bold shadow-sm">
           Peticiones
        </router-link>
        <router-link to="/admin/miembros" class="flex items-center px-4 py-3 rounded-[1rem] font-medium text-brand-on-surface-variant hover:bg-brand-surface-low hover:text-brand-primary transition-all duration-300" active-class="bg-brand-primary-container/20 text-brand-primary font-bold shadow-sm">
           Directorio CRM
        </router-link>
        <router-link to="/admin/visitas" class="flex items-center px-4 py-3 rounded-[1rem] font-medium text-brand-on-surface-variant hover:bg-brand-surface-low hover:text-brand-primary transition-all duration-300" active-class="bg-brand-primary-container/20 text-brand-primary font-bold shadow-sm">
           Solicitudes de Visita
        </router-link>
      </div>
      <div class="p-4 border-t border-brand-outline-variant/20 space-y-2">
        <router-link to="/" class="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-brand-on-surface-variant hover:bg-brand-surface-low hover:text-brand-primary rounded-[1rem] transition-all duration-300">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
          Ver Sitio Web
        </router-link>
        <button @click="logout" class="w-full flex justify-center items-center gap-2 px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 hover:text-red-700 rounded-[1rem] transition-all duration-300">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          Cerrar Sesión
        </button>
      </div>
    </aside>

    <!-- Contenido Admin -->
    <main class="flex-1 flex flex-col min-w-0">
      <header class="bg-brand-surface-lowest h-20 border-b border-brand-outline-variant/20 flex items-center justify-between px-8 shadow-[0_4px_24px_rgba(121,89,0,0.02)] z-0">
        <h1 class="text-xl font-bold text-brand-on-surface">Administración del Sistema</h1>
        <router-link to="/" class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-surface-low text-brand-on-surface-variant text-sm font-semibold hover:text-brand-primary hover:bg-brand-primary-container/10 transition-all">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
          Ir al Sitio
        </router-link>
      </header>
      <div class="flex-1 overflow-auto p-8 relative">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { supabase } from '@/services/supabase'

const router = useRouter()

const logout = async () => {
  await supabase.auth.signOut()
  router.push('/login')
}
</script>
