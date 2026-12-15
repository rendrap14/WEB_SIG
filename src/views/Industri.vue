<template>
  <div class="industri-page">
    <div class="hero-header py-5 text-white bg-primary" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
      <div class="container py-4">
        <nav aria-label="breadcrumb" class="mb-3">
          <ol class="breadcrumb mb-0">
            <li class="breadcrumb-item"><router-link to="/" class="text-white text-opacity-75 text-decoration-none">Beranda</router-link></li>
            <li class="breadcrumb-item active text-white" aria-current="page">Industri Manufaktur</li>
          </ol>
        </nav>
        <h1 class="display-5 fw-bold text-white mb-2">Peta Industri Manufaktur</h1>
        <p class="lead text-white-50 mb-0">Visualisasi sebaran perusahaan dan unit industri manufaktur di Kabupaten Kendal.</p>
      </div>
    </div>

    <StatisticsSection />

    <section class="py-5 bg-white">
      <div class="container py-3">
        <div class="text-center mb-5">
          <span class="text-primary fw-bold text-uppercase small tracking-widest">Peta Tematik GIS</span>
          <h2 class="fw-bold display-6 mb-2">Visualisasi Peta Industri Manufaktur</h2>
          <p class="text-muted mx-auto" style="max-width: 700px;">
            Peta tematik menampilkan sebaran 126 unit perusahaan industri manufaktur besar dan sedang di 20 kecamatan Kabupaten Kendal. Berdasarkan hasil penelitian, persebaran tidak merata di mana Kecamatan Kaliwungu mencatat jumlah terbanyak sebanyak 65 unit dan Boja 23 unit, sementara Plantungan, Pageruyung, dan Kaliwungu Selatan tidak memiliki unit industri manufaktur.
          </p>
        </div>
        <div class="row g-4 align-items-center mb-5">
          <div class="col-lg-5">
            <div class="card border-0 shadow-sm rounded-4 p-4 bg-light h-100">
              <h4 class="fw-bold text-primary mb-3"><i class="fas fa-book-reader me-2"></i>Penjelasan Jurnal</h4>
              <p class="text-muted mb-0" style="line-height: 1.8;">
                Berdasarkan isi jurnal penelitian, peta jumlah industri manufaktur menunjukkan bahwa persebaran perusahaan industri pada 20 kecamatan di Kabupaten Kendal tidak merata. <strong>Kecamatan Kaliwungu</strong> memiliki jumlah industri terbanyak sebanyak <strong>65 unit</strong>, diikuti <strong>Kecamatan Boja</strong> sebanyak <strong>23 unit</strong>. Sementara itu, <strong>Kecamatan Plantungan, Pageruyung, dan Kaliwungu Selatan</strong> tidak memiliki industri manufaktur. Pembahasan jurnal juga mencatat bahwa jumlah industri yang tinggi tidak selalu diikuti oleh kepadatan penduduk yang tinggi (contohnya Kecamatan Kendal memiliki kepadatan tertinggi 2.276 jiwa/km² tetapi hanya memiliki 2 industri, sedangkan Kaliwungu memiliki 65 industri dengan kepadatan 1,464 jiwa/km²).
              </p>
            </div>
          </div>
          <div class="col-lg-7">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
              <div class="card-body p-0" style="height: 400px;">
                <iframe src="maps-data/map%20industri/index.html" class="w-100 h-100 border-0" title="Peta Industri Manufaktur"></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5 bg-light">
      <div class="container py-3">
        <DataTableSection 
          title="Tabel Statistik Industri Manufaktur Per Kecamatan"
          subtitle="Analisis jumlah unit perusahaan industri manufaktur di Kabupaten Kendal"
          defaultSort="industri"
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
  name: 'Industri',
  components: {
    StatisticsSection,
    DataTableSection
  }
})
</script>
