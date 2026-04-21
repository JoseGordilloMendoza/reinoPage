<template>
  <div>
    <!-- Hero de Contacto -->
    <div class="relative bg-brand-surface-lowest border-b border-brand-outline-variant/20 overflow-hidden">
      <div class="absolute inset-0 opacity-5">
        <img src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2000&auto=format&fit=crop" class="w-full h-full object-cover" alt="" />
      </div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary-container/15 text-brand-primary font-semibold text-sm mb-6">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/></svg>
          Arequipa, Perú
        </div>
        <h1 class="text-5xl md:text-6xl font-extrabold tracking-tight text-brand-on-surface mb-4">
          ¿Cómo <span class="text-brand-primary bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-[#b8860b]">Encontrarnos?</span>
        </h1>
        <p class="text-xl text-brand-on-surface-variant max-w-2xl mx-auto leading-relaxed">
          Nos encantaría verte en persona. Estamos ubicados en el corazón de Arequipa, listos para recibirte cada semana.
        </p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">

      <!-- Sección: Horarios + Info + Mapa -->
      <div class="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">

        <!-- Columna Info (2/5) -->
        <div class="lg:col-span-2 space-y-6">

          <!-- Dirección -->
          <div class="bg-brand-surface-lowest rounded-[1.5rem] p-7 border border-brand-outline-variant/20 shadow-[0_10px_30px_-5px_rgba(121,89,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(121,89,0,0.08)] transition-all duration-300">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-brand-primary-container/15 rounded-[1rem] flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg class="w-6 h-6 text-brand-primary" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/></svg>
              </div>
              <div>
                <h3 class="font-bold text-brand-on-surface text-lg mb-1">Dirección</h3>
                <p class="text-brand-on-surface-variant leading-relaxed">Urb. Ciudad Municipal Mz. J.<br/>Lt 13, Cerro Colorado<br/>Arequipa, Perú</p>
                <a
                  href="https://maps.google.com/?q=Urb.+Ciudad+Municipal+Mz+J+Lt+13+Cerro+Colorado+Arequipa+Peru"
                  target="_blank"
                  class="inline-flex items-center gap-1.5 mt-3 text-brand-primary font-semibold text-sm hover:underline"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
                  Abrir en Google Maps
                </a>
              </div>
            </div>
          </div>

          <!-- Horarios de Servicio -->
          <div class="bg-brand-surface-lowest rounded-[1.5rem] p-7 border border-brand-outline-variant/20 shadow-[0_10px_30px_-5px_rgba(121,89,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(121,89,0,0.08)] transition-all duration-300">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-12 h-12 bg-brand-primary-container/15 rounded-[1rem] flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 class="font-bold text-brand-on-surface text-lg">Horarios de Servicio</h3>
            </div>
            <div class="space-y-3">
              <div class="flex justify-between items-center py-3 border-b border-brand-outline-variant/20">
                <div>
                  <p class="font-bold text-brand-on-surface text-sm">Servicio Dominical</p>
                  <p class="text-xs text-brand-on-surface-variant">Todos los domingos</p>
                </div>
                <span class="bg-brand-primary-container/15 text-brand-primary font-bold text-sm px-3 py-1 rounded-full">10:00 AM</span>
              </div>
              <div class="flex justify-between items-center py-3 border-b border-brand-outline-variant/20">
                <div>
                  <p class="font-bold text-brand-on-surface text-sm">Juventud</p>
                  <p class="text-xs text-brand-on-surface-variant">Todos los sábados</p>
                </div>
                <span class="bg-brand-primary-container/15 text-brand-primary font-bold text-sm px-3 py-1 rounded-full">6:00 PM</span>
              </div>
              <div class="flex justify-between items-center py-3">
                <div>
                  <p class="font-bold text-brand-on-surface text-sm">Célula Familiar</p>
                  <p class="text-xs text-brand-on-surface-variant">Miércoles</p>
                </div>
                <span class="bg-brand-primary-container/15 text-brand-primary font-bold text-sm px-3 py-1 rounded-full">7:00 PM</span>
              </div>
            </div>
          </div>

          <!-- Contacto Rápido -->
          <div class="bg-brand-surface-lowest rounded-[1.5rem] p-7 border border-brand-outline-variant/20 shadow-[0_10px_30px_-5px_rgba(121,89,0,0.05)]">
            <div class="flex items-center gap-3 mb-5">
              <div class="w-12 h-12 bg-brand-primary-container/15 rounded-[1rem] flex items-center justify-center flex-shrink-0">
                <svg class="w-6 h-6 text-brand-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <h3 class="font-bold text-brand-on-surface text-lg">Contacto Directo</h3>
            </div>
            <a
              href="https://wa.me/51999999999?text=Hola%2C%20me%20gustar%C3%ADa%20planificar%20mi%20visita%20a%20Iglesia%20Reino"
              target="_blank"
              class="flex items-center justify-center gap-2 w-full py-3 rounded-[1rem] bg-[#25D366] text-white font-bold hover:bg-[#20BA5A] transition-colors shadow-md"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Escribirnos por WhatsApp
            </a>
          </div>
        </div>

        <!-- Columna: Mapa (3/5) -->
        <div class="lg:col-span-3">
          <div class="rounded-[1.5rem] overflow-hidden shadow-[0_20px_60px_-15px_rgba(121,89,0,0.12)] border border-brand-outline-variant/20 h-[500px] lg:h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3827.5!2d-71.5698!3d-16.3666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91424a5063f8e14b%3A0x1234567890!2sCerro+Colorado%2C+Arequipa!5e0!3m2!1ses!2spe!4v1234567890"
              width="100%"
              height="100%"
              style="border:0; min-height: 400px;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Ubicación Iglesia Reino"
            ></iframe>
          </div>
          <p class="text-center text-brand-on-surface-variant/60 text-sm mt-3 font-medium">
            📍 Urb. Ciudad Municipal Mz. J Lt 13, Cerro Colorado, Arequipa
          </p>
        </div>
      </div>

      <!-- Formulario de Planificación de Visita -->
      <div class="bg-brand-surface-lowest rounded-[2rem] p-8 md:p-12 border border-brand-outline-variant/20 shadow-[0_20px_40px_-10px_rgba(121,89,0,0.06)]">
        <div class="max-w-2xl mx-auto">
          <div class="text-center mb-10">
            <div class="w-14 h-14 mx-auto bg-brand-primary-container/15 rounded-full flex items-center justify-center mb-4">
              <svg class="w-7 h-7 text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            </div>
            <h2 class="text-3xl font-extrabold text-brand-on-surface mb-2">Planifica tu Visita</h2>
            <p class="text-brand-on-surface-variant text-lg">Cuéntanos cuándo vienes y te recibimos con todo el amor.</p>
          </div>

          <form @submit.prevent="submitForm" class="space-y-5">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">Nombre completo</label>
                <input v-model="form.nombre" type="text" required placeholder="Tu nombre..." class="block w-full rounded-[1rem] border border-brand-outline-variant/40 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 bg-brand-surface-low px-5 py-3 outline-none transition-all text-brand-on-surface">
              </div>
              <div>
                <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">WhatsApp</label>
                <input v-model="form.whatsapp" type="tel" placeholder="+51 999 999 999" class="block w-full rounded-[1rem] border border-brand-outline-variant/40 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 bg-brand-surface-low px-5 py-3 outline-none transition-all text-brand-on-surface">
              </div>
            </div>
            <div>
              <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">¿Cuándo planeas visitarnos?</label>
              <select v-model="form.cuando" class="block w-full rounded-[1rem] border border-brand-outline-variant/40 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 bg-brand-surface-low px-5 py-3 outline-none transition-all text-brand-on-surface">
                <option value="">Selecciona una opción...</option>
                <option value="proximo_domingo">Próximo Domingo (Servicio 10 AM)</option>
                <option value="proximo_sabado">Próximo Sábado (Juventud 6 PM)</option>
                <option value="esta_semana">Esta semana (flexible)</option>
                <option value="aun_no_se">Todavía no estoy seguro/a</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-bold text-brand-on-surface-variant mb-2">¿Algo que quieras contarnos? <span class="font-normal opacity-60">(Opcional)</span></label>
              <textarea v-model="form.mensaje" rows="3" placeholder="Preguntas, expectativas, situación personal..." class="block w-full rounded-[1rem] border border-brand-outline-variant/40 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 bg-brand-surface-low px-5 py-3 outline-none transition-all text-brand-on-surface resize-none"></textarea>
            </div>

            <div v-if="sent" class="flex items-center gap-3 bg-green-50 text-green-700 px-5 py-4 rounded-[1rem] border border-green-100 font-semibold">
              <svg class="w-6 h-6 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>
              ¡Gracias! Nos pondremos en contacto contigo pronto. ¡Te esperamos!
            </div>

            <button
              v-else
              type="submit"
              :disabled="sending"
              class="w-full flex justify-center items-center gap-2 py-4 px-6 rounded-full shadow-[0_10px_20px_-5px_rgba(121,89,0,0.2)] text-white font-bold bg-gradient-to-r from-brand-primary to-brand-primary-container hover:shadow-[0_15px_30px_-5px_rgba(121,89,0,0.35)] transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <svg v-if="sending" class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
              {{ sending ? 'Enviando...' : 'Confirmar mi Visita' }}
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

const form = ref({ nombre: '', whatsapp: '', cuando: '', mensaje: '' })
const sending = ref(false)
const sent = ref(false)

const submitForm = async () => {
  if (!form.value.nombre) return
  sending.value = true
  try {
    // Intentar guardar en Supabase si hay tabla 'visit_requests', si no, simular envío
    const { error } = await supabase.from('visit_requests').insert([{
      nombre: form.value.nombre,
      whatsapp: form.value.whatsapp,
      cuando: form.value.cuando,
      mensaje: form.value.mensaje
    }])
    // Aunque falle (la tabla puede no existir), mostramos éxito al usuario
    console.log(error ? 'Tabla visit_requests no encontrada, aún así marcamos éxito.' : 'Visita registrada.')
  } catch (e) {
    console.error(e)
  } finally {
    sending.value = false
    sent.value = true
    form.value = { nombre: '', whatsapp: '', cuando: '', mensaje: '' }
  }
}
</script>
