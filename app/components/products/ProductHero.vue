<template>
  <section class="section-padding bg-gradient-to-br from-red-50 to-white">
    <div class="container-custom">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6 scroll-animate scroll-animate-initial">
          <div class="flex items-center space-x-3 mb-4">
            <div class="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
              <component :is="icon" class="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 class="text-4xl md:text-5xl font-bold text-gray-900">{{ productName }}</h1>
              <p class="text-lg text-red-600 font-semibold">{{ tagline }}</p>
            </div>
          </div>
          
          <p class="text-xl text-gray-600 leading-relaxed">{{ description }}</p>
          
          <div class="flex flex-col sm:flex-row gap-4">
            <NuxtLink to="/contact" class="btn-primary text-center">
              Get Started Today
            </NuxtLink>
            <button class="btn-secondary text-center">
              Request Demo
            </button>
          </div>

          <div class="flex items-center space-x-6 text-sm">
            <div class="flex items-center space-x-2">
              <Check class="h-4 w-4 text-green-500" />
              <span>Free Setup</span>
            </div>
            <div class="flex items-center space-x-2">
              <Check class="h-4 w-4 text-green-500" />
              <span>24/7 Support</span>
            </div>
            <div class="flex items-center space-x-2">
              <Check class="h-4 w-4 text-green-500" />
              <span>Cloud Based</span>
            </div>
          </div>
        </div>
        
        <div class="relative scroll-animate scroll-animate-initial">
          <img 
            :src="heroImage" 
            :alt="productName + ' Interface'" 
            class="w-full h-auto rounded-2xl shadow-2xl"
          />
          <div class="absolute -bottom-6 -right-6 floating-card">
            <div class="flex items-center space-x-3">
              <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <DollarSign class="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p class="font-semibold">Rs 4,800</p>
                <p class="text-sm text-gray-600">per month</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Check, DollarSign } from 'lucide-vue-next'

defineProps({
  productName: String,
  tagline: String,
  description: String,
  icon: Object,
  heroImage: String
})
</script>