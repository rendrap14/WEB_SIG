<template>
  <div class="home-page">
    <!-- Hero Section -->
    <div class="hero-header py-5 text-white">
      <div class="container py-5">
        <div class="row align-items-center g-5">
          <div class="col-lg-8">
            <div class="badge bg-white text-primary px-3 py-2 rounded-pill mb-3 fw-bold shadow-sm">
              <i class="fas fa-chart-line me-2"></i> Penelitian &amp; Analisis Spasial Sektoral
            </div>
            <h1 class="display-4 fw-bold mb-3 lh-sm text-white">
              Hubungan Jumlah Perusahaan Industri Manufaktur &amp; Kepadatan Penduduk
            </h1>
            <p class="lead text-white-50 mb-4">
              Sistem Informasi Geografis Kabupaten Kendal menyajikan data spasial dan analisis sektoral komprehensif berdasarkan 20 kecamatan di Kabupaten Kendal.
            </p>
            <div class="d-flex flex-wrap gap-3">
              <a href="#maps-section" class="btn btn-light btn-lg px-4 py-3 fw-bold text-primary shadow">
                <i class="fas fa-map-marked-alt me-2"></i> Jelajahi Peta Tematik
              </a>
              <router-link to="/analisis" class="btn btn-outline-light btn-lg px-4 py-3 fw-bold">
                <i class="fas fa-table me-2"></i> Lihat Tabel Statistik
              </router-link>
            </div>
          </div>
          <div class="col-lg-4 text-center">
            <div class="hero-badge-card p-4 rounded-4 shadow-lg bg-white bg-opacity-10 backdrop-blur">
              <i class="fas fa-city fa-3x text-white mb-3"></i>
              <h3 class="text-white fw-bold mb-1">Kabupaten Kendal</h3>
              <p class="text-white-50 small mb-3">Provinsi Jawa Tengah</p>
              <div class="d-flex justify-content-around border-top border-white border-opacity-25 pt-3">
                <div>
                  <h5 class="text-white fw-bold mb-0">20</h5>
                  <small class="text-white-50">Kecamatan</small>
                </div>
                <div>
                  <h5 class="text-white fw-bold mb-0">1.07 Juta</h5>
                  <small class="text-white-50">Penduduk</small>
                </div>
                <div>
                  <h5 class="text-white fw-bold mb-0">126</h5>
                  <small class="text-white-50">Industri</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Statistics Section -->
    <StatisticsSection />

    <!-- Maps Preview Section -->
    <section class="py-5 bg-white" id="maps-section">
      <div class="container py-4">
        <div class="text-center mb-5">
          <span class="text-primary fw-bold text-uppercase small tracking-widest">Peta Tematik GIS</span>
          <h2 class="fw-bold display-5 mb-2">Visualisasi Peta Kabupaten Kendal</h2>
          <p class="text-muted mx-auto" style="max-width: 600px;">
            Pilih peta tematik di bawah ini untuk melihat detail sebaran spasial wilayah secara interaktif.
          </p>
        </div>

        <div class="row g-4">
          <div class="col-md-6 col-lg-3">
            <div class="map-preview-card card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
              <div class="map-thumb-wrapper position-relative bg-light" style="height: 180px;">
                <iframe src="maps-data/kepadatan/index.html" class="w-100 h-100 border-0 pointer-events-none" title="Kepadatan Penduduk"></iframe>
                <div class="map-overlay-link d-flex align-items-center justify-content-center">
                  <router-link to="/kepadatan" class="btn btn-primary btn-sm rounded-pill px-3 shadow">
                    <i class="fas fa-eye me-1"></i> Buka Peta
                  </router-link>
                </div>
              </div>
              <div class="card-body p-4">
                <h5 class="fw-bold mb-2">Kepadatan Penduduk</h5>
                <p class="text-muted small mb-3">Sebaran tingkat kepadatan jiwa per kilometer persegi di setiap kecamatan.</p>
                <router-link to="/kepadatan" class="text-primary fw-semibold text-decoration-none small">
                  Selengkapnya <i class="fas fa-arrow-right ms-1"></i>
                </router-link>
              </div>
            </div>
          </div>

          <div class="col-md-6 col-lg-3">
            <div class="map-preview-card card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
              <div class="map-thumb-wrapper position-relative bg-light" style="height: 180px;">
                <iframe src="maps-data/skor/index.html" class="w-100 h-100 border-0 pointer-events-none" title="Skor Wilayah"></iframe>
                <div class="map-overlay-link d-flex align-items-center justify-content-center">
                  <router-link to="/skor" class="btn btn-primary btn-sm rounded-pill px-3 shadow">
                    <i class="fas fa-eye me-1"></i> Buka Peta
                  </router-link>
                </div>
              </div>
              <div class="card-body p-4">
                <h5 class="fw-bold mb-2">Skor Wilayah</h5>
                <p class="text-muted small mb-3">Peta analisis skoring wilayah komposit per kecamatan di Kabupaten Kendal.</p>
                <router-link to="/skor" class="text-primary fw-semibold text-decoration-none small">
                  Selengkapnya <i class="fas fa-arrow-right ms-1"></i>
                </router-link>
              </div>
            </div>
          </div>

          <div class="col-md-6 col-lg-3">
            <div class="map-preview-card card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
              <div class="map-thumb-wrapper position-relative bg-light" style="height: 180px;">
                <iframe src="maps-data/penduduk/index.html" class="w-100 h-100 border-0 pointer-events-none" title="Sebaran Penduduk"></iframe>
                <div class="map-overlay-link d-flex align-items-center justify-content-center">
                  <router-link to="/penduduk" class="btn btn-primary btn-sm rounded-pill px-3 shadow">
                    <i class="fas fa-eye me-1"></i> Buka Peta
                  </router-link>
                </div>
              </div>
              <div class="card-body p-4">
                <h5 class="fw-bold mb-2">Sebaran Penduduk</h5>
                <p class="text-muted small mb-3">Demografi jumlah penduduk total di 20 kecamatan Kabupaten Kendal.</p>
                <router-link to="/penduduk" class="text-primary fw-semibold text-decoration-none small">
                  Selengkapnya <i class="fas fa-arrow-right ms-1"></i>
                </router-link>
              </div>
            </div>
          </div>

          <div class="col-md-6 col-lg-3">
            <div class="map-preview-card card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
              <div class="map-thumb-wrapper position-relative bg-light" style="height: 180px;">
                <iframe src="maps-data/map%20industri/index.html" class="w-100 h-100 border-0 pointer-events-none" title="Industri Manufaktur"></iframe>
                <div class="map-overlay-link d-flex align-items-center justify-content-center">
                  <router-link to="/industri" class="btn btn-primary btn-sm rounded-pill px-3 shadow">
                    <i class="fas fa-eye me-1"></i> Buka Peta
                  </router-link>
                </div>
              </div>
              <div class="card-body p-4">
                <h5 class="fw-bold mb-2">Industri Manufaktur</h5>
                <p class="text-muted small mb-3">Sebaran perusahaan dan unit industri manufaktur di Kabupaten Kendal.</p>
                <router-link to="/industri" class="text-primary fw-semibold text-decoration-none small">
                  Selengkapnya <i class="fas fa-arrow-right ms-1"></i>
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Data Table Section (User's Complete Table) -->
    <section class="py-5 bg-light" id="table-section">
      <div class="container py-4">
        <div class="text-center mb-5">
          <span class="text-primary fw-bold text-uppercase small tracking-widest">Tabel Statistik Sektoral</span>
          <h2 class="fw-bold display-5 mb-2">Data Lengkap 20 Kecamatan</h2>
          <p class="text-muted mx-auto mb-4" style="max-width: 700px;">
            Berdasarkan dataset resmi <code>pendudukxmanufaktur.csv</code> Kabupaten Kendal. Anda dapat melakukan pencarian dan pengurutan tabel di bawah ini.
          </p>
          <div class="card border-0 shadow-sm rounded-4 p-4 text-start mx-auto bg-white mb-4" style="max-width: 850px; line-height: 1.8;">
            <p class="text-muted mb-3">
              Dashboard ini menyajikan gambaran umum persebaran industri manufaktur dan kondisi kependudukan di Kabupaten Kendal. Melalui visualisasi data dan peta interaktif, pengguna dapat melihat informasi mengenai jumlah penduduk, kepadatan penduduk, jumlah industri manufaktur, serta hasil skor gabungan dari 20 kecamatan di Kabupaten Kendal.
            </p>
            <p class="fw-bold text-dark mb-2">Informasi yang ditampilkan:</p>
            <ul class="text-muted mb-0 ps-3">
              <li>Total jumlah penduduk Kabupaten Kendal.</li>
              <li>Rata-rata kepadatan penduduk.</li>
              <li>Total perusahaan industri manufaktur.</li>
              <li>Jumlah kecamatan yang dianalisis.</li>
              <li>Ringkasan peta persebaran.</li>
              <li>Grafik atau statistik ringkasan.</li>
            </ul>
          </div>
        </div>

        <div class="card border-0 shadow-sm rounded-4 p-4 mb-5 bg-white">
          <h4 class="fw-bold text-primary mb-3"><i class="fas id-card fa-book-reader me-2"></i>Abstrak &amp; Ringkasan Penelitian Jurnal</h4>
          <p class="text-muted" style="line-height: 1.8;">
            Penelitian ini bertujuan untuk menganalisis persebaran jumlah perusahaan industri manufaktur, jumlah penduduk, dan kepadatan penduduk di Kabupaten Kendal menggunakan Sistem Informasi Geografis (SIG). Menggunakan metode <em>Research and Development (R&amp;D)</em> serta perangkat lunak QGIS, pengolahan data dilakukan melalui proses *join* atribut dan simbolisasi *Graduated*. Hasil pemetaan menunjukkan variasi antar kecamatan di mana Kecamatan Kendal memiliki kepadatan tertinggi (2.276 jiwa/km²), Singorojo terendah (468 jiwa/km²), Kaliwungu industri terbanyak (65 unit), serta skor komposit tertinggi (73,6).
          </p>
        </div>

        <DataTableSection 
          title="Tabel Data Jumlah Penduduk, Kepadatan &amp; Industri Manufaktur"
          subtitle="Kabupaten Kendal - 20 Kecamatan"
        />
      </div>
    </section>
  </div>
</template>

<script>
import { defineComponent } from 'vue'
import StatisticsSection from './components/StatisticsSection.vue'
import DataTableSection from './components/DataTableSection.vue'

export default defineComponent({
  name: 'Home',
  components: {
    StatisticsSection,
    DataTableSection
  }
})
</script>

<style scoped>
.hero-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
}

.hero-badge-card {
  border: 1px solid rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.map-preview-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.map-preview-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 30px rgba(102, 126, 234, 0.15) !important;
}

.pointer-events-none {
  pointer-events: none;
}

.map-overlay-link {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.map-preview-card:hover .map-overlay-link {
  opacity: 1;
}
</style>
