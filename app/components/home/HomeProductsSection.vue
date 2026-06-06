<template>
  <section class="section-padding bg-slate-50 relative overflow-hidden py-24">
    <!-- Decorative background elements -->
    <div class="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>
    <div class="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

    <div class="container-custom relative z-10 max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="text-center mb-16 scroll-animate">
        <span class="px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 text-sm font-semibold tracking-wider uppercase inline-block mb-4">
          Software Suite
        </span>
        <h2 class="text-3xl md:text-5xl font-extrabold text-slate-950 mb-4 tracking-tight">
          Our <span class="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-amber-500">Product Suite</span>
        </h2>
        <p class="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto font-light">
          Specialized high-end software solutions designed to digitize, optimize, and scale diverse industries.
        </p>
      </div>

      <!-- Main Layout: Interactive Tabs -->
      <div class="flex flex-col lg:flex-row gap-8 lg:gap-12 bg-white p-4 md:p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200/60 scroll-animate">
        
        <!-- Left Column: Product List -->
        <div class="w-full lg:w-1/3 flex flex-col gap-2 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
          <button 
            v-for="(product, index) in products" 
            :key="product.name"
            @click="activeTab = index"
            class="flex items-center gap-4 w-full text-left p-4 rounded-2xl transition-all duration-300 relative group"
            :class="activeTab === index ? 'bg-orange-50 border border-orange-500/20' : 'hover:bg-slate-50 border border-transparent'"
          >
            <!-- Active Indicator Line -->
            <div 
              class="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-gradient-to-b from-orange-500 to-amber-500 rounded-r-full transition-opacity duration-300"
              :class="activeTab === index ? 'opacity-100' : 'opacity-0'"
            ></div>

            <div 
              class="w-12 h-12 flex-shrink-0 rounded-xl flex items-center justify-center transition-all duration-300"
              :class="activeTab === index ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/20' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-700'"
            >
              <component :is="product.icon" class="h-6 w-6" />
            </div>
            <div>
              <h3 
                class="font-bold text-lg transition-colors duration-300"
                :class="activeTab === index ? 'text-orange-600' : 'text-slate-700 group-hover:text-slate-900'"
              >
                {{ product.name }}
              </h3>
              <p class="text-xs text-slate-500 line-clamp-1 mt-0.5" v-if="activeTab !== index">{{ product.shortDesc }}</p>
            </div>
          </button>
        </div>

        <!-- Right Column: Active Product Detail -->
        <div class="w-full lg:w-2/3 flex items-center justify-center p-4 lg:p-8">
          <Transition name="fade" mode="out-in">
            <div :key="activeTab" class="w-full h-full bg-slate-50 rounded-3xl p-8 lg:p-12 border border-slate-200/50 shadow-sm relative overflow-hidden group">
              <!-- Big faded icon background -->
              <component 
                :is="products[activeTab].icon" 
                class="absolute -bottom-10 -right-10 w-64 h-64 text-slate-200/50 transform group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-700 pointer-events-none" 
              />
              
              <div class="relative z-10 flex flex-col h-full justify-center">
                <div class="w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-orange-500/30">
                  <component :is="products[activeTab].icon" class="h-10 w-10 text-white" />
                </div>
                
                <h3 class="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">
                  {{ products[activeTab].name }}
                </h3>
                
                <p class="text-slate-600 text-lg leading-relaxed mb-8 max-w-xl font-light">
                  {{ products[activeTab].description }}
                </p>

                <!-- Features List -->
                <ul class="space-y-3 mb-10">
                  <li v-for="(feature, fIndex) in products[activeTab].features" :key="fIndex" class="flex items-start text-slate-700">
                    <div class="mt-1 mr-3 w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                      <div class="w-2 h-2 rounded-full bg-orange-500"></div>
                    </div>
                    <span class="font-medium text-sm md:text-base">{{ feature }}</span>
                  </li>
                </ul>
                
                <div class="mt-auto">
                  <NuxtLink 
                    :to="products[activeTab].link" 
                    :target="products[activeTab].link.startsWith('http') ? '_blank' : undefined"
                    class="inline-flex items-center justify-center px-8 py-3.5 bg-slate-900 text-white font-bold text-sm tracking-wider uppercase rounded-xl hover:bg-orange-500 transition-colors duration-300 shadow-md group/btn"
                  >
                    Explore System
                    <ArrowRight class="h-4 w-4 ml-2 group-hover/btn:translate-x-1.5 transition-transform duration-300" />
                  </NuxtLink>
                </div>
              </div>
            </div>
          </Transition>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { 
  Store, Smartphone, UtensilsCrossed, Truck, Gem, Wine, Waves, Car, ArrowRight, Banknote, PenTool as Tool
} from 'lucide-vue-next'

