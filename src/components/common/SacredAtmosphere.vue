<template>
  <div class="sacred-atmosphere fixed inset-0 z-0 bg-[#050505] overflow-hidden pointer-events-none">
    
    <!-- ═══════════ IMAGEN HERO (BRILLO EQUILIBRADO) ═══════════ -->
    <div class="absolute inset-0 z-0 overflow-hidden">
      <img 
        src="https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/605066509_1185366580444001_1002971058168768220_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeHgnLUcBYV5pB12kGCcZL-KuPk43c4r6Ou4-Tjdzivo65vhZldXYxYdk6uC2u8_b-hiI0hE-knnKflW5yXTgZzo&_nc_ohc=RxBCNRGp4bgQ7kNvwGBS3Gc&_nc_oc=Adq9N_DCWcjrZzulPHtJpXNgMrVfNV0AL0yjLGyyIPgg-M7YNDzOOPuAamy-wQBlfbw&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=90T9prLmTp7Xu91t3oqmMg&_nc_ss=7b2a8&oh=00_Af1sZUgPCzOM2EMI55n2UkHES_CNaPWvloRu3iBkb6ON2g&oe=69F336ED" 
        class="w-full h-full object-cover transition-all duration-700 opacity-35"
        :style="{ 
          transform: `scale(${1.05 + scrollOffset * 0.00005})`,
          filter: `blur(${Math.min(scrollOffset * 0.004, 6)}px)`
        }"
        alt="Alabanza Iglesia Reino"
      />
      <!-- Overlay Gradual Sutil -->
      <div class="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-[#050505]"></div>
    </div>

    <!-- ═══════════ RAYOS DE LUZ (SUAVES) ═══════════ -->
    <div class="absolute inset-0 z-10 pointer-events-none flex items-center justify-center opacity-50">
      <div 
        v-for="n in 3" 
        :key="n" 
        class="ray" 
        :class="`ray-${n}`"
        :style="{ transform: `rotate(${25 + scrollOffset * 0.002}deg)` }"
      ></div>
      <div class="central-glow"></div>
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrollOffset = ref(0)

const handleScroll = () => {
  scrollOffset.value = window.pageYOffset
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
/* Rayos de Luz */
.ray {
  position: absolute;
  top: -50%;
  width: 15vw;
  height: 200%;
  background: linear-gradient(to right, transparent, rgba(212, 175, 55, 0.05), transparent);
  filter: blur(60px);
  mix-blend-mode: screen;
}

.ray-1 { left: -5%; }
.ray-2 { left: 48%; }
.ray-3 { left: 88%; }

.central-glow {
  width: 80vw;
  height: 80vh;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 60%);
  filter: blur(100px);
  animation: breathe 10s infinite ease-in-out;
}

@keyframes breathe {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.1); }
}
</style>
