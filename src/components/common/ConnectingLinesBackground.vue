<template>
  <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#0c0a06]">
    <!-- Fondo base oscuro -->
    <div class="absolute inset-0 bg-gradient-to-br from-[#0f0b06] via-[#0c0a06] to-[#0f0b06]"></div>
    
    <!-- Canvas para la Red de Conexión -->
    <canvas ref="canvasRef" class="w-full h-full block opacity-55"></canvas>

    <!-- Filtros de atmósfera -->
    <div class="absolute inset-0 bg-black/10 z-[1]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.5)_100%)] z-[2]"></div>
    
    <!-- Grano Premium -->
    <div class="absolute inset-0 opacity-[0.05] contrast-125 pointer-events-none z-[3]" 
         style="background-image: url('https://www.transparenttextures.com/patterns/p6.png');">
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)
let animationFrameId = null

const initNetwork = () => {
  const canvas = canvasRef.value
  const ctx = canvas.getContext('2d')
  let particles = []
  const particleCount = 45
  
  const resize = () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  }

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width
      this.y = Math.random() * canvas.height
      this.vx = (Math.random() - 0.5) * 0.3
      this.vy = (Math.random() - 0.5) * 0.3
      this.radius = Math.random() * 1.3 + 1.5
    }

    update() {
      this.x += this.vx
      this.y += this.vy

      if (this.x < 0 || this.x > canvas.width) this.vx *= -1
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1
    }

    draw() {
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(212, 175, 55, 0.7)'
      ctx.fill()
    }
  }

  const createParticles = () => {
    particles = []
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }
  }

  const drawLines = () => {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x
        const dy = particles[i].y - particles[j].y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 130) {
          ctx.beginPath()
          ctx.moveTo(particles[i].x, particles[i].y)
          ctx.lineTo(particles[j].x, particles[j].y)
          ctx.strokeStyle = `rgba(212, 175, 55, ${(1 - distance / 130) * 0.45})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }
    }
  }

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    particles.forEach(p => {
      p.update()
      p.draw()
    })
    drawLines()
    animationFrameId = requestAnimationFrame(animate)
  }

  window.addEventListener('resize', resize)
  resize()
  createParticles()
  animate()
}

onMounted(() => {
  initNetwork()
})

onUnmounted(() => {
  cancelAnimationFrame(animationFrameId)
})
</script>

<style scoped>
canvas {
  filter: blur(0.5px);
}
</style>
