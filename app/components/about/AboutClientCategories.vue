<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Client Categories
        </h2>
        <p class="text-xl text-gray-600">
          Serving diverse businesses across multiple industries
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="(category, index) in clientCategories" 
          :key="category.name"
          class="card p-6 scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="flex items-center space-x-4 mb-4">
            <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <component :is="category.icon" class="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h3 class="text-lg font-semibold text-gray-900">{{ category.name }}</h3>
              <p class="text-sm text-red-600">{{ category.count }} clients</p>
            </div>
          </div>
          <p class="text-gray-600 text-sm mb-4">{{ category.description }}</p>
          <div class="space-y-2">
            <div v-for="example in category.examples" :key="example" class="text-xs text-gray-500">
              • {{ example }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { 
  Store, UtensilsCrossed, Smartphone, ShoppingCart, Wrench, Monitor, 
  Wine, Truck, Car, Waves, Gem, Building
} from 'lucide-vue-next'

const clientCategories = [
  {
    name: 'Retail Stores',
    count: '300+',
    icon: Store,
    description: 'General retail businesses using our comprehensive POS solutions',
    examples: ['Fashion boutiques', 'Electronics stores', 'Gift shops', 'Bookstores']
  },
  {
    name: 'Restaurants & Cafes',
    count: '150+',
    icon: UtensilsCrossed,
    description: 'Food service establishments with table management and kitchen systems',
    examples: ['Fine dining restaurants', 'Fast food chains', 'Coffee shops', 'Bakeries']
  },
  {
    name: 'Mobile Phone Shops',
    count: '200+',
    icon: Smartphone,
    description: 'Mobile retailers with IMEI tracking and repair management',
    examples: ['Mobile phone retailers', 'Repair centers', 'Accessory shops', 'Telecom dealers']
  },
  {
    name: 'Supermarkets',
    count: '80+',
    icon: ShoppingCart,
    description: 'Large retail operations with multi-category inventory management',
    examples: ['Grocery chains', 'Hypermarkets', 'Convenience stores', 'Wholesale outlets']
  },
  {
    name: 'Spare Parts Shops',
    count: '120+',
    icon: Wrench,
    description: 'Automotive and machinery parts dealers with specialized inventory',
    examples: ['Auto parts dealers', 'Machinery suppliers', 'Tool shops', 'Hardware suppliers']
  },
  {
    name: 'Computer Shops',
    count: '90+',
    icon: Monitor,
    description: 'Technology retailers with warranty and service tracking',
    examples: ['Computer retailers', 'Gaming stores', 'Software dealers', 'IT service centers']
  },
  {
    name: 'Wine Stores',
    count: '25+',
    icon: Wine,
    description: 'Wine retailers with age tracking and tax compliance features',
    examples: ['Wine shops', 'Liquor stores', 'Beverage distributors', 'Hotel suppliers']
  },
  {
    name: 'Distribution Agencies',
    count: '60+',
    icon: Truck,
    description: 'Wholesale distributors with route and delivery management',
    examples: ['FMCG distributors', 'Pharmaceutical distributors', 'Food distributors', 'Industrial suppliers']
  },
  {
    name: 'Service Centers',
    count: '70+',
    icon: Car,
    description: 'Various service businesses with job and customer management',
    examples: ['Auto garages', 'Repair centers', 'Laundry services', 'Pawning centers']
  }
]
</script>