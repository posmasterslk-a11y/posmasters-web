<template>
  <section class="section-padding bg-gradient-to-br from-red-50 to-white">
    <div class="container-custom">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6 scroll-animate scroll-animate-initial">
          <h1 class="text-4xl md:text-5xl font-bold text-gray-900">
            Who We Are at <span class="text-red-600">POS Masters</span>
          </h1>
          <p class="text-xl text-gray-600 leading-relaxed">
            We are Sri Lanka's leading provider of cloud-based POS software solutions, 
            dedicated to transforming businesses through innovative technology and exceptional service.
          </p>
          <div class="flex flex-col sm:flex-row gap-4">
            <NuxtLink to="/contact" class="btn-primary text-center">
              Get Started Today
            </NuxtLink>
            <NuxtLink to="/products/retail-pos" class="btn-secondary text-center">
              View Our Products
            </NuxtLink>
          </div>
        </div>
        
        <div class="relative scroll-animate scroll-animate-initial">
          <img 
            src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800" 
            alt="POS Masters Team" 
            class="w-full h-auto rounded-2xl shadow-2xl"
          />
          <div class="absolute -bottom-6 -left-6 floating-card">
            <div class="flex items-center space-x-3">
              <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <Users class="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p class="font-semibold">1000+</p>
                <p class="text-sm text-gray-600">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Users } from 'lucide-vue-next'
</script>