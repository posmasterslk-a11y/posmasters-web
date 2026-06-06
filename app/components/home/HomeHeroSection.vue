<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-orange-50/30 pt-24 pb-12">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-5">
      <div class="absolute inset-0" style="background-image: url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%2523ea580c%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"></div>
    </div>

    <div class="container-custom relative z-10 w-full px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <!-- Content Column -->
        <div class="lg:col-span-6 space-y-8 animate-fade-in text-left">
          <div class="space-y-4">
            <!-- Sleek total installations badge -->
            <div class="inline-flex items-center space-x-2 bg-orange-100/60 border border-orange-200 px-3 py-1.5 rounded-full text-orange-600 text-sm font-semibold animate-pulse">
              <Zap class="h-4 w-4" />
              <span>Empowering {{ statsData?.totalInstallations || '1,300+' }} Businesses Island-wide</span>
            </div>

            <h1 class="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
              <span class="text-orange-600 bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-amber-500">POS Masters</span><br>
              <span class="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-800">#1 Cloud POS Software</span>
            </h1>
            <p class="text-lg md:text-xl text-gray-600 leading-relaxed font-light">
              Empower your business with Sri Lanka's most trusted cloud-based POS software. Complete business management solution for retail, restaurants, and service industries.
            </p>
          </div>

          <!-- Contact Info -->
          <div class="flex flex-wrap items-center gap-3 text-base md:text-lg font-bold text-orange-600">
            <div class="flex items-center space-x-2">
              <Phone class="h-5 w-5 animate-bounce" />
              <span>070 296 7270</span>
            </div>
            <span class="text-gray-300">|</span>
            <span>071 0639 781</span>
            <span class="text-gray-300">|</span>
            <span>025 2264 723</span>
          </div>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-4">
            <NuxtLink to="/contact" class="btn-primary text-center shadow-orange-500/20 shadow-lg py-3.5 px-8 text-base">
              Get Started Today
            </NuxtLink>
            <NuxtLink to="/products/retail-pos" class="btn-secondary text-center py-3.5 px-8 text-base">
              View Products
            </NuxtLink>
          </div>

          <!-- Industries Icons -->
          <div class="pt-4 border-t border-gray-100">
            <p class="text-xs font-mono tracking-widest text-gray-400 mb-4 uppercase">Trusted By Various Industries</p>
            <div class="grid grid-cols-4 md:grid-cols-8 gap-3">
              <div v-for="industry in industries" :key="industry.name" class="text-center group cursor-pointer">
                <div class="w-11 h-11 mx-auto bg-white border border-gray-100 rounded-xl shadow-sm flex items-center justify-center group-hover:shadow-md group-hover:border-orange-200 transition-all duration-300 group-hover:-translate-y-1">
                  <component :is="industry.icon" class="h-5 w-5 text-orange-600 transition-transform group-hover:scale-110" />
                </div>
                <p class="text-[10px] text-gray-500 mt-2 font-medium truncate group-hover:text-orange-600 transition-colors">{{ industry.name }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Interactive Slider Column -->
        <div class="lg:col-span-6 w-full animate-bounce-in">
          <div 
            class="relative bg-slate-950 text-white rounded-2xl border border-slate-800 shadow-2xl p-5 md:p-6 overflow-hidden select-none max-w-lg mx-auto"
            @mouseenter="pauseAutoplay"
            @mouseleave="startAutoplay"
          >
            <!-- Grid Background inside Slider -->
            <div class="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
            <!-- Glow background inside Slider -->
            <div class="absolute -top-12 -right-12 w-64 h-64 bg-orange-600/10 rounded-full filter blur-[60px] pointer-events-none"></div>

            <!-- Slider Header / Stats -->
            <div class="flex items-center justify-between mb-5 pb-3 border-b border-slate-800/80 relative z-10">
              <span class="text-[10px] font-mono text-orange-400 tracking-wider uppercase">Live Showcase</span>
              <div class="flex space-x-1">
                <span 
                  v-for="(slide, i) in slides" 
                  :key="i"
                  @click="goToSlide(i)"
                  class="w-5 h-1 rounded-full cursor-pointer transition-all duration-300"
                  :class="activeSlide === i ? 'bg-orange-500 w-8' : 'bg-slate-800 hover:bg-slate-700'"
                ></span>
              </div>
            </div>

            <!-- Slider Content with transitions -->
            <div class="relative min-h-[250px] flex flex-col justify-between z-10">
              <transition name="slide-fade" mode="out-in">
                <div :key="activeSlide" class="space-y-4">
                  <!-- Product Identity & Dynamic Count -->
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="flex items-center space-x-2.5">
                      <div class="w-10 h-10 bg-orange-500/15 border border-orange-500/30 rounded-lg flex items-center justify-center">
                        <component :is="getCurrentIcon(slides[activeSlide]?.iconName)" class="h-5 w-5 text-orange-500" />
                      </div>
                      <div>
                        <h3 class="text-lg font-black tracking-tight text-white leading-tight">{{ slides[activeSlide]?.name }}</h3>
                        <span class="text-[10px] font-mono text-gray-500 tracking-wider">Cloud Solution</span>
                      </div>
                    </div>
                    <div class="bg-orange-500/10 border border-orange-500/20 px-2.5 py-1 rounded-xl flex items-center space-x-1.5 self-start sm:self-auto">
                      <div class="w-2 h-2 bg-orange-500 rounded-full animate-ping"></div>
                      <span class="text-xs font-mono font-bold text-orange-400">{{ slides[activeSlide]?.count || 0 }}+ Live Clients</span>
                    </div>
                  </div>

                  <!-- Product Description -->
                  <p class="text-slate-300 font-light leading-relaxed text-sm">
                    {{ slides[activeSlide]?.description }}
                  </p>

                  <!-- Product Features -->
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    <div 
                      v-for="feat in slides[activeSlide]?.features" 
                      :key="feat"
                      class="flex items-center space-x-2 text-xs text-slate-300"
                    >
                      <CheckCircle class="h-4 w-4 text-emerald-400 flex-shrink-0" />
                      <span>{{ feat }}</span>
                    </div>
                  </div>
                </div>
              </transition>

              <!-- Slider Footer / pricing & actions -->
              <div class="pt-4 mt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div class="text-left">
                  <span class="text-[9px] font-mono text-gray-500 tracking-wider block uppercase">Subscription Pricing</span>
                  <span class="text-xl font-black text-white">Rs {{ slides[activeSlide]?.priceMonthly.toLocaleString() }}</span>
                  <span class="text-gray-400 text-[10px]">/month</span>
                </div>
                <div class="flex items-center space-x-2 w-full sm:w-auto">
                  <button 
                    @click="prevSlide" 
                    class="p-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-lg transition-all"
                  >
                    <ChevronLeft class="h-4 w-4 text-white" />
                  </button>
                  <button 
                    @click="nextSlide" 
                    class="p-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-lg transition-all"
                  >
                    <ChevronRight class="h-4 w-4 text-white" />
                  </button>
                  <NuxtLink 
                    :to="`/products/${slides[activeSlide]?.id}`"
                    class="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs tracking-wider rounded-lg shadow-lg shadow-orange-950/20 transition-all flex-grow sm:flex-grow-0 text-center uppercase"
                  >
                    Explore
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { 
  Phone, Zap, CheckCircle, ChevronLeft, ChevronRight,
  Store, Shirt, ShoppingCart, Wrench, Monitor, Smartphone, Wine, Truck,
  UtensilsCrossed, Car, Waves, Gem
} from 'lucide-vue-next'

// Fetch dynamic counts from endpoints lazily (non-blocking)
const { data: statsData } = useLazyFetch('/api/software-models')
const { data: allClients } = useLazyFetch('/api/clients')

const slides = computed(() => {
  const models = statsData.value?.models || [
    {
      id: 'retail-pos',
      name: 'RetailPos',
      count: 450,
      priceMonthly: 4800,
      iconName: 'Store',
      description: 'Complete retail management solution with advanced inventory, billing, cashbook, and customer ledger tools.',
      features: ['Real-time Stock Tracking', 'Multi-payment Options', 'Cheque & Cashbook', 'SMS to Customer']
    }
  ]
  
  return models.map(m => {
    // Count matches dynamically from live API clients endpoint data
    const dynamicCount = allClients.value
      ? allClients.value.filter(c => c.model.toLowerCase() === m.name.toLowerCase()).length
      : 0
    return {
      ...m,
      // If dynamic API returns actual clients, use it, otherwise fall back to historical database count
      count: dynamicCount || m.count
    }
  })
})

const activeSlide = ref(0)
let autoplayInterval = null

const nextSlide = () => {
  if (slides.value.length) {
    activeSlide.value = (activeSlide.value + 1) % slides.value.length
  }
}

const prevSlide = () => {
  if (slides.value.length) {
    activeSlide.value = (activeSlide.value - 1 + slides.value.length) % slides.value.length
  }
}

const goToSlide = (idx) => {
  activeSlide.value = idx
}

const startAutoplay = () => {
  autoplayInterval = setInterval(nextSlide, 5000)
}

const pauseAutoplay = () => {
  if (autoplayInterval) {
    clearInterval(autoplayInterval)
  }
}

onMounted(() => {
  startAutoplay()
})

onUnmounted(() => {
  pauseAutoplay()
})

// Dynamically maps icon strings to actual Lucide component imports
const getCurrentIcon = (iconName) => {
  const mapping = {
    Store, Shirt, ShoppingCart, Wrench, Monitor, Smartphone, Wine, Truck,
    UtensilsCrossed, Car, Waves, Gem
  }
  return mapping[iconName] || Store
}

const industries = [
  { name: 'Spare Parts', icon: Wrench },
  { name: 'Clothing', icon: Shirt },
  { name: 'Supermarket', icon: ShoppingCart },
  { name: 'Hardware', icon: Store },
  { name: 'Computer', icon: Monitor },
  { name: 'Mobile', icon: Smartphone },
  { name: 'Wine Store', icon: Wine },
  { name: 'Distribution', icon: Truck }
]
</script>

<style scoped>
/* High-end transitions for slider components */
.slide-fade-enter-active {
  transition: all 0.4s ease-out;
}
.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}
.slide-fade-enter-from {
  transform: translateX(20px);
  opacity: 0;
}
.slide-fade-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}
</style>