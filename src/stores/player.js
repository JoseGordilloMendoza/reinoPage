import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePlayerStore = defineStore('player', () => {
  const currentSermon = ref(null)
  const isPlaying = ref(false)

  const playSermon = (sermon) => {
    currentSermon.value = sermon
    isPlaying.value = true
  }

  const closePlayer = () => {
    currentSermon.value = null
    isPlaying.value = false
  }

  const togglePlay = () => {
    isPlaying.value = !isPlaying.value
  }

  return {
    currentSermon,
    isPlaying,
    playSermon,
    closePlayer,
    togglePlay
  }
})
