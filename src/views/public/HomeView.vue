<template>
  <div>

    <!-- ═══════════ HERO FULL-SCREEN ═══════════ -->
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
      <!-- VIDEO DE FONDO → Reemplaza el src con tu video .mp4 -->
      <video
        autoplay muted loop playsinline
        class="absolute inset-0 w-full h-full object-cover"
        poster=""
      >
        <!-- ⬇️ CAMBIAR AQUÍ: pon la ruta a tu video de worship -->
        <source src="./videos/hero.mp4" type="video/mp4" />
      </video>

      <!-- Overlay oscuro con gradiente -->
      <div class="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80 z-10"></div>

      <!-- Contenido centrado -->
      <div class="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-white/90 font-semibold text-xs md:text-sm mb-6 border border-white/10 animate-[fade-in-up_0.8s_ease-out_0.2s_both]">
          <span class="relative flex h-2 w-2">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
          </span>
          Domingos 04:00 PM · Sábados 6:00 PM
        </div>

        <h1 class="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight animate-[fade-in-up_0.8s_ease-out_0.4s_both]">
          Bienvenido a<br/>
          <span class="bg-gradient-to-r from-brand-primary to-[#f0c040] bg-clip-text text-transparent">Iglesia Reino</span>
        </h1>

        <p class="text-lg md:text-xl text-white/70 mb-10 max-w-2xl mx-auto leading-relaxed animate-[fade-in-up_0.8s_ease-out_0.6s_both]">
          Un lugar donde encontrarás gracia, propósito y comunidad. Experimenta la fe de manera real.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center animate-[fade-in-up_0.8s_ease-out_0.8s_both]">
          <router-link to="/contacto"
            class="bg-brand-primary hover:bg-brand-primary-container text-white py-4 px-10 rounded-full font-bold shadow-[0_20px_50px_-5px_rgba(212,160,23,0.4)] hover:shadow-[0_20px_50px_-5px_rgba(212,160,23,0.6)] transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2 group text-sm md:text-base">
            Planifica tu Visita
            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </router-link>
          <router-link to="/predicas"
            class="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white py-4 px-10 rounded-full font-bold border border-white/20 transition-all duration-300 text-sm md:text-base">
            Explorar Prédicas
          </router-link>
        </div>
      </div>

      <!-- Indicador de scroll -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <svg class="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>
      </div>
    </section>

    <!-- ═══════════ CARRUSEL DESTACADO ═══════════ -->
    <section class="py-16 md:py-24 px-4 max-w-7xl mx-auto">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-extrabold text-brand-on-surface tracking-tight">Conéctate con Nosotros</h2>
        <p class="text-brand-on-surface-variant mt-3 text-lg">Descubre lo que Dios está haciendo en nuestra comunidad.</p>
      </div>

      <!-- Carrusel -->
      <div class="relative overflow-hidden rounded-[2rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-brand-outline-variant/20 bg-brand-surface-lowest min-h-[350px] md:min-h-[420px]">

        <!-- Slides -->
        <transition :name="slideDirection" mode="out-in">
          <div :key="activeSlide" class="grid grid-cols-1 md:grid-cols-2 min-h-[350px] md:min-h-[420px]">

            <!-- Imagen del slide -->
            <div class="relative h-56 md:h-auto overflow-hidden">
              <!-- ⬇️ CAMBIAR AQUÍ: pon imágenes reales en el array slides[] del script -->
              <img :src="slides[activeSlide].image" :alt="slides[activeSlide].title" class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-r from-transparent to-brand-surface-lowest/30 hidden md:block"></div>
            </div>

            <!-- Contenido del slide -->
            <div class="p-8 md:p-14 flex flex-col justify-center">
              <span class="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5 w-fit"
                :class="slides[activeSlide].badgeClass">
                {{ slides[activeSlide].badge }}
              </span>
              <h3 class="text-2xl md:text-3xl font-extrabold text-brand-on-surface mb-4 leading-tight">
                {{ slides[activeSlide].title }}
              </h3>
              <p class="text-brand-on-surface-variant text-base md:text-lg leading-relaxed mb-8">
                {{ slides[activeSlide].description }}
              </p>
              <router-link :to="slides[activeSlide].link"
                class="inline-flex items-center gap-2 bg-brand-primary text-white font-bold py-3 px-8 rounded-full w-fit hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group text-sm md:text-base">
                {{ slides[activeSlide].cta }}
                <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </router-link>
            </div>
          </div>
        </transition>

        <!-- Indicadores de slide -->
        <div class="absolute bottom-4 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-14 md:bottom-14 flex gap-2 z-10">
          <button
            v-for="(_, i) in slides"
            :key="i"
            @click="goToSlide(i)"
            class="h-2 rounded-full transition-all duration-500 cursor-pointer"
            :class="activeSlide === i ? 'w-8 bg-brand-primary' : 'w-2 bg-brand-outline-variant/40 hover:bg-brand-outline-variant'"
          ></button>
        </div>

        <!-- Flechas -->
        <button @click="prevSlide" class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center text-brand-on-surface hover:bg-white transition-colors z-10 cursor-pointer hidden md:flex">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        </button>
        <button @click="nextSlide" class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center text-brand-on-surface hover:bg-white transition-colors z-10 cursor-pointer hidden md:flex">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        </button>
      </div>
    </section>

    <!-- ═══════════ PRÓXIMOS PASOS (Cards) ═══════════ -->
    <section class="py-12 md:py-20 px-4 max-w-7xl mx-auto">
      <h2 class="text-2xl md:text-3xl font-bold text-brand-on-surface tracking-tight mb-8">Próximos Pasos</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <router-link v-for="card in stepCards" :key="card.to" :to="card.to"
          class="relative bg-brand-surface-lowest rounded-[1.5rem] p-7 border border-brand-outline-variant/20 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.04)] hover:shadow-[0_20px_50px_-10px_rgba(121,89,0,0.1)] transition-all duration-300 group overflow-hidden min-h-[200px] flex flex-col justify-end">
          <!-- Fondo decorativo -->
          <div class="absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500" :class="card.bgColor"></div>
          <div class="relative z-10">
            <div class="w-12 h-12 rounded-[1rem] flex items-center justify-center mb-4" :class="card.iconBg">
              <span class="text-2xl">{{ card.emoji }}</span>
            </div>
            <h3 class="text-xl font-bold text-brand-on-surface mb-2 group-hover:text-brand-primary transition-colors">{{ card.title }}</h3>
            <p class="text-brand-on-surface-variant text-sm leading-relaxed">{{ card.desc }}</p>
          </div>
        </router-link>
      </div>
    </section>

    <!-- ═══════════ DÓNDE ESTAMOS ═══════════ -->
    <section class="px-4 pb-16 md:pb-24 max-w-7xl mx-auto">
      <div class="rounded-[1.5rem] md:rounded-[2rem] bg-brand-surface-lowest border border-brand-outline-variant/20 shadow-[0_20px_40px_-10px_rgba(121,89,0,0.06)] overflow-hidden">
        <div class="grid grid-cols-1 lg:grid-cols-2">
          <div class="p-8 md:p-14 flex flex-col justify-center space-y-6">
            <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-primary-container/15 text-brand-primary font-semibold text-xs w-fit">
              <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/></svg>
              Arequipa, Perú
            </div>
            <div>
              <h2 class="text-2xl md:text-4xl font-extrabold text-brand-on-surface tracking-tight mb-2">¿Dónde Estamos?</h2>
              <p class="text-brand-on-surface-variant text-base md:text-lg">
                Urb. Ciudad Municipal Mz. J Lt 13,<br/>
                <strong class="text-brand-on-surface">Cerro Colorado, Arequipa</strong>
              </p>
            </div>
            <div class="space-y-2">
              <div v-for="h in horarios" :key="h.label" class="flex items-center justify-between bg-brand-surface-low rounded-[0.875rem] px-4 py-2.5">
                <div class="flex items-center gap-2.5">
                  <span class="w-2 h-2 rounded-full flex-shrink-0" :class="h.dot"></span>
                  <span class="font-semibold text-brand-on-surface text-sm">{{ h.label }}</span>
                </div>
                <span class="font-bold text-sm" :class="h.text">{{ h.time }}</span>
              </div>
            </div>
            <router-link to="/contacto" class="inline-flex items-center gap-2 bg-brand-primary text-white py-3 px-7 rounded-full font-bold shadow-lg hover:-translate-y-0.5 transition-all w-fit text-sm group">
              📍 Ver Mapa Completo
              <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </router-link>
          </div>
          <div class="h-60 sm:h-80 lg:h-auto min-h-[280px] relative">
            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3828.980566511933!2d-71.5483033!3d-16.3239372!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x914249003c8a7abf%3A0x47371039e83998e1!2sREINO%20CHURCH!5e0!3m2!1ses!2spe!4v1777076953730!5m2!1ses!2spe" width="100%" height="100%" style="border:0; position:absolute; inset:0;" allowfullscreen="" loading="lazy" title="Ubicación Iglesia Reino"></iframe>
            <router-link to="/contacto" class="absolute inset-0 z-10 flex items-end justify-center pb-5">
              <span class="bg-white/90 backdrop-blur-sm text-brand-primary font-bold text-sm px-4 py-2 rounded-full shadow-lg hover:bg-brand-primary hover:text-white transition-colors">📍 Ver mapa completo</span>
            </router-link>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

