<template>
  <section class="section-padding bg-gray-50">
    <div class="container-custom">
      <div class="text-center mb-16 scroll-animate scroll-animate-initial">
        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Frequently Asked Questions
        </h2>
        <p class="text-xl text-gray-600">
          Quick answers to common support questions
        </p>
      </div>

      <div class="max-w-4xl mx-auto">
        <div class="space-y-4">
          <div 
            v-for="(faq, index) in faqs" 
            :key="faq.question"
            class="card scroll-animate scroll-animate-initial"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <button 
              @click="toggleFaq(index)"
              class="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <h3 class="text-lg font-semibold text-gray-900">{{ faq.question }}</h3>
              <ChevronDown 
                :class="[
                  'h-5 w-5 text-gray-500 transition-transform duration-200',
                  openFaqs.includes(index) ? 'rotate-180' : ''
                ]" 
              />
            </button>
            <div 
              v-if="openFaqs.includes(index)"
              class="px-6 pb-6 text-gray-600"
            >
              {{ faq.answer }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ChevronDown } from 'lucide-vue-next'

const openFaqs = ref([])

const toggleFaq = (index) => {
  if (openFaqs.value.includes(index)) {
    openFaqs.value = openFaqs.value.filter(i => i !== index)
  } else {
    openFaqs.value.push(index)
  }
}

const faqs = [
  {
    question: 'What support hours do you offer?',
    answer: 'We provide 24/7 technical support via phone and email. Our live chat support is available during business hours (9 AM - 6 PM), and remote support is available by appointment.'
  },
  {
    question: 'How quickly do you respond to support requests?',
    answer: 'We aim to respond to all support requests within 2 hours during business hours. For urgent issues, our phone support is available 24/7 for immediate assistance.'
  },
  {
    question: 'Do you provide on-site support?',
    answer: 'Yes, we provide on-site support across Sri Lanka for installation, training, and complex technical issues. On-site support can be scheduled based on your requirements.'
  },
  {
    question: 'Is training included with the software?',
    answer: 'Yes, comprehensive training is included with all our software packages. We provide user training, admin training, and ongoing support to ensure your team can effectively use the system.'
  },
  {
    question: 'What if I need custom features?',
    answer: 'We offer custom development services to add specific features or modifications to meet your unique business requirements. Our development team can work with you to implement custom solutions.'
  },
  {
    question: 'How do you handle data backup and recovery?',
    answer: 'We provide automated daily backups with multiple recovery points. In case of data loss, we can restore your data from recent backups. We also offer guidance on local backup procedures.'
  }
]
</script>