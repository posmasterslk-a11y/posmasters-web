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
          <span class="text-sm font-medium text-orange-800 tracking-wide">Resources & Updates</span>
        </div>
        
        <h1 class="text-4xl md:text-6xl font-black text-slate-900 tracking-tight mb-6 animate-fade-in-up animation-delay-100">
          The POS Masters <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Blog</span>
        </h1>
        
        <p class="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed mb-10 animate-fade-in-up animation-delay-200">
          Expert insights, tips, and guides about point of sale software, business management, and retail technology in Sri Lanka.
        </p>
      </div>
    </section>

    <!-- Featured Article -->
    <section class="relative z-10 pb-16 -mt-10 lg:-mt-12">
      <div class="container-custom">
        <div class="bg-white rounded-[2rem] lg:rounded-[3rem] p-4 border border-slate-200 shadow-xl shadow-slate-200/50 group animate-fade-in-up">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-[1.5rem] lg:rounded-[2.5rem]">
            <div class="p-8 lg:p-16 flex flex-col justify-center bg-white order-2 lg:order-1">
              <div class="flex items-center space-x-3 mb-6">
                <span class="bg-orange-100 text-orange-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider">
                  Featured
                </span>
                <span class="text-slate-500 text-sm font-medium flex items-center">
                  <span class="w-1.5 h-1.5 rounded-full bg-slate-300 mr-2"></span>
                  {{ formatDate(featuredArticle.date) }}
                </span>
              </div>
              <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-6 leading-tight group-hover:text-orange-600 transition-colors">
                <NuxtLink :to="featuredArticle.slug">{{ featuredArticle.title }}</NuxtLink>
              </h2>
              <p class="text-slate-500 text-lg font-light mb-8 leading-relaxed">{{ featuredArticle.excerpt }}</p>
              <div>
                <NuxtLink 
                  :to="featuredArticle.slug" 
                  class="inline-flex items-center bg-slate-900 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl transition-all duration-300 font-bold shadow-lg shadow-slate-900/20 hover:shadow-orange-500/30 group-btn"
                >
                  Read Full Article
                  <ArrowRight class="ml-2 h-5 w-5 transform group-btn-hover:translate-x-1 transition-transform" />
                </NuxtLink>
              </div>
            </div>
            <div class="h-64 lg:h-auto order-1 lg:order-2 relative overflow-hidden bg-slate-50">
              <NuxtLink :to="featuredArticle.slug" class="block w-full h-full">
                <div class="absolute inset-0 bg-orange-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 mix-blend-overlay"></div>
                <img 
                  :src="featuredArticle.image" 
                  :alt="featuredArticle.title"
                  class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Blog Articles Grid -->
    <section class="py-16 bg-slate-50">
      <div class="container-custom">
        <div class="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 class="text-3xl md:text-4xl font-black text-slate-900 mb-2">
              Latest Articles
            </h2>
            <p class="text-slate-500 text-lg font-light">
              Stay updated with the latest trends and insights in POS technology.
            </p>
          </div>
        </div>

        <!-- Filter Categories -->
        <div class="flex flex-wrap gap-3 lg:gap-4 mb-12">
          <button 
            @click="selectedCategory = 'all'"
            :class="[
              'px-6 py-3 rounded-2xl font-bold transition-all duration-300',
              selectedCategory === 'all' 
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30 transform hover:-translate-y-1' 
                : 'bg-white text-slate-600 hover:bg-orange-50 hover:text-orange-600 border border-slate-200 shadow-sm'
            ]"
          >
            All Articles
          </button>
          <button 
            v-for="category in categories" 
            :key="category"
            @click="selectedCategory = category"
            :class="[
              'px-6 py-3 rounded-2xl font-bold transition-all duration-300 capitalize',
              selectedCategory === category 
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30 transform hover:-translate-y-1' 
                : 'bg-white text-slate-600 hover:bg-orange-50 hover:text-orange-600 border border-slate-200 shadow-sm'
            ]"
          >
            {{ category }}
          </button>
        </div>

        <!-- Articles Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <article 
            v-for="(article, index) in filteredArticles" 
            :key="article.slug"
            class="bg-white rounded-[2rem] p-3 border border-slate-200 shadow-xl shadow-slate-200/40 group flex flex-col h-full animate-fade-in-up"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <NuxtLink :to="article.slug" class="block h-56 rounded-3xl overflow-hidden relative bg-slate-50 mb-6">
              <div class="absolute inset-0 bg-orange-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 mix-blend-overlay"></div>
              <img 
                :src="article.image" 
                :alt="article.title"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />
              <div class="absolute top-4 left-4 z-20">
                <span class="bg-white/90 backdrop-blur text-slate-900 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider shadow-sm">
                  {{ article.category }}
                </span>
              </div>
            </NuxtLink>
            
            <div class="px-3 pb-4 flex flex-col flex-grow">
              <div class="flex items-center text-xs text-slate-400 font-medium mb-3">
                <User class="h-3.5 w-3.5 mr-1" />
                <span class="mr-3">{{ article.author }}</span>
                <span class="w-1 h-1 rounded-full bg-slate-300 mr-3"></span>
                <span>{{ formatDate(article.date) }}</span>
              </div>
              
              <h3 class="text-xl font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-orange-600 transition-colors">
                <NuxtLink :to="article.slug">{{ article.title }}</NuxtLink>
              </h3>
              
              <p class="text-slate-500 text-sm font-light mb-6 line-clamp-3 leading-relaxed flex-grow">{{ article.excerpt }}</p>
              
              <div class="pt-4 border-t border-slate-100 mt-auto">
                <NuxtLink 
                  :to="article.slug" 
                  class="inline-flex items-center text-orange-600 font-bold text-sm group-hover:text-amber-500 transition-colors"
                >
                  Read Article
                  <ArrowRight class="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                </NuxtLink>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Newsletter Subscription Section -->
    <section class="py-24 relative overflow-hidden">
      <div class="absolute inset-0 bg-slate-950">
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
      </div>
      <div class="container-custom relative z-10">
        <div class="max-w-3xl mx-auto text-center">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-orange-500/10 mb-8 border border-orange-500/20">
            <Mail class="w-8 h-8 text-orange-400" />
          </div>
          <h2 class="text-4xl md:text-5xl font-black text-white tracking-tight mb-6">
            Stay ahead of the curve.
          </h2>
          <p class="text-slate-400 text-xl font-light mb-10">
            Join thousands of businesses getting our latest insights on POS technology, retail growth, and operations management.
          </p>
          
          <form @submit.prevent class="flex flex-col sm:flex-row gap-3 justify-center max-w-xl mx-auto relative z-20">
            <input 
              type="email" 
              placeholder="Enter your email address..."
              required
              class="flex-1 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white/10 transition-all font-medium backdrop-blur-sm"
            />
            <button type="submit" class="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)] transform hover:-translate-y-0.5 whitespace-nowrap">
              Subscribe Now
            </button>
          </form>
          <p class="text-xs text-slate-500 mt-4">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ArrowRight, User, Mail } from 'lucide-vue-next'

