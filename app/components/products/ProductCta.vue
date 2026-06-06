<template>
  <section class="section-padding bg-gradient-to-r from-red-600 to-red-700">
    <div class="container-custom">
      <div class="text-center text-white scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Ready to Get Started?
        </h2>
        <p class="text-xl mb-8 max-w-3xl mx-auto opacity-90">
          Transform your business operations with {{ productName }}. 
          Join thousands of satisfied customers across Sri Lanka.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <NuxtLink 
            to="/contact" 
            class="bg-white text-red-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Start Free Trial
          </NuxtLink>
          <button class="border-2 border-white text-white hover:bg-white hover:text-red-600 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
            Schedule Demo
          </button>
        </div>

        <div class="flex flex-col md:flex-row items-center justify-center gap-8 text-lg">
          <div class="flex items-center space-x-2">
            <Phone class="h-5 w-5" />
            <span>0702967270</span>
          </div>
          <div class="flex items-center space-x-2">
            <Mail class="h-5 w-5" />
            <span>info@posmasters.lk</span>
          </div>
          <div class="flex items-center space-x-2">
            <MapPin class="h-5 w-5" />
            <span>Maradankadawala, Sri Lanka</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Phone, Mail, MapPin } from 'lucide-vue-next'

defineProps({
  productName: String
})
</script>