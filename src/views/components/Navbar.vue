<template>
  <div class="container-fluid header-top sticky-top bg-white shadow-sm">
    <div class="container d-flex align-items-center justify-content-between py-2">
      <div class="d-flex align-items-center">
        <router-link to="/" class="navbar-brand d-flex align-items-center text-decoration-none py-2">
          <div class="brand-icon me-2">
            <i class="fas fa-map-marked-alt text-primary fa-2x"></i>
          </div>
          <div>
            <h1 class="text-primary mb-0 fw-bold fs-4">SIG KENDAL</h1>
            <small class="text-muted d-none d-sm-block" style="font-size: 0.7rem; letter-spacing: 0.5px;">Sistem Informasi Geografis Kab. Kendal</small>
          </div>
        </router-link>
      </div>

      <nav class="navbar navbar-expand-lg navbar-light p-0">
        <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse" aria-controls="navbarCollapse" aria-expanded="false" aria-label="Toggle navigation">
          <span class="fa fa-bars text-primary"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarCollapse">
          <div class="navbar-nav ms-auto align-items-lg-center">
            <router-link to="/" class="nav-item nav-link px-3 py-2">Beranda</router-link>
            <router-link to="/kepadatan" class="nav-item nav-link px-3 py-2">Kepadatan</router-link>
            <router-link to="/penduduk" class="nav-item nav-link px-3 py-2">Penduduk</router-link>
            <router-link to="/industri" class="nav-item nav-link px-3 py-2">Industri</router-link>
            <router-link to="/skor" class="nav-item nav-link px-3 py-2">Skor</router-link>
            <router-link to="/analisis" class="nav-item nav-link px-3 py-2">Analisis</router-link>
            <router-link to="/about" class="nav-item nav-link px-3 py-2">Tentang</router-link>

          </div>
        </div>
      </nav>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Navbar'
}
</script>

<style scoped>
.navbar-nav .nav-link {
  font-weight: 500;
  color: #2c3e50;
  transition: color 0.3s ease;
  border-radius: 6px;
  margin: 0 2px;
}

.navbar-nav .nav-link:hover,
.navbar-nav .nav-link.router-link-active {
  color: #667eea !important;
  background-color: rgba(102, 126, 234, 0.08);
}
</style>
