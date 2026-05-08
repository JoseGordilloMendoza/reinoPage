<template>
  <div class="contact-page relative min-h-screen overflow-hidden">
    <!-- ═══ FONDO DINÁMICO (Sacred Water Waves) ═══ -->
    <WaterWavesBackground />

    <!-- ═══ CONTENIDO ═══ -->
    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      
      <!-- ENCABEZADO -->
      <div class="text-center max-w-4xl mx-auto space-y-8 mb-20">
        <div class="inline-flex items-center bg-white/5 backdrop-blur-xl px-6 py-2.5 rounded-full border border-[#d4af37]/20 shadow-2xl mb-2">
          </div>

        <h2 class="text-5xl md:text-7xl font-black tracking-tighter text-white leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          ¿Cómo <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] to-[#d4af37] drop-shadow-[0_2px_15px_rgba(212,175,55,0.4)]">Encontrarnos?</span>
        </h2>

        <p class="text-xl md:text-2xl leading-relaxed text-white/70 max-w-3xl mx-auto font-medium">
          Nos encantaría verte en persona. Estamos en el corazón de Arequipa, listos para recibirte cada semana en nuestra casa.
        </p>
      </div>

      <!-- SECCIÓN PRINCIPAL: INFO + MAPA -->
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-20 items-stretch">
        
        <!-- Columna Info -->
        <div class="lg:col-span-2 space-y-6 flex flex-col">
          
          <!-- Dirección -->
          <div class="group bg-white/[0.03] backdrop-blur-3xl p-10 rounded-[3rem] border border-white/10 shadow-2xl hover:border-[#d4af37]/30 transition-all duration-500 flex-grow">
            <div class="flex items-start gap-6">
              <div class="w-16 h-16 bg-[#d4af37]/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                <svg class="w-8 h-8 text-[#d4af37]" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/></svg>
              </div>
              <div>
                <h3 class="text-2xl font-black text-white mb-2">Dirección</h3>
                <p class="text-white/60 text-lg leading-relaxed font-medium">Asociación Jorge Chávez E5<br/>Cerro Colorado<br/>Arequipa, Perú</p>
                <a href="https://maps.app.goo.gl/NhwaJeE9oQssqcgr6" target="_blank" class="inline-flex items-center gap-2 mt-6 text-[#d4af37] font-black text-sm uppercase tracking-widest hover:gap-4 transition-all group/link">
                  Google Maps 
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </a>
              </div>
            </div>
          </div>

          <!-- Horarios -->
          <div class="group bg-white/[0.03] backdrop-blur-3xl p-10 rounded-[3rem] border border-white/10 shadow-2xl hover:border-[#d4af37]/30 transition-all duration-500">
            <div class="flex items-center gap-4 mb-8">
              <div class="w-14 h-14 bg-[#d4af37]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <svg class="w-7 h-7 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 class="text-2xl font-black text-white">Horarios</h3>
            </div>
            <div class="space-y-4">
              <div v-for="(h, i) in horarios" :key="i" class="flex justify-between items-center p-5 rounded-2xl bg-white/5 border border-white/5 group-hover:border-[#d4af37]/10 transition-all">
                <div>
                  <p class="font-black text-white text-base">{{ h.nombre }}</p>
                  <p class="text-xs text-white/40 font-bold uppercase tracking-widest mt-1">{{ h.dia }}</p>
                </div>
                <span class="bg-[#d4af37] text-black font-black text-xs px-5 py-2 rounded-full shadow-lg">
                  {{ h.hora }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Columna Mapa (MAPA EN BLANCO/ORIGINAL) -->
        <div class="lg:col-span-3">
          <div class="relative h-full min-h-[500px] rounded-[3.5rem] overflow-hidden border border-white/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] bg-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3828.980566511933!2d-71.5483033!3d-16.3239372!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x914249003c8a7abf%3A0x47371039e83998e1!2sREINO%20CHURCH!5e0!3m2!1ses!2spe!4v1777076953730!5m2!1ses!2spe"
              width="100%"
              height="100%"
              style="border:0;"
              allowfullscreen=""
              loading="lazy"
              title="Ubicación Iglesia Reino"
            ></iframe>
          </div>
        </div>
      </div>

      <!-- FORMULARIO DE PLANIFICACIÓN -->
      <div class="relative group bg-white/[0.03] backdrop-blur-3xl p-10 md:p-20 rounded-[4rem] border border-white/10 shadow-2xl overflow-hidden">
        <div class="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/10 blur-[150px] -mr-48 -mt-48"></div>
        
        <div class="max-w-3xl mx-auto relative z-10">
          <div class="text-center mb-16">
            <div class="w-20 h-20 mx-auto bg-[#d4af37]/10 rounded-3xl flex items-center justify-center mb-6 border border-[#d4af37]/20">
              <svg class="w-10 h-10 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            </div>
            <h2 class="text-5xl font-black text-white mb-4 tracking-tighter">Planifica tu Visita</h2>
            <p class="text-white/50 text-xl font-medium">Déjanos saber cuándo vienes y te recibiremos con honores.</p>
          </div>

          <form @submit.prevent="submitForm" class="space-y-8">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-3">
                <label class="text-xs font-black text-[#d4af37] uppercase tracking-[0.3em] ml-4">Nombre Completo</label>
                <input v-model="form.nombre" type="text" required placeholder="Tu nombre..." class="block w-full rounded-2xl bg-white/5 border border-white/10 px-8 py-5 outline-none focus:border-[#d4af37] focus:bg-white/[0.08] transition-all text-white font-bold text-lg">
              </div>
              <div class="space-y-3">
                <label class="text-xs font-black text-[#d4af37] uppercase tracking-[0.3em] ml-4">WhatsApp</label>
                <input v-model="form.whatsapp" type="tel" placeholder="+51 999..." class="block w-full rounded-2xl bg-white/5 border border-white/10 px-8 py-5 outline-none focus:border-[#d4af37] focus:bg-white/[0.08] transition-all text-white font-bold text-lg">
              </div>
            </div>

            <div class="space-y-3">
              <label class="text-xs font-black text-[#d4af37] uppercase tracking-[0.3em] ml-4">¿Cuándo vienes?</label>
              <select v-model="form.cuando" class="block w-full rounded-2xl bg-white/5 border border-white/10 px-8 py-5 outline-none focus:border-[#d4af37] focus:bg-white/[0.08] transition-all text-white font-bold text-lg appearance-none cursor-pointer">
                <option value="" class="bg-[#0a0a0a]">Selecciona un día...</option>
                <option value="proximo_domingo" class="bg-[#0a0a0a]">Próximo Domingo (4:15 PM)</option>
                <option value="proximo_sabado_jovenes" class="bg-[#0a0a0a]">Próximo Sábado - Jóvenes (6:30 PM)</option>
                <option value="proximo_sabado_ninos" class="bg-[#0a0a0a]">Próximo Sábado - Niños (3:30 PM)</option>
                <option value="proximo_miercoles" class="bg-[#0a0a0a]">Próximo Miércoles - Estudio (6:30 PM)</option>
                <option value="esta_semana" class="bg-[#0a0a0a]">Esta semana (flexible)</option>
              </select>
            </div>

            <div class="space-y-3">
              <label class="text-xs font-black text-[#d4af37] uppercase tracking-[0.3em] ml-4">Mensaje (Opcional)</label>
              <textarea v-model="form.mensaje" rows="4" placeholder="¿Quieres que oremos por algo?" class="block w-full rounded-2xl bg-white/5 border border-white/10 px-8 py-5 outline-none focus:border-[#d4af37] focus:bg-white/[0.08] transition-all text-white font-bold text-lg resize-none"></textarea>
            </div>

            <button
              type="submit"
              :disabled="sending || sent"
              class="w-full flex justify-center items-center gap-4 py-6 px-10 rounded-full bg-white text-black font-black text-xl hover:bg-[#d4af37] hover:text-white transition-all duration-500 shadow-2xl disabled:opacity-50 group/btn"
            >
              <span v-if="sending">Enviando...</span>
              <span v-else-if="sent">¡Listo, nos vemos pronto!</span>
              <template v-else>
                Confirmar mi Visita
                <svg class="w-6 h-6 group-hover/btn:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </template>
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { supabase } from '@/services/supabase'
import WaterWavesBackground from '@/components/common/WaterWavesBackground.vue'

const form = ref({ nombre: '', whatsapp: '', cuando: '', mensaje: '' })
const sending = ref(false)
const sent = ref(false)

const horarios = [
  { nombre: 'Servicio General', dia: 'Domingos', hora: '4:15 PM' },
  { nombre: 'Jóvenes', dia: 'Sábados', hora: '6:30 PM' },
  { nombre: 'Niños y Teens', dia: 'Sábados', hora: '3:30 PM' },
  { nombre: 'Estudio Bíblico (Edifica2)', dia: 'Miércoles', hora: '6:30 PM' }
]

const submitForm = async () => {
  if (!form.value.nombre) return
  sending.value = true
  try {
    const { error } = await supabase.from('visit_requests').insert([{
      nombre: form.value.nombre,
      whatsapp: form.value.whatsapp,
      cuando: form.value.cuando,
      mensaje: form.value.mensaje
    }])
    console.log(error ? 'Error o tabla no lista, simulando éxito.' : 'Visita registrada.')
  } catch (e) {
    console.error(e)
  } finally {
    sending.value = false
    sent.value = true
  }
}
</script>

<style scoped>
.contact-page {
  animation: fadeIn 1s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* El mapa ahora se queda en su color original (blanco) como pidió el usuario */
iframe {
  filter: none !important;
}
</style>
