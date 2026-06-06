<template>
  <div class="bg-slate-50 min-h-screen pt-20 overflow-hidden relative">
    <!-- Ambient Background Blobs -->
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
    <div class="absolute top-1/3 -left-40 w-96 h-96 bg-orange-500/5 rounded-full filter blur-[100px] pointer-events-none"></div>
    <div class="absolute bottom-1/3 -right-40 w-96 h-96 bg-orange-600/5 rounded-full filter blur-[100px] pointer-events-none"></div>

    <!-- 1. HIGH-TECH HERO SECTION -->
    <section class="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white overflow-hidden rounded-b-[40px] md:rounded-b-[80px] shadow-2xl">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-orange-500/10 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div class="container-custom relative z-10 text-center max-w-4xl mx-auto">
        <span class="px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold tracking-widest uppercase inline-block mb-6 shadow-sm">
          Sectors We Power
        </span>
        <h1 class="text-3xl sm:text-5xl lg:text-6xl font-black mb-6 tracking-tight leading-tight">
          Software Tailored to <span class="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-amber-400">Your Industry</span>
        </h1>
        <p class="text-base sm:text-lg text-slate-300 mb-8 font-light max-w-2xl mx-auto leading-relaxed">
          From fast-paced supermarkets to multi-branch distribution ERPs, we build specialized modules designed to optimize your workflow.
        </p>

        <div class="flex justify-center items-center space-x-6 text-xs sm:text-sm font-mono text-slate-400">
          <div class="flex items-center">
            <Layers class="h-4 w-4 text-orange-500 mr-2" />
            <span>Multi-System Framework</span>
          </div>
          <div class="flex items-center border-l border-white/10 pl-6">
            <Award class="h-4 w-4 text-orange-500 mr-2" />
            <span>Sri Lankan Standard Certified</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. INDUSTRIES WE SERVE GRID -->
    <section class="py-20 px-4 sm:px-6 lg:px-8">
      <div class="container-custom max-w-7xl mx-auto">
        <div class="text-center mb-16">
          <span class="text-xs font-mono font-bold tracking-widest text-orange-600 uppercase block mb-2">Our Solutions</span>
          <h2 class="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">Specialized Industry Verticals</h2>
        </div>

        <!-- 8 Core Industries Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div 
            v-for="(ind, index) in industryList" 
            :key="ind.name"
            class="bg-white border border-slate-200/80 rounded-3xl p-6 hover:border-orange-500/20 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <div class="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-md shadow-orange-500/20">
                <component :is="ind.icon" class="h-6 w-6 text-white" />
              </div>
              <h3 class="text-lg font-bold text-slate-900 mb-2 group-hover:text-orange-500 transition-colors tracking-tight">{{ ind.name }}</h3>
              <p class="text-slate-500 text-xs mb-5 leading-normal font-light">{{ ind.description }}</p>
            </div>

            <!-- Features Bullet Points inside Card -->
            <ul class="space-y-2 pt-4 border-t border-slate-100 mb-5">
              <li v-for="feat in ind.feats" :key="feat" class="flex items-center text-[10px] text-slate-600 font-medium">
                <span class="mr-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                  <Check class="h-2 w-2 stroke-[4]" />
                </span>
                <span>{{ feat }}</span>
              </li>
            </ul>

            <NuxtLink 
              :to="ind.link" 
              class="inline-flex items-center text-xs font-bold text-orange-600 hover:text-orange-700 tracking-wider uppercase font-mono mt-auto"
            >
              Learn More →
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. PREMIUM INTEGRATED PLATFORM BENEFITS -->
    <section class="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950 text-white rounded-[40px] md:rounded-[60px] shadow-2xl relative overflow-hidden">
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>
      <div class="absolute top-1/2 right-1/4 w-80 h-80 bg-orange-500/10 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div class="container-custom max-w-6xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <div class="space-y-4 max-w-lg text-left">
          <span class="text-xs font-mono font-bold tracking-widest text-orange-400 uppercase block">Enterprise Capabilities</span>
          <h3 class="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">Built for Absolute Operational Speed</h3>
          <p class="text-slate-400 text-sm font-light leading-relaxed">
            Every software package in our suite is developed to guarantee smooth operation under peak load hours.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-6 w-full md:w-auto md:max-w-md">
          <div class="p-5 bg-white/[0.02] border border-white/5 rounded-2xl">
            <span class="block text-2xl font-black text-orange-400 mb-1">0ms</span>
            <span class="text-[9px] font-mono font-bold tracking-wider text-slate-400 uppercase">Billing Lag Time</span>
          </div>
          <div class="p-5 bg-white/[0.02] border border-white/5 rounded-2xl">
            <span class="block text-2xl font-black text-orange-400 mb-1">99%</span>
            <span class="text-[9px] font-mono font-bold tracking-wider text-slate-400 uppercase">User Adoption Rate</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { 
  Store, UtensilsCrossed, Smartphone, Wine, Gem, Truck, HeartPulse, Scissors, Check, Layers, Award 
} from 'lucide-vue-next'

