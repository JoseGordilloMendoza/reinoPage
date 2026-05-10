<template>
  <div class="home-page bg-[#0c0a06] overflow-x-hidden min-h-screen">
    
    <!-- ═══════════ FONDO OPTIMIZADO (SACRED ATMOSPHERE + CELESTIAL) ═══════════ -->
    <SacredAtmosphere />
    <CelestialAtmosphere class="opacity-60" />

    <!-- ═══════════ CONTENIDO SOBRE EL FONDO ═══════════ -->
    <div class="relative z-10">
      
      <!-- HERO -->
      <section class="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
        <!-- Gradiente propio del hero para garantizar legibilidad del texto -->
        <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent pointer-events-none"></div>
        <div class="text-center px-4 max-w-5xl mx-auto">
          <!-- Logo Característico -->
          <div class="reveal-up mb-6 flex justify-center">
            <div class="relative w-20 h-20 md:w-28 md:h-28 rounded-full border border-white/20 shadow-[0_0_60px_rgba(255,255,255,0.06)] animate-float p-1">
              <img 
                src="https://atcgzeumujvvrdryjeay.supabase.co/storage/v1/object/public/images/logo2_reino.jpg" 
                alt="Logo Iglesia Reino" 
                class="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          <!-- Eyebrow: contexto antes del golpe visual de REINO -->
          <p class="reveal-up text-xs font-semibold uppercase tracking-[0.5em] text-white/40 mb-5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">Iglesia Reino &nbsp;·&nbsp; Arequipa, Perú</p>

          <h1 class="reveal-up delay-200 flex flex-col items-center">
            <span class="text-6xl sm:text-7xl md:text-[12rem] font-black text-transparent bg-clip-text bg-gradient-to-b from-[#ffd700] via-[#d4af37] to-[#b8860b] leading-[0.8] tracking-tighter drop-shadow-[0_20px_50px_rgba(212,175,55,0.4)]">
              REINO
            </span>
            <span class="text-4xl sm:text-5xl md:text-[6rem] font-black text-white/20 tracking-[0.2em] -mt-2 md:-mt-6">
              CHURCH
            </span>
          </h1>

          <p class="reveal-up delay-400 text-xl md:text-2xl text-white/85 mb-14 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]" style="font-family: var(--font-playfair); font-style: italic;">
            "No es con ejército, ni con fuerza, sino con mi Espíritu..."
            <span class="block text-sm text-white/35 mt-3 not-italic tracking-[0.3em]">— Zacarías 4:6</span>
          </p>

          <div class="reveal-up delay-600 flex flex-col sm:flex-row gap-6 justify-center">
            <router-link to="/contacto"
              class="group bg-[#d4af37] text-black hover:bg-[#ffd700] py-6 px-16 rounded-full font-black shadow-2xl transition-all duration-500 hover:-translate-y-2 flex items-center justify-center gap-3 text-sm uppercase tracking-widest">
              Únete a la Familia
              <svg class="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </router-link>
            <router-link to="/ministerios"
              class="bg-white/5 hover:bg-white/10 backdrop-blur-xl text-white py-6 px-16 rounded-full font-black border border-white/10 transition-all duration-500 text-sm uppercase tracking-widest">
              Explorar Ministerios
            </router-link>
          </div>
        </div>

        <!-- Scroll indicator -->
        <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-bounce">
          <span class="text-[10px] uppercase tracking-[0.4em] text-white/70">Scroll</span>
          <svg class="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
        </div>
      </section>

      <!-- SECCIÓN EVENTO ESPECIAL -->
      <section v-if="eventoEspecial.activo" class="py-16 px-4 relative z-20 -mt-20 mb-10 reveal-up">
        <div class="max-w-6xl mx-auto relative">

          <!-- WRAPPER EXTERNO: tiene los ornamentos — sin overflow-hidden para que no se recorten -->
          <div class="relative rounded-[2rem] p-[2px] shadow-2xl group transition-all duration-700 hover:scale-[1.01]"
               :style="{ background: `linear-gradient(135deg, ${eventoEspecial.colorPrincipal}90, transparent 50%, ${eventoEspecial.colorPrincipal}90)`, boxShadow: `0 30px 80px ${eventoEspecial.colorPrincipal}35` }">

            <!-- ORNAMENTOS en el wrapper externo → libres del overflow-hidden -->
            <img v-if="eventoEspecial.imagenOrnamento" :src="eventoEspecial.imagenOrnamento"
                 class="absolute -top-10 -left-10 w-44 h-44 md:w-60 md:h-60 object-contain pointer-events-none drop-shadow-2xl z-30 -rotate-12 group-hover:-rotate-6 group-hover:scale-110 transition-all duration-1000 origin-center" />

            <img v-if="eventoEspecial.imagenOrnamento" :src="eventoEspecial.imagenOrnamento"
                 class="absolute -bottom-10 -right-10 w-44 h-44 md:w-60 md:h-60 object-contain pointer-events-none drop-shadow-2xl z-30 rotate-[155deg] group-hover:rotate-[170deg] group-hover:scale-110 transition-all duration-1000 origin-center" />

            <!-- INNER: overflow-hidden solo aquí, sin ornamentos dentro -->
            <div class="relative rounded-[1.85rem] overflow-hidden bg-gradient-to-br from-[#0f0b06] to-[#0c0a06] w-full h-full">

              <!-- Glow de color dinámico -->
              <div class="absolute inset-0 transition-colors duration-700" :style="{ backgroundColor: `${eventoEspecial.colorPrincipal}06` }"></div>
              <div class="absolute -top-32 -right-32 w-96 h-96 blur-[120px] rounded-full" :style="{ backgroundColor: `${eventoEspecial.colorPrincipal}25` }"></div>
              <div class="absolute -bottom-20 -left-20 w-64 h-64 blur-[80px] rounded-full" :style="{ backgroundColor: `${eventoEspecial.colorPrincipal}15` }"></div>

              <!-- Patrón de puntos sutil — da textura y vida -->
              <div class="absolute inset-0 opacity-[0.04] pointer-events-none"
                   style="background-image: radial-gradient(circle, white 1px, transparent 1px); background-size: 24px 24px;"></div>

              <div class="grid md:grid-cols-5 items-stretch relative z-10">

                <!-- Contenido -->
                <div class="md:col-span-3 p-10 md:p-14 flex flex-col justify-center space-y-6">
                  <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-black uppercase tracking-widest w-fit"
                       :style="{ backgroundColor: `${eventoEspecial.colorPrincipal}15`, borderColor: `${eventoEspecial.colorPrincipal}50`, color: eventoEspecial.colorPrincipal }">
                    <span class="w-2 h-2 rounded-full animate-pulse" :style="{ backgroundColor: eventoEspecial.colorPrincipal }"></span>                  </div>

                  <h2 class="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter leading-tight drop-shadow-lg">
                    {{ eventoEspecial.titulo }}
                  </h2>

                  <p class="text-white/70 text-lg md:text-xl leading-relaxed max-w-lg">
                    {{ eventoEspecial.descripcion }}
                  </p>

                  <div class="flex flex-wrap items-center gap-6 pt-2">
                    <router-link :to="eventoEspecial.botonLink"
                      class="inline-flex items-center gap-2 text-white font-black px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-1 hover:brightness-110"
                      :style="{ backgroundColor: eventoEspecial.colorPrincipal, boxShadow: `0 12px 35px ${eventoEspecial.colorPrincipal}55` }">
                      {{ eventoEspecial.botonTexto }}
                    </router-link>
                    <span class="text-white/50 font-semibold uppercase tracking-widest text-sm flex items-center gap-2">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                      {{ eventoEspecial.fecha }}
                    </span>
                  </div>
                </div>

                <!-- Imagen del evento -->
                <div class="hidden md:block md:col-span-2 relative min-h-[320px] border-l overflow-hidden"
                     :style="{ borderColor: `${eventoEspecial.colorPrincipal}25` }">
                  <div class="absolute inset-0 bg-gradient-to-r from-[#0f0b06] via-[#0f0b06]/30 to-transparent z-10 pointer-events-none"></div>
                  <img :src="eventoEspecial.imagen" alt="Evento Especial"
                       class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms] origin-center" />
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECCIÓN BENTO -->
      <section class="py-32 px-4 relative">
        <div class="max-w-7xl mx-auto">
          <div class="flex flex-col lg:flex-row items-end justify-between mb-20 gap-10">
            <div class="max-w-2xl reveal-left">
              <h2 class="text-xs font-semibold uppercase tracking-[0.4em] text-[#d4af37]/70 mb-6 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">Nuestra Esencia</h2>
              <p class="text-4xl md:text-5xl font-black text-white leading-none tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                Pasión por Dios, <br/>
                <span class="text-white/55 italic drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]" style="font-family: var(--font-playfair); font-weight: 500;">Compasión por la gente.</span>
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div class="md:col-span-8 reveal-up">
              <div class="relative group h-[500px] rounded-3xl overflow-hidden border border-white/10 bg-[#0a0a0a]/60 backdrop-blur-md">
                <img src="https://atcgzeumujvvrdryjeay.supabase.co/storage/v1/object/public/images/cool.jpg" class="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-1000" />
                <div class="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-12 flex flex-col justify-end">
                  <h3 class="text-4xl font-black text-white mb-6">Adoración en Vivo</h3>
                  <router-link to="/eventos" class="bg-white text-black py-4 px-10 rounded-full font-black w-fit hover:bg-[#d4af37] hover:text-white transition-all">Unirse ahora</router-link>
                </div>
              </div>
            </div>
            
            <div class="md:col-span-4 reveal-up delay-200">
              <div class="relative group h-full min-h-[500px] rounded-3xl overflow-hidden border border-white/[0.07] shadow-2xl transition-all duration-700 hover:shadow-[0_30px_60px_rgba(212,175,55,0.08)]">
                <img 
                  src="https://atcgzeumujvvrdryjeay.supabase.co/storage/v1/object/public/images/family_reino.jpg" 
                  class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-8">
                  <div class="bg-black/20 backdrop-blur-md border border-white/10 p-6 rounded-[2rem] transform translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <h3 class="text-3xl font-black text-white mb-3 tracking-tighter">Comunidad <span class="text-[#d4af37]">Real</span></h3>
                    <p class="text-white/70 text-lg leading-tight font-medium">Un lugar para <br/>pertenecer y crecer.</p>
                  </div>
                </div>
                <div class="absolute top-6 right-6 px-4 py-2 rounded-full bg-[#d4af37] text-black text-[10px] font-black uppercase tracking-widest shadow-xl">Somos Familia</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FRANJA MARQUEE -->
      <section class="py-16 bg-white text-black overflow-hidden relative select-none">
        <!-- 2 sets idénticos: animación 0% → -50% = loop perfecto sin saltos -->
        <div class="flex whitespace-nowrap items-center animate-marquee-seamless">
          <!-- SET 1 -->
          <template v-for="n in 4" :key="`a-${n}`">
            <span class="text-6xl md:text-8xl font-black uppercase tracking-tighter px-8 shrink-0">SOMOS REINO</span>
            <span class="text-2xl text-black/25 px-4 shrink-0">✦</span>
            <span class="text-6xl md:text-8xl font-black uppercase tracking-tighter px-8 text-black/25 shrink-0">IGLESIA VIVA</span>
            <span class="text-2xl text-black/25 px-4 shrink-0">✦</span>
          </template>
          <!-- SET 2 — copia idéntica aria-hidden para el loop seamless -->
          <template v-for="n in 4" :key="`b-${n}`">
            <span class="text-6xl md:text-8xl font-black uppercase tracking-tighter px-8 shrink-0" aria-hidden="true">SOMOS REINO</span>
            <span class="text-2xl text-black/25 px-4 shrink-0" aria-hidden="true">✦</span>
            <span class="text-6xl md:text-8xl font-black uppercase tracking-tighter px-8 text-black/25 shrink-0" aria-hidden="true">IGLESIA VIVA</span>
            <span class="text-2xl text-black/25 px-4 shrink-0" aria-hidden="true">✦</span>
          </template>
        </div>
      </section>

      <!-- MISIÓN / VISIÓN -->
      <section class="py-32 relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div class="reveal-left">
            <div class="relative rounded-3xl overflow-hidden border border-white/10 aspect-square group shadow-2xl">
              <img src="https://atcgzeumujvvrdryjeay.supabase.co/storage/v1/object/public/images/identity_reino.jpg" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]" />
            </div>
          </div>
          <div class="space-y-12 reveal-right">
            <h2 class="text-5xl md:text-7xl font-black text-white tracking-tighter">Nuestra <br/><span class="text-[#d4af37]">Identidad</span></h2>
            <div class="space-y-10">
              <div class="group p-8 rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] hover:bg-white/[0.055] transition-all duration-500">
                <h3 class="text-[#d4af37] font-semibold uppercase tracking-widest text-xs mb-4">Misión</h3>
                <p class="text-xl md:text-2xl text-white/80 leading-relaxed" style="font-family: var(--font-playfair);">Entrenar discípulos de Cristo que reflejen su carácter.</p>
              </div>
              <div class="group p-8 rounded-2xl bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] hover:bg-white/[0.055] transition-all duration-500">
                <h3 class="text-[#d4af37] font-semibold uppercase tracking-widest text-xs mb-4">Visión</h3>
                <p class="text-xl md:text-2xl text-white/80 leading-relaxed" style="font-family: var(--font-playfair);">Ser una iglesia relevante y una familia en Dios.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA FINAL -->
      <section class="py-40 px-4">
        <div class="max-w-5xl mx-auto text-center reveal-up">
          <h2 class="text-6xl md:text-8xl font-black text-white tracking-tighter mb-10">¿ESTÁS <span class="text-[#d4af37]">LISTO?</span></h2>
          <router-link to="/contacto" class="inline-block bg-[#d4af37] text-black font-black py-8 px-20 rounded-full text-xl shadow-[0_30px_60px_rgba(212,175,55,0.3)] hover:scale-110 transition-all duration-500 uppercase tracking-widest">
            Quiero Visitarles
          </router-link>
        </div>
      </section>

      <div class="h-20"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import CelestialAtmosphere from '@/components/common/CelestialAtmosphere.vue'
