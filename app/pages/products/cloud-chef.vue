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
          <span class="text-sm font-medium text-orange-800 tracking-wide">POS Masters CloudChef Suite</span>
        </div>
        
        <h1 class="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-6 animate-fade-in-up animation-delay-100">
          The Ultimate <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-500">Restaurant Operating System</span>
        </h1>
        
        <p class="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-10 animate-fade-in-up animation-delay-200">
          Advanced restaurant POS software with comprehensive table management, KOT/BOT system, kitchen operations, and delivery integrations.
        </p>
        
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
          <button @click="requestDemo" class="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-500 text-white font-bold rounded-2xl hover:shadow-[0_0_40px_rgba(244,63,94,0.4)] transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto">
            Book a Live Demo
          </button>
          <NuxtLink to="#pricing" class="px-8 py-4 bg-white/60 text-slate-800 font-bold rounded-2xl border border-slate-200 hover:bg-white hover:border-orange-200 transition-all duration-300 w-full sm:w-auto">
            View Pricing
          </NuxtLink>
        </div>
      </div>
      
      <!-- Decorative UI Mockup overlay -->
      <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/3 w-[90%] max-w-5xl h-64 bg-white border border-slate-200 rounded-t-3xl shadow-2xl overflow-hidden hidden md:block">
        <div class="w-full h-8 bg-slate-100 flex items-center px-4 gap-2 border-b border-slate-200">
          <div class="w-3 h-3 rounded-full bg-red-500"></div>
          <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div class="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div class="p-8 grid grid-cols-5 gap-6 opacity-40">
          <div class="h-32 bg-slate-200 rounded-xl col-span-1"></div>
          <div class="h-32 bg-slate-200 rounded-xl col-span-3"></div>
          <div class="h-32 bg-slate-200 rounded-xl col-span-1"></div>
        </div>
      </div>
    </section>

    <!-- Main Features Section -->
    <section class="py-24 relative z-10 bg-slate-50">
      <div class="container-custom">
        <div class="text-center mb-20">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Everything you need for <span class="text-orange-600">success</span>
          </h2>
          <p class="text-slate-600 text-lg max-w-2xl mx-auto font-light">
            Everything you need to run a modern restaurant efficiently, from order taking to kitchen routing.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="(feature, index) in mainFeatures" 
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

    <!-- Kitchen Management Showcase (Glassmorphic Side-by-Side) -->
    <section class="py-24 bg-white relative border-t border-slate-100 overflow-hidden">
      <div class="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-100 rounded-full  opacity-50 pointer-events-none"></div>
      <div class="container-custom relative z-10">
        <div class="flex flex-col lg:flex-row items-center gap-16">
          <div class="w-full lg:w-1/2">
            <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              Smart <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-500">Kitchen Operations</span>
            </h2>
            <p class="text-slate-600 text-lg font-light leading-relaxed mb-8">
              Revolutionize your kitchen workflow with digital displays, automated routing, and precise timing alerts. Stop losing tickets and start serving faster.
            </p>
            
            <div class="space-y-6">
              <div class="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div class="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                  <Monitor class="h-6 w-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Digital KDS Display</h4>
                  <p class="text-sm text-slate-500 font-light">Real-time order display with color-coded priority and timing alerts.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div class="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                  <Package class="h-6 w-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Raw Material Management</h4>
                  <p class="text-sm text-slate-500 font-light">Digital recipes with ingredient tracking and live cost calculation.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div class="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
                  <Clock class="h-6 w-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Preparation Timing</h4>
                  <p class="text-sm text-slate-500 font-light">Automated timing for each dish with optimization algorithms.</p>
                </div>
              </div>
            </div>
          </div>
          <div class="w-full lg:w-1/2 relative">
            <div class="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-500 transform rotate-6 rounded-3xl opacity-20 blur-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1590846406792-0adc7f928a1f?auto=format&fit=crop&q=80" 
              alt="Kitchen Management" 
              class="relative z-10 w-full h-auto rounded-3xl shadow-2xl border border-white/50"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Delivery Platforms Bento -->
    <section class="py-24 bg-slate-50 border-t border-slate-100">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Omnichannel Delivery
          </h2>
          <p class="text-slate-600 text-lg max-w-2xl mx-auto font-light">
            Connect seamlessly with major delivery platforms and streamline orders directly into your kitchen.
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <div class="aspect-square bg-black rounded-3xl p-6 flex flex-col items-center justify-center text-center transform hover:scale-105 transition-all duration-300 shadow-xl shadow-black/10">
            <Truck class="h-12 w-12 text-green-500 mb-4" />
            <h3 class="font-bold text-white text-lg">Uber Eats</h3>
            <p class="text-slate-400 text-xs mt-2">Direct API Sync</p>
          </div>
          <div class="aspect-square bg-orange-500 rounded-3xl p-6 flex flex-col items-center justify-center text-center transform hover:scale-105 transition-all duration-300 shadow-xl shadow-orange-500/20">
            <Smartphone class="h-12 w-12 text-white mb-4" />
            <h3 class="font-bold text-white text-lg">PickMe Food</h3>
            <p class="text-orange-100 text-xs mt-2">Local Delivery</p>
          </div>
          <div class="aspect-square bg-white border border-slate-200 rounded-3xl p-6 flex flex-col items-center justify-center text-center transform hover:scale-105 transition-all duration-300 shadow-xl shadow-slate-200/50">
            <MapPin class="h-12 w-12 text-orange-500 mb-4" />
            <h3 class="font-bold text-slate-900 text-lg">Own Fleet</h3>
            <p class="text-slate-500 text-xs mt-2">Manage Drivers</p>
          </div>
          <div class="aspect-square bg-orange-600 rounded-3xl p-6 flex flex-col items-center justify-center text-center transform hover:scale-105 transition-all duration-300 shadow-xl shadow-orange-600/20">
            <Globe class="h-12 w-12 text-white mb-4" />
            <h3 class="font-bold text-white text-lg">Online Orders</h3>
            <p class="text-orange-100 text-xs mt-2">Direct Website</p>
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
            Restaurant-Focused Pricing
          </h2>
          <p class="text-slate-400 text-lg font-light">
            Simple and scalable. Everything you need to grow your food business.
          </p>
        </div>

        <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <!-- Monthly Plan -->
          <div class="bg-slate-900/50  border border-slate-800 rounded-3xl p-8 hover:border-slate-700 transition-colors">
            <h3 class="text-2xl font-bold mb-2">Monthly Plan</h3>
            <p class="text-slate-400 mb-6">Perfect for getting started</p>
            <div class="flex items-baseline mb-8">
              <span class="text-5xl font-black">Rs 7,500</span>
              <span class="text-slate-500 ml-2">/mo</span>
            </div>
            <ul class="space-y-4 mb-8">
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> All CloudChef features included</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Table & KOT/BOT system</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Kitchen display system</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> 24/7 technical support</li>
            </ul>
            <NuxtLink to="/contact" class="block w-full py-4 text-center rounded-2xl bg-slate-200 hover:bg-slate-700 font-bold transition-colors">
              Get Started Monthly
            </NuxtLink>
          </div>

          <!-- Annual Plan -->
          <div class="bg-gradient-to-b from-orange-600 to-orange-600 rounded-3xl p-1 shadow-2xl shadow-orange-500/20 transform md:-translate-y-4 relative">
            <div class="absolute -top-4 right-8 bg-slate-950 text-orange-400 font-bold text-xs px-3 py-1 rounded-full border border-orange-500/30">
              SAVE RS 10,000
            </div>
            <div class="bg-slate-950 rounded-[1.4rem] p-8 h-full">
              <h3 class="text-2xl font-bold mb-2">Annual Plan</h3>
              <p class="text-slate-400 mb-6">Best value for your restaurant</p>
              <div class="flex items-baseline mb-2">
                <span class="text-5xl font-black">Rs 80,000</span>
                <span class="text-slate-500 ml-2">/yr</span>
              </div>
              <p class="text-orange-400 text-sm font-medium mb-8">Billed annually</p>
              
              <ul class="space-y-4 mb-8">
                <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> All Monthly features included</li>
                <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Priority support & assistance</li>
                <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Delivery platform integrations</li>
                <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Custom feature development</li>
              </ul>
              <NuxtLink to="/contact" class="block w-full py-4 text-center rounded-2xl bg-gradient-to-r from-orange-500 to-orange-500 hover:from-orange-600 hover:to-orange-600 text-white font-bold transition-all duration-300 shadow-lg">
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
            Restaurant Success Stories
          </h2>
          <p class="text-slate-600 text-lg font-light max-w-2xl mx-auto">
            Real restaurants transforming their operations with CloudChef.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            v-for="(story, index) in successStories" 
            :key="story.restaurant"
            class="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300"
          >
            <div class="flex items-center space-x-4 mb-6">
              <div class="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                <component :is="story.icon" class="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h4 class="font-bold text-slate-900">{{ story.restaurant }}</h4>
                <p class="text-xs text-slate-500 font-medium">{{ story.type }} • {{ story.location }}</p>
              </div>
            </div>
            <p class="text-slate-600 text-sm mb-6 leading-relaxed">"{{ story.description }}"</p>
            <div class="bg-green-50/50 border border-green-100 rounded-xl p-4">
              <p class="text-green-700 text-sm font-bold flex items-start gap-2">
                <Check class="h-4 w-4 mt-0.5 flex-shrink-0" />
                {{ story.result }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Live CloudChef Clients -->
    <section class="py-24 bg-white border-t border-slate-100 relative overflow-hidden">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Trusted by Top <span class="text-orange-500">Restaurants</span>
          </h2>
          <p class="text-slate-600 text-lg font-light max-w-2xl mx-auto">
            Join hundreds of restaurants across Sri Lanka already using CloudChef.
          </p>
        </div>

        <div v-if="pendingClients" class="flex justify-center items-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        </div>
        <div v-else-if="cloudChefClients && cloudChefClients.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div 
            v-for="client in cloudChefClients.slice(0, 12)" 
            :key="client.name"
            class="p-6 bg-slate-50 border border-slate-200 rounded-3xl hover:shadow-lg hover:border-orange-500/30 transition-all duration-300"
          >
            <div class="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-4">
              <UtensilsCrossed class="w-5 h-5" />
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
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 "></div>
      </div>
      <div class="container-custom relative z-10 text-center">
        <h2 class="text-4xl md:text-6xl font-black text-white tracking-tight mb-6">
          Ready to Upgrade Your Kitchen?
        </h2>
        <p class="text-orange-100 text-xl font-light mb-10 max-w-2xl mx-auto">
          Contact our hospitality experts today for a free consultation and see how CloudChef streamlines everything.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href="tel:0702967270" class="flex items-center gap-3 bg-white text-orange-600 px-8 py-4 rounded-2xl font-bold hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <Phone class="w-5 h-5" /> 070 296 7270
          </a>
          <a href="mailto:info@posmasters.lk" class="flex items-center gap-3 bg-orange-800/80  text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-900 transition-all duration-300 border border-white/20">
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
  UtensilsCrossed, Users, FileText, Monitor, Clock, BarChart3, 
  Package, MessageSquare, Mail, Truck, Smartphone, MapPin, Globe,
  Check, Phone, ArrowRight, Bell, Wifi, Settings, ChefHat, Coffee
} from 'lucide-vue-next'

