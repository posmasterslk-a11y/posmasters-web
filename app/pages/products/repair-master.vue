<template>
  <div class="bg-slate-50 min-h-screen font-sans selection:bg-blue-500 selection:text-white">
    <!-- Premium Hero Section -->
    <section class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <!-- Abstract Background -->
      <div class="absolute inset-0 bg-slate-50">
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-[0.03]"></div>
        <div class="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 pointer-events-none"></div>
      </div>
      
      <div class="container-custom relative z-10 text-center">
        <div class="inline-flex items-center space-x-2 bg-blue-100/50 px-4 py-2 rounded-full border border-blue-200/50 mb-8 animate-fade-in-up">
          <span class="flex h-2 w-2 rounded-full bg-blue-500 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
          </span>
          <span class="text-sm font-medium text-blue-800 tracking-wide">POS Masters RepairMaster</span>
        </div>
        
        <h1 class="text-5xl md:text-7xl font-black text-slate-900 tracking-tight mb-6 animate-fade-in-up animation-delay-100">
          The Ultimate <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">AC Repair System</span>
        </h1>
        
        <p class="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-10 animate-fade-in-up animation-delay-200">
          Complete management software for AC Repair Businesses. Track jobs, manage serial-based stock, generate instant invoices, and streamline your entire service operation.
        </p>
        
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
          <button @click="requestDemo" class="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-2xl hover:shadow-[0_0_40px_rgba(59,130,246,0.4)] transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto">
            Book a Live Demo
          </button>
          <NuxtLink to="#pricing" class="px-8 py-4 bg-white/60 text-slate-800 font-bold rounded-2xl border border-slate-200 hover:bg-white hover:border-blue-200 transition-all duration-300 w-full sm:w-auto">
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
            Built for <span class="text-blue-600">Service Centers</span>
          </h2>
          <p class="text-slate-600 text-lg max-w-2xl mx-auto font-light">
            Everything you need to run a professional AC repair and maintenance business smoothly.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(feature, index) in coreFeatures" 
            :key="feature.title"
            class="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-500/30 transition-all duration-300 group"
          >
            <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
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
      <div class="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-100 rounded-full opacity-50 pointer-events-none"></div>
      <div class="container-custom relative z-10">
        <div class="flex flex-col lg:flex-row items-center gap-16">
          <div class="w-full lg:w-1/2">
            <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-6">
              Advanced <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Inventory & Jobs</span>
            </h2>
            <p class="text-slate-600 text-lg font-light leading-relaxed mb-8">
              Never lose track of an AC unit or spare part again. Our serial-based tracking ensures complete transparency for every service job.
            </p>
            
            <div class="space-y-6">
              <div class="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div class="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <Barcode class="h-6 w-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Serial-Based Stock Management</h4>
                  <p class="text-sm text-slate-500 font-light">Track every compressor, motor, and spare part with unique serial numbers for warranty and service history.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div class="w-12 h-12 rounded-full bg-cyan-100 text-cyan-600 flex items-center justify-center flex-shrink-0">
                  <Wrench class="h-6 w-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Job Sheet Management</h4>
                  <p class="text-sm text-slate-500 font-light">Create detailed job sheets, assign technicians, track repair progress, and estimate costs instantly.</p>
                </div>
              </div>
              <div class="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                <div class="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                  <FileText class="h-6 w-6" />
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Professional Invoicing</h4>
                  <p class="text-sm text-slate-500 font-light">Convert completed jobs directly into beautiful, branded invoices with labor and parts breakdown.</p>
                </div>
              </div>
            </div>
          </div>
          <div class="w-full lg:w-1/2 relative">
            <div class="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 transform rotate-6 rounded-3xl opacity-20 blur-xl"></div>
            <img 
              src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80" 
              alt="AC Repair Workflow" 
              class="relative z-10 w-full h-auto rounded-3xl shadow-2xl border border-white/50"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Live RepairMaster Clients -->
    <section class="py-24 bg-slate-50 border-t border-slate-100 relative overflow-hidden">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
            Trusted by Top <span class="text-blue-500">Service Centers</span>
          </h2>
          <p class="text-slate-600 text-lg font-light max-w-2xl mx-auto">
            Join the leading AC repair and maintenance businesses across Sri Lanka already using RepairMaster.
          </p>
        </div>

        <div v-if="pendingClients" class="flex justify-center items-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
        <div v-else-if="repairClients && repairClients.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div 
            v-for="client in repairClients.slice(0, 12)" 
            :key="client.name"
            class="p-6 bg-white border border-slate-200 rounded-3xl hover:shadow-lg hover:border-blue-500/30 transition-all duration-300"
          >
            <div class="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
              <Tool class="w-5 h-5" />
            </div>
            <h4 class="font-bold text-slate-900 mb-1 leading-tight">{{ client.name }}</h4>
            <p class="text-xs text-slate-500 font-mono flex items-center mt-2">
              <MapPin class="w-3 h-3 mr-1 text-blue-500 flex-shrink-0" /> <span class="truncate">{{ client.city }}, {{ client.district }}</span>
            </p>
          </div>
        </div>
        <div v-else class="text-center text-slate-500 italic py-12">
          New product rollout - Client list updating...
        </div>
        
        <div class="text-center mt-12">
          <NuxtLink to="/about/clients" class="inline-flex items-center px-6 py-3 bg-white text-slate-800 rounded-2xl font-bold hover:bg-slate-200 transition-colors border border-slate-200">
            View All Active Branches <ArrowRight class="w-4 h-4 ml-2" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Premium Pricing Section -->
    <section id="pricing" class="py-24 bg-slate-950 text-white relative overflow-hidden">
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950"></div>
      
      <div class="container-custom relative z-10">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
            Simple, Transparent Pricing
          </h2>
          <p class="text-slate-400 text-lg font-light">
            Powerful service tools at a competitive price.
          </p>
        </div>

        <div class="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <!-- Standard Plan -->
          <div class="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 hover:border-slate-700 transition-colors">
            <h3 class="text-2xl font-bold mb-2">Standard Plan</h3>
            <p class="text-slate-400 mb-6">Perfect for growing repair centers</p>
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
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-blue-500 mr-3" /> Job Management & Tracking</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-blue-500 mr-3" /> Serial-based Inventory</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-blue-500 mr-3" /> Standard Invoicing</li>
              <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-blue-500 mr-3" /> 24/7 Technical Support</li>
            </ul>
            <NuxtLink to="/contact" class="block w-full py-4 text-center rounded-2xl bg-slate-200 hover:bg-slate-700 font-bold transition-colors">
              Get Started
            </NuxtLink>
          </div>

          <!-- Pro Plan -->
          <div class="bg-gradient-to-b from-blue-600 to-cyan-600 rounded-3xl p-1 shadow-2xl shadow-blue-500/20 transform md:-translate-y-4 relative">
            <div class="absolute -top-4 right-8 bg-slate-950 text-blue-400 font-bold text-xs px-3 py-1 rounded-full border border-blue-500/30">
              BEST VALUE
            </div>
            <div class="bg-slate-950 rounded-[1.4rem] p-8 h-full">
              <h3 class="text-2xl font-bold mb-2">Pro Plan</h3>
              <p class="text-slate-400 mb-6">Advanced features for large operations</p>
              <div class="flex flex-col mb-8 gap-2">
                <div class="flex items-baseline">
                  <span class="text-5xl font-black">Rs 9,500</span>
                  <span class="text-slate-500 ml-2">/mo</span>
                </div>
                <div class="text-blue-400 text-sm">
                  or <span class="font-bold text-white">Rs 104,000</span>/yr (Save Rs 10,000)
                </div>
              </div>
              
              <ul class="space-y-4 mb-8">
                <li class="flex items-center text-slate-300"><Check class="h-5 w-5 text-blue-500 mr-3" /> All Standard features</li>
                <li class="flex items-center text-white font-bold"><Check class="h-5 w-5 text-blue-500 mr-3" /> Custom Mobile App</li>
                <li class="flex items-center text-white font-bold"><Check class="h-5 w-5 text-blue-500 mr-3" /> Branded SMS Sender ID (Free)</li>
                <li class="flex items-center text-white font-bold"><Check class="h-5 w-5 text-blue-500 mr-3" /> Customizable Workflows</li>
              </ul>
              <NuxtLink to="/contact" class="block w-full py-4 text-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold transition-all duration-300 shadow-lg">
                Get Pro
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Call To Action -->
    <section class="py-24 relative overflow-hidden">
      <div class="absolute inset-0 bg-blue-900">
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 "></div>
      </div>
      <div class="container-custom relative z-10 text-center">
        <h2 class="text-4xl md:text-6xl font-black text-white tracking-tight mb-6">
          Upgrade Your Repair Business
        </h2>
        <p class="text-blue-100 text-xl font-light mb-10 max-w-2xl mx-auto">
          Contact our specialists today to see how RepairMaster can organize your workflow and increase profitability.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a href="tel:0702967270" class="flex items-center gap-3 bg-white text-blue-900 px-8 py-4 rounded-2xl font-bold hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <Phone class="w-5 h-5" /> 070 296 7270
          </a>
          <a href="mailto:info@posmasters.lk" class="flex items-center gap-3 bg-blue-950/80 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-800 transition-all duration-300 border border-white/20">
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
  Wrench, Settings, Users, FileText, Package, DollarSign, BarChart3, MessageSquare, PenTool as Tool,
  Check, Phone, Mail, ArrowRight, Barcode, MapPin, Search
} from 'lucide-vue-next'

