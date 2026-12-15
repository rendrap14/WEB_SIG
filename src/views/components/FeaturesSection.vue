<template>
  <section class="features-section py-5 bg-light">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-3 col-md-6">
          <div class="feature-card text-center">
            <div class="feature-icon">
              <i class="fas fa-map-marked-alt"></i>
            </div>
            <h4>Interactive Maps</h4>
            <p class="text-muted small">Peta tematik interaktif dengan zoom dan pan yang lancar</p>
          </div>
        </div>
        <div class="col-lg-3 col-md-6">
          <div class="feature-card text-center">
            <div class="feature-icon">
              <i class="fas fa-database"></i>
            </div>
            <h4>Data Spasial</h4>
            <p class="text-muted small">Data geografis terbarui dan akurat hingga tingkat desa</p>
          </div>
        </div>
        <div class="col-lg-3 col-md-6">
          <div class="feature-card text-center">
            <div class="feature-icon">
              <i class="fas fa-cloud-upload-alt"></i>
            </div>
            <h4>Update Rutin</h4>
            <p class="text-muted small">Pembaruan data rutin setiap bulan untuk akurasi maksimal</p>
          </div>
        </div>
        <div class="col-lg-3 col-md-6">
          <div class="feature-card text-center">
            <div class="feature-icon">
              <i class="fas fa-unlock"></i>
            </div>
            <h4>Akses Publik</h4>
            <p class="text-muted small">Gratis dan mudah diakses oleh publik</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'FeaturesSection'
}
</script>

<style scoped>
.features-section {
  background: linear-gradient(to bottom, #ffffff, #f8f9fa);
}

.feature-card {
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.8rem;
  margin: 0 auto 1.5rem auto;
}

.feature-card h4 {
  color: #2c3e50;
  font-weight: 600;
  margin-bottom: 1rem;
  font-size: 1.2rem;
}

.feature-card p {
  font-size: 0.95rem;
  line-height: 1.6;
}
</style>