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
        <div class="inline-flex items-center space-x-2 bg-orange-100/50  px-4 py-2 rounded-full border border-orange-200/50 mb-8 animate-fade-in-up">
          <span class="flex h-2 w-2 rounded-full bg-orange-500 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          </span>
          <span class="text-sm font-medium text-orange-800 tracking-wide">POS Masters Retail Suite v4.0</span>
        </div>
        
        <h1 class="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-6 animate-fade-in-up animation-delay-100">
          The Future of <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Retail Management</span>
        </h1>
        
        <p class="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-10 animate-fade-in-up animation-delay-200">
          Comprehensive POS software designed specifically for retail businesses in Sri Lanka. Manage inventory, sales, customers, and finances all in one powerful platform.
        </p>
        
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
          <button @click="requestDemo" class="px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-2xl hover:shadow-[0_0_40px_rgba(249,115,22,0.4)] transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto">
            Book a Live Demo
          </button>
          <NuxtLink to="#pricing" class="px-8 py-4 bg-white/60  text-slate-800 font-bold rounded-2xl border border-slate-200 hover:bg-white hover:border-orange-200 transition-all duration-300 w-full sm:w-auto">
            View Pricing
          </NuxtLink>
        </div>
      </div>
      
      <!-- Decorative UI Mockup overlay -->
      <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/3 w-[90%] max-w-5xl h-64 bg-white border border-slate-200 rounded-t-3xl shadow-2xl overflow-hidden hidden md:block">
        <div class="w-full h-8 bg-slate-100 flex items-center px-4 gap-2 border-b border-slate-200">
          <div class="w-3 h-3 rounded-full bg-red-400"></div>
          <div class="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div class="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <div class="p-8 grid grid-cols-4 gap-6 opacity-40">
          <div class="h-32 bg-slate-200 rounded-xl"></div>
          <div class="h-32 bg-slate-200 rounded-xl col-span-2"></div>
          <div class="h-32 bg-slate-200 rounded-xl"></div>
        </div>
      </div>
    </section>

    <!-- Detailed Features Section -->
    <section class="py-24 relative z-10 bg-slate-50">
      <div class="container-custom">
        <div class="text-center mb-20">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Everything you need to <span class="text-orange-600">scale</span>
          </h2>
          <p class="text-slate-600 text-lg max-w-2xl mx-auto font-light">
            We've packed RetailPos with enterprise-grade features tailored for small to medium businesses.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="(feature, index) in retailFeatures" 
            :key="feature.title"
            class="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-orange-500/30 transition-all duration-300 group"
          >
            <div class="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
              <component :is="feature.icon" class="h-7 w-7" />
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">{{ feature.title }}</h3>
            <p class="text-slate-500 font-light leading-relaxed">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Industry Focus (Bento Grid) -->
    <section class="py-24 bg-white relative border-t border-slate-100">
      <div class="container-custom">
        <div class="flex flex-col lg:flex-row gap-12 items-center">
          <div class="w-full lg:w-1/3">
            <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              Built for <br /><span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Every Vertical</span>
            </h2>
            <p class="text-slate-600 text-lg font-light leading-relaxed mb-8">
              Whether you run a fast-paced supermarket or a detailed hardware store, RetailPos adapts to your exact workflow out of the box.
            </p>
            <NuxtLink to="/contact" class="inline-flex items-center font-bold text-orange-600 hover:text-orange-700 transition-colors group">
              Check compatibility 
              <ArrowRight class="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
            </NuxtLink>
          </div>
          
          <div class="w-full lg:w-2/3 grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div 
              v-for="(industry, index) in retailIndustries.slice(0,6)" 
              :key="industry.name"
              class="aspect-square bg-slate-50 rounded-3xl border border-slate-200 p-6 flex flex-col items-center justify-center text-center hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all duration-300 group"
            >
              <component :is="industry.icon" class="h-10 w-10 text-slate-400 group-hover:text-white mb-4 transition-colors" />
              <h3 class="font-bold text-sm md:text-base text-slate-800 group-hover:text-white">{{ industry.name }}</h3>
            </div>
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
            Simple, Transparent Pricing
          </h2>
          <p class="text-slate-400 text-lg font-light">
            No hidden fees. Choose the plan that fits your growth.
          </p>
        </div>

        <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <!-- Standard Plan -->
          <div class="bg-slate-900/50  border border-slate-800 rounded-3xl p-8 hover:border-slate-700 transition-colors">
            <h3 class="text-2xl font-bold mb-2">Standard Plan</h3>
            <p class="text-slate-400 mb-6">Perfect for growing retail stores</p>
            <div class="flex flex-col mb-8 gap-2">
              <div class="flex items-baseline">
                <span class="text-5xl font-black">Rs 7,500</span>
                <span class="text-slate-500 ml-2">/mo</span>
              </div>
              <div class="text-slate-400 text-sm">
                or <span class="font-bold text-white">Rs 80,000</span>/yr (Save Rs 10,000)
              </div>
            </div>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> All RetailPos core features</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> 24/7 technical support</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Free setup & training</li>
            </ul>
            <NuxtLink to="/contact" class="block w-full py-4 text-center rounded-2xl bg-slate-200 hover:bg-slate-700 font-bold transition-colors">
              Get Started
            </NuxtLink>
          </div>

          <!-- Pro Plan -->
          <div class="bg-gradient-to-b from-orange-600 to-amber-600 rounded-3xl p-1 shadow-2xl shadow-orange-500/20 transform md:-translate-y-4 relative">
            <div class="absolute -top-4 right-8 bg-slate-950 text-orange-400 font-bold text-xs px-3 py-1 rounded-full border border-orange-500/30">
              BEST VALUE
            </div>
            <div class="bg-slate-950 rounded-[1.4rem] p-8 h-full">
              <h3 class="text-2xl font-bold mb-2">Pro Plan</h3>
              <p class="text-slate-400 mb-6">Advanced features for big businesses</p>
              <div class="flex flex-col mb-8 gap-2">
                <div class="flex items-baseline">
                  <span class="text-5xl font-black">Rs 9,500</span>
                  <span class="text-slate-500 ml-2">/mo</span>
                </div>
                <div class="text-orange-400 text-sm">
                  or <span class="font-bold text-white">Rs 104,000</span>/yr (Save Rs 10,000)
                </div>
              </div>
              
              <ul class="space-y-4 mb-8">
                <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> All Standard features</li>
                <li class="flex items-center text-white font-bold"><Check class="h-5 w-5 text-orange-500 mr-3" /> Custom Mobile App</li>
                <li class="flex items-center text-white font-bold"><Check class="h-5 w-5 text-orange-500 mr-3" /> Branded SMS Sender ID (Free)</li>
                <li class="flex items-center text-white font-bold"><Check class="h-5 w-5 text-orange-500 mr-3" /> Customizable Software</li>
              </ul>
              <NuxtLink to="/contact" class="block w-full py-4 text-center rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold transition-all duration-300 shadow-lg">
                Get Pro
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Live RetailPos Clients -->
    <section class="py-24 bg-white border-t border-slate-100 relative overflow-hidden">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Trusted by <span class="text-orange-500">Retail Leaders</span>
          </h2>
          <p class="text-slate-600 text-lg font-light max-w-2xl mx-auto">
            Join hundreds of satisfied businesses powering their growth with RetailPos.
          </p>
        </div>

        <div v-if="pendingClients" class="flex justify-center items-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        </div>
        <div v-else-if="retailClients && retailClients.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div 
            v-for="client in retailClients.slice(0, 12)" 
            :key="client.name"
            class="p-6 bg-slate-50 border border-slate-200 rounded-3xl hover:shadow-lg hover:border-orange-500/30 transition-all duration-300"
          >
            <div class="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-4">
              <Store class="w-5 h-5" />
            </div>
            <h4 class="font-bold text-slate-900 mb-1 leading-tight">{{ client.name }}</h4>
            <p class="text-xs text-slate-500 font-mono flex items-center mt-2">
              <MapPin class="w-3 h-3 mr-1 text-orange-500 flex-shrink-0" /> <span class="truncate">{{ client.city }}, {{ client.district }}</span>
            </p>
          </div>
        </div>
        
        <div class="text-center mt-12">
          <NuxtLink to="/about/clients" class="inline-flex items-center px-6 py-3 bg-slate-100 text-slate-800 rounded-2xl font-bold hover:bg-slate-200 transition-colors">
            View All Active Branches <ArrowRight class="w-4 h-4 ml-2" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Call To Action -->
    <section class="py-24 relative overflow-hidden">
      <div class="absolute inset-0 bg-orange-600">
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 "></div>
      </div>
      <div class="container-custom relative z-10 text-center">
        <h2 class="text-4xl md:text-6xl font-black text-white tracking-tight mb-6">
          Ready to Transform?
        </h2>
        <p class="text-orange-100 text-xl font-light mb-10 max-w-2xl mx-auto">
          Contact our sales team today for a free consultation and see how RetailPos can streamline your operations.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href="tel:0702967270" class="flex items-center gap-3 bg-white text-orange-600 px-8 py-4 rounded-2xl font-bold hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <Phone class="w-5 h-5" /> 070 296 7270
          </a>
          <a href="mailto:info@posmasters.lk" class="flex items-center gap-3 bg-orange-700 text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-800 transition-all duration-300 border border-orange-500">
            <Mail class="w-5 h-5" /> info@posmasters.lk
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { 
  Store, Package, FileText, BarChart3, Users, CreditCard, 
  Smartphone, Shirt, ShoppingCart, Wrench, Phone, Mail, Check, ArrowRight,
  Building, Palette, Printer, Beef, Pill, Hammer, MapPin
} from 'lucide-vue-next'

