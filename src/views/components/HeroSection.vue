<template>
  <section class="hero-section">
    <div class="hero-content">
      <div class="container">
        <div class="row align-items-center min-vh-100">
          <div class="col-lg-7">
            <div class="hero-text">
              <h4 class="text-white text-uppercase fw-bold mb-4 animated fadeInLeft">
                Sistem Informasi Geografis Terpadu
              </h4>
              <h1 class="display-2 text-white mb-4 animated fadeInLeft" style="animation-delay: 0.2s">
                SIG KENDAL
              </h1>
              <p class="mb-5 fs-5 text-white-50 animated fadeInLeft" style="animation-delay: 0.4s">
                Sistem Informasi Geografis terpadu Kabupaten Kendal yang menyediakan data spasial terkini untuk pengambilan keputusan dan perencanaan wilayah.
              </p>
              <div class="d-flex flex-column flex-sm-row animated fadeInLeft" style="animation-delay: 0.6s">
                <router-link to="/maps" class="btn btn-light py-3 px-4 px-md-5 me-sm-2 mb-3 mb-sm-0">
                  <i class="fas fa-map me-2"></i> Jelajahi Peta
                </router-link>
                <router-link to="/about" class="btn btn-outline-light py-3 px-4 px-md-5">
                  <i class="fas fa-info-circle me-2"></i> Pelajari Lebih Lanjut
                </router-link>
              </div>
            </div>
          </div>
          <div class="col-lg-5 d-none d-lg-block">
            <div class="hero-image animated fadeInRight" style="animation-delay: 0.8s">
              <img src="@/assets/images/hero-geo.png" alt="SIG KENDAL" class="img-fluid">
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HeroSection'
}
</script>

<style scoped>
.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
  padding: 100px 0;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hero-text h4 {
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: 2px;
}

.hero-text h1 {
  font-size: 3.5rem;
  font-weight: 700;
  line-height: 1.2;
}

.hero-text p {
  font-size: 1.1rem;
  line-height: 1.8;
  max-width: 600px;
}

.hero-image img {
  filter: drop-shadow(0 20px 40px rgba(0, 0, 0, 0.3));
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
  100% { transform: translateY(0px); }
}

/* Animation classes */
.animated {
  animation-fill-mode: both;
}

.fadeInLeft {
  animation-name: fadeInLeft;
  animation-duration: 0.8s;
}

.fadeInRight {
  animation-name: fadeInRight;
  animation-duration: 0.8s;
}

@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>