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
          <span class="text-sm font-medium text-orange-800 tracking-wide">POS Hardware Store</span>
        </div>
        
        <h1 class="text-4xl md:text-6xl font-black text-slate-900 tracking-tight mb-6 animate-fade-in-up animation-delay-100">
          Professional <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">POS Equipment</span>
        </h1>
        
        <p class="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-10 animate-fade-in-up animation-delay-200">
          Complete your point of sale setup with high-quality, reliable hardware built for the demands of modern business operations.
        </p>

        <!-- Category Filter -->
        <div class="flex flex-wrap justify-center gap-3 lg:gap-4 animate-fade-in-up animation-delay-300">
          <button 
            @click="selectedCategory = 'all'"
            :class="[
              'px-6 py-3 rounded-2xl font-bold transition-all duration-300',
              selectedCategory === 'all' 
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30 transform hover:-translate-y-1' 
                : 'bg-white text-slate-600 hover:bg-orange-50 hover:text-orange-600 border border-slate-200'
            ]"
          >
            All Hardware
          </button>
          <button 
            v-for="category in categories" 
            :key="category"
            @click="selectedCategory = category"
            :class="[
              'px-6 py-3 rounded-2xl font-bold transition-all duration-300 capitalize',
              selectedCategory === category 
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30 transform hover:-translate-y-1' 
                : 'bg-white text-slate-600 hover:bg-orange-50 hover:text-orange-600 border border-slate-200'
            ]"
          >
            {{ category }}
          </button>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="relative z-10 pb-24 -mt-10 lg:-mt-12">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(product, index) in filteredProducts" 
            :key="product.id"
            class="bg-white rounded-[2rem] p-4 border border-slate-200 shadow-xl shadow-slate-200/50 group animate-fade-in-up"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <!-- Product Image -->
            <div class="relative h-64 rounded-3xl overflow-hidden bg-slate-50 mb-6 cursor-pointer" @click="viewProduct(product)">
              <div class="absolute inset-0 bg-orange-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 mix-blend-overlay"></div>
              <img 
                :src="product.image" 
                :alt="product.name"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              <div class="absolute top-4 left-4 z-20">
                <span class="bg-white/90 backdrop-blur text-orange-600 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-sm">
                  {{ product.category }}
                </span>
              </div>
              <div v-if="product.badge" class="absolute top-4 right-4 z-20">
                <span class="bg-amber-500 text-white px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-sm">
                  {{ product.badge }}
                </span>
              </div>
            </div>

            <!-- Product Info -->
            <div class="px-2 pb-2">
              <h3 class="text-xl font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors cursor-pointer" @click="viewProduct(product)">
                {{ product.name }}
              </h3>
              <p class="text-slate-500 text-sm font-light mb-6 line-clamp-2 leading-relaxed">{{ product.description }}</p>
              
              <!-- Features Mini -->
              <div class="mb-6">
                <ul class="space-y-2">
                  <li v-for="feature in product.features.slice(0, 3)" :key="feature" class="text-xs text-slate-600 flex items-center font-medium">
                    <div class="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                      <Check class="h-2.5 w-2.5 text-emerald-600 flex-shrink-0" />
                    </div>
                    {{ feature }}
                  </li>
                </ul>
              </div>

              <!-- Price and Actions -->
              <div class="flex items-center justify-between pt-6 border-t border-slate-100">
                <div>
                  <span class="text-2xl font-black text-slate-900">Rs {{ product.price.toLocaleString() }}</span>
                  <p class="text-xs text-orange-600 font-bold uppercase tracking-wider mt-1">{{ product.warranty }}</p>
                </div>
                <div class="flex space-x-3">
                  <button 
                    @click="viewProduct(product)"
                    class="w-12 h-12 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-2xl flex items-center justify-center transition-colors"
                    title="View Details"
                  >
                    <Eye class="h-5 w-5" />
                  </button>
                  <button 
                    @click="contactForProduct(product)"
                    class="bg-slate-900 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl transition-all duration-300 font-bold shadow-lg shadow-slate-900/20 hover:shadow-orange-500/30"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Product Details Modal -->
    <div 
      v-if="selectedProduct" 
      class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 lg:p-8 animate-fade-in-up"
      style="animation-duration: 0.3s;"
      @click="closeModal"
    >
      <div 
        class="bg-white rounded-[2rem] lg:rounded-[3rem] max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
        @click.stop
      >
        <button 
          @click="closeModal"
          class="absolute top-6 right-6 z-30 w-12 h-12 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-slate-900 hover:bg-slate-100 transition-colors shadow-sm border border-slate-200"
        >
          <X class="h-5 w-5" />
        </button>

        <div class="grid grid-cols-1 lg:grid-cols-5 gap-0">
          <!-- Product Image -->
          <div class="lg:col-span-2 h-72 lg:h-full bg-slate-50 relative">
            <img 
              :src="selectedProduct.image" 
              :alt="selectedProduct.name"
              class="w-full h-full object-cover"
            />
          </div>

          <!-- Product Details -->
          <div class="lg:col-span-3 p-8 lg:p-12">
            <div class="flex items-center space-x-3 mb-6">
              <span class="bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                {{ selectedProduct.category }}
              </span>
              <span v-if="selectedProduct.badge" class="bg-amber-100 text-amber-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                {{ selectedProduct.badge }}
              </span>
            </div>

            <h2 class="text-3xl lg:text-4xl font-black text-slate-900 mb-4">{{ selectedProduct.name }}</h2>
            <p class="text-slate-500 font-light text-lg mb-8 leading-relaxed">{{ selectedProduct.description }}</p>

            <!-- Price -->
            <div class="bg-slate-50 rounded-3xl p-6 mb-8 flex items-center justify-between border border-slate-100">
              <div>
                <p class="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Price</p>
                <span class="text-4xl font-black text-orange-600">Rs {{ selectedProduct.price.toLocaleString() }}</span>
              </div>
              <div class="text-right">
                <div class="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
                  <Shield class="w-4 h-4 text-emerald-500" />
                  <span class="text-sm font-bold text-slate-700">{{ selectedProduct.warranty }}</span>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <!-- Features -->
              <div>
                <h3 class="text-lg font-bold text-slate-900 mb-4">Key Features</h3>
                <ul class="space-y-3">
                  <li v-for="feature in selectedProduct.features" :key="feature" class="text-sm text-slate-600 flex items-start font-medium">
                    <div class="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mr-3 mt-0.5">
                      <Check class="h-3 w-3 text-emerald-600 flex-shrink-0" />
                    </div>
                    {{ feature }}
                  </li>
                </ul>
              </div>

              <!-- Specifications -->
              <div v-if="selectedProduct.specifications">
                <h3 class="text-lg font-bold text-slate-900 mb-4">Specifications</h3>
                <div class="space-y-3">
                  <div v-for="(value, key) in selectedProduct.specifications" :key="key" class="flex flex-col border-b border-slate-100 pb-2">
                    <span class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{{ key.replace(/([A-Z])/g, ' $1').trim() }}</span>
                    <span class="text-sm text-slate-800 font-medium">{{ value }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-4">
              <button 
                @click="contactForProduct(selectedProduct)"
                class="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white py-4 px-6 rounded-2xl font-bold transition-all duration-300 shadow-lg shadow-orange-500/30 transform hover:-translate-y-1 text-center"
              >
                Inquire Now
              </button>
              <button 
                @click="requestQuote(selectedProduct)"
                class="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 py-4 px-6 rounded-2xl font-bold transition-all duration-300 text-center border border-slate-200"
              >
                Request Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Why Choose Our Hardware -->
    <section class="py-24 bg-white border-t border-slate-100">
      <div class="container-custom">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
            Built for <span class="text-orange-600">Business</span>
          </h2>
          <p class="text-lg text-slate-600 font-light max-w-2xl mx-auto">
            Professional-grade equipment backed by comprehensive support and comprehensive warranties.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div 
            v-for="(benefit, index) in benefits" 
            :key="benefit.title"
            class="bg-slate-50 rounded-3xl p-8 text-center border border-slate-100 hover:border-orange-200 hover:bg-orange-50/50 transition-colors duration-300"
          >
            <div class="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-slate-200">
              <component :is="benefit.icon" class="h-8 w-8 text-orange-500" />
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">{{ benefit.title }}</h3>
            <p class="text-slate-500 font-light">{{ benefit.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact CTA Section -->
    <section class="py-24 relative overflow-hidden">
      <div class="absolute inset-0 bg-slate-950">
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8ed7c83a7f?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
      </div>
      <div class="container-custom relative z-10 text-center">
        <h2 class="text-4xl md:text-6xl font-black text-white tracking-tight mb-6">
          Need a custom <span class="text-orange-500">Hardware Setup?</span>
        </h2>
        <p class="text-slate-400 text-xl font-light mb-12 max-w-2xl mx-auto">
          Our experts can help you select and configure the perfect hardware package for your business needs and budget.
        </p>
        
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <NuxtLink 
            to="/contact" 
            class="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold rounded-2xl hover:shadow-[0_0_40px_rgba(249,115,22,0.4)] transition-all duration-300 transform hover:-translate-y-1"
          >
            Get Expert Consultation
          </NuxtLink>
          <button 
            @click="requestBulkQuote"
            class="w-full sm:w-auto px-8 py-4 bg-white/10 text-white font-bold rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
          >
            Request Bulk Pricing
          </button>
        </div>

        <div class="flex flex-col md:flex-row items-center justify-center gap-8 text-slate-300 font-medium">
          <a href="tel:0702967270" class="flex items-center space-x-3 hover:text-orange-400 transition-colors">
            <Phone class="h-5 w-5" />
            <span>070 296 7270</span>
          </a>
          <a href="tel:0252264723" class="flex items-center space-x-3 hover:text-orange-400 transition-colors">
            <Phone class="h-5 w-5" />
            <span>025 2264 723</span>
          </a>
          <a href="mailto:info@posmasters.lk" class="flex items-center space-x-3 hover:text-orange-400 transition-colors">
            <Mail class="h-5 w-5" />
            <span>info@posmasters.lk</span>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { 
  Check, Eye, X, Phone, Mail, Shield, Truck, Headphones, Award
} from 'lucide-vue-next'

// SEO
useHead({
  title: 'POS Hardware Shop - Touch Screens, Printers, Scanners | POS Masters Sri Lanka',
  meta: [
    { 
      name: 'description', 
      content: 'Shop professional POS hardware in Sri Lanka. Touch screen i5 machines, thermal printers, barcode scanners, cash drawers, and more. Quality equipment with warranty and support.' 
    },
    { 
      name: 'keywords', 
      content: 'POS hardware Sri Lanka, touch screen POS, thermal printer, barcode scanner, cash drawer, POS equipment, hardware shop, business equipment' 
    }
  ]
})

const selectedCategory = ref('all')
const selectedProduct = ref(null)

const categories = ['computers', 'printers', 'scanners', 'accessories']

const products = [
  {
    id: 1,
    name: 'Touch Screen i5 Machine',
    category: 'computers',
    price: 165000,
    warranty: '1 Year Warranty',
    badge: 'Popular',
    image: '/images/shop/touch-screen-i5-machine.jpg',
    description: 'High-performance all-in-one POS terminal with Intel i5 processor, perfect for retail and restaurant operations.',
    features: [
      'Intel i5 Processor (Latest Generation)',
      '15" Capacitive Touch Screen',
      '8GB RAM, 256GB SSD',
      'Windows 11 Pro',
      'Built-in WiFi & Ethernet',
      'Multiple USB Ports',
      'VESA Mount Compatible',
      'Fanless Design for Silent Operation'
    ],
    specifications: {
      processor: 'Intel i5 11th Gen',
      memory: '8GB DDR4',
      storage: '256GB SSD',
      display: '15" Capacitive Touch',
      os: 'Windows 11 Pro',
      connectivity: 'WiFi, Ethernet, USB 3.0',
      dimensions: '380 x 280 x 45mm'
    }
  },
  {
    id: 2,
    name: 'POS Thermal Printer',
    category: 'printers',
    price: 24500,
    warranty: '1 Year Warranty',
    image: '/images/shop/pos-thermal-printer.jpg',
    description: 'High-speed thermal receipt printer with auto-cutter, perfect for retail and restaurant environments.',
    features: [
      '80mm Thermal Printing',
      'Auto-Cutter Function',
      'High Print Speed (250mm/sec)',
      'USB & Ethernet Connectivity',
      'ESC/POS Command Compatible',
      'Paper Low Sensor',
      'Compact Design',
      'Easy Paper Loading'
    ],
    specifications: {
      printWidth: '80mm (3.15")',
      printSpeed: '250mm/sec',
      connectivity: 'USB, Ethernet, Serial',
      paperRoll: '80mm x 80mm',
      cutter: 'Auto-cutter (Partial)',
      dimensions: '145 x 195 x 148mm'
    }
  },
  {
    id: 3,
    name: 'Barcode Scanner',
    category: 'scanners',
    price: 15500,
    warranty: '1 Year Warranty',
    image: '/images/shop/barcode-scanner.jpg',
    description: 'Professional 2D barcode scanner with excellent scanning performance for all standard barcodes.',
    features: [
      '2D Barcode Scanning',
      'Omnidirectional Scanning',
      'USB Plug & Play',
      'Durable Construction',
      'Fast Scanning Speed',
      'Multiple Interface Options',
      'Ergonomic Design',
      'LED Aiming System'
    ],
    specifications: {
      scanType: '2D Area Imager',
      barcodes: '1D, 2D, QR Codes',
      interface: 'USB, RS232',
      scanRate: '60 scans/sec',
      range: '0-500mm',
      dimensions: '160 x 70 x 95mm'
    }
  },
  {
    id: 4,
    name: 'Cash Drawer',
    category: 'accessories',
    price: 15500,
    warranty: '1 Year Warranty',
    image: '/images/shop/cash-drawer.jpg',
    description: 'Heavy-duty cash drawer with 5 bill compartments and 8 coin compartments for secure cash management.',
    features: [
      '5 Bill Compartments',
      '8 Coin Compartments',
      'Heavy-Duty Steel Construction',
      'Automatic Opening',
      'Manual Key Override',
      'Removable Cash Tray',
      'Under-Counter Mounting',
      'Multiple Interface Options'
    ],
    specifications: {
      billSlots: '5 Compartments',
      coinSlots: '8 Compartments',
      interface: 'RJ11, USB',
      material: 'Steel Construction',
      lock: 'Key Lock with Override',
      dimensions: '410 x 420 x 100mm'
    }
  },
  {
    id: 5,
    name: 'Barcode Printer (Xprinter)',
    category: 'printers',
    price: 39500,
    warranty: '1 Year Warranty',
    badge: 'Professional',
    image: '/images/shop/barcode-printer-xprinter.jpg',
    description: 'Professional thermal transfer barcode label printer for high-volume printing applications.',
    features: [
      'Thermal Transfer & Direct Thermal',
      '4" Print Width',
      'High Resolution (300 DPI)',
      'Fast Print Speed',
      'Multiple Connectivity Options',
      'Easy Media Loading',
      'Durable Metal Construction',
      'ZPL & EPL Compatible'
    ],
    specifications: {
      printMethod: 'Thermal Transfer/Direct',
      printWidth: '4.09" (104mm)',
      resolution: '300 DPI',
      printSpeed: '6 ips (152mm/sec)',
      connectivity: 'USB, Ethernet, Serial',
      mediaTypes: 'Labels, Tags, Receipts',
      dimensions: '245 x 370 x 190mm'
    }
  }
]

const benefits = [
  {
    title: 'Quality Guarantee',
    icon: Shield,
    description: 'All hardware comes with manufacturer warranty and quality assurance'
  },
  {
    title: 'Fast Delivery',
    icon: Truck,
    description: 'Quick delivery across Sri Lanka with professional installation support'
  },
  {
    title: '24/7 Support',
    icon: Headphones,
    description: 'Round-the-clock technical support for all hardware issues'
  },
  {
    title: 'Certified Products',
    icon: Award,
    description: 'All products are certified and tested for reliability and performance'
  }
]

const filteredProducts = computed(() => {
  if (selectedCategory.value === 'all') {
    return products
  }
  return products.filter(product => product.category === selectedCategory.value)
})

const viewProduct = (product) => {
  selectedProduct.value = product
}

const closeModal = () => {
  selectedProduct.value = null
}

const contactForProduct = (product) => {
  // Navigate to contact page with product info
  navigateTo(`/contact?product=${encodeURIComponent(product.name)}&price=${product.price}`)
}

const requestQuote = (product) => {
  // Navigate to contact page with quote request
  navigateTo(`/contact?quote=${encodeURIComponent(product.name)}&price=${product.price}`)
}

const requestBulkQuote = () => {
  navigateTo('/contact?bulk=true')
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>