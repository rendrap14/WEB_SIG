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

/* Page Transitions & Varied Element Animations */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.98);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-30px) scale(1.02);
}

.popup-enter-active,
.popup-leave-active {
  transition: all 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.popup-enter-from {
  opacity: 0;
  transform: scale(0.85) rotate(-2deg);
}
.popup-leave-to {
  opacity: 0;
  transform: scale(1.1) rotate(2deg);
}

.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.45s cubic-bezier(0.25, 1, 0.5, 1);
}
.slide-left-enter-from {
  opacity: 0;
  transform: translateX(60px) skewX(-2deg);
}
.slide-left-leave-to {
  opacity: 0;
  transform: translateX(-60px) skewX(2deg);
}
.slide-right-enter-from {
  opacity: 0;
  transform: translateX(-60px) skewX(2deg);
}
.slide-right-leave-to {
  opacity: 0;
  transform: translateX(60px) skewX(-2deg);
}

/* Staggered Dynamic Element Animations */
.container > .row > div:nth-child(1),
.container > div > .row > div:nth-child(1),
.row > div:nth-child(1) .card {
  animation: bounceInUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) 0.05s both;
}

.container > .row > div:nth-child(2),
.container > div > .row > div:nth-child(2),
.row > div:nth-child(2) .card {
  animation: bounceInUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) 0.12s both;
}

.container > .row > div:nth-child(3),
.container > div > .row > div:nth-child(3),
.row > div:nth-child(3) .card {
  animation: bounceInUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) 0.19s both;
}

.container > .row > div:nth-child(4),
.container > div > .row > div:nth-child(4),
.row > div:nth-child(4) .card {
  animation: bounceInUp 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) 0.26s both;
}

.card, .hero-header, .table-responsive, iframe {
  animation: zoomAndFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes bounceInUp {
  0% {
    opacity: 0;
    transform: translateY(40px) scale(0.95);
  }
  60% {
    opacity: 1;
    transform: translateY(-8px) scale(1.01);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes zoomAndFade {
  0% {
    opacity: 0;
    transform: scale(0.96) translateY(20px);
  }
  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

/* Hover Micro-interactions for Cards */
.card {
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease !important;
}
.card:hover {
  transform: translateY(-6px) scale(1.01) !important;
  box-shadow: 0 1rem 3rem rgba(0,0,0,0.12) !important;
}
</style>