useHead({
  title: 'RepairMaster - AC Repair Management Software Sri Lanka | POS Masters',
  meta: [
    { name: 'description', content: 'RepairMaster by POS Masters - The ultimate AC repair business management system with serial-based stock, job sheets, and invoicing.' }
  ]
})

const requestDemo = () => {
  alert('RepairMaster demo request submitted! Our team will contact you within 24 hours.')
}

// Fetch clients data
const { data: allClients, pending: pendingClients } = useLazyFetch('/api/clients')

const repairClients = computed(() => {
  if (!allClients.value) return []
  return allClients.value.filter(c => c.model === 'RepairMaster')
})

const coreFeatures = [
  {
    title: 'Serial-Based Stock',
    icon: Barcode,
    description: 'Track every spare part and AC unit uniquely using serial numbers.'
  },
  {
    title: 'Job Sheet Creation',
    icon: Wrench,
    description: 'Easily log customer complaints, assign technicians, and track progress.'
  },
  {
    title: 'Professional Invoicing',
    icon: FileText,
    description: 'Convert job sheets directly into detailed invoices with labor costs.'
  },
  {
    title: 'Service History',
    icon: Search,
    description: 'Access complete past service records for any customer or AC unit instantly.'
  },
  {
    title: 'Customer Database',
    icon: Users,
    description: 'Maintain detailed customer profiles and service agreements.'
  },
  {
    title: 'Expense Tracking',
    icon: DollarSign,
    description: 'Monitor daily operational expenses and calculate accurate profit margins.'
  },
  {
    title: 'Inventory Alerts',
    icon: Package,
    description: 'Get automated alerts when fast-moving spare parts run low.'
  },
  {
    title: 'SMS Notifications',
    icon: MessageSquare,
    description: 'Keep customers updated automatically with repair status alerts via SMS.'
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
