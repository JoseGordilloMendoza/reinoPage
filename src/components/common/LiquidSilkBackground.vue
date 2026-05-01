<template>
  <div class="fixed inset-0 z-0 pointer-events-none overflow-hidden">
    <!-- El Canvas para el Shader de Seda Líquida -->
    <canvas ref="canvasRef" class="w-full h-full block"></canvas>
    
    <!-- Filtro de oscurecimiento y profundidad -->
    <div class="absolute inset-0 bg-black/50 z-[1]"></div>
    <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.7)_100%)] z-[2]"></div>
    
    <!-- Textura de Ruido SVG para evitar banding y dar tacto -->
    <div class="absolute inset-0 opacity-[0.12] contrast-150 brightness-100 pointer-events-none z-[3]" 
         style="background-image: url('https://www.transparenttextures.com/patterns/p6.png');">
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)
let gl = null
let program = null
let animationFrameId = null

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

  // Función de ruido para la distorsión líquida
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
    const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy) );
    vec3 x0 =   v - i + dot(i, C.xxx) ;
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min( g.xyz, l.zxy );
    vec3 i2 = max( g.xyz, l.zxy );
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute( permute( permute(
               i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
             + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
             + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));
    float n_ = 0.142857142857;
    vec3  ns = n_ * D.wyz - i.xz;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_ );
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4( x.xy, y.xy );
    vec4 b1 = vec4( x.zw, y.zw );
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;
    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                  dot(p2,x2), dot(p3,x3) ) );
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float t = u_time * 0.2;
    
    // Deformar las coordenadas UV como líquido
    float distortion = snoise(vec3(uv * 2.0, t)) * 0.5;
    vec2 liquidUv = uv + vec2(distortion);
    
    // Capas de color para el efecto "Seda Dorada"
    float layer1 = snoise(vec3(liquidUv * 1.5, t * 0.5));
    float layer2 = snoise(vec3(liquidUv * 3.0, t * 0.3));
    
    // Paleta: Midnight Gold
    vec3 color1 = vec3(0.04, 0.04, 0.04); // Deep Midnight
    vec3 color2 = vec3(0.54, 0.41, 0.08); // Gold #8b6914
    vec3 color3 = vec3(0.15, 0.12, 0.05); // Charcoal Gold
    
    vec3 finalColor = mix(color1, color2, layer1 * 0.3 + 0.3);
    finalColor = mix(finalColor, color3, layer2 * 0.5 + 0.5);
    
    // Brillos de seda (especular sutil)
    float highlight = pow(max(0.0, layer1), 5.0) * 0.15;
    finalColor += highlight;
    
    gl_FragColor = vec4(finalColor, 1.0);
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
  gl.uniform1f(timeLoc, time * 0.001)
  gl.uniform2f(resLoc, canvasRef.value.width, canvasRef.value.height)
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
  filter: contrast(1.1) brightness(0.9);
}
</style>
