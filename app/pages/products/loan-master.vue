<template>
  <div class="pt-20">
    <!-- Custom Hero Section -->
    <div class="relative bg-gradient-to-br from-[#0F3F7A] to-blue-900 overflow-hidden min-h-[90vh] flex items-center justify-center">
      <!-- Background Patterns -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>
      <div class="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#2A9D45] rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-pulse"></div>
      <div class="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-blue-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-30"></div>
      
      <div class="container-custom relative z-10 py-12 md:py-20">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="text-white scroll-animate scroll-animate-initial">
            <div class="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full mb-6 backdrop-blur-md border border-white/20">
              <Banknote class="w-5 h-5 text-[#2A9D45]" />
              <span class="text-sm font-semibold tracking-wider">LENDING & PAWNING SOLUTION</span>
            </div>
            
            <h1 class="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Master Your <br/>
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#2A9D45] to-green-400">Lending Business</span>
            </h1>
            
            <p class="text-xl md:text-2xl text-blue-100 mb-10 max-w-2xl font-light leading-relaxed">
              The ultimate software for managing micro-loans and pawning centers. Automate your operations, secure your data, and scale your profits.
            </p>
            
            <div class="flex flex-wrap gap-4">
              <button @click="requestDemo" class="px-8 py-4 bg-[#2A9D45] hover:bg-green-600 text-white rounded-xl font-bold transition-all transform hover:-translate-y-1 shadow-lg shadow-[#2A9D45]/40 flex items-center">
                Get Started Now <ArrowRight class="ml-2 w-5 h-5" />
              </button>
              <NuxtLink to="/contact" class="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl font-bold transition-all backdrop-blur-md">
                Talk to Sales
              </NuxtLink>
            </div>
          </div>
          
          <div class="relative scroll-animate scroll-animate-initial">
            <div class="absolute inset-0 bg-gradient-to-tr from-[#2A9D45] to-[#0F3F7A] rounded-3xl transform rotate-3 scale-105 opacity-30 blur-2xl"></div>
            <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80" alt="LoanMaster Cash Management" class="relative rounded-3xl shadow-2xl border border-white/20 object-cover h-[500px] w-full" />
            
            <!-- Floating Elements -->
            <div class="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center space-x-4 border border-gray-100 animate-bounce-slow">
              <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Percent class="w-6 h-6 text-[#2A9D45]" />
              </div>
              <div>
                <p class="text-sm text-gray-500 font-semibold">Platform Fee</p>
                <p class="text-xl font-black text-[#0F3F7A]">Only 1%</p>
              </div>
            </div>

            <div class="absolute -top-6 -right-6 bg-white p-4 rounded-xl shadow-xl flex items-center space-x-4 border border-gray-100 animate-bounce-slow" style="animation-delay: 1s;">
              <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <ShieldCheck class="w-6 h-6 text-[#0F3F7A]" />
              </div>
              <div>
                <p class="text-sm text-gray-500 font-semibold">Security</p>
                <p class="text-xl font-black text-[#2A9D45]">100% Secured</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Bottom wave -->
      <div class="absolute bottom-0 w-full overflow-hidden leading-none z-10">
        <svg class="relative block w-full h-[50px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C89.71,111.45,166.4,107.41,250.11,88.12Z" class="fill-white"></path>
        </svg>
      </div>
    </div>
    
    <!-- Stats Banner -->
    <div class="bg-white py-12 border-b border-gray-100 relative z-20 -mt-2">
      <div class="container-custom">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="text-center">
            <h4 class="text-4xl font-black text-[#0F3F7A] mb-2">0%</h4>
            <p class="text-gray-500 font-medium uppercase tracking-wider text-sm">Monthly Fixed Fee</p>
          </div>
          <div class="text-center">
            <h4 class="text-4xl font-black text-[#2A9D45] mb-2">1%</h4>
            <p class="text-gray-500 font-medium uppercase tracking-wider text-sm">Platform Fee</p>
          </div>
          <div class="text-center">
            <h4 class="text-4xl font-black text-[#0F3F7A] mb-2">24/7</h4>
            <p class="text-gray-500 font-medium uppercase tracking-wider text-sm">Technical Support</p>
          </div>
          <div class="text-center">
            <h4 class="text-4xl font-black text-[#2A9D45] mb-2">100%</h4>
            <p class="text-gray-500 font-medium uppercase tracking-wider text-sm">Compliance</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Quote Section -->
    <ProductQuickQuote product-name="LoanMaster" />
    
    <!-- Detailed Features Section -->
    <ProductDetailedFeatures />
    
    <!-- Operations Section -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16 scroll-animate scroll-animate-initial">
          <h2 class="text-3xl md:text-5xl font-bold text-[#0F3F7A] mb-4">
            Complete Micro Loan & Pawning Operations
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Manage every aspect of your lending business with precision, automation, and total security.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow border border-gray-100 scroll-animate scroll-animate-initial group">
            <div class="w-20 h-20 bg-blue-50 group-hover:bg-[#0F3F7A] rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors duration-300 transform group-hover:rotate-6">
              <Banknote class="h-10 w-10 text-[#0F3F7A] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Micro Loan Tracking</h3>
            <p class="text-gray-600 leading-relaxed">Full lifecycle management from initial assessment to final settlement with detailed client records and credit scoring.</p>
          </div>

          <div class="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow border border-gray-100 scroll-animate scroll-animate-initial group">
            <div class="w-20 h-20 bg-green-50 group-hover:bg-[#2A9D45] rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors duration-300 transform group-hover:-rotate-6">
              <Gem class="h-10 w-10 text-[#2A9D45] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Pawning Management</h3>
            <p class="text-gray-600 leading-relaxed">Dedicated modules for highly-accurate jewelry valuation, secured loan management, and automated auction tracking.</p>
          </div>

          <div class="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow border border-gray-100 scroll-animate scroll-animate-initial group lg:col-start-2 lg:col-span-1 xl:col-start-auto xl:col-span-1">
            <div class="w-20 h-20 bg-blue-50 group-hover:bg-[#0F3F7A] rounded-2xl flex items-center justify-center mx-auto mb-6 transition-colors duration-300 transform group-hover:rotate-6">
              <Calculator class="h-10 w-10 text-[#0F3F7A] group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-3">Automated Interests</h3>
            <p class="text-gray-600 leading-relaxed">Instant interest calculations with flexible rate structures, compound interest support, and automated penalties.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section class="section-padding bg-white relative overflow-hidden">
      <!-- Decorative background elements -->
      <div class="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-green-50 to-white pointer-events-none"></div>
      
      <div class="container-custom relative z-10">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div class="scroll-animate scroll-animate-initial">
            <h2 class="text-3xl md:text-5xl font-extrabold text-[#0F3F7A] mb-6 leading-tight">
              Simple & Transparent <br/>
              <span class="text-[#2A9D45]">Performance Pricing</span>
            </h2>
            <p class="text-xl text-gray-600 mb-8 leading-relaxed">
              Grow your business with absolutely NO fixed monthly software costs. Our success is tied directly to your success.
            </p>
            
            <ul class="space-y-5 mb-10">
              <li class="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div class="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-4 flex-shrink-0">
                  <Check class="h-5 w-5 text-[#2A9D45]" />
                </div>
                <span class="text-lg text-gray-800 font-medium">Full access to all micro-loan features</span>
              </li>
              <li class="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div class="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-4 flex-shrink-0">
                  <Check class="h-5 w-5 text-[#2A9D45]" />
                </div>
                <span class="text-lg text-gray-800 font-medium">Complete pawning management tools</span>
              </li>
              <li class="flex items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
                  <Check class="h-5 w-5 text-[#0F3F7A]" />
                </div>
                <span class="text-lg text-gray-800 font-medium">Free system updates & maintenance</span>
              </li>
            </ul>
          </div>

          <div class="scroll-animate scroll-animate-initial md:px-12 lg:px-8">
            <div class="bg-gradient-to-br from-[#0F3F7A] to-blue-900 p-1 rounded-3xl shadow-xl relative max-w-sm mx-auto">
              <div class="absolute -top-4 -right-4 w-16 h-16 bg-[#2A9D45] rounded-full flex items-center justify-center text-white font-bold text-xs text-center leading-tight shadow-xl z-20 animate-pulse">
                Best<br/>Value
              </div>
              <div class="bg-white rounded-[23px] p-6 relative overflow-hidden">
                <!-- Background decoration inside card -->
                <div class="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full pointer-events-none"></div>
                
                <div class="text-center relative z-10 mt-2">
                  <div class="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-[#2A9D45] rounded-full mb-6 shadow-inner">
                    <Percent class="w-8 h-8" />
                  </div>
                  <h3 class="text-xl font-bold text-gray-400 uppercase tracking-widest mb-2">Platform Fee</h3>
                  <div class="mb-6 flex justify-center items-end gap-2">
                    <span class="text-6xl font-black text-[#0F3F7A] leading-none">1%</span>
                  </div>
                  <p class="text-base text-gray-600 mb-6 border-t border-b border-gray-100 py-4">
                    Calculated only on the customer's <strong class="text-[#2A9D45]">total interest</strong>. You pay zero fixed fees.
                  </p>

                  <NuxtLink 
                    to="/contact" 
                    class="block w-full text-center py-3 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-[#2A9D45] to-green-500 hover:from-green-600 hover:to-[#2A9D45] transition-all duration-300 transform hover:scale-[1.02] shadow-md shadow-green-500/30"
                  >
                    Start Using LoanMaster
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Demo Request Section -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div class="text-center scroll-animate scroll-animate-initial">
          <div class="bg-gradient-to-r from-[#0F3F7A] to-blue-900 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden">
            <!-- Decorative circles -->
            <div class="absolute top-0 right-0 w-64 h-64 bg-[#2A9D45] rounded-full mix-blend-multiply opacity-50 blur-3xl translate-x-1/2 -translate-y-1/2"></div>
            <div class="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply opacity-50 blur-3xl -translate-x-1/2 translate-y-1/2"></div>
            
            <div class="relative z-10">
              <h2 class="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
                Modernize Your Lending Operations
              </h2>
              <p class="text-xl mb-12 max-w-3xl mx-auto text-blue-100 font-light leading-relaxed">
                See how LoanMaster can transform your micro-loan and pawning business with intelligent, automated digital management.
              </p>
              
              <div class="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
                <button 
                  @click="requestDemo"
                  class="bg-[#2A9D45] text-white hover:bg-green-500 font-bold py-4 px-10 rounded-2xl transition-all duration-300 transform hover:-translate-y-1 shadow-xl shadow-[#2A9D45]/30 flex items-center text-lg"
                >
                  Request a Demo
                  <ArrowRight class="ml-3 w-6 h-6" />
                </button>
                <NuxtLink 
                  to="/contact" 
                  class="border-2 border-white/30 text-white hover:bg-white hover:text-[#0F3F7A] font-bold py-4 px-10 rounded-2xl transition-all duration-300 transform hover:-translate-y-1 flex items-center text-lg"
                >
                  Contact Our Team
                </NuxtLink>
              </div>

              <div class="flex flex-wrap items-center justify-center gap-6 text-lg font-medium">
                <div class="flex items-center space-x-3 bg-white/10 px-6 py-3 rounded-2xl backdrop-blur-md border border-white/10">
                  <Phone class="h-5 w-5 text-[#2A9D45]" />
                  <span>070 296 7270</span>
                </div>
                <div class="flex items-center space-x-3 bg-white/10 px-6 py-3 rounded-2xl backdrop-blur-md border border-white/10">
                  <Phone class="h-5 w-5 text-[#2A9D45]" />
                  <span>025 226 4723</span>
                </div>
                <div class="flex items-center space-x-3 bg-white/10 px-6 py-3 rounded-2xl backdrop-blur-md border border-white/10">
                  <Mail class="h-5 w-5 text-[#2A9D45]" />
                  <span>info@posmasters.lk</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- CTA Section -->
    <ProductCta product-name="LoanMaster" />
  </div>
</template>

<script setup>
import { 
  Banknote, Gem, Calculator, FileText, BarChart3, Phone, Mail, Check, Percent, CheckCircle2, ArrowRight, Activity, Users, ShieldCheck
} from 'lucide-vue-next'

// SEO
useHead({
  title: 'LoanMaster - Micro Loan & Pawning Software | POS Masters',
  meta: [
    { 
      name: 'description', 
      content: 'LoanMaster by POS Masters - Complete micro-loan and pawning center management software. No fixed monthly fee - only 1% platform fee on interest.' 
    },
    { 
      name: 'keywords', 
      content: 'micro loan software, pawning management system Sri Lanka, lending software, no fixed fee software, jewelry valuation' 
    }
  ]
})

const requestDemo = () => {
  alert('LoanMaster demo request submitted! Our team will contact you soon.')
}

</script>
