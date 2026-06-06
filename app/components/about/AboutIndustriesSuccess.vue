<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Success Across Industries
        </h2>
        <p class="text-xl text-gray-600">
          Real results from businesses across different sectors
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <div 
          v-for="(stat, index) in stats" 
          :key="stat.label"
          class="text-center scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <component :is="stat.icon" class="h-8 w-8 text-red-600" />
          </div>
          <div class="text-3xl font-bold text-red-600 mb-2">{{ stat.value }}</div>
          <p class="text-gray-600">{{ stat.label }}</p>
        </div>
      </div>

      <div class="scroll-animate scroll-animate-initial">
        <div class="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center">
          <h3 class="text-2xl md:text-3xl font-bold mb-4">
            Ready to Transform Your Industry?
          </h3>
          <p class="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
            Join thousands of businesses across various industries who have revolutionized 
            their operations with POS Masters solutions.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink 
              to="/contact" 
              class="bg-white text-red-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Get Industry-Specific Demo
            </NuxtLink>
            <NuxtLink 
              to="/products/retail-pos" 
              class="border-2 border-white text-white hover:bg-white hover:text-red-600 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Explore Solutions
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Building, Users, TrendingUp, Award } from 'lucide-vue-next'

const stats = [
  {
    value: '12+',
    label: 'Industries Served',
    icon: Building
  },
  {
    value: '1000+',
    label: 'Active Businesses',
    icon: Users
  },
  {
    value: '25%',
    label: 'Average Efficiency Increase',
    icon: TrendingUp
  },
  {
    value: '99%',
    label: 'Customer Satisfaction',
    icon: Award
  }
]
</script>