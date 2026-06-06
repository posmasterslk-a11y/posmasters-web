<template>
  <section class="section-padding bg-white">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Support Services We Offer
        </h2>
        <p class="text-xl text-gray-600">
          Comprehensive support to keep your business running smoothly
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div 
          v-for="(service, index) in services" 
          :key="service.title"
          class="card p-6 scroll-animate scroll-animate-initial"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="flex items-start space-x-4">
            <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <component :is="service.icon" class="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ service.title }}</h3>
              <p class="text-gray-600 text-sm mb-3">{{ service.description }}</p>
              <ul class="space-y-1">
                <li v-for="feature in service.features" :key="feature" class="flex items-center text-sm text-gray-600">
                  <Check class="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                  {{ feature }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { 
  Settings, BookOpen, Phone, Monitor, Shield, Zap, Check 
} from 'lucide-vue-next'

const services = [
  {
    title: 'Installation & Setup',
    icon: Settings,
    description: 'Complete software installation and configuration for your business',
    features: [
      'Software installation and setup',
      'Database configuration',
      'Hardware integration',
      'Initial data migration'
    ]
  },
  {
    title: 'Training & Onboarding',
    icon: BookOpen,
    description: 'Comprehensive training for your staff to maximize software efficiency',
    features: [
      'User training sessions',
      'Admin panel training',
      'Best practices guidance',
      'Training materials provided'
    ]
  },
  {
    title: 'Technical Support',
    icon: Phone,
    description: '24/7 technical assistance for any software-related issues',
    features: [
      'Phone and email support',
      'Remote assistance',
      'Issue troubleshooting',
      'Bug fixes and patches'
    ]
  },
  {
    title: 'System Monitoring',
    icon: Monitor,
    description: 'Proactive monitoring to ensure optimal system performance',
    features: [
      'Performance monitoring',
      'Uptime tracking',
      'Automated alerts',
      'Preventive maintenance'
    ]
  },
  {
    title: 'Data Security',
    icon: Shield,
    description: 'Comprehensive data protection and backup services',
    features: [
      'Regular data backups',
      'Security updates',
      'Data recovery services',
      'Compliance assistance'
    ]
  },
  {
    title: 'Software Updates',
    icon: Zap,
    description: 'Regular updates with new features and improvements',
    features: [
      'Feature updates',
      'Security patches',
      'Performance improvements',
      'New module releases'
    ]
  }
]
</script>