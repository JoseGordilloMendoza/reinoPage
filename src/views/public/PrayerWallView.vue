<template>
  <div class="relative min-h-screen overflow-hidden bg-slate-950">
    
    <!-- FONDO 3D VANTA.JS (Niebla Nocturna/Nebulosa) -->
    <div id="vanta-bg" class="absolute inset-0 z-0 opacity-100 transition-opacity duration-1000"></div>
    
    <!-- Capa de oscurecimiento base para homogeneizar tonos oscuros y proteger el título superior -->
    <div class="absolute inset-0 bg-slate-950/40 z-0 pointer-events-none"></div>
    <div class="absolute top-0 left-0 right-0 h-[40vh] bg-gradient-to-b from-slate-950 via-slate-950/70 to-transparent z-0 pointer-events-none"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative z-10">
      
      <!-- Modal del Formulario -->
      <transition name="fade">
        <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div class="absolute inset-0 bg-slate-950/80 backdrop-blur-md" @click="showModal = false"></div>
          <div class="relative w-full max-w-2xl bg-slate-900 border border-slate-700 rounded-3xl p-8 md:p-12 drop-shadow-[0_30px_60px_rgba(0,0,0,0.8)] animate-[fade-in-up_0.4s_ease-out_both]">
            <button @click="showModal = false" class="absolute top-6 right-6 text-slate-400 hover:text-white transition-colors bg-slate-800 rounded-full p-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
            
            <div class="flex items-center gap-4 mb-8">
              <div class="w-12 h-12 rounded-full bg-brand-primary/20 flex items-center justify-center text-brand-primary shadow-inner">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
              </div>
              <h3 class="text-3xl font-bold text-white">Comparte tu necesidad</h3>
            </div>
            
            <form @submit.prevent="submitPrayer" class="space-y-5">
              <div>
                <label class="block text-sm font-bold text-slate-300 mb-2">Tu nombre (o anónimo)</label>
                <input v-model="form.solicitante" type="text" required placeholder="Ej: Familia Pérez" class="w-full rounded-[1rem] border border-slate-700 bg-slate-800 px-5 py-4 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 text-white placeholder-slate-500 transition-all shadow-inner">
              </div>
              <div>
                <label class="block text-sm font-bold text-slate-300 mb-2">Motivo de oración</label>
                <textarea v-model="form.peticion" required rows="4" placeholder="¿Por qué te gustaría que oremos hoy?" class="w-full rounded-[1rem] border border-slate-700 bg-slate-800 px-5 py-4 outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 text-white placeholder-slate-500 resize-none transition-all shadow-inner"></textarea>
              </div>
              <div class="flex items-center bg-slate-800/80 p-4 rounded-[1rem] border border-slate-700 shadow-sm">
                <input v-model="form.es_privado" type="checkbox" id="privado" class="w-5 h-5 text-brand-primary border-slate-600 bg-slate-900 rounded focus:ring-brand-primary focus:ring-offset-slate-800 cursor-pointer">
                <label for="privado" class="ml-3 text-sm font-medium text-slate-300 cursor-pointer select-none">
                  Mantener en privado <span class="opacity-60">(Solo el equipo pastoral lo verá)</span>
                </label>
              </div>
              <button type="submit" :disabled="sending" class="w-full mt-4 bg-gradient-to-r from-brand-primary to-[#b8860b] hover:from-[#b8860b] hover:to-[#966b04] text-white py-4 rounded-full font-bold transition-all duration-300 disabled:opacity-50 drop-shadow-[0_10px_20px_rgba(212,160,23,0.3)] hover:-translate-y-1 text-lg border border-[#e6b835]/50">
                {{ sending ? 'Enviando...' : 'Colgar Petición' }}
              </button>
              <transition name="fade">
                <div v-if="successMsg" class="mt-4 p-4 bg-emerald-900/40 border border-emerald-800 text-emerald-400 rounded-[1rem] flex items-center gap-3 font-semibold">
                  <svg class="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
                  ¡Petición enviada!
                </div>
              </transition>
            </form>
          </div>
        </div>
      </transition>

      <!-- Encabezado del Muro (TEMA OSCURO CON AISLAMIENTO VISUAL) -->
      <div class="text-center max-w-4xl mx-auto space-y-8 mb-24 relative">
        <!-- Escudo de contraste radial para asegurar que el texto no se pierda en la niebla -->
        <div class="absolute inset-0 bg-slate-950/60 blur-[80px] -z-10 rounded-full scale-150"></div>
        
        <div class="inline-flex items-center bg-slate-900/90 backdrop-blur-md px-6 py-2.5 rounded-full border border-[#d4af37]/40 shadow-[0_0_30px_rgba(212,160,23,0.2)] mb-2">
        </div>
        
        <h2 class="text-6xl md:text-8xl font-black tracking-tight text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.9)]">
          Muro de <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] via-[#f3e5ab] to-[#d4af37] drop-shadow-[0_0_30px_rgba(212,160,23,0.6)]">Oración</span>
        </h2>
        
        <p class="text-xl md:text-2xl leading-relaxed text-slate-200 max-w-3xl mx-auto font-medium drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
          Nuestras oraciones se elevan en la oscuridad como estandartes de luz. Haz clic en una petición para encenderla.
        </p>
        
        <button @click="showModal = true" class="mt-8 relative overflow-hidden inline-flex items-center gap-3 bg-slate-900/95 backdrop-blur-md text-white font-extrabold py-5 px-10 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.8)] transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_50px_rgba(212,160,23,0.4)] group border-2 border-slate-700 hover:border-[#ffd700]">
          <div class="absolute inset-0 bg-gradient-to-r from-brand-primary/0 via-brand-primary/20 to-brand-primary/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          <svg class="w-6 h-6 text-brand-primary group-hover:rotate-12 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"/></svg>
          Colgar mi Petición
        </button>
      </div>

      <!-- Skeletons Masonry -->
      <div v-if="loading" class="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
        <div v-for="i in 6" :key="i" class="break-inside-avoid relative" :style="{ height: Math.floor(Math.random() * 150 + 250) + 'px' }">
          <div class="absolute inset-0 bg-slate-800/80 animate-pulse clip-banner rounded-t-xl">
            <div class="p-10">
              <div class="h-6 bg-slate-700 rounded w-1/2 mb-4"></div>
              <div class="h-4 bg-slate-700 rounded w-full mb-2"></div>
              <div class="h-4 bg-slate-700 rounded w-4/5 mb-8"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Cascada Masonry de ESTANDARTES -->
      <transition-group v-else name="list" tag="div" class="columns-1 md:columns-2 lg:columns-3 gap-10 space-y-10 pb-20 relative z-10">
        
        <!-- Envoltorio (Wrapper) para que el drop-shadow funcione con clip-path -->
        <div v-for="req in prayerRequests" :key="req.id" 
             class="break-inside-avoid relative transition-all duration-[1000ms] group hover:-translate-y-3"
             :class="prayedForIds.includes(req.id) 
               ? 'drop-shadow-[0_20px_50px_rgba(212,160,23,0.3)] z-20 scale-[1.02]' 
               : 'drop-shadow-[0_15px_30px_rgba(0,0,0,0.6)] z-10'">
          
          <!-- EL ESTANDARTE (Banner Físico) -->
          <div class="clip-banner flex flex-col relative w-full rounded-t-2xl transition-all duration-[1000ms] overflow-hidden"
               :class="prayedForIds.includes(req.id) 
                 ? 'bg-slate-900/30 backdrop-blur-xl border-t border-brand-primary/40' 
                 : 'bg-slate-100'">
            
            <!-- Pin en la parte superior central -->
            <div class="absolute top-4 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full transition-all duration-700 shadow-[inset_0_-2px_4px_rgba(0,0,0,0.4)] z-30"
                 :class="prayedForIds.includes(req.id) ? 'bg-[#ffd700] shadow-[0_0_20px_#ffd700]' : 'bg-slate-400'">
            </div>
            
            <!-- Cinta/borde superior decorativo -->
            <div class="absolute top-0 left-0 right-0 h-1.5 transition-colors duration-1000"
                 :class="prayedForIds.includes(req.id) ? 'bg-gradient-to-r from-[#d4af37] via-[#ffd700] to-[#d4af37]' : 'bg-slate-300'">
            </div>

            <!-- Efecto resplandor interior cuando está encendida -->
            <div v-if="prayedForIds.includes(req.id)" class="absolute inset-0 pointer-events-none">
              <div class="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#d4af37]/10 to-transparent"></div>
              <!-- Chispas subiendo -->
              <div v-for="n in 6" :key="'spark'+n" class="absolute w-1 h-1 bg-[#ffd700] rounded-full animate-sparkle" :style="{ left: Math.random() * 80 + 10 + '%', bottom: '40px', animationDelay: Math.random() * 2 + 's' }"></div>
            </div>
            
            <!-- Contenido Interno -->
            <div class="p-8 pt-12 pb-24 flex flex-col flex-grow relative z-20">
              
              <!-- Header de la tarjeta -->
              <div class="flex justify-between items-start mb-6">
                <div class="flex items-center gap-3">
                  <h3 class="text-xl md:text-2xl font-extrabold transition-colors duration-1000" 
                      :class="prayedForIds.includes(req.id) ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]' : 'text-slate-800'">
                    {{ req.solicitante }}
                  </h3>
                  
                  <!-- Icono Llama Vistoso 3D -->
                  <transition name="pop">
                    <span v-if="prayedForIds.includes(req.id)" class="inline-flex relative items-center justify-center w-8 h-8">
                      <span class="animate-ping absolute h-full w-full rounded-full bg-[#ffd700] opacity-50"></span>
                      <svg class="w-7 h-7 text-[#ffd700] drop-shadow-[0_0_15px_rgba(212,160,23,1)] relative z-10" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-1.245-1.156-2.008a7.224 7.224 0 01-.26-1.485c-.012-.153-.021-.303-.021-.454z" clip-rule="evenodd"></path></svg>
                    </span>
                  </transition>
                </div>
              </div>
              
              <!-- Fecha flotante sutil -->
              <span class="inline-block mb-5 text-xs font-bold px-3 py-1.5 rounded-full w-fit transition-all duration-1000" 
                    :class="prayedForIds.includes(req.id) ? 'bg-slate-800/80 text-amber-200/80 border border-slate-700/50' : 'bg-slate-200 text-slate-500'">
                {{ timeAgo(req.fecha_creacion) }}
              </span>
              
              <!-- Texto Petición -->
              <p class="text-lg md:text-xl leading-relaxed flex-grow transition-colors duration-1000 font-medium font-serif italic"
                 :class="prayedForIds.includes(req.id) ? 'text-amber-50/90' : 'text-slate-700'">
                "{{ req.peticion }}"
              </p>

              <!-- Botones de Acción (Positionados sobre el corte inferior) -->
              <div class="mt-10">
                <!-- Botón NO Encendido -->
                <button v-if="!prayedForIds.includes(req.id)" @click="prayFor($event, req.id)" 
                  class="relative w-full overflow-hidden flex items-center justify-center gap-2 bg-slate-800 hover:bg-gradient-to-r hover:from-brand-primary hover:to-[#b8860b] text-white font-extrabold py-4 rounded-xl transition-all duration-300 cursor-pointer border border-slate-700 hover:border-transparent group/btn shadow-[0_5px_15px_rgba(0,0,0,0.2)] hover:shadow-[0_10px_25px_rgba(212,160,23,0.5)]">
                  <svg class="w-5 h-5 text-brand-primary group-hover/btn:text-white transition-colors group-hover/btn:animate-bounce" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-1.245-1.156-2.008a7.224 7.224 0 01-.26-1.485c-.012-.153-.021-.303-.021-.454z" clip-rule="evenodd"></path></svg>
                  <span class="tracking-wide">Encender Luz</span>
                </button>
                
                <!-- Botón Encendido (Glassmorphism Oscuro) -->
                <button v-else disabled 
                  class="w-full flex items-center justify-center gap-3 bg-slate-950/40 backdrop-blur-md text-[#ffd700] font-extrabold py-4 rounded-xl cursor-default shadow-inner border border-[#d4af37]/20">
                  <span class="relative flex h-2.5 w-2.5">
                    <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-80"></span>
                    <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#d4af37]"></span>
                  </span>
                  <span class="tracking-widest uppercase text-xs">Luz Encendida</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div v-if="prayerRequests.length === 0" key="empty" class="col-span-full flex flex-col items-center justify-center py-32 text-slate-400 text-center break-inside-avoid relative z-10">
          <div class="w-32 h-32 bg-slate-800/80 backdrop-blur-sm rounded-full flex items-center justify-center mb-6 shadow-xl border border-slate-700">
            <svg class="w-16 h-16 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4v16m8-8H4"/></svg>
          </div>
          <h3 class="text-3xl font-extrabold text-white mb-3">Muro Atendido</h3>
          <p class="text-xl">No hay peticiones de oración recientes.<br>Sé el primero en colgar tu estandarte.</p>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { supabase } from '@/services/supabase'

// ══════════ FORMULARIO MODAL ══════════
const showModal = ref(false)
const form = ref({ solicitante: '', peticion: '', es_privado: false })
const sending = ref(false)
const successMsg = ref(false)

const submitPrayer = async () => {
  sending.value = true
  const { error } = await supabase.from('prayer_requests').insert([{
    solicitante: form.value.solicitante,
    peticion: form.value.peticion,
    es_privado: form.value.es_privado,
    estado: 'pendiente'
  }])
  
  sending.value = false
  if (!error) {
    successMsg.value = true
    form.value = { solicitante: '', peticion: '', es_privado: false }
    setTimeout(() => { 
      successMsg.value = false
      showModal.value = false 
    }, 2500)
  } else {
    alert('Error al enviar la petición: ' + error.message)
  }
}

// ══════════ LÓGICA DE VANTA.JS 3D (TEMA NOCTURNO/NEBULOSA) ══════════
const vantaEffect = ref(null)

const initVanta = () => {
  const threeScript = document.createElement('script')
  threeScript.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js'
  document.head.appendChild(threeScript)
  
  threeScript.onload = () => {
    const vantaScript = document.createElement('script')
    vantaScript.src = 'https://cdn.jsdelivr.net/npm/vanta@latest/dist/vanta.fog.min.js'
    document.head.appendChild(vantaScript)
    
    vantaScript.onload = () => {
      vantaEffect.value = window.VANTA.FOG({
        el: "#vanta-bg",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        // Tonos oscuros de noche con destellos divinos
        highlightColor: 0xd4af37, // Oro brillante
        midtoneColor: 0x422006,   // Ámbar súper oscuro
        lowlightColor: 0x0f172a,  // Azul medianoche / Slate 900
        baseColor: 0x020617,      // Negro absoluto / Slate 950
        blurFactor: 0.90,
        speed: 1.00,
        zoom: 1.50
      })
    }
  }
}

// ══════════ MURO Y LÓGICA DE TARJETAS ══════════
const prayerRequests = ref([])
const loading = ref(true)
let realtimeChannel = null

const prayedForIds = ref(JSON.parse(localStorage.getItem('prayed_for_ids') || '[]'))

const fetchRequests = async () => {
  loading.value = true
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  
  const { data, error } = await supabase
    .from('prayer_requests')
    .select('*')
    .eq('es_privado', false)
    .eq('estado', 'pendiente')
    .gte('fecha_creacion', sevenDaysAgo)
    .order('fecha_creacion', { ascending: false })
  
  if (!error) prayerRequests.value = data || []
  loading.value = false
}

const setupRealtime = () => {
  realtimeChannel = supabase.channel('public:prayer_requests')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'prayer_requests' }, payload => {
      if (payload.eventType === 'DELETE' || (payload.eventType === 'UPDATE' && payload.new.estado !== 'pendiente')) {
         prayerRequests.value = prayerRequests.value.filter(req => req.id !== payload.old.id)
      } else if (payload.eventType === 'INSERT' && !payload.new.es_privado && payload.new.estado === 'pendiente') {
         prayerRequests.value.unshift(payload.new)
      }
    })
    .subscribe()
}

