<template>
  <section class="section-padding bg-gray-50">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          What Our Clients Say
        </h2>
        <p class="text-xl text-gray-600">
          Real feedback from satisfied customers across Sri Lanka
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="(testimonial, index) in testimonials" 
          :key="testimonial.name"
          class="card p-6 scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="flex items-center mb-4">
            <div v-for="i in 5" :key="i" class="text-yellow-400">
              <Star class="h-4 w-4 fill-current" />
            </div>
          </div>
          <blockquote class="text-gray-600 mb-4 italic">
            "{{ testimonial.quote }}"
          </blockquote>
          <div class="flex items-center space-x-3">
            <div class="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <component :is="testimonial.icon" class="h-5 w-5 text-red-600" />
            </div>
            <div>
              <p class="font-semibold text-gray-900">{{ testimonial.name }}</p>
              <p class="text-sm text-gray-600">{{ testimonial.business }}</p>
              <p class="text-xs text-gray-500">{{ testimonial.location }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Star, Store, UtensilsCrossed, Smartphone, ShoppingCart, Wrench, Monitor } from 'lucide-vue-next'

const testimonials = [
  {
    name: 'Pradeep Silva',
    business: 'Silva Electronics',
    location: 'Colombo',
    icon: Store,
    quote: 'POS Masters transformed our retail operations. The inventory management is excellent and customer support is outstanding. Highly recommended!'
  },
  {
    name: 'Chaminda Perera',
    business: 'Perera Restaurant',
    location: 'Kandy',
    icon: UtensilsCrossed,
    quote: 'CloudChef made our restaurant operations so much smoother. Table management and KOT system work perfectly. Great investment for our business.'
  },
  {
    name: 'Nuwan Fernando',
    business: 'Mobile Zone',
    location: 'Galle',
    icon: Smartphone,
    quote: 'CloudCell is perfect for our mobile shop. IMEI tracking and repair management features are exactly what we needed. Excellent software!'
  },
  {
    name: 'Ravi Jayasinghe',
    business: 'Jayasinghe Supermarket',
    location: 'Matara',
    icon: ShoppingCart,
    quote: 'Managing our supermarket inventory was challenging before POS Masters. Now everything is automated and efficient. Great value for money.'
  },
  {
    name: 'Sunil Bandara',
    business: 'Bandara Auto Parts',
    location: 'Kurunegala',
    icon: Wrench,
    quote: 'The spare parts management features are incredible. Part number tracking and supplier management made our business much more organized.'
  },
  {
    name: 'Kasun Wickramasinghe',
    business: 'Tech Solutions',
    location: 'Negombo',
    icon: Monitor,
    quote: 'Warranty tracking and service management features are excellent. POS Masters understood our computer shop needs perfectly.'
  }
]
</script>