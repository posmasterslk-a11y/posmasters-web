<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <ProductHero 
      product-name="PawningMaster"
      tagline="Pawning Center Management System"
      description="Specialized software for pawning centers with comprehensive jewelry valuation, loan management, interest calculations, redemption tracking, and compliance management. Complete solution for pawn shops in Sri Lanka."
      :icon="Gem"
      hero-image="https://images.pexels.com/photos/1232931/pexels-photo-1232931.jpeg?auto=compress&cs=tinysrgb&w=800"
    />
    
    <!-- Quick Quote Section -->
    <ProductQuickQuote product-name="PawningMaster" />
    
    <!-- Detailed Features Section -->
    <ProductDetailedFeatures />
    
    <!-- Features Section -->
    <ProductFeatures :features="pawningFeatures" />
    
    <!-- Pawning Operations -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16 scroll-animate scroll-animate-initial">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Complete Pawning Operations Management
          </h2>
          <p class="text-xl text-gray-600">
            Manage every aspect of your pawning business with precision and regulatory compliance
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="card p-6 text-center scroll-animate scroll-animate-initial">
            <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gem class="h-8 w-8 text-yellow-600" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Advanced Jewelry Valuation</h3>
            <p class="text-gray-600 text-sm">Accurate jewelry assessment, valuation with detailed records, and photo documentation</p>
          </div>

          <div class="card p-6 text-center scroll-animate scroll-animate-initial">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign class="h-8 w-8 text-green-600" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Complete Loan Management</h3>
            <p class="text-gray-600 text-sm">Full loan lifecycle management from application to settlement with automated processes</p>
          </div>

          <div class="card p-6 text-center scroll-animate scroll-animate-initial">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calculator class="h-8 w-8 text-blue-600" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Smart Interest Calculations</h3>
            <p class="text-gray-600 text-sm">Automated interest calculations with flexible rate structures and compound interest support</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="text-center mb-16 scroll-animate scroll-animate-initial">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pawning Center Pricing
          </h2>
          <p class="text-xl text-gray-600">
            Specialized pricing for comprehensive pawning center management
          </p>
        </div>

        <div class="max-w-4xl mx-auto">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <!-- Monthly Plan -->
            <div class="card p-8 scroll-animate scroll-animate-initial">
              <div class="text-center mb-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Monthly Plan</h3>
                <div class="mb-4">
                  <span class="text-4xl font-bold text-yellow-600">Rs 12,500</span>
                  <span class="text-gray-600">/month</span>
                </div>
                <p class="text-gray-600">Perfect for getting started</p>
              </div>

              <ul class="space-y-3 mb-8">
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">All PawningMaster features included</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Jewelry valuation system</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Loan management & tracking</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Interest calculations</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">24/7 technical support</span>
                </li>
              </ul>

              <NuxtLink 
                to="/contact" 
                class="w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 bg-gray-100 hover:bg-gray-200 text-gray-900"
              >
                Get Started Monthly
              </NuxtLink>
            </div>

            <!-- Annual Plan -->
            <div class="card p-8 relative scroll-animate scroll-animate-initial">
              <div class="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span class="bg-yellow-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Save Rs 20,000
                </span>
              </div>
              
              <div class="text-center mb-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Annual Plan</h3>
                <div class="mb-4">
                  <span class="text-4xl font-bold text-yellow-600">Rs 130,000</span>
                  <span class="text-gray-600">/year</span>
                </div>
                <p class="text-gray-600">Best value for pawning centers</p>
                <p class="text-sm text-green-600 font-semibold">Save Rs 20,000 compared to monthly!</p>
              </div>

              <ul class="space-y-3 mb-8">
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">All PawningMaster features included</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Priority support & assistance</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Advanced compliance reporting</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Custom feature development</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Free comprehensive training</span>
                </li>
              </ul>

              <NuxtLink 
                to="/contact" 
                class="w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 bg-yellow-600 hover:bg-yellow-700 text-white shadow-lg hover:shadow-xl"
              >
                Get Started Annual
              </NuxtLink>
            </div>
          </div>

          <!-- Pricing Comparison -->
          <div class="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-8 text-center scroll-animate scroll-animate-initial">
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Annual vs Monthly Savings</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p class="text-lg text-gray-600 mb-2">Monthly Total (12 months)</p>
                <p class="text-3xl font-bold text-gray-700">Rs 150,000</p>
              </div>
              <div class="flex items-center justify-center">
                <ArrowRight class="h-8 w-8 text-gray-400" />
              </div>
              <div>
                <p class="text-lg text-gray-600 mb-2">Annual Payment</p>
                <p class="text-3xl font-bold text-yellow-600">Rs 130,000</p>
                <div class="bg-green-400 text-green-900 px-3 py-1 rounded-full text-sm font-semibold inline-block mt-2">
                  Save Rs 20,000!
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
          <div class="bg-gradient-to-r from-yellow-600 to-yellow-700 rounded-2xl p-8 text-white">
            <h2 class="text-3xl md:text-4xl font-bold mb-4">
              Transform Your Pawning Business
            </h2>
            <p class="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              See how PawningMaster can modernize your pawning operations with digital valuation and loan management.
            </p>
            
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button 
                @click="requestDemo"
                class="bg-white text-yellow-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Request Pawning Demo
              </button>
              <NuxtLink 
                to="/contact" 
                class="border-2 border-white text-white hover:bg-white hover:text-yellow-600 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Contact Pawning Specialist
              </NuxtLink>
            </div>

            <div class="flex flex-col md:flex-row items-center justify-center gap-8 text-lg">
              <div class="flex items-center space-x-2">
                <Phone class="h-5 w-5" />
                <span>0702967270</span>
              </div>
              <div class="flex items-center space-x-2">
                <Phone class="h-5 w-5" />
                <span>025 2264 723</span>
              </div>
              <div class="flex items-center space-x-2">
                <Mail class="h-5 w-5" />
                <span>info@posmasters.lk</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- CTA Section -->
    <ProductCta product-name="PawningMaster" />
  </div>
