<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <ProductHero 
      product-name="CloudCell"
      tagline="Mobile Phone & Computer Shop Management System"
      description="Comprehensive POS software designed specifically for mobile phone shops, computer stores, and repair businesses. Complete solution with IMEI tracking, repair management, warranty handling, and advanced business operations for Sri Lankan mobile and computer retailers."
      :icon="Smartphone"
      hero-image="https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800"
    />
    
    <!-- Quick Quote Section -->
    <ProductQuickQuote product-name="CloudCell" />
    
    <!-- Core Features Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Complete Business Management Features
          </h2>
          <p class="text-xl text-gray-600">
            Everything you need to run your mobile phone or computer shop efficiently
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
              <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <component :is="feature.icon" class="h-5 w-5 text-blue-600" />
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

    <!-- Specialized Features Section -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Specialized Mobile & Computer Shop Features
          </h2>
          <p class="text-xl text-gray-600">
            Advanced features designed specifically for mobile and computer businesses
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

    <!-- Target Industries -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Perfect For These Businesses
          </h2>
          <p class="text-xl text-gray-600">
            CloudCell is specifically designed for mobile and computer industry businesses
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div 
            v-for="(industry, index) in targetIndustries" 
            :key="industry.name"
            class="card p-6 text-center"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <component :is="industry.icon" class="h-8 w-8 text-white" />
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ industry.name }}</h3>
            <p class="text-gray-600 text-sm mb-3">{{ industry.description }}</p>
            <div class="space-y-1">
              <div v-for="feature in industry.features" :key="feature" class="text-xs text-gray-600">
                • {{ feature }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Repair Management Showcase -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Advanced Repair Management System
          </h2>
          <p class="text-xl text-gray-600">
            Complete repair workflow from job creation to customer delivery
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600" 
              alt="Mobile Repair Management" 
              class="w-full h-auto rounded-xl shadow-lg"
            />
          </div>
          <div class="space-y-6">
            <h3 class="text-2xl font-bold text-gray-900">Complete Repair Workflow</h3>
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check class="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Job Management</h4>
                  <p class="text-gray-600 text-sm">Create, track, and manage repair jobs with detailed status updates and technician assignment</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check class="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">IMEI & Serial Tracking</h4>
                  <p class="text-gray-600 text-sm">Track devices by IMEI numbers and serial numbers for complete inventory control</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check class="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Warranty Management</h4>
                  <p class="text-gray-600 text-sm">Complete warranty tracking with automated notifications and claim management</p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div class="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Check class="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h4 class="font-semibold text-gray-900">Customer Communication</h4>
                  <p class="text-gray-600 text-sm">Automated SMS and email updates on repair status and completion notifications</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Transparent Pricing for CloudCell
          </h2>
          <p class="text-xl text-gray-600">
            Choose the perfect plan for your mobile or computer shop with no hidden costs
          </p>
        </div>

        <div class="max-w-4xl mx-auto">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <!-- Monthly Plan -->
            <div class="card p-8">
              <div class="text-center mb-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Monthly Plan</h3>
                <div class="mb-4">
                  <span class="text-4xl font-bold text-blue-600">Rs 4,800</span>
                  <span class="text-gray-600">/month</span>
                </div>
                <p class="text-gray-600">Perfect for getting started</p>
              </div>

              <ul class="space-y-3 mb-8">
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">All CloudCell features included</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">IMEI & Serial tracking</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Repair management system</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">24/7 technical support</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Free setup & training</span>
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
                <span class="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Save Rs 8,500
                </span>
              </div>
              
              <div class="text-center mb-6">
                <h3 class="text-xl font-bold text-gray-900 mb-2">Annual Plan</h3>
                <div class="mb-4">
                  <span class="text-4xl font-bold text-blue-600">Rs 49,000</span>
                  <span class="text-gray-600">/year</span>
                </div>
                <p class="text-gray-600">Best value for your business</p>
                <p class="text-sm text-green-600 font-semibold">Save Rs 8,500 compared to monthly!</p>
              </div>

              <ul class="space-y-3 mb-8">
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">All CloudCell features included</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Priority support & assistance</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Advanced repair analytics</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Custom feature requests</span>
                </li>
                <li class="flex items-center">
                  <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span class="text-gray-700">Free comprehensive training</span>
                </li>
              </ul>

              <NuxtLink 
                to="/contact" 
                class="w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl"
              >
                Get Started Annual
              </NuxtLink>
            </div>
          </div>

          <!-- Pricing Comparison -->
          <div class="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 text-center">
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Annual vs Monthly Savings</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p class="text-lg text-gray-600 mb-2">Monthly Total (12 months)</p>
                <p class="text-3xl font-bold text-gray-700">Rs 57,600</p>
              </div>
              <div class="flex items-center justify-center">
                <ArrowRight class="h-8 w-8 text-gray-400" />
              </div>
              <div>
                <p class="text-lg text-gray-600 mb-2">Annual Payment</p>
                <p class="text-3xl font-bold text-blue-600">Rs 49,000</p>
                <div class="bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-semibold inline-block mt-2">
                  Save Rs 8,500!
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
        <div class="text-center">
          <div class="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
            <h2 class="text-3xl md:text-4xl font-bold mb-4">
              Experience CloudCell Live Demo
            </h2>
            <p class="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              See how CloudCell can revolutionize your mobile phone or computer shop operations with IMEI tracking and comprehensive repair management.
            </p>
            
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <button 
                @click="requestDemo"
                class="bg-white text-purple-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Request Live Demo
              </button>
              <NuxtLink 
                to="/contact" 
                class="border-2 border-white text-white hover:bg-white hover:text-purple-600 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
              >
                Get Quick Quote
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

    <!-- Client Success Stories -->
    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Success Stories from Mobile & Computer Shops
          </h2>
          <p class="text-xl text-gray-600">
            Real businesses transforming their operations with CloudCell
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
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <component :is="story.icon" class="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-900">{{ story.business }}</h4>
                <p class="text-sm text-gray-600">{{ story.location }}</p>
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
    <ProductCta product-name="CloudCell" />
  </div>
</template>

<script setup>
import { 
  Smartphone, Monitor, FileText, Package, Users, CreditCard, 
  BarChart3, Wrench, Shield, MessageSquare, Mail, Printer,
  Check, Phone, ArrowRight, Settings, Clock, Database, Zap
} from 'lucide-vue-next'

// SEO
useHead({
  title: 'CloudCell - Mobile Phone & Computer Shop POS Software Sri Lanka | POS Masters',
  meta: [
    { 
      name: 'description', 
      content: 'CloudCell by POS Masters - Specialized POS software for mobile phone shops, computer stores & repair businesses. IMEI tracking, repair management, warranty handling. Rs 4800/month. Call 0702967270, 025 2264 723' 
    },
    { 
      name: 'keywords', 
      content: 'mobile phone shop POS Sri Lanka, computer shop software, IMEI tracking software, mobile repair management, phone shop software, warranty management system, mobile retail POS, computer repair software' 
    }
  ]
})

const requestDemo = () => {
  alert('Demo request submitted! Our team will contact you within 24 hours to schedule your personalized CloudCell demonstration for your mobile or computer shop.')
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
    icon: CreditCard,
    description: 'Supplier payment management and outstanding balance tracking'
  },
  {
    title: 'Cashbook',
    icon: Database,
    description: 'Complete cash flow management with detailed transaction records'
  },
  {
    title: 'Bank Book',
    icon: CreditCard,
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
    title: 'Raw Material Issuing',
    icon: Package,
    description: 'Track parts and components used in repairs and services'
  },
  {
    title: 'Reports',
    icon: BarChart3,
    description: 'Comprehensive business reports and analytics for decision making'
  },
  {
    title: 'Accounts',
    icon: Database,
    description: 'Complete accounting module with financial statements and tax reports'
  },
  {
    title: 'Barcode Printing',
    icon: Printer,
    description: 'Generate and print barcodes for inventory and product management'
  },
  {
    title: 'Job Management',
    icon: Wrench,
    description: 'Create, track, and manage repair jobs with detailed workflow'
  },
  {
    title: 'Repair Management',
    icon: Settings,
    description: 'Complete repair workflow from intake to customer delivery'
  },
  {
    title: 'IMEI Based Stock Management',
    icon: Smartphone,
    description: 'Track mobile devices using unique IMEI numbers for complete control'
  },
  {
    title: 'Serial Based Stock Management',
    icon: Monitor,
    description: 'Track computers and accessories using serial numbers'
  },
  {
    title: 'Warranty Management',
    icon: Shield,
    description: 'Complete warranty tracking with automated notifications and claims'
  },
  {
    title: 'Technician Management',
    icon: Users,
    description: 'Assign jobs to technicians and track performance and productivity'
  },
  {
    title: 'SMS Module',
    icon: MessageSquare,
    description: 'Automated SMS notifications for customers and business communication'
  },
  {
    title: 'Email Module',
    icon: Mail,
    description: 'Email communication system for customer updates and marketing'
  },
  {
    title: 'Job History',
    icon: Clock,
    description: 'Complete history of all repair jobs and customer service records'
  },
  {
    title: 'Cheque Diary',
    icon: FileText,
    description: 'Track cheque payments, due dates, and banking transactions'
  }
]

