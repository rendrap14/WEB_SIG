<template>
  <div class="about-page py-5">
    <div class="container">
      <nav aria-label="breadcrumb" class="mb-3">
        <ol class="breadcrumb">
          <li class="breadcrumb-item"><router-link to="/">Beranda</router-link></li>
          <li class="breadcrumb-item active" aria-current="page">Tentang Kami</li>
        </ol>
      </nav>

      <div class="row align-items-center g-5 mb-5">
        <div class="col-lg-6">
          <span class="text-primary fw-bold text-uppercase small tracking-widest">Tentang SIG KENDAL</span>
          <h1 class="fw-bold display-5 mb-4">Sistem Informasi Geografis Kabupaten Kendal</h1>
          <p class="text-muted mb-4" style="line-height: 1.8;">
            SIG KENDAL adalah platform berbasis penelitian jurnal berjudul <em>"Analisis Persebaran Jumlah Penduduk, Kepadatan Penduduk Terhadap Jumlah Industri Manufaktur di Kabupaten Kendal"</em> oleh Carendra Aldiansyah, Bambang Agus Herlambang, dan Ahmad Khoirul Anam (Universitas PGRI Semarang). Penelitian ini menggunakan metode <em>Research and Development (R&amp;D)</em> dan perangkat lunak QGIS untuk mengkaji karakteristik keruangan 20 kecamatan di Kabupaten Kendal.
          </p>
          <div class="row g-3 mb-4">
            <div class="col-sm-6">
              <div class="d-flex align-items-center">
                <i class="fas fa-check-circle text-primary fs-4 me-2"></i>
                <span class="fw-semibold">20 Kecamatan Tercakup</span>
              </div>
            </div>
            <div class="col-sm-6">
              <div class="d-flex align-items-center">
                <i class="fas fa-check-circle text-primary fs-4 me-2"></i>
                <span class="fw-semibold">Data Resmi BPS Terkini</span>
              </div>
            </div>
            <div class="col-sm-6">
              <div class="d-flex align-items-center">
                <i class="fas fa-check-circle text-primary fs-4 me-2"></i>
                <span class="fw-semibold">Web GIS Interaktif</span>
              </div>
            </div>
            <div class="col-sm-6">
              <div class="d-flex align-items-center">
                <i class="fas fa-check-circle text-primary fs-4 me-2"></i>
                <span class="fw-semibold">Analisis Sektoral</span>
              </div>
            </div>
          </div>
          <router-link to="/analisis" class="btn btn-primary px-4 py-3 fw-bold shadow-sm">
            <i class="fas fa-chart-bar me-2"></i> Lihat Hasil Analisis
          </router-link>
        </div>
        <div class="col-lg-6">
          <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
            <div class="p-5 bg-gradient-primary text-white text-center">
              <i class="fas fa-map-marked-alt fa-4x mb-3"></i>
              <h3 class="fw-bold mb-2">SIG KENDAL V2.0</h3>
              <p class="text-white-50 mb-0">Platform Pemetaan Spasial Kabupaten Kendal</p>
            </div>
            <div class="card-body p-4 bg-white">
              <ul class="list-unstyled mb-0">
                <li class="py-2 border-bottom d-flex justify-content-between">
                  <span class="text-muted">Wilayah Kerja:</span>
                  <span class="fw-bold text-dark">Kabupaten Kendal, Jawa Tengah</span>
                </li>
                <li class="py-2 border-bottom d-flex justify-content-between">
                  <span class="text-muted">Jumlah Kecamatan:</span>
                  <span class="fw-bold text-dark">20 Kecamatan</span>
                </li>
                <li class="py-2 border-bottom d-flex justify-content-between">
                  <span class="text-muted">Tahun Dataset:</span>
                  <span class="fw-bold text-dark">Terkini</span>
                </li>
                <li class="py-2 d-flex justify-content-between">
                  <span class="text-muted">Kontak Resmi:</span>
                  <span class="fw-bold text-primary">carendraaldi@gmail.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Download Article Section -->
      <div class="row mt-5">
        <div class="col-12">
          <div class="card border-0 shadow-sm rounded-4 p-4 bg-light">
            <div class="row align-items-center">
              <div class="col-lg-8">
                <h4 class="fw-bold text-dark mb-2"><i class="fas fa-file-word text-primary me-2"></i>Unduh Naskah Jurnal Penelitian</h4>
                <p class="text-muted mb-0">Dapatkan draf lengkap artikel jurnal penelitian <code>draft-artikel.docx</code> untuk referensi, kajian pustaka, maupun publikasi ilmiah.</p>
              </div>
              <div class="col-lg-4 text-lg-end mt-3 mt-lg-0">
                <a href="draft-artikel.docx" download class="btn btn-primary px-4 py-3 fw-bold shadow-sm">
                  <i class="fas fa-download me-2"></i>Unduh Jurnal Artikel Saya
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'About'
}
</script>

<style scoped>
.bg-gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>
