<template>
  <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0c0a06]">
    <!-- Fondo base con gradiente acuático profundo -->
    <div class="absolute inset-0 bg-gradient-to-b from-[#0f0b06] via-[#0c0a06] to-[#0f0b06]"></div>
    
    <!-- Ondas de Agua (SVG Animado) -->
    <div class="waves-container absolute inset-0 opacity-45">
      <svg class="waves" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
      viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
        <defs>
          <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
        </defs>
        <g class="parallax">
          <use xlink:href="#gentle-wave" x="48" y="0" fill="rgba(212,175,55,0.1)" />
          <use xlink:href="#gentle-wave" x="48" y="3" fill="rgba(212,175,55,0.15)" />
          <use xlink:href="#gentle-wave" x="48" y="5" fill="rgba(212,175,55,0.05)" />
          <use xlink:href="#gentle-wave" x="48" y="7" fill="rgba(212,175,55,0.2)" />
        </g>
      </svg>
    </div>

    <!-- Brillos de Superficie (Caustics sutiles) -->
    <div class="caustics absolute inset-0 opacity-20"></div>

    <!-- Filtros de atmósfera -->
    <div class="absolute inset-0 bg-black/15 z-[1]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)] z-[2]"></div>
  </div>
</template>

<script setup>
// No logic needed for this CSS/SVG animation
</script>

<style scoped>
.waves-container {
  position: absolute;
  width: 100%;
  height: 100%;
  bottom: 0;
}

.waves {
  position: absolute;
  width: 100%;
  height: 100vh;
  bottom: 0;
  min-height: 100px;
  max-height: 1000px;
}

/* Animation */
.parallax > use {
  animation: move-forever 25s cubic-bezier(.55,.5,.45,.5)     infinite;
}
.parallax > use:nth-child(1) {
  animation-delay: -2s;
  animation-duration: 7s;
}
.parallax > use:nth-child(2) {
  animation-delay: -3s;
  animation-duration: 10s;
}
.parallax > use:nth-child(3) {
  animation-delay: -4s;
  animation-duration: 13s;
}
.parallax > use:nth-child(4) {
  animation-delay: -5s;
  animation-duration: 20s;
}

@keyframes move-forever {
  0% {
   transform: translate3d(-90px,0,0);
  }
  100% { 
    transform: translate3d(85px,0,0);
  }
}

/* Efecto de Caustics (Reflejos de agua) */
.caustics {
  background-image: url('https://www.transparenttextures.com/patterns/water.png');
  animation: water-move 30s linear infinite;
}

@keyframes water-move {
  from { background-position: 0 0; }
  to { background-position: 500px 1000px; }
}
</style>
