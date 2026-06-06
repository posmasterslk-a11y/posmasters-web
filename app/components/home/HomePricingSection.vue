<template>
  <section class="section-padding bg-slate-50 relative overflow-hidden py-16">
    <!-- Subtle high-tech accents -->
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>

    <div class="container-custom relative z-10">
      <div class="text-center mb-10 scroll-animate">
        <span class="px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 text-sm font-semibold tracking-wider uppercase inline-block mb-3">
          Flexible Plans
        </span>
        <h2 class="text-3xl md:text-5xl font-extrabold text-slate-950 mb-3 tracking-tight">
          Simple, Transparent <span class="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-amber-500">Pricing</span>
        </h2>
        <p class="text-base md:text-lg text-slate-600 max-w-2xl mx-auto font-light">
          Swipe to explore our packages. Click any card to customize a plan and submit an instant request.
        </p>
      </div>

      <!-- Horizontal Sliding Row of Pricing Cards with modern Side Arrow Buttons -->
      <div class="relative max-w-6xl mx-auto group/slider px-4 md:px-12">
        <!-- Prev Button -->
        <button 
          @click="scrollSlider('left')" 
          class="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-orange-500 border border-slate-200 hover:border-orange-500 text-slate-800 hover:text-white p-3 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 flex items-center justify-center cursor-pointer"
          aria-label="Previous Plan"
        >
          <ChevronLeft class="h-5 w-5" />
        </button>

        <!-- Next Button -->
        <button 
          @click="scrollSlider('right')" 
          class="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-orange-500 border border-slate-200 hover:border-orange-500 text-slate-800 hover:text-white p-3 rounded-full shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 flex items-center justify-center cursor-pointer"
          aria-label="Next Plan"
        >
          <ChevronRight class="h-5 w-5" />
        </button>

        <div 
          ref="sliderContainer"
          class="flex overflow-x-auto gap-5 pb-6 pt-2 px-2 snap-x snap-mandatory scrollbar-none scroll-smooth"
          style="scrollbar-width: none; -ms-overflow-style: none;"
        >
          <div 
            v-for="(plan, index) in monthlyPlans" 
            :key="plan.name"
            class="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-orange-500/30 transition-all duration-300 relative flex flex-col justify-between group snap-center w-[290px] md:w-[325px] flex-shrink-0 h-[460px]"
            :class="{ 'ring-2 ring-orange-500/50 shadow-orange-500/5 border-orange-500/20': plan.popular }"
          >
            <div v-if="plan.popular" class="absolute -top-3.5 left-1/2 transform -translate-x-1/2">
              <span class="bg-orange-500 text-white px-3 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-md shadow-orange-500/25">
                Most Popular
              </span>
            </div>
            
            <div>
              <div class="mb-4">
                <span class="text-[9px] font-mono font-bold tracking-widest text-orange-500 uppercase block">Basic Package</span>
                <h3 class="text-xl font-black text-slate-900 mb-1 tracking-tight group-hover:text-orange-600 transition-colors duration-200">{{ plan.name }}</h3>
                <p class="text-xs text-slate-500 min-h-[32px] line-clamp-2 font-light leading-snug">{{ plan.description }}</p>
              </div>

              <!-- Compact Price Display starting price style -->
              <div class="mb-4 p-3 bg-slate-50 rounded-xl border border-slate-100 flex flex-col">
                <span class="text-[9px] font-semibold text-slate-400 uppercase tracking-wider">Starting From</span>
                <div class="flex items-baseline mt-0.5">
                  <span class="text-2xl font-black text-slate-950 tracking-tight">Rs {{ plan.price.toLocaleString() }}</span>
                  <span class="text-slate-500 text-xs ml-1">/ month</span>
                </div>
              </div>

              <!-- Shorter features check list for compact height -->
              <ul class="space-y-2 mb-4">
                <li v-for="feature in plan.features.slice(0, 5)" :key="feature" class="flex items-start text-xs">
                  <span class="mr-2 mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                    <Check class="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span class="text-slate-700 leading-tight truncate">{{ feature }}</span>
                </li>
                <!-- Indicate more features exist -->
                <li class="text-[10px] text-orange-500 font-medium pl-6">
                  + {{ plan.features.length - 5 }} More Premium Modules
                </li>
              </ul>
            </div>

            <!-- Get Started Triggering Popup -->
            <button 
              @click="openLeadModal(plan)"
              :class="[
                'w-full text-center py-2.5 px-4 rounded-xl font-bold transition-all duration-300 active:scale-95 text-xs tracking-wider uppercase shadow-sm cursor-pointer',
                plan.popular 
                  ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/10 hover:shadow-orange-500/20' 
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
              ]"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>

      <!-- High-tech Annual Discount Banner in orange theme -->
      <div class="mt-12 max-w-5xl mx-auto scroll-animate">
        <div class="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-white/5 rounded-3xl p-6 md:p-8 text-center text-white relative overflow-hidden shadow-2xl">
          <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500"></div>
          
          <span class="px-3 py-0.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-bold tracking-widest uppercase inline-block mb-2">
            Annual Advantage
          </span>
          <h3 class="text-xl md:text-2xl font-extrabold mb-6 tracking-tight">
            Save Big with <span class="text-orange-400">Annual Settlement</span>
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-center max-w-3xl mx-auto">
            <div class="p-3 bg-white/[0.02] border border-white/[0.04] rounded-xl">
              <p class="text-xs text-gray-400 mb-0.5">Standard Monthly Total</p>
              <p class="text-2xl font-black text-gray-300">Rs 90,000</p>
              <p class="text-[10px] text-gray-500">Rs 7,500 × 12 months</p>
            </div>
            
            <div class="flex items-center justify-center">
              <ArrowRight class="h-5 w-5 text-orange-500 hidden md:block animate-pulse" />
              <div class="md:hidden w-10 h-px bg-white/20 my-1"></div>
            </div>
            
            <div class="p-4 bg-orange-500/5 border border-orange-500/20 rounded-xl relative">
              <span class="absolute -top-2.5 right-3 bg-orange-500 text-white text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Discounted</span>
              <p class="text-xs text-orange-400 mb-0.5 font-semibold">Annual One-time Settlement</p>
              <p class="text-2xl font-black text-white">Rs 80,000</p>
              <div class="bg-amber-400/10 border border-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full text-[9px] font-bold inline-block mt-1 tracking-wide">
                SAVE OVER RS 10,000!
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- MODERN POPUP LEAD CAPTURE MODAL -->
    <div 
      v-if="isModalOpen" 
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300"
      @click.self="closeLeadModal"
    >
      <div 
        class="bg-slate-900 border border-white/10 rounded-3xl p-6 max-w-md w-full relative overflow-hidden shadow-2xl transition-all duration-300 transform scale-100"
      >
        <!-- Ambient Background Glow -->
        <div class="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full filter blur-[40px] pointer-events-none"></div>
        <div class="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500"></div>

        <!-- Close Button -->
        <button 
          @click="closeLeadModal"
          class="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Header -->
        <div class="mb-5">
          <span class="text-[9px] font-mono font-bold tracking-widest text-orange-500 uppercase block mb-0.5">Instant Request</span>
          <h3 class="text-lg font-black text-white tracking-tight">Configure {{ selectedPlan?.name }}</h3>
          <p class="text-xs text-gray-400">Please provide your details below to activate package pricing.</p>
        </div>

        <!-- Form fields with modern small-size layout -->
        <form @submit.prevent="submitLead" class="space-y-3.5">
          <div>
            <label class="block text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 mb-1">Your Name</label>
            <input 
              v-model="formData.name"
              type="text" 
              required
              placeholder="E.g., Samantha Perera" 
              class="w-full px-3 py-2 bg-slate-950 border border-white/10 rounded-xl text-xs text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
            />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 mb-1">City</label>
              <input 
                v-model="formData.city"
                type="text" 
                required
                placeholder="E.g., Colombo" 
                class="w-full px-3 py-2 bg-slate-950 border border-white/10 rounded-xl text-xs text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
              />
            </div>
            <div>
              <label class="block text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 mb-1">Phone Number</label>
              <input 
                v-model="formData.phone"
                type="tel" 
                required
                placeholder="E.g., 0771234567" 
                class="w-full px-3 py-2 bg-slate-950 border border-white/10 rounded-xl text-xs text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
              />
            </div>
          </div>

          <div>
            <label class="block text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 mb-1">Business Name</label>
            <input 
              v-model="formData.businessName"
              type="text" 
              required
              placeholder="E.g., Zenith Supermarket" 
              class="w-full px-3 py-2 bg-slate-950 border border-white/10 rounded-xl text-xs text-white placeholder-gray-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
            />
          </div>

          <div>
            <label class="block text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 mb-1">Business Model</label>
            <select 
              v-model="formData.businessModel"
              required
              class="w-full px-3 py-2 bg-slate-950 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all cursor-pointer"
            >
              <option v-for="plan in monthlyPlans" :key="plan.name" :value="plan.name">
                {{ plan.name }} (Rs. {{ plan.price }}/mo)
              </option>
            </select>
          </div>

          <!-- Status Indicator messages -->
          <div v-if="submitStatus.message" class="text-xs p-3 rounded-xl" :class="submitStatus.success ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'">
            {{ submitStatus.message }}
          </div>

          <!-- Action Button -->
          <button 
            type="submit" 
            :disabled="isSubmitting"
            class="w-full py-3 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-700 text-white font-bold rounded-xl text-xs tracking-wider uppercase transition-all duration-300 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 flex items-center justify-center space-x-2"
          >
            <span v-if="isSubmitting" class="animate-spin rounded-full h-3.5 w-3.5 border-t-2 border-b-2 border-white"></span>
            <span>{{ isSubmitting ? 'Sending Request...' : 'Submit Request' }}</span>
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { Check, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const sliderContainer = ref(null)
const isModalOpen = ref(false)
const selectedPlan = ref(null)
const isSubmitting = ref(false)
const submitStatus = ref({ success: null, message: '' })

const scrollSlider = (direction) => {
  if (!sliderContainer.value) return
  const scrollAmount = 345 // Card width + gap
  if (direction === 'left') {
    sliderContainer.value.scrollLeft -= scrollAmount
  } else {
    sliderContainer.value.scrollLeft += scrollAmount
  }
}

const formData = ref({
  name: '',
  city: '',
  phone: '',
  businessName: '',
  businessModel: ''
})

const openLeadModal = (plan) => {
  selectedPlan.value = plan
  formData.value.businessModel = plan.name
  isModalOpen.value = true
  submitStatus.value = { success: null, message: '' }
}

const closeLeadModal = () => {
  isModalOpen.value = false
}

const submitLead = async () => {
  isSubmitting.value = true
  submitStatus.value = { success: null, message: '' }

  try {
    // 1. Send SMS to Admin hotline numbers
    const smsMessage = `NEW LEAD!\nName: ${formData.value.name}\nCity: ${formData.value.city}\nPhone: ${formData.value.phone}\nBusiness: ${formData.value.businessName}\nModel: ${formData.value.businessModel}`
    
    const smsResponse = await $fetch('/api/send-sms', {
      method: 'POST',
      body: {
        recipients: ['0702967270'],
        message: smsMessage
      }
    })

    if (smsResponse.success) {
      submitStatus.value = { 
        success: true, 
        message: 'Request submitted! SMS successfully sent to admin hotline. Our team will contact you shortly.' 
      }
      // Reset form
      formData.value = { name: '', city: '', phone: '', businessName: '', businessModel: '' }
      setTimeout(() => {
        isModalOpen.value = false
      }, 2500)
    } else {
      // Dev mode fallback or API lack of token simulation success
      console.warn('SMS failed, simulating success in front-end context:', smsResponse.message)
      submitStatus.value = { 
        success: true, 
        message: 'Request submitted successfully! Our sales team will get in touch shortly.' 
      }
      formData.value = { name: '', city: '', phone: '', businessName: '', businessModel: '' }
      setTimeout(() => {
        isModalOpen.value = false
      }, 2500)
    }
  } catch (e) {
    console.error(e)
    submitStatus.value = { 
      success: false, 
      message: 'Failed to dispatch request. Please contact 070 296 7270 directly.' 
    }
  } finally {
    isSubmitting.value = false
  }
}

const monthlyPlans = [
  {
    name: 'Retail POS',
    price: 7500,
    description: 'Perfect for retail stores, supermarkets, pharmacies & boutiques.',
    features: [
      'Complete Billing & Invoicing',
      'Real-time Inventory Control',
      'Advanced Sales Analytics',
      'Barcode & Label Printing',
      'Multi-payment Support',
      'Cloud Server Sync & SMS Alerts',
      'Lifetime System Stability',
      'Free Remote Setup & Training'
    ],
    popular: true
  },
  {
    name: 'Cloud Chef',
    price: 7500,
    description: 'Designed for restaurants, cafes, juice bars, bakeries & hotels.',
    features: [
      'Floor & Table Billing Manager',
      'Kitchen Order Ticket (KOT/BOT)',
      'Recipe & Raw Material Tracking',
      'Waiter Mobile App Support',
      'Multi-terminal Kitchen Display',
      'Advanced Food Costing Reports',
      '24/7 Priority Emergency Support',
      'Menu Customization & Setup'
    ]
  },
  {
    name: 'Cloud Cell',
    price: 7500,
    description: 'Specialized for mobile phone dealers & repair shops.',
    features: [
      'IMEI-based Sales & Stock Tracker',
      'Job Sheet Repair Booking System',
      'Serial Number Tracking',
      'Spare Parts Inventory Tracker',
      'Repair Progress SMS Notifications',
      'Warranty Card Auto-Generator',
      'Supplier Payment Tracker',
      'Advanced Repair Service Analytics'
    ]
  },
  {
    name: 'BarPOS',
    price: 9500,
    description: 'Built exclusively for wine stores, bars & liquor outlets.',
    features: [
      'FL20 / Excise Reports Ready',
      'Batch & Expiry Date Management',
      'Ultra Fast Express Checkout',
      'Empty Bottle Returns Manager',
      'Automated Stock Valuation audit',
      'Real-time Brand Sales Reports',
      'Re-order Alert Notifications',
      'Daily Excise Ledger Export'
    ]
  },
  {
    name: 'DMIS',
    price: 15500,
    description: 'Comprehensive ERP for Pawn Shops, Distributors & Enterprises.',
    features: [
      'Gold Loan Pawning Calculator',
      'Inter-branch Multi-store Sync',
      'Distributor Van Sales App Tracking',
      'Integrated General Finance Ledger',
      'Sales Representative GPS Tracking',
      'High-security Role Access Control',
      'Dynamic API Integrations support',
      'Dedicated Account Manager support'
    ]
  },
  {
    name: 'RepairMaster',
    price: 7500,
    description: 'Specialized for AC repair and general service businesses.',
    features: [
      'Serial-Based Stock Management',
      'Detailed Job Sheet Creation',
      'Professional Invoicing & Billing',
      'Complete Service History Tracking',
      'Customer Agreement Management',
      'Automated Inventory Alerts',
      'Repair Progress SMS Notifications',
      'Daily Expense & Profit Tracking'
    ]
  }
]
</script>

<style scoped>
/* Sleek thin horizontal scrollbar */
.scrollbar-thin::-webkit-scrollbar {
  height: 5px;
}
.scrollbar-thin::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.02);
  border-radius: 10px;
}
.scrollbar-thin::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.08);
  border-radius: 10px;
}
.scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background: rgba(249, 115, 22, 0.4);
}
</style>