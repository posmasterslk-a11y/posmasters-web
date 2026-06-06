<template>
  <section class="section-padding bg-gradient-to-br from-green-50 to-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Industries We <span class="text-red-600">Serve</span>
        </h1>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Specialized POS software solutions tailored for diverse industries across Sri Lanka. 
          From retail to restaurants, we have the perfect solution for your business.
        </p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        <div 
          v-for="(industry, index) in quickIndustries" 
          :key="industry.name"
          class="text-center group scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="w-16 h-16 mx-auto bg-white rounded-xl shadow-md flex items-center justify-center group-hover:shadow-lg transition-all duration-300 group-hover:scale-110">
            <component :is="industry.icon" class="h-8 w-8 text-red-600" />
          </div>
          <p class="text-sm text-gray-600 mt-2 font-medium">{{ industry.name }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { 
  Store, Shirt, ShoppingCart, Wrench, Monitor, Smartphone, Wine, Truck 
} from 'lucide-vue-next'

const quickIndustries = [
  { name: 'Retail', icon: Store },
  { name: 'Clothing', icon: Shirt },
  { name: 'Supermarket', icon: ShoppingCart },
  { name: 'Spare Parts', icon: Wrench },
  { name: 'Computer', icon: Monitor },
  { name: 'Mobile', icon: Smartphone },
  { name: 'Wine Store', icon: Wine },
  { name: 'Distribution', icon: Truck }
]
</script>