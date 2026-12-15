<template>
  <div class="penduduk-page">
    <div class="hero-header py-5 text-white bg-primary" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
      <div class="container py-4">
        <nav aria-label="breadcrumb" class="mb-3">
          <ol class="breadcrumb mb-0">
            <li class="breadcrumb-item"><router-link to="/" class="text-white text-opacity-75 text-decoration-none">Beranda</router-link></li>
            <li class="breadcrumb-item active text-white" aria-current="page">Sebaran Penduduk</li>
          </ol>
        </nav>
        <h1 class="display-5 fw-bold text-white mb-2">Peta Sebaran Penduduk</h1>
        <p class="lead text-white-50 mb-0">Visualisasi demografi dan jumlah penduduk di 20 kecamatan berdasarkan data BPS.</p>
      </div>
    </div>

    <StatisticsSection />

    <section class="py-5 bg-white">
      <div class="container py-3">
        <div class="text-center mb-5">
          <span class="text-primary fw-bold text-uppercase small tracking-widest">Peta Tematik GIS</span>
          <h2 class="fw-bold display-6 mb-2">Visualisasi Peta Sebaran Penduduk</h2>
          <p class="text-muted mx-auto" style="max-width: 700px;">
            Peta interaktif menampilkan distribusi demografi dan jumlah penduduk di 20 kecamatan Kabupaten Kendal berdasarkan data BPS. Total populasi Kabupaten Kendal tercatat sebesar 1.076.483 jiwa, memberikan gambaran mengenai potensi kependudukan sebagai tenaga kerja maupun pasar.
          </p>
        </div>
        <div class="row g-4 align-items-center mb-5">
          <div class="col-lg-5">
            <div class="card border-0 shadow-sm rounded-4 p-4 bg-light h-100">
              <h4 class="fw-bold text-primary mb-3"><i class="fas fa-book-reader me-2"></i>Penjelasan Jurnal</h4>
              <p class="text-muted mb-0" style="line-height: 1.8;">
                Berdasarkan isi jurnal penelitian, peta sebaran penduduk disusun untuk menunjukkan adanya perbedaan persebaran penduduk pada setiap kecamatan di Kabupaten Kendal. Perbedaan gradasi warna pada peta menggambarkan variasi jumlah penduduk, sehingga dapat diketahui wilayah dengan jumlah penduduk relatif tinggi maupun rendah. Jumlah penduduk memberikan gambaran mengenai ketersediaan penduduk sebagai potensi tenaga kerja maupun pasar yang dapat memengaruhi aktivitas ekonomi dan perkembangan suatu wilayah.
              </p>
            </div>
          </div>
          <div class="col-lg-7">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
              <div class="card-body p-0" style="height: 400px;">
                <iframe src="maps-data/penduduk/index.html" class="w-100 h-100 border-0" title="Peta Sebaran Penduduk"></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5 bg-light">
      <div class="container py-3">
        <DataTableSection 
          title="Tabel Statistik Jumlah Penduduk Per Kecamatan"
          subtitle="Diurutkan berdasarkan sebaran demografi penduduk Kabupaten Kendal"
          defaultSort="penduduk"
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
  name: 'Penduduk',
  components: {
    StatisticsSection,
    DataTableSection
  }
})
</script>
