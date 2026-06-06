<template>
  <section class="section-padding bg-gray-50">
    <div class="container-custom">
      <div class="scroll-animate scroll-animate-initial">
        <div class="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white text-center">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">
            Join Our Growing Family of Successful Clients
          </h2>
          <p class="text-lg mb-8 opacity-90 max-w-3xl mx-auto">
            Become part of our success story. Join over 1000+ businesses across Sri Lanka 
            who have transformed their operations with POS Masters solutions.
          </p>
          
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div class="text-center">
              <div class="text-3xl font-bold mb-2">1000+</div>
              <p class="text-sm opacity-90">Happy Clients</p>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold mb-2">99%</div>
              <p class="text-sm opacity-90">Satisfaction Rate</p>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold mb-2">24/7</div>
              <p class="text-sm opacity-90">Support Available</p>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold mb-2">5+</div>
              <p class="text-sm opacity-90">Years Experience</p>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink 
              to="/contact" 
              class="bg-white text-red-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Start Your Success Story
            </NuxtLink>
            <NuxtLink 
              to="/products/retail-pos" 
              class="border-2 border-white text-white hover:bg-white hover:text-red-600 font-semibold py-4 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Explore Our Solutions
            </NuxtLink>
          </div>

          <div class="mt-8 flex flex-col md:flex-row items-center justify-center gap-8 text-lg">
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
    </div>
  </section>
</template>

<script setup>
import { Phone, Mail, MapPin } from 'lucide-vue-next'
</script>