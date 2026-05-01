<template>
  <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#050505]">
    <!-- Fondo base oscuro profundo -->
    <div class="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#050506] to-[#121214]"></div>
    
    <!-- Láminas de Cristal Flotantes (3D CSS) -->
    <div class="glass-world absolute inset-0">
      <div v-for="n in 12" :key="n" class="glass-pane" :style="generatePaneStyle(n)">
        <div class="pane-inner"></div>
      </div>
    </div>

    <!-- Filtros de atmósfera -->
    <div class="absolute inset-0 bg-black/40 z-[1]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] z-[2]"></div>
    
    <!-- Grano Premium -->
    <div class="absolute inset-0 opacity-[0.06] contrast-150 pointer-events-none z-[3]" 
         style="background-image: url('https://www.transparenttextures.com/patterns/p6.png');">
    </div>
  </div>
</template>

<script setup>
const generatePaneStyle = (n) => {
  const width = Math.random() * 300 + 200
  const height = Math.random() * 400 + 300
  const left = Math.random() * 100
  const top = Math.random() * 100
  const duration = Math.random() * 30 + 20
  const delay = Math.random() * -30
  const rotateX = Math.random() * 60 - 30
  const rotateY = Math.random() * 60 - 30
  
  return {
    width: `${width}px`,
    height: `${height}px`,
    left: `${left}%`,
    top: `${top}%`,
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
    transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
  }
}
</script>

<style scoped>
.glass-world {
  perspective: 1500px;
}

.glass-pane {
  position: absolute;
  animation: float-pane linear infinite;
  opacity: 0.15;
}

.pane-inner {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), rgba(212, 175, 55, 0.02));
  backdrop-filter: blur(20px);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 2rem;
  box-shadow: 0 20px 50px rgba(0,0,0,0.3);
}

@keyframes float-pane {
  0% {
    transform: translateZ(0) translateY(0) rotateX(20deg) rotateY(10deg);
  }
  33% {
    transform: translateZ(200px) translateY(-50px) rotateX(10deg) rotateY(20deg);
  }
  66% {
    transform: translateZ(-100px) translateY(50px) rotateX(30deg) rotateY(-10deg);
  }
  100% {
    transform: translateZ(0) translateY(0) rotateX(20deg) rotateY(10deg);
  }
}

/* Variantes de movimiento para evitar sincronía */
.glass-pane:nth-child(even) {
  animation-direction: reverse;
  animation-duration: 45s;
}
</style>
