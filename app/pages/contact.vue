<template>
  <div class="bg-slate-50 min-h-screen font-sans selection:bg-orange-500 selection:text-white pt-20">
    <!-- Premium Hero Section -->
    <section class="relative pt-20 pb-24 lg:pt-32 lg:pb-32 overflow-hidden">
      <!-- Abstract Background -->
      <div class="absolute inset-0 bg-slate-50">
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-[0.02]"></div>
        <div class="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-amber-500/5 pointer-events-none"></div>
      </div>
      
      <div class="container-custom relative z-10 text-center">
        <div class="inline-flex items-center space-x-2 bg-orange-100/50 px-4 py-2 rounded-full border border-orange-200/50 mb-8 animate-fade-in-up">
          <span class="flex h-2 w-2 rounded-full bg-orange-500 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
          </span>
          <span class="text-sm font-medium text-orange-800 tracking-wide">We're here to help</span>
        </div>
        
        <h1 class="text-4xl md:text-6xl font-black text-slate-900 tracking-tight mb-6 animate-fade-in-up animation-delay-100">
          Get in touch with <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">POS Masters</span>
        </h1>
        
        <p class="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-10 animate-fade-in-up animation-delay-200">
          Ready to transform your business operations? Our experts are standing by to provide personalized consultation and premium support.
        </p>
      </div>
    </section>

    <!-- Main Content Area -->
    <section class="relative z-10 pb-24 -mt-10 lg:-mt-20">
      <div class="container-custom">
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          <!-- Contact Info Column -->
          <div class="lg:col-span-5 space-y-8 animate-fade-in-up animation-delay-300">
            <!-- Info Card -->
            <div class="bg-white rounded-3xl p-8 lg:p-10 border border-slate-200 shadow-xl shadow-slate-200/50 relative overflow-hidden">
              <div class="absolute top-0 right-0 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              
              <h2 class="text-2xl font-bold text-slate-900 mb-8 relative z-10">Direct Contact</h2>
              
              <div class="space-y-8 relative z-10">
                <div class="flex items-start group">
                  <div class="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                    <Phone class="h-6 w-6" />
                  </div>
                  <div class="ml-6">
                    <h3 class="text-sm font-bold text-slate-400 tracking-wider uppercase mb-2">Call Us</h3>
                    <div class="space-y-1">
                      <a href="tel:0702967270" class="block text-lg font-bold text-slate-800 hover:text-orange-600 transition-colors">070 296 7270</a>
                      <a href="tel:0710639781" class="block text-lg font-bold text-slate-800 hover:text-orange-600 transition-colors">071 0639 781</a>
                      <a href="tel:0252264723" class="block text-lg font-bold text-slate-800 hover:text-orange-600 transition-colors">025 2264 723</a>
                    </div>
                  </div>
                </div>

                <div class="flex items-start group">
                  <div class="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                    <Mail class="h-6 w-6" />
                  </div>
                  <div class="ml-6">
                    <h3 class="text-sm font-bold text-slate-400 tracking-wider uppercase mb-2">Email</h3>
                    <a href="mailto:info@posmasters.lk" class="text-lg font-bold text-slate-800 hover:text-orange-600 transition-colors">
                      info@posmasters.lk
                    </a>
                  </div>
                </div>

                <div class="flex items-start group">
                  <div class="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                    <MapPin class="h-6 w-6" />
                  </div>
                  <div class="ml-6">
                    <h3 class="text-sm font-bold text-slate-400 tracking-wider uppercase mb-2">Headquarters</h3>
                    <p class="text-lg font-medium text-slate-800 leading-relaxed">
                      100 Mile Post<br>
                      Maradankadawala<br>
                      50080, Sri Lanka
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Quick Action Cards -->
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-white p-6 rounded-3xl border border-slate-200 text-center hover:border-orange-300 hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <div class="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <MessageSquare class="h-6 w-6" />
                </div>
                <h3 class="font-bold text-slate-900 mb-1">Live Chat</h3>
                <p class="text-xs text-slate-500">Available 24/7</p>
              </div>
              <div class="bg-white p-6 rounded-3xl border border-slate-200 text-center hover:border-green-300 hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <div class="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <Calendar class="h-6 w-6" />
                </div>
                <h3 class="font-bold text-slate-900 mb-1">Book Demo</h3>
                <p class="text-xs text-slate-500">Schedule online</p>
              </div>
            </div>
          </div>

          <!-- Form Column -->
          <div class="lg:col-span-7 animate-fade-in-up animation-delay-400">
            <div class="bg-white rounded-3xl p-8 lg:p-12 border border-slate-200 shadow-2xl shadow-slate-200/50">
              <h2 class="text-3xl font-extrabold text-slate-900 mb-2">Send us a message</h2>
              <p class="text-slate-500 font-light mb-10">Fill out the form below and our team will get back to you within 24 hours.</p>
              
              <!-- Alerts -->
              <div v-if="showSuccessMessage" class="mb-8 p-6 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-start animate-fade-in-up">
                <CheckCircle class="h-6 w-6 text-emerald-500 mr-4 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 class="text-emerald-800 font-bold mb-1">Message Sent Successfully!</h4>
                  <p class="text-emerald-600 text-sm">Thank you for reaching out. We've received your message and will respond shortly.</p>
                  <p class="text-emerald-600/80 text-xs mt-2 font-medium" v-if="form.phone">
                    📱 A confirmation SMS has been sent to {{ form.phone }}
                  </p>
                </div>
              </div>

              <div v-if="showErrorMessage" class="mb-8 p-6 bg-red-50 border border-red-100 rounded-2xl flex items-start animate-fade-in-up">
                <AlertCircle class="h-6 w-6 text-red-500 mr-4 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 class="text-red-800 font-bold mb-1">Transmission Failed</h4>
                  <p class="text-red-600 text-sm">Sorry, there was an error sending your message. Please try again or contact us directly via phone.</p>
                </div>
              </div>

              <form @submit.prevent="submitForm" class="space-y-6">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div class="space-y-2">
                    <label for="firstName" class="block text-sm font-bold text-slate-700">First Name</label>
                    <input type="text" id="firstName" v-model="form.firstName" required
                      class="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 text-slate-900 placeholder-slate-400"
                      placeholder="John" />
                  </div>
                  <div class="space-y-2">
                    <label for="lastName" class="block text-sm font-bold text-slate-700">Last Name</label>
                    <input type="text" id="lastName" v-model="form.lastName" required
                      class="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 text-slate-900 placeholder-slate-400"
                      placeholder="Doe" />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div class="space-y-2">
                    <label for="email" class="block text-sm font-bold text-slate-700">Email Address</label>
                    <input type="email" id="email" v-model="form.email" required
                      class="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 text-slate-900 placeholder-slate-400"
                      placeholder="john@company.com" />
                  </div>
                  <div class="space-y-2">
                    <label for="phone" class="flex justify-between items-end">
                      <span class="block text-sm font-bold text-slate-700">Phone Number</span>
                      <span class="text-[10px] uppercase font-bold tracking-wider text-orange-500">For SMS Status</span>
                    </label>
                    <input type="tel" id="phone" v-model="form.phone"
                      class="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 text-slate-900 placeholder-slate-400"
                      placeholder="e.g. 0771234567" />
                  </div>
                </div>

                <div class="space-y-2">
                  <label for="business" class="block text-sm font-bold text-slate-700">Business Sector</label>
                  <div class="relative">
                    <select id="business" v-model="form.businessType"
                      class="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 text-slate-900 appearance-none cursor-pointer">
                      <option value="" disabled>Select your primary industry</option>
                      <option value="retail">Retail & Supermarket</option>
                      <option value="restaurant">Restaurant & Hospitality</option>
                      <option value="mobile">Mobile & Electronics</option>
                      <option value="hardware">Hardware & Construction</option>
                      <option value="clothing">Clothing & Fashion</option>
                      <option value="pharmacy">Pharmacy & Healthcare</option>
                      <option value="distribution">Distribution & Agency</option>
                      <option value="auto">Auto Service</option>
                      <option value="other">Other Business Type</option>
                    </select>
                    <div class="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>

                <div class="space-y-2">
                  <label for="message" class="block text-sm font-bold text-slate-700">How can we help?</label>
                  <textarea id="message" v-model="form.message" required rows="5"
                    class="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all duration-300 text-slate-900 placeholder-slate-400 resize-none"
                    placeholder="Tell us about your requirements, specific features you need, or any questions you have..."></textarea>
                </div>

                <button type="submit" :disabled="isSubmitting"
                  class="w-full py-5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-2xl shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex justify-center items-center">
                  <span v-if="isSubmitting" class="flex items-center">
                    <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Transmitting...
                  </span>
                  <span v-else class="text-lg">Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Visual Map Section -->
    <section class="h-96 relative border-t border-slate-200 overflow-hidden">
      <!-- Aesthetic Map Placeholder -->
      <div class="absolute inset-0 bg-slate-100">
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30 grayscale blur-[2px]"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </div>
      
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div class="bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white flex items-center gap-6 transform hover:scale-105 transition-transform duration-500 pointer-events-auto">
          <div class="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/30">
            <MapPin class="h-8 w-8 text-white" />
          </div>
          <div>
            <h3 class="font-bold text-slate-900 text-lg">Visit POS Masters</h3>
            <p class="text-slate-600 font-medium">100 Mile Post, Maradankadawala</p>
            <a href="https://maps.google.com/?q=Maradankadawala" target="_blank" class="inline-flex items-center text-sm font-bold text-orange-600 hover:text-orange-700 mt-2">
              Get Directions <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.8s ease-out forwards;
  opacity: 0;
}
.animation-delay-100 { animation-delay: 100ms; }
.animation-delay-200 { animation-delay: 200ms; }
.animation-delay-300 { animation-delay: 300ms; }
.animation-delay-400 { animation-delay: 400ms; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>

<script setup>
import { MapPin, Phone, Mail, Clock, MessageSquare, Calendar, CheckCircle, AlertCircle } from 'lucide-vue-next'

// SEO
useHead({
  title: 'Contact POS Masters - Get POS Software Support | Sri Lanka',
  meta: [
    { 
      name: 'description', 
      content: 'Contact POS Masters for POS software support in Sri Lanka. Call 0702967270, 025 2264 723 or email info@posmasters.lk. Located at 100 Mile Post, Maradankadawala. Get personalized consultation.' 
    },
    { 
      name: 'keywords', 
      content: 'POS Masters contact, POS software support Sri Lanka, retail POS support, software consultation Sri Lanka, POS system help, Maradankadawala software company' 
    }
  ]
})

// Form handling
const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  businessType: '',
  message: ''
})

