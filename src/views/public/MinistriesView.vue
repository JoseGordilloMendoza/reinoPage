<template>
  <div class="ministries-page relative min-h-screen overflow-hidden">
    <!-- ═══ AMBIENTE PREMIUM (Sacred Dust Theme) ═══ -->
    <SacredDustBackground />

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      
      <!-- ENCABEZADO -->
      <div class="max-w-4xl mb-24 space-y-8 animate-fade-in">
        <div class="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-[#d4af37]/20 text-[#d4af37] font-black text-xs uppercase tracking-[0.4em]">

        </div>
        <h2 class="text-5xl md:text-7xl font-black text-white leading-[0.85] tracking-tighter">
          Nuestros <br/>
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#ffd700] via-[#f3e5ab] to-[#d4af37]">Ministerios</span>
        </h2>
        <p class="text-xl md:text-2xl text-slate-400 max-w-2xl leading-relaxed font-medium">
          Visualiza tu propósito. Cada ministerio es una oportunidad para reflejar la gloria de Dios a través de tus talentos.
        </p>
      </div>

      <!-- ESTRUCTURA BENTO (Imágenes Protagonistas) -->
      <div class="grid grid-cols-1 md:grid-cols-6 gap-6 auto-rows-[350px]">
        
        <div 
          v-for="(min, index) in ministerios" 
          :key="index"
          class="group relative overflow-hidden transition-all duration-700 hover:shadow-[0_40px_80px_-20px_rgba(212,175,55,0.2)] rounded-[2.5rem]"
          :class="getGridClass(index)"
        >
          <!-- CARD CONTAINER -->
          <div class="h-full w-full relative overflow-hidden bg-[#121214] border border-white/5 group-hover:border-[#d4af37]/30 transition-all duration-700">
            
            <!-- IMAGEN PROTAGONISTA -->
            <div class="absolute inset-0 z-0">
              <img 
                v-if="min.imagen" 
                :src="min.imagen" 
                class="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000 opacity-60 group-hover:opacity-100 transition-opacity"
              />
              <!-- Placeholder con gradiente si no hay imagen -->
              <div v-else class="w-full h-full bg-gradient-to-br from-[#1a1a1c] to-[#0a0a0b] flex items-center justify-center">
                <svg class="w-20 h-20 text-white/5" fill="currentColor" viewBox="0 0 24 24"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>
              </div>
              
              <!-- Overlay de profundidad (Más suave arriba, fuerte abajo) -->
              <div class="absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/30 to-transparent z-10 opacity-80 group-hover:opacity-90 transition-opacity"></div>
            </div>

            <!-- CONTENIDO INFO -->
            <div class="absolute inset-0 z-20 p-8 md:p-12 flex flex-col justify-end transform group-hover:translate-y-[-10px] transition-transform duration-500">
              
              <div class="flex items-center gap-4 mb-4">
                <span class="text-xs font-black uppercase tracking-[0.3em] text-[#d4af37] bg-[#d4af37]/10 px-4 py-1.5 rounded-full backdrop-blur-md border border-[#d4af37]/30">
                  {{ min.tag || 'Servicio' }}
                </span>
              </div>

              <h3 class="text-4xl md:text-5xl font-black text-white group-hover:text-[#ffd700] transition-colors duration-300 leading-none mb-4">
                {{ min.nombre }}
              </h3>
              
              <div class="max-h-0 group-hover:max-h-40 overflow-hidden transition-all duration-700 ease-in-out opacity-0 group-hover:opacity-100">
                <p class="text-slate-300 font-medium leading-relaxed text-sm md:text-base mb-6 max-w-md">
                  {{ min.descripcion }}
                </p>
                
                <div class="flex items-center gap-3 text-xs font-black uppercase tracking-[0.3em] text-[#ffd700]">
                  <span>Ver detalles</span>
                  <div class="w-10 h-[2px] bg-[#d4af37]"></div>
                </div>
              </div>
            </div>

            <!-- Brillo periférico al hover -->
            <div class="absolute inset-0 border-[1px] border-white/0 group-hover:border-[#d4af37]/20 rounded-[2.5rem] transition-all pointer-events-none"></div>
          </div>
        </div>

      </div>

      <!-- FOOTER CTA -->
      <div class="mt-32 text-center p-20 rounded-[4rem] border border-[#d4af37]/10 bg-gradient-to-b from-white/[0.03] to-transparent relative overflow-hidden group/cta">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-full bg-[#d4af37]/[0.03] blur-[100px] pointer-events-none"></div>
        
        <h3 class="text-5xl md:text-6xl font-black text-white mb-8 relative z-10 tracking-tighter">¿Eres la pieza que falta?</h3>
        <p class="text-slate-400 mb-12 max-w-2xl mx-auto font-medium text-xl leading-relaxed relative z-10">
          Dios te ha dado dones únicos para bendecir a otros. Tu lugar en el ministerio te está esperando.
        </p>
        
        <button class="relative z-10 bg-gradient-to-r from-[#ffd700] to-[#b8860b] text-[#050506] font-black px-14 py-6 rounded-full text-xl shadow-[0_20px_50px_rgba(212,175,55,0.3)] hover:shadow-[0_25px_60px_rgba(212,175,55,0.6)] transition-all duration-500 hover:scale-105 active:scale-95">
          Quiero servir en un ministerio
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import SacredDustBackground from '@/components/common/ConnectingLinesBackground.vue'

const ministerios = ref([
  {
    nombre: 'Infantil',
    tag: 'Generaciones',
    descripcion: 'Formando a las nuevas generaciones con principios bíblicos en un ambiente seguro, divertido y lleno de amor.',
    imagen: 'https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/605284485_1185338720446787_4036835848846698691_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=107&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeG_FtR7MOjxAROijwBRbYPkf-_YkvaZOHd_79iS9pk4d2_MBzKx4GcM6D46DEnoa9aqLVWHWKVTKaNDm7VNYtWu&_nc_ohc=poYYEOKQMkgQ7kNvwGJ1KFI&_nc_oc=AdrCXMOKf0Uj1BP_zU3HP2b5Rrj4bPKObV4rVOwQH4eljRkbjSD-oc1Gakx6xnnynmo&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=obT4ieWzp7pvsFrFYljw_A&_nc_ss=7b2a8&oh=00_Af2-Zs7C6mpzrls_4m4srwSVAMy3aJ19NMUzgM9Y8y156w&oe=69F3086F'
  },
  {
    nombre: 'Jóvenes',
    tag: 'Vida',
    descripcion: 'Un grupo vibrante dedicado a adorar, conocer a Dios y hacer un impacto positivo en nuestra sociedad actual.',
    imagen: 'https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/605505825_1185365480444111_4232263290418310985_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeEhLTD67dBhrZAEQJzPuDfV_Ar23aFjPND8CvbdoWM80IbJGu8zUEs-xuz8yDEmEFriL_1MYmPWY9l1QUvMH06g&_nc_ohc=-_sY2Dy3MpgQ7kNvwHF-nvC&_nc_oc=AdqGI5x0_gLgyj5jwjWmo1Hz45RGQfpgedKbu0fD0kg-7-eEVRcNUGIbZFvGFJSLsBE&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=bqMN3FJSfm7dTFNsvTQH0g&_nc_ss=7b2a8&oh=00_Af0KUOEpMwM57eWVgbZpRPxJDGOqgmMBHj79bXqScXLJVg&oe=69F31696'
  },
  {
    nombre: 'Alabanza',
    tag: 'Adoración',
    descripcion: 'Liderando a la congregación a un encuentro íntimo con Dios a través de la música y la adoración.',
    imagen: 'https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/485804523_969692472011414_560372297205758728_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeEGdItU2H0fqhiAxE06ojlZf7J9-9RBWQl_sn371EFZCeEkWEQXpfhHjk7yHuAR8WCXYzEWvrXzMmnYuSgkJ4TE&_nc_ohc=6iRGmm2n4JgQ7kNvwGjyrds&_nc_oc=AdqdNBiWJO-KZKfQBEw4joQOrGNQ4POmmIyZXxwM9grwC2Uj9EtNtP70uLcgdrRrS0Q&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=bqgr_5ZU7ubkFmkeKupEew&_nc_ss=7b2a8&oh=00_Af12gMvW5A9MuPiVaOyhZgqMVGrvlPX_nuj2Kt3jNQp0ag&oe=69F2F92E'
  },
  {
    nombre: 'Bienvenida',
    tag: 'Servicio',
    descripcion: 'Recibiendo a cada persona con amor y orden para que su experiencia en casa sea la mejor.',
    imagen: 'https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/481079155_958460919801236_3096980926828765719_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeGVKmT_o7nD51q5m1bAiRxi1IMyvzB9MrzUgzK_MH0yvEh0p-ghfUGtGHAWC59Sbd1ty9HXOwUrsfAlyipeOcDN&_nc_ohc=Xjewr3Ft4ToQ7kNvwHQrY4T&_nc_oc=AdqJs68KhSRTC7WecPe4IA182WAbUiXCGaXzKIVxm2ns0zeh-C_plDPIRalrQVNiE_U&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=8-72ZFprE4N44jL4B8d44Q&_nc_ss=7b2a8&oh=00_Af15RsMz0uH7IomYw0oSs2xby6vqz03bD-Ojjy29iQgiOQ&oe=69F30137'
  },
  {
    nombre: 'Intercesión',
    tag: 'Oración',
    descripcion: 'Buscando la dirección de Dios y clamando por las necesidades de la iglesia y nuestra ciudad.',
    imagen: 'https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/485587078_968202705493724_6075101005141180806_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeFVsgFMj_srt-ZRnyK0OJPOtEsfhCr15Ye0Sx-EKvXlhwVRQfddHx7BUdd3DobFxOKWsKT_NXGXr1T2xvH6T2SW&_nc_ohc=wc9tTK0WPvsQ7kNvwEbUclt&_nc_oc=AdrTs5GuBJ95YDTSyLAuKfSYSaNLdLNX9RHOAVA8G-zySgVa6uL6m7qfsfqt2EX0m_8&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=8qo-r9VKnTiLAyRKZ0HyBg&_nc_ss=7b2a8&oh=00_Af2kAXMu0J0FRU8DgUomRYUcHiALWZxZFErAmUbYkfYskw&oe=69F3148D'
  },
  {
    nombre: 'Multimedia',
    tag: 'Tecnología',
    descripcion: 'Llevando el mensaje de salvación a través de las redes sociales, diseño y producción audiovisual.',
    imagen: 'https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/481960624_957607083219953_5364648348078401332_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=b895b5&_nc_eui2=AeENK01Srt4JZVJs9MJv1iXVF8h2ML99xkkXyHYwv33GSfz_G8buTZONQmRSotliiUktQd518t6-aBYMewB2LLLJ&_nc_ohc=vwGgqwH-fUMQ7kNvwEthQGH&_nc_oc=Ado2zAOQ2ycwSpT6uj_MO6KawBhZYA52YpY4fFWs8VfPYJeU0FyGzOdJ0tinLP-co90&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=u4wPa3iTcDQ-9vZnVVVhyA&_nc_ss=7b2a8&oh=00_Af31NhCtCn1V0g6vGaJLmrFmwoIHQ3vJOskCQePAYIDoKw&oe=69F31E10'
  },
  {
    nombre: 'Damas',
    tag: 'Comunidad',
    descripcion: 'Fortaleciendo el corazón de las mujeres para que cumplan su propósito divino.',
    imagen: 'https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/485668893_968205272160134_7918479039892779198_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=13d280&_nc_eui2=AeG-DO3ZWjrZC1kuN7M7Z2nfcvVF7W72nuZy9UXtbvae5oPW2yyUYnZmDue2chi3fiFUgjlSOD1Agt2Ch537vnVo&_nc_ohc=4OW32hZsGJYQ7kNvwGUT7iK&_nc_oc=Adq29qFyG7vO9uX9iaft6PvyiD0aGmn_AcsbV-XiQdUMI1wsfEws4FugHd7iAuSQuMo&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=xPWhLB8EiFNBDzTcn-iNqA&_nc_ss=7b2a8&oh=00_Af3LHuhIbZQAdeZkc48OpYP0NVlquKpNr2k5UumHmQQsBQ&oe=69F30F82'
  },
  {
    nombre: 'Varones',
    tag: 'Liderazgo',
    descripcion: 'Hombres de valor fundamentados en la palabra para ser líderes íntegros.',
    imagen: 'https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/645250437_1236667891980536_1018277673149011061_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=109&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeGxUbJ2qA0Wu-HrVSYsQgXnB_OGnEVVoR8H84acRVWhHyF2yPsttJSglsTZyu7cYN7G0EyiaNYZgzYXBkIU1TWR&_nc_ohc=5xcGVZ9g5dQQ7kNvwFgE_i5&_nc_oc=AdpHGEQvsDuv5Qkrh-Ns8by-HkyqphL-SuK7YBpOsPxbPyYlaRZ6PMz8JvdQZlvcqbQ&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=0z8H1OjsnPUxEYjdAAc8yQ&_nc_ss=7b2a8&oh=00_Af3IisQu0eeGz09dD55reE9_6FCWJLQLnAVL4sCSB5zsiw&oe=69F3213B'
  }
])

const getGridClass = (i) => {
  const patterns = [
    'md:col-span-4 md:row-span-2', // Grande
    'md:col-span-2 md:row-span-1', // Pequeño
    'md:col-span-2 md:row-span-1', // Pequeño
    'md:col-span-3 md:row-span-1', // Mediano
    'md:col-span-3 md:row-span-1', // Mediano
    'md:col-span-2 md:row-span-2', // Alto
    'md:col-span-4 md:row-span-1', // Largo
    'md:col-span-4 md:row-span-1'  // Largo
  ]
  return patterns[i % patterns.length]
}
</script>

<style scoped>
.ministries-page .group {
  opacity: 0;
  animation: slideUp 1.2s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(80px); }
  to { opacity: 1; transform: translateY(0); }
}

.group:nth-child(1) { animation-delay: 0.1s; }
.group:nth-child(2) { animation-delay: 0.2s; }
.group:nth-child(3) { animation-delay: 0.3s; }
.group:nth-child(4) { animation-delay: 0.4s; }
.group:nth-child(5) { animation-delay: 0.5s; }
.group:nth-child(6) { animation-delay: 0.6s; }
.group:nth-child(7) { animation-delay: 0.7s; }
.group:nth-child(8) { animation-delay: 0.8s; }

.animate-fade-in {
  animation: fadeIn 1.5s ease-out forwards;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Efecto de máscara para las imágenes para que no tapen el texto abajo */
img {
  mask-image: linear-gradient(to top, black 40%, transparent 100%);
  -webkit-mask-image: linear-gradient(to top, black 40%, transparent 100%);
}
</style>
