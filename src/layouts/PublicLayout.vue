<template>
  <div class="min-h-screen flex flex-col bg-brand-background">

    <!-- ═══════════════════════════════════════
         NAVBAR – ISLA FLOTANTE SÓLIDA
    ═══════════════════════════════════════ -->
    <header class="fixed top-0 left-0 right-0 z-50 flex justify-center p-3 md:p-4 pointer-events-none">
      <nav 
        class="floating-nav pointer-events-auto bg-[#141414] border border-[#d4af37]/30 rounded-full md:rounded-2xl px-6 md:px-10 py-3 md:py-4 flex items-center justify-between gap-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 max-w-7xl w-full"
        :class="{ 'nav-shrunk': scrollOffset > 50 }"
      >
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-3 group transition-all">
          <div class="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden border-2 border-[#d4af37]/40 group-hover:border-[#d4af37] transition-all">
            <img 
              src="https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/658874329_1255634666750525_2894516775053994481_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeEbD8heeg0BtiJHZSiRulydSCUrvyLhcFRIJSu_IuFwVCjVyyYlFceDIPdUAIc8-Y9ZgAllxIizQ6cP4HLeV5Pj&_nc_ohc=OE-7c3ETKuAQ7kNvwEX9fd5&_nc_oc=AdrZVSQTm-bRhhaHqj960fNQ2QMcehJtnbmSbPFejbpLT0TcQSChPR3MyQzFO1cB3OM&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=Bd-KJn2h5xMgPDINaP9vfw&_nc_ss=7b2a8&oh=00_Af312tVyoyVFGZRm7uPznCF6gKniixhRZ9N4iXhAp99O6w&oe=69F2D5E1" 
              alt="Logo" 
              class="w-full h-full object-cover"
            />
          </div>
          <span class="text-white font-black text-xl md:text-2xl tracking-tighter hidden sm:block">
            Reino<span class="text-[#d4af37] ml-1">Church</span>
          </span>
        </router-link>

        <!-- Links Escritorio -->
        <div class="hidden md:flex items-center gap-2 lg:gap-6 relative">
          <router-link 
            v-for="link in navLinks" 
            :key="link.to" 
            :to="link.to"
            class="nav-link px-4 py-2 text-base lg:text-lg font-black text-white/70 hover:text-white transition-all relative z-10"
            active-class="nav-link-active"
          >
            {{ link.label }}
          </router-link>
          
          <!-- Intranet -->
          <div class="h-6 w-px bg-white/10 mx-2"></div>
          <router-link to="/login" class="bg-[#d4af37] text-black px-6 py-2.5 rounded-full font-black text-sm uppercase tracking-widest hover:scale-105 transition-transform">
            Intranet
          </router-link>
        </div>

        <!-- Botón Hamburger (Móvil) -->
        <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden text-white p-2">
          <svg class="w-6 h-6" :class="{ 'rotate-90': mobileMenuOpen }" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </nav>

      <!-- Menú Móvil Fullscreen (Sólido) -->
      <transition name="fade">
        <div v-if="mobileMenuOpen" class="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center pointer-events-auto p-10">
          <button @click="mobileMenuOpen = false" class="absolute top-10 right-10 text-[#d4af37]">
            <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
          <div class="space-y-8 text-center">
            <router-link 
              v-for="link in navLinks" 
              :key="link.to" 
              :to="link.to" 
              @click="mobileMenuOpen = false"
              class="block text-4xl font-black text-white hover:text-[#d4af37] transition-all tracking-tighter"
            >
              {{ link.label }}
            </router-link>
            <router-link to="/login" @click="mobileMenuOpen = false" class="block text-2xl font-black text-[#d4af37] border-t border-white/10 pt-8">
              INTRANET
            </router-link>
          </div>
        </div>
      </transition>
    </header>

    <!-- CONTENIDO -->
    <main class="flex-grow">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <WhatsAppButton />
    <FloatingPlayer />

    <!-- FOOTER (SÓLIDO) -->
    <footer class="bg-[#050505] border-t border-[#d4af37]/20 py-20 px-4 relative z-20">
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div class="md:col-span-2 space-y-6">
          <div class="flex items-center gap-3">
            <span class="text-white font-black text-3xl tracking-tighter">Reino<span class="text-[#d4af37]">Church</span></span>
          </div>
          <p class="text-white/40 text-lg font-medium leading-relaxed max-w-sm">
            Un lugar para el encuentro real con Dios y la comunidad. Diseñando el Reino en la tierra.
          </p>
        </div>
        <div class="space-y-6">
          <p class="text-[#d4af37] font-black uppercase tracking-widest text-xs">Menu</p>
          <router-link v-for="link in navLinks" :key="link.to" :to="link.to" class="block text-white/60 hover:text-white font-bold transition-all">
            {{ link.label }}
          </router-link>
        </div>
        <div class="space-y-6">
          <p class="text-[#d4af37] font-black uppercase tracking-widest text-xs">Donde estamos</p>
          <p class="text-white/60 font-bold leading-relaxed">Urb. Ciudad Municipal Mz. J Lt 13 <br/> Cerro Colorado, Arequipa</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import FloatingPlayer from '@/components/FloatingPlayer.vue'
import WhatsAppButton from '@/components/WhatsAppButton.vue'

const mobileMenuOpen = ref(false)
const scrollOffset = ref(0)
const router = useRouter()

const handleScroll = () => {
  scrollOffset.value = window.pageYOffset
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

router.afterEach(() => { mobileMenuOpen.value = false })

const navLinks = [
  { to: '/',           label: 'Inicio' },
  { to: '/predicas',   label: 'Prédicas' },
  { to: '/oraciones',  label: 'Muro' },
  { to: '/eventos',    label: 'Eventos' },
  { to: '/ministerios',label: 'Ministerios' },
  { to: '/contacto',   label: 'Visítanos' },
]
</script>

<style scoped>
.floating-nav {
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.nav-shrunk {
  max-width: 1200px;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
  gap: 2rem;
  background: #000;
  border-color: rgba(212, 175, 55, 0.5);
}

.nav-shrunk .nav-link {
  font-size: 1rem;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
}

.nav-link-active {
  color: #d4af37 !important;
}

.nav-link-active::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 1rem;
  right: 1rem;
  height: 2px;
  background: #d4af37;
  border-radius: 2px;
}

.page-enter-active, .page-leave-active { transition: all 0.3s ease; }
.page-enter-from, .page-leave-to { opacity: 0; transform: translateY(10px); }

.fade-enter-active, .fade-leave-active { transition: opacity 0.5s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
