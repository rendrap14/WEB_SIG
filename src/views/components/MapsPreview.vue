<template>
  <section class="maps-preview py-5">
    <div class="container">
      <div class="d-flex justify-content-between align-items-end mb-4">
        <div>
          <h2 class="display-4 mb-2">Peta SIG KENDAL</h2>
          <p class="text-muted">Sistem Informasi Geografis Terintegrasi</p>
        </div>
        <router-link to="/maps" class="btn btn-primary">
          Lihat Semua Peta
          <i class="fas fa-arrow-right ms-2"></i>
        </router-link>
      </div>
      
      <div class="row g-4">
        <div class="col-md-6 col-lg-3">
          <div class="map-card">
            <div class="map-thumbnail">
              <img src="@/assets/images/maps/kepadatan-thumb.jpg" alt="Kepadatan Penduduk" class="img-fluid">
              <div class="map-overlay">
                <router-link :to="/kepadatan" class="btn btn-light btn-sm">
                  <i class="fas fa-map me-1"></i> Lihat Peta
                </router-link>
              </div>
            </div>
            <div class="map-info">
              <h5 class="mb-1">Kepadatan Penduduk</h5>
              <p class="small text-muted mb-0">Distribusi kepadatan penduduk</p>
              <span class="badge bg-primary">Terbaru</span>
            </div>
          </div>
        </div>
        
        <div class="col-md-6 col-lg-3">
          <div class="map-card">
            <div class="map-thumbnail">
              <img src="@/assets/images/maps/luas-wilayah-thumb.jpg" alt="Luas Wilayah" class="img-fluid">
              <div class="map-overlay">
                <router-link :to="/luas-wilayah" class="btn btn-light btn-sm">
                  <i class="fas fa-map me-1"></i> Lihat Peta
                </router-link>
              </div>
            </div>
            <div class="map-info">
              <h5 class="mb-1">Luas Wilayah</h5>
              <p class="small text-muted mb-0">Batas administrasi dan luasan</p>
              <span class="badge bg-success">Akurat</span>
            </div>
          </div>
        </div>
        
        <div class="col-md-6 col-lg-3">
          <div class="map-card">
            <div class="map-thumbnail">
              <img src="@/assets/images/maps/penduduk-thumb.jpg" alt="Penduduk" class="img-fluid">
              <div class="map-overlay">
                <router-link :to="/penduduk" class="btn btn-light btn-sm">
                  <i class="fas fa-map me-1"></i> Lihat Peta
                </router-link>
              </div>
            </div>
            <div class="map-info">
              <h5 class="mb-1">Penduduk</h5>
              <p class="small text-muted mb-0">Demografi penduduk</p>
              <span class="badge bg-info">Lengkap</span>
            </div>
          </div>
        </div>
        
        <div class="col-md-6 col-lg-3">
          <div class="map-card">
            <div class="map-thumbnail">
              <img src="@/assets/images/maps/industri-thumb.jpg" alt="Industri" class="img-fluid">
              <div class="map-overlay">
                <router-link :to="/industri" class="btn btn-light btn-sm">
                  <i class="fas fa-map me-1"></i> Lihat Peta
                </router-link>
              </div>
            </div>
            <div class="map-info">
              <h5 class="mb-1">Industri Manufaktur</h5>
              <p class="small text-muted mb-0">Unit industri</p>
              <span class="badge bg-warning">Aktif</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'MapsPreview'
}
</script>

<style scoped>
.maps-preview {
  background: white;
}

.map-card {
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  margin-bottom: 1.5rem;
}

.map-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
}

.map-thumbnail {
  position: relative;
  height: 120px;
  overflow: hidden;
  border-radius: 10px 10px 0 0;
}

.map-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.map-card:hover .map-thumbnail img {
  transform: scale(1.05);
}

.map-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.map-card:hover .map-overlay {
  opacity: 1;
}

.map-info {
  padding: 1rem;
  border: 1px solid #e9ecef;
  border-top: none;
  border-radius: 0 0 10px 10px;
}

.map-info h5 {
  color: #2c3e50;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.map-info p {
  font-size: 0.85rem;
}

.badge {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  border-radius: 20px;
}
</style>