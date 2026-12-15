<template>
  <div id="app" class="d-flex flex-column min-vh-100 bg-light">
    <Navbar />
    <main class="flex-grow-1 overflow-hidden position-relative">
      <router-view />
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
</style>