</template>

<script setup>
import { 
  Gem, DollarSign, Calculator, FileText, Clock, BarChart3, Phone, Mail, Check, ArrowRight
} from 'lucide-vue-next'

// SEO
useHead({
  title: 'PawningMaster - Pawning Center Management Software Sri Lanka | POS Masters',
  meta: [
    { 
      name: 'description', 
      content: 'PawningMaster by POS Masters - Complete pawning center management software with jewelry valuation, loan management, interest calculations. Rs 12,500/month, Rs 130,000/year. Call 0702967270, 025 2264 723' 
    },
    { 
      name: 'keywords', 
      content: 'pawning center software Sri Lanka, jewelry valuation system, loan management software, pawn shop POS, interest calculation system, redemption tracking' 
    }
  ]
})

const requestDemo = () => {
  alert('Pawning demo request submitted! Our team will contact you within 24 hours to schedule your personalized PawningMaster demonstration.')
}

const pawningFeatures = [
  {
    title: 'Advanced Jewelry Valuation',
    icon: Gem,
    description: 'Accurate jewelry assessment and valuation with detailed documentation and photo records'
  },
  {
    title: 'Complete Loan Management',
    icon: DollarSign,
    description: 'Full loan lifecycle management from application to settlement with automated workflows'
  },
  {
    title: 'Smart Interest Calculations',
    icon: Calculator,
    description: 'Automated interest calculations with flexible rate structures and compound interest support'
  },
  {
    title: 'Redemption Tracking',
    icon: FileText,
    description: 'Track redemption dates, send automated reminders, and manage redemption processes'
  },
  {
    title: 'Auction Management',
    icon: Clock,
    description: 'Manage auctions for unredeemed items with proper documentation and legal compliance'
  },
  {
    title: 'Compliance Reports',
    icon: BarChart3,
    description: 'Generate compliance reports for regulatory requirements and business analytics'
  }
]
</script>