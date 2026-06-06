<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <section class="section-padding bg-gradient-to-br from-blue-50 to-white">
      <div class="container-custom">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            POS Masters Blog & Resources
          </h1>
          <p class="text-xl text-gray-600 leading-relaxed">
            Expert insights, industry trends, and practical guides to help your Sri Lankan business thrive with the right technology.
          </p>
        </div>
      </div>
    </section>

    <!-- Search and Filter -->
    <section class="py-8 bg-white border-b border-gray-100 sticky top-20 z-20">
      <div class="container-custom">
        <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <!-- Search -->
          <div class="relative w-full md:w-96">
            <input 
              v-model="searchQuery"
              type="text" 
              placeholder="Search articles..." 
              class="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            <Search class="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>

          <!-- Categories -->
          <div class="flex space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            <button 
              v-for="cat in categories" 
              :key="cat.id"
              @click="activeCategory = cat.id"
              class="px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors"
              :class="activeCategory === cat.id ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
            >
              {{ cat.name }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Blog Grid -->
    <section class="section-padding bg-gray-50">
      <div class="container-custom">
        <div v-if="filteredArticles.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Article Card -->
          <NuxtLink 
            v-for="article in paginatedArticles" 
            :key="article.slug"
            :to="article.slug" 
            class="card group overflow-hidden flex flex-col h-full"
          >
            <div class="relative h-48 overflow-hidden">
              <img 
                :src="article.image" 
                :alt="article.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div class="absolute top-4 left-4">
                <span class="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-blue-600 uppercase tracking-wide">
                  {{ getCategoryName(article.category) }}
                </span>
              </div>
            </div>
            
            <div class="p-6 flex flex-col flex-grow">
              <div class="flex items-center space-x-4 mb-4 text-sm text-gray-500">
                <div class="flex items-center">
                  <Calendar class="h-4 w-4 mr-1" />
                  {{ formatDate(article.date) }}
                </div>
                <div class="flex items-center">
                  <User class="h-4 w-4 mr-1" />
                  {{ article.author }}
                </div>
              </div>
              
              <h3 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {{ article.title }}
              </h3>
              
              <p class="text-gray-600 mb-4 line-clamp-3 flex-grow">
                {{ article.excerpt }}
              </p>
              
              <div class="flex items-center text-blue-600 font-semibold mt-auto">
                Read Article
                <ArrowRight class="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </NuxtLink>
        </div>

        <!-- No Results -->
        <div v-else class="text-center py-20">
          <FileText class="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 class="text-2xl font-bold text-gray-900 mb-2">No articles found</h3>
          <p class="text-gray-600">Try adjusting your search or filter criteria.</p>
          <button @click="resetFilters" class="mt-6 btn-primary">
            Clear Filters
          </button>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="mt-12 flex justify-center space-x-2">
          <button 
            @click="currentPage--" 
            :disabled="currentPage === 1"
            class="p-2 rounded-lg border border-gray-200 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft class="h-5 w-5" />
          </button>
          
          <button 
            v-for="page in totalPages" 
            :key="page"
            @click="currentPage = page"
            class="w-10 h-10 rounded-lg text-sm font-medium transition-colors"
            :class="currentPage === page ? 'bg-blue-600 text-white' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'"
          >
            {{ page }}
          </button>
          
          <button 
            @click="currentPage++" 
            :disabled="currentPage === totalPages"
            class="p-2 rounded-lg border border-gray-200 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
          >
            <ChevronRight class="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>

    <!-- Newsletter CTA -->
    <section class="py-20 bg-blue-600 relative overflow-hidden">
      <!-- Background Pattern -->
      <div class="absolute inset-0 opacity-10">
        <svg class="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M 4 0 L 0 0 0 4" fill="none" stroke="white" stroke-width="0.5"/>
          </pattern>
          <rect width="100" height="100" fill="url(#grid)"/>
        </svg>
      </div>
      
      <div class="container-custom relative z-10">
        <div class="max-w-2xl mx-auto text-center">
          <h2 class="text-3xl font-bold text-white mb-4">Get Industry Insights Delivered</h2>
          <p class="text-blue-100 mb-8">
            Join thousands of Sri Lankan business owners receiving our weekly tips on retail tech, growth strategies, and POS management.
          </p>
          <form @submit.prevent="subscribeNewsletter" class="flex flex-col sm:flex-row gap-4">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              class="flex-grow px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
              required
            />
            <button type="submit" class="bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors whitespace-nowrap">
              Subscribe Now
            </button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Search, Calendar, User, ArrowRight, ChevronLeft, ChevronRight, FileText } from 'lucide-vue-next'
import { articles } from '~/data/articles'

useHead({
  title: 'Blog & Resources | POS Masters Sri Lanka',
  meta: [
    { 
      name: 'description', 
      content: 'Expert insights, industry trends, and practical guides to help your Sri Lankan business thrive with the right POS technology.' 
    }
  ]
})

// State
const searchQuery = ref('')
const activeCategory = ref('all')
const currentPage = ref(1)
const itemsPerPage = 9

// Categories
const categories = [
  { id: 'all', name: 'All Articles' },
  { id: 'retail', name: 'Retail' },
  { id: 'restaurant', name: 'Restaurant' },
  { id: 'technology', name: 'Technology' },
  { id: 'business', name: 'Business Guides' },
  { id: 'tips', name: 'Tips & Tricks' }
]

// Computed Properties
const filteredArticles = computed(() => {
  let result = articles
  
  // Filter by category
  if (activeCategory.value !== 'all') {
    result = result.filter(article => article.category === activeCategory.value)
  }
  
  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(article => 
      article.title.toLowerCase().includes(query) || 
      article.excerpt.toLowerCase().includes(query) ||
      article.keywords.toLowerCase().includes(query)
    )
  }
  
  // Reset pagination when filters change
  // Note: Not ideal in computed property but works for simple case
  return result
})

const totalPages = computed(() => Math.ceil(filteredArticles.value.length / itemsPerPage))

const paginatedArticles = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredArticles.value.slice(start, end)
})

// Methods
const getCategoryName = (categoryId) => {
  const category = categories.find(c => c.id === categoryId)
  return category ? category.name : categoryId
}

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('en-US', options)
}

const resetFilters = () => {
  searchQuery.value = ''
  activeCategory.value = 'all'
  currentPage.value = 1
}

const subscribeNewsletter = () => {
  // Simulate API call
  alert('Thank you for subscribing! We will send you our latest articles.')
}
</script>