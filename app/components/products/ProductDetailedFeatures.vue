<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Complete Software Features
        </h2>
        <p class="text-xl text-gray-600">
          Comprehensive feature set designed to handle all aspects of your business
        </p>
      </div>

      <!-- Core Features -->
      <div class="mb-16">
        <h3 class="text-2xl font-bold text-gray-900 mb-8 text-center">Core Business Features</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="(feature, index) in coreFeatures" 
            :key="feature.title"
            class="card p-6 scroll-animate scroll-animate-initial"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="flex items-start space-x-4">
              <div class="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <component :is="feature.icon" class="h-5 w-5 text-red-600" />
              </div>
              <div>
                <h4 class="font-semibold text-gray-900 mb-2">{{ feature.title }}</h4>
                <p class="text-sm text-gray-600">{{ feature.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Advanced Features -->
      <div class="mb-16">
        <h3 class="text-2xl font-bold text-gray-900 mb-8 text-center">Advanced Features</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div 
            v-for="(feature, index) in advancedFeatures" 
            :key="feature.title"
            class="card p-6 scroll-animate scroll-animate-initial"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <component :is="feature.icon" class="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h4 class="text-lg font-semibold text-gray-900 mb-2">{{ feature.title }}</h4>
                <p class="text-gray-600 mb-3">{{ feature.description }}</p>
                <ul class="space-y-1">
                  <li v-for="detail in feature.details" :key="detail" class="flex items-center text-sm text-gray-600">
                    <Check class="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    {{ detail }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Technical Specifications -->
      <div class="scroll-animate scroll-animate-initial">
        <h3 class="text-2xl font-bold text-gray-900 mb-8 text-center">Technical Specifications</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(spec, index) in technicalSpecs" 
            :key="spec.title"
            class="card p-6 text-center"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <component :is="spec.icon" class="h-6 w-6 text-green-600" />
            </div>
            <h4 class="font-semibold text-gray-900 mb-2">{{ spec.title }}</h4>
            <p class="text-sm text-gray-600">{{ spec.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { 
  Package, FileText, BarChart3, Users, CreditCard, Cloud, Shield, Smartphone,
  Monitor, Database, Wifi, Settings, Check
} from 'lucide-vue-next'

const coreFeatures = [
  {
    title: 'Inventory Management',
    icon: Package,
    description: 'Real-time stock tracking, low stock alerts, automated reordering, and multi-location inventory control'
  },
  {
    title: 'Sales & Invoicing',
    icon: FileText,
    description: 'Professional invoices, quotations, delivery notes, and automated billing with customizable templates'
  },
  {
    title: 'Advanced Reports',
    icon: BarChart3,
    description: 'Comprehensive business analytics, sales reports, profit analysis, and performance dashboards'
  },
  {
    title: 'Customer Management',
    icon: Users,
    description: 'Complete customer database, purchase history, loyalty programs, and customer communication tools'
  },
  {
    title: 'Payment Processing',
    icon: CreditCard,
    description: 'Multiple payment methods including cash, card, bank transfers, cheques, and credit payments'
  },
  {
    title: 'Cloud Integration',
    icon: Cloud,
    description: 'Real-time cloud sync, automatic backups, and access from anywhere with internet connection'
  }
]

const advancedFeatures = [
  {
    title: 'User Role Management',
    icon: Shield,
    description: 'Advanced permission system with role-based access control',
    details: [
      'Admin, Manager, Cashier roles',
      'Custom permission settings',
      'Activity logging and monitoring',
      'Secure user authentication'
    ]
  },
  {
    title: 'Multi-Device Support',
    icon: Smartphone,
    description: 'Access your business from any device, anywhere',
    details: [
      'Desktop application',
      'Web-based interface',
      'Mobile responsive design',
      'Tablet compatibility'
    ]
  },
  {
    title: 'Business Intelligence',
    icon: Monitor,
    description: 'Advanced analytics and business insights',
    details: [
      'Real-time dashboards',
      'Trend analysis',
      'Forecasting tools',
      'Performance metrics'
    ]
  },
  {
    title: 'Data Management',
    icon: Database,
    description: 'Comprehensive data handling and security',
    details: [
      'Automated daily backups',
      'Data encryption',
      'Import/Export capabilities',
      'Data recovery options'
    ]
  }
]

const technicalSpecs = [
  {
    title: 'Cloud-Based',
    icon: Cloud,
    description: 'Hosted on secure cloud servers with 99.9% uptime guarantee'
  },
  {
    title: 'Real-Time Sync',
    icon: Wifi,
    description: 'Instant data synchronization across all devices and locations'
  },
  {
    title: 'Secure Access',
    icon: Shield,
    description: 'Bank-level security with SSL encryption and secure authentication'
  },
  {
    title: 'Easy Setup',
    icon: Settings,
    description: 'Quick installation and configuration with comprehensive training'
  }
]
</script>