<template>
  <div class="skor-page">
    <div class="hero-header py-5 text-white bg-primary" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
      <div class="container py-4">
        <nav aria-label="breadcrumb" class="mb-3">
          <ol class="breadcrumb mb-0">
            <li class="breadcrumb-item"><router-link to="/" class="text-white text-opacity-75 text-decoration-none">Beranda</router-link></li>
            <li class="breadcrumb-item active text-white" aria-current="page">Skor Analisis</li>
          </ol>
        </nav>
        <h1 class="display-5 fw-bold text-white mb-2">Peta Skor Komposit Wilayah</h1>
        <p class="lead text-white-50 mb-0">Visualisasi penilaian skor multi-indikator penentu wilayah di Kabupaten Kendal.</p>
      </div>
    </div>

    <StatisticsSection />

    <section class="py-5 bg-white">
      <div class="container py-3">
        <div class="text-center mb-5">
          <span class="text-primary fw-bold text-uppercase small tracking-widest">Peta Tematik GIS</span>
          <h2 class="fw-bold display-6 mb-2">Visualisasi Peta Skor Komposit</h2>
          <p class="text-muted mx-auto" style="max-width: 700px;">
            Peta skoring wilayah menampilkan nilai komposit setiap kecamatan berdasarkan kombinasi normalisasi Min-Max dengan bobot sama (33,33%) pada jumlah penduduk, kepadatan penduduk, dan industri manufaktur. Berdasarkan hasil analisis, Kecamatan Kaliwungu memperoleh skor tertinggi sebesar 73,6, diikuti Boja (62,5) dan Kendal (52,0), sedangkan Plantungan memperoleh skor terendah sebesar 5,3.
          </p>
        </div>
        <div class="row g-4 align-items-center mb-5">
          <div class="col-lg-5">
            <div class="card border-0 shadow-sm rounded-4 p-4 bg-light h-100">
              <h4 class="fw-bold text-primary mb-3"><i class="fas fa-book-reader me-2"></i>Penjelasan Jurnal</h4>
              <p class="text-muted mb-0" style="line-height: 1.8;">
                Berdasarkan isi jurnal penelitian, peta skor komposit menunjukkan nilai setiap kecamatan di Kabupaten Kendal berdasarkan kombinasi tiga variabel: jumlah penduduk, kepadatan penduduk, dan jumlah perusahaan industri manufaktur. Ketiga variabel diberikan bobot yang sama yaitu masing-masing 33,33% setelah dinormalisasi menggunakan metode <em>Min-Max</em>. Berdasarkan hasil perhitungan, <strong>Kecamatan Kaliwungu</strong> memperoleh skor tertinggi sebesar <strong>73,6</strong>, diikuti <strong>Kecamatan Boja</strong> sebesar <strong>62,5</strong> dan <strong>Kecamatan Kendal</strong> sebesar <strong>52,0</strong>. Sementara itu, <strong>Kecamatan Plantungan</strong> memperoleh skor terendah sebesar <strong>5,3</strong>.
              </p>
            </div>
          </div>
          <div class="col-lg-7">
            <div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
              <div class="card-body p-0" style="height: 400px;">
                <iframe src="maps-data/skor/index.html" class="w-100 h-100 border-0" title="Peta Skor Analisis"></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5 bg-light">
      <div class="container py-3">
        <DataTableSection 
          title="Tabel Statistik Skor Analisis Per Kecamatan"
          subtitle="Diurutkan berdasarkan skor penilaian komposit wilayah Kabupaten Kendal"
          defaultSort="skor"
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
  name: 'Skor',
  components: {
    StatisticsSection,
    DataTableSection
  }
})
</script>