// SEO for Industries page
useHead({
  title: 'Industries We Serve - POS Masters | POS Software for All Business Types',
  meta: [
    { 
      name: 'description', 
      content: 'POS Masters serves diverse industries in Sri Lanka: retail stores, restaurants, supermarkets, mobile shops, hardware stores, distribution agencies. Specialized POS solutions for every business type.' 
    },
    { 
      name: 'keywords', 
      content: 'POS software industries Sri Lanka, retail POS system, restaurant POS, supermarket software, mobile shop POS, hardware store software, distribution POS, industry specific software' 
    }
  ]
})

const industryList = [
  {
    name: 'Supermarkets & Retail',
    icon: Store,
    description: 'Fast-paced billing, barcode scale sync, and comprehensive stocks audits.',
    feats: ['Express checkout UI', 'Supplier credit reports', 'Stock re-order triggers'],
    link: '/products/retail-pos'
  },
  {
    name: 'Restaurants & Cafe',
    icon: UtensilsCrossed,
    description: 'Direct KOT/BOT queue systems, table builders, and recipes raw material costings.',
    feats: ['Table Billing logs', 'Instant KOT queue', 'Waiter mobile app support'],
    link: '/products/cloud-chef'
  },
  {
    name: 'Mobile Shops & Repair',
    icon: Smartphone,
    description: 'Automated IMEI logs, repair job progress, and spare parts billing.',
    feats: ['IMEI-based sales tracker', 'Repair sheet logs', 'Automated progress SMS'],
    link: '/products/cloud-cell'
  },
  {
    name: 'Wine & Liquor Stores',
    icon: Wine,
    description: 'FL20 Excise Department compliance reporting, fast checkout codes, and empty bottles returns.',
    feats: ['FL20 report ready', 'Fast checkout codes', 'Bottles returns log'],
    link: '/products/wine-master'
  },
  {
    name: 'Pawn Shops & Gold Loans',
    icon: Gem,
    description: 'Security gold loan weight evaluation, dynamic interest calendar calculators, and auction alerts.',
    feats: ['Gold evaluation log', 'Interest rate calculator', 'Auction date alerts'],
    link: '/products/pawning-master'
  },
  {
    name: 'Distributors & Van Sales',
    icon: Truck,
    description: 'Sales representative route scheduling, rep load stock checks, and invoice synchronization.',
    feats: ['Sales reps tracking', 'Inter-branch logs', 'Real-time billing sync'],
    link: '/products/dmis'
  },
  {
    name: 'Pharmacies & Healthcare',
    icon: HeartPulse,
    description: 'Batch-wise inventory expiry date monitoring, medicine brand searches, and generic names listings.',
    feats: ['Batch expiry tracking', 'Generic drug finder', 'Fast medicine database'],
    link: '/products/retail-pos'
  },
  {
    name: 'Salons & Spa Centers',
    icon: Scissors,
    description: 'Employee commissions allocation, service package schedulers, and appointments booking lists.',
    feats: ['Staff commission tracker', 'Service packages log', 'Customer appointment logs'],
    link: '/products/retail-pos'
  }
]
</script>