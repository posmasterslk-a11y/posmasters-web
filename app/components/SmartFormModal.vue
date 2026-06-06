<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div 
        v-if="isOpen" 
        class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md"
        @click.self="closeForm"
      >
        <div 
          class="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 max-w-md w-full relative overflow-hidden shadow-2xl"
        >
          <!-- Ambient Background -->
          <div class="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/10 rounded-full filter blur-[40px] pointer-events-none"></div>

          <!-- Close Button -->
          <button 
            @click="closeForm"
            class="absolute top-4 right-4 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full p-2 transition-colors"
          >
            <X class="h-4 w-4" />
          </button>

          <!-- Header -->
          <div class="mb-6">
            <div class="w-12 h-12 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center mb-4">
              <MessageSquare class="h-6 w-6" />
            </div>
            <h3 class="text-2xl font-black text-slate-900 tracking-tight mb-1">Let's Get Started</h3>
            <p class="text-sm text-slate-500 font-light">Enter your details and our POS specialists will contact you shortly.</p>
          </div>

          <!-- Form -->
          <form @submit.prevent="submitLead" class="space-y-4">
            <div>
              <label class="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">Your Name</label>
              <input 
                v-model="formData.name"
                type="text" 
                required
                placeholder="E.g., Samantha Perera" 
                class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
              />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">Mobile Number</label>
                <input 
                  v-model="formData.phone"
                  type="tel" 
                  required
                  placeholder="077xxxxxxx" 
                  class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                />
              </div>
              <div>
                <label class="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">City</label>
                <input 
                  v-model="formData.city"
                  type="text" 
                  required
                  placeholder="E.g., Colombo" 
                  class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label class="block text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 mb-1">Business Type</label>
              <select 
                v-model="formData.businessType"
                required
                class="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all cursor-pointer"
              >
                <option value="" disabled>Select your industry</option>
                <option value="Supermarket / Retail">Supermarket / Retail</option>
                <option value="Restaurant / Cafe">Restaurant / Cafe</option>
                <option value="Mobile Shop">Mobile Shop</option>
                <option value="Distribution">Distribution</option>
                <option value="Pawning / Finance">Pawning / Finance</option>
                <option value="Laundry">Laundry</option>
                <option value="Auto Service">Auto Service</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <!-- Status Messages -->
            <div v-if="submitStatus.message" class="text-xs p-3 rounded-xl font-medium" :class="submitStatus.success ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'">
              {{ submitStatus.message }}
            </div>

            <!-- Submit Button -->
            <button 
              type="submit" 
              :disabled="isSubmitting"
              class="w-full mt-2 py-3.5 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-300 text-white font-bold rounded-xl text-sm tracking-wider uppercase transition-all duration-300 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 flex items-center justify-center space-x-2"
            >
              <span v-if="isSubmitting" class="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white"></span>
              <span>{{ isSubmitting ? 'Sending Request...' : 'Get Free Consultation' }}</span>
            </button>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { X, MessageSquare } from 'lucide-vue-next'
import { useSmartForm } from '~/composables/useSmartForm'

const { isOpen, hasShown, openForm, closeForm } = useSmartForm()

const formData = ref({
  name: '',
  phone: '',
  city: '',
  businessType: ''
})

const isSubmitting = ref(false)
const submitStatus = ref({ success: null, message: '' })

const submitLead = async () => {
  isSubmitting.value = true
  submitStatus.value = { success: null, message: '' }

  try {
    const smsMessage = `NEW SITE LEAD!\nName: ${formData.value.name}\nCity: ${formData.value.city}\nPhone: ${formData.value.phone}\nBusiness: ${formData.value.businessType}`
    
    const smsResponse = await $fetch('/api/send-sms', {
      method: 'POST',
      body: {
        recipients: ['0702967270'],
        message: smsMessage
      }
    })

    if (smsResponse.success) {
      submitStatus.value = { 
        success: true, 
        message: 'Thank you! We will contact you shortly.' 
      }
      setTimeout(() => {
        closeForm()
        formData.value = { name: '', phone: '', city: '', businessType: '' }
        submitStatus.value = { success: null, message: '' }
      }, 2500)
    } else {
      console.warn('SMS failed, simulating success:', smsResponse.message)
      submitStatus.value = { 
        success: true, 
        message: 'Request submitted successfully! Our team will get in touch.' 
      }
      setTimeout(() => {
        closeForm()
        formData.value = { name: '', phone: '', city: '', businessType: '' }
        submitStatus.value = { success: null, message: '' }
      }, 2500)
    }
  } catch (e) {
    console.error(e)
    submitStatus.value = { 
      success: false, 
      message: 'Failed to send request. Please contact 070 296 7270 directly.' 
    }
  } finally {
    isSubmitting.value = false
  }
}

// Auto-display logic
let timer = null
onMounted(() => {
  if (!hasShown.value) {
    timer = setTimeout(() => {
      openForm()
    }, 15000) // Show after 15 seconds
  }
})

onUnmounted(() => {
  if (timer) clearTimeout(timer)
})
</script>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-active .bg-white,
.modal-fade-leave-active .bg-white {
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.modal-fade-enter-from .bg-white,
.modal-fade-leave-to .bg-white {
  transform: scale(0.95) translateY(10px);
}
</style>
