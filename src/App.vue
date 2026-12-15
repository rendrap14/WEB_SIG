<template>
  <div id="app" class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <main class="flex-grow-1 overflow-hidden position-relative">
      <router-view v-slot="{ Component, route }">
        <transition :name="route.meta.transition || 'fade-slide'" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>
    <Footer />
  </div>
</template>

<script>
import Navbar from './views/components/Navbar.vue'
import Footer from './views/components/Footer.vue'

export default {
  name: 'App',
  components: {
    Navbar,
    Footer
  }
}
</script>

<style>
#app {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  background-color: #f8f9fa;
  min-height: 100vh;
}

/* Lightweight & Instant Page Fade Transition */
.fade-slide-enter-active,
.fade-slide-leave-active,
.popup-enter-active,
.popup-leave-active,
.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: opacity 0.15s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to,
.popup-enter-from,
.popup-leave-to,
.slide-left-enter-from,
.slide-left-leave-to,
.slide-right-enter-from,
.slide-right-leave-to {
  opacity: 0;
}

/* Subtle Card Hover */
.card {
  transition: transform 0.15s ease, box-shadow 0.15s ease !important;
}
.card:hover {
  transform: translateY(-2px) !important;
  box-shadow: 0 .3rem .6rem rgba(0,0,0,0.05) !important;
}
</style>