const activeTab = ref(0)

const products = [
  {
    name: 'RetailPos',
    icon: Store,
    shortDesc: 'Supermarket & Retail Billing',
    description: 'All-in-one billing & checkout with advanced barcode scaling, multi-store stock logs, and dynamic SMS alerts. Perfect for supermarkets, grocery stores, and retail chains.',
    features: ['Advanced Barcode Scaling', 'Multi-store Stock Logs', 'Dynamic SMS Alerts'],
    link: '/products/retail-pos'
  },
  {
    name: 'CloudCell',
    icon: Smartphone,
    shortDesc: 'Mobile Shop Management',
    description: 'Automated IMEI inventory, custom spare parts billing logs, and job sheets for mobile shop service units.',
    features: ['Automated IMEI Inventory', 'Custom Spare Parts Billing', 'Service Job Sheets'],
    link: 'https://cloudcellpos.lk/'
  },
  {
    name: 'CloudChef',
    icon: UtensilsCrossed,
    shortDesc: 'Restaurant & Cafe POS',
    description: 'Modern table layout builder, wireless waiter order pads, direct KOT/BOT logs, and raw food costing control.',
    features: ['Interactive Table Layouts', 'Wireless Waiter Orders', 'Raw Food Costing'],
    link: '/products/cloud-chef'
  },
  {
    name: 'DMIS',
    icon: Truck,
    shortDesc: 'Distribution & Route Planning',
    description: 'Enterprise route mapping, sales reps load/unload logs, van credit tracking, and localized billing sync.',
    features: ['Enterprise Route Mapping', 'Van Credit Tracking', 'Localized Billing Sync'],
    link: '/products/dmis'
  },
  {
    name: 'PawningMaster',
    icon: Gem,
    shortDesc: 'Gold Pawning & Jewelry',
    description: 'High-security gold pawn logs, instant interest rate calculator, ticket generator, and dynamic auction alarms.',
    features: ['High-security Pawn Logs', 'Instant Interest Calculator', 'Dynamic Auction Alarms'],
    link: '/products/pawning-master'
  },
  {
    name: 'Barpos.lk',
    icon: Wine,
    shortDesc: 'Wine Store & Excise Reporting',
    description: 'Excise department FL20 report generation, fast barcode audits, empty bottle logs, and express checkout systems.',
    features: ['FL20 Report Generation', 'Fast Barcode Audits', 'Empty Bottle Tracking'],
    link: 'https://barpos.lk/'
  },
  {
    name: 'LaundryMaster',
    icon: Waves,
    shortDesc: 'Dry Cleaning & Laundry',
    description: 'Garment pickup booking, barcode tag allocation, washing cycle scheduler, and automated progress alerts.',
    features: ['Barcode Tag Allocation', 'Washing Cycle Scheduler', 'Automated Progress Alerts'],
    link: '/products/laundry-master'
  },
  {
    name: 'Auto+',
    icon: Car,
    shortDesc: 'Automobile Service Centers',
    description: 'Vehicle service booking sheets, spare parts allocation logs, service history records, and digital vehicle status checkers.',
    features: ['Service Booking Sheets', 'Parts Allocation Logs', 'Vehicle Status Checkers'],
    link: '/products/auto-plus'
  },
  {
    name: 'LoanMaster',
    icon: Banknote,
    shortDesc: 'Micro Loans & Pawning',
    description: 'Comprehensive platform for managing micro-loans and pawning centers. Features secure loan lifecycle tracking, pawning operations, and an automated interest calculator.',
    features: ['Micro-Loan Lifecycle', 'Pawning Management', 'Automated Interest Calculation'],
    link: '/products/loan-master'
  },
  {
    name: 'RepairMaster',
    icon: Tool,
    shortDesc: 'AC Repair & Service Centers',
    description: 'Complete management software for AC repair businesses. Features serial-based stock tracking, dynamic job sheet creation, and automated invoicing with SMS alerts.',
    features: ['Serial-Based Stock Tracking', 'Dynamic Job Sheets', 'Automated SMS Alerts'],
    link: '/products/repair-master'
  }
]
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: #f1f5f9; 
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #cbd5e1; 
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: #94a3b8; 
}

/* Transition for the tab content */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>