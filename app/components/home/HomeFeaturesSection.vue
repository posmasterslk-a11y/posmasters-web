<template>
  <section class="relative py-20 px-4 sm:px-6 lg:px-8 bg-white text-gray-900 overflow-hidden">
    <!-- Clean, light grid overlay and subtle glowing effects -->
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#00000002_1px,transparent_1px),linear-gradient(to_bottom,#00000002_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>
    <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-100/30 rounded-full filter blur-[100px] pointer-events-none"></div>
    <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-50/30 rounded-full filter blur-[100px] pointer-events-none"></div>

    <div class="container-custom relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-12 scroll-animate">
        <span class="px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 text-xs font-semibold tracking-wider uppercase inline-block mb-3.5">
          Uncompromised Capabilities
        </span>
        <h2 class="text-3xl md:text-4xl font-black text-gray-900 mb-3 tracking-tight leading-tight">
          Our <span class="bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-amber-500">Powerful Features</span>
        </h2>
        <p class="text-sm md:text-base text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
          Everything you need to manage, track, and scale your business operations, all packed inside one robust cloud POS ecosystem.
        </p>
      </div>

      <!-- Compact 4-Column Card Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div 
          v-for="(feature, index) in features" 
          :key="feature.title"
          class="group relative bg-slate-50/50 backdrop-blur-md rounded-xl border border-gray-100 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:bg-white hover:shadow-[0_8px_30px_rgba(249,115,22,0.06)] cursor-pointer scroll-animate"
          :style="{ animationDelay: `${index * 0.03}s` }"
        >
          <!-- Subtle top line animation on hover -->
          <div class="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-500 to-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>

          <!-- Compact Icon Container -->
          <div class="w-9 h-9 bg-orange-500/10 border border-orange-500/20 rounded-lg flex items-center justify-center mb-3 transition-all duration-300 group-hover:bg-orange-500 group-hover:scale-105 group-hover:shadow-[0_0_10px_rgba(249,115,22,0.25)]">
            <component :is="feature.icon" class="h-4.5 w-4.5 text-orange-600 transition-colors duration-300 group-hover:text-white" />
          </div>

          <!-- Feature Details (Small Font) -->
          <h3 class="text-sm font-bold text-gray-900 mb-1 group-hover:text-orange-600 transition-colors duration-200">
            {{ feature.title }}
          </h3>
          <p class="text-gray-500 text-[11px] leading-normal font-light">
            {{ feature.description }}
          </p>
        </div>
      </div>

      <!-- Intuitive User Interface Section -->
      <div class="mt-24 pt-12 border-t border-gray-100 scroll-animate">
        <div class="text-center mb-12">
          <span class="px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-600 text-xs font-semibold tracking-wider uppercase inline-block mb-3.5">
            Stunning User Experience
          </span>
          <h3 class="text-2xl md:text-3xl font-black text-gray-900 mb-3 tracking-tight">
            Intuitive User Interface
          </h3>
          <p class="text-sm text-gray-500 mb-5 max-w-xl mx-auto font-light">
            Clean, modern, and high-performance screens built explicitly to deliver absolute speed and precision to your cashiers.
          </p>

          <!-- Hotlines Badge -->
          <div class="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-bold text-orange-600 font-mono">
            <div class="flex items-center space-x-2">
              <Phone class="h-4 w-4" />
              <span>070 296 7270</span>
            </div>
            <span class="text-gray-300 hidden sm:block">|</span>
            <div class="flex items-center space-x-2">
              <Phone class="h-4 w-4" />
              <span>071 0639 781</span>
            </div>
            <span class="text-gray-300 hidden sm:block">|</span>
            <div class="flex items-center space-x-2">
              <Phone class="h-4 w-4" />
              <span>025 2264 723</span>
            </div>
          </div>
        </div>
        
        <!-- Interface Screenshots Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <!-- Invoice Window -->
          <div class="relative bg-white border border-gray-100 rounded-2xl p-4 overflow-hidden group hover:border-orange-500/25 hover:shadow-[0_12px_30px_rgba(249,115,22,0.04)] transition-all duration-300">
            <div class="relative rounded-xl overflow-hidden h-52 mb-4">
              <img 
                src="/images/home/interface/invoice window.png" 
                alt="Professional Invoice Management Interface" 
                class="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent"></div>
              <div class="absolute bottom-3 left-3 text-white">
                <h4 class="font-bold text-base mb-0.5">Invoice Management</h4>
                <p class="text-[10px] text-gray-200 opacity-90">Billing workspace & templates</p>
              </div>
            </div>
            <div class="space-y-2">
              <div class="flex items-center text-xs text-gray-600">
                <Check class="h-3.5 w-3.5 text-emerald-500 mr-2 flex-shrink-0" />
                <span>Customizable professional invoices & receipt structures</span>
              </div>
              <div class="flex items-center text-xs text-gray-600">
                <Check class="h-3.5 w-3.5 text-emerald-500 mr-2 flex-shrink-0" />
                <span>Real-time billing, credit logs & customer ledger updates</span>
              </div>
            </div>
          </div>

          <!-- Payment Collection Interface -->
          <div class="relative bg-white border border-gray-100 rounded-2xl p-4 overflow-hidden group hover:border-orange-500/25 hover:shadow-[0_12px_30px_rgba(249,115,22,0.04)] transition-all duration-300">
            <div class="relative rounded-xl overflow-hidden h-52 mb-4">
              <img 
                src="/images/home/interface/cash  window payment collect card cash.png" 
                alt="Advanced Payment Collection System" 
                class="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent"></div>
              <div class="absolute bottom-3 left-3 text-white">
                <h4 class="font-bold text-base mb-0.5">Payment Processing</h4>
                <p class="text-[10px] text-gray-200 opacity-90">Accept Multi-Payments secure & fast</p>
              </div>
            </div>
            <div class="space-y-2">
              <div class="flex items-center text-xs text-gray-600">
                <Check class="h-3.5 w-3.5 text-emerald-500 mr-2 flex-shrink-0" />
                <span>Simultaneous splits for cash, cards, credit, & cheques</span>
              </div>
              <div class="flex items-center text-xs text-gray-600">
                <Check class="h-3.5 w-3.5 text-emerald-500 mr-2 flex-shrink-0" />
                <span>Instant cashier drawer logs and reconciliation sheets</span>
              </div>
            </div>
          </div>

          <!-- User Role Management -->
          <div class="relative bg-white border border-gray-100 rounded-2xl p-4 overflow-hidden group hover:border-orange-500/25 hover:shadow-[0_12px_30px_rgba(249,115,22,0.04)] transition-all duration-300">
            <div class="relative rounded-xl overflow-hidden h-52 mb-4">
              <img 
                src="/images/home/interface/User-Role-Management-UI.png" 
                alt="Comprehensive User Role Management" 
                class="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent"></div>
              <div class="absolute bottom-3 left-3 text-white">
                <h4 class="font-bold text-base mb-0.5">Role Management</h4>
                <p class="text-[10px] text-gray-200 opacity-90">Complete control over user permissions</p>
              </div>
            </div>
            <div class="space-y-2">
              <div class="flex items-center text-xs text-gray-600">
                <Check class="h-3.5 w-3.5 text-emerald-500 mr-2 flex-shrink-0" />
                <span>Limit bill cancellations, manual price changes, or report viewings</span>
              </div>
              <div class="flex items-center text-xs text-gray-600">
                <Check class="h-3.5 w-3.5 text-emerald-500 mr-2 flex-shrink-0" />
                <span>Traceable audit trail for cashiers, supervisors, & owners</span>
              </div>
            </div>
          </div>

          <!-- Inventory Management -->
          <div class="relative bg-white border border-gray-100 rounded-2xl p-4 overflow-hidden group hover:border-orange-500/25 hover:shadow-[0_12px_30px_rgba(249,115,22,0.04)] transition-all duration-300">
            <div class="relative rounded-xl overflow-hidden h-52 mb-4">
              <img 
                src="/images/home/interface/Inv-Managemenet.png" 
                alt="Advanced Inventory Management System" 
                class="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent"></div>
              <div class="absolute bottom-3 left-3 text-white">
                <h4 class="font-bold text-base mb-0.5">Inventory Workspace</h4>
                <p class="text-[10px] text-gray-200 opacity-90">Precision inventory controls</p>
              </div>
            </div>
            <div class="space-y-2">
              <div class="flex items-center text-xs text-gray-600">
                <Check class="h-3.5 w-3.5 text-emerald-500 mr-2 flex-shrink-0" />
                <span>GRN documentation, barcode creations & bulk stock updates</span>
              </div>
              <div class="flex items-center text-xs text-gray-600">
                <Check class="h-3.5 w-3.5 text-emerald-500 mr-2 flex-shrink-0" />
                <span>Automatic low-stock SMS alerts, min/max calculations</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Interface Features Highlight (Why we stand out) -->
        <div class="bg-gradient-to-br from-slate-50 to-orange-50/50 border border-gray-100 rounded-2xl p-8 mb-12 relative overflow-hidden">
          <div class="text-center mb-8 relative z-10">
            <h4 class="text-xl font-bold text-gray-900 mb-2">Why Our Interface Stands Out</h4>
            <p class="text-xs text-gray-500 max-w-xl mx-auto font-light">
              We design workflows around real cashiers, making invoicing ultra-fast while protecting data security.
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            <div class="text-center group cursor-pointer p-3 rounded-xl hover:bg-white border border-transparent hover:border-gray-100 transition-all duration-300">
              <div class="w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-orange-500 group-hover:scale-105 transition-all">
                <Monitor class="h-5 w-5 text-orange-500 group-hover:text-white" />
              </div>
              <h5 class="font-bold text-xs text-gray-900 mb-1">Modern Layout</h5>
              <p class="text-[10px] text-gray-500 leading-relaxed font-light">Intuitive layout profiles that cashiers master in less than 30 minutes.</p>
            </div>
            
            <div class="text-center group cursor-pointer p-3 rounded-xl hover:bg-white border border-transparent hover:border-gray-100 transition-all duration-300">
              <div class="w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-orange-500 group-hover:scale-105 transition-all">
                <Zap class="h-5 w-5 text-orange-500 group-hover:text-white" />
              </div>
              <h5 class="font-bold text-xs text-gray-900 mb-1">Instant Speeds</h5>
              <p class="text-[10px] text-gray-500 leading-relaxed font-light">Optimized keyboard billing workflows for grocery desks.</p>
            </div>
            
            <div class="text-center group cursor-pointer p-3 rounded-xl hover:bg-white border border-transparent hover:border-gray-100 transition-all duration-300">
              <div class="w-10 h-10 bg-orange-500/10 border border-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-orange-500 group-hover:scale-105 transition-all">
                <Users class="h-5 w-5 text-orange-500 group-hover:text-white" />
              </div>
              <h5 class="font-bold text-xs text-gray-900 mb-1">Operator Friendly</h5>
              <p class="text-[10px] text-gray-500 leading-relaxed font-light">Simplified task steps with clear alerts, reducing key errors.</p>
            </div>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="text-center">
          <div class="bg-gradient-to-r from-orange-600 to-amber-600 rounded-2xl p-6 text-white shadow-xl shadow-orange-950/10 relative overflow-hidden group max-w-2xl mx-auto">
            <div class="absolute -top-12 -left-12 w-48 h-48 bg-white/5 rounded-full filter blur-xl group-hover:scale-110 transition-transform duration-500 pointer-events-none"></div>
            <h4 class="text-lg md:text-xl font-black mb-2 relative z-10">Experience the Interface Yourself</h4>
            <p class="mb-5 opacity-95 text-xs font-light relative z-10 max-w-md mx-auto">Get a personalized, live walk-through from our software specialists to see POS Master in action.</p>
            <div class="flex flex-col sm:flex-row gap-3 justify-center items-center relative z-10">
              <NuxtLink 
                to="/contact" 
                class="bg-white text-orange-600 hover:bg-slate-50 font-bold py-2.5 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md text-xs"
              >
                Request Live Demo
              </NuxtLink>
              <div class="flex items-center space-x-2 text-base font-mono font-bold">
                <Phone class="h-4.5 w-4.5 animate-pulse" />
                <span>070 296 7270</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { 
  Monitor, FileText, Package, BarChart3, Cloud, BookOpen, 
  Users, Truck, Wallet, MessageSquare, CreditCard, Building,
  FileBarChart, Receipt, DollarSign, UserCheck, Shield, Code, Phone,
  Check, Zap
} from 'lucide-vue-next'

