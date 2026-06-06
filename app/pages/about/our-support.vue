<template>
  <div class="bg-slate-50 min-h-screen pt-20 overflow-hidden relative">
    <!-- Ambient Background Blobs -->
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
    <div class="absolute top-1/4 -right-40 w-96 h-96 bg-orange-500/5 rounded-full filter blur-[100px] pointer-events-none"></div>

    <!-- 1. PREMIUM DARK HERO SECTION -->
    <section class="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden rounded-b-[40px] md:rounded-b-[80px] shadow-2xl">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-orange-500/10 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div class="container-custom relative z-10 text-center max-w-4xl mx-auto">
        <span class="px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold tracking-widest uppercase inline-block mb-6 shadow-sm">
          24/7 Continuous Care
        </span>
        <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black mb-6 tracking-tight leading-tight">
          Reliable Technical <span class="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-amber-400">Support Squad</span>
        </h1>
        <p class="text-base sm:text-lg text-slate-300 mb-8 font-light max-w-2xl mx-auto leading-relaxed">
          Our dedicated engineering team is online 24 hours a day, 7 days a week to ensure your cashier checkout counters never stop running.
        </p>

        <!-- Huge Floating Neon Hotline Badge -->
        <div class="inline-flex flex-col sm:flex-row items-center gap-4 p-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl shadow-xl max-w-lg mx-auto">
          <div class="h-12 w-12 bg-orange-500 rounded-2xl flex items-center justify-center animate-pulse flex-shrink-0">
            <PhoneCall class="h-6 w-6 text-white" />
          </div>
          <div class="text-left">
            <span class="text-[9px] font-mono font-bold tracking-widest text-orange-400 uppercase block">24 Hours Emergency Support</span>
            <a href="tel:0702967270" class="text-2xl sm:text-3xl font-black text-white hover:text-orange-400 transition-colors tracking-wide font-mono block mt-0.5">070 296 7270</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. SUPPORT CHANNELS SECTION -->
    <section class="py-20 px-4 sm:px-6 lg:px-8">
      <div class="container-custom max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <span class="text-xs font-mono font-bold tracking-widest text-orange-600 uppercase block mb-2">Our Channels</span>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">Rapid Resolution Channels</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white border border-slate-200/80 rounded-3xl p-8 hover:border-orange-500/20 hover:shadow-lg transition-all duration-300 text-center group">
            <div class="h-12 w-12 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
              <PhoneCall class="h-6 w-6 text-orange-600" />
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">Emergency Call Hotline</h3>
            <p class="text-slate-500 text-xs font-light leading-relaxed mb-4">
              Get an instant response from an on-duty local engineer. We handle hardware setups, database queries, and bill configuration.
            </p>
            <a href="tel:0702967270" class="inline-block text-xs font-bold text-orange-600 hover:text-orange-700 tracking-wider uppercase font-mono bg-orange-500/5 px-4 py-2 rounded-xl">070 296 7270</a>
          </div>

          <div class="bg-white border border-slate-200/80 rounded-3xl p-8 hover:border-orange-500/20 hover:shadow-lg transition-all duration-300 text-center group">
            <div class="h-12 w-12 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
              <Laptop class="h-6 w-6 text-orange-600" />
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">AnyDesk Remote Sync</h3>
            <p class="text-slate-500 text-xs font-light leading-relaxed mb-4">
              Instant remote desktops configuration. Download AnyDesk or TeamViewer, share your login details, and let us handle diagnostics.
            </p>
            <a href="https://anydesk.com" target="_blank" class="inline-block text-xs font-bold text-orange-600 hover:text-orange-700 tracking-wider uppercase bg-orange-500/5 px-4 py-2 rounded-xl">Instant Connect</a>
          </div>

          <div class="bg-white border border-slate-200/80 rounded-3xl p-8 hover:border-orange-500/20 hover:shadow-lg transition-all duration-300 text-center group">
            <div class="h-12 w-12 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
              <MapPin class="h-6 w-6 text-orange-600" />
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">On-Site Deployments</h3>
            <p class="text-slate-500 text-xs font-light leading-relaxed mb-4">
              For system installations, structural network cabling audits, and hardware scaling setups, our engineers are deployed directly.
            </p>
            <NuxtLink to="/contact" class="inline-block text-xs font-bold text-orange-600 hover:text-orange-700 tracking-wider uppercase bg-orange-500/5 px-4 py-2 rounded-xl">Request Visit</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. ACCORDION FAQ SECTION -->
    <section class="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950 text-white rounded-[40px] md:rounded-[60px] shadow-2xl relative overflow-hidden">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>
      <div class="absolute bottom-1/2 right-1/4 w-80 h-80 bg-orange-500/10 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div class="container-custom max-w-4xl mx-auto relative z-10">
        <div class="text-center mb-12">
          <span class="text-xs font-mono font-bold tracking-widest text-orange-400 uppercase block mb-2">Help Center</span>
          <h2 class="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">Frequently Asked Questions</h2>
        </div>

        <div class="space-y-4">
          <div 
            v-for="(faq, idx) in faqs" 
            :key="idx" 
            class="bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-2xl p-5 cursor-pointer transition-all duration-300"
            @click="toggleFaq(idx)"
          >
            <div class="flex items-center justify-between">
              <h4 class="text-sm sm:text-base font-bold text-white tracking-tight">{{ faq.q }}</h4>
              <span class="text-orange-400 font-bold ml-4">
                {{ activeFaq === idx ? '−' : '+' }}
              </span>
            </div>
            <div 
              class="overflow-hidden transition-all duration-300 ease-in-out text-xs sm:text-sm text-slate-400 font-light mt-3 leading-relaxed"
              :class="activeFaq === idx ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'"
            >
              {{ faq.a }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. SERVICE LEVEL AGREEMENT (SLA) METRICS -->
    <section class="py-20 px-4 sm:px-6 lg:px-8">
      <div class="container-custom max-w-6xl mx-auto">
        <div class="bg-white border border-slate-200/80 rounded-3xl p-8 md:p-12 shadow-sm hover:border-orange-500/10 transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-8">
          <div class="space-y-3 max-w-md text-left">
            <span class="text-xs font-mono font-bold tracking-widest text-orange-600 uppercase block">Our Guarantee</span>
            <h3 class="text-xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">Support Service Level Agreement</h3>
            <p class="text-slate-500 text-xs sm:text-sm font-light leading-relaxed">
              We pledge to provide rapid solutions, keeping average remote dial-ins under 15 minutes to guarantee absolute continuity.
            </p>
          </div>

          <div class="grid grid-cols-3 gap-6 text-center w-full md:w-auto md:max-w-md">
            <div>
              <span class="block text-2xl sm:text-4xl font-black text-slate-950 mb-1 font-mono text-orange-500">15m</span>
              <span class="text-[9px] font-mono font-bold tracking-wider text-slate-400 uppercase">Avg Response</span>
            </div>
            <div class="border-x border-slate-200 px-4">
              <span class="block text-2xl sm:text-4xl font-black text-slate-950 mb-1 font-mono text-orange-500">2h</span>
              <span class="text-[9px] font-mono font-bold tracking-wider text-slate-400 uppercase">Max Site Visit</span>
            </div>
            <div>
              <span class="block text-2xl sm:text-4xl font-black text-slate-950 mb-1 font-mono text-orange-500">99.9%</span>
              <span class="text-[9px] font-mono font-bold tracking-wider text-slate-400 uppercase">Resolved</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { PhoneCall, Laptop, MapPin } from 'lucide-vue-next'

// SEO for Our Support page
useHead({
  title: 'Our Support - POS Masters | 24/7 Technical Support Sri Lanka',
  meta: [
    { 
      name: 'description', 
      content: 'Get comprehensive support for POS Masters software. 24/7 technical support, remote assistance, phone setups. Call 070 296 7270 for immediate help.' 
    },
    { 
      name: 'keywords', 
      content: 'POS software support Sri Lanka, technical support POS system, POS Masters customer service, 0702967270, 24/7 support' 
    }
  ]
})

const activeFaq = ref(null)

const toggleFaq = (idx) => {
  activeFaq.value = activeFaq.value === idx ? null : idx
}

const faqs = [
  {
    q: 'How fast does emergency support respond to hotlines?',
    a: 'Our average phone pickup time is under 30 seconds, and remote AnyDesk connectivity happens within 15 minutes of logging an issue.'
  },
  {
    q: 'Do you charge for remote setup or troubleshooting?',
    a: 'No! All basic remote troubleshooting, backup restores, and printer software audits are completely free under your monthly/annual active system packages.'
  },
  {
    q: 'Does the system work offline if our internet connection drops?',
    a: 'Yes, absolutely. POS Masters systems run on a local offline-first local database. Cashiers can continue checking out bills, and the system automatically syncs with the secure cloud database when internet restores.'
  },
  {
    q: 'Can we schedule on-site visits for hardware upgrades?',
    a: 'Yes. If you wish to scale your billing counters or deploy network wiring audits, simply request a site visit through the contact form or call 070 296 7270.'
  }
]
</script>