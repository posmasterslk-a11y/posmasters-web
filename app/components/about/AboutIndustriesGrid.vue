<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Comprehensive Industry Coverage
        </h2>
        <p class="text-xl text-gray-600">
          Specialized solutions for every type of business
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="(industry, index) in industries" 
          :key="industry.name"
          class="card p-6 scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="flex items-start space-x-4">
            <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <component :is="industry.icon" class="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ industry.name }}</h3>
              <p class="text-gray-600 text-sm mb-3">{{ industry.description }}</p>
              <div class="space-y-1">
                <div v-for="feature in industry.features" :key="feature" class="flex items-center text-xs text-gray-600">
                  <Check class="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                  {{ feature }}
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
import { 
  Store, Shirt, ShoppingCart, Wrench, Monitor, Smartphone, Wine, Truck,
  UtensilsCrossed, Car, Waves, Gem, Check
} from 'lucide-vue-next'

const industries = [
  {
    name: 'Retail Stores',
    icon: Store,
    description: 'Complete retail management with inventory, sales, and customer tracking',
    features: ['Barcode scanning', 'Multi-location support', 'Loyalty programs', 'Promotions management']
  },
  {
    name: 'Clothing Stores',
    icon: Shirt,
    description: 'Fashion retail with size, color, and style management',
    features: ['Size/color variants', 'Seasonal inventory', 'Fashion trends tracking', 'Style categorization']
  },
  {
    name: 'Supermarkets',
    icon: ShoppingCart,
    description: 'Large-scale retail operations with multi-category inventory',
    features: ['Bulk operations', 'Category management', 'Supplier tracking', 'Expiry date management']
  },
  {
    name: 'Spare Parts Shops',
    icon: Wrench,
    description: 'Automotive and machinery spare parts inventory management',
    features: ['Part number tracking', 'Compatibility matching', 'Supplier catalogs', 'Cross-reference search']
  },
  {
    name: 'Computer Shops',
    icon: Monitor,
    description: 'Technology retail with warranty and service tracking',
    features: ['Warranty management', 'Service records', 'Technical specifications', 'Repair tracking']
  },
  {
    name: 'Mobile Phone Shops',
    icon: Smartphone,
    description: 'Mobile retail with IMEI tracking and repair services',
    features: ['IMEI-based tracking', 'Repair management', 'Accessories tracking', 'Customer service history']
  },
  {
    name: 'Wine Stores',
    icon: Wine,
    description: 'Wine retail with age tracking and tax compliance',
    features: ['Age tracking', 'Tax reporting', 'Vintage management', 'Compliance reports']
  },
  {
    name: 'Distribution Agencies',
    icon: Truck,
    description: 'Wholesale distribution with route and delivery management',
    features: ['Route optimization', 'Delivery tracking', 'Bulk order processing', 'Credit management']
  },
  {
    name: 'Restaurants & Cafes',
    icon: UtensilsCrossed,
    description: 'Food service with table management and kitchen operations',
    features: ['Table management', 'KOT/BOT system', 'Menu management', 'Kitchen display']
  },
  {
    name: 'Auto Garages',
    icon: Car,
    description: 'Automotive service centers with job and parts management',
    features: ['Job management', 'Service scheduling', 'Parts inventory', 'Labor tracking']
  },
  {
    name: 'Laundry Services',
    icon: Waves,
    description: 'Laundry business management from pickup to delivery',
    features: ['Process tracking', 'Pickup/delivery scheduling', 'Customer notifications', 'Service pricing']
  },
  {
    name: 'Pawning Centers',
    icon: Gem,
    description: 'Jewelry valuation and loan management systems',
    features: ['Jewelry valuation', 'Loan management', 'Interest calculations', 'Redemption tracking']
  }
]
</script>