useHead({
  title: 'CloudChef - Advanced Restaurant POS Software Sri Lanka | POS Masters',
  meta: [
    { name: 'description', content: 'CloudChef by POS Masters - Complete restaurant POS software with table management, KOT/BOT system, kitchen display, delivery integrations.' }
  ]
})

const requestDemo = () => {
  alert('Restaurant demo request submitted! Our team will contact you within 24 hours.')
}

// Fetch clients data
const { data: allClients, pending: pendingClients } = useLazyFetch('/api/clients')

const cloudChefClients = computed(() => {
  if (!allClients.value) return []
  return allClients.value.filter(c => c.model === 'CloudChef')
})

const mainFeatures = [
  {
    title: 'Table Management',
    icon: Users,
    description: 'Advanced table booking, seating arrangement, occupancy tracking, and table turnover optimization.'
  },
  {
    title: 'KOT/BOT System',
    icon: FileText,
    description: 'Kitchen Order Tickets and Bar Order Tickets for seamless order processing and lightning fast workflow.'
  },
  {
    title: 'Call Orders',
    icon: Phone,
    description: 'Efficient phone order management with built-in customer database and order history tracking.'
  },
  {
    title: 'Dining Management',
    icon: UtensilsCrossed,
    description: 'Complete dine-in experience management with table service and detailed customer preferences.'
  },
  {
    title: 'Take Away Orders',
    icon: Package,
    description: 'Streamlined takeaway order processing with precise pickup time management and alerts.'
  },
  {
    title: 'Kitchen Sync',
    icon: ChefHat,
    description: 'Digital kitchen operations with active order queue, timing rules, and preparation tracking.'
  },
  {
    title: 'Raw Materials',
    icon: Package,
    description: 'Track ingredients, live recipe costing, automated inventory consumption, and supplier management.'
  },
  {
    title: 'App Integrations',
    icon: Truck,
    description: 'Direct integration with major delivery platforms for expanded reach and zero double-entry.'
  },
  {
    title: 'Smart SMS Alerts',
    icon: MessageSquare,
    description: 'Automated customer notifications for order status, table ready alerts, and promotional messages.'
  }
]

const successStories = [
  {
    restaurant: 'Royal Garden Restaurant',
    type: 'Fine Dining',
    location: 'Colombo',
    icon: UtensilsCrossed,
    description: 'Premium restaurant enhanced operations with CloudChef table management and kitchen automation.',
    result: '40% faster table turnover and 95% customer satisfaction with order accuracy'
  },
  {
    restaurant: 'Cafe Mocha',
    type: 'Coffee Shop',
    location: 'Kandy',
    icon: Coffee,
    description: 'Busy cafe streamlined operations with integrated POS and delivery management directly to the kitchen.',
    result: '60% increase in takeaway orders and seamless delivery platform integration'
  },
  {
    restaurant: 'Spice Garden',
    type: 'Family Restaurant',
    location: 'Galle',
    icon: ChefHat,
    description: 'Family restaurant improved kitchen efficiency with KOT system and strict raw material tracking.',
    result: '50% reduction in food waste and improved kitchen coordination'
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