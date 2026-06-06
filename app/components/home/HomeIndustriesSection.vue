<template>
  <section class="relative py-24 px-4 sm:px-6 lg:px-8 bg-slate-950 text-white overflow-hidden">
    <!-- Ambient glowing backgrounds & Tech grids -->
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
    <div class="absolute top-1/3 right-1/4 w-96 h-96 bg-orange-600/5 rounded-full filter blur-[120px] pointer-events-none animate-pulse"></div>
    <div class="absolute bottom-1/3 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full filter blur-[120px] pointer-events-none"></div>

    <div class="container-custom relative z-10">
      <!-- Title & Headline -->
      <div class="text-center mb-20 scroll-animate">
        <span class="px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-500 text-sm font-semibold tracking-wider uppercase inline-block mb-4">
          Unrivaled Flexibility
        </span>
        <h2 class="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight leading-tight">
          Industries We <span class="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-amber-400">Power & Support</span>
        </h2>
        <p class="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
          Our specialized cloud POS software modules are tailored to perfectly match the daily workflows of all major business sectors in Sri Lanka.
        </p>
      </div>

      <!-- Interactive Animated Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div 
          v-for="(industry, index) in industries" 
          :key="industry.name"
          class="group relative bg-slate-900/40 backdrop-blur-md rounded-2xl border border-slate-900 p-6 transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/40 hover:bg-slate-900/80 hover:shadow-[0_15px_40px_rgba(249,115,22,0.08)] cursor-pointer overflow-hidden scroll-animate"
          :style="{ animationDelay: `${index * 0.05}s` }"
        >
          <!-- Subtle top neon hover bar -->
          <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-500 to-amber-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>

          <!-- Card Header (Icon and Index Number) -->
          <div class="flex items-center justify-between mb-5">
            <div class="w-12 h-12 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:bg-orange-500 group-hover:scale-110 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.4)]">
              <component :is="industry.icon" class="h-6 w-6 text-orange-500 transition-all duration-500 group-hover:text-white group-hover:rotate-6" />
            </div>
            <span class="text-xs font-mono text-gray-600 group-hover:text-orange-500/60 transition-colors duration-300">
              // 0{{ index + 1 }}
            </span>
          </div>

          <!-- Card Content -->
          <h3 class="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-orange-400 transition-colors duration-300">
            {{ industry.name }}
          </h3>
          <p class="text-gray-400 text-xs leading-relaxed font-light transition-colors duration-300 group-hover:text-slate-300">
            {{ industry.description }}
          </p>

          <!-- Ambient light glow on hover inside the card -->
          <div class="absolute -bottom-8 -right-8 w-24 h-24 bg-orange-500/5 rounded-full filter blur-[30px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { 
  Store, Shirt, ShoppingCart, Wrench, Monitor, Smartphone, Wine, Truck,
  UtensilsCrossed, Car, Waves, Gem
} from 'lucide-vue-next'

const industries = [
  {
    name: 'Spare Parts Shops',
    icon: Wrench,
    description: 'Complete inventory management for automotive and machinery spare parts'
  },
  {
    name: 'Clothing Stores',
    icon: Shirt,
    description: 'Size, color, and style management with seasonal inventory tracking'
  },
  {
    name: 'Supermarkets',
    icon: ShoppingCart,
    description: 'Multi-category inventory with barcode scanning and bulk operations'
  },
  {
    name: 'Hardware Stores',
    icon: Store,
    description: 'Heavy-duty inventory management with supplier and vendor tracking'
  },
  {
    name: 'Computer Shops',
    icon: Monitor,
    description: 'Tech product management with warranty tracking and service records'
  },
  {
    name: 'Mobile Phone Shops',
    icon: Smartphone,
    description: 'IMEI-based tracking with repair management and accessories'
  },
  {
    name: 'Wine Stores',
    icon: Wine,
    description: 'Age tracking, empty bottle deposits, and excise layout reports'
  },
  {
    name: 'Distribution Agencies',
    icon: Truck,
    description: 'Route management, delivery tracking, and bulk order processing'
  },
  {
    name: 'Restaurants',
    icon: UtensilsCrossed,
    description: 'Table management, KOT/BOT, and kitchen order processing'
  },
  {
    name: 'Auto Garages',
    icon: Car,
    description: 'Service job cards with technician commissions and history'
  },
  {
    name: 'Laundry Services',
    icon: Waves,
    description: 'Process tracking from garment tagging to delivery notifications'
  },
  {
    name: 'Pawning Centers',
    icon: Gem,
    description: 'Jewelry gold valuation, loan management, and interest calculations'
  }
]
</script>