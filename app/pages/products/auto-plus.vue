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
          <span class="text-sm font-medium text-orange-800 tracking-wide">POS Masters Auto+ Suite</span>
        </div>
        
        <h1 class="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-6 animate-fade-in-up animation-delay-100">
          The Intelligent <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400">Garage Operating System</span>
        </h1>
        
        <p class="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-10 animate-fade-in-up animation-delay-200">
          Complete service center management system designed for Sri Lankan automotive businesses. Manage services, customer histories, mechanics, and billing all in one place.
        </p>
        
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
          <button @click="requestDemo" class="px-8 py-4 bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold rounded-2xl hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto">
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
        <div class="p-8 grid grid-cols-4 gap-6 opacity-60">
          <div class="h-32 bg-slate-200 rounded-xl col-span-1 border border-white/5"></div>
          <div class="h-32 bg-slate-200 rounded-xl col-span-2 border border-white/5"></div>
          <div class="h-32 bg-slate-200 rounded-xl col-span-1 border border-white/5"></div>
        </div>
      </div>
    </section>

    <!-- Core Features Grid -->
    <section class="py-24 relative z-10 bg-slate-50">
      <div class="container-custom">
        <div class="text-center mb-20">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Everything your <span class="text-orange-600">Garage needs</span>
          </h2>
          <p class="text-slate-600 text-lg max-w-2xl mx-auto font-light">
            From vehicle intake to final billing, streamline every aspect of your automotive business.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(feature, index) in coreFeatures.slice(0,8)" 
            :key="feature.title"
            class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-orange-500/30 transition-all duration-300 group"
          >
            <div class="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
              <component :is="feature.icon" class="h-6 w-6" />
            </div>
            <h3 class="text-lg font-bold text-slate-900 mb-2">{{ feature.title }}</h3>
            <p class="text-slate-500 text-sm font-light leading-relaxed">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Specialized Service Showcase (Glassmorphic Side-by-Side) -->
    <section class="py-24 bg-white relative border-t border-slate-100 overflow-hidden">
      <div class="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-100 rounded-full  opacity-50 pointer-events-none"></div>
      <div class="container-custom relative z-10">
        <div class="flex flex-col lg:flex-row items-center gap-16">
          <div class="w-full lg:w-1/2">
            <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              Advanced <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500">Service Workflows</span>
            </h2>
            <p class="text-slate-600 text-lg font-light leading-relaxed mb-8">
              Transform your workshop with a digital service workflow that tracks every step from intake to delivery. Never lose vehicle history again.
            </p>
            
            <div class="space-y-6">
              <div class="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div class="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                  <Settings class="h-6 w-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">End-to-End Service Tracking</h4>
                  <p class="text-sm text-slate-500 font-light">Complete job management with status updates and labor tracking.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div class="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center flex-shrink-0">
                  <Car class="h-6 w-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Intelligent Vehicle Database</h4>
                  <p class="text-sm text-slate-500 font-light">Instant access to past repairs, replaced parts, and service schedules.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div class="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0">
                  <Bell class="h-6 w-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Automated Reminders</h4>
                  <p class="text-sm text-slate-500 font-light">System automatically calculates next service dates and sends SMS alerts.</p>
                </div>
              </div>
            </div>
          </div>
          <div class="w-full lg:w-1/2 relative">
            <div class="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-500 transform rotate-6 rounded-3xl opacity-20 blur-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80" 
              alt="Service Workflow" 
              class="relative z-10 w-full h-auto rounded-3xl shadow-2xl border border-white/50"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Business Management Bento -->
    <section class="py-24 bg-slate-50 border-t border-slate-100">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Smart Operations
          </h2>
          <p class="text-slate-600 text-lg max-w-2xl mx-auto font-light">
            Communicate clearly with customers and manage your finances effortlessly.
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          <div class="bg-orange-600 rounded-3xl p-8 flex flex-col items-start justify-between text-left transform hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-orange-600/20">
            <MessageSquare class="h-10 w-10 text-white mb-6" />
            <div>
              <h3 class="font-bold text-white text-xl mb-2">Automated SMS</h3>
              <p class="text-orange-100 text-sm font-light">Send service updates and reminders automatically.</p>
            </div>
          </div>
          <div class="bg-slate-900 rounded-3xl p-8 flex flex-col items-start justify-between text-left transform hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-slate-900/20">
            <Package class="h-10 w-10 text-amber-400 mb-6" />
            <div>
              <h3 class="font-bold text-white text-xl mb-2">Parts Inventory</h3>
              <p class="text-slate-400 text-sm font-light">Live stock tracking with low-level alerts.</p>
            </div>
          </div>
          <div class="bg-white border border-slate-200 rounded-3xl p-8 flex flex-col items-start justify-between text-left transform hover:scale-[1.02] transition-all duration-300 shadow-xl shadow-slate-200/50">
            <DollarSign class="h-10 w-10 text-orange-500 mb-6" />
            <div>
              <h3 class="font-bold text-slate-900 text-xl mb-2">Labor Commissions</h3>
              <p class="text-slate-500 text-sm font-light">Easily calculate and track mechanic payouts.</p>
            </div>
          </div>
          <div class="col-span-2 md:col-span-3 bg-gradient-to-r from-amber-500 to-orange-600 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between text-left transform hover:scale-[1.01] transition-all duration-300 shadow-xl shadow-amber-500/20">
            <div class="mb-6 md:mb-0">
              <h3 class="font-bold text-white text-2xl mb-2">Professional Quotations & Invoicing</h3>
              <p class="text-amber-100 font-light">Generate precise estimates and convert them to invoices with one click.</p>
            </div>
            <FileText class="h-16 w-16 text-white opacity-80" />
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
            Service Center Pricing
          </h2>
          <p class="text-slate-400 text-lg font-light">
            Simple, scalable pricing that grows with your garage.
          </p>
        </div>

        <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <!-- Standard Plan -->
          <div class="bg-slate-900/50  border border-slate-800 rounded-3xl p-8 hover:border-slate-700 transition-colors">
            <h3 class="text-2xl font-bold mb-2">Standard Plan</h3>
            <p class="text-slate-400 mb-6">Perfect for growing garages</p>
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
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> All Auto+ core features</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Service & Vehicle history</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Standard SMS alerts</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> 24/7 technical support</li>
            </ul>
            <NuxtLink to="/contact" class="block w-full py-4 text-center rounded-2xl bg-slate-200 hover:bg-slate-700 font-bold transition-colors">
              Get Started
            </NuxtLink>
          </div>

          <!-- Pro Plan -->
          <div class="bg-gradient-to-b from-orange-600 to-amber-500 rounded-3xl p-1 shadow-2xl shadow-orange-500/20 transform md:-translate-y-4 relative">
            <div class="absolute -top-4 right-8 bg-slate-950 text-amber-400 font-bold text-xs px-3 py-1 rounded-full border border-orange-500/30">
              BEST VALUE
            </div>
            <div class="bg-slate-950 rounded-[1.4rem] p-8 h-full">
              <h3 class="text-2xl font-bold mb-2">Pro Plan</h3>
              <p class="text-slate-400 mb-6">Advanced tools for big service centers</p>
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
                <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-orange-500 mr-3" /> Advanced service analytics</li>
              </ul>
              <NuxtLink to="/contact" class="block w-full py-4 text-center rounded-2xl bg-gradient-to-r from-orange-600 to-amber-500 hover:from-orange-500 hover:to-amber-400 text-white font-bold transition-all duration-300 shadow-lg">
                Get Pro
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Live Auto+ Clients -->
    <section class="py-24 bg-white border-t border-slate-100 relative overflow-hidden">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Trusted by Top <span class="text-orange-500">Garages</span>
          </h2>
          <p class="text-slate-600 text-lg font-light max-w-2xl mx-auto">
            Join hundreds of service centers across Sri Lanka already using Auto+.
          </p>
        </div>

        <div v-if="pendingClients" class="flex justify-center items-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        </div>
        <div v-else-if="autoPlusClients && autoPlusClients.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div 
            v-for="client in autoPlusClients.slice(0, 12)" 
            :key="client.name"
            class="p-6 bg-slate-50 border border-slate-200 rounded-3xl hover:shadow-lg hover:border-orange-500/30 transition-all duration-300"
          >
            <div class="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-4">
              <Car class="w-5 h-5" />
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
      <div class="absolute inset-0 bg-orange-700">
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 "></div>
      </div>
      <div class="container-custom relative z-10 text-center">
        <h2 class="text-4xl md:text-6xl font-black text-white tracking-tight mb-6">
          Modernize Your Garage Today
        </h2>
        <p class="text-orange-100 text-xl font-light mb-10 max-w-2xl mx-auto">
          Contact our automotive specialists for a free consultation and see how Auto+ can accelerate your business.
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
import { computed } from 'vue'
import { 
  Car, Settings, Users, FileText, Package, DollarSign, BarChart3, MessageSquare, Bell,
  Check, Phone, Mail, ArrowRight, Wrench, Calendar, Clock
} from 'lucide-vue-next'

