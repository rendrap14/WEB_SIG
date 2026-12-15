<template>
  <div class="maps-page py-4">
    <div class="container">
      <nav aria-label="breadcrumb" class="mb-3">
        <ol class="breadcrumb">
          <li class="breadcrumb-item"><router-link to="/">Beranda</router-link></li>
          <li class="breadcrumb-item active" aria-current="page">Semua Peta Tematik</li>
        </ol>
      </nav>

      <div class="text-center mb-5">
        <span class="text-primary fw-bold text-uppercase small tracking-widest">Katalog Peta GIS</span>
        <h1 class="fw-bold display-5 mb-2">Semua Peta Tematik Kabupaten Kendal</h1>
        <p class="text-muted mx-auto" style="max-width: 600px;">
          Jelajahi seluruh koleksi peta tematik interaktif Kabupaten Kendal.
        </p>
      </div>

      <div class="row g-4">
        <div class="col-md-6">
          <div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
            <div class="card-header bg-gradient-primary text-white p-3">
              <h5 class="mb-0 fw-bold"><i class="fas fa-user-friends me-2"></i>Peta Kepadatan Penduduk</h5>
            </div>
            <div class="card-body p-0" style="height: 350px;">
              <iframe src="maps-data/kepadatan/index.html" class="w-100 h-100 border-0" title="Kepadatan Penduduk"></iframe>
            </div>
            <div class="card-footer bg-white p-3 text-end border-0">
              <router-link to="/kepadatan" class="btn btn-primary btn-sm px-4 rounded-pill">
                <i class="fas fa-external-link-alt me-1"></i> Lihat Detail Peta
              </router-link>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
            <div class="card-header bg-gradient-primary text-white p-3">
              <h5 class="mb-0 fw-bold"><i class="fas fa-star me-2"></i>Peta Skoring Wilayah</h5>
            </div>
            <div class="card-body p-0" style="height: 350px;">
              <iframe src="maps-data/skor/index.html" class="w-100 h-100 border-0" title="Skoring Wilayah"></iframe>
            </div>
            <div class="card-footer bg-white p-3 text-end border-0">
              <router-link to="/skor" class="btn btn-primary btn-sm px-4 rounded-pill">
                <i class="fas fa-external-link-alt me-1"></i> Lihat Detail Peta
              </router-link>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
            <div class="card-header bg-gradient-primary text-white p-3">
              <h5 class="mb-0 fw-bold"><i class="fas fa-users me-2"></i>Peta Sebaran Penduduk</h5>
            </div>
            <div class="card-body p-0" style="height: 350px;">
              <iframe src="maps-data/penduduk/index.html" class="w-100 h-100 border-0" title="Sebaran Penduduk"></iframe>
            </div>
            <div class="card-footer bg-white p-3 text-end border-0">
              <router-link to="/penduduk" class="btn btn-primary btn-sm px-4 rounded-pill">
                <i class="fas fa-external-link-alt me-1"></i> Lihat Detail Peta
              </router-link>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
            <div class="card-header bg-gradient-primary text-white p-3">
              <h5 class="mb-0 fw-bold"><i class="fas fa-industry me-2"></i>Peta Industri Manufaktur</h5>
            </div>
            <div class="card-body p-0" style="height: 350px;">
              <iframe src="maps-data/map%20industri/index.html" class="w-100 h-100 border-0" title="Industri Manufaktur"></iframe>
            </div>
            <div class="card-footer bg-white p-3 text-end border-0">
              <router-link to="/industri" class="btn btn-primary btn-sm px-4 rounded-pill">
                <i class="fas fa-external-link-alt me-1"></i> Lihat Detail Peta
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Maps'
}
</script>

<style scoped>
.bg-gradient-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>
