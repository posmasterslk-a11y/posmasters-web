<template>
  <footer class="bg-slate-950 text-white border-t border-white/5 relative overflow-hidden pt-16 pb-28 lg:pb-16">
    <!-- Ambient Background Orb -->
    <div class="absolute -right-24 -bottom-24 w-80 h-80 bg-orange-500/5 rounded-full filter blur-[80px] pointer-events-none"></div>

    <div class="container-custom relative z-10">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Company Info -->
        <div class="space-y-4">
          <div class="flex items-center space-x-3">
            <img src="/pos-master-logo.png?v=3" alt="POS Master Logo" class="h-10 w-auto object-contain" />
          </div>
          <p class="text-slate-400 text-sm leading-relaxed font-light">
            Leading provider of cloud-based POS software solutions in Sri Lanka. 
            Empowering businesses with innovative technology and exceptional support.
          </p>
          <div class="flex space-x-4 pt-2">
            <a href="https://www.facebook.com/posmasterslk" target="_blank" class="h-8 w-8 rounded-xl bg-white/5 hover:bg-orange-500 border border-white/10 hover:border-orange-500 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 transform hover:scale-105">
              <Facebook class="h-4 w-4" />
            </a>
            <a href="#" class="h-8 w-8 rounded-xl bg-white/5 hover:bg-orange-500 border border-white/10 hover:border-orange-500 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 transform hover:scale-105">
              <Twitter class="h-4 w-4" />
            </a>
            <a href="#" class="h-8 w-8 rounded-xl bg-white/5 hover:bg-orange-500 border border-white/10 hover:border-orange-500 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 transform hover:scale-105">
              <Linkedin class="h-4 w-4" />
            </a>
            <a href="https://www.youtube.com/@POSMasterslk" target="_blank" class="h-8 w-8 rounded-xl bg-white/5 hover:bg-orange-500 border border-white/10 hover:border-orange-500 flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 transform hover:scale-105">
              <Youtube class="h-4 w-4" />
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="text-sm font-mono font-bold tracking-widest text-orange-500 uppercase mb-4">Quick Links</h4>
          <ul class="space-y-2.5">
            <li><NuxtLink to="/" class="footer-link">Home</NuxtLink></li>
            <li><NuxtLink to="/about/who-we-are" class="footer-link">About Us</NuxtLink></li>
            <li><NuxtLink to="/about/industries" class="footer-link">Our Products</NuxtLink></li>
            <li><NuxtLink to="/blog" class="footer-link">Blog</NuxtLink></li>
            <li><NuxtLink to="/contact" class="footer-link">Contact Us</NuxtLink></li>
          </ul>
        </div>

        <!-- Products -->
        <div>
          <h4 class="text-sm font-mono font-bold tracking-widest text-orange-500 uppercase mb-4">Our Products</h4>
          <ul class="space-y-2.5">
            <li><NuxtLink to="/products/retail-pos" class="footer-link">RetailPos System</NuxtLink></li>
            <li><NuxtLink to="https://cloudcellpos.lk/" target="_blank" class="footer-link">CloudCell Mobile Shop</NuxtLink></li>
            <li><NuxtLink to="/products/cloud-chef" class="footer-link">CloudChef Restaurant</NuxtLink></li>
            <li><NuxtLink to="/products/dmis" class="footer-link">DMIS Distribution</NuxtLink></li>
            <li><NuxtLink to="/products/pawning-master" class="footer-link">PawningMaster System</NuxtLink></li>
            <li><NuxtLink to="https://barpos.lk/" target="_blank" class="footer-link">Barpos.lk Wine Shop</NuxtLink></li>
            <li><NuxtLink to="/products/laundry-master" class="footer-link">LaundryMaster System</NuxtLink></li>
            <li><NuxtLink to="/products/auto-plus" class="footer-link">Auto+ Service Center</NuxtLink></li>
            <li><NuxtLink to="/products/loan-master" class="footer-link">LoanMaster Loans</NuxtLink></li>
            <li><NuxtLink to="/products/repair-master" class="footer-link">RepairMaster AC Repair</NuxtLink></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h4 class="text-sm font-mono font-bold tracking-widest text-orange-500 uppercase mb-4">Contact Info</h4>
          <div class="space-y-4">
            <div class="flex items-start space-x-3 text-slate-300">
              <MapPin class="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
              <div class="text-xs leading-normal font-light">
                <p>100 Mile Post,</p>
                <p>Maradankadawala,</p>
                <p>Anuradhapura, Sri Lanka.</p>
              </div>
            </div>
            <div class="flex items-start space-x-3 text-slate-300">
              <Phone class="h-5 w-5 text-orange-500 mt-0.5 flex-shrink-0" />
              <div class="text-xs space-y-1 font-mono font-bold">
                <a href="tel:0702967270" class="block hover:text-orange-400 transition-colors">070 296 7270</a>
                <a href="tel:0710639781" class="block hover:text-orange-400 transition-colors">071 0639 781</a>
                <a href="tel:0252264723" class="block hover:text-orange-400 transition-colors">025 2264 723</a>
              </div>
            </div>
            <div class="flex items-center space-x-3 text-slate-300">
              <Mail class="h-5 w-5 text-orange-500 flex-shrink-0" />
              <a href="mailto:info@posmasters.lk" class="text-xs hover:text-orange-400 transition-colors font-mono">
                info@posmasters.lk
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="border-t border-white/10 mt-12 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 font-light">
          <p>
            © {{ new Date().getFullYear() }} POS Masters. All rights reserved.
          </p>
          <div class="flex space-x-6 mt-4 md:mt-0 font-medium">
            <NuxtLink to="/privacy-policy" class="hover:text-orange-400 transition-colors">Privacy Policy</NuxtLink>
            <NuxtLink to="/terms-and-conditions" class="hover:text-orange-400 transition-colors">Terms of Service</NuxtLink>
            <NuxtLink to="/refund-policy" class="hover:text-orange-400 transition-colors">Refund Policy</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { Facebook, Twitter, Linkedin, Youtube, MapPin, Phone, Mail } from 'lucide-vue-next'
</script>

<style scoped>
.footer-link {
  @apply text-xs text-slate-400 hover:text-orange-400 transition-colors duration-200 font-light;
}
</style>