const specializedFeatures = [
  {
    title: 'IMEI Tracking',
    icon: Smartphone,
    description: 'Unique device identification and theft prevention'
  },
  {
    title: 'Repair Workflow',
    icon: Wrench,
    description: 'Complete repair process management'
  },
  {
    title: 'Warranty Control',
    icon: Shield,
    description: 'Automated warranty tracking and claims'
  },
  {
    title: 'Parts Management',
    icon: Package,
    description: 'Spare parts and component inventory'
  }
]

const targetIndustries = [
  {
    name: 'Mobile Phone Shops',
    icon: Smartphone,
    description: 'Complete mobile retail management with IMEI tracking',
    features: ['IMEI-based inventory', 'Accessory management', 'Customer database', 'Sales analytics']
  },
  {
    name: 'Mobile Repair Centers',
    icon: Wrench,
    description: 'Comprehensive repair management and job tracking',
    features: ['Job management', 'Technician assignment', 'Parts tracking', 'Customer updates']
  },
  {
    name: 'Computer Shops',
    icon: Monitor,
    description: 'Computer retail with serial number tracking',
    features: ['Serial-based tracking', 'Warranty management', 'Technical specs', 'Service records']
  },
  {
    name: 'Computer Repair Shops',
    icon: Settings,
    description: 'Complete computer service and repair management',
    features: ['Repair workflow', 'Diagnostic tracking', 'Component management', 'Service history']
  }
]

const successStories = [
  {
    business: 'TechZone Mobile',
    location: 'Colombo',
    icon: Smartphone,
    description: 'Leading mobile phone retailer using CloudCell for complete inventory and repair management.',
    result: '40% increase in repair efficiency and 100% IMEI tracking accuracy'
  },
  {
    business: 'Digital Solutions',
    location: 'Kandy',
    icon: Monitor,
    description: 'Computer shop and repair center streamlined operations with CloudCell system.',
    result: '60% faster job completion and improved customer satisfaction'
  },
  {
    business: 'Mobile Care Center',
    location: 'Galle',
    icon: Wrench,
    description: 'Specialized mobile repair center enhanced workflow with CloudCell repair management.',
    result: '50% reduction in repair turnaround time and better technician productivity'
  }
]
</script>