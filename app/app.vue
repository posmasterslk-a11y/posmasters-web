<template>
  <div>
    <NuxtRouteAnnouncer />
    <TheNavigation />
    <NuxtPage />
    <TheFooter />
    <LiveChatAgent />
    <SmartFormModal />
  </div>
</template>

<script setup>
// Global SEO and meta configuration
useHead({
  htmlAttrs: {
    lang: 'en'
  }
})

// Initialize scroll animations only on client side with proper hydration handling
onMounted(() => {
  // Ensure DOM is fully ready
  nextTick(() => {
    // Wait a bit before setting up animations to ensure everything is rendered
    setTimeout(() => {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate')
          }
        })
      }, observerOptions)

      // Query elements and observe them for animation effects
      const elementsToObserve = document.querySelectorAll('.scroll-animate')
      elementsToObserve.forEach(el => {
        observer.observe(el)
      })
    }, 200)
  })
})
</script>