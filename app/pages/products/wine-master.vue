<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <ProductHero 
      product-name="WineMaster"
      tagline="Bar & Wine Store Management System"
      description="Specialized POS software for bars and wine stores with comprehensive empty bottle management, bottle supplier management, EXCISE reporting, tax compliance, and complete beverage retail operations. Perfect for bars, wine shops, and liquor stores in Sri Lanka."
      :icon="Wine"
      hero-image="https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=800"
    />
    
    <!-- Quick Quote Section -->
    <ProductQuickQuote product-name="WineMaster" />
    
    <!-- Core Features Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Complete Bar & Wine Store Management
          </h2>
          <p class="text-xl text-gray-600">
            Everything you need to run your bar or wine store efficiently with specialized features
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="(feature, index) in coreFeatures" 
            :key="feature.title"
            class="card p-6"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="flex items-start space-x-4">
              <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <component :is="feature.icon" class="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 mb-2">{{ feature.title }}</h4>
                <p class="text-sm text-gray-600">{{ feature.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Specialized Bar & Wine Features -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Specialized Bar & Wine Store Features
          </h2>
          <p class="text-xl text-gray-600">
            Advanced features designed specifically for beverage retail and bar operations
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(feature, index) in specializedFeatures" 
            :key="feature.title"
            class="card p-6 text-center"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <component :is="feature.icon" class="h-6 w-6 text-red-600" />
            </div>
            <h4 class="font-semibold text-gray-900 mb-2">{{ feature.title }}</h4>
            <p class="text-sm text-gray-600">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Empty Bottle & Supplier Management -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Advanced Bottle & Supplier Management
          </h2>
          <p class="text-xl text-gray-600">
            Comprehensive management of bottles, suppliers, and beverage inventory
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div class="space-y-6">
            <h3 class="text-2xl font-bold text-gray-900">Smart Bottle Management</h3>
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check class="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Empty Bottle Management</h4>
                  <p class="text-gray-600 text-sm">Track empty bottles, returns, deposits, and recycling with automated calculations</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check class="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Bottle Supplier Management</h4>
                  <p class="text-gray-600 text-sm">Comprehensive supplier database with pricing, delivery schedules, and payment terms</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check class="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Inventory Tracking</h4>
                  <p class="text-gray-600 text-sm">Real-time tracking of full bottles, empty bottles, and bottle deposits</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check class="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Deposit Management</h4>
                  <p class="text-gray-600 text-sm">Automated bottle deposit calculations and customer refund management</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <img 
              src="https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg?auto=compress&cs=tinysrgb&w=600" 
              alt="Bottle Management System" 
              class="w-full h-auto rounded-xl shadow-lg"
            />
          </div>
        </div>

        <!-- Bottle Management Features -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="card p-6 text-center">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Package class="h-6 w-6 text-blue-600" />
            </div>
            <h4 class="font-semibold text-gray-900 mb-2">Empty Bottles</h4>
            <p class="text-gray-600 text-sm">Track and manage empty bottle returns</p>
          </div>

          <div class="card p-6 text-center">
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users class="h-6 w-6 text-green-600" />
            </div>
            <h4 class="font-semibold text-gray-900 mb-2">Suppliers</h4>
            <p class="text-gray-600 text-sm">Comprehensive supplier management</p>
          </div>

          <div class="card p-6 text-center">
            <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <DollarSign class="h-6 w-6 text-yellow-600" />
            </div>
            <h4 class="font-semibold text-gray-900 mb-2">Deposits</h4>
            <p class="text-gray-600 text-sm">Automated deposit calculations</p>
          </div>

          <div class="card p-6 text-center">
            <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <BarChart3 class="h-6 w-6 text-red-600" />
            </div>
            <h4 class="font-semibold text-gray-900 mb-2">Analytics</h4>
            <p class="text-gray-600 text-sm">Bottle movement and supplier reports</p>
          </div>
        </div>
      </div>
    </section>

    <!-- EXCISE Reporting & Compliance -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            EXCISE Reporting & Tax Compliance
          </h2>
          <p class="text-xl text-gray-600">
            Comprehensive tax reporting and regulatory compliance for beverage businesses
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img 
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600" 
              alt="EXCISE Reporting" 
              class="w-full h-auto rounded-xl shadow-lg"
            />
          </div>
          <div class="space-y-6">
            <h3 class="text-2xl font-bold text-gray-900">Advanced Tax & Compliance Features</h3>
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check class="h-4 w-4 text-red-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">EXCISE Report Generation</h4>
                  <p class="text-gray-600 text-sm">Automated EXCISE tax reports with detailed beverage sales and tax calculations</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check class="h-4 w-4 text-red-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Tax Compliance Management</h4>
                  <p class="text-gray-600 text-sm">Ensure compliance with local alcohol and beverage tax regulations</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check class="h-4 w-4 text-red-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Regulatory Documentation</h4>
                  <p class="text-gray-600 text-sm">Generate required documentation for government submissions and audits</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check class="h-4 w-4 text-red-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Automated Tax Calculations</h4>
                  <p class="text-gray-600 text-sm">Real-time tax calculations based on current rates and regulations</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Compliance Features -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card p-6 text-center">
            <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText class="h-8 w-8 text-red-600" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">EXCISE Reports</h3>
            <p class="text-gray-600 text-sm">Automated generation of EXCISE tax reports for government submission</p>
          </div>

          <div class="card p-6 text-center">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield class="h-8 w-8 text-blue-600" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Compliance Tracking</h3>
            <p class="text-gray-600 text-sm">Monitor compliance status and regulatory requirements</p>
          </div>

          <div class="card p-6 text-center">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calculator class="h-8 w-8 text-green-600" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">Tax Calculations</h3>
            <p class="text-gray-600 text-sm">Automated tax calculations with current rates and regulations</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Target Businesses -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Perfect For These Businesses
          </h2>
          <p class="text-xl text-gray-600">
            WineMaster is specifically designed for beverage retail and hospitality businesses
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div 
            v-for="(business, index) in targetBusinesses" 
            :key="business.name"
            class="card p-6 text-center"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="w-16 h-16 bg-gradient-to-br from-purple-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <component :is="business.icon" class="h-8 w-8 text-white" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ business.name }}</h3>
            <p class="text-gray-600 text-sm mb-3">{{ business.description }}</p>
            <div class="space-y-1">
              <div v-for="feature in business.features" :key="feature" class="text-xs text-gray-600">
                • {{ feature }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Bar & Wine Store Pricing
          </h2>
          <p class="text-xl text-gray-600">
            Specialized pricing for comprehensive beverage business management
          </p>
        </div>

        <div class="max-w-4xl mx-auto">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <!-- Monthly Plan -->
            <div class="card p-8">
              <div class="text-center mb-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Monthly Plan</h3>
                <div class="mb-4">
                  <span class="text-4xl font-bold text-purple-600">Rs 8,500</span>
                  <span class="text-gray-600">/month</span>
                </div>
                <p class="text-gray-600">Perfect for getting started</p>
              </div>

              <ul class="space-y-3 mb-8">
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">All WineMaster features included</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Empty bottle management</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Bottle supplier management</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">EXCISE reporting</span>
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
            <div class="card p-8 relative">
              <div class="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span class="bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Save Rs 12,000
                </span>
              </div>
              
              <div class="text-center mb-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Annual Plan</h3>
                <div class="mb-4">
                  <span class="text-4xl font-bold text-purple-600">Rs 90,000</span>
                  <span class="text-gray-600">/year</span>
                </div>
                <p class="text-gray-600">Best value for bars & wine stores</p>
                <p class="text-sm text-green-600 font-semibold">Save Rs 12,000 compared to monthly!</p>
              </div>

              <ul class="space-y-3 mb-8">
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">All WineMaster features included</span>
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
                class="w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 bg-purple-600 hover:bg-purple-700 text-white shadow-lg hover:shadow-xl"
              >
                Get Started Annual
              </NuxtLink>
            </div>
          </div>

          <!-- Pricing Comparison -->
          <div class="bg-gradient-to-r from-purple-50 to-red-50 rounded-2xl p-8 text-center">
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Annual vs Monthly Savings</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p class="text-lg text-gray-600 mb-2">Monthly Total (12 months)</p>
                <p class="text-3xl font-bold text-gray-700">Rs 102,000</p>
              </div>
              <div class="flex items-center justify-center">
                <ArrowRight class="h-8 w-8 text-gray-400" />
              </div>
              <div>
                <p class="text-lg text-gray-600 mb-2">Annual Payment</p>
                <p class="text-3xl font-bold text-purple-600">Rs 90,000</p>
                <div class="bg-green-400 text-green-900 px-3 py-1 rounded-full text-sm font-semibold inline-block mt-2">
                  Save Rs 12,000!
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Demo Request Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="text-center">
          <div class="bg-gradient-to-r from-purple-600 to-red-600 rounded-2xl p-8 text-white">
            <h2 class="text-3xl md:text-4xl font-bold mb-4">
              Elevate Your Bar & Wine Business
            </h2>
            <p class="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              See how WineMaster can enhance your bar or wine store operations with bottle management, supplier tracking, and EXCISE compliance.
            </p>
            
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button 
                @click="requestDemo"
                class="bg-white text-purple-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Request Bar/Wine Demo
              </button>
              <NuxtLink 
                to="/contact" 
                class="border-2 border-white text-white hover:bg-white hover:text-purple-600 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Contact Beverage Specialist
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

    <!-- Success Stories -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Bar & Wine Store Success Stories
          </h2>
          <p class="text-xl text-gray-600">
            Real businesses transforming their operations with WineMaster
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(story, index) in successStories" 
            :key="story.business"
            class="card p-6"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="flex items-center space-x-4 mb-4">
              <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <component :is="story.icon" class="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-900">{{ story.business }}</h4>
                <p class="text-sm text-gray-600">{{ story.type }} • {{ story.location }}</p>
              </div>
            </div>
            <p class="text-gray-600 text-sm mb-4">{{ story.description }}</p>
            <div class="bg-green-50 rounded-lg p-3">
              <p class="text-green-700 text-sm font-semibold">{{ story.result }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- CTA Section -->
    <ProductCta product-name="WineMaster" />
  </div>
</template>

<script setup>
import { 
  Wine, Package, Users, DollarSign, BarChart3, FileText, Shield, Calculator,
  Check, Phone, Mail, ArrowRight, Building, Coffee, Utensils
} from 'lucide-vue-next'

// SEO
useHead({
  title: 'WineMaster - Bar & Wine Store POS Software Sri Lanka | POS Masters',
  meta: [
    { 
      name: 'description', 
      content: 'WineMaster by POS Masters - Specialized bar & wine store POS software with empty bottle management, supplier management, EXCISE reporting, tax compliance. Rs 8500/month, Rs 90000/year. Call 0702967270, 025 2264 723' 
    },
    { 
      name: 'keywords', 
      content: 'bar POS software Sri Lanka, wine store management, empty bottle management, bottle supplier management, EXCISE report, liquor store software, beverage retail POS, bar management system' 
    }
  ]
})

const requestDemo = () => {
  alert('Bar/Wine demo request submitted! Our team will contact you within 24 hours to schedule your personalized WineMaster demonstration for your bar or wine store.')
}

const coreFeatures = [
  {
    title: 'Invoicing',
    icon: FileText,
    description: 'Professional invoicing with customizable templates and automated billing'
  },
  {
    title: 'GRN (Goods Received Note)',
    icon: Package,
    description: 'Track incoming inventory with detailed receiving documentation'
  },
  {
    title: 'Stock Management',
    icon: Package,
    description: 'Real-time inventory tracking with low stock alerts and automated reordering'
  },
  {
    title: 'Debtor Management',
    icon: Users,
    description: 'Complete customer credit management with payment tracking'
  },
  {
    title: 'Creditor Management',
    icon: DollarSign,
    description: 'Supplier payment management and outstanding balance tracking'
  },
  {
    title: 'Cashbook',
    icon: BarChart3,
    description: 'Complete cash flow management with detailed transaction records'
  },
  {
    title: 'Bank Book',
    icon: DollarSign,
    description: 'Multi-bank account management with reconciliation features'
  },
  {
    title: 'General Ledger',
    icon: BarChart3,
    description: 'Complete accounting system with chart of accounts and financial reporting'
  },
  {
    title: 'Invoice Management',
    icon: FileText,
    description: 'Advanced invoice tracking, payment status, and customer communication'
  },
  {
    title: 'Empty Bottle Management',
    icon: Package,
    description: 'Track empty bottles, returns, deposits, and recycling with automated calculations'
  },
  {
    title: 'Bottle Supplier Management',
    icon: Users,
    description: 'Comprehensive supplier database with pricing, delivery schedules, and payment terms'
  },
  {
    title: 'EXCISE Report',
    icon: FileText,
    description: 'Automated EXCISE tax reports with detailed beverage sales and tax calculations'
  }
]

const specializedFeatures = [
  {
    title: 'Empty Bottle Tracking',
    icon: Package,
    description: 'Complete empty bottle management and returns'
  },
  {
    title: 'Supplier Management',
    icon: Users,
    description: 'Comprehensive bottle supplier database'
  },
  {
    title: 'EXCISE Reporting',
    icon: FileText,
    description: 'Automated tax and compliance reporting'
  },
  {
    title: 'Deposit Management',
    icon: DollarSign,
    description: 'Automated bottle deposit calculations'
  }
]

const targetBusinesses = [
  {
    name: 'Wine Stores',
    icon: Wine,
    description: 'Complete wine retail management with specialized features',
    features: ['Wine inventory tracking', 'Vintage management', 'Customer preferences', 'Tasting notes']
  },
  {
    name: 'Bars & Pubs',
    icon: Coffee,
    description: 'Bar operations with bottle and supplier management',
    features: ['Bottle tracking', 'Supplier management', 'Drink recipes', 'Happy hour pricing']
  },
  {
    name: 'Liquor Stores',
    icon: Building,
    description: 'Liquor retail with compliance and tax management',
    features: ['EXCISE compliance', 'Tax reporting', 'Age verification', 'License tracking']
  },
  {
    name: 'Hotel Bars',
    icon: Utensils,
    description: 'Hotel beverage operations and guest services',
    features: ['Room service integration', 'Guest billing', 'Event management', 'Inventory control']
  }
]

const successStories = [
  {
    business: 'Premium Wine Gallery',
    type: 'Wine Store',
    location: 'Colombo',
    icon: Wine,
    description: 'Upscale wine store enhanced operations with WineMaster bottle management and supplier tracking.',
    result: '35% improvement in inventory accuracy and streamlined supplier relationships'
  },
  {
    business: 'The Pub Colombo',
    type: 'Bar & Restaurant',
    location: 'Colombo',
    icon: Coffee,
    description: 'Popular bar improved bottle tracking and EXCISE compliance with WineMaster system.',
    result: '50% faster EXCISE reporting and better empty bottle management'
  },
  {
    business: 'City Liquor Mart',
    type: 'Liquor Store',
    location: 'Kandy',
    icon: Building,
    description: 'Liquor retailer streamlined tax compliance and supplier management with WineMaster.',
    result: '60% reduction in compliance preparation time and improved supplier coordination'
  }
]
</script>