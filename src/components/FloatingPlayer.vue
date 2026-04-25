<template>
  <transition name="slide-up" @after-enter="onPlayerMounted">
    <div
      v-if="store.currentSermon"
      class="fixed bottom-4 left-20 right-4 md:left-auto md:right-4 md:w-[26rem] z-50"
    >
      <!-- Panel expandido: video de YouTube -->
      <div
        class="overflow-hidden rounded-[1.25rem] bg-black shadow-2xl transition-all duration-500 ease-out"
        :style="isExpanded ? 'height: auto; margin-bottom: 0.5rem;' : 'height: 0; margin-bottom: 0;'"
      >
        <div class="relative w-full" style="padding-bottom: 56.25%;">
          <div ref="ytPlayerEl" class="absolute inset-0 w-full h-full"></div>
        </div>
      </div>

      <!-- Barra de mini-reproductor -->
      <div class="bg-brand-surface-lowest/97 backdrop-blur-xl border border-brand-outline-variant/30 shadow-[0_20px_50px_-10px_rgba(121,89,0,0.2)] rounded-[1.5rem] overflow-hidden">

        <!-- Barra de progreso clickeable -->
        <div
          class="h-1 bg-brand-surface-low w-full overflow-hidden cursor-pointer group relative"
          @click="onProgressClick"
        >
          <div
            class="h-full bg-gradient-to-r from-brand-primary to-brand-primary-container transition-all duration-1000"
            :style="{ width: store.progress + '%' }"
          ></div>
          <div
            class="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-brand-primary rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity -mt-px"
            :style="{ left: `calc(${store.progress}% - 6px)` }"
          ></div>
        </div>

        <div class="p-4 flex items-center gap-3">

          <!-- Miniatura / Thumbnail -->
          <div
            class="w-16 h-9 rounded-[0.6rem] overflow-hidden flex-shrink-0 bg-black cursor-pointer relative shadow-md"
            @click="isExpanded = !isExpanded"
            title="Ver/ocultar video"
          >
            <img
              v-if="store.thumbnailUrl"
              :src="store.thumbnailUrl"
              class="w-full h-full object-cover"
              alt="Miniatura"
            />
            <div class="absolute inset-0 flex items-center justify-center bg-black/20">
              <svg class="w-4 h-4 text-white drop-shadow" fill="currentColor" viewBox="0 0 20 20">
                <path v-if="store.isPlaying" fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/>
                <path v-else fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"/>
              </svg>
            </div>
          </div>

          <!-- Info -->
          <div class="flex-1 min-w-0">
            <p class="text-brand-on-surface font-bold truncate text-sm leading-tight">
              {{ store.currentSermon.titulo }}
            </p>
            <p class="text-brand-on-surface-variant/60 text-xs truncate font-medium mt-0.5">
              {{ store.currentSermon.pastor }}
            </p>
            <p class="text-brand-on-surface-variant/50 text-[10px] font-mono mt-0.5 tabular-nums">
              {{ store.formatTime(store.currentTime) }}
              <span v-if="store.totalDuration"> / {{ store.formatTime(store.totalDuration) }}</span>
            </p>
          </div>

          <!-- Controles -->
          <div class="flex items-center gap-1 flex-shrink-0">

            <!-- Play / Pause -->
            <button
              @click="store.togglePlay()"
              class="w-10 h-10 flex items-center justify-center rounded-full bg-brand-primary text-white shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              :title="store.isPlaying ? 'Pausar' : 'Reproducir'"
            >
              <svg v-if="store.isPlaying" class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/>
              </svg>
              <svg v-else class="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"/>
              </svg>
            </button>

            <!-- Expandir / Contraer video -->
            <button
              @click="isExpanded = !isExpanded"
              class="w-8 h-8 flex items-center justify-center rounded-full text-brand-on-surface hover:text-brand-primary hover:bg-brand-primary-container/15 transition-colors cursor-pointer"
              :title="isExpanded ? 'Minimizar video' : 'Ver video'"
            >
              <svg v-if="isExpanded" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
              <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
              </svg>
            </button>

            <!-- Cerrar -->
            <button
              @click="handleClose"
              class="w-8 h-8 flex items-center justify-center rounded-full text-brand-on-surface hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
              title="Cerrar reproductor"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { usePlayerStore } from '@/stores/player'
import { loadYouTubeAPI } from '@/services/youtube'

const store = usePlayerStore()
const isExpanded = ref(false)
const ytPlayerEl = ref(null)  // Template ref para el div del player

let ytPlayer = null
let pendingVideoId = null  // VideoId que esperamos cargar tras la transición

/**
 * Llamado cuando la transition termina de animar la entrada.
 * Aquí el DOM está garantizado → podemos crear el YT.Player.
 */
const onPlayerMounted = () => {
  if (pendingVideoId) {
    createPlayer(pendingVideoId)
    pendingVideoId = null
  }
}

/**
 * Crea un nuevo YT.Player en el div ref.
 */
const createPlayer = async (videoId) => {
  if (!videoId || !ytPlayerEl.value) return

  const YT = await loadYouTubeAPI()

  // Si hay un player previo, destruirlo antes de crear uno nuevo
  if (ytPlayer) {
    try { ytPlayer.destroy() } catch (_) {}
    ytPlayer = null
  }

  ytPlayer = new YT.Player(ytPlayerEl.value, {
    videoId,
    playerVars: {
      autoplay: 1,
      playsinline: 1,
      rel: 0,
      modestbranding: 1,
    },
    events: {
      onReady: (e) => {
        store.registerYTPlayer(e.target)
        e.target.playVideo()
      },
      onStateChange: (e) => {
        store.onYTStateChange(e.data)
      },
    },
  })
}

/**
 * Cerrar: destruir el player de YouTube limpiamente antes de desmontar.
 */
const handleClose = () => {
  if (ytPlayer) {
    try { ytPlayer.destroy() } catch (_) {}
    ytPlayer = null
  }
  isExpanded.value = false
  store.closePlayer()
}

const onProgressClick = (e) => {
  const rect = e.currentTarget.getBoundingClientRect()
  const percent = ((e.clientX - rect.left) / rect.width) * 100
  store.seekTo(percent)
}

// Cuando cambia el videoId en el store
watch(
  () => store.videoId,
  async (newId) => {
    if (!newId) return

    // Si el player existe y el div está en el DOM → reutilizar
    if (ytPlayer && ytPlayerEl.value) {
      try {
        ytPlayer.loadVideoById(newId)
        return
      } catch (_) {
        // Player destruido/inválido, creamos uno nuevo
        ytPlayer = null
      }
    }

    // Si el div aún no está en el DOM (transition en curso), guardar para después
    await nextTick()
    if (ytPlayerEl.value) {
      createPlayer(newId)
    } else {
      pendingVideoId = newId
    }
  },
  { immediate: true }
)

onBeforeUnmount(() => {
  if (ytPlayer) {
    try { ytPlayer.destroy() } catch (_) {}
    ytPlayer = null
  }
})
</script>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  transform: translateY(30px) scale(0.95);
}
</style>
