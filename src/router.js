import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('./views/Home.vue'),
    meta: { title: 'SIG KENDAL - Beranda', transition: 'fade-slide' }
  },
  {
    path: '/maps',
    name: 'Maps',
    component: () => import('./views/Maps.vue'),
    meta: { title: 'SIG KENDAL - Semua Peta', transition: 'popup' }
  },
  {
    path: '/kepadatan',
    name: 'Kepadatan',
    component: () => import('./views/Kepadatan.vue'),
    meta: { title: 'SIG KENDAL - Peta Kepadatan Penduduk', transition: 'popup' }
  },

  {
    path: '/penduduk',
    name: 'Penduduk',
    component: () => import('./views/Penduduk.vue'),
    meta: { title: 'SIG KENDAL - Peta Penduduk', transition: 'slide-left' }
  },
  {
    path: '/industri',
    name: 'Industri',
    component: () => import('./views/Industri.vue'),
    meta: { title: 'SIG KENDAL - Peta Industri Manufaktur', transition: 'slide-right' }
  },
  {
    path: '/skor',
    name: 'Skor',
    component: () => import('./views/Skor.vue'),
    meta: { title: 'SIG KENDAL - Peta Skor Analisis', transition: 'slide-right' }
  },
  {
    path: '/analisis',
    name: 'Analisis',
    component: () => import('./views/Analisis.vue'),
    meta: { title: 'SIG KENDAL - Analisis Spasial', transition: 'popup' }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('./views/About.vue'),
    meta: { title: 'SIG KENDAL - Tentang Kami', transition: 'fade-slide' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Navigation guard for page titles
router.beforeEach((to, from, next) => {
  const defaultTitle = 'SIG KENDAL - Sistem Informasi Geografis'
  document.title = to.meta.title || defaultTitle
  next()
})

export default router
