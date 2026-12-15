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

/* Page Transitions & Performance Optimization */
.fade-slide-enter-active,
.fade-slide-leave-active,
.popup-enter-active,
.popup-leave-active,
.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  will-change: transform, opacity;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translate3d(0, 10px, 0);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translate3d(0, -10px, 0);
}

.popup-enter-active,
.popup-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.popup-enter-from {
  opacity: 0;
  transform: scale3d(0.97, 0.97, 1);
}
.popup-leave-to {
  opacity: 0;
  transform: scale3d(1.03, 1.03, 1);
}

.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.slide-left-enter-from {
  opacity: 0;
  transform: translate3d(20px, 0, 0);
}
.slide-left-leave-to {
  opacity: 0;
  transform: translate3d(-20px, 0, 0);
}
.slide-right-enter-from {
  opacity: 0;
  transform: translate3d(-20px, 0, 0);
}
.slide-right-leave-to {
  opacity: 0;
  transform: translate3d(20px, 0, 0);
}

/* Card Hover Effect */
.card {
  transition: transform 0.2s ease, box-shadow 0.2s ease !important;
}
.card:hover {
  transform: translateY(-3px) !important;
  box-shadow: 0 .4rem .8rem rgba(0,0,0,0.08) !important;
}
</style>
