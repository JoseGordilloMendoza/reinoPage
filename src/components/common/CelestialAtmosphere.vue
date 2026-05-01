<template>
  <div class="celestial-container fixed inset-0 z-10 pointer-events-none overflow-hidden">
    <canvas ref="canvasRef"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)
let animationFrameId = null
const stars = []
const bokehs = []

// Configuración
const STAR_COUNT = 150
const BOKEH_COUNT = 15
const GOLD_PALETTE = ['#ffd700', '#d4af37', '#f3e5ab', '#ffffff']

class Star {
  constructor(canvas) {
    this.canvas = canvas
    this.init()
  }

  init() {
    this.x = Math.random() * this.canvas.width
    this.y = Math.random() * this.canvas.height
    this.size = Math.random() * 1.5
    this.opacity = Math.random()
    this.blinkSpeed = 0.01 + Math.random() * 0.02
    this.direction = 1
  }

  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`
    ctx.fill()
  }

  update() {
    this.opacity += this.blinkSpeed * this.direction
    if (this.opacity > 1 || this.opacity < 0.2) this.direction *= -1
  }
}

class Bokeh {
  constructor(canvas) {
    this.canvas = canvas
    this.init()
  }

  init() {
    this.x = Math.random() * this.canvas.width
    this.y = this.canvas.height + Math.random() * 100
    this.radius = 20 + Math.random() * 60
    this.color = GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)]
    this.opacity = 0.02 + Math.random() * 0.08
    this.speed = 0.2 + Math.random() * 0.5
    this.wobble = Math.random() * 0.02
    this.wobbleSpeed = Math.random() * 0.02
  }

  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
    ctx.fillStyle = this.color
    ctx.globalAlpha = this.opacity
    ctx.shadowBlur = 40
    ctx.shadowColor = this.color
    ctx.fill()
    ctx.globalAlpha = 1.0
    ctx.shadowBlur = 0
  }

  update() {
    this.y -= this.speed
    this.x += Math.sin(this.y * this.wobbleSpeed) * 0.5
    if (this.y < -this.radius * 2) this.init()
  }
}

const animate = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  stars.forEach(s => {
    s.update()
    s.draw(ctx)
  })

  bokehs.forEach(b => {
    b.update()
    b.draw(ctx)
  })

  animationFrameId = requestAnimationFrame(animate)
}

const handleResize = () => {
  if (canvasRef.value) {
    canvasRef.value.width = window.innerWidth
    canvasRef.value.height = window.innerHeight
  }
}

onMounted(() => {
  handleResize()
  window.addEventListener('resize', handleResize)
  
  const canvas = canvasRef.value
  for (let i = 0; i < STAR_COUNT; i++) stars.push(new Star(canvas))
  for (let i = 0; i < BOKEH_COUNT; i++) bokehs.push(new Bokeh(canvas))
  
  animate()
})

onUnmounted(() => {
  cancelAnimationFrame(animationFrameId)
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.celestial-container {
  width: 100vw;
  height: 100vh;
}
canvas {
  display: block;
}
</style>
