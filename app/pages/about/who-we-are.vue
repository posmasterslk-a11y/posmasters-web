<template>
  <div class="bg-slate-50 min-h-screen pt-20 overflow-hidden relative">
    <!-- Abstract Background High-tech Orbs -->
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
    <div class="absolute top-1/4 -left-40 w-96 h-96 bg-orange-500/5 rounded-full filter blur-[100px] pointer-events-none"></div>
    <div class="absolute bottom-1/4 -right-40 w-96 h-96 bg-orange-600/5 rounded-full filter blur-[100px] pointer-events-none"></div>

    <!-- 1. HIGH-TECH HERO SECTION -->
    <section class="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden rounded-b-[40px] md:rounded-b-[80px] shadow-2xl">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-orange-500/10 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div class="container-custom relative z-10 text-center max-w-4xl mx-auto">
        <span class="px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold tracking-widest uppercase inline-block mb-6 shadow-sm">
          Innovating POS Solutions
        </span>
        <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black mb-6 tracking-tight leading-tight">
          Empowering Sri Lankan <span class="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-amber-400">Retail & Enterprises</span>
        </h1>
        <p class="text-base sm:text-lg text-slate-300 mb-8 font-light max-w-2xl mx-auto leading-relaxed">
          At POS Masters, we build advanced, cloud-based POS and ERP software systems designed to run lag-free, automate stock controls, and maximize lifetime business growth.
        </p>
        
        <div class="flex justify-center items-center space-x-6 text-xs sm:text-sm font-mono text-slate-400">
          <div class="flex items-center">
            <Award class="h-4 w-4 text-orange-500 mr-2" />
            <span>#1 Cloud System</span>
          </div>
          <div class="flex items-center border-l border-white/10 pl-6">
            <Users class="h-4 w-4 text-orange-500 mr-2" />
            <span>1,300+ Active Sites</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. OUR COMPANY STORY SECTION -->
    <section class="py-20 px-4 sm:px-6 lg:px-8">
      <div class="container-custom max-w-7xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div class="lg:col-span-6 space-y-6">
            <span class="text-xs font-mono font-bold tracking-widest text-orange-600 uppercase block">Our Heritage</span>
            <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">
              A Journey of Engineering Excellence & Customer Trust
            </h2>
            <div class="w-12 h-1 bg-orange-500 rounded-full"></div>
            <p class="text-slate-600 text-sm sm:text-base font-light leading-relaxed">
              Founded in Anuradhapura with a bold vision to digitize standard merchants, POS Masters has grown into a leading force in the Sri Lankan business software ecosystem. We don't just write code; we deliver custom operational frameworks tailored to retail, restaurant, mobile shop, wine store, and enterprise sectors.
            </p>
            <p class="text-slate-600 text-sm sm:text-base font-light leading-relaxed">
              Our engineering values are based on three pillars: zero latency, simplified usability, and bulletproof database security. By hosting databases on top-tier cloud clouds, we ensure your sales reps are always online, processing invoices at maximum speeds.
            </p>
          </div>

          <!-- High-tech stats count container -->
          <div class="lg:col-span-6 grid grid-cols-2 gap-4">
            <div class="p-6 bg-white border border-slate-200/80 rounded-3xl shadow-sm hover:border-orange-500/20 transition-all duration-300 text-center">
              <span class="block text-4xl sm:text-5xl font-black text-slate-950 mb-1">1,300+</span>
              <span class="text-[10px] font-mono font-bold tracking-wider text-orange-500 uppercase">Active Installations</span>
            </div>
            <div class="p-6 bg-white border border-slate-200/80 rounded-3xl shadow-sm hover:border-orange-500/20 transition-all duration-300 text-center">
              <span class="block text-4xl sm:text-5xl font-black text-slate-950 mb-1">24/7</span>
              <span class="text-[10px] font-mono font-bold tracking-wider text-orange-500 uppercase">Emergency Support</span>
            </div>
            <div class="p-6 bg-white border border-slate-200/80 rounded-3xl shadow-sm hover:border-orange-500/20 transition-all duration-300 text-center col-span-2">
              <span class="block text-4xl sm:text-5xl font-black text-slate-950 mb-1">100%</span>
              <span class="text-[10px] font-mono font-bold tracking-wider text-orange-500 uppercase">Local Sri Lankan Engineering</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. MISSION & VISION SECTION -->
    <section class="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950 text-white rounded-[40px] md:rounded-[60px] shadow-2xl relative overflow-hidden">
      <!-- Glow particles -->
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>
      <div class="absolute top-1/2 left-1/4 w-80 h-80 bg-orange-500/10 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div class="container-custom max-w-6xl mx-auto relative z-10">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Vision Card -->
          <div class="p-8 bg-white/[0.02] border border-white/5 rounded-3xl hover:border-orange-500/30 transition-all duration-300 group">
            <div class="h-12 w-12 bg-orange-500/10 border border-orange-500/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Eye class="h-6 w-6 text-orange-400" />
            </div>
            <h3 class="text-xl font-bold mb-3 tracking-tight group-hover:text-orange-400 transition-colors">Our Vision</h3>
            <p class="text-slate-400 text-sm leading-relaxed font-light">
              To remain the most trusted cloud-ERP and POS ecosystem partner across South Asia, empowering small, medium, and large corporations with automated technology frameworks that simplify daily administration and fuel continuous economic scaling.
            </p>
          </div>

          <!-- Mission Card -->
          <div class="p-8 bg-white/[0.02] border border-white/5 rounded-3xl hover:border-orange-500/30 transition-all duration-300 group">
            <div class="h-12 w-12 bg-orange-500/10 border border-orange-500/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Target class="h-6 w-6 text-orange-400" />
            </div>
            <h3 class="text-xl font-bold mb-3 tracking-tight group-hover:text-orange-400 transition-colors">Our Mission</h3>
            <p class="text-slate-400 text-sm leading-relaxed font-light">
              To construct rock-solid, incredibly easy-to-use localized POS systems. We commit to supporting our valuable clients 24 hours a day, providing continuous software optimizations, stable database clouds, and free support to ensure operations never halt.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. KEY WHY CHOOSE US CARDS -->
    <section class="py-20 px-4 sm:px-6 lg:px-8">
      <div class="container-custom max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <span class="text-xs font-mono font-bold tracking-widest text-orange-600 uppercase block mb-2">Pillars of Excellence</span>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">Why Hundreds Trust POS Masters</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white border border-slate-200/80 rounded-3xl p-8 hover:border-orange-500/20 hover:shadow-lg transition-all duration-300 text-center group">
            <div class="h-12 w-12 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
              <Shield class="h-6 w-6 text-orange-600" />
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">24/7 Urgent Hotline Support</h3>
            <p class="text-slate-500 text-xs font-light leading-relaxed">
              POS Master maintains an active customer support squad 24/7. Whether it is an issue with receipt printing at midnight or a general query, we are always ready to help you remotely.
            </p>
          </div>

          <div class="bg-white border border-slate-200/80 rounded-3xl p-8 hover:border-orange-500/20 hover:shadow-lg transition-all duration-300 text-center group">
            <div class="h-12 w-12 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
              <Cloud class="h-6 w-6 text-orange-600" />
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">99.9% Cloud Server Sync</h3>
            <p class="text-slate-500 text-xs font-light leading-relaxed">
              We leverage cloud servers to store all store sales records securely. Rest easy knowing that daily stock adjustments, van rep invoices, and cashier logs are synchronized instantaneously.
            </p>
          </div>

          <div class="bg-white border border-slate-200/80 rounded-3xl p-8 hover:border-orange-500/20 hover:shadow-lg transition-all duration-300 text-center group">
            <div class="h-12 w-12 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
              <Smartphone class="h-6 w-6 text-orange-600" />
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">Mobile-First Accessibility</h3>
            <p class="text-slate-500 text-xs font-light leading-relaxed">
              Check real-time stock balances, cash drawers, sales records, and worker schedules from anywhere in the world on your smartphone. We prioritize full mobile control panels.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { Award, Users, Eye, Target, Shield, Cloud, Smartphone } from 'lucide-vue-next'

// SEO for Who We Are page
useHead({
  title: 'Who We Are - POS Masters | Leading POS Software Company in Sri Lanka',
  meta: [
    { 
      name: 'description', 
      content: 'Learn about POS Masters, Sri Lanka\'s leading POS software company. Our mission is to empower businesses with innovative cloud-based POS solutions. Trusted by thousands of businesses since our inception.' 
    },
    { 
      name: 'keywords', 
      content: 'POS Masters about, POS software company Sri Lanka, cloud POS software developers, retail software company Sri Lanka, ERP software development Sri Lanka, business software solutions' 
    }
  ]
})
</script>