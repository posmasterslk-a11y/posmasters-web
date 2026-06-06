<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Client Success Stories
        </h2>
        <p class="text-xl text-gray-600">
          Real business transformations powered by POS Masters
        </p>
      </div>

      <div class="space-y-12">
        <div 
          v-for="(story, index) in successStories" 
          :key="story.business"
          class="scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.2}s` }"
        >
          <div class="card p-8">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div class="flex items-center space-x-4 mb-4">
                  <div class="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center">
                    <component :is="story.icon" class="h-8 w-8 text-red-600" />
                  </div>
                  <div>
                    <h3 class="text-xl font-bold text-gray-900">{{ story.business }}</h3>
                    <p class="text-gray-600">{{ story.industry }} • {{ story.location }}</p>
                  </div>
                </div>
                <p class="text-gray-600 mb-6">{{ story.description }}</p>
                <div class="space-y-2">
                  <div v-for="result in story.results" :key="result" class="flex items-center">
                    <TrendingUp class="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                    <span class="text-sm text-gray-700">{{ result }}</span>
                  </div>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div 
                  v-for="metric in story.metrics" 
                  :key="metric.label"
                  class="text-center p-4 bg-gray-50 rounded-lg"
                >
                  <div class="text-2xl font-bold text-red-600 mb-1">{{ metric.value }}</div>
                  <p class="text-sm text-gray-600">{{ metric.label }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Store, UtensilsCrossed, Truck, TrendingUp } from 'lucide-vue-next'

const successStories = [
  {
    business: 'Fashion Hub',
    industry: 'Clothing Retail',
    location: 'Colombo',
    icon: Store,
    description: 'A growing fashion retail chain that needed better inventory management across multiple locations. POS Masters helped them streamline operations and improve customer service.',
    results: [
      'Reduced inventory discrepancies by 90%',
      'Improved customer checkout time by 60%',
      'Increased sales tracking accuracy',
      'Better supplier management'
    ],
    metrics: [
      { value: '3x', label: 'Faster Checkout' },
      { value: '90%', label: 'Inventory Accuracy' },
      { value: '5', label: 'Store Locations' },
      { value: '25%', label: 'Sales Increase' }
    ]
  },
  {
    business: 'Royal Restaurant',
    industry: 'Fine Dining',
    location: 'Kandy',
    icon: UtensilsCrossed,
    description: 'A premium restaurant that needed efficient table management and kitchen operations. CloudChef solution transformed their service quality and operational efficiency.',
    results: [
      'Reduced order processing time by 50%',
      'Improved table turnover rate',
      'Better kitchen coordination',
      'Enhanced customer satisfaction'
    ],
    metrics: [
      { value: '50%', label: 'Faster Service' },
      { value: '30%', label: 'More Tables/Day' },
      { value: '95%', label: 'Order Accuracy' },
      { value: '4.8/5', label: 'Customer Rating' }
    ]
  },
  {
    business: 'Lanka Distributors',
    industry: 'FMCG Distribution',
    location: 'Gampaha',
    icon: Truck,
    description: 'A major distribution company that needed route optimization and delivery tracking. DMIS solution helped them improve delivery efficiency and customer satisfaction.',
    results: [
      'Optimized delivery routes by 40%',
      'Reduced fuel costs significantly',
      'Improved delivery tracking',
      'Better customer communication'
    ],
    metrics: [
      { value: '40%', label: 'Route Efficiency' },
      { value: '30%', label: 'Cost Reduction' },
      { value: '500+', label: 'Daily Deliveries' },
      { value: '98%', label: 'On-time Delivery' }
    ]
  }
]
</script>