useHead({
  title: 'RetailPos - Complete Retail POS Software Sri Lanka | POS Masters',
  meta: [
    { name: 'description', content: 'RetailPos by POS Masters - Complete retail management software for Sri Lankan businesses.' },
  ]
})

const requestDemo = () => {
  alert('Demo request submitted! Our team will contact you within 24 hours.')
}

// Fetch clients data
const { data: allClients, pending: pendingClients } = useLazyFetch('/api/clients')

const retailClients = computed(() => {
  if (!allClients.value) return []
  return allClients.value.filter(c => c.model === 'RetailPos')
})

const retailFeatures = [
  {
    title: 'Advanced Inventory',
    icon: Package,
    description: 'Real-time stock tracking, low stock alerts, automated reordering, multi-location support, and barcode scanning.'
  },
  {
    title: 'Smart Invoicing',
    icon: FileText,
    description: 'Customizable invoices, quotations, delivery notes, automated billing, and fast receipt printing.'
  },
  {
    title: 'Deep Analytics',
    icon: BarChart3,
    description: 'Sales reports, profit analysis, trend tracking, performance dashboards, and actionable business insights.'
  },
  {
    title: 'Customer Management',
    icon: Users,
    description: 'Rich customer database, purchase history, loyalty programs, and automated communication.'
  },
  {
    title: 'Flexible Payments',
    icon: CreditCard,
    description: 'Cash, card, bank transfers, cheques, credit payments, and robust installment management.'
  },
  {
    title: 'Omnichannel Access',
    icon: Store,
    description: 'Desktop, web, mobile access with real-time synchronization across all devices and locations.'
  }
]

const retailIndustries = [
  { name: 'Super Markets', icon: ShoppingCart },
  { name: 'Hardware Stores', icon: Hammer },
  { name: 'Spare Parts Shop', icon: Wrench },
  { name: 'Printing Shop', icon: Printer },
  { name: 'Paint Shop', icon: Palette },
  { name: 'Meat Shop', icon: Beef },
  { name: 'Grocery', icon: Building },
  { name: 'Pharmacy', icon: Pill },
  { name: 'Any Retail', icon: Store }
]

const activeClients = [
  { name: 'Silva Electronics', location: 'Colombo', icon: Smartphone },
  { name: 'Perera Supermarket', location: 'Kandy', icon: ShoppingCart },
  { name: 'Fashion Hub', location: 'Galle', icon: Shirt },
  { name: 'Hardware Plus', location: 'Matara', icon: Hammer },
  { name: 'City Pharmacy', location: 'Negombo', icon: Pill },
  { name: 'Auto Parts Lanka', location: 'Kurunegala', icon: Wrench }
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