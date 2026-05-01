<template>
  <div class="holy-cross-container fixed inset-0 z-0 bg-[#050505] overflow-hidden pointer-events-none">
    
    <!-- ═══════════ RAYOS DE LUZ (GOD RAYS) ═══════════ -->
    <div class="absolute inset-0 flex items-center justify-center">
      <div class="god-ray ray-v h-[200vh] w-[2px] bg-gradient-to-b from-transparent via-[#d4af37]/20 to-transparent blur-md"></div>
      <div class="god-ray ray-h w-[200vw] h-[2px] bg-gradient-to-r from-transparent via-[#d4af37]/10 to-transparent blur-md"></div>
    </div>

    <!-- ═══════════ LA CRUZ (SVG MINIMALISTA) ═══════════ -->
    <div class="absolute inset-0 flex items-center justify-center overflow-visible">
      <svg width="400" height="600" viewBox="0 0 400 600" class="drop-shadow-[0_0_50px_rgba(212,175,55,0.3)]">
        <defs>
          <linearGradient id="crossGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="transparent" />
            <stop offset="30%" stop-color="#d4af37" />
            <stop offset="70%" stop-color="#d4af37" />
            <stop offset="100%" stop-color="transparent" />
          </linearGradient>
          <radialGradient id="centerGlow">
            <stop offset="0%" stop-color="#fff" stop-opacity="0.8" />
            <stop offset="50%" stop-color="#d4af37" stop-opacity="0.3" />
            <stop offset="100%" stop-color="transparent" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Eje Vertical -->
        <rect x="198" y="50" width="4" height="500" rx="2" fill="url(#crossGradient)" class="cross-line animate-pulse-slow" />
        
        <!-- Eje Horizontal -->
        <rect x="100" y="200" width="200" height="4" rx="2" fill="#d4af37" fill-opacity="0.6" class="cross-line" />

        <!-- Punto de Luz Central -->
        <circle cx="200" cy="202" r="30" fill="url(#centerGlow)" class="animate-flare" />
      </svg>
    </div>

    <!-- ═══════════ ATMÓSFERA (HUMO/NIEBLA SUTIL) ═══════════ -->
    <div class="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black opacity-60"></div>
    
    <!-- Partículas Integradas -->
    <div class="absolute inset-0" ref="particlesRef"></div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'

const particlesRef = ref(null)

onMounted(() => {
  // Opcional: Podríamos añadir una lógica de partículas mínima aquí
  // o simplemente dejar que el CSS haga el trabajo pesado de la atmósfera.
})
</script>

<style scoped>
.holy-cross-container {
  perspective: 1000px;
}

.god-ray {
  position: absolute;
  mix-blend-mode: screen;
}

.ray-v {
  animation: ray-sweep-v 8s ease-in-out infinite;
}

.ray-h {
  animation: ray-sweep-h 12s ease-in-out infinite;
}

@keyframes ray-sweep-v {
  0%, 100% { transform: translateX(-20px) rotate(2deg); opacity: 0.1; }
  50% { transform: translateX(20px) rotate(-2deg); opacity: 0.3; }
}

@keyframes ray-sweep-h {
  0%, 100% { transform: translateY(-30px); opacity: 0.05; }
  50% { transform: translateY(30px); opacity: 0.15; }
}

.animate-pulse-slow {
  animation: pulse-glow 6s ease-in-out infinite;
}

@keyframes pulse-glow {
  0%, 100% { opacity: 0.4; filter: blur(1px); }
  50% { opacity: 1; filter: blur(0px); }
}

.animate-flare {
  animation: flare-breath 4s ease-in-out infinite;
}

@keyframes flare-breath {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.5); opacity: 0.8; }
}

.bg-gradient-radial {
  background: radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.8) 100%);
}
</style>
