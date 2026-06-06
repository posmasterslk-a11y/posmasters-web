<template>
  <section class="section-padding bg-gray-50">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Industry-Specific Solutions
        </h2>
        <p class="text-xl text-gray-600">
          Tailored features and modules for different business types
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div 
          v-for="(solution, index) in solutions" 
          :key="solution.title"
          class="scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.2}s` }"
        >
          <div class="card p-8">
            <div class="flex items-center space-x-4 mb-6">
              <div class="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
                <component :is="solution.icon" class="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-900">{{ solution.title }}</h3>
                <p class="text-gray-600">{{ solution.subtitle }}</p>
              </div>
            </div>
            
            <p class="text-gray-600 mb-6">{{ solution.description }}</p>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div v-for="feature in solution.keyFeatures" :key="feature" class="flex items-center">
                <Check class="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                <span class="text-sm text-gray-700">{{ feature }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Store, UtensilsCrossed, Smartphone, Truck, Check } from 'lucide-vue-next'

const solutions = [
  {
    title: 'RetailPos Solution',
    subtitle: 'For General Retail Businesses',
    icon: Store,
    description: 'Comprehensive retail management system designed for shops, stores, and retail chains with advanced inventory management and customer relationship features.',
    keyFeatures: [
      'Advanced inventory management',
      'Customer loyalty programs',
      'Multi-location support',
      'Barcode scanning',
      'Sales analytics',
      'Supplier management'
    ]
  },
  {
    title: 'CloudChef Solution',
    subtitle: 'For Restaurants & Food Service',
    icon: UtensilsCrossed,
    description: 'Specialized restaurant management system with table management, kitchen operations, and food service specific features for efficient restaurant operations.',
    keyFeatures: [
      'Table management system',
      'KOT/BOT processing',
      'Kitchen display system',
      'Menu management',
      'Order tracking',
      'Staff management'
    ]
  },
  {
    title: 'CloudCell Solution',
    subtitle: 'For Mobile Phone Shops',
    icon: Smartphone,
    description: 'Specialized mobile phone retail system with IMEI tracking, repair management, and mobile-specific inventory features for complete mobile shop operations.',
    keyFeatures: [
      'IMEI-based tracking',
      'Repair job management',
      'Warranty tracking',
      'Accessories inventory',
      'Customer service history',
      'Serial number management'
    ]
  },
  {
    title: 'DMIS Solution',
    subtitle: 'For Distribution Agencies',
    icon: Truck,
    description: 'Distribution management system with route optimization, delivery tracking, and wholesale operations management for distribution businesses.',
    keyFeatures: [
      'Route optimization',
      'Delivery tracking',
      'Loading/unloading management',
      'Credit management',
      'Bulk order processing',
      'Sales representative tracking'
    ]
  }
]
</script>