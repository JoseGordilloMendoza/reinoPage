<template>
  <div class="min-h-screen flex flex-col bg-brand-background">

    <!-- ═══════════════════════════════════════
         NAVBAR  –  Responsive con Hamburger
    ═══════════════════════════════════════ -->
    <nav class="bg-brand-surface-lowest/90 backdrop-blur-md sticky top-0 z-50 border-b border-brand-outline-variant/20 transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16 md:h-20">

          <!-- Logo -->
          <router-link to="/" class="flex items-center gap-2 group flex-shrink-0">
            <div class="w-8 h-8 rounded-full bg-brand-primary-container/20 flex items-center justify-center group-hover:scale-105 transition-transform">
              <svg class="w-5 h-5 text-brand-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 12h3v8h14v-8h3L12 2zm0 2.83L17.17 10h-1.67V18H8.5v-8H6.83L12 4.83z"/></svg>
            </div>
            <span class="text-brand-on-surface font-extrabold text-xl md:text-2xl tracking-tight">Iglesia<span class="text-brand-primary ml-1">Reino</span></span>
          </router-link>

          <!-- Links de escritorio -->
          <div class="hidden md:flex md:items-center md:gap-6 lg:gap-8">
            <router-link v-for="link in navLinks" :key="link.to" :to="link.to"
              class="text-brand-on-surface-variant font-medium hover:text-brand-primary transition-colors text-[15px] relative group py-1">
              {{ link.label }}
              <span class="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary rounded-full group-hover:w-full transition-all duration-300"></span>
            </router-link>

            <div class="h-5 w-px bg-brand-outline-variant/40"></div>

            <router-link to="/login"
              class="px-5 py-2 rounded-full bg-brand-surface-low text-brand-on-surface text-sm font-bold hover:bg-brand-primary/10 hover:text-brand-primary transition-all duration-300">
              Intranet
            </router-link>
          </div>

          <!-- Botón Hamburger (solo móvil) -->
          <button
            @click="mobileMenuOpen = !mobileMenuOpen"
            class="md:hidden w-10 h-10 flex items-center justify-center rounded-xl text-brand-on-surface-variant hover:text-brand-primary hover:bg-brand-surface-low transition-colors"
            :aria-label="mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'"
          >
            <!-- Ícono hamburger → X animado -->
            <svg class="w-6 h-6 transition-transform duration-300" :class="mobileMenuOpen ? 'rotate-90' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Menú Móvil desplegable -->
      <transition name="mobile-menu">
        <div v-if="mobileMenuOpen" class="md:hidden border-t border-brand-outline-variant/20 bg-brand-surface-lowest/98 backdrop-blur-xl">
          <div class="px-4 py-4 space-y-1">
            <router-link
              v-for="link in navLinks"
              :key="link.to"
              :to="link.to"
              @click="mobileMenuOpen = false"
              class="flex items-center gap-3 px-4 py-3 rounded-xl text-brand-on-surface-variant font-medium hover:text-brand-primary hover:bg-brand-primary-container/10 transition-all duration-200 text-base"
            >
              <component :is="'span'" class="w-1.5 h-1.5 rounded-full bg-brand-primary flex-shrink-0"></component>
              {{ link.label }}
            </router-link>

            <div class="pt-2 pb-1">
              <router-link to="/login" @click="mobileMenuOpen = false"
                class="flex items-center justify-center w-full py-3 rounded-xl bg-brand-surface-low text-brand-on-surface font-bold hover:bg-brand-primary/10 hover:text-brand-primary transition-all duration-200">
                Intranet
              </router-link>
            </div>
          </div>
        </div>
      </transition>
    </nav>

    <!-- ═══════════════════════════════
         CONTENIDO PRINCIPAL
    ═══════════════════════════════ -->
    <main class="flex-grow">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Botón Flotante WhatsApp (izquierda) -->
    <WhatsAppButton />

    <!-- Reproductor Flotante (derecha) -->
    <FloatingPlayer />

    <!-- ═══════════════════════════════
         FOOTER
    ═══════════════════════════════ -->
    <footer class="bg-brand-on-surface mt-auto">
      <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 items-start">
          <!-- Marca -->
          <div class="space-y-3 text-center sm:text-left">
            <span class="text-brand-surface-lowest font-extrabold text-2xl tracking-tight">Iglesia<span class="text-brand-primary ml-1">Reino</span></span>
            <p class="text-brand-surface-low/70 text-sm max-w-xs mx-auto sm:mx-0 leading-relaxed">
              Un lugar para experimentar la gracia, el crecimiento y la comunidad.
            </p>
          </div>

          <!-- Links rápidos -->
          <div class="space-y-3 text-center sm:text-left">
            <p class="text-brand-surface-lowest/50 text-xs font-bold uppercase tracking-widest">Links rápidos</p>
            <div class="space-y-2">
              <router-link v-for="link in navLinks.slice(0,4)" :key="link.to" :to="link.to"
                class="block text-sm text-brand-surface-low/60 hover:text-brand-primary transition-colors">
                {{ link.label }}
              </router-link>
            </div>
          </div>

          <!-- Info -->
          <div class="space-y-3 text-center sm:text-right">
            <p class="text-brand-surface-lowest/50 text-xs font-bold uppercase tracking-widest">Ubicación</p>
            <p class="text-sm text-brand-surface-low/70 leading-relaxed">
              Urb. Ciudad Municipal Mz. J Lt 13<br/>
              Cerro Colorado, Arequipa, Perú
            </p>
            <p class="text-xs text-brand-surface-low/30 pt-4">
              © {{ new Date().getFullYear() }} Iglesia Reino de Dios. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import FloatingPlayer from '@/components/FloatingPlayer.vue'
import WhatsAppButton from '@/components/WhatsAppButton.vue'

const mobileMenuOpen = ref(false)

// Cerrar menú al cambiar de ruta
const router = useRouter()
router.afterEach(() => { mobileMenuOpen.value = false })

const navLinks = [
  { to: '/',           label: 'Inicio' },
  { to: '/predicas',   label: 'Prédicas' },
  { to: '/oraciones',  label: 'Muro de Oración' },
  { to: '/eventos',    label: 'Eventos' },
  { to: '/ministerios',label: 'Ministerios' },
  { to: '/contacto',   label: 'Planifica tu Visita' },
]
</script>

<style scoped>
/* Animación menú móvil */
.mobile-menu-enter-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.mobile-menu-leave-active {
  transition: all 0.2s ease-in;
}
.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* Transición de páginas */
.page-enter-active,
.page-leave-active {
  transition: all 0.25s ease;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
