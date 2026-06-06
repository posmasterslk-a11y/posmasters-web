<template>
  <section class="section-padding bg-gradient-to-r from-blue-600 to-blue-700">
    <div class="container-custom">
      <div class="text-center text-white scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Get Quick Quote for {{ productName }}
        </h2>
        <p class="text-xl mb-8 max-w-3xl mx-auto opacity-90">
          Ready to transform your business? Get an instant quote and start your journey with {{ productName }} today.
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div class="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div class="text-3xl font-bold mb-2">Rs 4,800</div>
            <p class="text-lg opacity-90">Monthly Plan</p>
            <p class="text-sm opacity-75">All features included</p>
          </div>
          <div class="bg-white/20 backdrop-blur-sm rounded-lg p-6 border-2 border-white/30">
            <div class="text-3xl font-bold mb-2">Rs 49,000</div>
            <p class="text-lg opacity-90">Annual Plan</p>
            <p class="text-sm opacity-75">Save Rs 8,500!</p>
          </div>
          <div class="bg-white/10 backdrop-blur-sm rounded-lg p-6">
            <div class="text-3xl font-bold mb-2">FREE</div>
            <p class="text-lg opacity-90">Setup & Training</p>
            <p class="text-sm opacity-75">Complete support included</p>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <NuxtLink 
            to="/contact" 
            class="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Get Quick Quote
          </NuxtLink>
          <button 
            @click="requestDemo"
            class="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
          >
            Request Live Demo
          </button>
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
  </section>
</template>

<script setup>
import { Phone, Mail } from 'lucide-vue-next'

defineProps({
  productName: String
})

const requestDemo = () => {
  // You can implement demo request logic here
  alert('Demo request submitted! We will contact you within 24 hours.')
}
</script>