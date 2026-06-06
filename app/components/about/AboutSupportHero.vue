<template>
  <section class="section-padding bg-gradient-to-br from-blue-50 to-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Our <span class="text-red-600">Support</span> Services
        </h1>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Comprehensive support services to ensure your business runs smoothly with our POS software solutions
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="card p-6 text-center scroll-animate scroll-animate-initial">
          <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock class="h-8 w-8 text-red-600" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">24/7 Support</h3>
          <p class="text-gray-600 text-sm">Round-the-clock technical assistance whenever you need it</p>
        </div>

        <div class="card p-6 text-center scroll-animate scroll-animate-initial">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users class="h-8 w-8 text-green-600" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Expert Team</h3>
          <p class="text-gray-600 text-sm">Experienced professionals who understand your business needs</p>
        </div>

        <div class="card p-6 text-center scroll-animate scroll-animate-initial">
          <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin class="h-8 w-8 text-blue-600" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">Local Support</h3>
          <p class="text-gray-600 text-sm">On-site support available across Sri Lanka</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Clock, Users, MapPin } from 'lucide-vue-next'
</script>