// SEO
useHead({
  title: 'POS Software Blog - Expert Insights & Tips | POS Masters Sri Lanka',
  meta: [
    { 
      name: 'description', 
      content: 'Expert insights, tips, and guides about POS software, retail management, and business technology in Sri Lanka. Stay updated with POS Masters blog for the latest industry trends.' 
    },
    { 
      name: 'keywords', 
      content: 'POS software blog, retail technology Sri Lanka, business management tips, POS system guides, inventory management, restaurant POS, retail POS insights' 
    }
  ]
})

const selectedCategory = ref('all')

const categories = ['business', 'technology', 'retail', 'restaurant', 'tips']

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const articles = [
  {
    slug: '/blog/choosing-right-pos-system-sri-lanka',
    title: 'How to Choose the Right POS System for Your Business in Sri Lanka',
    excerpt: 'A comprehensive guide to selecting the perfect POS system for your Sri Lankan business, covering features, pricing, and local considerations.',
    category: 'business',
    author: 'POS Masters Team',
    date: '2024-12-15',
    image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    slug: '/blog/cloud-vs-traditional-pos-systems',
    title: 'Cloud-Based vs Traditional POS Systems: Which is Better?',
    excerpt: 'Compare cloud-based and traditional POS systems to understand which solution offers better value, security, and scalability for your business.',
    category: 'technology',
    author: 'Tech Expert',
    date: '2024-12-10',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    slug: '/blog/inventory-management-best-practices',
    title: '10 Inventory Management Best Practices for Retail Stores',
    excerpt: 'Learn essential inventory management strategies that can help reduce costs, prevent stockouts, and improve your retail business efficiency.',
    category: 'retail',
    author: 'Retail Specialist',
    date: '2024-12-05',
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    slug: '/blog/restaurant-pos-features-must-have',
    title: 'Essential POS Features Every Restaurant Needs in 2024',
    excerpt: 'Discover the must-have POS features for restaurants including table management, kitchen display systems, and delivery integrations.',
    category: 'restaurant',
    author: 'Restaurant Expert',
    date: '2024-11-28',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    slug: '/blog/pos-security-protect-business-data',
    title: 'POS Security: How to Protect Your Business Data and Customer Information',
    excerpt: 'Learn about POS security threats and best practices to protect your business data, customer information, and payment processing.',
    category: 'technology',
    author: 'Security Expert',
    date: '2024-11-20',
    image: 'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    slug: '/blog/mobile-pos-benefits-small-business',
    title: 'Mobile POS Solutions: Benefits for Small Businesses',
    excerpt: 'Explore how mobile POS systems can help small businesses increase sales, improve customer service, and reduce operational costs.',
    category: 'business',
    author: 'Business Consultant',
    date: '2024-11-15',
    image: 'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    slug: '/blog/pos-analytics-business-insights',
    title: 'Using POS Analytics to Drive Business Growth and Decision Making',
    excerpt: 'Learn how to leverage POS analytics and reporting features to gain valuable business insights and make data-driven decisions.',
    category: 'tips',
    author: 'Data Analyst',
    date: '2024-11-08',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    slug: '/blog/pos-integration-accounting-software',
    title: 'POS Integration with Accounting Software: Streamline Your Finances',
    excerpt: 'Discover the benefits of integrating your POS system with accounting software for automated bookkeeping and financial management.',
    category: 'technology',
    author: 'Finance Expert',
    date: '2024-11-01',
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    slug: '/blog/customer-loyalty-programs-pos',
    title: 'Building Customer Loyalty Programs with Your POS System',
    excerpt: 'Learn how to create and manage effective customer loyalty programs using your POS system to increase repeat business and customer retention.',
    category: 'retail',
    author: 'Marketing Specialist',
    date: '2024-10-25',
    image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    slug: '/blog/pos-staff-training-tips',
    title: 'POS Staff Training: Tips for Quick and Effective Implementation',
    excerpt: 'Essential tips and strategies for training your staff on new POS systems to ensure smooth implementation and maximum productivity.',
    category: 'tips',
    author: 'Training Specialist',
    date: '2024-10-18',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
]

const featuredArticle = computed(() => articles[0])

const filteredArticles = computed(() => {
  if (selectedCategory.value === 'all') {
    return articles.slice(1) // Exclude featured article
  }
  return articles.filter(article => article.category === selectedCategory.value)
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>