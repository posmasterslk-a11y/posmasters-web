<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Meet Our Team
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Our dedicated team of professionals working tirelessly to deliver exceptional software solutions
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="(member, index) in teamMembers" 
          :key="member.name"
          class="card p-6 text-center scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <component :is="member.icon" class="h-12 w-12 text-white" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ member.name }}</h3>
          <p class="text-red-600 font-medium mb-3">{{ member.position }}</p>
          <p class="text-gray-600 text-sm">{{ member.description }}</p>
        </div>
      </div>

      <div class="mt-16 text-center scroll-animate scroll-animate-initial">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="text-3xl font-bold text-red-600 mb-2">15+</div>
            <p class="text-gray-600">Team Members</p>
          </div>
          <div class="text-center">
            <div class="text-3xl font-bold text-red-600 mb-2">5+</div>
            <p class="text-gray-600">Years Experience</p>
          </div>
          <div class="text-center">
            <div class="text-3xl font-bold text-red-600 mb-2">1000+</div>
            <p class="text-gray-600">Happy Clients</p>
          </div>
          <div class="text-center">
            <div class="text-3xl font-bold text-red-600 mb-2">24/7</div>
            <p class="text-gray-600">Support</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Code, Users, Headphones, Shield, Zap, Settings } from 'lucide-vue-next'

const teamMembers = [
  {
    name: 'Development Team',
    position: 'Software Engineers',
    icon: Code,
    description: 'Expert developers creating robust and scalable POS solutions using latest technologies'
  },
  {
    name: 'Support Team',
    position: 'Customer Success',
    icon: Headphones,
    description: 'Dedicated support specialists ensuring smooth operations and customer satisfaction'
  },
  {
    name: 'Quality Assurance',
    position: 'QA Engineers',
    icon: Shield,
    description: 'Ensuring every feature works perfectly through rigorous testing and quality control'
  },
  {
    name: 'Sales Team',
    position: 'Business Consultants',
    icon: Users,
    description: 'Understanding client needs and providing tailored solutions for business growth'
  },
  {
    name: 'Technical Team',
    position: 'System Administrators',
    icon: Settings,
    description: 'Maintaining infrastructure and ensuring optimal performance of our cloud systems'
  },
  {
    name: 'Innovation Team',
    position: 'Product Managers',
    icon: Zap,
    description: 'Driving product innovation and ensuring our solutions meet evolving market needs'
  }
]
</script>