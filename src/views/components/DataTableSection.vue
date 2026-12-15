<template>
  <div class="data-table-container shadow-sm border-0 rounded-4 overflow-hidden mb-5">
    <div class="table-header-bar p-4 text-white d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
      <div>
        <h3 class="mb-1 fw-bold fs-4"><i class="fas fa-table me-2"></i>{{ title }}</h3>
        <p class="mb-0 text-white-50 small">{{ subtitle }}</p>
      </div>
      <div class="search-box w-100 w-md-auto" style="max-width: 300px;">
        <div class="input-group input-group-sm">
          <span class="input-group-text bg-white border-0 text-primary"><i class="fas fa-search"></i></span>
          <input 
            type="text" 
            class="form-control border-0 shadow-none" 
            v-model="searchQuery" 
            placeholder="Cari kecamatan..."
          >
          <button v-if="searchQuery" class="btn btn-light border-0 text-muted" @click="searchQuery = ''">
            <i class="fas fa-times"></i>
          </button>
        </div>
      </div>
    </div>

    <div class="table-responsive" style="max-height: 600px; overflow-y: auto;">
      <table class="table table-hover align-middle mb-0 data-table">
        <thead class="table-light sticky-top shadow-xs">
          <tr>
            <th class="text-center py-3" style="width: 70px; cursor: pointer;" @click="sortBy('no')">
              No <i class="fas fa-sort small ms-1 text-muted"></i>
            </th>
            <th class="py-3" style="cursor: pointer;" @click="sortBy('kecamatan')">
              Kecamatan <i class="fas fa-sort small ms-1 text-muted"></i>
            </th>
            <th class="text-end py-3" style="cursor: pointer;" @click="sortBy('penduduk')">
              Jumlah Penduduk (jiwa) <i class="fas fa-sort small ms-1 text-muted"></i>
            </th>
            <th class="text-end py-3" style="cursor: pointer;" @click="sortBy('industri')">
              Industri Manufaktur <i class="fas fa-sort small ms-1 text-muted"></i>
            </th>
            <th class="text-end py-3" style="cursor: pointer;" @click="sortBy('kepadatan')">
              Kepadatan (jiwa/km²) <i class="fas fa-sort small ms-1 text-muted"></i>
            </th>
            <th class="text-end py-3" style="cursor: pointer;" @click="sortBy('skor')">
              Skor <i class="fas fa-sort small ms-1 text-muted"></i>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in filteredData" :key="item.no" :class="getRowClass(item)">
            <td class="text-center fw-semibold text-muted">{{ item.no }}</td>
            <td>
              <div class="fw-bold text-dark d-flex align-items-center">
                {{ item.kecamatan }}
                <span v-if="isHighest(item, 'penduduk')" class="badge bg-primary ms-2 fs-xs">Tertinggi</span>
                <span v-if="isLowest(item, 'penduduk')" class="badge bg-warning text-dark ms-2 fs-xs">Terendah</span>
                <span v-if="isHighest(item, 'industri')" class="badge bg-success ms-2 fs-xs">Pusat Industri</span>
              </div>
            </td>
            <td class="text-end fw-semibold">{{ formatNumber(item.penduduk) }}</td>
            <td class="text-end">
              <span :class="item.industri > 0 ? 'badge bg-light text-primary border border-primary px-2 py-1 fw-bold' : 'text-muted'">
                {{ item.industri }} unit
              </span>
            </td>
            <td class="text-end">
              <span :class="item.kepadatan > 1500 ? 'text-danger fw-bold' : (item.kepadatan < 600 ? 'text-success fw-semibold' : '')">
                {{ formatNumber(item.kepadatan) }}
              </span>
            </td>
            <td class="text-end fw-bold text-primary">{{ item.skor.toFixed(1) }}</td>
          </tr>
          <tr v-if="filteredData.length === 0">
            <td colspan="6" class="text-center py-4 text-muted">
              <i class="fas fa-search fa-2x mb-2 d-block"></i>
              Tidak ditemukan kecamatan yang sesuai dengan kata kunci "{{ searchQuery }}"
            </td>
          </tr>
        </tbody>
        <tfoot class="table-dark fw-bold">
          <tr>
            <td colspan="2" class="text-end py-3">TOTAL / RATA-RATA:</td>
            <td class="text-end py-3">{{ formatNumber(summaryStats.totalPenduduk) }} jiwa</td>
            <td class="text-end py-3">{{ summaryStats.totalIndustri }} unit</td>
            <td class="text-end py-3">{{ summaryStats.rataKepadatan }} jiwa/km²</td>
            <td class="text-end py-3">20 Kec.</td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { kecamatanData, summaryStats } from '../../data/kecamatanData.js'

export default {
  name: 'DataTableSection',
  props: {
    title: {
      type: String,
      default: 'Data Statistik Kecamatan Kabupaten Kendal'
    },
    subtitle: {
      type: String,
      default: 'Berdasarkan Dataset Resmi Sektoral Kabupaten Kendal'
    },
    defaultSort: {
      type: String,
      default: 'no'
    }
  },
  setup(props) {
    const searchQuery = ref('')
    const sortField = ref(props.defaultSort)
    const sortAsc = ref(true)

    const sortBy = (field) => {
      if (sortField.value === field) {
        sortAsc.value = !sortAsc.value
      } else {
        sortField.value = field
        sortAsc.value = true
      }
    }

    const filteredData = computed(() => {
      let data = [...kecamatanData]
      
      if (searchQuery.value) {
        const q = searchQuery.value.toLowerCase()
        data = data.filter(item => item.kecamatan.toLowerCase().includes(q))
      }

      data.sort((a, b) => {
        let valA = a[sortField.value]
        let valB = b[sortField.value]
        if (typeof valA === 'string') {
          return sortAsc.value ? valA.localeCompare(valB) : valB.localeCompare(valA)
        }
        return sortAsc.value ? valA - valB : valB - valA
      })

      return data
    })

    const formatNumber = (num) => {
      return num.toLocaleString('id-ID')
    }

    const maxPenduduk = Math.max(...kecamatanData.map(i => i.penduduk))
    const minPenduduk = Math.min(...kecamatanData.map(i => i.penduduk))
    const maxIndustri = Math.max(...kecamatanData.map(i => i.industri))

    const isHighest = (item, field) => {
      if (field === 'penduduk') return item.penduduk === maxPenduduk
      if (field === 'industri') return item.industri === maxIndustri
      return false
    }

    const isLowest = (item, field) => {
      if (field === 'penduduk') return item.penduduk === minPenduduk
      return false
    }

    const getRowClass = (item) => {
      if (item.penduduk === maxPenduduk || item.industri === maxIndustri) {
        return 'table-primary bg-opacity-10'
      }
      if (item.penduduk === minPenduduk) {
        return 'table-warning bg-opacity-10'
      }
      return ''
    }

    return {
      searchQuery,
      filteredData,
      summaryStats,
      sortBy,
      formatNumber,
      isHighest,
      isLowest,
      getRowClass
    }
  }
}
</script>

<style scoped>
.table-header-bar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.data-table th {
  font-size: 0.85rem;
  font-weight: 600;
  color: #495057;
  letter-spacing: 0.5px;
}

.fs-xs {
  font-size: 0.65rem;
  padding: 2px 6px;
}
</style>
