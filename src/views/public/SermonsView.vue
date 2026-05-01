<template>
  <div class="sermons-page relative min-h-screen overflow-hidden">
    <!-- ═══ FONDO INMERSIVO: Gradiente Oscuro Dorado ═══ -->
    <div class="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#12100a] to-[#0d0b06] z-0"></div>
    
    <!-- Orbes de luz ambiental dorada -->
    <div class="absolute top-20 -left-40 w-[500px] h-[500px] rounded-full bg-[#d4af37]/6 blur-[120px] z-0"></div>
    <div class="absolute bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#b8860b]/5 blur-[140px] z-0"></div>
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#ffd700]/3 blur-[160px] z-0"></div>
    
    <!-- Patrón sutil de puntos (textura) -->
    <div class="absolute inset-0 z-0 opacity-[0.03]" style="background-image: radial-gradient(circle, #d4af37 1px, transparent 1px); background-size: 30px 30px;"></div>

    <!-- Ondas decorativas de audio (SVG) -->
    <svg class="absolute bottom-0 left-0 right-0 z-0 opacity-[0.04]" viewBox="0 0 1440 320" preserveAspectRatio="none" style="height: 300px; width: 100%;">
      <path fill="#d4af37" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,218.7C672,235,768,245,864,234.7C960,224,1056,192,1152,181.3C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"/>
    </svg>
    <svg class="absolute bottom-0 left-0 right-0 z-0 opacity-[0.03]" viewBox="0 0 1440 320" preserveAspectRatio="none" style="height: 250px; width: 100%;">
      <path fill="#b8860b" d="M0,288L48,272C96,256,192,224,288,213.3C384,203,480,213,576,229.3C672,245,768,267,864,261.3C960,256,1056,224,1152,208C1248,192,1344,192,1392,192L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"/>
    </svg>

    <!-- ═══ CONTENIDO ═══ -->
    <div class="relative z-10">
      <SermonList />
    </div>
  </div>
</template>

<script setup>
import SermonList from '@/components/SermonList.vue'
</script>

<style scoped>
.sermons-page {
  background-color: #0a0a0f;
}
</style>
