import { createStore } from 'vuex'

const store = createStore({
  state: {
    // App state
    loading: false,
    error: null,
    userAgent: '',
    windowWidth: window.innerWidth,
    
    // SIG KENDAL specific state
    maps: [],
    activeMap: null,
    mapFilters: {
      category: 'all',
      search: '',
      sortBy: 'name'
    },
    
    // Statistics data
    stats: {
      population: 395000,
      administrativeUnits: 1847,
      industrialUnits: 850,
      totalArea: 580,
      lastUpdated: '2024-01-15'
    },
    
    // UI state
    ui: {
      sidebarOpen: false,
      theme: 'light',
      animationsEnabled: true,
      mapFullscreen: false
    }
  },
  
  getters: {
    isLoading: (state) => state.loading,
    hasError: (state) => !!state.error,
    isMobile: (state) => state.windowWidth < 768,
    isTablet: (state) => state.windowWidth >= 768 && state.windowWidth < 1024,
    isDesktop: (state) => state.windowWidth >= 1024,
    
    // Map getters
    getMaps: (state) => state.maps,
    getActiveMap: (state) => state.activeMap,
    filteredMaps: (state) => {
      let maps = state.maps
      if (state.mapFilters.category !== 'all') {
        maps = maps.filter(map => map.category === state.mapFilters.category)
      }
      if (state.mapFilters.search) {
        const searchTerm = state.mapFilters.search.toLowerCase()
        maps = maps.filter(map => 
          map.title.toLowerCase().includes(searchTerm) ||
          map.description.toLowerCase().includes(searchTerm)
        )
      }
      // Sort
      switch (state.mapFilters.sortBy) {
        case 'name':
          maps.sort((a, b) => a.title.localeCompare(b.title))
          break
        case 'newest':
          maps.sort((a, b) => new Date(b.date) - new Date(a.date))
          break
        case 'oldest':
          maps.sort((a, b) => new Date(a.date) - new Date(b.date))
          break
      }
      return maps
    },
    
    // Stats getters
    getPopulationStats: (state) => state.stats,
    getFormattedPopulation: (state) => {
      return (state.stats.population / 1000).toFixed(1) + 'K'
    },
    
    // UI getters
    isSidebarOpen: (state) => state.ui.sidebarOpen,
    currentTheme: (state) => state.ui.theme,
    animationsEnabled: (state) => state.ui.animationsEnabled,
    isMapFullscreen: (state) => state.ui.mapFullscreen
  },
  
  mutations: {
    SET_LOADING(state, payload) {
      state.loading = payload
    },
    SET_ERROR(state, payload) {
      state.error = payload
    },
    SET_USER_AGENT(state, payload) {
      state.userAgent = payload
    },
    SET_WINDOW_WIDTH(state, payload) {
      state.windowWidth = payload
    },
    SET_MAPS(state, payload) {
      state.maps = payload
    },
    SET_ACTIVE_MAP(state, payload) {
      state.activeMap = payload
    },
    UPDATE_MAP_FILTERS(state, payload) {
      state.mapFilters = { ...state.mapFilters, ...payload }
    },
    UPDATE_STATS(state, payload) {
      state.stats = { ...state.stats, ...payload }
    },
    SET_UI_SETTING(state, payload) {
      state.ui = { ...state.ui, ...payload }
    }
  },
  
  actions: {
    async fetchMaps({ commit }) {
      commit('SET_LOADING', true)
      try {
        // Simulate API call
        const mapsData = [
          {
            id: 'kepadatan',
            title: 'Kepadatan Penduduk',
            description: 'Visualisasi kepadatan penduduk berdasarkan klasifikasi wilayah di Kabupaten Kendal',
            category: 'demographic',
            image: '/images/maps/kepadatan.jpg',
            path: '/kepadatan',
            date: '2024-01-15',
            featured: true
          },

          {
            id: 'penduduk',
            title: 'Penduduk',
            description: 'Distribusi dan demografi penduduk Kabupaten Kendal',
            category: 'demographic',
            image: '/images/maps/penduduk.jpg',
            path: '/penduduk',
            date: '2024-01-13',
            featured: false
          },
          {
            id: 'industri',
            title: 'Industri Manufaktur',
            description: 'Peta industri manufaktur dan distribusi di Kabupaten Kendal',
            category: 'economic',
            image: '/images/maps/industri.jpg',
            path: '/industri',
            date: '2024-01-12',
            featured: true
          }
        ]
        
        commit('SET_MAPS', mapsData)
        commit('SET_ERROR', null)
      } catch (error) {
        commit('SET_ERROR', 'Failed to fetch maps data')
      } finally {
        commit('SET_LOADING', false)
      }
    },
    
    updateMapFilter({ commit }, payload) {
      commit('UPDATE_MAP_FILTERS', payload)
    },
    
    setUISetting({ commit }, payload) {
      commit('SET_UI_SETTING', payload)
    },
    
    toggleSidebar({ commit }) {
      commit('SET_UI_SETTING', { sidebarOpen: !store.state.ui.sidebarOpen })
    }
  }
})

export default store