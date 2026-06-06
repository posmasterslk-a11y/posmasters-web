<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our Clients Across Sri Lanka
        </h2>
        <p class="text-xl text-gray-600">
          Serving businesses in every district of Sri Lanka
        </p>
      </div>

      <!-- Client Statistics Overview -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 scroll-animate scroll-animate-initial">
        <div class="card p-6 text-center">
          <div class="text-4xl font-bold text-red-600 mb-2">{{ totalClients }}</div>
          <p class="text-gray-600 font-medium">Total Clients</p>
        </div>
        <div class="card p-6 text-center">
          <div class="text-4xl font-bold text-blue-600 mb-2">{{ totalDistricts }}</div>
          <p class="text-gray-600 font-medium">Districts Covered</p>
        </div>
        <div class="card p-6 text-center">
          <div class="text-4xl font-bold text-green-600 mb-2">9</div>
          <p class="text-gray-600 font-medium">Provinces</p>
        </div>
        <div class="card p-6 text-center">
          <div class="text-4xl font-bold text-purple-600 mb-2">12+</div>
          <p class="text-gray-600 font-medium">Industries</p>
        </div>
      </div>

      <!-- Client Locations Grid -->
      <div class="scroll-animate scroll-animate-initial">
        <h3 class="text-2xl font-bold text-gray-900 mb-8 text-center">Districts We Serve</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="(location, index) in clientLocations" 
            :key="location.district"
            class="card p-6 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="flex items-center justify-between mb-4">
              <h4 class="text-lg font-bold text-gray-900">{{ location.district }}</h4>
              <div class="flex items-center space-x-2">
                <div class="w-3 h-3 bg-red-600 rounded-full"></div>
                <span class="text-sm text-gray-600">Active</span>
              </div>
            </div>
            
            <div class="grid grid-cols-2 gap-4 mb-4">
              <div class="text-center p-3 bg-red-50 rounded-lg">
                <div class="text-2xl font-bold text-red-600">{{ location.clientCount }}</div>
                <div class="text-xs text-gray-600">Total Clients</div>
              </div>
              <div class="text-center p-3 bg-blue-50 rounded-lg">
                <div class="text-2xl font-bold text-blue-600">{{ location.industries }}</div>
                <div class="text-xs text-gray-600">Industries</div>
              </div>
            </div>

            <div>
              <h5 class="text-sm font-semibold text-gray-900 mb-2">Top Businesses:</h5>
              <div class="space-y-1">
                <div v-for="business in location.topBusinesses" :key="business" class="text-xs text-gray-600 flex items-center">
                  <div class="w-1 h-1 bg-gray-400 rounded-full mr-2"></div>
                  {{ business }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Regional Distribution -->
      <div class="mt-20 scroll-animate scroll-animate-initial">
        <h3 class="text-2xl font-bold text-gray-900 mb-8 text-center">Regional Distribution</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card p-6 text-center">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin class="h-8 w-8 text-blue-600" />
            </div>
            <h4 class="text-lg font-semibold text-gray-900 mb-2">Western Province</h4>
            <div class="text-3xl font-bold text-blue-600 mb-2">355</div>
            <p class="text-gray-600 text-sm">Clients in Colombo, Gampaha, Kalutara</p>
          </div>

          <div class="card p-6 text-center">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin class="h-8 w-8 text-green-600" />
            </div>
            <h4 class="text-lg font-semibold text-gray-900 mb-2">Central Province</h4>
            <div class="text-3xl font-bold text-green-600 mb-2">180</div>
            <p class="text-gray-600 text-sm">Clients in Kandy, Matale, Nuwara Eliya</p>
          </div>

          <div class="card p-6 text-center">
            <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin class="h-8 w-8 text-purple-600" />
            </div>
            <h4 class="text-lg font-semibold text-gray-900 mb-2">Other Provinces</h4>
            <div class="text-3xl font-bold text-purple-600 mb-2">465</div>
            <p class="text-gray-600 text-sm">Clients across remaining 6 provinces</p>
          </div>
        </div>
      </div>

      <!-- Client Growth Timeline -->
      <div class="mt-20 scroll-animate scroll-animate-initial">
        <h3 class="text-2xl font-bold text-gray-900 mb-8 text-center">Our Growth Journey</h3>
        <div class="bg-gradient-to-r from-red-50 to-blue-50 rounded-2xl p-8">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div class="text-center">
              <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar class="h-8 w-8 text-red-600" />
              </div>
              <div class="text-2xl font-bold text-red-600 mb-1">2019</div>
              <p class="text-sm text-gray-600">Started with 50 clients</p>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp class="h-8 w-8 text-orange-600" />
              </div>
              <div class="text-2xl font-bold text-orange-600 mb-1">2021</div>
              <p class="text-sm text-gray-600">Reached 300 clients</p>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award class="h-8 w-8 text-green-600" />
              </div>
              <div class="text-2xl font-bold text-green-600 mb-1">2023</div>
              <p class="text-sm text-gray-600">Crossed 700 clients</p>
            </div>
            <div class="text-center">
              <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star class="h-8 w-8 text-blue-600" />
              </div>
              <div class="text-2xl font-bold text-blue-600 mb-1">2024</div>
              <p class="text-sm text-gray-600">1000+ satisfied clients</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { MapPin, Calendar, TrendingUp, Award, Star } from 'lucide-vue-next'

const clientLocations = [
  {
    district: 'Colombo',
    clientCount: 180,
    industries: 8,
    topBusinesses: ['Fashion Hub', 'Tech Solutions', 'Metro Supermarket']
  },
  {
    district: 'Kandy',
    clientCount: 95,
    industries: 6,
    topBusinesses: ['Royal Restaurant', 'Hill Country Electronics', 'Kandy Mobile Center']
  },
  {
    district: 'Gampaha',
    clientCount: 120,
    industries: 7,
    topBusinesses: ['Lanka Distributors', 'Gampaha Hardware', 'City Fashion']
  },
  {
    district: 'Galle',
    clientCount: 75,
    industries: 5,
    topBusinesses: ['Mobile Zone', 'Coastal Supermarket', 'Galle Auto Parts']
  },
  {
    district: 'Matara',
    clientCount: 65,
    industries: 5,
    topBusinesses: ['Jayasinghe Supermarket', 'South Electronics', 'Matara Clothing']
  },
  {
    district: 'Kurunegala',
    clientCount: 85,
    industries: 6,
    topBusinesses: ['Bandara Auto Parts', 'Central Hardware', 'Kurunegala Mobile']
  },
  {
    district: 'Anuradhapura',
    clientCount: 70,
    industries: 5,
    topBusinesses: ['Ancient City Electronics', 'Anuradhapura Distributors', 'Heritage Supermarket']
  },
  {
    district: 'Negombo',
    clientCount: 55,
    industries: 4,
    topBusinesses: ['Tech Solutions', 'Coastal Fashion', 'Negombo Hardware']
  },
  {
    district: 'Ratnapura',
    clientCount: 45,
    industries: 4,
    topBusinesses: ['Gem City Electronics', 'Ratnapura Auto', 'Mountain Supermarket']
  },
  {
    district: 'Badulla',
    clientCount: 40,
    industries: 4,
    topBusinesses: ['Uva Electronics', 'Badulla Mobile Center', 'Hill Station Hardware']
  },
  {
    district: 'Trincomalee',
    clientCount: 35,
    industries: 3,
    topBusinesses: ['Eastern Electronics', 'Trinco Distributors', 'Port City Mobile']
  },
  {
    district: 'Batticaloa',
    clientCount: 30,
    industries: 3,
    topBusinesses: ['Eastern Mobile Hub', 'Batticaloa Hardware', 'Coastal Electronics']
  },
  {
    district: 'Jaffna',
    clientCount: 50,
    industries: 4,
    topBusinesses: ['Northern Electronics', 'Jaffna Mobile Center', 'Peninsula Hardware']
  },
  {
    district: 'Kalutara',
    clientCount: 60,
    industries: 5,
    topBusinesses: ['Kalutara Electronics', 'Coastal Distributors', 'South Fashion']
  },
  {
    district: 'Hambantota',
    clientCount: 25,
    industries: 3,
    topBusinesses: ['Southern Electronics', 'Hambantota Mobile', 'Port Hardware']
  }
]

const totalClients = computed(() => {
  return clientLocations.reduce((sum, location) => sum + location.clientCount, 0)
})

const totalDistricts = computed(() => {
  return clientLocations.length
})
</script>