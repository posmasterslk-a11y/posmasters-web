<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Our Support Team
        </h2>
        <p class="text-xl text-gray-600">
          Experienced professionals dedicated to your success
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div 
          v-for="(member, index) in supportTeam" 
          :key="member.role"
          class="card p-6 text-center scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <component :is="member.icon" class="h-10 w-10 text-white" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ member.role }}</h3>
          <p class="text-gray-600 text-sm mb-4">{{ member.description }}</p>
          <div class="space-y-2">
            <div v-for="skill in member.skills" :key="skill" class="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full inline-block mr-2">
              {{ skill }}
            </div>
          </div>
        </div>
      </div>

      <div class="mt-16 text-center scroll-animate scroll-animate-initial">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div class="text-3xl font-bold text-red-600 mb-2">10+</div>
            <p class="text-gray-600">Support Engineers</p>
          </div>
          <div>
            <div class="text-3xl font-bold text-red-600 mb-2">5+</div>
            <p class="text-gray-600">Years Experience</p>
          </div>
          <div>
            <div class="text-3xl font-bold text-red-600 mb-2">99%</div>
            <p class="text-gray-600">Customer Satisfaction</p>
          </div>
          <div>
            <div class="text-3xl font-bold text-red-600 mb-2"><2hrs</div>
            <p class="text-gray-600">Average Response</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Headphones, Code, Shield } from 'lucide-vue-next'

const supportTeam = [
  {
    role: 'Technical Support Engineers',
    icon: Headphones,
    description: 'First-line support for all technical issues and user queries',
    skills: ['POS Systems', 'Database Management', 'Network Issues', 'User Training']
  },
  {
    role: 'Software Developers',
    icon: Code,
    description: 'Backend support for complex technical issues and customizations',
    skills: ['Custom Development', 'API Integration', 'Bug Fixes', 'Performance Optimization']
  },
  {
    role: 'System Administrators',
    icon: Shield,
    description: 'Infrastructure management and security monitoring',
    skills: ['Cloud Management', 'Security', 'Backup & Recovery', 'System Monitoring']
  }
]
</script>