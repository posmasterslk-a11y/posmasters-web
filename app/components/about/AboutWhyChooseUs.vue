<template>
  <section class="section-padding bg-gray-50">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Why Choose POS Masters?
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          We stand out from the competition with our commitment to excellence and customer success
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="(reason, index) in reasons" 
          :key="reason.title"
          class="card p-6 scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
            <component :is="reason.icon" class="h-6 w-6 text-red-600" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ reason.title }}</h3>
          <p class="text-gray-600 text-sm">{{ reason.description }}</p>
        </div>
      </div>

      <div class="mt-16 scroll-animate scroll-animate-initial">
        <div class="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-center text-white">
          <h3 class="text-2xl md:text-3xl font-bold mb-4">
            Ready to Transform Your Business?
          </h3>
          <p class="text-lg mb-6 opacity-90">
            Join thousands of businesses who trust POS Masters for their daily operations
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink 
              to="/contact" 
              class="bg-white text-red-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Contact Us Today
            </NuxtLink>
            <NuxtLink 
              to="/products/retail-pos" 
              class="border-2 border-white text-white hover:bg-white hover:text-red-600 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              View Our Products
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { 
  Award, Clock, Shield, Headphones, MapPin, Zap, 
  Users, TrendingUp, CheckCircle 
} from 'lucide-vue-next'

const reasons = [
  {
    title: 'Local Expertise',
    icon: MapPin,
    description: 'Deep understanding of Sri Lankan business needs and market requirements'
  },
  {
    title: 'Proven Track Record',
    icon: Award,
    description: 'Successfully serving 1000+ businesses across various industries in Sri Lanka'
  },
  {
    title: '24/7 Support',
    icon: Headphones,
    description: 'Round-the-clock technical support and customer service in local languages'
  },
  {
    title: 'Affordable Pricing',
    icon: TrendingUp,
    description: 'Competitive pricing with flexible payment options and no hidden costs'
  },
  {
    title: 'Quick Implementation',
    icon: Clock,
    description: 'Fast setup and deployment with comprehensive training for your team'
  },
  {
    title: 'Secure & Reliable',
    icon: Shield,
    description: 'Bank-level security with regular backups and 99.9% uptime guarantee'
  },
  {
    title: 'Customizable Solutions',
    icon: Zap,
    description: 'Tailored features and modules to match your specific business requirements'
  },
  {
    title: 'Growing Community',
    icon: Users,
    description: 'Join a thriving community of successful businesses using our solutions'
  },
  {
    title: 'Continuous Updates',
    icon: CheckCircle,
    description: 'Regular feature updates and improvements based on user feedback'
  }
]
</script>