const isSubmitting = ref(false)
const showSuccessMessage = ref(false)
const showErrorMessage = ref(false)

const submitForm = async () => {
  isSubmitting.value = true
  showSuccessMessage.value = false
  showErrorMessage.value = false
  
  try {
    // Prepare email data
    const emailData = {
      to: 'pos.masterslk@gmail.com',
      subject: `New Lead from POS Masters Website - ${form.firstName} ${form.lastName}`,
      html: `
        <h2>New Lead from POS Masters Website</h2>
        <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
        
        <h3>Contact Information:</h3>
        <ul>
          <li><strong>Name:</strong> ${form.firstName} ${form.lastName}</li>
          <li><strong>Email:</strong> ${form.email}</li>
          <li><strong>Phone:</strong> ${form.phone || 'Not provided'}</li>
          <li><strong>Business Type:</strong> ${form.businessType || 'Not specified'}</li>
        </ul>
        
        <h3>Message:</h3>
        <p>${form.message}</p>
        
        <hr>
        <p><em>This lead was generated from the POS Masters website contact form.</em></p>
      `
    }

    // Prepare SMS data for internal notifications (removed 0766293594)
    const internalSmsMessage = `New Lead: ${form.firstName} ${form.lastName} (${form.email}) - Business: ${form.businessType || 'Not specified'} - Phone: ${form.phone || 'Not provided'} - Message: ${form.message.substring(0, 100)}${form.message.length > 100 ? '...' : ''}`
    
    const internalSmsData = {
      message: internalSmsMessage,
      recipients: ['0710639781', '0702967270'] // Removed 0766293594
    }

    // Prepare thank you SMS for customer (only if phone number provided)
    let customerSmsPromise = Promise.resolve({ success: true, message: 'No phone number provided' })
    
    if (form.phone && form.phone.trim()) {
      const customerSmsMessage = `Thank you ${form.firstName}! We received your inquiry about POS software. Our team will contact you within 24 hours. For urgent queries, call 0702967270. - POS Masters`
      
      const customerSmsData = {
        message: customerSmsMessage,
        recipients: [form.phone.trim()] // Customer's phone number
      }
      
      customerSmsPromise = $fetch('/api/send-sms', {
        method: 'POST',
        body: customerSmsData
      })
    }

    // Send email and SMS simultaneously
    const [emailResponse, internalSmsResponse, customerSmsResponse] = await Promise.all([
      $fetch('/api/send-email', {
        method: 'POST',
        body: emailData
      }),
      $fetch('/api/send-sms', {
        method: 'POST',
        body: internalSmsData
      }),
      customerSmsPromise
    ])

    if (emailResponse.success) {
      showSuccessMessage.value = true
      
      // Log SMS results
      console.log('📧 Email sent:', emailResponse.success)
      console.log('📱 Internal SMS sent:', internalSmsResponse.success)
      console.log('📱 Customer SMS sent:', customerSmsResponse.success)
      
      // Reset form after successful submission
      Object.keys(form).forEach(key => {
        form[key] = ''
      })
    } else {
      throw new Error('Email sending failed')
    }
    
  } catch (error) {
    console.error('Error sending notification:', error)
    showErrorMessage.value = true
  } finally {
    isSubmitting.value = false
  }
}
</script>