// ══════════ CARRUSEL ══════════
const activeSlide = ref(0)
const slideDirection = ref('slide-left')
let autoplayTimer = null

const slides = [
  {
    badge: '🎤 Último Mensaje',
    badgeClass: 'bg-brand-primary-container/15 text-brand-primary',
    title: 'Escucha la Prédica Más Reciente',
    description: 'Ponte al día con el mensaje de este fin de semana. Mensajes que transforman, inspiran y edifican tu fe.',
    cta: 'Escuchar Ahora',
    link: '/predicas',
    // ⬇️ CAMBIAR: pon una imagen real (foto de worship o del pastor predicando)
    image: 'https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/486183964_969696395344355_3067897038117078664_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeEhKSQGkN7hAQ8UmvrVSrRHMm5P8AvZTLsybk_wC9lMux9Azpi0Wd5gyVmaUaZr0SUanTJMw0ehMl-yknnN8VVv&_nc_ohc=AKoanzgFo1kQ7kNvwFw66u2&_nc_oc=AdqiBTz8uwgl086eZNMOdbrZzC9WrnFN3pf5zMHRa3VmwCdgKnV7MnYl0FNiJrBiDZg&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=RSxFiNhDldbDMJ83FRt7wQ&oh=00_Af1nhS9icHbvUvtTmbRAYtZTjdOHrRnr7Wj7J4lVmdmn1w&oe=69F074DB',
  },
  {
    badge: '📅 Próximo Evento',
    badgeClass: 'bg-blue-50 text-blue-600',
    title: 'No te Pierdas lo que Viene',
    description: 'Actividades, retiros y encuentros especiales diseñados para fortalecer tu conexión con Dios y la comunidad.',
    cta: 'Ver Eventos',
    link: '/eventos',
    // ⬇️ CAMBIAR: pon una imagen de un evento de la iglesia
    image: 'https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/485416447_968202985493696_1110085270115844933_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGX2vTv8P6gl7ptfVYQCoStWxi3eINmJddbGLd4g2Yl10bBC7yqIacHwIBDG_nb6axUPoYib3Ze-pkaqm3Ibo3M&_nc_ohc=QHTrE0hN_LcQ7kNvwGwpbvO&_nc_oc=AdqThbuEiS06VZfw3rXENEn7-2IB9oSF7XEhExOeWDvZXJanWDLfuFkifhO__S82jjY&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=wQnqGlJpud73I0oy0vznUA&oh=00_Af2BJ_nOTgK43cGvD_85WSfTXFn1Z4oWWh5m9CnZ-2v69w&oe=69F06D3A',
  },
  {
    badge: '🙏 Muro de Oración',
    badgeClass: 'bg-amber-50 text-amber-600',
    title: 'Únete en Fe con Nuestra Comunidad',
    description: '"Donde dos o tres están congregados en mi nombre, allí estoy yo." Comparte y ora por las necesidades de otros.',
    cta: 'Ir al Muro',
    link: '/oraciones',
    // ⬇️ CAMBIAR: pon una imagen de personas orando
    image: 'https://images.unsplash.com/photo-1445445290350-18a3b86e0b5a?q=80&w=1200&auto=format&fit=crop',
  },
]

