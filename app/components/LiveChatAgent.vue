<template>
  <div class="fixed bottom-4 right-4 z-50">
    <!-- Chat Button -->
    <button
      v-if="!isOpen"
      @click="toggleChat"
      class="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 transform hover:scale-105"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
      </svg>
    </button>

    <!-- Chat Window -->
    <div
      v-if="isOpen"
      class="bg-white rounded-lg shadow-xl w-80 h-96 flex flex-col border border-gray-200"
    >
      <!-- Header -->
      <div class="bg-blue-600 text-white p-4 rounded-t-lg flex justify-between items-center">
        <h3 class="font-semibold">Live Chat Support</h3>
        <button @click="toggleChat" class="text-white hover:text-gray-200">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>

      <!-- Chat Content -->
      <div class="flex-1 p-4 overflow-y-auto">
        <div v-if="!chatStarted" class="space-y-4">
          <p class="text-gray-600">Hello! How can we help you today?</p>
          <form @submit.prevent="startChat" class="space-y-3">
            <input
              v-model="userInfo.name"
              type="text"
              placeholder="Your Name"
              required
              class="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
            <input
              v-model="userInfo.email"
              type="email"
              placeholder="Your Email"
              required
              class="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
            <textarea
              v-model="userInfo.message"
              placeholder="How can we help you?"
              required
              rows="3"
              class="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
            <button
              type="submit"
              :disabled="isSubmitting"
              class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded transition-colors disabled:opacity-50"
            >
              {{ isSubmitting ? 'Sending...' : 'Start Chat' }}
            </button>
          </form>
        </div>

        <div v-else class="space-y-4">
          <div class="bg-green-50 border border-green-200 rounded p-3">
            <p class="text-green-800 text-sm">
              Thank you for contacting us! We've received your message and will get back to you shortly.
            </p>
          </div>
          <div class="text-center">
            <p class="text-gray-600 text-sm mb-2">You can also reach us directly:</p>
            <a href="tel:+94777123456" class="text-blue-600 hover:text-blue-800 font-medium">
              📞 +94 777 123 456
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)
const chatStarted = ref(false)
const isSubmitting = ref(false)

const userInfo = ref({
  name: '',
  email: '',
  message: ''
})

const toggleChat = () => {
  isOpen.value = !isOpen.value
  if (!isOpen.value) {
    // Reset chat when closed
    chatStarted.value = false
    userInfo.value = { name: '', email: '', message: '' }
  }
}

const startChat = async () => {
  isSubmitting.value = true
  
  try {
    const response = await $fetch('/api/send-email', {
      method: 'POST',
      body: {
        name: userInfo.value.name,
        email: userInfo.value.email,
        message: userInfo.value.message,
        subject: 'Live Chat Inquiry from ' + userInfo.value.name
      }
    })
    
    chatStarted.value = true
  } catch (error) {
    console.error('Error sending message:', error)
    alert('Sorry, there was an error sending your message. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}
</script>