import SacredAtmosphere from '@/components/common/SacredAtmosphere.vue'

const eventoEspecial = ref({
  activo: true,
  titulo: 'Feliz Día de la Madre',
  fecha: 'Domingo, 10 de Mayo',
  descripcion: 'Acompáñanos en un servicio especial dedicado a honrar, celebrar y bendecir a todas las madres de nuestra casa.',
  imagen: 'https://atcgzeumujvvrdryjeay.supabase.co/storage/v1/object/public/images/Day.jpeg',
  imagenOrnamento: 'https://atcgzeumujvvrdryjeay.supabase.co/storage/v1/object/public/images/flowersBorder.webp',
  botonTexto: 'Planificar Visita',
  botonLink: '/contacto',
  // Color temático (Ej: '#ec4899' para el Día de la Madre, '#ef4444' para Navidad, etc.)
  colorPrincipal: '#FF99EF' 
})



const scrollOffset = ref(0)

const handleScroll = () => {
  scrollOffset.value = window.pageYOffset
  const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right')
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight - 100) el.classList.add('active')
  })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.home-page { --gold: #d4af37; }
.stroke-text { -webkit-text-stroke: 2.5px rgba(0,0,0,0.8); color: transparent; }
.stroke-text-white { -webkit-text-stroke: 1.5px rgba(255,255,255,0.5); color: transparent; }

.reveal-up { opacity: 0; transform: translateY(50px); transition: all 1s cubic-bezier(0.2, 1, 0.2, 1); }
.reveal-left { opacity: 0; transform: translateX(-50px); transition: all 1s cubic-bezier(0.2, 1, 0.2, 1); }
.reveal-right { opacity: 0; transform: translateX(50px); transition: all 1s cubic-bezier(0.2, 1, 0.2, 1); }
.reveal-up.active, .reveal-left.active, .reveal-right.active { opacity: 1; transform: translate(0, 0); }

.delay-200 { transition-delay: 200ms; }
.delay-400 { transition-delay: 400ms; }
.delay-600 { transition-delay: 600ms; }

/* Marquee: 2 sets idénticos, animación al -50% = loop perfecto sin saltos */
.animate-marquee-seamless { animation: marquee-infinite 30s linear infinite; }
@keyframes marquee-infinite { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

/* Floating Animation */
@keyframes float-around {
  0% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
  100% { transform: translateY(0); }
}
.animate-float { animation: float-around 4s ease-in-out infinite; }
</style>
