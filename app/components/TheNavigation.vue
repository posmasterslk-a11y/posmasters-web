<template>
  <div>
    <nav 
      :class="[
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white shadow-lg backdrop-blur-md border-b border-slate-100' : 'bg-transparent'
      ]"
    >
      <div class="container-custom">
        <div class="flex items-center justify-between h-20">
          <!-- Logo -->
          <NuxtLink to="/" class="flex items-center space-x-3">
            <img src="/pos-master-logo.png?v=3" alt="POS Master Logo" class="h-12 w-auto object-contain" />
          </NuxtLink>

          <!-- Desktop Navigation -->
          <div class="hidden lg:flex items-center space-x-8">
            <NuxtLink to="/" class="nav-link">Home</NuxtLink>
            
            <!-- About Us Dropdown -->
            <div class="relative group">
              <button class="nav-link flex items-center">
                About Us
                <ChevronDown class="ml-1 h-4 w-4" />
              </button>
              <div class="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 space-y-1">
                <NuxtLink to="/about/who-we-are" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">Who We Are</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">Our story, vision, and mission</span>
                </NuxtLink>
                <NuxtLink to="/about/our-support" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">Our Support</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">24/7 technical customer support</span>
                </NuxtLink>
                <NuxtLink to="/about/industries" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">Industries</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">Tailored systems for every sector</span>
                </NuxtLink>
                <NuxtLink to="/about/clients" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">Our Valuable Clients</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">Empowering 1,300+ businesses</span>
                </NuxtLink>
              </div>
            </div>

            <!-- Products Dropdown -->
            <div class="relative group">
              <button class="nav-link flex items-center">
                Our Products
                <ChevronDown class="ml-1 h-4 w-4" />
              </button>
              <div class="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[540px] bg-white rounded-xl shadow-xl border border-gray-100 p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 grid grid-cols-2 gap-2">
                <NuxtLink to="/products/retail-pos" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">RetailPos</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">Supermarkets & retail outlets</span>
                </NuxtLink>
                <NuxtLink to="https://cloudcellpos.lk/" target="_blank" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">CloudCell</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">Mobile shops & IMEI tracking</span>
                </NuxtLink>
                <NuxtLink to="/products/cloud-chef" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">CloudChef</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">Restaurants, cafes & dining</span>
                </NuxtLink>
                <NuxtLink to="/products/dmis" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">DMIS</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">Distribution & route optimization</span>
                </NuxtLink>
                <NuxtLink to="/products/pawning-master" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">PawningMaster</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">Pawn shops & gold valuation</span>
                </NuxtLink>
                <NuxtLink to="https://barpos.lk/" target="_blank" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">Barpos.lk</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">Bars, pubs & excise formats</span>
                </NuxtLink>
                <NuxtLink to="/products/laundry-master" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">LaundryMaster</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">Garment tagging & washing stages</span>
                </NuxtLink>
                <NuxtLink to="/products/auto-plus" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">Auto+</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">Garages & auto service centers</span>
                </NuxtLink>
                <NuxtLink to="/products/loan-master" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">LoanMaster</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">Micro loans & pawning center</span>
                </NuxtLink>
                <NuxtLink to="/products/repair-master" class="dropdown-card">
                  <span class="font-bold text-sm text-gray-900 group-hover:text-orange-600">RepairMaster</span>
                  <span class="text-xs text-gray-500 mt-0.5 leading-relaxed">AC repair & service centers</span>
                </NuxtLink>
              </div>
            </div>

            <NuxtLink to="/blog" class="nav-link">Blog</NuxtLink>
            <NuxtLink to="/shop" class="nav-link">Shop</NuxtLink>
            <NuxtLink to="/contact" class="nav-link">Contact Us</NuxtLink>
          </div>

          <!-- Contact Info -->
          <div class="hidden lg:flex items-center space-x-4">
            <div class="text-right">
              <p class="text-sm font-semibold text-gray-900">Call Now</p>
              <a href="tel:0702967270" class="text-xs text-orange-600 font-bold hover:underline">070 296 7270</a>
            </div>
            <button @click="openForm" class="btn-primary">Get Started</button>
          </div>

          <!-- Mobile Menu Toggle Button (Triggers Drawer) -->
          <button 
            @click="toggleMobileMenu"
            class="lg:hidden p-2.5 rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center text-slate-800"
            aria-label="Toggle Mobile Drawer"
          >
            <Menu v-if="!isMobileMenuOpen" class="h-6 w-6" />
            <X v-else class="h-6 w-6" />
          </button>
        </div>
      </div>
    </nav>

    <!-- PREMIUM MOBILE APP DRAWER (Slides from Left with Blur Backdrop) -->
    <div 
      class="fixed inset-0 bg-slate-950/60 z-40 lg:hidden transition-opacity duration-300 backdrop-blur-sm"
      :class="isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'"
      @click="closeMobileMenu"
    ></div>
    
    <div 
      class="fixed top-0 left-0 bottom-0 w-[78%] max-w-[310px] bg-slate-950 text-white z-50 lg:hidden transform transition-transform duration-300 ease-out overflow-y-auto border-r border-white/10 flex flex-col justify-between"
      :class="isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'"
    >
      <!-- Mobile Drawer Header -->
      <div>
        <div class="flex items-center justify-between p-4 border-b border-white/10 bg-slate-900/50">
          <div class="flex items-center">
            <img src="/pos-master-logo.png?v=3" alt="POS Master Logo" class="h-10 w-auto object-contain" />
          </div>
          <button 
            @click="closeMobileMenu"
            class="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-white"
          >
            <X class="h-4 w-4" />
          </button>
        </div>
        
        <!-- Mobile Drawer Links list -->
        <div class="py-4 px-2 space-y-1">
          <NuxtLink to="/" class="mobile-drawer-link" @click="closeMobileMenu">
            <Home class="h-4 w-4 mr-3 text-orange-500" />
            Home
          </NuxtLink>
          
          <!-- About Section inside drawer -->
          <div class="border-b border-white/5 py-1">
            <button 
              @click="toggleSection('about')" 
              class="mobile-drawer-header-btn"
            >
              <Info class="h-4 w-4 mr-3 text-orange-500" />
              About Us
              <ChevronDown 
                class="h-3.5 w-3.5 ml-auto transition-transform duration-200"
                :class="openSections.about ? 'rotate-180' : ''"
              />
            </button>
            <div 
              class="overflow-hidden transition-all duration-300 ease-in-out pl-8 bg-slate-900/30 rounded-xl"
              :class="openSections.about ? 'max-h-60 py-1 space-y-1' : 'max-h-0 py-0'"
            >
              <NuxtLink to="/about/who-we-are" class="mobile-drawer-sublink" @click="closeMobileMenu">Who We Are</NuxtLink>
              <NuxtLink to="/about/our-support" class="mobile-drawer-sublink" @click="closeMobileMenu">Our Support</NuxtLink>
              <NuxtLink to="/about/industries" class="mobile-drawer-sublink" @click="closeMobileMenu">Industries</NuxtLink>
              <NuxtLink to="/about/clients" class="mobile-drawer-sublink" @click="closeMobileMenu">Valuable Clients</NuxtLink>
            </div>
          </div>
          
          <!-- Products Section inside drawer -->
          <div class="border-b border-white/5 py-1">
            <button 
              @click="toggleSection('products')" 
              class="mobile-drawer-header-btn"
            >
              <Package class="h-4 w-4 mr-3 text-orange-500" />
              Our Products
              <ChevronDown 
                class="h-3.5 w-3.5 ml-auto transition-transform duration-200"
                :class="openSections.products ? 'rotate-180' : ''"
              />
            </button>
            <div 
              class="overflow-hidden transition-all duration-300 ease-in-out pl-8 bg-slate-900/30 rounded-xl"
              :class="openSections.products ? 'max-h-96 py-1 space-y-1' : 'max-h-0 py-0'"
            >
              <NuxtLink to="/products/retail-pos" class="mobile-drawer-sublink" @click="closeMobileMenu">RetailPos</NuxtLink>
              <NuxtLink to="https://cloudcellpos.lk/" target="_blank" class="mobile-drawer-sublink" @click="closeMobileMenu">CloudCell</NuxtLink>
              <NuxtLink to="/products/cloud-chef" class="mobile-drawer-sublink" @click="closeMobileMenu">CloudChef</NuxtLink>
              <NuxtLink to="/products/dmis" class="mobile-drawer-sublink" @click="closeMobileMenu">DMIS</NuxtLink>
              <NuxtLink to="/products/pawning-master" class="mobile-drawer-sublink" @click="closeMobileMenu">PawningMaster</NuxtLink>
              <NuxtLink to="https://barpos.lk/" target="_blank" class="mobile-drawer-sublink" @click="closeMobileMenu">Barpos.lk</NuxtLink>
              <NuxtLink to="/products/laundry-master" class="mobile-drawer-sublink" @click="closeMobileMenu">LaundryMaster</NuxtLink>
              <NuxtLink to="/products/auto-plus" class="mobile-drawer-sublink" @click="closeMobileMenu">Auto+</NuxtLink>
              <NuxtLink to="/products/loan-master" class="mobile-drawer-sublink" @click="closeMobileMenu">LoanMaster</NuxtLink>
              <NuxtLink to="/products/repair-master" class="mobile-drawer-sublink" @click="closeMobileMenu">RepairMaster</NuxtLink>
            </div>
          </div>
          
          <NuxtLink to="/blog" class="mobile-drawer-link" @click="closeMobileMenu">
            <FileText class="h-4 w-4 mr-3 text-orange-500" />
            Blog
          </NuxtLink>
          
          <NuxtLink to="/shop" class="mobile-drawer-link" @click="closeMobileMenu">
            <ShoppingCart class="h-4 w-4 mr-3 text-orange-500" />
            Shop
          </NuxtLink>
          
          <NuxtLink to="/contact" class="mobile-drawer-link" @click="closeMobileMenu">
            <MessageSquare class="h-4 w-4 mr-3 text-orange-500" />
            Contact Us
          </NuxtLink>
        </div>
      </div>
      
      <!-- Mobile Drawer Contact Info -->
      <div class="p-4 bg-slate-900 border-t border-white/10 space-y-3">
        <div class="flex items-center space-x-2.5">
          <Phone class="h-4 w-4 text-orange-500" />
          <a href="tel:0702967270" class="text-xs font-semibold text-white tracking-wider">070 296 7270</a>
        </div>
        <button 
          @click="openFormWrapper" 
          class="block w-full text-center bg-orange-500 text-white py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg shadow-orange-500/20 hover:bg-orange-600 transition-colors"
        >
          Get Started
        </button>
      </div>
    </div>

    <!-- PREMIUM FLOATING MOBILE BOTTOM NAVIGATION BAR -->
    <div 
      class="fixed bottom-3 left-4 right-4 z-40 bg-slate-950/85 backdrop-blur-xl border border-white/10 rounded-2xl h-16 flex lg:hidden items-center justify-around px-2 shadow-2xl transition-all duration-300"
    >
      <NuxtLink to="/" class="flex flex-col items-center justify-center space-y-1 text-[10px] font-medium text-slate-400 hover:text-white transition-colors" active-class="text-orange-500 font-bold" exact-active-class="text-orange-500 font-bold">
        <Home class="h-4 w-4" />
        <span>Home</span>
      </NuxtLink>

      <NuxtLink to="/about/industries" class="flex flex-col items-center justify-center space-y-1 text-[10px] font-medium text-slate-400 hover:text-white transition-colors" active-class="text-orange-500 font-bold">
        <Package class="h-4 w-4" />
        <span>Products</span>
      </NuxtLink>

      <NuxtLink to="/about/clients" class="flex flex-col items-center justify-center space-y-1 text-[10px] font-medium text-slate-400 hover:text-white transition-colors" active-class="text-orange-500 font-bold">
        <MapPin class="h-4 w-4" />
        <span>Clients</span>
      </NuxtLink>

      <NuxtLink to="/contact" class="flex flex-col items-center justify-center space-y-1 text-[10px] font-medium text-slate-400 hover:text-white transition-colors" active-class="text-orange-500 font-bold">
        <Phone class="h-4 w-4" />
        <span>Contact</span>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { 
  Menu, X, ChevronDown, Home, Info, Package, FileText, ShoppingCart, MessageSquare, Phone, MapPin 
} from 'lucide-vue-next'
import { useSmartForm } from '~/composables/useSmartForm'

