<template>
  <section class="statistics-section py-5 bg-light">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-3 col-md-6">
          <div class="stat-card text-center">
            <div class="stat-icon mx-auto">
              <i class="fas fa-users"></i>
            </div>
            <h2 class="display-5 fw-bold text-primary mb-1">{{ formatNumber(summaryStats.totalPenduduk) }}</h2>
            <p class="mb-0 text-muted fw-semibold">Total Penduduk</p>
            <small class="text-primary fw-medium">Update: Tahun {{ summaryStats.tahun }}</small>
          </div>
        </div>
        <div class="col-lg-3 col-md-6">
          <div class="stat-card text-center">
            <div class="stat-icon mx-auto">
              <i class="fas fa-map-marked-alt"></i>
            </div>
            <h2 class="display-5 fw-bold text-primary mb-1">{{ summaryStats.totalKecamatan }}</h2>
            <p class="mb-0 text-muted fw-semibold">Kecamatan</p>
            <small class="text-primary fw-medium">Kabupaten Kendal</small>
          </div>
        </div>
        <div class="col-lg-3 col-md-6">
          <div class="stat-card text-center">
            <div class="stat-icon mx-auto">
              <i class="fas fa-industry"></i>
            </div>
            <h2 class="display-5 fw-bold text-primary mb-1">{{ summaryStats.totalIndustri }}</h2>
            <p class="mb-0 text-muted fw-semibold">Industri Manufaktur</p>
            <small class="text-primary fw-medium">Total Unit Perusahaan</small>
          </div>
        </div>
        <div class="col-lg-3 col-md-6">
          <div class="stat-card text-center">
            <div class="stat-icon mx-auto">
              <i class="fas fa-mountain"></i>
            </div>
            <h2 class="display-5 fw-bold text-primary mb-1">{{ summaryStats.totalLuas }}</h2>
            <p class="mb-0 text-muted fw-semibold">km² Luas Wilayah</p>
            <small class="text-primary fw-medium">Rata-rata: {{ summaryStats.rataKepadatan }} jiwa/km²</small>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { summaryStats } from '../../data/kecamatanData.js'

export default {
  name: 'StatisticsSection',
  setup() {
    const formatNumber = (num) => num.toLocaleString('id-ID')
    return {
      summaryStats,
      formatNumber
    }
  }
}
</script>

<style scoped>
.statistics-section {
  background: linear-gradient(to bottom, #f8f9fa, #ffffff);
}

.stat-card {
  background: white;
  border-radius: 16px;
  padding: 2rem 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
  border: 1px solid rgba(0,0,0,0.04);
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.15);
}

.stat-icon {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.6rem;
  margin-bottom: 1.25rem;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}
</style>
