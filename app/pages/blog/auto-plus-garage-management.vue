<template>
  <div class="pt-20">
    <section class="section-padding bg-gradient-to-br from-blue-50 to-white">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto text-center">
          <div class="flex items-center justify-center space-x-4 mb-6">
            <span class="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">Business</span>
            <span class="text-gray-500">June 4, 2026</span>
          </div>
          <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Streamlining Garage Operations with Auto+ Service Center Software
          </h1>
          <p class="text-xl text-gray-600 leading-relaxed">
            Managing spare parts, tracking job sheets, and alerting customers has never been easier. See how Auto+ revolutionizes automobile service centers.
          </p>
        </div>
      </div>
    </section>

    <section class="section-padding bg-white">
      <div class="container-custom">
        <div class="max-w-4xl mx-auto">
          <div class="mb-12">
            <img 
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80" 
              alt="Auto Garage Management"
              class="w-full h-96 object-cover rounded-xl shadow-lg"
            />
          </div>

          <div class="prose prose-lg max-w-none">
            <p class="text-xl text-gray-600 mb-8">
              Running an automobile service center involves juggling dozens of moving parts—literally and figuratively. From allocating mechanics and tracking spare parts inventory to managing customer expectations, the traditional clipboard-and-paper method simply cannot keep up with modern demands.
            </p>

            <h2 class="text-3xl font-bold text-gray-900 mb-6">The Chaos of Manual Job Cards</h2>
            <p class="text-gray-700 mb-6">
              When a customer brings their vehicle in, writing a physical job card often leads to problems:
            </p>
            <ul class="list-disc pl-6 mb-6 text-gray-700">
              <li>Mechanics use parts without logging them, leading to inventory discrepancies.</li>
              <li>Customers call constantly asking "Is my car ready yet?"</li>
              <li>Service history is lost in physical filing cabinets, making it impossible to predict when a customer needs their next service.</li>
            </ul>

            <h2 class="text-3xl font-bold text-gray-900 mb-6">How Auto+ Changes Everything</h2>
            
            <h3 class="text-2xl font-bold text-gray-900 mb-4">1. Digital Job Cards & Worker Allocation</h3>
            <p class="text-gray-700 mb-6">
              With Auto+, you create a digital job sheet the moment the car arrives. You can assign specific mechanics to specific tasks, track their hours, and monitor the progress of every vehicle in the garage from a single dashboard.
            </p>

            <h3 class="text-2xl font-bold text-gray-900 mb-4">2. Integrated Spare Parts Inventory</h3>
            <p class="text-gray-700 mb-6">
              As mechanics add parts to the digital job card, Auto+ automatically deducts them from your inventory. It calculates the labor cost and part cost seamlessly, ensuring you never undercharge for a service or run out of critical components like oil filters and brake pads.
            </p>

            <h3 class="text-2xl font-bold text-gray-900 mb-4">3. Automated SMS Updates</h3>
            <p class="text-gray-700 mb-6">
              Customer satisfaction skyrockets when they are kept in the loop. Auto+ can send automated SMS alerts when:
            </p>
            <ul class="list-disc pl-6 mb-6 text-gray-700">
              <li>The vehicle is checked in.</li>
              <li>Additional repairs are identified and require approval.</li>
              <li>The service is completed and the vehicle is ready for pickup.</li>
            </ul>

            <div class="bg-blue-50 p-6 rounded-lg mb-8">
              <h3 class="text-xl font-bold text-blue-900 mb-4">Next Service Reminders</h3>
              <p class="text-blue-800">
                Auto+ stores the complete service history of the vehicle. Based on mileage and time, it can automatically send promotional SMS messages to customers reminding them that their next oil change or general service is due, guaranteeing repeat business.
              </p>
            </div>

            <h2 class="text-3xl font-bold text-gray-900 mb-6">Conclusion</h2>
            <p class="text-gray-700 mb-8">
              Transitioning to a specialized garage management software like Auto+ minimizes stress for the manager, improves efficiency for the mechanics, and provides a highly professional experience for the customer.
            </p>

            <div class="bg-orange-50 p-6 rounded-lg border border-orange-100">
              <h3 class="text-xl font-bold text-orange-900 mb-4">Take Control of Your Garage</h3>
              <p class="text-orange-800 mb-4">
                Join the hundreds of service centers across Sri Lanka relying on Auto+ by POS Masters. Optimize your workshop today.
              </p>
              <NuxtLink to="/products/auto-plus" class="btn-primary">
                Learn About Auto+
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: 'Streamlining Garage Operations with Auto+ | POS Masters',
  meta: [
    { name: 'description', content: 'Learn how Auto+ service center software revolutionizes automobile garages with digital job cards, spare parts inventory, and SMS alerts.' }
  ]
})
</script>
