<template>
  <div class="bg-slate-50 min-h-screen font-sans selection:bg-orange-500 selection:text-white">
    <!-- Premium Hero Section -->
    <section class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <!-- Abstract Background -->
      <div class="absolute inset-0 bg-slate-50">
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-[0.02]"></div>
        <div class="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-amber-500/5 pointer-events-none"></div>
      </div>
      
      <div class="container-custom relative z-10 text-center">
        <div class="inline-flex items-center space-x-2 bg-orange-100/50 px-4 py-2 rounded-full border border-orange-200/50 mb-8 animate-fade-in-up">
          <span class="flex h-2 w-2 rounded-full bg-orange-500 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          </span>
          <span class="text-sm font-medium text-orange-800 tracking-wide">POS Masters DMIS</span>
        </div>
        
        <h1 class="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-6 animate-fade-in-up animation-delay-100">
          The Ultimate <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">Distribution Engine</span>
        </h1>
        
        <p class="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-10 animate-fade-in-up animation-delay-200">
          Complete distribution agency management system. Track loading ops, sync field reps with tablets, and oversee entire logistics workflows in real time.
        </p>
        
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
          <button @click="requestDemo" class="px-8 py-4 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-bold rounded-2xl hover:shadow-[0_0_40px_rgba(79,70,229,0.4)] transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto">
            Book a Live Demo
          </button>
          <NuxtLink to="#pricing" class="px-8 py-4 bg-white/60 text-slate-800 font-bold rounded-2xl border border-slate-200 hover:bg-white hover:border-orange-200 transition-all duration-300 w-full sm:w-auto">
            View Pricing
          </NuxtLink>
        </div>
      </div>
      
      <!-- Decorative UI Mockup overlay -->
      <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/3 w-[90%] max-w-5xl h-64 bg-orange-950/80  border border-white/10 rounded-t-3xl shadow-2xl overflow-hidden hidden md:block">
        <div class="w-full h-8 bg-slate-900/80 flex items-center px-4 gap-2 border-b border-white/5">
          <div class="w-3 h-3 rounded-full bg-red-500"></div>
          <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div class="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div class="p-8 grid grid-cols-5 gap-6 opacity-60">
          <div class="h-32 bg-slate-200 rounded-xl col-span-2 border border-white/5"></div>
          <div class="h-32 bg-slate-200 rounded-xl col-span-3 border border-white/5"></div>
        </div>
      </div>
    </section>

    <!-- Core Features Section -->
    <section class="py-24 relative z-10 bg-slate-50">
      <div class="container-custom">
        <div class="text-center mb-20">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Master your <span class="text-orange-600">Distribution</span>
          </h2>
          <p class="text-slate-600 text-lg max-w-2xl mx-auto font-light">
            Everything you need to run a modern distribution agency efficiently, from warehouse to destination.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(feature, index) in coreFeatures.slice(0, 8)" 
            :key="feature.title"
            class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-orange-500/30 transition-all duration-300 group"
          >
            <div class="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
              <component :is="feature.icon" class="h-7 w-7" />
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">{{ feature.title }}</h3>
            <p class="text-slate-500 text-sm font-light leading-relaxed">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Operations & Mobile (Glassmorphic Side-by-Side) -->
    <section class="py-24 bg-white relative border-t border-slate-100 overflow-hidden">
      <div class="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-100 rounded-full  opacity-50 pointer-events-none"></div>
      <div class="container-custom relative z-10">
        <div class="flex flex-col lg:flex-row-reverse items-center gap-16">
          <div class="w-full lg:w-1/2">
            <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              Field Operations <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Go Mobile</span>
            </h2>
            <p class="text-slate-600 text-lg font-light leading-relaxed mb-8">
              Empower your sales representatives with real-time tablet billing, android apps, and live cloud synchronization.
            </p>
            
            <div class="space-y-6">
              <div class="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div class="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                  <Tablet class="h-6 w-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Tablet Bill Issuing</h4>
                  <p class="text-sm text-slate-500 font-light">Issue bills instantly on the go with real-time stock deductions.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div class="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <Wifi class="h-6 w-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Real-Time Sync</h4>
                  <p class="text-sm text-slate-500 font-light">Instant data sync between field operations and your central server.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div class="w-12 h-12 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center flex-shrink-0">
                  <Smartphone class="h-6 w-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Offline Fallback</h4>
                  <p class="text-sm text-slate-500 font-light">Reps can continue to work offline and sync data when connection returns.</p>
                </div>
              </div>
            </div>
          </div>
          <div class="w-full lg:w-1/2 relative">
            <div class="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 transform -rotate-6 rounded-3xl opacity-20 blur-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80" 
              alt="Mobile Sales" 
              class="relative z-10 w-full h-auto rounded-3xl shadow-2xl border border-white/50"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Software Screenshots -->
    <section class="py-24 bg-slate-900 text-white relative overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-950"></div>
      <div class="container-custom relative z-10">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Inside the <span class="text-orange-500">System</span>
          </h2>
          <p class="text-slate-400 text-lg max-w-2xl mx-auto font-light">
            A glimpse into the powerful and intuitive interface of DMIS.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Screenshot 1 -->
          <div class="rounded-2xl overflow-hidden border border-slate-700 shadow-2xl hover:border-orange-500/50 transition-colors group bg-slate-800">
            <img src="/dmis-screenshot-1.png" alt="DMIS Login and Overview" class="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
          </div>
          <!-- Screenshot 2 -->
          <div class="rounded-2xl overflow-hidden border border-slate-700 shadow-2xl hover:border-orange-500/50 transition-colors group bg-slate-800">
            <img src="/dmis-screenshot-2.png" alt="DMIS Main Dashboard" class="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700" />
          </div>
        </div>
      </div>
    </section>

    <!-- Advanced Distribution Bento -->
    <section class="py-24 bg-slate-50 border-t border-slate-100">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Advanced Logistics
          </h2>
          <p class="text-slate-600 text-lg max-w-2xl mx-auto font-light">
            Optimize your fleet operations with intelligent loading and vehicle management.
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div class="aspect-square bg-slate-900 rounded-3xl p-6 flex flex-col items-center justify-center text-center transform hover:scale-105 transition-all duration-300 shadow-xl shadow-slate-900/10">
            <FileText class="h-12 w-12 text-orange-400 mb-4" />
            <h3 class="font-bold text-white text-lg">Loading Sheets</h3>
            <p class="text-slate-400 text-xs mt-2">Automated Route Gen</p>
          </div>
          <div class="aspect-square bg-orange-600 rounded-3xl p-6 flex flex-col items-center justify-center text-center transform hover:scale-105 transition-all duration-300 shadow-xl shadow-orange-600/20">
            <Truck class="h-12 w-12 text-white mb-4" />
            <h3 class="font-bold text-white text-lg">Vehicle Stock</h3>
            <p class="text-orange-100 text-xs mt-2">Live Fleet Tracking</p>
          </div>
          <div class="aspect-square bg-white border border-slate-200 rounded-3xl p-6 flex flex-col items-center justify-center text-center transform hover:scale-105 transition-all duration-300 shadow-xl shadow-slate-200/50">
            <Package class="h-12 w-12 text-amber-600 mb-4" />
            <h3 class="font-bold text-slate-900 text-lg">Unloading</h3>
            <p class="text-slate-500 text-xs mt-2">Returns & Reconciliation</p>
          </div>
          <div class="aspect-square bg-amber-600 rounded-3xl p-6 flex flex-col items-center justify-center text-center transform hover:scale-105 transition-all duration-300 shadow-xl shadow-amber-600/20">
            <MapPin class="h-12 w-12 text-white mb-4" />
            <h3 class="font-bold text-white text-lg">Route Optmization</h3>
            <p class="text-amber-100 text-xs mt-2">Smart Delivery Paths</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Premium Pricing Section -->
    <section id="pricing" class="py-24 bg-slate-950 text-white relative overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-900/20 via-slate-950 to-slate-950"></div>
      
      <div class="container-custom relative z-10">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Agency Pricing
          </h2>
          <p class="text-slate-400 text-lg font-light">
            Comprehensive pricing for complete distribution scale.
          </p>
        </div>

        <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <!-- Monthly Plan -->
          <div class="bg-slate-900/50  border border-slate-800 rounded-3xl p-8 hover:border-slate-700 transition-colors">
            <h3 class="text-2xl font-bold mb-2">Monthly Plan</h3>
            <p class="text-slate-400 mb-6">Perfect for getting started</p>
            <div class="flex items-baseline mb-8">
              <span class="text-5xl font-black">Rs 15,500</span>
              <span class="text-slate-500 ml-2">/mo</span>
            </div>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> All DMIS features included</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Loading/Unloading management</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Vehicle stock management</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Sales rep tablet & App support</li>
            </ul>
            <NuxtLink to="/contact" class="block w-full py-4 text-center rounded-2xl bg-slate-200 hover:bg-slate-700 font-bold transition-colors">
              Get Started Monthly
            </NuxtLink>
          </div>

          <!-- Annual Plan -->
          <div class="bg-gradient-to-b from-orange-600 to-amber-600 rounded-3xl p-1 shadow-2xl shadow-orange-500/20 transform md:-translate-y-4 relative">
            <div class="absolute -top-4 right-8 bg-slate-950 text-orange-400 font-bold text-xs px-3 py-1 rounded-full border border-orange-500/30">
              SAVE RS 36,000
            </div>
            <div class="bg-slate-950 rounded-[1.4rem] p-8 h-full">
              <h3 class="text-2xl font-bold mb-2">Annual Plan</h3>
              <p class="text-slate-400 mb-6">Best value for agencies</p>
              <div class="flex items-baseline mb-2">
                <span class="text-5xl font-black">Rs 150,000</span>
                <span class="text-slate-500 ml-2">/yr</span>
              </div>
              <p class="text-orange-400 text-sm font-medium mb-8">Billed annually</p>
              
              <ul class="space-y-4 mb-8">
                <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> All Monthly features included</li>
                <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Priority support & assistance</li>
                <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Advanced route optimization</li>
                <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Multiple tablet licenses</li>
              </ul>
              <NuxtLink to="/contact" class="block w-full py-4 text-center rounded-2xl bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold transition-all duration-300 shadow-lg">
                Get Started Annually
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Success Stories -->
    <section class="py-24 bg-slate-50">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Agency Success Stories
          </h2>
          <p class="text-slate-600 text-lg font-light max-w-2xl mx-auto">
            Real distribution agencies scaling their operations with DMIS.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            v-for="(story, index) in successStories" 
            :key="story.agency"
            class="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div class="flex items-center space-x-4 mb-6">
              <div class="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                <component :is="story.icon" class="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h4 class="font-bold text-slate-900">{{ story.agency }}</h4>
                <p class="text-xs text-slate-500 font-medium">{{ story.type }} • {{ story.location }}</p>
              </div>
            </div>
            <p class="text-slate-600 text-sm mb-6 leading-relaxed">"{{ story.description }}"</p>
            <div class="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4">
              <p class="text-emerald-700 text-sm font-bold flex items-start gap-2">
                <Check class="h-4 w-4 mt-0.5 flex-shrink-0" />
                {{ story.result }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Call To Action -->
    <section class="py-24 relative overflow-hidden">
      <div class="absolute inset-0 bg-orange-700">
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8ed7c83a7f?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 "></div>
      </div>
      <div class="container-custom relative z-10 text-center">
        <h2 class="text-4xl md:text-6xl font-black text-white tracking-tight mb-6">
          Transform Your Distribution
        </h2>
        <p class="text-orange-100 text-xl font-light mb-10 max-w-2xl mx-auto">
          Contact our logistics specialists today to learn how DMIS can radically reduce operational costs and delays.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href="tel:0702967270" class="flex items-center gap-3 bg-white text-orange-700 px-8 py-4 rounded-2xl font-bold hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <Phone class="w-5 h-5" /> 070 296 7270
          </a>
          <a href="mailto:info@posmasters.lk" class="flex items-center gap-3 bg-orange-900/80  text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-800 transition-all duration-300 border border-white/20">
            <Mail class="w-5 h-5" /> info@posmasters.lk
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { 
  Truck, Package, FileText, Users, CreditCard, BarChart3, 
  MapPin, Smartphone, Tablet, Wifi, TrendingDown, AlertTriangle,
  Check, Phone, Mail, ArrowRight, Settings, Clock, Database,
  Shield, MessageSquare, Building, Calculator, Printer
} from 'lucide-vue-next'

useHead({
  title: 'DMIS - Distribution Management System Sri Lanka | POS Masters',
  meta: [
    { name: 'description', content: 'DMIS by POS Masters - Complete distribution management system with loading/unloading, vehicle stock management, sales rep tablets, Android app.' }
  ]
})

const requestDemo = () => {
  alert('Distribution demo request submitted! Our team will contact you within 24 hours.')
}

const coreFeatures = [
  {
    title: 'Loading Management',
    icon: TrendingDown,
    description: 'Comprehensive loading sheet generation, vehicle capacity planning, and optimization.'
  },
  {
    title: 'Unloading Management',
    icon: Package,
    description: 'Systematic unloading tracking, returns management, and stock reconciliation.'
  },
  {
    title: 'Vehicle Stock',
    icon: Truck,
    description: 'Real-time tracking of stock in each vehicle with robust loading records.'
  },
  {
    title: 'Order Processing',
    icon: FileText,
    description: 'Complete order processing from creation to delivery with customer management.'
  },
  {
    title: 'Tablet Integration',
    icon: Tablet,
    description: 'Sales representatives can issue bills directly from tablets with real-time sync.'
  },
  {
    title: 'Damage Stock Management',
    icon: AlertTriangle,
    description: 'Monitor damaged goods, returns, and stock write-offs with proper documentation.'
  },
  {
    title: 'Free Issues Tracking',
    icon: Package,
    description: 'Track promotional items, free samples, and complimentary goods distribution.'
  },
  {
    title: 'Route Optimization',
    icon: MapPin,
    description: 'Advanced route planning algorithms for maximum efficiency and cost reduction.'
  }
]

const successStories = [
  {
    agency: 'Lanka Distribution Co.',
    type: 'FMCG Distribution',
    location: 'Colombo',
    icon: Truck,
    description: 'Major FMCG distributor streamlined operations with DMIS loading management and sales rep tablets.',
    result: '45% improvement in delivery efficiency and 30% reduction in operational costs'
  },
  {
    agency: 'Island Wholesale',
    type: 'Wholesale Distribution',
    location: 'Kandy',
    icon: Package,
    description: 'Wholesale distributor enhanced route optimization and vehicle stock management with DMIS.',
    result: '60% better route efficiency and real-time stock visibility across all vehicles'
  },
  {
    agency: 'Metro Distributors',
    type: 'Multi-Category Distribution',
    location: 'Gampaha',
    icon: Building,
    description: 'Multi-category distributor improved sales rep productivity with tablet integration and Android app.',
    result: '50% faster order processing and improved customer service with mobile technology'
  }
]
</script>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
  opacity: 0;
}
.animation-delay-100 { animation-delay: 100ms; }
.animation-delay-200 { animation-delay: 200ms; }
.animation-delay-300 { animation-delay: 300ms; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>