<template>
  <transition name="slide-up">
    <div
      v-if="store.currentSermon"
      class="fixed bottom-4 right-4 left-4 md:left-auto md:w-[30rem] z-50"
    >
      <!-- Contenedor principal del player -->
      <div class="bg-brand-surface-lowest/96 backdrop-blur-xl border border-brand-outline-variant/30 shadow-[0_30px_60px_-15px_rgba(121,89,0,0.2)] rounded-[1.5rem] overflow-hidden">

        <!-- Barra de "reproduciendo" animada (sólo visual, no podemos trackear YouTube %) -->
        <div class="h-0.5 bg-brand-surface-low w-full overflow-hidden">
          <div
            v-if="store.isPlaying"
            class="h-full bg-gradient-to-r from-brand-primary to-brand-primary-container animate-[progress_30s_linear_infinite]"
          ></div>
        </div>

        <!-- Área principal -->
        <div class="p-4 flex items-center gap-3">

          <!-- Ícono / Thumbnail -->
          <div class="w-12 h-12 rounded-xl bg-brand-primary-container/15 flex items-center justify-center flex-shrink-0 relative overflow-hidden">
            <svg class="w-6 h-6 text-brand-primary relative z-10" fill="currentColor" viewBox="0 0 20 20">
              <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z"></path>
            </svg>
            <!-- Pulsación cuando está activo -->
            <div v-if="store.isPlaying" class="absolute inset-0 bg-brand-primary/15 animate-pulse rounded-xl"></div>
          </div>

          <!-- Info de la prédica -->
          <div class="flex-1 min-w-0">
            <p class="text-brand-on-surface font-bold truncate text-sm leading-tight">{{ store.currentSermon.titulo }}</p>
            <p class="text-brand-on-surface-variant/60 text-xs truncate font-medium mt-0.5">{{ store.currentSermon.pastor }}</p>
            <!-- Badge del tipo de media -->
            <span class="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full" :class="mediaType === 'youtube' ? 'bg-red-50 text-red-500' : 'bg-brand-primary-container/10 text-brand-primary'">
              {{ mediaType === 'youtube' ? '▶ YouTube' : mediaType === 'audio' ? '🎵 Audio' : '🔗 Enlace' }}
            </span>
          </div>

          <!-- Controles -->
          <div class="flex items-center gap-1.5 flex-shrink-0">

            <!-- Play/Pause (solo para .mp3) -->
            <button
              v-if="mediaType === 'audio'"
              @click="store.togglePlay()"
              class="w-10 h-10 flex items-center justify-center rounded-full bg-brand-primary text-white hover:bg-brand-primary-container transition-colors shadow-md"
              :title="store.isPlaying ? 'Pausar' : 'Reproducir'"
            >
              <!-- Ícono de Pause -->
              <svg v-if="store.isPlaying" class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/>
              </svg>
              <!-- Ícono de Play -->
              <svg v-else class="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"/>
              </svg>
            </button>

            <!-- Abrir en YouTube (para links de YouTube) -->
            <a
              v-if="mediaType === 'youtube'"
              :href="store.currentSermon.media_url"
              target="_blank"
              class="w-10 h-10 flex items-center justify-center rounded-full bg-red-500 text-white hover:bg-red-600 transition-colors shadow-md"
              title="Ver en YouTube"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>

            <!-- Abrir enlace genérico -->
            <a
              v-if="mediaType === 'link' && store.currentSermon.media_url"
              :href="store.currentSermon.media_url"
              target="_blank"
              class="w-10 h-10 flex items-center justify-center rounded-full bg-brand-surface-low text-brand-on-surface hover:text-brand-primary hover:bg-brand-primary-container/10 transition-colors"
              title="Abrir enlace"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            </a>

            <!-- Cerrar -->
            <button
              @click="store.closePlayer()"
              class="w-8 h-8 flex items-center justify-center rounded-full text-brand-on-surface-variant/40 hover:text-red-500 hover:bg-red-50 transition-colors"
              title="Cerrar"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>

        <!-- Iframe de YouTube oculto (para precargar; la escucha real ocurre al abrir YouTube) -->
        <!-- NOTA: YouTube no permite control de reproducción desde iframes sin API, así que ofrecemos el link directo -->

        <!-- Elemento Audio nativo para .mp3 -->
        <audio
          v-if="mediaType === 'audio'"
          ref="audioElement"
          :src="store.currentSermon.media_url"
          autoplay
          @play="store.isPlaying = true"
          @pause="store.isPlaying = false"
          @ended="store.isPlaying = false"
          class="hidden"
        ></audio>

      </div>
    </div>
  </transition>
</template>

<script setup>
import { usePlayerStore } from '@/stores/player'
import { watch, ref, computed } from 'vue'

const store = usePlayerStore()
const audioElement = ref(null)

/**
 * Detecta el tipo de media del sermón actual.
 * - 'youtube' → link de YouTube (watch o youtu.be)
 * - 'audio'   → archivo .mp3 / .ogg / .wav
 * - 'link'    → cualquier otro enlace externo
 * - 'none'    → sin media_url
 */
const mediaType = computed(() => {
  const url = store.currentSermon?.media_url
  if (!url) return 'none'
  const u = url.toLowerCase()
  if (u.includes('youtube.com') || u.includes('youtu.be')) return 'youtube'
  if (u.match(/\.(mp3|ogg|wav|m4a|aac)(\?|$)/)) return 'audio'
  return 'link'
})

// Sincronizar el elemento <audio> con el estado de Pinia (play/pause)
watch(() => store.isPlaying, (playing) => {
  if (audioElement.value) {
    if (playing && audioElement.value.paused) audioElement.value.play().catch(() => {})
    else if (!playing && !audioElement.value.paused) audioElement.value.pause()
  }
})

// Cuando cambia el sermón y es audio, auto-play
watch(() => store.currentSermon, () => {
  if (mediaType.value === 'audio') {
    store.isPlaying = true
  }
})
</script>

<style scoped>
.slide-up-enter-active, .slide-up-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-up-enter-from, .slide-up-leave-to {
  opacity: 0;
  transform: translateY(30px) scale(0.95);
}

/* Barra de progreso animada falsa para YouTube (cosmética) */
@keyframes progress {
  0%   { width: 0%; }
  100% { width: 100%; }
}
</style>