const triggerConfetti = (event) => {
  import('https://cdn.skypack.dev/canvas-confetti').then((module) => {
    const confetti = module.default;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    
    confetti({
      particleCount: 60, spread: 80, origin: { x, y },
      colors: ['#D4A017', '#FFD700', '#FFFFFF'],
      disableForReducedMotion: true, zIndex: 100, gravity: 0.8
    });
  });
};

const prayFor = (event, id) => {
  if (!prayedForIds.value.includes(id)) {
    triggerConfetti(event);
    prayedForIds.value.push(id)
    localStorage.setItem('prayed_for_ids', JSON.stringify(prayedForIds.value))
  }
}

const timeAgo = (dateStr) => {
  const diff = Date.now() - new Date(dateStr).getTime()
  const hs = Math.floor(diff / (1000 * 60 * 60))
  if (hs < 1) return 'Hace un momento'
  if (hs < 24) return `Hace ${hs} horas`
  return `Hace ${Math.floor(hs / 24)} días`
}

onMounted(() => {
  fetchRequests()
  setupRealtime()
  initVanta() 
})

onUnmounted(() => {
  if (realtimeChannel) supabase.removeChannel(realtimeChannel)
  if (vantaEffect.value) vantaEffect.value.destroy()
})
</script>

<style scoped>
/* ⭐️ MAGIA AQUI: El recorte del estandarte (Banner) */
.clip-banner {
  /* Recorta un triángulo en el centro de la base creando un efecto de bandera colgada */
  clip-path: polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 40px), 0 100%);
}

/* Transiciones Masonry List */
.list-move,
.list-enter-active,
.list-leave-active {
  transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.list-enter-from {
  opacity: 0;
  transform: translateY(60px) scale(0.85);
}
.list-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
.list-leave-active {
  position: absolute;
}

/* Modal Fades */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Pop Effects */
.pop-enter-active {
  animation: pop-in 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) both;
}
@keyframes pop-in {
  0% { transform: scale(0) translateY(20px); opacity: 0; }
  60% { transform: scale(1.3) translateY(-5px); }
  100% { transform: scale(1) translateY(0); opacity: 1; }
}

@keyframes sparkle {
  0% { transform: translateY(0) scale(1); opacity: 0; }
  20% { opacity: 0.8; }
  100% { transform: translateY(-80px) scale(0); opacity: 0; }
}

.animate-sparkle {
  animation: sparkle 2.5s infinite ease-in;
}
</style>
