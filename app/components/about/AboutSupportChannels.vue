<template>
  <section class="section-padding bg-gray-50">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Multiple Support Channels
        </h2>
        <p class="text-xl text-gray-600">
          Choose the support method that works best for you
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div 
          v-for="(channel, index) in supportChannels" 
          :key="channel.title"
          class="card p-6 text-center scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-4">
            <component :is="channel.icon" class="h-8 w-8 text-white" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ channel.title }}</h3>
          <p class="text-gray-600 text-sm mb-4">{{ channel.description }}</p>
          <div class="text-sm text-red-600 font-semibold">{{ channel.availability }}</div>
        </div>
      </div>

      <div class="mt-16 scroll-animate scroll-animate-initial">
        <div class="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <Phone class="h-8 w-8 mx-auto mb-3" />
              <h3 class="text-lg font-semibold mb-2">Call Us</h3>
              <div class="space-y-1">
                <p>0702967270</p>
                <p>0766293594</p>
                <p>0702967270</p>
              </div>
            </div>
            <div>
              <Mail class="h-8 w-8 mx-auto mb-3" />
              <h3 class="text-lg font-semibold mb-2">Email Us</h3>
              <p>info@posmasters.lk</p>
            </div>
            <div>
              <MapPin class="h-8 w-8 mx-auto mb-3" />
              <h3 class="text-lg font-semibold mb-2">Visit Us</h3>
              <p>100 Mile Post</p>
              <p>Maradankadawala, 50080</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { 
  Phone, Mail, MessageSquare, Monitor, MapPin 
} from 'lucide-vue-next'

const supportChannels = [
  {
    title: 'Phone Support',
    icon: Phone,
    description: 'Direct phone support for urgent issues and immediate assistance',
    availability: '24/7 Available'
  },
  {
    title: 'Email Support',
    icon: Mail,
    description: 'Detailed support via email with comprehensive solutions',
    availability: 'Response within 2 hours'
  },
  {
    title: 'Live Chat',
    icon: MessageSquare,
    description: 'Real-time chat support for quick questions and guidance',
    availability: 'Business hours'
  },
  {
    title: 'Remote Support',
    icon: Monitor,
    description: 'Screen sharing and remote assistance for complex issues',
    availability: 'On appointment'
  }
]
</script>