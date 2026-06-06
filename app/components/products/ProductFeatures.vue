<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Key Features
        </h2>
        <p class="text-xl text-gray-600">
          Everything you need to manage your business efficiently
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="(feature, index) in features" 
          :key="feature.title"
          class="card p-6 scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
            <component :is="feature.icon" class="h-6 w-6 text-red-600" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ feature.title }}</h3>
          <p class="text-gray-600 text-sm">{{ feature.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  features: Array
})
</script>