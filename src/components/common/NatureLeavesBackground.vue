<template>
  <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0c0a06]">
    <!-- Fondo base oscuro -->
    <div class="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#1a1508]"></div>
    
    <!-- Contenedor de Hojas -->
    <div class="leaves-container absolute inset-0">
      <div v-for="n in 40" :key="n" class="leaf" :style="generateLeafStyle(n)">
        <svg viewBox="0 0 24 24" fill="currentColor" class="w-full h-full opacity-40">
          <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
        </svg>
      </div>
    </div>

    <!-- Filtros de atmósfera -->
    <div class="absolute inset-0 bg-black/15 z-[1]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)] z-[2]"></div>
    
    <!-- Grano Premium -->
    <div class="absolute inset-0 opacity-[0.05] contrast-150 pointer-events-none z-[3]" 
         style="background-image: url('https://www.transparenttextures.com/patterns/p6.png');">
    </div>
  </div>
</template>

<script setup>
const generateLeafStyle = (n) => {
  const total = 40
  const size = Math.random() * 50 + 40 // 40px a 90px
  
  // Distribución forzada por índice
  const sectionWidth = 100 / total
  const baseLeft = (n * sectionWidth)
  const leftOffset = (Math.random() * sectionWidth) - (sectionWidth / 2)
  const left = baseLeft + leftOffset

  const duration = Math.random() * 15 + 12 // 12s a 27s
  const delay = Math.random() * -30 
  const rotation = Math.random() * 360
  
  const colors = ['#d4af37', '#b8860b', '#1b3022', '#2d3e2d', '#3e2723', '#c5a028']
  const color = colors[Math.floor(Math.random() * colors.length)]

  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${left}%`,
    top: `-30%`,
    color: color,
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
    transform: `rotate(${rotation}deg)`,
  }
}
</script>

<style scoped>
.leaves-container {
  perspective: 1000px;
}

.leaf {
  position: absolute;
  animation-name: fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  filter: blur(1px);
}

@keyframes fall {
  0% {
    transform: translateY(0vh) translateX(0) rotate(0deg) scale(1);
    opacity: 0;
  }
  10% {
    opacity: 0.6;
  }
  90% {
    opacity: 0.6;
  }
  100% {
    transform: translateY(110vh) translateX(50px) rotate(360deg) scale(0.8);
    opacity: 0;
  }
}

/* Efecto de vaivén horizontal */
.leaf:nth-child(even) {
  animation-name: fall-variant;
}

@keyframes fall-variant {
  0% {
    transform: translateY(0vh) translateX(0) rotate(0deg) scale(0.8);
    opacity: 0;
  }
  10% {
    opacity: 0.5;
  }
  100% {
    transform: translateY(110vh) translateX(-80px) rotate(-180deg) scale(1.1);
    opacity: 0;
  }
}
</style>
