<template>
  <div class="absolute inset-0 z-0 pointer-events-none overflow-hidden">
    <!-- Partículas de Polvo Sagrado (Sparks) -->
    <div class="particles-container absolute inset-0">
      <div v-for="n in 120" :key="n" class="particle" :style="generateParticleStyle(n)"></div>
    </div>

    <!-- Filtros de atmósfera sutiles -->
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] z-[2]"></div>
  </div>
</template>

<script setup>
const generateParticleStyle = (n) => {
  const size = Math.random() * 4 + 3 // 3px a 7px
  const left = Math.random() * 100
  const top = Math.random() * 110 // Empezar un poco abajo o repartidas
  const duration = Math.random() * 15 + 10 // 10s a 25s
  const delay = Math.random() * -25
  
  // Colores: Oro intenso y Blanco Cálido
  const colors = ['#d4af37', '#ffd700', '#f3e5ab', '#ffffff']
  const color = colors[Math.floor(Math.random() * colors.length)]

  return {
    width: `${size}px`,
    height: `${size}px`,
    left: `${left}%`,
    top: `${top}%`,
    backgroundColor: color,
    boxShadow: `0 0 ${size * 3}px ${color}`,
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
    opacity: Math.random() * 0.4 + 0.2, // Más visibles
  }
}
</script>

<style scoped>
.particle {
  position: absolute;
  border-radius: 50%;
  animation: float-around linear infinite;
}

@keyframes float-around {
  0% {
    transform: translate(0, 0) scale(1);
    opacity: 0;
  }
  20% {
    opacity: 0.4;
  }
  80% {
    opacity: 0.4;
  }
  100% {
    transform: translate(calc(Math.random() * 100px - 50px), -100vh) scale(0.5);
    opacity: 0;
  }
}

/* Sobreescribimos la animación para que sea errática y lenta */
.particle {
  animation: float-sacred 25s infinite linear;
}

@keyframes float-sacred {
  0% {
    transform: translateY(0) translateX(0) scale(1);
    opacity: 0;
  }
  10% { opacity: 0.4; }
  50% { transform: translateY(-50vh) translateX(50px) scale(1.2); }
  90% { opacity: 0.4; }
  100% { transform: translateY(-100vh) translateX(-20px) scale(0.5); opacity: 0; }
}
</style>
