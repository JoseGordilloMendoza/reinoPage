/**
 * YouTube IFrame API Service
 * Carga la API una sola vez y provee utilidades para extraer video IDs.
 */

let apiPromise = null

/** Carga el script de YouTube API (solo una vez) */
export function loadYouTubeAPI() {
  if (apiPromise) return apiPromise

  apiPromise = new Promise((resolve) => {
    if (window.YT && window.YT.Player) {
      resolve(window.YT)
      return
    }
    window.onYouTubeIframeAPIReady = () => resolve(window.YT)
    const tag = document.createElement('script')
    tag.src = 'https://www.youtube.com/iframe_api'
    tag.async = true
    document.head.appendChild(tag)
  })

  return apiPromise
}

/**
 * Extrae el video ID de múltiples formatos de URL de YouTube:
 * - youtube.com/watch?v=ID
 * - youtu.be/ID
 * - youtube.com/embed/ID
 * - youtube.com/shorts/ID
 */
export function extractVideoId(url) {
  if (!url || typeof url !== 'string') return null
  const patterns = [
    /[?&]v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /embed\/([a-zA-Z0-9_-]{11})/,
    /shorts\/([a-zA-Z0-9_-]{11})/,
  ]
  for (const p of patterns) {
    const m = url.match(p)
    if (m) return m[1]
  }
  return null
}

/** URL de miniatura de YouTube (calidad alta) */
export function getThumbnailUrl(videoId) {
  if (!videoId) return null
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
}