const nextSlide = () => {
  slideDirection.value = 'slide-left'
  activeSlide.value = (activeSlide.value + 1) % slides.length
}
const prevSlide = () => {
  slideDirection.value = 'slide-right'
  activeSlide.value = (activeSlide.value - 1 + slides.length) % slides.length
}
const goToSlide = (i) => {
  slideDirection.value = i > activeSlide.value ? 'slide-left' : 'slide-right'
  activeSlide.value = i
  resetAutoplay()
}
const resetAutoplay = () => {
  clearInterval(autoplayTimer)
  autoplayTimer = setInterval(nextSlide, 6000)
}

// ══════════ CARDS ══════════
const stepCards = [
  { to: '/predicas',   emoji: '🎧', title: 'Prédicas',        desc: 'Mensajes que edifican tu fe y te conectan con el propósito de Dios.', iconBg: 'bg-brand-primary-container/15', bgColor: 'bg-brand-primary' },
  { to: '/oraciones',  emoji: '🙏', title: 'Muro de Oración', desc: 'Comparte tus peticiones y ora por las necesidades de la comunidad.', iconBg: 'bg-amber-50', bgColor: 'bg-amber-400' },
  { to: '/eventos',    emoji: '📅', title: 'Eventos',          desc: 'Actividades, retiros y encuentros especiales cada semana.', iconBg: 'bg-blue-50', bgColor: 'bg-blue-400' },
]

// ══════════ HORARIOS ══════════
const horarios = [
  { label: 'Servicio Dominical', time: 'Dom · 04:00 PM', dot: 'bg-brand-primary', text: 'text-brand-primary' },
  { label: 'Juventud',           time: 'Sáb · 6:00 PM',  dot: 'bg-[#5a6b31]',     text: 'text-[#5a6b31]' },
  { label: 'Célula Familiar',    time: 'Mié · 7:00 PM',  dot: 'bg-[#8b5a2b]',     text: 'text-[#8b5a2b]' },
]

onMounted(() => { autoplayTimer = setInterval(nextSlide, 6000) })
onBeforeUnmount(() => { clearInterval(autoplayTimer) })
</script>

<style scoped>
/* Carrusel: slide desde la izquierda */
.slide-left-enter-active, .slide-left-leave-active,
.slide-right-enter-active, .slide-right-leave-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.slide-left-enter-from  { opacity: 0; transform: translateX(60px); }
.slide-left-leave-to    { opacity: 0; transform: translateX(-60px); }
.slide-right-enter-from { opacity: 0; transform: translateX(-60px); }
.slide-right-leave-to   { opacity: 0; transform: translateX(60px); }
</style>