useHead({
  title: 'Auto+ - Service Center & Garage Management Software Sri Lanka | POS Masters',
  meta: [
    { name: 'description', content: 'Auto+ by POS Masters - Complete service center & garage management system for Sri Lanka. Service management, customer history, vehicle history, SMS alerts.' }
  ]
})

const requestDemo = () => {
  alert('Service center demo request submitted! Our team will contact you within 24 hours.')
}

// Fetch clients data
const { data: allClients, pending: pendingClients } = useLazyFetch('/api/clients')

const autoPlusClients = computed(() => {
  if (!allClients.value) return []
  return allClients.value.filter(c => c.model === 'Auto+')
})

const coreFeatures = [
  {
    title: 'Professional Invoicing',
    icon: FileText,
    description: 'Detailed service and parts breakdown with custom branding.'
  },
  {
    title: 'Service Tracking',
    icon: Settings,
    description: 'Complete service job lifecycle management from start to finish.'
  },
  {
    title: 'Stock Management',
    icon: Package,
    description: 'Inventory management for automotive parts, supplies, and lubricants.'
  },
  {
    title: 'Customer Database',
    icon: Users,
    description: 'Comprehensive customer history and communication tracking.'
  },
  {
    title: 'Credit Management',
    icon: DollarSign,
    description: 'Supplier payment management and outstanding debtor tracking.'
  },
  {
    title: 'Financial ledgers',
    icon: BarChart3,
    description: 'Cashbooks, bank books, and complete accounting capabilities.'
  },
  {
    title: 'Vehicle Records',
    icon: Car,
    description: 'Detailed vehicle history and maintenance tracking per chassis.'
  },
  {
    title: 'Automated Reminders',
    icon: Bell,
    description: 'Automated next service reminder system and notifications.'
  }
]

const successStories = [
  {
    business: 'Auto Care Center',
    type: 'Service Center',
    location: 'Colombo',
    icon: Car,
    description: 'Leading automotive service center enhanced operations with Auto+ service management and customer tracking.',
    result: '40% improvement in service efficiency and 95% customer satisfaction with automated reminders'
  },
  {
    business: 'Quick Fix Garage',
    type: 'Auto Garage',
    location: 'Kandy',
    icon: Wrench,
    description: 'Busy auto garage streamlined operations with comprehensive vehicle history and SMS alerts.',
    result: '50% faster service completion and improved customer communication'
  },
  {
    business: 'Premium Motors Service',
    type: 'Premium Service Center',
    location: 'Galle',
    icon: Settings,
    description: 'Premium service center improved customer retention with automated service reminders and history tracking.',
    result: '60% increase in repeat customers and better service scheduling'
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