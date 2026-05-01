<template>
  <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden">
    <!-- El Canvas donde corre el Shader de WebGL -->
    <canvas ref="canvasRef" class="w-full h-full block"></canvas>
    
    <!-- Filtro de oscurecimiento sutil y Vignette para resaltar contenido -->
    <div class="absolute inset-0 bg-black/40 z-[1]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)] z-[2]"></div>
    
    <!-- Capa de Grano (Ruido) SVG para textura Premium -->
    <div class="absolute inset-0 opacity-[0.08] contrast-150 brightness-100 pointer-events-none z-[3]" 
         style="background-image: url('https://www.transparenttextures.com/patterns/p6.png');">
    </div>
    
    <!-- Overlay sutil para suavizar el blending con el contenido -->
    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50 z-[4]"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)
let gl = null
let program = null
let animationFrameId = null

// Colores base para TEMA OSCURO (Midnight Gold)
const colors = {
  c1: [0.02, 0.02, 0.02], // #050505 (Negro casi total)
  c2: [0.10, 0.08, 0.03], // #1a1508 (Marrón muy oscuro)
  c3: [0.54, 0.41, 0.08], // #8b6914 (Oro profundo)
}

const vertexShaderSource = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`

const fragmentShaderSource = `
  precision highp float;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform vec3 u_color1;
  uniform vec3 u_color2;
  uniform vec3 u_color3;

  // Función de ruido simple para movimiento orgánico
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float t = u_time * 0.15;
    
    // Crear capas de ruido para la "malla" dinámica
    float n1 = snoise(uv * 1.5 + t);
    float n2 = snoise(uv * 2.0 - t * 0.8 + n1 * 0.5);
    float n3 = snoise(uv * 1.0 + t * 0.5 + n2 * 0.3);
    
    // Mezclar los colores según el ruido
    vec3 color = mix(u_color1, u_color2, n1 * 0.5 + 0.5);
    color = mix(color, u_color3, n2 * 0.5 + 0.5);
    color = mix(color, u_color1, n3 * 0.3);
    
    // Añadir un poco de luminancia
    color += n3 * 0.05;
    
    gl_FragColor = vec4(color, 1.0);
  }
`

const createShader = (gl, type, source) => {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(shader))
    gl.deleteShader(shader)
    return null
  }
  return shader
}

const initGL = () => {
  const canvas = canvasRef.value
  gl = canvas.getContext('webgl')
  if (!gl) return

  const vs = createShader(gl, gl.VERTEX_SHADER, vertexShaderSource)
  const fs = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderSource)
  
  program = gl.createProgram()
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  gl.useProgram(program)

  const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1])
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW)

  const positionLocation = gl.getAttribLocation(program, 'position')
  gl.enableVertexAttribArray(positionLocation)
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0)
}

const resize = () => {
  if (!canvasRef.value || !gl) return
  const dpr = window.devicePixelRatio || 1
  canvasRef.value.width = window.innerWidth * dpr
  canvasRef.value.height = window.innerHeight * dpr
  gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
}

const render = (time) => {
  if (!gl || !program) return
  
  gl.useProgram(program)
  
  const timeLoc = gl.getUniformLocation(program, 'u_time')
  const resLoc = gl.getUniformLocation(program, 'u_resolution')
  const c1Loc = gl.getUniformLocation(program, 'u_color1')
  const c2Loc = gl.getUniformLocation(program, 'u_color2')
  const c3Loc = gl.getUniformLocation(program, 'u_color3')

  gl.uniform1f(timeLoc, time * 0.001)
  gl.uniform2f(resLoc, canvasRef.value.width, canvasRef.value.height)
  gl.uniform3fv(c1Loc, colors.c1)
  gl.uniform3fv(c2Loc, colors.c2)
  gl.uniform3fv(c3Loc, colors.c3)

  gl.drawArrays(gl.TRIANGLES, 0, 6)
  animationFrameId = requestAnimationFrame(render)
}

onMounted(() => {
  initGL()
  resize()
  window.addEventListener('resize', resize)
  render(0)
})

onUnmounted(() => {
  window.removeEventListener('resize', resize)
  cancelAnimationFrame(animationFrameId)
})
</script>

<style scoped>
canvas {
  filter: blur(40px); /* Desenfoque adicional para suavizar el shader */
  transform: scale(1.1); /* Evitar bordes blancos por el blur */
}
</style>
