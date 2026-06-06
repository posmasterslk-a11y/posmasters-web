<template>
  <section class="section-padding bg-gradient-to-br from-purple-50 to-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Our Valuable <span class="text-red-600">Clients</span>
        </h1>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Trusted by over 1000+ businesses across Sri Lanka. From small retail shops to large enterprises, 
          our clients are at the heart of everything we do.
        </p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div 
          v-for="(stat, index) in clientStats" 
          :key="stat.label"
          class="text-center scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <component :is="stat.icon" class="h-8 w-8 text-red-600" />
          </div>
          <div class="text-3xl font-bold text-red-600 mb-2">{{ stat.value }}</div>
          <p class="text-gray-600 text-sm">{{ stat.label }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Users, Building, MapPin, Award } from 'lucide-vue-next'

const clientStats = [
  {
    value: '1000+',
    label: 'Active Clients',
    icon: Users
  },
  {
    value: '12+',
    label: 'Industries',
    icon: Building
  },
  {
    value: '25+',
    label: 'Districts',
    icon: MapPin
  },
  {
    value: '5+',
    label: 'Years Serving',
    icon: Award
  }
]
</script>