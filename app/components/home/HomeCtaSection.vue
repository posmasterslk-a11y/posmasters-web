<template>
  <section class="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 text-white overflow-hidden shadow-inner">
    <!-- Grid Overlay for tech look -->
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
    <!-- Glowing white highlights -->
    <div class="absolute -top-40 left-1/4 w-[600px] h-[300px] bg-white/10 rounded-full filter blur-[100px] pointer-events-none"></div>

    <div class="container-custom relative z-10">
      <div class="text-center text-white scroll-animate">
        <span class="px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold tracking-widest uppercase inline-block mb-4 shadow-sm">
          Upgrade Today
        </span>
        <h2 class="text-3xl md:text-5xl font-black mb-6 tracking-tight text-white drop-shadow-sm">
          Ready to Transform Your Business?
        </h2>
        <p class="text-lg md:text-xl mb-10 max-w-3xl mx-auto text-white/90 font-light leading-relaxed">
          Join over 1,300+ successful businesses across Sri Lanka who trust POS Masters for reliable checkout speeds, detailed stock management, and lifetime technical support.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <NuxtLink 
            to="/contact" 
            class="bg-slate-950 hover:bg-slate-900 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform active:scale-95 shadow-xl shadow-black/25 text-sm tracking-wider uppercase"
          >
            Get Started Free
          </NuxtLink>
          <NuxtLink 
            to="/about/industries" 
            class="border border-white/30 hover:border-white/60 bg-white/10 hover:bg-white/20 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform active:scale-95 text-sm tracking-wider uppercase backdrop-blur-sm"
          >
            View Industries
          </NuxtLink>
        </div>

        <!-- Glassmorphic Hotline & Contact Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto pt-8 border-t border-white/20 text-sm font-mono text-white">
          <div class="flex items-center justify-center p-3.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl hover:bg-white/15 hover:border-white/30 transition-all duration-300 group">
            <Phone class="h-4 w-4 mr-3 text-white group-hover:scale-110 transition-transform" />
            <a href="tel:0702967270" class="hover:underline transition-all">070 296 7270</a>
          </div>
          <div class="flex items-center justify-center p-3.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl hover:bg-white/15 hover:border-white/30 transition-all duration-300 group">
            <Phone class="h-4 w-4 mr-3 text-white group-hover:scale-110 transition-transform" />
            <a href="tel:0710639781" class="hover:underline transition-all">071 0639 781</a>
          </div>
          <div class="flex items-center justify-center p-3.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl hover:bg-white/15 hover:border-white/30 transition-all duration-300 group">
            <Mail class="h-4 w-4 mr-3 text-white group-hover:scale-110 transition-transform" />
            <a href="mailto:info@posmasters.lk" class="hover:underline transition-all">info@posmasters.lk</a>
          </div>
          <div class="flex items-center justify-center p-3.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl hover:bg-white/15 hover:border-white/30 transition-all duration-300 group">
            <MapPin class="h-4 w-4 mr-3 text-white group-hover:scale-110 transition-transform" />
            <span class="transition-all">Anuradhapura, Sri Lanka</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Phone, Mail, MapPin } from 'lucide-vue-next'
</script>