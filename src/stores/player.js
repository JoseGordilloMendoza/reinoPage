import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { extractVideoId, getThumbnailUrl } from '@/services/youtube'

export const usePlayerStore = defineStore('player', () => {
  const currentSermon = ref(null)
  const isPlaying = ref(false)
  const progress = ref(0)       // 0–100 para la barra de progreso
  const currentTime = ref(0)    // segundos actuales
  const totalDuration = ref(0)  // duración total en segundos

  // Instancia privada del YT.Player (se registra desde FloatingPlayer)
  let _ytPlayer = null
  let _progressInterval = null

  // --- Computed ---
  const videoId = computed(() => extractVideoId(currentSermon.value?.media_url))
  const thumbnailUrl = computed(() => getThumbnailUrl(videoId.value))

  // --- Acciones ---

  /** Llamado desde SermonList para iniciar una prédica */
  const playSermon = (sermon) => {
    currentSermon.value = sermon
    isPlaying.value = false
    progress.value = 0
    currentTime.value = 0
    totalDuration.value = 0
  }

  /** Llamado por FloatingPlayer cuando el YT.Player está listo */
  const registerYTPlayer = (instance) => {
    _ytPlayer = instance
    _startTracking()
  }

  const togglePlay = () => {
    if (!_ytPlayer) return
    isPlaying.value ? _ytPlayer.pauseVideo() : _ytPlayer.playVideo()
  }

  const seekTo = (percent) => {
    if (!_ytPlayer) return
    const dur = _ytPlayer.getDuration()
    if (dur) _ytPlayer.seekTo((percent / 100) * dur, true)
  }

  /** Sincroniza estado con los eventos del player de YouTube */
  const onYTStateChange = (state) => {
    // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
    if (state === 1) {
      isPlaying.value = true
      _startTracking()
    } else if (state === 2 || state === 0) {
      isPlaying.value = false
    }
  }

  const closePlayer = () => {
    try { _ytPlayer?.stopVideo() } catch (_) {}
    _ytPlayer = null
    currentSermon.value = null
    isPlaying.value = false
    progress.value = 0
    currentTime.value = 0
    totalDuration.value = 0
    _stopTracking()
  }

  const _startTracking = () => {
    _stopTracking()
    _progressInterval = setInterval(() => {
      if (!_ytPlayer || !isPlaying.value) return
      try {
        const cur = _ytPlayer.getCurrentTime()
        const dur = _ytPlayer.getDuration()
        currentTime.value = cur
        totalDuration.value = dur
        progress.value = dur > 0 ? (cur / dur) * 100 : 0
      } catch (_) {}
    }, 1000)
  }

  const _stopTracking = () => {
    if (_progressInterval) {
      clearInterval(_progressInterval)
      _progressInterval = null
    }
  }

  /** Formatea segundos a MM:SS */
  const formatTime = (s) => {
    if (!s || isNaN(s)) return '0:00'
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  return {
    currentSermon, isPlaying, progress, currentTime, totalDuration,
    videoId, thumbnailUrl,
    playSermon, registerYTPlayer, togglePlay, seekTo,
    onYTStateChange, closePlayer, formatTime,
  }
})
