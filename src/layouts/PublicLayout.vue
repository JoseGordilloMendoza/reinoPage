<template>
  <div class="min-h-screen flex flex-col bg-brand-background">
    <!-- Navbar Pública - Estilo "Aurea Grace" -->
    <nav class="bg-brand-surface-lowest/80 backdrop-blur-md sticky top-0 z-50 border-b border-brand-outline-variant/30 transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-20">
          <div class="flex items-center">
            <!-- Logo -->
            <router-link to="/" class="flex items-center gap-2 group">
              <!-- Icono sutil simulando luz/iglesia -->
              <div class="w-8 h-8 rounded-full bg-brand-primary-container/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                <svg class="w-5 h-5 text-brand-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 12h3v8h14v-8h3L12 2zm0 2.83L17.17 10h-1.67V18H8.5v-8H6.83L12 4.83z"/></svg>
              </div>
              <span class="text-brand-on-surface font-extrabold text-2xl tracking-tight">Iglesia<span class="text-brand-primary ml-1">Reino</span></span>
            </router-link>
          </div>
          
          <div class="hidden sm:flex sm:items-center sm:space-x-8">
            <router-link to="/" class="text-brand-on-surface-variant font-medium hover:text-brand-primary transition-colors py-2 text-[15px]">Inicio</router-link>
            <router-link to="/predicas" class="text-brand-on-surface-variant font-medium hover:text-brand-primary transition-colors py-2 text-[15px]">Prédicas</router-link>
            <router-link to="/oraciones" class="text-brand-on-surface-variant font-medium hover:text-brand-primary transition-colors py-2 text-[15px]">Muro de Oración</router-link>
            <router-link to="/eventos" class="text-brand-on-surface-variant font-medium hover:text-brand-primary transition-colors py-2 text-[15px]">Eventos</router-link>
            <router-link to="/ministerios" class="text-brand-on-surface-variant font-medium hover:text-brand-primary transition-colors py-2 text-[15px]">Ministerios</router-link>
            <router-link to="/contacto" class="text-brand-on-surface-variant font-medium hover:text-brand-primary transition-colors py-2 text-[15px]">Planifica tu Visita</router-link>
            
            <div class="h-6 w-px bg-brand-outline-variant/40 mx-2"></div>
            
            <!-- Botón Intranet -->
            <router-link to="/login" class="px-5 py-2.5 rounded-full bg-brand-surface-low text-brand-on-surface text-sm font-bold hover:bg-brand-primary/10 hover:text-brand-primary transition-all duration-300">
              Intranet
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Contenedor Principal (Donde cargan las vistas) -->
    <main class="flex-grow">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Reproductor Flotante persistente Globalmente -->
    <FloatingPlayer />

    <!-- Footer Acogedor -->
    <footer class="bg-brand-on-surface mt-auto">
      <div class="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-center md:items-start">
          <div class="space-y-4">
             <span class="text-brand-surface-lowest font-extrabold text-2xl tracking-tight">Iglesia<span class="text-brand-primary ml-1">Reino</span></span>
             <p class="text-brand-surface-low/70 text-sm max-w-xs mx-auto md:mx-0">
               Un lugar para experimentar la gracia, el crecimiento y la comunidad.
             </p>
          </div>
          
          <div class="space-y-4 text-center md:text-right md:col-span-2">
            <p class="text-sm text-brand-surface-low/50 font-medium">
              Arequipa, Perú
            </p>
            <p class="text-sm text-brand-surface-low/30">
               &copy; {{ new Date().getFullYear() }} Iglesia Reino de Dios. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import FloatingPlayer from '@/components/FloatingPlayer.vue'
</script>
