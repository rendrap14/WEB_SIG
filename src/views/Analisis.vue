<template>
  <div class="analisis-page">
    <div class="hero-header py-5 text-white bg-primary" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
      <div class="container py-4">
        <nav aria-label="breadcrumb" class="mb-3">
          <ol class="breadcrumb mb-0">
            <li class="breadcrumb-item"><router-link to="/" class="text-white text-opacity-75 text-decoration-none">Beranda</router-link></li>
            <li class="breadcrumb-item active text-white" aria-current="page">Analisis Spasial</li>
          </ol>
        </nav>
        <h1 class="display-5 fw-bold text-white mb-2">Analisis Spasial Sektoral</h1>
        <p class="lead text-white-50 mb-0">Kajian hubungan antara jumlah perusahaan industri manufaktur dengan kepadatan penduduk di Kabupaten Kendal.</p>
      </div>
    </div>

    <StatisticsSection />

    <section class="py-5 bg-white">
      <div class="container py-3">
        <div class="text-center mb-5">
          <span class="text-primary fw-bold text-uppercase small tracking-widest">Kajian Sektoral Wilayah</span>
          <h2 class="fw-bold display-6 mb-2">Ringkasan Analisis Spasial</h2>
          <p class="text-muted mx-auto" style="max-width: 700px;">
            Penelitian ini mengkaji korelasi antara konsentrasi unit industri manufaktur dengan kepadatan penduduk di 20 kecamatan Kabupaten Kendal.
          </p>
        </div>
        <div class="row g-4 mb-4">
          <div class="col-md-4">
            <div class="card border-0 shadow-sm rounded-4 p-4 h-100 bg-light">
              <div class="text-primary mb-3">
                <i class="fas fa-industry fa-2x"></i>
              </div>
              <h5 class="fw-bold mb-2">Pusat Industri Utama</h5>
              <p class="text-muted small mb-0">Kecamatan Kaliwungu merupakan pusat konsentrasi industri manufaktur terbesar dengan 65 unit perusahaan, diikuti Boja 23 unit.</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card border-0 shadow-sm rounded-4 p-4 h-100 bg-light">
              <div class="text-primary mb-3">
                <i class="fas fa-users fa-2x"></i>
              </div>
              <h5 class="fw-bold mb-2">Kepadatan Permukiman</h5>
              <p class="text-muted small mb-0">Kecamatan Kendal memiliki kepadatan tertinggi sebesar 2.276 jiwa/km², sedangkan Singorojo terendah sebesar 468 jiwa/km².</p>
            </div>
          </div>
          <div class="col-md-4">
            <div class="card border-0 shadow-sm rounded-4 p-4 h-100 bg-light">
              <div class="text-primary mb-3">
                <i class="fas fa-calculator fa-2x"></i>
              </div>
              <h5 class="fw-bold mb-2">Analisis Skor Gabungan</h5>
              <p class="text-muted small mb-0">Normalisasi Min-Max dengan bobot 33,33% per variabel untuk menghasilkan skor komposit wilayah dari 5,3 hingga 73,6.</p>
            </div>
          </div>
        </div>

        <div class="card border-0 shadow-sm rounded-4 p-4 bg-light mt-4">
          <h4 class="fw-bold text-primary mb-3"><i class="fas fa-book-reader me-2"></i>Penjelasan &amp; Pembahasan Berdasarkan Isi Jurnal</h4>
          <p class="text-muted" style="line-height: 1.8;">
            Berdasarkan isi jurnal penelitian, teknik analisis yang digunakan meliputi <strong>analisis deskriptif</strong> (menjelaskan jumlah perusahaan industri manufaktur dan kepadatan penduduk pada setiap kecamatan), <strong>analisis spasial</strong> (membaca persebaran variabel melalui peta tematik QGIS dengan simbolisasi *Graduated*), dan <strong>analisis komparatif</strong> (membandingkan pola persebaran jumlah perusahaan industri manufaktur dengan jumlah penduduk serta kepadatan penduduk).
          </p>
          <p class="text-muted mb-3" style="line-height: 1.8;">
            Hasil pembahasan jurnal menunjukkan bahwa jumlah industri yang tinggi tidak selalu diikuti oleh kepadatan penduduk yang tinggi. Sebagai contoh, Kecamatan Kendal memiliki kepadatan penduduk tertinggi sebesar 2.276 jiwa/km², tetapi hanya memiliki 2 industri. Sebaliknya, Kecamatan Kaliwungu memiliki 65 industri dengan kepadatan 1.464 jiwa/km². Analisis skor gabungan memperlihatkan bahwa Kecamatan Kaliwungu dan Boja menempati peringkat teratas dalam karakteristik wilayah komposit sektoral.
          </p>
          
          <!-- Download Button -->
          <div class="mt-3 pt-3 border-top d-flex align-items-center justify-content-between flex-wrap gap-3">
            <div>
              <h5 class="fw-bold mb-1 text-dark"><i class="fas fa-file-word text-primary me-2"></i>Butuh naskah lengkap penelitian?</h5>
              <p class="text-muted small mb-0">Unduh dokumen draf artikel jurnal penelitian <code>draft-artikel.docx</code></p>
            </div>
            <a href="draft-artikel.docx" download class="btn btn-primary px-4 py-2 fw-semibold shadow-sm">
              <i class="fas fa-download me-2"></i>Unduh Jurnal Artikel Saya
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="py-5 bg-light">
      <div class="container py-3">
        <DataTableSection 
          title="Tabel Master Data Analisis Spasial 20 Kecamatan"
          subtitle="Data lengkap: Penduduk, Luas Wilayah, Industri Manufaktur, Kepadatan, dan Skor"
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
  name: 'Analisis',
  components: {
    StatisticsSection,
    DataTableSection
  }
})
</script>
