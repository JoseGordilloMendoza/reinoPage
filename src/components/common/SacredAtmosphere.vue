<template>
  <div class="sacred-atmosphere fixed inset-0 z-0 bg-[#0c0a06] overflow-hidden pointer-events-none">
    
    <!-- ═══════════ IMAGEN HERO ═══════════ -->
    <div class="absolute inset-0 z-0 overflow-hidden">
      <img 
        src="https://atcgzeumujvvrdryjeay.supabase.co/storage/v1/object/public/images/reino_wallpaper.jpg" 
        class="w-full h-full object-cover transition-all duration-700 opacity-50"
        :style="{ 
          transform: `scale(${1.05 + scrollOffset * 0.00005})`
        }"
        alt="Alabanza Iglesia Reino"
      />
      <!-- Capa 1: base persistente — mínimo contraste garantizado en toda la imagen -->
      <div class="absolute inset-0 bg-black/40"></div>
      <!-- Capa 2: gradiente — refuerza el hero arriba, mantiene gris en medio, funde al cálido abajo -->
      <div class="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-[#0c0a06]"></div>
    </div>

    <!-- ═══════════ GLOW CENTRAL (AMBIENTE CÁLIDO) ═══════════ -->
    <div class="absolute inset-0 z-10 pointer-events-none flex items-center justify-center">
      <div class="central-glow"></div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrollOffset = ref(0)

const handleScroll = () => {
  scrollOffset.value = window.pageYOffset
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.central-glow {
  width: 80vw;
  height: 80vh;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.12) 0%, transparent 60%);
  filter: blur(100px);
  animation: breathe 10s infinite ease-in-out;
}

@keyframes breathe {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 0.9; transform: scale(1.1); }
}
</style>
