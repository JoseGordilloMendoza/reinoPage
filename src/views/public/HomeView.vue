<template>
  <div class="px-4 py-16 md:py-24 max-w-7xl mx-auto space-y-24 overflow-hidden">
    
    <!-- Hero Section -->
    <section class="relative rounded-[2rem] overflow-hidden min-h-[500px] flex items-center p-8 md:p-16 border border-brand-outline-variant/30 shadow-[0_40px_60px_-15px_rgba(121,89,0,0.06)] bg-brand-surface-lowest animate-[fade-in-up_0.8s_ease-out_forwards]">
      <!-- Background overlay for warmth and subtle motion -->
      <div class="absolute inset-0 z-0 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2000&auto=format&fit=crop" 
             alt="Comunidad Iglesia" 
             class="absolute inset-0 w-full h-full object-cover opacity-[0.12] mix-blend-multiply animate-[zoom-subtle_20s_linear_infinite_alternate]" />
        <div class="absolute inset-0 bg-gradient-to-br from-brand-surface-lowest via-[#fdfcf9]/80 to-[#faebcc]/90"></div>
      </div>
      
      <div class="relative z-10 max-w-2xl flex flex-col items-start w-full">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary-container/20 text-brand-primary font-semibold text-sm mb-6 animate-[fade-in-up_0.8s_ease-out_0.2s_both]">
          <span class="relative flex h-2.5 w-2.5">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-primary"></span>
          </span>
          Servicios Dominicales: 10:00 AM
        </div>

        <h1 class="text-5xl md:text-6xl lg:text-[4rem] font-extrabold tracking-tight text-brand-on-surface mb-6 leading-tight animate-[fade-in-up_0.8s_ease-out_0.3s_both]">
          Bienvenido a casa,<br/>
          <span class="text-brand-primary bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-[#b8860b]">Iglesia Reino</span>
        </h1>
        <p class="text-xl text-brand-on-surface-variant mb-10 max-w-xl leading-relaxed animate-[fade-in-up_0.8s_ease-out_0.4s_both]">
          Un espacio donde encontrarás gracia, propósito y comunidad. Diseñado para que experimentes la fe de manera real y acogedora.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-[fade-in-up_0.8s_ease-out_0.5s_both]">
          <router-link to="/contacto" class="bg-gradient-to-r from-brand-primary to-brand-primary-container text-white py-4 px-10 rounded-[3rem] font-semibold shadow-[0_20px_40px_-5px_rgba(212,160,23,0.3)] hover:shadow-[0_20px_40px_-5px_rgba(212,160,23,0.5)] transition-all ease-in-out duration-300 transform hover:-translate-y-1 text-center flex justify-center items-center gap-2 group">
            Planifica tu Visita
            <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </router-link>
          <router-link to="/predicas" class="bg-brand-surface-lowest text-brand-primary py-4 px-10 rounded-[3rem] font-semibold border border-brand-outline-variant/50 hover:bg-brand-surface-low transition-all ease-in-out duration-300 text-center">
            Explora Prédicas
          </router-link>
        </div>
      </div>

      <!-- Floating decorative element right side -->
      <div class="absolute right-[5%] top-1/2 -translate-y-1/2 w-1/3 hidden lg:block opacity-100 animate-[float_6s_ease-in-out_infinite] z-20 pointer-events-none">
         <img src="https://scontent.faqp7-1.fna.fbcdn.net/v/t39.30808-6/485802327_969693225344672_1016512207372594394_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeH32ekfPt7mDGS32pPDBv-mn4x4pFtqZ9mfjHikW2pn2cCbkYIHMpCuTA12Ug762xCc5ZG_E5o3AdtQOwrokWfP&_nc_ohc=DH_eYak58MkQ7kNvwFGfK6b&_nc_oc=AdpJmQlEypZAZv08TaWqUCmvbbwt4uIFpaRRIZ1qBlMAXz_9ghg552qRYjctDkqmY2s&_nc_zt=23&_nc_ht=scontent.faqp7-1.fna&_nc_gid=79uu-awkCiufhlUBD5z3Aw&_nc_ss=7a3a8&oh=00_Af26WtXMkQA5M4eJKz7ciuMtSiOCWQvOwkbCwzr5C5Xe9Q&oe=69EB60E4" class="rounded-[2.5rem] shadow-[0_45px_80px_-20px_rgba(0,0,0,0.3)] -rotate-3 object-cover h-[450px] w-full border-[8px] border-white" alt="Comunidad Worship" />
      </div>
    </section>

    <!-- Próximos Pasos / Retención -->
    <section class="space-y-12">
      <div class="flex items-center justify-between opacity-0 animate-[fade-in-up_0.8s_ease-out_0.6s_both]">
        <h2 class="text-3xl font-bold text-brand-on-surface tracking-tight">Próximos Pasos</h2>
      </div>
      
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
        
        <!-- Prédicas Recientes (Large Card) -->
        <router-link to="/predicas" class="lg:col-span-7 relative bg-brand-surface-lowest rounded-[2rem] p-8 md:p-12 shadow-[0_20px_40px_-5px_rgba(121,89,0,0.04)] border border-brand-outline-variant/20 hover:shadow-[0_30px_60px_-10px_rgba(121,89,0,0.08)] transition-all duration-300 cursor-pointer group flex flex-col justify-end min-h-[350px] overflow-hidden opacity-0 animate-[fade-in-up_0.8s_ease-out_0.7s_both]">
          <div class="absolute inset-0 z-0">
             <img src="https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=1000&auto=format&fit=crop" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-20" alt="Bible Study" />
             <div class="absolute inset-0 bg-gradient-to-t from-brand-surface-lowest via-brand-surface-lowest/90 to-transparent"></div>
          </div>

          <div class="z-10 relative">
            <div class="h-16 w-16 bg-brand-primary-container/20 rounded-full flex items-center justify-center mb-auto group-hover:scale-110 group-hover:bg-brand-primary-container/30 transition-all duration-300 backdrop-blur-md">
              <svg class="w-8 h-8 text-brand-primary pl-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"></path></svg>
            </div>
            <div class="mt-8">
               <h3 class="text-3xl font-bold text-brand-on-surface mb-3 group-hover:text-brand-primary transition-colors">Prédica Más Reciente</h3>
               <p class="text-brand-on-surface-variant text-lg">Ponte al día con el mensaje de este fin de semana, o explora la serie actual.</p>
            </div>
          </div>
        </router-link>

        <!-- Ministerios (Stacked Cards) -->
        <div class="lg:col-span-5 flex flex-col gap-6 opacity-0 animate-[fade-in-up_0.8s_ease-out_0.9s_both]">
          
          <router-link to="/ministerios" class="flex-1 relative overflow-hidden bg-brand-surface-low rounded-[1.5rem] p-8 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.02)] border border-transparent hover:border-brand-outline-variant/30 hover:shadow-[0_20px_40px_-5px_rgba(121,89,0,0.06)] transition-all duration-300 group flex items-end">
            <div class="absolute inset-0 z-0">
               <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-15" alt="Juventud" />
               <div class="absolute inset-0 bg-gradient-to-r from-brand-surface-lowest via-brand-surface-lowest/90 to-transparent"></div>
            </div>
            <div class="relative z-10 w-full">
              <h4 class="text-2xl font-bold text-brand-on-surface mb-2 group-hover:text-brand-primary transition-colors flex justify-between items-center w-full">
                Juventud
                <svg class="w-6 h-6 opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </h4>
              <p class="text-brand-on-surface-variant text-lg">Conecta con nuestra comunidad todos los sábados, 6:00 PM.</p>
            </div>
          </router-link>

          <router-link to="/ministerios" class="flex-1 relative overflow-hidden bg-brand-surface-low rounded-[1.5rem] p-8 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.02)] border border-transparent hover:border-brand-outline-variant/30 hover:shadow-[0_20px_40px_-5px_rgba(121,89,0,0.06)] transition-all duration-300 group flex items-end">
             <div class="absolute inset-0 z-0">
               <img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=800&auto=format&fit=crop" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-15" alt="Niños" />
               <div class="absolute inset-0 bg-gradient-to-r from-brand-surface-lowest via-brand-surface-lowest/90 to-transparent"></div>
            </div>
            <div class="relative z-10 w-full">
              <h4 class="text-2xl font-bold text-brand-on-surface mb-2 group-hover:text-brand-primary transition-colors flex justify-between items-center w-full">
                Ministerio de Niños
                <svg class="w-6 h-6 opacity-0 translate-x-[-10px] group-hover:opacity-100 group-hover:translate-x-0 transition-all text-brand-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
              </h4>
              <p class="text-brand-on-surface-variant text-lg">Un espacio seguro y divertido para los más pequeños.</p>
            </div>
          </router-link>

        </div>

      </div>
    </section>

    <!-- Sección ¿Dónde Estamos? Preview -->
    <section class="relative overflow-hidden rounded-[2rem] bg-brand-surface-lowest border border-brand-outline-variant/20 shadow-[0_20px_40px_-10px_rgba(121,89,0,0.06)] opacity-0 animate-[fade-in-up_0.8s_ease-out_1s_both]">
      <div class="grid grid-cols-1 lg:grid-cols-2">

        <!-- Info -->
        <div class="p-10 md:p-14 flex flex-col justify-center space-y-8">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary-container/15 text-brand-primary font-semibold text-sm w-fit">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/></svg>
            Arequipa, Perú
          </div>

          <div>
            <h2 class="text-4xl font-extrabold text-brand-on-surface tracking-tight mb-3">¿Dónde Estamos?</h2>
            <p class="text-brand-on-surface-variant text-lg leading-relaxed">
              Urb. Ciudad Municipal Mz. J Lt 13,<br/>
              <strong class="text-brand-on-surface">Cerro Colorado, Arequipa</strong>
            </p>
          </div>

          <!-- Mini Horarios -->
          <div class="space-y-3">
            <div class="flex items-center justify-between bg-brand-surface-low rounded-[1rem] px-5 py-3">
              <div class="flex items-center gap-3">
                <span class="w-2 h-2 rounded-full bg-brand-primary"></span>
                <span class="font-semibold text-brand-on-surface text-sm">Servicio Dominical</span>
              </div>
              <span class="text-brand-primary font-bold text-sm">Dom · 10:00 AM</span>
            </div>
            <div class="flex items-center justify-between bg-brand-surface-low rounded-[1rem] px-5 py-3">
              <div class="flex items-center gap-3">
                <span class="w-2 h-2 rounded-full bg-[#5a6b31]"></span>
                <span class="font-semibold text-brand-on-surface text-sm">Juventud</span>
              </div>
              <span class="text-[#5a6b31] font-bold text-sm">Sáb · 6:00 PM</span>
            </div>
            <div class="flex items-center justify-between bg-brand-surface-low rounded-[1rem] px-5 py-3">
              <div class="flex items-center gap-3">
                <span class="w-2 h-2 rounded-full bg-[#8b5a2b]"></span>
                <span class="font-semibold text-brand-on-surface text-sm">Célula Familiar</span>
              </div>
              <span class="text-[#8b5a2b] font-bold text-sm">Mié · 7:00 PM</span>
            </div>
          </div>

          <router-link to="/contacto" class="inline-flex items-center gap-2 bg-gradient-to-r from-brand-primary to-brand-primary-container text-white py-4 px-8 rounded-full font-bold shadow-[0_10px_25px_-5px_rgba(212,160,23,0.35)] hover:shadow-[0_15px_30px_-5px_rgba(212,160,23,0.5)] transition-all duration-300 hover:-translate-y-0.5 w-fit group">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"/></svg>
            Ver Mapa y Planificar Visita
            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </router-link>
        </div>

        <!-- Mapa Preview -->
        <div class="h-64 lg:h-auto min-h-[300px] relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3827.5!2d-71.5698!3d-16.3666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91424a5063f8e14b%3A0x1234567890!2sCerro+Colorado%2C+Arequipa!5e0!3m2!1ses!2spe!4v1234567890"
            width="100%"
            height="100%"
            style="border:0; position:absolute; inset:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            title="Ubicación Iglesia Reino - Cerro Colorado, Arequipa"
          ></iframe>
          <!-- Overlay para prevenir interaccion no deseada en el home (click lleva a contacto) -->
          <router-link to="/contacto" class="absolute inset-0 z-10 flex items-end justify-center pb-6">
            <span class="bg-brand-surface-lowest/90 backdrop-blur-sm text-brand-primary font-bold text-sm px-5 py-2.5 rounded-full shadow-lg border border-brand-outline-variant/20 hover:bg-brand-primary hover:text-white transition-colors">
              📍 Ver mapa completo
            </span>
          </router-link>
        </div>

      </div>
    </section>

  </div>
</template>
