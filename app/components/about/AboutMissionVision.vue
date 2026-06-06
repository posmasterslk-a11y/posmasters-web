<template>
  <section class="section-padding bg-gray-50">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our Mission & Vision
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Driving business transformation through innovative technology solutions
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div class="card p-8 scroll-animate scroll-animate-initial">
          <div class="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center mb-6">
            <Target class="h-8 w-8 text-red-600" />
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
          <p class="text-gray-600 leading-relaxed mb-4">
            To empower Sri Lankan businesses with innovative, reliable, and affordable POS software 
            solutions that streamline operations, increase efficiency, and drive growth.
          </p>
          <ul class="space-y-2 text-gray-600">
            <li class="flex items-center">
              <Check class="h-5 w-5 text-green-500 mr-3" />
              Provide world-class software solutions
            </li>
            <li class="flex items-center">
              <Check class="h-5 w-5 text-green-500 mr-3" />
              Deliver exceptional customer support
            </li>
            <li class="flex items-center">
              <Check class="h-5 w-5 text-green-500 mr-3" />
              Foster business growth and success
            </li>
          </ul>
        </div>

        <div class="card p-8 scroll-animate scroll-animate-initial">
          <div class="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
            <Eye class="h-8 w-8 text-blue-600" />
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
          <p class="text-gray-600 leading-relaxed mb-4">
            To be the leading provider of business management software solutions in Sri Lanka, 
            recognized for innovation, reliability, and customer satisfaction.
          </p>
          <ul class="space-y-2 text-gray-600">
            <li class="flex items-center">
              <Check class="h-5 w-5 text-green-500 mr-3" />
              Market leadership in POS solutions
            </li>
            <li class="flex items-center">
              <Check class="h-5 w-5 text-green-500 mr-3" />
              Continuous innovation and improvement
            </li>
            <li class="flex items-center">
              <Check class="h-5 w-5 text-green-500 mr-3" />
              Expanding across South Asian markets
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Target, Eye, Check } from 'lucide-vue-next'
</script>