const { openForm } = useSmartForm()

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const openSections = reactive({
  about: false,
  products: false
})

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
  if (isMobileMenuOpen.value) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
}

const openFormWrapper = () => {
  closeMobileMenu()
  openForm()
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  document.body.style.overflow = ''
}

const toggleSection = (section) => {
  openSections[section] = !openSections[section]
}

onMounted(() => {
  const handleScroll = () => {
    isScrolled.value = window.scrollY > 50
  }
  handleScroll()
  window.addEventListener('scroll', handleScroll)
  
  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
    document.body.style.overflow = ''
  })
})
</script>

<style scoped>
.nav-link {
  @apply text-gray-700 hover:text-orange-600 font-semibold transition-colors duration-200 py-2 text-sm tracking-wide;
}

.dropdown-card {
  @apply flex flex-col p-2.5 rounded-lg hover:bg-orange-50/70 border border-transparent hover:border-orange-100/60 transition-all duration-300 transform hover:scale-[1.01] cursor-pointer;
}

/* Mobile App Drawer Link Elements */
.mobile-drawer-link {
  @apply flex items-center px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 font-semibold text-sm rounded-xl;
}

.mobile-drawer-header-btn {
  @apply flex items-center w-full px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 font-semibold text-sm rounded-xl text-left;
}

.mobile-drawer-sublink {
  @apply block px-6 py-2.5 text-xs text-gray-400 hover:text-orange-500 hover:bg-white/5 transition-all duration-200 rounded-lg;
}

.router-link-active.mobile-drawer-link {
  @apply bg-orange-500/10 text-orange-400 border-l-2 border-orange-500 pl-3.5;
}
</style>