const features = [
  {
    title: 'User-Friendly Interface',
    icon: Monitor,
    description: 'Intuitive design that requires minimal training for your staff'
  },
  {
    title: 'Invoicing and Billing',
    icon: FileText,
    description: 'Professional invoices with customizable templates and automated billing'
  },
  {
    title: 'Inventory Management',
    icon: Package,
    description: 'Real-time stock tracking with low stock alerts and automated reordering'
  },
  {
    title: 'Sales Analytics',
    icon: BarChart3,
    description: 'Comprehensive reports and insights to drive business decisions'
  },
  {
    title: 'Cloud Accessibility',
    icon: Cloud,
    description: 'Access your business data from anywhere, anytime with cloud sync'
  },
  {
    title: 'Chq Book Management',
    icon: BookOpen,
    description: 'Complete cheque book tracking and payment management'
  },
  {
    title: 'User Permission / Role Management',
    icon: Users,
    description: 'Control access levels and permissions for different user roles'
  },
  {
    title: 'Good Received Note',
    icon: Truck,
    description: 'Track incoming inventory with detailed receiving documentation'
  },
  {
    title: 'Cashbook',
    icon: Wallet,
    description: 'Complete cash flow management with detailed transaction records'
  },
  {
    title: 'SMS Feature',
    icon: MessageSquare,
    description: 'Automated customer notifications and promotional messaging'
  },
  {
    title: 'Multiple Payment Options',
    icon: CreditCard,
    description: 'Accept Card, Cash, Bank transfers, Cheques, and Credit payments'
  },
  {
    title: 'Bank Management',
    icon: Building,
    description: 'Multi-bank account management with reconciliation features'
  },
  {
    title: 'All Reports',
    icon: FileBarChart,
    description: 'Comprehensive reporting suite for all business operations'
  },
  {
    title: 'Customizable Receipts',
    icon: Receipt,
    description: 'Design and customize receipts with your branding and information'
  },
  {
    title: 'Payment Flexibility',
    icon: DollarSign,
    description: 'Flexible payment terms and installment management'
  },
  {
    title: 'Customer Relationship Management (CRM)',
    icon: UserCheck,
    description: 'Maintain customer profiles, purchase history, and loyalty programs'
  },
  {
    title: 'Security and Compliance',
    icon: Shield,
    description: 'Bank-level security with data encryption and compliance standards'
  },
  {
    title: 'Custom Development',
    icon: Code,
    description: 'Tailored solutions to meet your specific business requirements'
  }
]
</script>