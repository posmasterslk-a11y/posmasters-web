<template>
  <section class="section-padding bg-gray-50">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Simple Pricing
        </h2>
        <p class="text-xl text-gray-600">
          Transparent pricing with no hidden costs
        </p>
      </div>

      <div class="max-w-4xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- Monthly Plan -->
          <div class="card p-8 scroll-animate scroll-animate-initial">
            <div class="text-center mb-6">
              <h3 class="text-xl font-bold text-gray-900 mb-2">Monthly Plan</h3>
              <div class="mb-4">
                <span class="text-4xl font-bold text-red-600">Rs 4,800</span>
                <span class="text-gray-600">/month</span>
              </div>
              <p class="text-gray-600">Perfect for getting started</p>
            </div>

            <ul class="space-y-3 mb-8">
              <li class="flex items-center">
                <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span class="text-gray-700">All features included</span>
              </li>
              <li class="flex items-center">
                <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span class="text-gray-700">24/7 technical support</span>
              </li>
              <li class="flex items-center">
                <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span class="text-gray-700">Free setup & training</span>
              </li>
              <li class="flex items-center">
                <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span class="text-gray-700">Cloud backup</span>
              </li>
            </ul>

            <NuxtLink 
              to="/contact" 
              class="w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 bg-gray-100 hover:bg-gray-200 text-gray-900"
            >
              Get Started
            </NuxtLink>
          </div>

          <!-- Annual Plan -->
          <div class="card p-8 relative scroll-animate scroll-animate-initial">
            <div class="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span class="bg-red-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Save Rs 8,500
              </span>
            </div>
            
            <div class="text-center mb-6">
              <h3 class="text-xl font-bold text-gray-900 mb-2">Annual Plan</h3>
              <div class="mb-4">
                <span class="text-4xl font-bold text-red-600">Rs 49,000</span>
                <span class="text-gray-600">/year</span>
              </div>
              <p class="text-gray-600">Best value for your business</p>
            </div>

            <ul class="space-y-3 mb-8">
              <li class="flex items-center">
                <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span class="text-gray-700">All features included</span>
              </li>
              <li class="flex items-center">
                <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span class="text-gray-700">Priority support</span>
              </li>
              <li class="flex items-center">
                <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span class="text-gray-700">Free setup & training</span>
              </li>
              <li class="flex items-center">
                <Check class="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                <span class="text-gray-700">Advanced reporting</span>
              </li>
            </ul>

            <NuxtLink 
              to="/contact" 
              class="w-full text-center py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl"
            >
              Get Started
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Check } from 'lucide-vue-next'
</script>